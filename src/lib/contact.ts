// Shared contact form handler used by both the Cloudflare Pages Function
// (functions/api/contact.ts) and the Astro dev API route
// (src/pages/api/contact/index.ts). Framework-free so tests can run it
// directly with `node --test`.

export interface ContactEnv {
	RESEND_API_KEY?: string;
	CONTACT_FROM?: string;
	CONTACT_TO?: string;
	CONTACT_SUBJECT?: string;
}

interface ContactPayload {
	name: string;
	email: string;
	message: string;
	website?: string;
}

const DEFAULT_TO = 'jmsabaris@sabatech.dev';
// Resend's sandbox sender works until the owner verifies a domain.
const DEFAULT_FROM = 'SabaTech <onboarding@resend.dev>';
const DEFAULT_SUBJECT = 'New contact form message';

const RESEND_ENDPOINT = 'https://api.resend.com/emails';

// Rate limit: max sends reaching Resend per IP per window, enforced with the
// Cloudflare Cache API (no dependencies, no keys). Fail open on cache errors.
export const RATE_LIMIT_MAX_SENDS = 5;
export const RATE_LIMIT_WINDOW_SECONDS = 3600;
const RATE_LIMIT_CACHE_PREFIX = 'https://ratelimit.local/contact/';

// Pure decision: count is the number of sends already recorded in the window.
export function allowSend(count: number, limit: number): boolean {
	return count < limit;
}

// Minimal Cache-like surface used by the rate limiter. The key accepts any
// form the runtime cache takes (Request or URL string), typed unknown so the
// module stays decoupled from platform types.
export interface RateLimitCache {
	match(key: unknown): Promise<Response | undefined>;
	put(key: unknown, response: Response): Promise<void>;
}

// Either a Cache itself (what tests inject) or a CacheStorage-like object
// exposing a default cache (what caches.default provides in Workers).
export type RateLimitStore = RateLimitCache | { default: RateLimitCache };

// Normalize both shapes to a single Cache-like value.
function resolveStore(store?: RateLimitStore): RateLimitCache | undefined {
	if (!store) return undefined;
	if ('default' in store) return store.default;
	// Runtime guard: some hosts expose a CacheStorage without .default.
	if (typeof store.put !== 'function') return undefined;
	return store;
}

/**
 * Records one send for the IP and returns whether it is allowed. Any cache
 * failure leaves the send through: the limiter must never take down the
 * request path.
 */
export async function checkAndRecordSend(
	ip: string,
	store: RateLimitCache,
): Promise<boolean> {
	try {
		const key = RATE_LIMIT_CACHE_PREFIX + ip;
		const cached = await store.match(key);
		let count = 0;
		if (cached) {
			const until = Number(cached.headers.get('x-ratelimit-until'));
			if (Number.isFinite(until) && until > Date.now()) {
				count = Number(cached.headers.get('x-ratelimit-count')) || 0;
			}
		}
		if (!allowSend(count, RATE_LIMIT_MAX_SENDS)) return false;

		const record = new Response(null, {
			headers: {
				'x-ratelimit-count': String(count + 1),
				'x-ratelimit-until': String(Date.now() + RATE_LIMIT_WINDOW_SECONDS * 1000),
				'cache-control': `public, max-age=${RATE_LIMIT_WINDOW_SECONDS}`,
			},
		});
		await store.put(key, record);
		return true;
	} catch {
		return true;
	}
}

// Validación de email con regex
function isValidEmail(email: string): boolean {
	const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
	return emailRegex.test(email);
}

/**
 * CORS restricted to the site's own origin: the origin header is echoed back
 * only when its host matches the host that served the request. Cross-origin
 * callers get no Access-Control-Allow-Origin header, so browsers block reads.
 */
export function sameOriginHeaders(request: Request): Record<string, string> {
	const origin = request.headers.get('origin');
	if (!origin) return { Vary: 'Origin' };
	try {
		const originHost = new URL(origin).host;
		const requestHost = new URL(request.url).host;
		if (originHost === requestHost) {
			return {
				'Access-Control-Allow-Origin': origin,
				'Access-Control-Allow-Methods': 'POST, OPTIONS',
				'Access-Control-Allow-Headers': 'Content-Type',
				Vary: 'Origin',
			};
		}
	} catch {
		// Malformed origin header: treat as cross-origin.
	}
	return { Vary: 'Origin' };
}

function jsonResponse(
	body: unknown,
	status: number,
	request: Request,
): Response {
	// Pages Function responses do not go through public/_headers, so the
	// security headers must be set here explicitly.
	return new Response(JSON.stringify(body), {
		status,
		headers: {
			'Content-Type': 'application/json',
			'X-Content-Type-Options': 'nosniff',
			...sameOriginHeaders(request),
		},
	});
}

// Returns an error message when invalid, null when the payload is acceptable.
export function validateContactPayload(data: ContactPayload): string | null {
	if (data == null || typeof data !== 'object') {
		return 'Todos los campos son requeridos';
	}
	// JSON bodies can carry arrays or other non-strings; reject them here so
	// they never reach the string-only handling below.
	if (
		typeof data.name !== 'string' ||
		typeof data.email !== 'string' ||
		typeof data.message !== 'string'
	) {
		return 'Todos los campos son requeridos';
	}
	if (!data.name || !data.email || !data.message) {
		return 'Todos los campos son requeridos';
	}
	if (data.name.length < 2 || data.name.length > 100) {
		return 'El nombre debe tener entre 2 y 100 caracteres';
	}
	if (data.message.length < 10 || data.message.length > 2000) {
		return 'El mensaje debe tener entre 10 y 2000 caracteres';
	}
	if (!isValidEmail(data.email)) {
		return 'El formato del email no es válido';
	}
	return null;
}

function buildEmailText(name: string, email: string, message: string): string {
	return `New contact form message\n\nName: ${name}\nEmail: ${email}\n\n${message}`;
}

// ponytail: single endpoint, no retry/queue — add when delivery becomes flaky.
export async function sendViaResend(
	name: string,
	email: string,
	message: string,
	env: ContactEnv,
	fetchImpl: typeof fetch,
): Promise<void> {
	const response = await fetchImpl(RESEND_ENDPOINT, {
		method: 'POST',
		headers: {
			Authorization: `Bearer ${env.RESEND_API_KEY}`,
			'Content-Type': 'application/json',
		},
		body: JSON.stringify({
			from: env.CONTACT_FROM || DEFAULT_FROM,
			to: [env.CONTACT_TO || DEFAULT_TO],
			subject: env.CONTACT_SUBJECT || DEFAULT_SUBJECT,
			text: buildEmailText(name, email, message),
			reply_to: [email],
		}),
	});
	if (!response.ok) {
		const detail = await response.text().catch(() => '');
		throw new Error(
			`Resend API error ${response.status}: ${detail.slice(0, 200)}`,
		);
	}
}

export async function handleContactPost(
	request: Request,
	env: ContactEnv,
	fetchImpl: typeof fetch = globalThis.fetch,
	rateLimitStore?: RateLimitStore,
): Promise<Response> {
	try {
		let data: ContactPayload;
		try {
			data = await request.json();
		} catch {
			return jsonResponse(
				{ error: 'Body JSON inválido' },
				400,
				request,
			);
		}

		// Reject non-object JSON bodies (e.g. `null`) before the honeypot
		// check, which would otherwise throw reading .website of null.
		if (data == null || typeof data !== 'object') {
			return jsonResponse(
				{ error: 'Todos los campos son requeridos' },
				400,
				request,
			);
		}

		// Honeypot: bots autofill hidden fields, humans never see them.
		if (data.website) {
			return jsonResponse(
				{ error: 'Todos los campos son requeridos' },
				400,
				request,
			);
		}

		const validationError = validateContactPayload(data);
		if (validationError) {
			return jsonResponse({ error: validationError }, 400, request);
		}

		// Plain-text email: values are only trimmed, never HTML-escaped —
		// escaping would corrupt apostrophes, quotes and URLs, and reply_to.
		const name = data.name.trim();
		const email = data.email.trim().toLowerCase();
		const message = data.message.trim();

		if (!env.RESEND_API_KEY) {
			// Do NOT simulate success: the owner's messages must not be lost.
			return jsonResponse(
				{
					error:
						'Email service is not configured yet. Please send your message directly to jmsabaris@sabatech.dev.',
					code: 'email_not_configured',
				},
				503,
				request,
			);
		}

		// Per-IP rate limit, only on the path that actually sends email.
		// Without a client IP the request is not limited.
		const ip = request.headers.get('CF-Connecting-IP');
		if (ip) {
			const store =
				rateLimitStore ??
				((globalThis as Record<string, unknown>).caches as RateLimitStore | undefined);
			const activeStore = resolveStore(store);
			if (activeStore && !(await checkAndRecordSend(ip, activeStore))) {
				return jsonResponse(
					{
						error:
							'Too many contact requests from this address. Please try again later or email jmsabaris@sabatech.dev directly.',
					},
					429,
					request,
				);
			}
		}

		await sendViaResend(name, email, message, env, fetchImpl);

		return jsonResponse(
			{
				success: true,
				message: 'Mensaje recibido correctamente. Nos pondremos en contacto pronto.',
			},
			200,
			request,
		);
	} catch (error) {
		console.error('Error procesando formulario de contacto:', error);
		return jsonResponse(
			{ error: 'Error interno del servidor' },
			502,
			request,
		);
	}
}

export function handleContactOptions(request: Request): Response {
	return new Response(null, { status: 204, headers: sameOriginHeaders(request) });
}
