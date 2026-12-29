// Measures horizontal overflow of every built blog edition at a mobile width,
// over HTTP (file:// would not load the absolute /_astro CSS links).
// Acceptance (QA review): document width must equal the viewport width (no
// horizontal overflow) for all editions at 390px.
//
// Usage: node scripts/blog/measure-mobile-width.mjs [distDir] [viewportWidth]
// Exit 1 if any page overflows.
import { readdirSync, existsSync, readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join } from 'node:path';
import { chromium } from '@playwright/test';

const distDir = process.argv[2] ?? 'dist';
const width = Number(process.argv[3] ?? 390);

const MIME = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml',
};

const server = createServer((req, res) => {
  let path = join(process.cwd(), distDir, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (existsSync(path) && extname(path) === '') path = join(path, 'index.html');
  try {
    const body = existsSync(path) ? readFileSync(path) : 'not found';
    res.writeHead(existsSync(path) ? 200 : 404, { 'content-type': MIME[extname(path)] ?? 'application/octet-stream' });
    res.end(body);
  } catch (err) {
    console.error(`measure: error sirviendo ${path}: ${err instanceof Error ? err.message : 'unknown error'}`);
    res.writeHead(500);
    res.end('internal error');
  }
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const base = `http://127.0.0.1:${server.address().port}`;

const slugs = readdirSync(join(process.cwd(), distDir, 'blog')).filter((d) => /^radar-tecnologico/.test(d)).sort();
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width, height: 844 } });

let overflows = 0;
const results = [];
for (const slug of slugs) {
  await page.goto(`${base}/blog/${slug}/`, { waitUntil: 'load' });
  const docWidth = await page.evaluate(() => document.documentElement.scrollWidth);
  const status = docWidth <= width ? 'ok' : 'OVERFLOW';
  if (docWidth > width) overflows += 1;
  results.push(`${slug}: ${docWidth}px ${status === 'ok' ? '' : `(${docWidth - width}px over)`}`);
}
await browser.close();
server.close();
for (const r of results) console.log(r);
console.log(`viewport=${width}px · ${slugs.length} ediciones · desbordes=${overflows}`);
process.exit(overflows > 0 ? 1 : 0);
