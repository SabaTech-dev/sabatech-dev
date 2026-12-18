import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

// Guards the client-side i18n contract of the pages that carry their own
// translations in <script id="i18n-page-translations">: every data-i18n key
// used in the markup must exist in BOTH the en and es dictionaries, and the
// retired template labels / expired roadmap quarters must stay out of dist.
// ponytail: reads dist/, so run `npm run build` first; skipped when absent.

const PAGES = [
	{ name: "privacy", file: "privacy/index.html" },
	{ name: "terms", file: "terms/index.html" },
	{ name: "cookies", file: "cookies/index.html" },
	{ name: "qa-framework", file: "qa-framework/index.html" },
];

const BANNED = [
	"Plantilla legal",
	"Mayo 2026",
	"May 2026",
	"Q2 2026",
	"Q3 2026",
	"Q4 2026",
	"Q1 2027",
];

function extractTranslations(html: string): Record<string, Record<string, string>> {
	const match = html.match(
		/<script id="i18n-page-translations"[^>]*>([\s\S]*?)<\/script>/,
	);
	assert.ok(match, "i18n-page-translations script tag found");
	return JSON.parse(match[1]);
}

function extractUsedKeys(html: string): string[] {
	const keys = new Set<string>();
	for (const match of html.matchAll(/data-i18n="([^"]+)"/g)) {
		keys.add(match[1]);
	}
	return [...keys];
}

for (const { name, file } of PAGES) {
	test(`i18n parity on /${name}`, (t) => {
		const path = join(process.cwd(), "dist", file);
		if (!existsSync(path)) {
			t.skip("dist not built yet (run npm run build)");
			return;
		}
		const html = readFileSync(path, "utf8");

		for (const banned of BANNED) {
			assert.ok(
				!html.includes(banned),
				`stale string "${banned}" found in dist/${file}`,
			);
		}

		const translations = extractTranslations(html);
		assert.ok(translations.en, "en dictionary present");
		assert.ok(translations.es, "es dictionary present");

		const enKeys = new Set(Object.keys(translations.en));
		const esKeys = new Set(Object.keys(translations.es));
		assert.deepEqual(
			[...esKeys].filter((k) => !enKeys.has(k)),
			[],
			"keys only in es dictionary",
		);
		assert.deepEqual(
			[...enKeys].filter((k) => !esKeys.has(k)),
			[],
			"keys only in en dictionary",
		);

		const used = extractUsedKeys(html);
		assert.ok(used.length > 0, "page uses data-i18n attributes");
		// nav.*, footer.* and common.* come from the global dictionary in
		// src/layouts/Layout.astro and are out of scope for page dictionaries.
		const pageScoped = used.filter(
			(k) => !/^(nav|footer|common)\./.test(k),
		);
		const missingEn = pageScoped.filter((k) => !enKeys.has(k));
		const missingEs = pageScoped.filter((k) => !esKeys.has(k));
		assert.deepEqual(missingEn, [], "data-i18n keys missing in en");
		assert.deepEqual(missingEs, [], "data-i18n keys missing in es");
	});
}

test("owner placeholders are still visible on privacy and terms", (t) => {
	const expected: Record<string, string[]> = {
		"privacy/index.html": ["[TITULAR]", "[NIF]", "[DIRECCIÓN]"],
		"terms/index.html": ["[TITULAR]"],
	};
	for (const [file, markers] of Object.entries(expected)) {
		const path = join(process.cwd(), "dist", file);
		if (!existsSync(path)) {
			t.skip("dist not built yet (run npm run build)");
			return;
		}
		const html = readFileSync(path, "utf8");
		for (const marker of markers) {
			assert.ok(
				html.includes(marker),
				`placeholder ${marker} missing in dist/${file}`,
			);
		}
	}
});
