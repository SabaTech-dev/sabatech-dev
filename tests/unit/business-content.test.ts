import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

// Guards the business data and copy fixed in T3 against built HTML in dist/.
// ponytail: reads dist/, so run `npm run build` first; skipped when absent.

const DIST = join(process.cwd(), "dist");

function html(file: string): string | null {
	const path = join(DIST, file);
	return existsSync(path) ? readFileSync(path, "utf8") : null;
}

// ponytail: indexOf/slice instead of a script-matching regex (CodeQL flags those as sanitizers).
function splitMarkup(file: string): { visible: string; scripts: string } | null {
	const source = html(file);
	if (source === null) return null;
	const startTag = "<script";
	const endTag = "</script>";
	let visible = "";
	let scripts = "";
	let pos = 0;
	for (;;) {
		const start = source.indexOf(startTag, pos);
		if (start === -1) return { visible: visible + source.slice(pos), scripts };
		visible += source.slice(pos, start);
		const end = source.indexOf(endTag, start + startTag.length);
		if (end === -1) return { visible, scripts };
		scripts += source.slice(start, end + endTag.length);
		pos = end + endTag.length;
	}
}

function translations(file: string): Record<"en" | "es", Record<string, string>> {
	const source = html(file);
	assert.ok(source, `dist/${file} must be built`);
	const match = source.match(
		/<script id="i18n-page-translations"[^>]*>([\s\S]*?)<\/script>/,
	);
	assert.ok(match, `i18n-page-translations found in dist/${file}`);
	return JSON.parse(match[1]);
}

// Negative copy guards both visible markup and EN/ES dictionary values (shown after language toggle).
function negativeCopy(file: string, parts: { visible: string; scripts: string }): string {
	const dict = translations(file);
	return [parts.visible, ...Object.values(dict.en), ...Object.values(dict.es)].join("\n");
}

function allHtmlFiles(dir: string): string[] {
	return readdirSync(dir).flatMap((entry) => {
		const path = join(dir, entry);
		return statSync(path).isDirectory()
			? allHtmlFiles(path)
			: entry.endsWith(".html") ? [path] : [];
	});
}

function metaDescription(file: string): string {
	const source = html(file);
	assert.ok(source, `dist/${file} must be built`);
	const match = source.match(/<meta name="description" content="([^"]+)"/);
	assert.ok(match, `meta description found in dist/${file}`);
	return match![1];
}

test("no Coder card and Reviewer present on / and /team", (t) => {
	const home = splitMarkup("index.html");
	const team = splitMarkup("team/index.html");
	if (!home || !team) {
		t.skip("dist not built yet (run npm run build)");
		return;
	}
	for (const [name, file, parts] of [["/", "index.html", home], ["/team", "team/index.html", team]] as const) {
		const copy = negativeCopy(file, parts);
		assert.ok(!parts.visible.includes("Coder"), `"Coder" still present on ${name}`);
		assert.ok(!parts.scripts.includes("Coder"), `"Coder" still present in the dictionary of ${name}`);
		assert.ok(!/data-i18n="[^"]*coder/.test(parts.visible), `coder i18n key still used on ${name}`);
		assert.ok(parts.visible.includes("Reviewer"), `Reviewer card missing on ${name}`);
		assert.ok(parts.visible.includes("OpenCode"), `OpenCode missing on ${name}`);
		assert.ok(
			!copy.includes("6 specialized AI agents") &&
			!copy.includes("6 agentes de IA especializados"),
			`stale count of 6 agents on ${name}`,
		);
	}
	const homeDict = translations("index.html");
	const teamDict = translations("team/index.html");
	assert.equal(homeDict.es["home.agents.opencode.desc"], "Agente externo (SDD)");
	assert.match(homeDict.en["home.agents.opencode.desc"], /External Agent/);
	assert.equal(teamDict.es["team.opencode.subtitle"], "Agente externo");
	assert.equal(teamDict.en["team.opencode.subtitle"], "External Agent");
});

test("headline Alfred + OpenCode coordinate 5 specialized agents on / and /team", (t) => {
	const home = splitMarkup("index.html");
	const team = splitMarkup("team/index.html");
	if (!home || !team) {
		t.skip("dist not built yet (run npm run build)");
		return;
	}
	for (const parts of [home, team]) {
		assert.ok(
			parts.visible.includes("Alfred + OpenCode coordinate 5 specialized agents"),
			"EN headline missing in rendered markup",
		);
		assert.ok(
			parts.scripts.includes("Alfred + OpenCode coordinan 5 agentes especializados"),
			"ES headline missing in translation dictionary",
		);
	}
});

test("10+ years experience and 5+ leading critical projects on /about and /team", (t) => {
	const about = splitMarkup("about/index.html");
	const team = splitMarkup("team/index.html");
	if (!about || !team) {
		t.skip("dist not built yet (run npm run build)");
		return;
	}
	for (const parts of [about, team]) {
		assert.ok(
			parts.visible.includes("10+ years of experience, 5+ leading critical projects"),
			"EN experience wording missing in rendered markup",
		);
		assert.ok(
			parts.scripts.includes("más de 10 años de experiencia, 5+ liderando proyectos críticos"),
			"ES experience wording missing in translation dictionary",
		);
	}
});

test("pricing early access program, no Founding Partners or Public GA", (t) => {
	const pricing = splitMarkup("pricing/index.html");
	const qa = splitMarkup("qa-framework/index.html");
	if (!pricing || !qa) {
		t.skip("dist not built yet (run npm run build)");
		return;
	}
	assert.ok(pricing.visible.includes("Early access program pricing"), "EN early access title missing");
	assert.ok(pricing.scripts.includes("Precios del programa de acceso anticipado"), "ES early access title missing");
	const copy = negativeCopy("pricing/index.html", pricing);
	for (const banned of ["Founding Partners", "Public GA", "€497", "€500", "€999", "/dev/year"]) {
		assert.ok(!copy.includes(banned), `stale string "${banned}" on /pricing`);
	}
	assert.ok(qa.visible.includes("Early Access"), "/qa-framework must keep its Early Access CTA");
});

test("security service names and prices match on /pricing and /security", (t) => {
	const files = ["pricing/index.html", "security/index.html"];
	if (!files.every((file) => existsSync(join(DIST, file)))) {
		t.skip("dist not built yet (run npm run build)");
		return;
	}
	for (const file of files) {
		const parts = splitMarkup(file)!;
		for (const expected of [
			"Security Assessment",
			"Advanced Audit",
			"Managed Security",
			"499",
			"1,499",
			"3,999",
		]) {
			assert.ok(parts.visible.includes(expected), `"${expected}" missing in rendered markup of ${file}`);
		}
		for (const expected of ["Evaluación de seguridad", "Auditoría avanzada", "Seguridad gestionada"]) {
			assert.ok(parts.scripts.includes(expected), `ES service "${expected}" missing in dictionary of ${file}`);
		}
	}
	const esPrices = Object.values(translations("pricing/index.html").es).join(" ");
	for (const expected of ["1.499", "3.999"]) {
		assert.ok(esPrices.includes(expected), `ES price "${expected}" missing on /pricing`);
	}
	// /security has no Spanish price strings yet; a literal check needs a page change (out of scope).
});

test("no model name on /team and Spanish copy fixes on /team and /", (t) => {
	const team = splitMarkup("team/index.html");
	const home = splitMarkup("index.html");
	if (!team || !home) {
		t.skip("dist not built yet (run npm run build)");
		return;
	}
	assert.ok(!/deepseek/i.test(negativeCopy("team/index.html", team)), "model name still present on /team");
	assert.ok(
		team.visible.includes("powered by AI models on our own infrastructure"),
		"neutral infrastructure wording missing in /team markup",
	);
	assert.ok(
		team.scripts.includes("impulsado por modelos de IA en nuestra infraestructura"),
		"neutral ES infrastructure wording missing in /team dictionary",
	);
	const teamDict = translations("team/index.html");
	const esText = Object.values(teamDict.es).join(" ");
	for (const banned of [
		"enroutándolas",
		"Engagement con clientes",
		"Skills",
		"routing",
		"reporting",
		"cross-agente",
		"threat landscapes",
		"zero-defect",
		"por delante de la curva",
	]) {
		assert.ok(!esText.includes(banned), `stale Spanish wording "${banned}" on /team`);
	}
	const teamCopy = negativeCopy("team/index.html", team);
	for (const banned of ["enroutándolas", "Engagement con clientes", "cross-agente", "por delante de la curva"]) {
		assert.ok(!teamCopy.includes(banned), `stale Spanish wording "${banned}" on /team`);
	}
	assert.equal(teamDict.es["team.saba.skills"], "Competencias");
	assert.equal(teamDict.es["team.saba.r5"], "Atención al cliente y aseguramiento de calidad en entregas");
	assert.ok(teamDict.es["team.alfred.bio"].includes("enrutándolas"));
	assert.ok(teamDict.es["team.alfred.r1"].includes("enrutamiento"));
	assert.ok(teamDict.es["team.alfred.r2"].includes("informes"));
	assert.ok(teamDict.es["team.alfred.r4"].includes("entre agentes"));
	assert.ok(teamDict.es["team.agent.security.desc"].includes("panorama de amenazas"));
	assert.ok(teamDict.es["team.agent.qa.desc"].includes("detectar defectos"));
	assert.ok(teamDict.es["team.agent.research.desc"].includes("al día"));
	const homeDict = translations("index.html");
	for (const banned of [
		"Automatización QA Agenética & Seguridad",
		"Lo Que Construimos",
		"Por Qué SabaTech",
		"Velocidad Sin Compromiso",
	]) {
		assert.ok(!Object.values(homeDict.es).includes(banned), `stale ES string "${banned}" on /`);
	}
	for (const expected of [
		"Automatización QA agéntica y seguridad",
		"Qué construimos",
		"Por qué SabaTech",
	]) {
		assert.ok(Object.values(homeDict.es).includes(expected), `missing ES heading "${expected}" on /`);
	}
});

test("EN/ES dictionary key parity on edited pages", (t) => {
	const files = [
		"index.html",
		"about/index.html",
		"team/index.html",
		"pricing/index.html",
		"security/index.html",
		"qa-framework/index.html",
		"saba-agent-os/index.html",
		"jose/index.html",
		"contact/index.html",
	];
	if (!files.every((file) => existsSync(join(DIST, file)))) {
		t.skip("dist not built yet (run npm run build)");
		return;
	}
	for (const file of files) {
		const dict = translations(file);
		const enKeys = Object.keys(dict.en).sort();
		const esKeys = Object.keys(dict.es).sort();
		assert.deepEqual(esKeys, enKeys, `i18n key parity broken in dist/${file}`);
	}
});

test("/pricing has a unique English meta description with no prices", (t) => {
	if (!existsSync(DIST)) {
		t.skip("dist not built yet (run npm run build)");
		return;
	}
	const description = metaDescription("pricing/index.html");
	assert.ok(description.length > 0 && description.length <= 160, "pricing meta description length");
	assert.ok(!/[$€]|\d+/.test(description), "pricing meta description must not contain prices");
	const others = allHtmlFiles(DIST).filter((path) => !path.endsWith("pricing/index.html"));
	for (const path of others) {
		assert.notEqual(metaDescription(path.slice(DIST.length + 1)), description, `duplicate meta description in ${path}`);
	}
});

test("home service links use descriptive text in both languages", (t) => {
	const home = splitMarkup("index.html");
	if (!home) {
		t.skip("dist not built yet (run npm run build)");
		return;
	}
	const copy = negativeCopy("index.html", home);
	for (const generic of ["Learn More", "Más Información"]) {
		assert.ok(!copy.includes(`>${generic}</`), `generic link text "${generic}" must be gone`);
	}
	for (const text of ["More about QA-FRAMEWORK", "More about security", "More about the voice assistant"]) {
		assert.ok(home.visible.includes(text), `canonical link text "${text}" must be present`);
	}
	for (const text of ["Más sobre QA-FRAMEWORK", "Más sobre seguridad", "Más sobre el asistente de voz"]) {
		assert.ok(home.scripts.includes(text), `ES canonical link text "${text}" must be present in dictionary`);
	}
});

test("substantiated Saba Agent OS metrics, canonical CTAs and no unverifiable superlatives", (t) => {
	const pages = [
		"index.html",
		"about/index.html",
		"team/index.html",
		"qa-framework/index.html",
		"saba-agent-os/index.html",
		"pricing/index.html",
		"security/index.html",
		"jose/index.html",
		"contact/index.html",
	];
	if (!pages.every((file) => existsSync(join(DIST, file)))) {
		t.skip("dist not built yet (run npm run build)");
		return;
	}
	const sabaos = splitMarkup("saba-agent-os/index.html")!;
	const sabaCopy = negativeCopy("saba-agent-os/index.html", sabaos);
	assert.ok(!sabaCopy.includes("99.9"), "unsubstantiated 99.9% uptime must be gone from /saba-agent-os");
	assert.ok(sabaCopy.includes("1,500+"), "EN 1,500+ tasks completed must be present");
	assert.ok(sabaCopy.includes("1.500+"), "ES 1.500+ tareas completadas must be present");
	assert.ok(sabaCopy.includes("200+"), "substantiated 200+ stat stays on /saba-agent-os");
	const sabaDict = translations("saba-agent-os/index.html");
	assert.equal(sabaDict.en["sabaos.metrics.completed"], "tasks completed");
	assert.equal(sabaDict.es["sabaos.metrics.completed"], "tareas completadas");

	const layoutBundles = readdirSync(join(DIST, "_astro")).filter((name) =>
		name.startsWith("Layout.astro_astro_type_script_index_"),
	);
	assert.ok(
		layoutBundles.some((name) =>
			readFileSync(join(DIST, "_astro", name), "utf8").includes("Solicitar auditoría gratuita"),
		),
		"canonical ES nav contact CTA in Layout bundle",
	);
	const banned = [
		"Start Free Audit",
		"Start Free Trial",
		"Start Pilot",
		"Book Security Assessment",
		"Iniciar Auditoría Gratuita",
		"the first QA framework built",
		"No competitor offers this",
		"never sleeps",
	];
	const contactCtaPages = [
		"index.html",
		"qa-framework/index.html",
		"saba-agent-os/index.html",
		"pricing/index.html",
		"security/index.html",
	];
	for (const file of pages) {
		const parts = splitMarkup(file)!;
		const copy = negativeCopy(file, parts);
		for (const stale of banned) {
			assert.ok(!copy.includes(stale), `stale claim or CTA "${stale}" still present in dist/${file}`);
		}
		if (parts.visible.includes('href="/contact"')) {
			assert.ok(
				parts.visible.includes("Request a free audit"),
				`canonical EN contact CTA missing in dist/${file}`,
			);
		}
		if (contactCtaPages.includes(file)) {
			const dict = translations(file);
			assert.ok(
				Object.values(dict.en).includes("Request a free audit"),
				`canonical EN contact CTA missing in dictionary of dist/${file}`,
			);
			assert.ok(
				Object.values(dict.es).includes("Solicitar auditoría gratuita"),
				`canonical ES contact CTA missing in dictionary of dist/${file}`,
			);
		}
	}
});
