/**
 * Legacy color regression test — palette "P1 Deep Tech Cyan+".
 * No hex from the previous identity (old cyan #06b6d4 family, old navy
 * #0f172a family, AI lime #84cc16, old blue #3b82f6, old slate ramp)
 * may appear in src/. Hand-written colors must use tokens or the
 * repainted default scale instead.
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";
import assert from "node:assert/strict";

const repoRoot = fileURLToPath(new URL("../../", import.meta.url));
const srcDir = join(repoRoot, "src");
const EXTENSIONS = [".astro", ".css", ".ts", ".tsx", ".js", ".mjs", ".md", ".mdx"];

const LEGACY_HEXES = [
	"#06b6d4", "#0891b2", "#22d3ee", "#67e8f9", "#a5f3fc", "#0e7490", "#155e75", "#164e63", // old cyan family
	"#0f172a", "#1e3a5f", "#1e293b", "#172033", // old navy family
	"#84cc16", // old AI lime
	"#3b82f6", "#60a5fa", "#93c5fd", "#1d4ed8", "#1e40af", "#bfdbfe", // old blue family
	"#f8fafc", "#f1f5f9", "#e2e8f0", "#cbd5e1", "#94a3b8", "#64748b", "#475569", "#334155", // old slate ramp
];

function* walk(dir: string): Generator<string> {
	for (const entry of readdirSync(dir)) {
		const full = join(dir, entry);
		const st = statSync(full);
		if (st.isDirectory()) yield* walk(full);
		else if (EXTENSIONS.some((ext) => entry.endsWith(ext))) yield full;
	}
}

test("no legacy identity hex remains in src/", () => {
	const offenders: string[] = [];
	for (const file of walk(srcDir)) {
		const content = readFileSync(file, "utf8").toLowerCase();
		for (const hex of LEGACY_HEXES) {
			if (content.includes(hex)) offenders.push(`${file}: ${hex}`);
		}
	}
	assert.deepEqual(offenders, []);
});
