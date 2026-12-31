#!/usr/bin/env node
// Build a temporary bilingual fixture set, then run the dist-gated unit tests
// against that output so CI cannot pass with vacuous skips.

import { execFileSync } from 'node:child_process';
import { mkdirSync, existsSync, mkdtempSync, rmdirSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = resolve(import.meta.dirname, '..', '..');
const BLOG = join(ROOT, 'src', 'content', 'blog');
const FIXTURES = [
  ['en/radar-tecnologico-2026-10-01.md', 'en', '2026-10-01', false],
  ['fixture-es-only.md', 'es', '2026-10-02', false],
  ['en/fixture-draft-counterpart-es.md', 'en', '2026-01-01', false],
  ['fixture-draft-counterpart-es.md', 'es', '2026-01-01', true],
  ['fixture-draft-counterpart-en.md', 'es', '2026-10-03', false],
  ['en/fixture-draft-counterpart-en.md', 'en', '2026-10-03', true],
  ...Array.from({ length: 11 }, (_, i) => [
    `en/radar-fixture-en-${String(i + 1).padStart(2, '0')}.md`,
    'en',
    `2026-09-${String(i + 1).padStart(2, '0')}`,
    false,
  ]),
];

const post = (lang, date, draft) =>
  `---\ntitle: "Bilingual scenario fixture"\ndescription: "Temporary fixture for CI"\npubDate: ${date}\nlang: "${lang}"\ndraft: ${draft}\n---\n\n## Fixture\n\nTemporary CI fixture.\n`;

/** Run dist-gated tests; on failure print captured output before throwing so CI keeps assertion details. */
export function runDistTests(distDir, testArgs = ['--test', 'tests/unit/blog-bilingual.test.ts']) {
  try {
    const output = execFileSync('node', testArgs, {
      cwd: ROOT,
      env: { ...process.env, BILINGUAL_DIST: distDir },
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    process.stdout.write(output);
    return output;
  } catch (err) {
    if (err.stdout) process.stdout.write(err.stdout);
    if (err.stderr) process.stderr.write(String(err.stderr));
    throw err;
  }
}

function main() {
  // Same filesystem as the project so Astro's asset rename cannot hit EXDEV.
  const tmp = mkdtempSync(join(ROOT, '.bilingual-scenario-'));
  const outDir = join(tmp, 'dist');
  const created = [];
  // Real English posts must survive the cleanup: only the directory this run creates is removed.
  const enDirExisted = existsSync(join(BLOG, 'en'));
  try {
    // ponytail: only files this run creates are ever removed (see enDirExisted above).
    for (const [rel, lang, date, draft] of FIXTURES) {
      const file = join(BLOG, rel);
      if (existsSync(file)) throw new Error(`fixture already exists, refusing to overwrite: ${file}`);
      mkdirSync(join(file, '..'), { recursive: true });
      writeFileSync(file, post(lang, date, draft));
      created.push(file);
    }
    execFileSync('npx', ['astro', 'build', '--outDir', outDir], { cwd: ROOT, stdio: 'inherit' });
    const output = runDistTests(outDir);
    if (/\bskipped [1-9]/.test(output) || !/\bpass [1-9]/.test(output)) {
      throw new Error('bilingual scenario ran with skipped or missing tests');
    }
    console.log('bilingual scenario: all dist-gated assertions ran');
  } finally {
    for (const file of created) rmSync(file, { force: true });
    if (!enDirExisted) rmdirSync(join(BLOG, 'en'));
    rmSync(tmp, { recursive: true, force: true });
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
