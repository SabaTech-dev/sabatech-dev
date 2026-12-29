import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

// Guards the published blog output in dist/: run `npm run build` first.
const ROOT = join(import.meta.dirname, '..', '..');
const DIST = join(ROOT, 'dist');

// Skipped, not failed, when no build exists (the `unit` CI job runs without one);
// the `integration` job builds first so every assertion runs there.
const distTest = (name: string, fn: () => void) =>
  test(name, { skip: !existsSync(DIST) && 'dist/ not built (run npm run build)' }, fn);
const BLOG_SRC = join(ROOT, 'src', 'content', 'blog');

function readDist(rel: string): string {
  const path = join(DIST, rel);
  assert.ok(existsSync(path), `dist/${rel} must exist (run npm run build)`);
  return readFileSync(path, 'utf8');
}

function frontmatter(text: string): Record<string, string> {
  const block = /^---\r?\n([\s\S]*?)\r?\n---/.exec(text)?.[1] ?? '';
  const data: Record<string, string> = {};
  for (const line of block.split(/\r?\n/)) {
    const m = /^([A-Za-z][\w-]*)\s*:\s*(.*)$/.exec(line);
    if (m) data[m[1]] = m[2].trim().replace(/^"(.*)"$/, '$1');
  }
  return data;
}

function jsonLd(html: string): any[] {
  return [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)]
    .flatMap((m) => JSON.parse(m[1]));
}

function sourcePosts(): Array<{ slug: string; fm: Record<string, string> }> {
  return readdirSync(BLOG_SRC)
    .filter((f) => f.endsWith('.md'))
    .map((f) => ({ slug: f.replace(/\.md$/, ''), fm: frontmatter(readFileSync(join(BLOG_SRC, f), 'utf8')) }))
    .filter(({ fm }) => fm.draft !== 'true');
}

distTest('RSS feeds every published post with Spanish language and lastBuildDate of the newest post', () => {
  const xml = readDist('blog/rss.xml');
  const expected = sourcePosts();
  const newest = expected
    .map(({ fm }) => fm.pubDate.replace(/"/g, ''))
    .sort()
    .at(-1)!;

  assert.ok(xml.includes('<language>es</language>'), 'RSS must declare <language>es</language>');
  assert.ok(!xml.includes('en-us'), 'stale en-us language must be gone');
  const buildDate = /<lastBuildDate>([^<]+)<\/lastBuildDate>/.exec(xml)?.[1];
  assert.ok(buildDate, 'RSS must carry <lastBuildDate>');
  assert.equal(buildDate, new Date(`${newest}T00:00:00Z`).toUTCString(),
    `lastBuildDate should match newest post ${newest}`);

  const items = [...xml.matchAll(/<item>/g)].length;
  assert.equal(items, expected.length, 'RSS item count must equal published posts (no 20-item cutoff)');
});

distTest('draft posts are excluded from static paths and dist', () => {
  const slugSource = readFileSync(join(ROOT, 'src', 'pages', 'blog', '[slug].astro'), 'utf8');
  assert.match(slugSource, /getCollection\(\s*["']blog["']\s*,\s*\(\{\s*data\s*\}\)\s*=>\s*!data\.draft\s*\)/);

  const expected = sourcePosts().map((p) => p.slug).sort();
  const built = readdirSync(join(DIST, 'blog'), { withFileTypes: true })
    .filter((d) => d.isDirectory() && !/^\d+$/.test(d.name))
    .map((d) => d.name)
    .sort();
  assert.deepEqual(built, expected, 'built post slugs must match non-draft sources');
});

distTest('JSON-LD author is Organization SabaTech for Alfred/Saba and Person otherwise', () => {
  const slugSource = readFileSync(join(ROOT, 'src', 'pages', 'blog', '[slug].astro'), 'utf8');
  assert.match(slugSource, /"@type"\s*:\s*"Person"/, 'Person fallback must exist for non-organization authors');

  for (const { slug, fm } of sourcePosts()) {
    const html = readDist(`blog/${slug}/index.html`);
    const posting = jsonLd(html).find((n) => n?.['@type'] === 'BlogPosting');
    assert.ok(posting, `BlogPosting JSON-LD missing on /blog/${slug}`);
    if (fm.author === 'Alfred' || fm.author === 'Saba') {
      assert.equal(posting.author?.['@type'], 'Organization');
      assert.equal(posting.author?.name, 'SabaTech');
    } else {
      assert.equal(posting.author?.['@type'], 'Person');
      assert.equal(posting.author?.name, fm.author);
    }
  }
});

distTest('blog index uses a single Blog JSON-LD node and paginates 12 posts per page', () => {
  const all = sourcePosts();
  const pages = Math.ceil(all.length / 12);
  for (let n = 1; n <= pages; n++) {
    const rel = n === 1 ? 'blog/index.html' : `blog/${n}/index.html`;
    const html = readDist(rel);
    const nodes = jsonLd(html);
    const blogs = nodes.filter((node) => node?.['@type'] === 'Blog');
    assert.equal(blogs.length, 1, `${rel} must declare exactly one Blog JSON-LD node`);
    assert.equal(nodes.filter((node) => node?.['@type'] === 'BlogPosting').length, 0,
      `${rel} must not emit a BlogPosting node per archived post`);

    const slugs = new Set(sourcePosts().map((p) => p.slug));
    const postLinks = [...html.matchAll(/href="\/blog\/([^"/]+)\/?"/g)]
      .map((m) => m[1])
      .filter((slug) => slugs.has(slug));
    assert.equal(postLinks.length, Math.min(12, all.length - (n - 1) * 12), `${rel} must show its page slice`);
    assert.ok(/<h2 class="blog-month__title">/.test(html), `${rel} must keep month grouping`);
    assert.equal((html.match(/<h1\b/g) ?? []).length, 1, `${rel} must have one h1`);
  }

  const first = readDist('blog/index.html');
  assert.match(first, /href="\/blog\/2"[^>]*>[\s\S]*?Página siguiente/);
  assert.match(readDist('blog/2/index.html'), /href="\/blog"[^>]*>[\s\S]*?Página anterior/);
  assert.match(readDist(`blog/${pages}/index.html`), new RegExp(`href="/blog/${pages - 1}"`));
});

distTest('llms.txt emits literal RSS URL, updated date and current site map', () => {
  const text = readDist('llms.txt');
  assert.ok(!text.includes('${'), 'llms.txt must not contain an unresolved template literal');
  assert.ok(text.includes('https://www.sabatech.dev/blog/rss.xml'), 'literal /blog/rss.xml URL must appear');
  assert.ok(!text.includes('/orquestacion'), 'retired /orquestacion must be gone');
  assert.match(text, /- \[Orquestación\]\(https:\/\/www\.sabatech\.dev\/saba-agent-os\)/);
  for (const path of ['/contact', '/jose', '/privacy', '/terms', '/cookies']) {
    assert.ok(text.includes(`https://www.sabatech.dev${path}`), `llms.txt must link ${path}`);
  }
  assert.match(text, /2026-12-29/, 'llms.txt must state its updated date');
});

distTest('sitemap carries lastmod from updatedDate ?? pubDate for blog posts', () => {
  const xml = readDist('sitemap-0.xml');
  for (const { slug, fm } of sourcePosts()) {
    const url = `https://www.sabatech.dev/blog/${slug}/`;
    const start = xml.indexOf(`<loc>${url}</loc>`);
    assert.ok(start >= 0, `sitemap entry missing for ${url}`);
    const entry = xml.slice(start, xml.indexOf('</url>', start));
    const expected = (fm.updatedDate ?? fm.pubDate).replace(/"/g, '');
    assert.ok(entry.includes(`<lastmod>${expected}`), `${url} must carry <lastmod> for ${expected}`);
  }
});

distTest('edited editions fix internal prose and record updatedDate', () => {
  const edited = [
    'radar-tecnologico-2026-12-01',
    'radar-tecnologico-2026-12-11',
    'radar-tecnologico-2026-12-12',
    'radar-tecnologico-2026-12-13',
    'radar-tecnologico-2026-12-14',
    'radar-tecnologico-2026-12-15',
    'radar-tecnologico-2026-12-16',
    'radar-tecnologico-2026-12-17',
    'radar-tecnologico-2026-12-18',
  ];
  for (const slug of edited) {
    const fm = frontmatter(readFileSync(join(BLOG_SRC, `${slug}.md`), 'utf8'));
    assert.equal(fm.updatedDate, '2026-12-29', `${slug} must set updatedDate: 2026-12-29`);
    const html = readDist(`blog/${slug}/index.html`);
    const posting = jsonLd(html).find((n) => n?.['@type'] === 'BlogPosting');
    assert.equal(posting?.dateModified, '2026-12-29T00:00:00.000Z', `${slug} dateModified must reflect updatedDate`);
  }

  const dec18 = readDist('blog/radar-tecnologico-2026-12-18/index.html');
  assert.ok(!dec18.includes('los evaluaciones internos'), '12-18 grammar typo must be fixed');
  assert.ok(dec18.includes('las evaluaciones internas'), '12-18 corrected wording must appear');
  const dec13 = readDist('blog/radar-tecnologico-2026-12-13/index.html');
  assert.ok(!dec13.includes('Metodología y cobertura'), '12-13 internal methodology section must be removed');
  assert.ok(!dec13.includes('nuestra flota'), '12-13 internal fleet wording must be gone');
});
