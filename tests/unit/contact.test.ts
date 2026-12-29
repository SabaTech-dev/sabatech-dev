import { test } from "node:test";
import assert from "node:assert/strict";

import {
	handleContactPost,
	handleContactOptions,
	allowSend,
	type ContactEnv,
	type RateLimitStore,
} from "../../src/lib/contact.ts";

const ENDPOINT = "https://www.sabatech.dev/api/contact";
const ORIGIN = "https://www.sabatech.dev";

const VALID_BODY = {
	name: "Ada O'Brien",
	email: "ada.o'brien+test@example.com",
	message:
		'Hello! Can we discuss "quotes" & slashes? See http://example.com/a/b — I\'d like to proceed.',
};

function postRequest(
	body: unknown,
	headers: Record<string, string> = {},
): Request {
	return new Request(ENDPOINT, {
		method: "POST",
		headers: { "content-type": "application/json", origin: ORIGIN, ...headers },
		body: typeof body === "string" ? body : JSON.stringify(body),
	});
}

function fakeFetch(status: number, responseBody: unknown) {
	const calls: Array<{ url: string; init: RequestInit | undefined }> = [];
	const impl = async (input: RequestInfo | URL, init?: RequestInit) => {
		calls.push({
			url: input instanceof Request ? input.url : String(input),
			init,
		});
		return new Response(JSON.stringify(responseBody), {
			status,
			headers: { "content-type": "application/json" },
		});
	};
	return { calls, impl };
}

function envWithKey(extra: Partial<ContactEnv> = {}): ContactEnv {
	return { RESEND_API_KEY: "re_test_key_123", ...extra };
}

test("rejects invalid JSON body with 400", async () => {
	const res = await handleContactPost(postRequest("not-json{{"), {});
	assert.equal(res.status, 400);
	const json = await res.json();
	assert.ok(json.error);
});

test("rejects missing required fields with 400", async () => {
	const res = await handleContactPost(postRequest({ name: "Ada" }), {});
	assert.equal(res.status, 400);
});

test("rejects name shorter than 2 characters with 400", async () => {
	const res = await handleContactPost(
		postRequest({ ...VALID_BODY, name: "A" }),
		{},
	);
	assert.equal(res.status, 400);
});

test("rejects message longer than 2000 characters with 400", async () => {
	const res = await handleContactPost(
		postRequest({ ...VALID_BODY, message: "x".repeat(2001) }),
		{},
	);
	assert.equal(res.status, 400);
});

test("rejects invalid email format with 400", async () => {
	const res = await handleContactPost(
		postRequest({ ...VALID_BODY, email: "not-an-email" }),
		{},
	);
	assert.equal(res.status, 400);
});

test("rejects non-string fields with 400 instead of crashing with 502", async () => {
	const res = await handleContactPost(
		postRequest({
			name: ["ab", "cd"],
			email: VALID_BODY.email,
			message: Array(12).fill("word"),
		}),
		{},
	);
	assert.equal(res.status, 400);
});

test("rejects a JSON null body with 400 instead of crashing with 502", async () => {
	const res = await handleContactPost(postRequest("null"), {});
	assert.equal(res.status, 400);
});

test("rejects submissions that fill the honeypot field with 400", async () => {
	const res = await handleContactPost(
		postRequest({ ...VALID_BODY, website: "http://spam.example" }),
		{},
	);
	assert.equal(res.status, 400);
});

test("responds 503 with email_not_configured code when RESEND_API_KEY is missing", async () => {
	const { calls, impl } = fakeFetch(200, {});
	const res = await handleContactPost(postRequest(VALID_BODY), {}, impl);
	assert.equal(res.status, 503);
	assert.equal(res.headers.get("x-content-type-options"), "nosniff");
	const json = await res.json();
	assert.equal(json.code, "email_not_configured");
	assert.ok(json.error);
	assert.equal(calls.length, 0);
});

test("sends email via Resend API when RESEND_API_KEY is set", async () => {
	const { calls, impl } = fakeFetch(200, { id: "email-1" });
	const res = await handleContactPost(
		postRequest(VALID_BODY),
		envWithKey({
			CONTACT_FROM: "SabaTech <noreply@sabatech.dev>",
			CONTACT_TO: "owner@sabatech.dev",
			CONTACT_SUBJECT: "Custom subject",
		}),
		impl,
	);
	assert.equal(res.status, 200);
	const json = await res.json();
	assert.equal(json.success, true);
	assert.equal(calls.length, 1);
	assert.equal(calls[0].url, "https://api.resend.com/emails");
	const headers = new Headers(calls[0].init?.headers);
	assert.equal(headers.get("authorization"), "Bearer re_test_key_123");
	const payload = JSON.parse(String(calls[0].init?.body));
	assert.equal(payload.from, "SabaTech <noreply@sabatech.dev>");
	assert.deepEqual(payload.to, ["owner@sabatech.dev"]);
	assert.equal(payload.subject, "Custom subject");
	// Plain-text email: content must arrive intact (trimmed only), with
	// quotes, slashes and apostrophes unescaped.
	const text = String(payload.text);
	assert.ok(text.includes(VALID_BODY.message));
	assert.ok(text.includes(VALID_BODY.name));
	assert.ok(!text.includes("&#x27;"));
	assert.ok(!text.includes("&#x2F;"));
	assert.ok(!text.includes("&quot;"));
	assert.deepEqual(payload.reply_to, [VALID_BODY.email]);
});

test("uses default recipient jmsabaris@sabatech.dev when CONTACT_TO is unset", async () => {
	const { calls, impl } = fakeFetch(200, { id: "email-1" });
	await handleContactPost(postRequest(VALID_BODY), envWithKey(), impl);
	const payload = JSON.parse(String(calls[0].init?.body));
	assert.deepEqual(payload.to, ["jmsabaris@sabatech.dev"]);
});

test("responds 502 when the Resend API fails", async () => {
	const { impl } = fakeFetch(422, {
		message: "Invalid from address",
		name: "validation_error",
	});
	const res = await handleContactPost(postRequest(VALID_BODY), envWithKey(), impl);
	assert.equal(res.status, 502);
});

test("echoes the request origin in CORS headers only for same-origin requests", async () => {
	const { impl } = fakeFetch(200, { id: "email-1" });
	const sameOrigin = await handleContactPost(
		postRequest(VALID_BODY),
		{},
		impl,
	);
	assert.equal(
		sameOrigin.headers.get("access-control-allow-origin"),
		ORIGIN,
	);

	const crossOrigin = await handleContactPost(
		postRequest(VALID_BODY, { origin: "https://evil.example" }),
		{},
		impl,
	);
	assert.equal(crossOrigin.headers.get("access-control-allow-origin"), null);
});

test("preflight OPTIONS returns 204 with allowed methods", () => {
	const res = handleContactOptions(
		new Request(ENDPOINT, {
			method: "OPTIONS",
			headers: { origin: ORIGIN },
		}),
	);
	assert.equal(res.status, 204);
	assert.equal(
		res.headers.get("access-control-allow-methods"),
		"POST, OPTIONS",
	);
	assert.equal(
		res.headers.get("access-control-allow-origin"),
		ORIGIN,
	);
});

function rateLimitEntry(count: number, ttlMs = 3600_000): Response {
	return new Response(null, {
		headers: {
			"x-ratelimit-count": String(count),
			"x-ratelimit-until": String(Date.now() + ttlMs),
		},
	});
}

function fakeStore(
	entries: Map<string, Response> = new Map(),
	failMatch = false,
) {
	const puts: Array<{ key: string; response: Response }> = [];
	const store: RateLimitStore = {
		match: async (key: string) => {
			if (failMatch) throw new Error("cache down");
			return entries.get(key);
		},
		put: async (key: string, response: Response) => {
			puts.push({ key, response });
			entries.set(key, response);
		},
	};
	return { store, puts };
}

function ipRequest(body: unknown = VALID_BODY, ip = "203.0.113.7") {
	return postRequest(body, { "CF-Connecting-IP": ip });
}

test("allowSend allows sends up to the limit and blocks beyond it", () => {
	assert.equal(allowSend(0, 5), true);
	assert.equal(allowSend(4, 5), true);
	assert.equal(allowSend(5, 5), false);
	assert.equal(allowSend(2, 3), true);
	assert.equal(allowSend(3, 3), false);
});

test("429 after 5 sends from the same IP; Resend is not called", async () => {
	const { store } = fakeStore(
		new Map([["https://ratelimit.local/contact/203.0.113.7", rateLimitEntry(5)]]),
	);
	const { calls, impl } = fakeFetch(200, { id: "x" });
	const res = await handleContactPost(ipRequest(), envWithKey(), impl, store);
	assert.equal(res.status, 429);
	const json = await res.json();
	assert.ok(json.error);
	assert.equal(calls.length, 0);
});

test("a send below the limit is recorded in the cache", async () => {
	const { store, puts } = fakeStore();
	const { impl } = fakeFetch(200, { id: "x" });
	const res = await handleContactPost(ipRequest(), envWithKey(), impl, store);
	assert.equal(res.status, 200);
	assert.equal(puts.length, 1);
	const recorded = puts[0].response;
	assert.equal(recorded.headers.get("x-ratelimit-count"), "1");
	const until = Number(recorded.headers.get("x-ratelimit-until"));
	assert.ok(until > Date.now() + 55 * 60 * 1000);
});

test("cache failures never block a legitimate send (fail open)", async () => {
	const { store } = fakeStore(new Map(), true);
	const { impl } = fakeFetch(200, { id: "x" });
	const res = await handleContactPost(ipRequest(), envWithKey(), impl, store);
	assert.equal(res.status, 200);
});

test("requests without CF-Connecting-IP are not rate limited", async () => {
	const alwaysFull: RateLimitStore = {
		match: async () => rateLimitEntry(5),
		put: async () => {},
	};
	const { impl } = fakeFetch(200, { id: "x" });
	const res = await handleContactPost(
		postRequest(VALID_BODY),
		envWithKey(),
		impl,
		alwaysFull,
	);
	assert.equal(res.status, 200);
});

test("validation, service and success messages follow the page language", async () => {
	const esRes = await handleContactPost(
		postRequest({ ...VALID_BODY, email: "not-an-email", lang: "es" }),
		{},
	);
	assert.equal(esRes.status, 400);
	assert.match((await esRes.json()).error, /formato del email/);

	const enRes = await handleContactPost(
		postRequest({ ...VALID_BODY, email: "not-an-email", lang: "en" }),
		{},
	);
	assert.equal(enRes.status, 400);
	assert.match((await enRes.json()).error, /valid email/i);

	const enService = await handleContactPost(
		postRequest({ ...VALID_BODY, lang: "en" }),
		{},
	);
	assert.equal(enService.status, 503);
	const serviceJson = await enService.json();
	assert.equal(serviceJson.code, "email_not_configured");
	assert.match(serviceJson.error, /email service/i);

	const { impl } = fakeFetch(200, { id: "email-1" });
	const enSuccess = await handleContactPost(
		postRequest({ ...VALID_BODY, lang: "en" }),
		envWithKey(),
		impl,
	);
	assert.equal(enSuccess.status, 200);
	const successJson = await enSuccess.json();
	assert.equal(successJson.success, true);
	assert.match(successJson.message, /Message received/i);

	const esSuccess = await handleContactPost(
		postRequest({ ...VALID_BODY, lang: "es" }),
		envWithKey(),
		impl,
	);
	assert.equal(esSuccess.status, 200);
	assert.match((await esSuccess.json()).message, /Mensaje recibido/i);
});
