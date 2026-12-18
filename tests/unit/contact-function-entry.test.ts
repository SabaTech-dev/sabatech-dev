import { test } from "node:test";
import assert from "node:assert/strict";

// Regression guard: the Cloudflare Pages Function must resolve its import of
// the shared contact module from functions/api/ (i.e. ../../src/lib/contact).
// A wrong relative path only explodes when Pages bundles the function on
// deploy, so we resolve the module here on every test run.
test("Pages Function entry resolves its imports and exports handlers", async () => {
	const mod = await import("../../functions/api/contact.ts");
	assert.equal(typeof mod.onRequestPost, "function");
	assert.equal(typeof mod.onRequestOptions, "function");
});
