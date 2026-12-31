import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { countElement, extractJsonLd } from "../../scripts/ci/check-dist.mjs";

// Deterministic checks over the built HTML in dist/ (run `npm run build` first).
// ponytail: regex extraction on machine-generated HTML; swap in a parser only
// if these checks start missing real regressions.

const DIST = join(process.cwd(), "dist");

// Skipped, not failed, when no build exists (the `unit` CI job runs without one);
// the `integration` job builds first so every assertion runs there.
const distTest = (name: string, fn: () => void) =>
  test(name, { skip: !existsSync(DIST) && "dist/ not built (run npm run build)" }, fn);

function htmlFor(route: string): string {
  const candidates = [
    join(DIST, route, "index.html"),
    join(DIST, `${route}.html`),
    join(DIST, route),
  ];
  if (route === "/" || route === "") candidates.unshift(join(DIST, "index.html"));
  const file = candidates.find((p) => existsSync(p));
  assert.ok(file, `built HTML for ${route} not found (run npm run build)`);
  return readFileSync(file, "utf8");
}

function metaContent(html: string, name: string): string | null {
  const match = html.match(
    new RegExp(`<meta\\s+name="${name}"\\s+content="([^"]*)"`, "i"),
  );
  return match ? match[1] : null;
}

function titleOf(html: string): string | null {
  const match = html.match(/<title>([\s\S]*?)<\/title>/i);
  return match ? match[1].trim() : null;
}

function pageTranslations(html: string): Record<"en" | "es", Record<string, string>> {
  const match = html.match(
    /<script id="i18n-page-translations"[^>]*>([\s\S]*?)<\/script>/,
  );
  assert.ok(match, "i18n-page-translations script present");
  return JSON.parse(match[1]);
}

function visibleHtml(html: string): string {
  // Drop inline <script> blocks with indexOf/slice (no regex: CodeQL reads a
  // script-tag regex here as an incomplete sanitizer).
  let out = "";
  let rest = html;
  for (;;) {
    const open = rest.indexOf("<script");
    if (open < 0) return out + rest;
    const close = rest.indexOf("</script>", open);
    if (close < 0) return out + rest.slice(0, open);
    out += rest.slice(0, open);
    rest = rest.slice(close + "</script>".length);
  }
}

function layoutScript(): string {
  const layout = readFileSync(
    join(process.cwd(), "src", "layouts", "Layout.astro"),
    "utf8",
  );
  const start = layout.indexOf("        es: {");
  assert.ok(start >= 0, "Layout carries its ES dictionary");
  const es = layout.slice(start);
  return es.slice(0, es.indexOf("\n        },"));
}

distTest("dist/404.html exists with Layout, one h1 and links to home and blog", () => {
  const html = htmlFor("/404.html");
  assert.equal(countElement(html, "h1"), 1, "404 page has exactly one h1");
  assert.match(html, /<html lang="(es|en)"/);
  assert.match(html, /href="\/"/, "link to home");
  assert.match(html, /href="\/blog"/, "link to blog");
  assert.match(html, /<main id="main-content">/, "uses Layout");
  assert.ok(!metaContent(html, "description")?.includes("SabaTech: Agentic QA"), "own description");
});

distTest("/orquestacion is noindex and has its own title", () => {
  const orq = htmlFor("/orquestacion");
  const asistente = htmlFor("/asistente-conversacional");
  assert.match(orq, /<meta name="robots" content="[^"]*noindex/i);
  const orqTitle = titleOf(orq);
  assert.ok(orqTitle);
  assert.notEqual(orqTitle, titleOf(asistente), "must not duplicate /asistente-conversacional title");
});

distTest("legal pages default to Spanish with unique Spanish meta descriptions", () => {
  const routes = ["/privacy", "/terms", "/cookies"];
  const descriptions = new Set<string>();
  for (const route of routes) {
    const html = htmlFor(route);
    assert.match(html, /<html lang="es"/, `${route} renders lang="es"`);
    const title = titleOf(html) ?? "";
    const description = metaContent(html, "description") ?? "";
    assert.ok(/[áéíóúñ¿¡]/i.test(description), `${route} description is Spanish`);
    assert.ok(!description.includes("SabaTech: Agentic QA"), `${route} has its own description`);
    assert.ok(description.length >= 80, `${route} description is descriptive`);
    assert.ok(title.length > 0, `${route} has a title`);
    descriptions.add(description);
  }
  assert.equal(descriptions.size, routes.length, "meta descriptions are unique");
});

distTest("single Organization JSON-LD node with @id, contactPoint and sameAs in Layout", () => {
  for (const page of ["/about", "/"]) {
    const graph = extractJsonLd(htmlFor(page)).flat() as Array<Record<string, unknown>>;
    const orgs = graph.filter((node) => node["@type"] === "Organization");
    assert.equal(orgs.length, 1, `exactly one Organization node on ${page}`);
    const org = orgs[0];
    assert.ok(typeof org["@id"] === "string" && org["@id"].endsWith("#organization"));
    assert.equal((org.contactPoint as Record<string, unknown>)?.email, "jmsabaris@sabatech.dev");
    assert.ok(Array.isArray(org.sameAs) && org.sameAs.length >= 2);
    assert.ok(graph.some((node) => node["@type"] === "WebSite"), "WebSite node kept");
  }
});

distTest("/jose states 10+ years and 5+ leading critical projects in every place", () => {
  const html = htmlFor("/jose");
  const dict = pageTranslations(html);
  const esPhrase = "más de 10 años de experiencia, 5+ liderando proyectos críticos";
  const enPhrase = "10+ years of experience, 5+ leading critical projects";

  assert.match(html, /<html lang="es"/);
  assert.ok((metaContent(html, "description") ?? "").includes(esPhrase), "meta description");
  assert.ok(dict.es["jose.hero.desc"].includes(esPhrase), "ES hero desc");
  assert.ok(dict.en["jose.hero.desc"].includes(enPhrase), "EN hero desc");
  assert.ok(dict.es["jose.quickinfo.experience"].includes(esPhrase), "ES quickinfo");
  assert.ok(dict.en["jose.quickinfo.experience"].includes(enPhrase), "EN quickinfo");

  const body = visibleHtml(html);
  assert.ok(body.split(esPhrase).length - 1 >= 3, "hero desc, quickinfo and body use the ES phrase");
  assert.ok(!body.includes("5+ años experiencia"), "no old short ES copy");
  assert.ok(!dict.en["jose.quickinfo.experience"].includes("5+ years experience"), "no old short EN copy");
});

distTest("/saba-agent-os uses 189 EUR one-time license, 'un clic' and real layer strings", () => {
  const html = htmlFor("/saba-agent-os");
  const dict = pageTranslations(html);
  assert.ok(!html.includes("$199"), "no USD price anywhere");
  assert.ok(dict.en["sabaos.pricing.premium.price"].includes("€189"), "EN price in EUR");
  assert.ok(dict.es["sabaos.pricing.premium.price"].includes("189 €"), "ES price in EUR");
  const enLicense = dict.en["sabaos.pricing.premium.price"] + " " + (dict.en["sabaos.pricing.premium.license"] ?? "");
  const esLicense = dict.es["sabaos.pricing.premium.price"] + " " + (dict.es["sabaos.pricing.premium.license"] ?? "");
  assert.ok(enLicense.includes("one-time license"), "EN one-time license");
  assert.ok(esLicense.includes("licencia única"), "ES licencia única");
  assert.ok(dict.es["sabaos.layer6.desc"].includes("un clic"));
  assert.ok(!dict.es["sabaos.layer6.desc"].includes("un click"));

  const body = visibleHtml(html);
  assert.ok(!body.includes("$199"));
  assert.ok(!/>sabaos\.layer/.test(body), "no raw i18n keys rendered in layer headings/descriptions");
  assert.ok(!/>Layer [1-7]</.test(body), "no placeholder Layer N headings");
  assert.ok(!/>Capa [1-7]</.test(body), "no placeholder Capa N headings");
});

distTest("/asistente-conversacional fixes 'devuelve' and renders no raw i18n keys", () => {
  const html = htmlFor("/asistente-conversacional");
  const dict = pageTranslations(html);
  assert.ok(!html.includes("devueve"), "typo gone");
  assert.ok(dict.es["asistente.hero.desc"].includes("devuelve"), "ES dictionary corrected");

  const body = visibleHtml(html);
  assert.ok(!/>asistente\./.test(body), "no raw i18n keys in visible markup");
  assert.ok(!/>Stage [1-5]</.test(body), "no placeholder stage headings");
});

distTest("/saba-llm-auto-train uses only the Layout toggle and Spanish numeric typography", () => {
  const html = htmlFor("/saba-llm-auto-train");
  const moduleScripts = [...html.matchAll(/<script type="module" src="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(
    moduleScripts.filter((src) => src.includes("index.astro_astro_type_script")).length,
    0,
    "duplicate page-level toggle script removed",
  );
  assert.equal((html.match(/id="i18n-page-translations"/g) ?? []).length, 1);
  assert.ok(!/data-i18n=""/.test(html), "no empty data-i18n attribute");

  const dict = pageTranslations(html);
  for (const value of ["67,4 %", "2,51 ×", "18 438 ms", "6 000 ms", "12 GB"]) {
    assert.ok(Object.values(dict.es).includes(value), `ES typography "${value}" present`);
  }
});

distTest("/terms names OWASP Top 10 for Agentic Applications 2026", () => {
  const html = htmlFor("/terms");
  const dict = pageTranslations(html);
  assert.ok(!html.includes("OWASP AI ASI compliance"), "stale OWASP label gone");
  assert.ok(dict.en["terms.s2.li1"].includes("OWASP Top 10 for Agentic Applications 2026"));
  assert.ok(dict.es["terms.s2.li1"].includes("OWASP Top 10 for Agentic Applications 2026"));
});

test("Layout Spanish headings use sentence case", () => {
  const es = layoutScript();
  assert.ok(es.includes('"nav.startAudit": "Solicitar auditoría gratuita"'));
  assert.ok(es.includes('"footer.desc": "Automatización QA agéntica y seguridad para la era de la IA.'));
  assert.ok(es.includes('"footer.company.about": "Sobre nosotros"'));
  assert.ok(es.includes('"common.bestValue": "Mejor valor"'));
  assert.ok(es.includes('"common.mostPopular": "Más popular"'));
});

distTest("Layout exposes localized a11y strings, menu ARIA state and reduced-motion CSS", () => {
  const html = htmlFor("/about");
  const menu = html.match(/<button[^>]*id="mobile-menu-button"[^>]*>/)?.[0] ?? "";
  assert.ok(menu.includes('aria-expanded="false"'), "menu button has aria-expanded");
  assert.ok(menu.includes('aria-controls="mobile-menu"'), "menu button has aria-controls");
  assert.match(html, /data-i18n="a11y\.skipToContent"/);
  assert.match(html, /data-i18n-aria-label="a11y\.menu"/);
  assert.match(html, /data-i18n-aria-label="a11y\.switchLanguageAria"/);

  const layout = readFileSync(
    join(process.cwd(), "src", "layouts", "Layout.astro"),
    "utf8",
  );
  assert.ok(layout.includes('"a11y.skipToContent": "Saltar al contenido principal"'));
  assert.ok(layout.includes('"a11y.menu": "Menú"'));
  const css = readFileSync(join(process.cwd(), "src", "styles", "global.css"), "utf8");
  assert.ok(css.includes("@media (prefers-reduced-motion: reduce)"));
  assert.ok(css.includes("scroll-behavior: auto"));
});

distTest("ContactForm exposes alert/status role, field ARIA and slate-400 placeholders", () => {
  const html = htmlFor("/contact");
  assert.match(html, /id="form-status"[^>]*role="alert"/);
  for (const field of ["name", "email", "message"]) {
    assert.match(html, new RegExp(`id="${field}"[^>]*aria-invalid="false"`), `${field} aria-invalid`);
    assert.match(html, new RegExp(`id="${field}"[^>]*aria-describedby="${field}-error"`), `${field} aria-describedby`);
    assert.match(html, new RegExp(`id="${field}-error"[^>]*role="alert"`), `${field} error alert`);
  }
  assert.ok(!html.includes("placeholder-slate-500"), "placeholder contrast token updated");
  assert.equal((html.match(/placeholder-slate-400/g) ?? []).length, 3);
});

test("repository is licensed under PolyForm Noncommercial 1.0.0 and the footer says so", () => {
  const license = readFileSync(join(process.cwd(), "LICENSE"), "utf8");
  assert.match(license, /^# PolyForm Noncommercial License 1\.0\.0/);
  assert.match(license, /## Noncommercial Purposes/);
  const layout = readFileSync(join(process.cwd(), "src", "layouts", "Layout.astro"), "utf8");
  assert.ok(layout.includes("PolyForm Noncommercial 1.0.0"));
  assert.ok(!/rights reserved|derechos reservados/i.test(layout), "no all-rights-reserved notice left");
});

test("site web manifest is valid and linked in the layout; dependabot config exists (patch and minor only)", () => {
  const manifest = JSON.parse(readFileSync(join(process.cwd(), "public", "site.webmanifest"), "utf8"));
  assert.equal(manifest.short_name, "SabaTech");
  assert.ok(Array.isArray(manifest.icons) && manifest.icons.length >= 1);
  const layout = readFileSync(join(process.cwd(), "src", "layouts", "Layout.astro"), "utf8");
  assert.ok(layout.includes('<link rel="manifest" href="/site.webmanifest" />'));
  const dependabot = readFileSync(join(process.cwd(), ".github", "dependabot.yml"), "utf8");
  assert.match(dependabot, /package-ecosystem: npm/);
  assert.match(dependabot, /package-ecosystem: github-actions/);
  assert.match(dependabot, /version-update:semver-major/);
  assert.match(dependabot, /cooldown:\s*\n\s*default-days: 7/);
});

distTest("built home page links the web manifest", () => {
  const home = htmlFor("/");
  assert.match(home, /<link rel="manifest" href="\/site.webmanifest"/);
});
