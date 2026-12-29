#!/usr/bin/env node
// Post-build verification for the static site in dist/.
//
// Runs pure checks (internal links, sitemap, robots, JSON-LD, one h1 per page,
// Cloudflare _headers present) against the build output and serves dist/ over a
// minimal stdlib HTTP server so every HTML page is fetched through it.
//
// Usage:
//   node scripts/ci/check-dist.mjs [distDir]        run all checks (default distDir: dist)
//   node scripts/ci/check-dist.mjs --serve [distDir] [port]   serve only (used by Playwright)
//
// ponytail: HTML/XML are parsed with regexes instead of a real parser; the site
// output is machine-generated and stable, so this is enough. Swap in a parser
// only if the checks start missing real problems.

import http from 'node:http';
import { access, readdir, readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { extname, join, resolve } from 'node:path';
import path from 'node:path';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.map': 'application/json',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
};

/** All root-relative hrefs found in <a> tags, deduplicated, without query/hash. */
export function internalLinksFromHtml(html) {
  const links = new Set();
  const anchor = /<a\b[^>]*\bhref\s*=\s*(?:"([^"]*)"|'([^']*)')/gi;
  for (const match of html.matchAll(anchor)) {
    const href = match[1] ?? match[2] ?? '';
    if (!href.startsWith('/') || href.startsWith('//')) continue;
    const cleaned = href.split('#')[0].split('?')[0];
    if (cleaned) links.add(cleaned);
  }
  return [...links];
}

/** Map a site-absolute link to its expected path inside dist; null if it escapes the root. */
export function resolveDistPath(distRoot, link) {
  // Generated sites never link with ".."; treat any as an escape attempt.
  if (link.split('/').includes('..')) return null;
  let decoded = link;
  try {
    decoded = decodeURIComponent(link);
  } catch {
    // Keep the raw link when it is not valid percent-encoding.
  }
  const normalized = path.posix.normalize(decoded);
  if (extname(normalized)) return join(distRoot, normalized);
  return join(distRoot, normalized, 'index.html');
}

/** Parse every <script type="application/ld+json"> block; throws SyntaxError on bad JSON. */
export function extractJsonLd(html) {
  const script = /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi;
  return [...html.matchAll(script)].map((match) => JSON.parse(match[1]));
}

/** Count opening tags of an element, ignoring partial name matches (h1 vs h10). */
export function countElement(html, tag) {
  const pattern = new RegExp(`<${tag}(?=[\\s>])`, 'gi');
  return [...html.matchAll(pattern)].length;
}

/** Every <loc> value in a sitemap or sitemap-index document. */
export function xmlLocs(xml) {
  const loc = /<loc>\s*([\s\S]*?)\s*<\/loc>/gi;
  return [...xml.matchAll(loc)].map((match) => match[1]);
}

/** The Sitemap: URL declared in robots.txt, or null. */
export function robotsSitemapUrl(robotsTxt) {
  const match = /^Sitemap:\s*(\S+)\s*$/im.exec(robotsTxt);
  return match ? match[1] : null;
}

/** Minimal static file server rooted at rootDir (stdlib only). */
export function createStaticServer(rootDir) {
  const root = resolve(rootDir);
  return http.createServer(async (req, res) => {
    let pathname;
    try {
      pathname = decodeURIComponent(new URL(req.url ?? '/', 'http://localhost').pathname);
    } catch {
      res.writeHead(400).end('Bad request');
      return;
    }

    // Reject traversal attempts before touching the filesystem.
    if (path.posix.normalize(pathname).split('/').includes('..')) {
      res.writeHead(400).end('Bad request');
      return;
    }

    const candidates = pathname.endsWith('/')
      ? [join(root, pathname, 'index.html')]
      : extname(pathname)
        ? [join(root, pathname), join(root, pathname, 'index.html')]
        : [join(root, pathname, 'index.html'), join(root, pathname)];

    for (const filePath of candidates) {
      if (!filePath.startsWith(root + path.sep)) continue;
      try {
        const content = await readFile(filePath);
        res.writeHead(200, { 'Content-Type': MIME_TYPES[extname(filePath)] ?? 'application/octet-stream' });
        res.end(content);
        return;
      } catch (err) {
        if (err.code !== 'ENOENT') {
          res.writeHead(500).end('Internal error');
          return;
        }
      }
    }
    try {
      const content = await readFile(join(root, '404.html'));
      res.writeHead(404, { 'Content-Type': MIME_TYPES['.html'] });
      res.end(content);
    } catch {
      res.writeHead(404).end('Not found');
    }
  });
}

/** Every .html file under distRoot, as absolute paths. */
async function collectHtmlFiles(distRoot) {
  const root = resolve(distRoot);
  const files = [];
  async function walk(dir) {
    for (const entry of await readdir(dir, { withFileTypes: true })) {
      const full = join(dir, entry.name);
      if (entry.isDirectory()) await walk(full);
      else if (entry.name.endsWith('.html')) files.push(full);
    }
  }
  await walk(root);
  return files.sort();
}

/** Run the filesystem-based checks; returns the list of failures (empty = ok). */
export async function runChecks(distRoot) {
  const root = resolve(distRoot);
  const failures = [];
  const htmlFiles = await collectHtmlFiles(root);
  if (htmlFiles.length === 0) failures.push('no HTML files found in dist');

  for (const filePath of htmlFiles) {
    const rel = filePath.slice(root.length + 1).split(path.sep).join('/');
    const html = await readFile(filePath, 'utf8');

    for (const link of internalLinksFromHtml(html)) {
      const target = resolveDistPath(distRoot, link);
      if (!target || !existsSync(target)) failures.push(`broken internal link ${link} on /${rel}`);
    }

    const site = 'https://www.sabatech.dev';
    for (const tag of html.matchAll(/<link\b[^>]*>/gi)) {
      const attrs = tag[0];
      if (!/\brel\s*=\s*(?:"alternate"|'alternate')/i.test(attrs)) continue;
      const hrefMatch = /\bhref\s*=\s*(?:"([^"]+)"|'([^']+)')/i.exec(attrs);
      const href = hrefMatch?.[1] ?? hrefMatch?.[2];
      if (!href?.startsWith(`${site}/`)) continue;
      const target = resolveDistPath(distRoot, href.slice(site.length));
      if (!target || !existsSync(target)) failures.push(`broken hreflang target ${href} on /${rel}`);
    }

    try {
      extractJsonLd(html);
    } catch (err) {
      failures.push(`invalid JSON-LD in /${rel}: ${err.message}`);
    }

    const h1Count = countElement(html, 'h1');
    if (h1Count !== 1) failures.push(`/${rel}: expected exactly one <h1>, found ${h1Count}`);
  }

  const indexFile = join(distRoot, 'sitemap-index.xml');
  try {
    const indexXml = await readFile(indexFile, 'utf8');
    const entries = xmlLocs(indexXml);
    const child = entries.find((entry) => entry.endsWith('/sitemap-0.xml'));
    if (!child) {
      failures.push('sitemap-index.xml does not link sitemap-0.xml');
    } else {
      const childXml = await readFile(join(distRoot, 'sitemap-0.xml'), 'utf8');
      if (xmlLocs(childXml).length === 0) failures.push('sitemap-0.xml has no URLs');
      const site = 'https://www.sabatech.dev';
      for (const alt of childXml.matchAll(/<xhtml:link\b[^>]*\bhref\s*=\s*"([^"]+)"/gi)) {
        const href = alt[1];
        if (!href.startsWith(`${site}/`)) continue;
        const target = resolveDistPath(distRoot, href.slice(site.length));
        if (!target || !existsSync(target)) failures.push(`sitemap alternate ${href} is not built`);
      }
    }
  } catch {
    failures.push('sitemap-index.xml is missing or unreadable');
  }

  try {
    const robots = await readFile(join(distRoot, 'robots.txt'), 'utf8');
    const sitemapUrl = robotsSitemapUrl(robots);
    if (!sitemapUrl || !sitemapUrl.endsWith('/sitemap-index.xml')) {
      failures.push('robots.txt does not declare the sitemap-index.xml');
    }
  } catch {
    failures.push('robots.txt is missing');
  }

  try {
    await access(join(distRoot, '_headers'));
  } catch {
    failures.push('dist/_headers is missing (public/_headers was not copied)');
  }

  try {
    await access(join(distRoot, '404.html'));
  } catch {
    failures.push('dist/404.html is missing (src/pages/404.astro was not built)');
  }

  return failures;
}

/** Serve distRoot for the tests/CI (never exits on its own). */
function serveOnly(distRoot, port) {
  const server = createStaticServer(distRoot);
  server.listen(port, '127.0.0.1', () => {
    console.log(`serving ${resolve(distRoot)} at http://127.0.0.1:${server.address().port}`);
  });
}

async function main() {
  const [mode, ...rest] = process.argv.slice(2);
  if (mode === '--serve') {
    serveOnly(rest[0] ?? 'dist', Number(rest[1] ?? 4173));
    return;
  }

  const distRoot = mode ?? 'dist';
  const failures = [];

  // Fetch every HTML page through the static server to prove it is servable.
  const server = createStaticServer(distRoot);
  await new Promise((resolveListen) => server.listen(0, '127.0.0.1', resolveListen));
  try {
    const base = `http://127.0.0.1:${server.address().port}`;
    const root = resolve(distRoot);
    for (const filePath of await collectHtmlFiles(root)) {
      const route = '/' + filePath.slice(root.length + 1).split(path.sep).join('/').replace(/index\.html$/, '');
      const res = await fetch(base + route);
      if (res.status !== 200) failures.push(`GET ${route} returned ${res.status}`);
    }
  } finally {
    server.close();
  }

  failures.push(...await runChecks(distRoot));

  if (failures.length > 0) {
    console.error(`check-dist: ${failures.length} failure(s):`);
    for (const failure of failures) console.error(`  - ${failure}`);
    process.exit(1);
  }
  console.log(`check-dist: all checks passed`);
}

// Only run main when executed directly, not when imported by tests.
if (process.argv[1] && resolve(process.argv[1]) === new URL(import.meta.url).pathname) {
  await main();
}
