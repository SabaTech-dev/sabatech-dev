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

type ContactLang = 'en' | 'es';

const MESSAGES: Record<ContactLang, Record<string, string>> = {
	es: {
		required: 'Todos los campos son requeridos',
		nameLength: 'El nombre debe tener entre 2 y 100 caracteres',
		messageLength: 'El mensaje debe tener entre 10 y 2000 caracteres',
		email: 'El formato del email no es válido',
		invalidJson: 'Body JSON inválido',
		notConfigured:
			'El servicio de correo no está configurado todavía. Envíe su mensaje directamente a jmsabaris@sabatech.dev.',
		rateLimited:
			'Demasiadas solicitudes de contacto desde esta dirección. Inténtelo más tarde o escriba directamente a jmsabaris@sabatech.dev.',
		success: 'Mensaje recibido correctamente. Nos pondremos en contacto pronto.',
		internal: 'Error interno del servidor',
	},
	en: {
		required: 'All fields are required',
		nameLength: 'Name must be between 2 and 100 characters',
		messageLength: 'Message must be between 10 and 2000 characters',
		email: 'Please enter a valid email address',
		invalidJson: 'Invalid JSON body',
		notConfigured:
			'Email service is not configured yet. Please send your message directly to jmsabaris@sabatech.dev.',
		rateLimited:
			'Too many contact requests from this address. Please try again later or email jmsabaris@sabatech.dev directly.',
		success: 'Message received. We will get back to you shortly.',
		internal: 'Internal server error',
	},
};

function pageLang(request: Request, data?: unknown): ContactLang {
	const bodyLang = (data as { lang?: unknown } | null)?.lang;
	if (bodyLang === 'en' || bodyLang === 'es') return bodyLang;
	return /^en\b/i.test(request.headers.get('accept-language') ?? '') ? 'en' : 'es';
}

function validationErrorKey(data: ContactPayload): string | null {
	if (data == null || typeof data !== 'object') return 'required';
	// JSON bodies can carry arrays or other non-strings; reject them here so
	// they never reach the string-only handling below.
	if (
		typeof data.name !== 'string' ||
		typeof data.email !== 'string' ||
		typeof data.message !== 'string'
	) {
		return 'required';
	}
	if (!data.name || !data.email || !data.message) return 'required';
	if (data.name.length < 2 || data.name.length > 100) return 'nameLength';
	if (data.message.length < 10 || data.message.length > 2000) return 'messageLength';
	if (!isValidEmail(data.email)) return 'email';
	return null;
}

// Returns an error message when invalid, null when the payload is acceptable.
export function validateContactPayload(data: ContactPayload): string | null {
	const key = validationErrorKey(data);
	return key ? MESSAGES.es[key] : null;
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
			const lang = pageLang(request);
			return jsonResponse(
				{ error: MESSAGES[lang].invalidJson },
				400,
				request,
			);
		}

		const lang = pageLang(request, data);
		const copy = MESSAGES[lang];

		// Reject non-object JSON bodies (e.g. `null`) before the honeypot
		// check, which would otherwise throw reading .website of null.
		if (data == null || typeof data !== 'object') {
			return jsonResponse({ error: copy.required }, 400, request);
		}

		// Honeypot: bots autofill hidden fields, humans never see them.
		if (data.website) {
			return jsonResponse({ error: copy.required }, 400, request);
		}

		const validationError = validationErrorKey(data);
		if (validationError) {
			return jsonResponse({ error: copy[validationError] }, 400, request);
		}

		// Plain-text email: values are only trimmed, never HTML-escaped —
		// escaping would corrupt apostrophes, quotes and URLs, and reply_to.
		const name = data.name.trim();
		const email = data.email.trim().toLowerCase();
		const message = data.message.trim();

		if (!env.RESEND_API_KEY) {
			// Do NOT simulate success: the owner's messages must not be lost.
			return jsonResponse(
				{ error: copy.notConfigured, code: 'email_not_configured' },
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
				return jsonResponse({ error: copy.rateLimited }, 429, request);
			}
		}

		await sendViaResend(name, email, message, env, fetchImpl);

		return jsonResponse({ success: true, message: copy.success }, 200, request);
	} catch (error) {
		console.error('Error procesando formulario de contacto:', error);
		return jsonResponse(
			{ error: MESSAGES[pageLang(request)].internal },
			502,
			request,
		);
	}
}

export function handleContactOptions(request: Request): Response {
	return new Response(null, { status: 204, headers: sameOriginHeaders(request) });
}
