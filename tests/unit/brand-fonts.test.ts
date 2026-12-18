/**
 * Self-hosted typography tests — T1 "Space Grotesk + Inter".
 * Ensures fonts are declared from local @fontsource-variable files only,
 * with font-display: swap, and that no Google Fonts origins remain.
 */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";
import assert from "node:assert/strict";

const repoRoot = fileURLToPath(new URL("../../", import.meta.url));
const globalCss = readFileSync(repoRoot + "src/styles/global.css", "utf8");
const layout = readFileSync(repoRoot + "src/layouts/Layout.astro", "utf8");

test("global.css declares the three brand families with font-display: swap", () => {
	for (const family of ["Inter Variable", "Space Grotesk Variable", "JetBrains Mono Variable"]) {
		const faceRe = new RegExp(`@font-face\\s*\\{[^}]*font-family:\\s*['"]${family}['"][^}]*\\}`, "g");
		const faces = globalCss.match(faceRe);
		assert.ok(faces && faces.length > 0, `missing @font-face for ${family}`);
		for (const face of faces) {
			assert.match(face, /font-display:\s*swap/, `${family} face must use font-display: swap`);
			assert.match(face, /format\('woff2-variations'\)/, `${family} face must load a local woff2 variable file`);
		}
	}
});

test("only latin and latin-ext font files are referenced", () => {
	const files = globalCss.match(/@fontsource-variable\/[a-z-]+\/files\/[a-z0-9-]+\.woff2/g) ?? [];
	assert.ok(files.length > 0, "global.css must reference @fontsource-variable woff2 files");
	for (const file of files) {
		assert.match(file, /-latin(-ext)?-/, `unexpected subset in ${file}`);
	}
});

test("Layout.astro loads no Google Fonts origins", () => {
	assert.doesNotMatch(layout, /fonts\.googleapis\.com/);
	assert.doesNotMatch(layout, /fonts\.gstatic\.com/);
});

test("CSP serves fonts from 'self' only", () => {
	const csp = layout.match(/Content-Security-Policy" content="([^"]+)"/);
	assert.ok(csp, "Layout.astro must declare a CSP meta tag");
	const content = csp[1];
	assert.match(content, /font-src 'self'/);
	assert.doesNotMatch(content, /fonts\.googleapis\.com|fonts\.gstatic\.com/);
});

test("Space Grotesk is the display face and Inter the body face", () => {
	assert.match(globalCss, /--font-display:\s*'Space Grotesk Variable'/);
	assert.match(globalCss, /--font-sans:\s*'Inter Variable'/);
	assert.match(globalCss, /--font-mono:\s*'JetBrains Mono Variable'/);
});
