#!/usr/bin/env node
/**
 * SabaTech brand asset generator — "L1 shield-circuit" identity (P1 palette).
 *
 * Regenerates, from this repo alone:
 *   public/brand/logo.svg            horizontal icon + wordmark
 *   public/brand/logo-icon.svg       icon only
 *   public/brand/logo-wordmark.svg   wordmark only
 *   public/brand/logo-mono-light.svg light monochrome (for dark backgrounds)
 *   public/brand/logo-mono-dark.svg  dark monochrome (for light backgrounds)
 *   public/favicon.svg               simplified icon, legible at 16 px
 *   public/favicon.ico               16/32/48 PNG entries wrapped as ICO
 *   public/og-image.png              1200x630 share image (Chromium render)
 *   public/og-image.jpg              JPEG variant of the share image
 *
 * Usage: node scripts/brand/generate-brand.mjs [--skip-og]
 * Requires: devDependencies (sharp, @fontsource-variable/*) installed and a
 * Chromium binary (Playwright cache, override with CHROME_BIN).
 */
import { mkdirSync, writeFileSync, existsSync, readdirSync, mkdtempSync, rmSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";
import { homedir, tmpdir } from "node:os";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const publicDir = join(root, "public");
const brandDir = join(publicDir, "brand");

// ---------------------------------------------------------------------------
// Palette P1 Deep Tech Cyan+ (mirrors src/styles/tokens.css)
// ---------------------------------------------------------------------------
const C = {
	bg: "#0a1220",
	surface: "#101c2e",
	text: "#e6edf7",
	textSecondary: "#9ba3ae",
	primary: "#00d4ff",
	primaryDeep: "#2b93dd",
	shieldFill: "rgba(0,212,255,0.05)",
	shieldStroke: "rgba(0,212,255,0.4)",
	monoLight: "#e6edf7",
	monoDark: "#0a1220",
};

// ---------------------------------------------------------------------------
// Mark geometry — an S routed as a PCB trace inside a shield (64x64 grid).
// Keep in sync with src/components/Logo.astro.
// ---------------------------------------------------------------------------
const SHIELD_PATH = "M32 5 L52 12 V30 C52 44.5 43.5 53.5 32 59 C20.5 53.5 12 44.5 12 30 V12 Z";
const TRACE_PATH = "M43 24 H27 V33 H37 V42 H21";
const PADS = [
	{ cx: 43, cy: 24, r: 3.2 },
	{ cx: 21, cy: 42, r: 3.2 },
];

const FONT_STACK = "'Space Grotesk Variable','Space Grotesk','Inter Variable',Inter,system-ui,sans-serif";

/** Standard-color icon. */
function iconSvg({ shieldStroke = C.shieldStroke, shieldFill = C.shieldFill, trace = C.primary } = {}) {
	const pads = PADS.map((p) => `<circle cx="${p.cx}" cy="${p.cy}" r="${p.r}" fill="${trace}"/>`).join("\n\t");
	return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
	<path d="${SHIELD_PATH}" fill="${shieldFill}" stroke="${shieldStroke}" stroke-width="2.5" stroke-linejoin="round"/>
	<path d="${TRACE_PATH}" stroke="${trace}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
	${pads}
</svg>
`;
}

/** Simplified icon for tiny sizes: thicker strokes, no fill, no semi-opaque parts. */
function faviconSvg() {
	const pads = PADS.map((p) => `<circle cx="${p.cx}" cy="${p.cy}" r="4"/>`).join("\n\t");
	return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
	<path d="${SHIELD_PATH}" stroke="${C.primary}" stroke-width="4" stroke-linejoin="round"/>
	<path d="${TRACE_PATH}" stroke="${C.primary}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
	${pads}
</svg>
`;
}

function wordmarkSvg({ color = C.text, accentFrom = C.primary, accentTo = C.primaryDeep, accent = true } = {}) {
	const techFill = accent
		? `url(#wt-gradient)`
		: color;
	return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 158 40" fill="none">
	<defs>
		<linearGradient id="wt-gradient" x1="0" y1="0" x2="1" y2="0">
			<stop offset="0" stop-color="${accentFrom}"/>
			<stop offset="1" stop-color="${accentTo}"/>
		</linearGradient>
	</defs>
	<text x="0" y="30" font-family="${FONT_STACK}" font-weight="700" font-size="30" letter-spacing="-0.5" fill="${color}">Saba<tspan fill="${techFill}">Tech</tspan></text>
</svg>
`;
}

function horizontalSvg({ mono = null } = {}) {
	const color = mono ?? C.text;
	const trace = mono ?? C.primary;
	const shieldStroke = mono
		? hexWithAlpha(mono, 0.5)
		: C.shieldStroke;
	const shieldFill = mono ? "none" : C.shieldFill;
	const techFill = mono ? color : `url(#lg-gradient)`;
	return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 232 64" fill="none">
	<defs>
		<linearGradient id="lg-gradient" x1="0" y1="0" x2="1" y2="0">
			<stop offset="0" stop-color="${C.primary}"/>
			<stop offset="1" stop-color="${C.primaryDeep}"/>
		</linearGradient>
	</defs>
	<g transform="translate(4,4) scale(0.875)">
		<path d="${SHIELD_PATH}" fill="${shieldFill}" stroke="${shieldStroke}" stroke-width="2.5" stroke-linejoin="round"/>
		<path d="${TRACE_PATH}" stroke="${trace}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
		${PADS.map((p) => `<circle cx="${p.cx}" cy="${p.cy}" r="${p.r}" fill="${trace}"/>`).join("\n\t\t")}
	</g>
	<text x="74" y="42" font-family="${FONT_STACK}" font-weight="700" font-size="30" letter-spacing="-0.5" fill="${color}">Saba<tspan fill="${techFill}">Tech</tspan></text>
</svg>
`;
}

function hexWithAlpha(hex, alpha) {
	const n = hex.replace("#", "");
	const r = parseInt(n.slice(0, 2), 16);
	const g = parseInt(n.slice(2, 4), 16);
	const b = parseInt(n.slice(4, 6), 16);
	return `rgba(${r},${g},${b},${alpha})`;
}

// ---------------------------------------------------------------------------
// Emit SVG assets
// ---------------------------------------------------------------------------
mkdirSync(brandDir, { recursive: true });
writeFileSync(join(brandDir, "logo.svg"), horizontalSvg());
writeFileSync(join(brandDir, "logo-icon.svg"), iconSvg());
writeFileSync(join(brandDir, "logo-wordmark.svg"), wordmarkSvg());
writeFileSync(join(brandDir, "logo-mono-light.svg"), horizontalSvg({ mono: C.monoLight }));
writeFileSync(join(brandDir, "logo-mono-dark.svg"), horizontalSvg({ mono: C.monoDark }));
writeFileSync(join(publicDir, "favicon.svg"), faviconSvg());
console.log("SVG assets written to public/brand/ and public/favicon.svg");

// ---------------------------------------------------------------------------
// favicon.ico — 16/32/48 PNG entries (sharp) wrapped in a minimal ICO container
// ---------------------------------------------------------------------------
const sharp = (await import("sharp")).default;
const faviconSvgBuffer = Buffer.from(faviconSvg());

async function renderIconPng(size) {
	return sharp(faviconSvgBuffer, { density: 72 * (64 / size) })
		.resize(size, size)
		.png()
		.toBuffer();
}

async function writeIco() {
	const sizes = [16, 32, 48];
	const pngs = [];
	for (const size of sizes) pngs.push(await renderIconPng(size));

	const header = Buffer.alloc(6);
	header.writeUInt16LE(0, 0); // reserved
	header.writeUInt16LE(1, 2); // type: icon
	header.writeUInt16LE(pngs.length, 4);

	const entries = [];
	let offset = 6 + 16 * pngs.length;
	pngs.forEach((png, i) => {
		const size = sizes[i];
		const entry = Buffer.alloc(16);
		entry.writeUInt8(size === 256 ? 0 : size, 0); // width
		entry.writeUInt8(size === 256 ? 0 : size, 1); // height
		entry.writeUInt8(0, 2); // palette
		entry.writeUInt8(0, 3); // reserved
		entry.writeUInt16LE(1, 4); // color planes
		entry.writeUInt16LE(32, 6); // bits per pixel
		entry.writeUInt32LE(png.length, 8);
		entry.writeUInt32LE(offset, 12);
		offset += png.length;
		entries.push(entry);
	});

	writeFileSync(join(publicDir, "favicon.ico"), Buffer.concat([header, ...entries, ...pngs]));
	console.log("favicon.ico written (16/32/48)");
}
await writeIco();

// ---------------------------------------------------------------------------
// og-image — rendered by headless Chromium so the real brand fonts are used
// ---------------------------------------------------------------------------
function findChromium() {
	if (process.env.CHROME_BIN && existsSync(process.env.CHROME_BIN)) return process.env.CHROME_BIN;
	const cache = join(homedir(), ".cache", "ms-playwright");
	if (!existsSync(cache)) return null;
	const dirs = readdirSync(cache).filter((d) => d.startsWith("chromium-")).sort();
	for (const d of dirs.reverse()) {
		for (const sub of ["chrome-linux64", "chrome-linux"]) {
			const bin = join(cache, d, sub, "chrome");
			if (existsSync(bin)) return bin;
		}
	}
	return null;
}

const ogSvgIcon = iconSvg().replace("<svg ", '<svg width="88" height="88" ');

const ogHtml = `<!doctype html>
<html>
<head>
<meta charset="utf-8">
<style>
	@font-face {
		font-family: 'Space Grotesk Variable';
		font-weight: 300 700;
		src: url('file://${join(root, "node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2")}') format('woff2-variations');
	}
	@font-face {
		font-family: 'Inter Variable';
		font-weight: 100 900;
		src: url('file://${join(root, "node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2")}') format('woff2-variations');
	}
	* { margin: 0; box-sizing: border-box; }
	body {
		width: 1200px; height: 630px; overflow: hidden;
		background: ${C.bg};
		font-family: 'Inter Variable', Inter, sans-serif;
		color: ${C.text};
		position: relative;
	}
	.glow {
		position: absolute; inset: 0;
		background:
			radial-gradient(700px 420px at 12% -6%, rgba(0,212,255,0.13), transparent 70%),
			radial-gradient(520px 360px at 96% 108%, rgba(124,58,237,0.10), transparent 70%);
	}
	.grid {
		position: absolute; inset: 0; opacity: 0.5;
		background-image:
			linear-gradient(rgba(155,163,174,0.06) 1px, transparent 1px),
			linear-gradient(90deg, rgba(155,163,174,0.06) 1px, transparent 1px);
		background-size: 60px 60px;
	}
	.frame { position: relative; height: 100%; padding: 64px 80px; display: flex; flex-direction: column; }
	.brand { display: flex; align-items: center; gap: 18px; }
	.brand .name { font-family: 'Space Grotesk Variable', sans-serif; font-weight: 700; font-size: 40px; letter-spacing: -0.5px; }
	.brand .name .tech { background: linear-gradient(90deg, ${C.primary}, ${C.primaryDeep}); -webkit-background-clip: text; background-clip: text; color: transparent; }
	h1 {
		margin-top: auto;
		font-family: 'Space Grotesk Variable', sans-serif;
		font-weight: 700; font-size: 58px; line-height: 1.12; letter-spacing: -1px;
		max-width: 1000px;
	}
	h1 .ai { color: #a78bfa; }
	h1 .era { color: ${C.primary}; }
	.footer { margin-top: auto; display: flex; justify-content: space-between; align-items: center; }
	.url { font-size: 26px; color: ${C.textSecondary}; letter-spacing: 0.5px; }
	.tag { font-size: 20px; color: ${C.textSecondary}; border: 1px solid rgba(155,163,174,0.35); border-radius: 999px; padding: 8px 20px; }
</style>
</head>
<body>
	<div class="glow"></div>
	<div class="grid"></div>
	<div class="frame">
		<div class="brand">
			${ogSvgIcon}
			<div class="name">Saba<span class="tech">Tech</span></div>
		</div>
		<h1>Agentic QA Automation &amp; Security<br>for the <span class="ai">AI</span> <span class="era">Era</span></h1>
		<div class="footer">
			<div class="url">sabatech.dev</div>
			<div class="tag">Agentic QA &middot; Security &middot; AI Orchestration</div>
		</div>
	</div>
</body>
</html>
`;

async function writeOg() {
	const chrome = findChromium();
	const tmpDir = mkdtempSync(join(tmpdir(), "sabatech-brand-"));
	const htmlPath = join(tmpDir, "og.html");
	const pngPath = join(publicDir, "og-image.png");
	writeFileSync(htmlPath, ogHtml);

	try {
		if (!chrome) {
			console.warn("No Chromium found; og-image NOT regenerated. Set CHROME_BIN and rerun.");
			return;
		}
		// Chromium needs --no-sandbox when running as root. Some distros
		// (Ubuntu 23.10+ with unprivileged user namespaces disabled by
		// AppArmor) also fail with the sandbox as non-root; retry once with
		// --no-sandbox in that case so the script still works there.
		const asRoot = typeof process.getuid === "function" && process.getuid() === 0;
		const runChromium = (flags) => execFileSync(chrome, [
			"--headless=new",
			...flags,
			"--disable-gpu",
			"--hide-scrollbars",
			"--force-device-scale-factor=1",
			"--window-size=1200,630",
			"--virtual-time-budget=10000",
			`--screenshot=${pngPath}`,
			`file://${htmlPath}`,
		], { stdio: "pipe" });

		try {
			runChromium(asRoot ? ["--no-sandbox"] : []);
		} catch (err) {
			if (asRoot) throw err;
			console.warn("Chromium failed with its sandbox; retrying with --no-sandbox.");
			runChromium(["--no-sandbox"]);
		}

		await sharp(pngPath).jpeg({ quality: 90 }).toFile(join(publicDir, "og-image.jpg"));
		console.log("og-image.png / og-image.jpg written (1200x630)");
	} finally {
		rmSync(tmpDir, { recursive: true, force: true });
	}
}

if (!process.argv.includes("--skip-og")) {
	await writeOg();
}
