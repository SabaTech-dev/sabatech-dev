// Blog HTML custody check over the BUILT site (audit QA-2 + security audit C1):
// 1. every http(s) URL that origin/main's blog sources contain must appear in
//    the rendered page (as an href or as text),
// 2. no href may start with %5B (broken nested destination links),
// 3. the article body must not contain script/onerror/javascript: payloads.
//
// Usage: node scripts/ci/check-blog-custody.mjs [distDir]   (needs origin/main)
import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync } from 'node:fs';

const distDir = process.argv[2] ?? 'dist';
const slugs = readdirSync(`${distDir}/blog`, { withFileTypes: true })
  .filter((d) => d.isDirectory() && !d.name.startsWith('.'))
  .map((d) => d.name)
  .sort();

function cleanUrl(url) {
  return url.replace(/[.,;:!?…»”)]+$/, '');
}

let issues = 0;
// Strict filename allowlist: slugs come from the filesystem and feed a git
// argument, so anything outside this shape is skipped (CodeQL #10).
const SAFE_SLUG_RE = /^[a-z0-9][a-z0-9.-]*$/i;

for (const slug of slugs) {
  if (!SAFE_SLUG_RE.test(slug)) {
    console.log(`${slug}: nombre de archivo no válido, se omite`);
    issues += 1;
    continue;
  }
  const page = readFileSync(`${distDir}/blog/${slug}/index.html`, 'utf8');

  // 2. no broken nested destination links
  for (const m of page.matchAll(/href="([^"]*)"/g)) {
    if (m[1].startsWith('%5B')) {
      console.log(`${slug}: href roto (enlace anidado): ${m[1].slice(0, 80)}`);
      issues += 1;
    }
  }

  // 1. every origin/main URL must be present in the rendered page (hrefs carry
  //    HTML entities, so compare against an entity-decoded copy — decoded in a
  //    single pass, never twice)
  let src;
  try {
    src = execFileSync('git', ['show', `origin/main:src/content/blog/${slug}.md`], { encoding: 'utf8', maxBuffer: 8 * 1024 * 1024 });
  } catch {
    console.log(`${slug}: sin fuente en origin/main, se omite la custodia de URLs`);
    continue;
  }
  const pageDecoded = page.replace(/&amp;|&#x26;/g, '&');
  const urls = [...src.matchAll(/https?:\/\/[^\s<>")\]]+/g)].map((m) => cleanUrl(m[0]));
  for (const url of new Set(urls)) {
    if (!pageDecoded.includes(url)) {
      console.log(`${slug}: URL de origin/main ausente en el HTML renderizado: ${url}`);
      issues += 1;
    }
  }

  // 3. no hostile payload inside the rendered article body
  const art = page.match(/<div class="radar-article">([\s\S]*?)<\/div>\s*(?:<aside|<\/div>)/);
  const body = art ? art[1] : '';
  if (/<script/i.test(body) || /onerror\s*=/i.test(body) || /href\s*=\s*["']?\s*javascript:/i.test(body)) {
    console.log(`${slug}: payload hostil (script/onerror/javascript:) dentro del artículo`);
    issues += 1;
  }
}

console.log(issues === 0 ? `custodia HTML OK: ${slugs.length} páginas verificadas contra origin/main` : `fallos=${issues}`);
process.exit(issues > 0 ? 1 : 0);
