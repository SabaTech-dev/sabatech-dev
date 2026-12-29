import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

// Fragments avoid flagging the guard itself as a live reference in repo greps.
const REMOVED = [
	["src", "i18n", "en.ts"],
	["src", "i18n", "es.ts"],
	["src", "i18n", "utils.ts"],
	["src", "components", "Hero.astro"],
	["src", "components", "PricingCard.astro"],
	["pnpm-lock.yaml"],
	["pnpm-workspace.yaml"],
].map((parts) => parts.join("/"));

const TEXT_EXT = /\.(ts|astro|mjs|js|sh|json|css|html|md|yml|yaml)$/;
const DEAD_REF = new RegExp(
	[
		["src", "i18n", ""].join("/"),
		["i18n", "(?:en|es|utils)(?:\\.ts)?"].join("/"),
		"Hero\\.astro",
		"PricingCard\\.astro",
		"og-image\\.jpg",
	].join("|"),
);
const SELF = ["tests", "unit", "no-dead-code-references.test.ts"].join("/");
// The brand generator produces the JPEG; it is not a consumer.
const OG_PRODUCER = ["scripts", "brand", "generate-brand.mjs"].join("/");
const OG_NAME = ["og-image", "jpg"].join(".");

function textFiles(dir: string): string[] {
	return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
		const path = join(dir, entry.name);
		if (entry.isDirectory()) return textFiles(path);
		return TEXT_EXT.test(entry.name) && path !== SELF ? [path] : [];
	});
}

test("removed dead files are gone", () => {
	for (const file of REMOVED) {
		assert.equal(existsSync(file), false, `${file} still exists`);
	}
});

test("no live code references the removed modules, components or image", () => {
	const files = ["src", "scripts", "tests"].flatMap(textFiles);
	const hits: string[] = [];
	for (const file of files) {
		const source = readFileSync(file, "utf8");
		const content = file === OG_PRODUCER ? source.replaceAll(OG_NAME, "") : source;
		if (DEAD_REF.test(content)) hits.push(file);
	}
	assert.deepEqual(hits, [], `stale references in: ${hits.join(", ")}`);
});
