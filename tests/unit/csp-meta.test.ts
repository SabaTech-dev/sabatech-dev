import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

// Directives a <meta>-delivered CSP cannot enforce: the spec ignores them
// with a console error in the browser. The header keeps them; the meta in
// Layout.astro must carry the header policy minus exactly these.
const META_UNSUPPORTED = ["frame-ancestors", "sandbox", "report-uri"];

function headerCsp(): string {
	const headers = readFileSync(
		new URL("../../public/_headers", import.meta.url),
		"utf8",
	);
	const line = headers
		.split("\n")
		.find((l) => l.trim().startsWith("Content-Security-Policy:"));
	assert.ok(line, "public/_headers must define Content-Security-Policy");
	return line!.slice(line!.indexOf(":") + 1).trim();
}

function metaCsp(): string {
	const layout = readFileSync(
		new URL("../../src/layouts/Layout.astro", import.meta.url),
		"utf8",
	);
	const match = layout.match(
		/http-equiv="Content-Security-Policy"\s+content="([^"]+)"/,
	);
	assert.ok(match, "Layout.astro must define the CSP meta tag");
	return match![1]!;
}

function directives(csp: string): string[] {
	return csp
		.split(";")
		.map((d) => d.trim())
		.filter(Boolean);
}

test("meta CSP equals header CSP minus meta-unsupported directives", () => {
	const header = directives(headerCsp());
	const meta = directives(metaCsp());
	const expected = header.filter(
		(d) => !META_UNSUPPORTED.some((n) => d === n || d.startsWith(`${n} `)),
	);
	assert.deepEqual(meta, expected);
});
