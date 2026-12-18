/**
 * Brand contrast tests — palette "P1 Deep Tech Cyan+".
 *
 * Reads the REAL token values from src/styles/tokens.css (canonical source)
 * and cross-checks that src/styles/global.css keeps the same values, then
 * verifies WCAG contrast ratios for the core text pairs.
 *
 * Requirement: >= 4.5:1 for
 *   - body text on background
 *   - secondary text on background
 *   - button text on primary
 *   - text on surface
 */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";
import assert from "node:assert/strict";

const repoRoot = fileURLToPath(new URL("../../", import.meta.url));
const TOKENS_PATH = repoRoot + "src/styles/tokens.css";
const GLOBAL_CSS_PATH = repoRoot + "src/styles/global.css";

/** Parse `--color-<name>: <value>` declarations from a CSS file. */
function parseColorTokens(css: string): Map<string, string> {
	const map = new Map<string, string>();
	const re = /--color-([a-z0-9-]+)\s*:\s*(#[0-9a-fA-F]{6}\b)/g;
	let m: RegExpExecArray | null;
	while ((m = re.exec(css)) !== null) {
		const name = m[1];
		const value = m[2].toLowerCase();
		// First declaration wins so @theme-style redefinitions do not shadow
		// the canonical token block order within one file.
		if (!map.has(name)) map.set(name, value);
	}
	return map;
}

function luminance(hex: string): number {
	const c = hex.replace("#", "");
	const channels = [0, 2, 4].map((i) => parseInt(c.slice(i, i + 2), 16) / 255);
	const [r, g, b] = channels.map((v) =>
		v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4),
	);
	return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrastRatio(fg: string, bg: string): number {
	const l1 = luminance(fg);
	const l2 = luminance(bg);
	const [hi, lo] = l1 >= l2 ? [l1, l2] : [l2, l1];
	return (hi + 0.05) / (lo + 0.05);
}

const tokens = parseColorTokens(readFileSync(TOKENS_PATH, "utf8"));

/** Resolve a token by any of its names; first existing name wins. */
function token(...names: string[]): string {
	for (const n of names) {
		const v = tokens.get(n);
		if (v !== undefined) return v;
	}
	throw new Error(
		`Missing token(s) ${names.join(", ")} in src/styles/tokens.css — ` +
			"define the P1 core tokens first.",
	);
}

test("P1 core color tokens exist", () => {
	for (const name of [
		"bg",
		"surface",
		"text",
		"text-secondary",
		"primary",
		"primary-hover",
		"text-on-primary",
		"border",
		"input-border",
		"success",
		"ai",
		"ai-text",
	]) {
		assert.ok(
			tokens.has(name),
			`--color-${name} must be defined in src/styles/tokens.css`,
		);
	}
});

test("body text on background has at least 4.5:1 contrast", () => {
	const ratio = contrastRatio(token("text"), token("bg"));
	assert.ok(
		ratio >= 4.5,
		`text ${token("text")} on bg ${token("bg")} = ${ratio.toFixed(2)}:1`,
	);
});

test("secondary text on background has at least 4.5:1 contrast", () => {
	const ratio = contrastRatio(token("text-secondary"), token("bg"));
	assert.ok(
		ratio >= 4.5,
		`text-secondary ${token("text-secondary")} on bg ${token("bg")} = ${ratio.toFixed(2)}:1`,
	);
});

test("button text on primary has at least 4.5:1 contrast", () => {
	const ratio = contrastRatio(token("text-on-primary"), token("primary"));
	assert.ok(
		ratio >= 4.5,
		`text-on-primary ${token("text-on-primary")} on primary ${token("primary")} = ${ratio.toFixed(2)}:1`,
	);
});

test("text on surface has at least 4.5:1 contrast", () => {
	const ratio = contrastRatio(token("text"), token("surface"));
	assert.ok(
		ratio >= 4.5,
		`text ${token("text")} on surface ${token("surface")} = ${ratio.toFixed(2)}:1`,
	);
});

test("form field borders have at least 3:1 contrast on surface (WCAG non-text)", () => {
	const ratio = contrastRatio(token("input-border"), token("surface"));
	assert.ok(
		ratio >= 3,
		`input-border ${token("input-border")} on surface ${token("surface")} = ${ratio.toFixed(2)}:1`,
	);
});

test("AI violet stays legible when used as text", () => {
	const ratio = contrastRatio(token("ai-text"), token("bg"));
	assert.ok(
		ratio >= 4.5,
		`ai-text ${token("ai-text")} on bg ${token("bg")} = ${ratio.toFixed(2)}:1`,
	);
});

test("primary hover keeps contrast as a text/accent color", () => {
	const ratio = contrastRatio(token("primary-hover"), token("bg"));
	assert.ok(ratio >= 4.5, `primary-hover on bg = ${ratio.toFixed(2)}:1`);
});

test("global.css @theme keeps the same core values as tokens.css", () => {
	const themeVars = parseColorTokens(readFileSync(GLOBAL_CSS_PATH, "utf8"));
	const sharedPairs: Array<[string, string]> = [
		["bg", "midnight"],
		["surface", "surface"],
		["text", "white"],
		["text-secondary", "text-secondary"],
		["primary", "saba-teal"],
		["primary-hover", "saba-teal-hover"],
		["success", "code-green"],
		["input-border", "input-border"],
	];
	for (const [core, alias] of sharedPairs) {
		const canonical = tokens.get(core);
		const wired = themeVars.get(alias);
		assert.ok(canonical, `tokens.css must define --color-${core}`);
		assert.ok(wired, `global.css must define --color-${alias}`);
		assert.equal(
			wired,
			canonical,
			`--color-${alias} in global.css must match --color-${core} in tokens.css`,
		);
	}
});
