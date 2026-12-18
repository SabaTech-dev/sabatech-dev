import { test } from "node:test";
import assert from "node:assert/strict";

import {
	handleContactPost,
	handleContactOptions,
	type ContactEnv,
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
