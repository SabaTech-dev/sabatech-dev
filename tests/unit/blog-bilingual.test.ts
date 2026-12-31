import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { runChecks } from '../../scripts/ci/check-dist.mjs';

const ROOT = join(import.meta.dirname, '..', '..');
const DIST = process.env.BILINGUAL_DIST ? resolve(process.env.BILINGUAL_DIST) : join(ROOT, 'dist');
const STRICT = Boolean(process.env.BILINGUAL_DIST);

const distTest = (name: string, fn: () => void, extraSkip: string | false = false) =>
  test(name, { skip: STRICT ? false : ((!existsSync(DIST) && 'dist/ not built (run npm run build)') || extraSkip) }, fn);

function html(rel: string): string {
  const path = join(DIST, rel);
  assert.ok(existsSync(path), `${DIST}/${rel} must exist (run npm run build)`);
  return readFileSync(path, 'utf8');
}

function alternates(page: string): Array<{ lang: string; href: string }> {
  return [...page.matchAll(/<link\s+rel="alternate"\s+hreflang="([^"]+)"\s+href="([^"]+)"/gi)]
    .map((m) => ({ lang: m[1], href: m[2] }));
}

function jsonLd(page: string): any[] {
  return [...page.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)]
    .flatMap((m) => JSON.parse(m[1]));
}

const SITE = 'https://www.sabatech.dev';

test('content schema declares lang enum with Spanish default', () => {
  const config = readFileSync(join(ROOT, 'src', 'content.config.ts'), 'utf8');
  assert.match(config, /lang:\s*z\.enum\(\s*\[\s*["']es["']\s*,\s*["']en["']\s*\]\s*\)\.default\(\s*["']es["']\s*\)/);
});

distTest('English index and RSS exist even with no English posts, and render the empty state', () => {
  const index = html('en/blog/index.html');
  const rss = html('en/blog/rss.xml');
  assert.match(index, /<html lang="en"/);
  const enDir = join(DIST, 'en', 'blog');
  const enCount = existsSync(enDir)
    ? readdirSync(enDir, { withFileTypes: true }).filter((d) => d.isDirectory() && !/^\d+$/.test(d.name)).length
    : 0;
  if (enCount === 0) {
    assert.ok(index.includes('No posts yet. Check back soon!'), 'EN empty state must render');
    assert.ok(!/<a\s+href="\/en\/blog\/radar-/.test(index), 'empty EN index must not list ES posts');
  } else {
    assert.equal([...index.matchAll(/<a href="\/en\/blog\/([^"/]+)"/g)].filter((m) => !/^\d+$/.test(m[1]) && m[1] !== 'rss.xml').length, Math.min(12, enCount),
      'EN index lists EN posts only');
    assert.ok(!/<a\s+href="\/blog\/radar-/.test(index), 'EN index must not link ES posts');
  }
  assert.ok(rss.includes('<language>en</language>'), 'EN RSS must declare <language>en</language>');
  assert.ok(/<lastBuildDate>[^<]+<\/lastBuildDate>/.test(rss), 'EN RSS must carry lastBuildDate');
});

distTest('blog routes list only their own language and set html lang and inLanguage', () => {
  const esIndex = html('blog/index.html');
  const enIndex = html('en/blog/index.html');
  assert.match(esIndex, /<html lang="es"/);
  assert.match(enIndex, /<html lang="en"/);
  assert.equal(jsonLd(esIndex).find((n) => n?.['@type'] === 'Blog')?.inLanguage, 'es');
  assert.equal(jsonLd(enIndex).find((n) => n?.['@type'] === 'Blog')?.inLanguage, 'en');

  const esLinks = [...esIndex.matchAll(/href="(\/blog\/radar-tecnologico-[^"/]+)\/?"/g)].map((m) => m[1]);
  assert.ok(esLinks.length > 0, 'ES index lists Spanish posts');
  assert.ok(!/<a\s+href="\/en\/blog\/radar-/.test(esIndex), 'ES index must not link EN posts');
  assert.ok(!/<a\s+href="\/blog\/radar-/.test(enIndex), 'EN index must not link ES posts');
  assert.match(esIndex, /<link[^>]*type="application\/rss\+xml"[^>]*href="\/blog\/rss\.xml"/);
  assert.match(enIndex, /<link[^>]*type="application\/rss\+xml"[^>]*href="\/en\/blog\/rss\.xml"/);
});

distTest('hreflang on posts is reciprocal and x-default points to the Spanish counterpart when it exists', () => {
  const esDir = join(DIST, 'blog');
  const enDir = join(DIST, 'en', 'blog');
  const slugs = new Set<string>();
  for (const entry of [...(existsSync(esDir) ? readdirSync(esDir, { withFileTypes: true }) : []),
    ...(existsSync(enDir) ? readdirSync(enDir, { withFileTypes: true }) : [])]) {
    if (entry.isDirectory() && /^radar-/.test(entry.name)) slugs.add(entry.name);
  }
  assert.ok(slugs.size > 0, 'at least one post must be built');

  for (const slug of slugs) {
    const esPath = `blog/${slug}/index.html`;
    const enPath = `en/blog/${slug}/index.html`;
    const hasEs = existsSync(join(DIST, esPath));
    const hasEn = existsSync(join(DIST, enPath));
    const esUrl = `${SITE}/blog/${slug}/`;
    const enUrl = `${SITE}/en/blog/${slug}/`;

    if (hasEs) {
      const links = alternates(html(esPath));
      assert.equal(links.find((l) => l.lang === 'es')?.href, esUrl, `${esPath}: es alternate`);
      assert.equal(links.find((l) => l.lang === 'x-default')?.href, esUrl, `${esPath}: x-default`);
      assert.equal(links.some((l) => l.lang === 'en'), hasEn, `${esPath}: en alternate matches EN counterpart`);
      if (hasEn) assert.equal(links.find((l) => l.lang === 'en')?.href, enUrl, `${esPath}: en alternate`);
      assert.equal(links.length, hasEn ? 3 : 2, `${esPath}: exact alternate count`);
      assert.equal(jsonLd(html(esPath)).find((n) => n?.['@type'] === 'BlogPosting')?.inLanguage, 'es');
    }
    if (hasEn) {
      const links = alternates(html(enPath));
      assert.equal(links.find((l) => l.lang === 'en')?.href, enUrl, `${enPath}: en alternate`);
      assert.equal(links.some((l) => l.lang === 'es'), hasEs, `${enPath}: es alternate matches ES counterpart`);
      if (hasEs) assert.equal(links.find((l) => l.lang === 'es')?.href, esUrl, `${enPath}: es alternate`);
      assert.equal(links.find((l) => l.lang === 'x-default')?.href, hasEs ? esUrl : enUrl, `${enPath}: x-default`);
      assert.equal(links.length, hasEs ? 3 : 2, `${enPath}: exact alternate count`);
      assert.equal(jsonLd(html(enPath)).find((n) => n?.['@type'] === 'BlogPosting')?.inLanguage, 'en');
      assert.match(html(enPath), /<html lang="en"/);
    }
  }
});

distTest('index hreflang links /blog and /en/blog with x-default=/blog', () => {
  const es = alternates(html('blog/index.html'));
  const en = alternates(html('en/blog/index.html'));
  for (const links of [es, en]) {
    assert.equal(links.find((l) => l.lang === 'es')?.href, `${SITE}/blog/`);
    assert.equal(links.find((l) => l.lang === 'en')?.href, `${SITE}/en/blog/`);
    assert.equal(links.find((l) => l.lang === 'x-default')?.href, `${SITE}/blog/`);
  }
});

distTest('paginated index hreflang alternates follow the page number in both languages', () => {
  const es = alternates(html('blog/2/index.html'));
  const en = alternates(html('en/blog/2/index.html'));
  for (const [links, ownLang, own, other] of [
    [es, 'es', `${SITE}/blog/2/`, `${SITE}/en/blog/2/`],
    [en, 'en', `${SITE}/en/blog/2/`, `${SITE}/blog/2/`],
  ] as const) {
    assert.equal(links.find((l) => l.lang === ownLang)?.href, own, `${ownLang} alternate must keep page 2`);
    assert.equal(links.find((l) => l.lang === (ownLang === 'es' ? 'en' : 'es'))?.href, other, 'counterpart alternate must keep page 2');
    assert.equal(links.find((l) => l.lang === 'x-default')?.href, `${SITE}/blog/2/`, 'x-default is the Spanish page of the same number');
    assert.ok(!links.some((l) => l.href.includes('/1/')), 'no link may point to /1/');
  }
}, !existsSync(join(DIST, 'en', 'blog', '2', 'index.html')) && 'EN page 2 not built (fixtures required)');

const DRAFT_ES_SLUG = 'fixture-draft-counterpart-es';
const DRAFT_EN_SLUG = 'fixture-draft-counterpart-en';
distTest('sitemap omits alternates whose counterpart frontmatter is a draft', () => {
  const xml = html('sitemap-0.xml');
  const entry = (url: string) => {
    const start = xml.indexOf(`<loc>${url}</loc>`);
    assert.ok(start >= 0, `sitemap entry missing for ${url}`);
    return xml.slice(start, xml.indexOf('</url>', start));
  };
  const enEntry = entry(`${SITE}/en/blog/${DRAFT_ES_SLUG}/`);
  assert.ok(!enEntry.includes('hreflang="es"'), 'ES draft must not be advertised as an alternate');
  assert.ok(enEntry.includes(`hreflang="x-default" href="${SITE}/en/blog/${DRAFT_ES_SLUG}/"`));

  const esEntry = entry(`${SITE}/blog/${DRAFT_EN_SLUG}/`);
  assert.ok(!esEntry.includes('hreflang="en"'), 'EN draft must not be advertised as an alternate');
  assert.ok(esEntry.includes(`hreflang="x-default" href="${SITE}/blog/${DRAFT_EN_SLUG}/"`));
}, (!existsSync(join(DIST, 'en', 'blog', DRAFT_ES_SLUG, 'index.html'))
  || !existsSync(join(DIST, 'blog', DRAFT_EN_SLUG, 'index.html'))) && 'draft fixtures not built');

test('check-dist hreflang target check is attribute-order independent and fails on broken targets', async () => {
  const tmp = mkdtempSync(join(existsSync('/tmp/opencode') ? '/tmp/opencode' : tmpdir(), 'check-dist-'));
  try {
    writeFileSync(join(tmp, 'sitemap-index.xml'), `<sitemapindex><sitemap><loc>${SITE}/sitemap-0.xml</loc></sitemap></sitemapindex>`);
    writeFileSync(join(tmp, 'sitemap-0.xml'), `<urlset><url><loc>${SITE}/</loc></url></urlset>`);
    writeFileSync(join(tmp, 'robots.txt'), `Sitemap: ${SITE}/sitemap-index.xml\n`);
    writeFileSync(join(tmp, '_headers'), '');
    writeFileSync(join(tmp, '404.html'), '<html><body><h1>404</h1></body></html>');
    mkdirSync(join(tmp, 'blog'));
    writeFileSync(join(tmp, 'blog', 'index.html'), '<html><body><h1>Blog</h1></body></html>');
    writeFileSync(join(tmp, 'index.html'),
      '<html><head><link href="https://www.sabatech.dev/blog/" hreflang="es" rel="alternate"></head><body><h1>OK</h1></body></html>');
    assert.deepEqual(await runChecks(tmp), [], 'valid absolute target in reordered attributes must pass');

    writeFileSync(join(tmp, 'index.html'),
      '<html><head><link href="https://www.sabatech.dev/en/blog/2/" hreflang="en" rel="alternate"></head><body><h1>OK</h1></body></html>');
    writeFileSync(join(tmp, 'sitemap-0.xml'),
      `<urlset><url><loc>${SITE}/</loc><xhtml:link rel="alternate" hreflang="en" href="${SITE}/en/blog/2/"/></url></urlset>`);
    const failures = await runChecks(tmp);
    assert.ok(failures.some((f) => f.includes('broken hreflang target https://www.sabatech.dev/en/blog/2/')),
      `expected broken hreflang failure, got ${JSON.stringify(failures)}`);
    assert.ok(failures.some((f) => f.includes(`sitemap alternate ${SITE}/en/blog/2/ is not built`)),
      `expected broken sitemap alternate failure, got ${JSON.stringify(failures)}`);
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
});

distTest('RSS EN lists only English posts with their URLs and lastBuildDate', () => {
  const xml = html('en/blog/rss.xml');
  assert.ok(xml.includes('<language>en</language>'));
  const links = [...xml.matchAll(/<link>([^<]*\/en\/blog\/[^<]*)<\/link>/g)].map((m) => m[1]);
  assert.ok(!/<link>https:\/\/www\.sabatech\.dev\/blog\/radar-/.test(xml), 'EN RSS must not link ES posts');
  const enPosts = existsSync(join(DIST, 'en', 'blog'))
    ? readdirSync(join(DIST, 'en', 'blog'), { withFileTypes: true })
      .filter((d) => d.isDirectory() && !/^\d+$/.test(d.name)
        && existsSync(join(DIST, 'en', 'blog', d.name, 'index.html'))).length
    : 0;
  assert.equal(links.length, enPosts, 'EN RSS item count matches English posts');
  assert.ok(/<lastBuildDate>[^<]+<\/lastBuildDate>/.test(xml));
});

distTest('sitemap carries reciprocal alternates for indexes and posts with x-default=es when ES exists', () => {
  const xml = html('sitemap-0.xml');
  const entry = (url: string) => {
    const start = xml.indexOf(`<loc>${url}</loc>`);
    assert.ok(start >= 0, `sitemap entry missing for ${url}`);
    return xml.slice(start, xml.indexOf('</url>', start));
  };
  for (const url of [`${SITE}/blog/`, `${SITE}/en/blog/`]) {
    const e = entry(url);
    assert.ok(e.includes(`hreflang="es" href="${SITE}/blog/"`), `${url}: es alternate`);
    assert.ok(e.includes(`hreflang="en" href="${SITE}/en/blog/"`), `${url}: en alternate`);
    assert.ok(e.includes(`hreflang="x-default" href="${SITE}/blog/"`), `${url}: x-default`);
  }
  const enDir = join(DIST, 'en', 'blog');
  const enSlugs = existsSync(enDir)
    ? readdirSync(enDir, { withFileTypes: true }).filter((d) => d.isDirectory() && /^radar-/.test(d.name)).map((d) => d.name)
    : [];
  for (const slug of enSlugs) {
    const esUrl = `${SITE}/blog/${slug}/`;
    const enUrl = `${SITE}/en/blog/${slug}/`;
    const hasEs = existsSync(join(DIST, 'blog', slug, 'index.html'));
    for (const url of hasEs ? [esUrl, enUrl] : [enUrl]) {
      const e = entry(url);
      assert.equal(e.includes(`hreflang="es" href="${esUrl}"`), hasEs, `${url}: es alternate`);
      assert.ok(e.includes(`hreflang="en" href="${enUrl}"`), `${url}: en alternate`);
      assert.ok(e.includes(`hreflang="x-default" href="${hasEs ? esUrl : enUrl}"`), `${url}: x-default`);
    }
  }
});

const EN_ONLY_SLUG = 'radar-tecnologico-2026-10-01';
const ES_ONLY_SLUG = 'fixture-es-only';
distTest('single-language posts emit only their own hreflang plus a matching x-default', () => {
  const xml = html('sitemap-0.xml');
  const sitemapEntry = (url: string) => {
    const start = xml.indexOf(`<loc>${url}</loc>`);
    assert.ok(start >= 0, `sitemap entry missing for ${url}`);
    return xml.slice(start, xml.indexOf('</url>', start));
  };

  const enUrl = `${SITE}/en/blog/${EN_ONLY_SLUG}/`;
  const enLinks = alternates(html(`en/blog/${EN_ONLY_SLUG}/index.html`));
  assert.equal(enLinks.length, 2, 'EN-only post: exact alternate count');
  assert.equal(enLinks.find((l) => l.lang === 'en')?.href, enUrl);
  assert.ok(!enLinks.some((l) => l.lang === 'es'), 'EN-only post must not advertise ES');
  assert.equal(enLinks.find((l) => l.lang === 'x-default')?.href, enUrl, 'EN-only x-default');
  const enEntry = sitemapEntry(enUrl);
  assert.ok(!enEntry.includes('hreflang="es"'), 'EN-only sitemap entry must not advertise ES');
  assert.ok(enEntry.includes(`hreflang="en" href="${enUrl}"`));
  assert.ok(enEntry.includes(`hreflang="x-default" href="${enUrl}"`));

  const esUrl = `${SITE}/blog/${ES_ONLY_SLUG}/`;
  const esLinks = alternates(html(`blog/${ES_ONLY_SLUG}/index.html`));
  assert.equal(esLinks.length, 2, 'ES-only post: exact alternate count');
  assert.equal(esLinks.find((l) => l.lang === 'es')?.href, esUrl);
  assert.ok(!esLinks.some((l) => l.lang === 'en'), 'ES-only post must not advertise EN');
  assert.equal(esLinks.find((l) => l.lang === 'x-default')?.href, esUrl, 'ES-only x-default');
  const esEntry = sitemapEntry(esUrl);
  assert.ok(!esEntry.includes('hreflang="en"'), 'ES-only sitemap entry must not advertise EN');
  assert.ok(esEntry.includes(`hreflang="es" href="${esUrl}"`));
  assert.ok(esEntry.includes(`hreflang="x-default" href="${esUrl}"`));
}, (!existsSync(join(DIST, 'en', 'blog', EN_ONLY_SLUG, 'index.html'))
  || !existsSync(join(DIST, 'blog', ES_ONLY_SLUG, 'index.html'))) && 'single-language fixtures not built');

distTest('paginated sitemap indexes keep the page number in their alternates', () => {
  const xml = html('sitemap-0.xml');
  for (const url of [`${SITE}/blog/2/`, `${SITE}/en/blog/2/`]) {
    const start = xml.indexOf(`<loc>${url}</loc>`);
    assert.ok(start >= 0, `sitemap entry missing for ${url}`);
    const block = xml.slice(start, xml.indexOf('</url>', start));
    assert.ok(block.includes(`hreflang="es" href="${SITE}/blog/2/"`), `${url}: es alternate keeps page 2`);
    assert.ok(block.includes(`hreflang="en" href="${SITE}/en/blog/2/"`), `${url}: en alternate keeps page 2`);
    assert.ok(block.includes(`hreflang="x-default" href="${SITE}/blog/2/"`), `${url}: x-default keeps page 2`);
  }
}, !existsSync(join(DIST, 'en', 'blog', '2', 'index.html')) && 'EN page 2 not built (fixtures required)');

distTest('Layout language toggle carries counterpart URLs for navigation', () => {
  const layout = readFileSync(join(ROOT, 'src', 'layouts', 'Layout.astro'), 'utf8');
  assert.match(layout, /data-counterpart-url/);
  assert.match(layout, /window\.location\.assign\(counterpartUrl\)/);
});

distTest('dist/llms.txt has an English section with only /en/blog routes and an English RSS link', () => {
  const text = html('llms.txt');
  const start = text.indexOf('## Blog (English)');
  assert.ok(start >= 0, 'English blog section must exist');
  const end = text.indexOf('## Contacto', start);
  assert.ok(end > start, 'English blog section must be bounded');
  const routes = [...text.slice(start, end).matchAll(/\]\((https:\/\/www\.sabatech\.dev[^)]+)\)/g)]
    .map((m) => m[1]);
  assert.ok(routes.length > 0, 'English section must list English posts');
  assert.ok(routes.every((url) => url.startsWith(`${SITE}/en/blog/`)),
    `English section must list only /en/blog routes, got: ${routes.join(', ')}`);
  assert.match(text, /\[English blog RSS\]\(https:\/\/www\.sabatech\.dev\/en\/blog\/rss\.xml\)/);
});

test('sitemap serializer emits no alternates when neither language file exists', async () => {
  const { sitemapSerialize } = await import('../../astro.config.mjs');
  const item = { url: `${SITE}/blog/sitemap-no-backed-files-2026-12-31/` } as any;
  const result = sitemapSerialize(item);
  assert.deepEqual(result.links, []);
  assert.equal(result.lastmod, undefined);
});

test('bilingual scenario prints captured stdout/stderr before throwing on dist-gated failure', async () => {
  const { runDistTests } = await import('../../scripts/ci/bilingual-scenario.mjs');
  const out: string[] = [];
  const err: string[] = [];
  const origOut = process.stdout.write;
  const origErr = process.stderr.write;
  process.stdout.write = ((chunk: any) => { out.push(String(chunk)); return true; }) as typeof origOut;
  process.stderr.write = ((chunk: any) => { err.push(String(chunk)); return true; }) as typeof origErr;
  try {
    assert.throws(() => runDistTests(ROOT, [
      '-e',
      'console.log("ASSERTION_DETAIL_STDOUT"); console.error("ASSERTION_DETAIL_STDERR"); process.exit(1)',
    ]));
  } finally {
    process.stdout.write = origOut;
    process.stderr.write = origErr;
  }
  assert.match(out.join(''), /ASSERTION_DETAIL_STDOUT/);
  assert.match(err.join(''), /ASSERTION_DETAIL_STDERR/);
});