import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { chmodSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const ROOT = join(import.meta.dirname, '..', '..');
const SCRIPT = join(ROOT, 'scripts', 'publish-daily-radar.sh');
const VALIDATOR = join(ROOT, 'scripts', 'blog', 'validate-post.mjs');
const TMP_ROOT = tmpdir();
const DATE = '2027-01-15';
const SLUG = `radar-tecnologico-${DATE}`;

const ES_REPORT = `---
date: 2027-01-15
---
# Radar Tecnológico — 15 de enero de 2027

La agenda del día la marca un lanzamiento de compilador y un parche de seguridad.

## TL;DR
- **Rust 1.95 acelera los builds** — [nota oficial](https://example.com/rust).
- **Parche urgente en TLS** — [aviso](https://example.com/tls).

## Compiladores — Rust 1.95 acelera los builds

Rust 1.95 reduce los tiempos de compilación incremental en un 30 %.

> **Por qué importa:** los pipelines de CI con binarios grandes notan la mejora de inmediato.

**Fuente:** [Rust](https://example.com/rust)

## Qué vigilar mañana
- Adopción en proyectos grandes.

---
*Radar Tecnológico diario de SabaTech — [sabatech.dev](https://sabatech.dev)*
`;

const EN_REPORT = `---
date: 2027-01-15
---
# Tech Radar — January 15, 2027

The day's agenda is led by a compiler release and a security patch.

## TL;DR
- **Rust 1.95 speeds up builds** — [official notes](https://example.com/rust).
- **Urgent TLS patch** — [advisory](https://example.com/tls).

## Compilers — Rust 1.95 speeds up builds

Rust 1.95 cuts incremental build times by 30%.

> **Why it matters:** CI pipelines with large binaries benefit immediately.

**Source:** [Rust](https://example.com/rust)

## What to watch tomorrow
- Adoption in large projects.

---
*Daily Tech Radar by SabaTech — [sabatech.dev](https://sabatech.dev)*
`;

function runDryRun(radarDir: string, date = DATE, repoDir = ROOT) {
  return spawnSync('bash', [SCRIPT, date], {
    encoding: 'utf8',
    env: {
      ...process.env,
      PUBLISH_DRY_RUN: '1',
      PUBLISH_RADAR_DIR: radarDir,
      PUBLISH_REPO_DIR: repoDir,
    },
  });
}

function withReports(fn: (dir: string) => void) {
  const dir = mkdtempSync(join(TMP_ROOT, 'publish-radar-'));
  try {
    writeFileSync(join(dir, `${DATE}.md`), ES_REPORT);
    fn(dir);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

test('PUBLISH_DRY_RUN builds and validates both ES and EN posts when the English report exists', () => {
  withReports((dir) => {
    writeFileSync(join(dir, `${DATE}.en.md`), EN_REPORT);
    const r = runDryRun(dir);
    assert.equal(r.status, 0, `dry run failed:\n${r.stdout}\n${r.stderr}`);
    assert.match(r.stdout, /SOURCE: .*2027-01-15\.md/);
    assert.match(r.stdout, /DRY_RUN/);
    const paths = [...r.stdout.matchAll(/POST_WRITTEN:\s*(\S+)/g)].map((m) => m[1]);
    assert.equal(paths.length, 2, `expected 2 built posts:\n${r.stdout}`);
    const es = paths.find((p) => p.endsWith(`src/content/blog/${SLUG}.md`));
    const en = paths.find((p) => p.endsWith(`src/content/blog/en/${SLUG}.md`));
    assert.ok(es, `missing ES path in ${paths.join(', ')}`);
    assert.ok(en, `missing EN path in ${paths.join(', ')}`);
    assert.ok(existsSync(es) && existsSync(en), 'both built files must exist');

    const esText = readFileSync(es, 'utf8');
    const enText = readFileSync(en, 'utf8');
    assert.match(esText, /^title: "Radar Tecnológico: Rust 1\.95 acelera los builds"/m);
    assert.match(esText, /La agenda del día la marca un lanzamiento de compilador y un parche de seguridad/);
    assert.match(enText, /^title: "Tech Radar: Rust 1\.95 speeds up builds"/m);
    assert.match(enText, /^lang: "en"/m);
    assert.match(enText, /The day.s agenda is led by a compiler release and a security patch/);
    assert.match(enText, /^## TL;DR$/m);
    assert.match(enText, /^> \*\*Why it matters:\*\*/m);
    assert.match(enText, /^## What to watch tomorrow$/m);
    assert.ok(!enText.includes('https://example.com/rust)') || enText.includes('[official notes](https://example.com/rust)'));

    const vEs = spawnSync(process.execPath, [VALIDATOR, '--new', es], { encoding: 'utf8' });
    assert.equal(vEs.status, 0, `ES validation failed: ${vEs.stdout}${vEs.stderr}`);
    const vEn = spawnSync(process.execPath, [VALIDATOR, '--new', '--lang', 'en', en], { encoding: 'utf8' });
    assert.equal(vEn.status, 0, `EN validation failed: ${vEn.stdout}${vEn.stderr}`);
  });
});

test('PUBLISH_DRY_RUN emits an em-dash English date title when the English report has no headline', () => {
  withReports((dir) => {
    const noHeadline = EN_REPORT.replace(
      /## TL;DR\n- \*\*Rust 1\.95 speeds up builds\*\*[^\n]*\n- \*\*Urgent TLS patch\*\*[^\n]*\n/,
      '## TL;DR\n- **AI** — [notes](https://example.com/ai).\n',
    );
    assert.match(noHeadline, /## TL;DR\n- \*\*AI\*\*/);
    writeFileSync(join(dir, `${DATE}.en.md`), noHeadline);
    const r = runDryRun(dir);
    assert.equal(r.status, 0, `dry run failed:\n${r.stdout}\n${r.stderr}`);
    const en = [...r.stdout.matchAll(/POST_WRITTEN:\s*(\S+)/g)].map((m) => m[1])
      .find((p) => p.endsWith(`src/content/blog/en/${SLUG}.md`));
    assert.ok(en, `missing EN post:\n${r.stdout}`);
    const enText = readFileSync(en, 'utf8');
    assert.match(enText, /^title: "Tech Radar — January 15, 2027"$/m);
    assert.ok(!enText.includes('Tech Radar: January 15, 2027'), 'no colon date title');
    const vEn = spawnSync(process.execPath, [VALIDATOR, '--new', '--lang', 'en', en], { encoding: 'utf8' });
    assert.equal(vEn.status, 0, `EN validation failed: ${vEn.stdout}${vEn.stderr}`);
  });
});

test('PUBLISH_DRY_RUN publishes the Spanish edition and reports English pending when .en.md is missing', () => {
  withReports((dir) => {
    const r = runDryRun(dir);
    assert.equal(r.status, 0, `dry run failed:\n${r.stdout}\n${r.stderr}`);
    assert.match(r.stdout, /English edition pending/);
    const paths = [...r.stdout.matchAll(/POST_WRITTEN:\s*(\S+)/g)].map((m) => m[1]);
    assert.equal(paths.length, 1, `expected only the ES post:\n${r.stdout}`);
    assert.ok(paths[0].endsWith(`src/content/blog/${SLUG}.md`));
    const vEs = spawnSync(process.execPath, [VALIDATOR, '--new', paths[0]], { encoding: 'utf8' });
    assert.equal(vEs.status, 0, `ES validation failed: ${vEs.stdout}${vEs.stderr}`);
  });
});

test('PUBLISH_DRY_RUN backfills only the English post when the Spanish one already exists', () => {
  withReports((radarDir) => {
    const enReport = join(radarDir, `${DATE}.en.md`);
    writeFileSync(enReport, EN_REPORT);
    const repoDir = mkdtempSync(join(TMP_ROOT, 'publish-backfill-'));
    try {
      const esPost = join(repoDir, 'src', 'content', 'blog', `${SLUG}.md`);
      const enPost = join(repoDir, 'src', 'content', 'blog', 'en', `${SLUG}.md`);
      mkdirSync(join(repoDir, 'src', 'content', 'blog'), { recursive: true });
      symlinkSync(join(ROOT, 'scripts'), join(repoDir, 'scripts'));
      writeFileSync(esPost, '---\ntitle: "Radar Tecnológico: Rust 1.95 acelera los builds"\n---\n');

      const r = runDryRun(radarDir, DATE, repoDir);
      assert.equal(r.status, 0, `dry run failed:\n${r.stdout}\n${r.stderr}`);
      assert.match(r.stdout, /BACKFILL_EN:/, `expected backfill notice:\n${r.stdout}`);
      const paths = [...r.stdout.matchAll(/POST_WRITTEN:\s*(\S+)/g)].map((m) => m[1]);
      assert.equal(paths.length, 1, `expected only the EN backfill post:\n${r.stdout}`);
      assert.ok(paths[0].endsWith(`src/content/blog/en/${SLUG}.md`));
      const vEn = spawnSync(process.execPath, [VALIDATOR, '--new', '--lang', 'en', paths[0]], { encoding: 'utf8' });
      assert.equal(vEn.status, 0, `EN validation failed: ${vEn.stdout}${vEn.stderr}`);

      mkdirSync(join(repoDir, 'src', 'content', 'blog', 'en'), { recursive: true });
      writeFileSync(enPost, '---\ntitle: "Tech Radar: Rust 1.95 speeds up builds"\nlang: "en"\n---\n');
      const both = runDryRun(radarDir, DATE, repoDir);
      assert.equal(both.status, 0);
      assert.match(both.stdout, /SKIP:/);
      assert.equal([...both.stdout.matchAll(/POST_WRITTEN:/g)].length, 0);

      rmSync(enPost);
      rmSync(enReport);
      const noEnReport = runDryRun(radarDir, DATE, repoDir);
      assert.equal(noEnReport.status, 0);
      assert.match(noEnReport.stdout, /SKIP:/);
      assert.equal([...noEnReport.stdout.matchAll(/POST_WRITTEN:/g)].length, 0);
    } finally {
      rmSync(repoDir, { recursive: true, force: true });
    }
  });
});

test('PUBLISH_DRY_RUN keeps exit code 1 when there is no Spanish report', () => {
  const dir = mkdtempSync(join(TMP_ROOT, 'publish-radar-empty-'));
  try {
    const r = runDryRun(dir, '2026-11-01');
    assert.equal(r.status, 1);
    assert.match(r.stdout, /NO_REPORT/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('the publisher refuses to publish outside dry run from an alternative report directory', () => {
  const dir = mkdtempSync(join(tmpdir(), 'publish-radar-guard-'));
  try {
    writeFileSync(join(dir, `${DATE}.md`), ES_REPORT);
    const r = spawnSync('bash', [SCRIPT, DATE], {
      encoding: 'utf8',
      env: { ...process.env, PUBLISH_DRY_RUN: '0', PUBLISH_RADAR_DIR: dir, PUBLISH_REPO_DIR: ROOT },
    });
    assert.equal(r.status, 2, `expected exit 2, got ${r.status}:\n${r.stdout}\n${r.stderr}`);
    assert.match(r.stderr, /se niega a publicar desde un directorio de informes alternativo/);
    assert.doesNotMatch(r.stdout, /POST_WRITTEN|PR_URL/, 'nothing may be published');
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('the publisher still proceeds from the real report directory (canonical comparison)', () => {
  // No report exists for a far-future date: the guard must let the run reach the report
  // resolution and exit 1 there, never exit 2.
  const r = spawnSync('bash', [SCRIPT, '2031-01-01'], {
    encoding: 'utf8',
    env: { ...process.env, PUBLISH_DRY_RUN: '0', PUBLISH_RADAR_DIR: '/home/joker/.openclaw/workspace/reports/cron/tech-radar/' },
  });
  assert.equal(r.status, 1, `expected exit 1 (no report), got ${r.status}:\n${r.stdout}\n${r.stderr}`);
  assert.match(r.stdout + r.stderr, /NO_REPORT/);
  assert.doesNotMatch(r.stdout + r.stderr, /se niega a publicar/);
});

test('the publisher refuses a non-existent alternative report directory outside dry run', () => {
  const r = spawnSync('bash', [SCRIPT, DATE], {
    encoding: 'utf8',
    env: { ...process.env, PUBLISH_DRY_RUN: '0', PUBLISH_RADAR_DIR: join(tmpdir(), 'does-not-exist', 'radar/'), PUBLISH_REPO_DIR: ROOT },
  });
  assert.equal(r.status, 2, `expected exit 2, got ${r.status}:\n${r.stdout}\n${r.stderr}`);
  assert.match(r.stderr, /se niega a publicar/);
});

function withGhShim(
  prListOutput: string,
  fn: (shimDir: string, logFile: string) => void,
) {
  const dir = mkdtempSync(join(tmpdir(), 'publish-gh-shim-'));
  const logFile = join(dir, 'gh.log');
  try {
    writeFileSync(join(dir, 'gh'), `#!/usr/bin/env bash
printf '%s\\n' "$*" >> "${logFile}"
if [ "$1" = "pr" ] && [ "$2" = "list" ]; then
  printf '%s' "${prListOutput}"
  exit 0
fi
if [ "$1" = "pr" ] && [ "$2" = "create" ]; then
  printf '%s\\n' "https://github.com/example/repo/pull/100"
  exit 0
fi
echo "unexpected gh call: $*" >&2
exit 1
`);
    chmodSync(join(dir, 'gh'), 0o755);
    fn(dir, logFile);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

function runOpenPrCheck(shimDir: string, branch = 'radar/2027-01-15') {
  return spawnSync('bash', [SCRIPT, '--check-open-pr', branch], {
    encoding: 'utf8',
    env: { ...process.env, PATH: `${shimDir}:${process.env.PATH}` },
  });
}

test('open-PR detection reports PR_EXISTS for an open pull request on the branch', () => {
  withGhShim('https://github.com/example/repo/pull/45\n', (shimDir, logFile) => {
    const r = runOpenPrCheck(shimDir);
    assert.equal(r.status, 0, `check failed:\n${r.stdout}\n${r.stderr}`);
    assert.match(r.stdout, /^PR_EXISTS: https:\/\/github\.com\/example\/repo\/pull\/45$/m);
    assert.doesNotMatch(r.stdout, /PR_CREATED/);
    const calls = readFileSync(logFile, 'utf8');
    assert.match(calls, /pr list --head radar\/2027-01-15 --state open --json url/);
    assert.doesNotMatch(calls, /pr create/);
  });
});

test('open-PR detection takes the PR_CREATED path when no open pull request exists', () => {
  withGhShim('', (shimDir, logFile) => {
    const r = runOpenPrCheck(shimDir);
    assert.equal(r.status, 0, `check failed:\n${r.stdout}\n${r.stderr}`);
    assert.match(r.stdout, /^PR_CREATED: https:\/\/github\.com\/example\/repo\/pull\/100$/m);
    assert.doesNotMatch(r.stdout, /PR_EXISTS/);
    const calls = readFileSync(logFile, 'utf8');
    assert.match(calls, /pr list --head radar\/2027-01-15 --state open --json url/);
    assert.match(calls, /pr create/);
  });
});

test('open-PR detection treats a null jq result as no open pull request', () => {
  withGhShim('null', (shimDir, logFile) => {
    const r = runOpenPrCheck(shimDir);
    assert.equal(r.status, 0, `check failed:\n${r.stdout}\n${r.stderr}`);
    assert.match(r.stdout, /^PR_CREATED: https:\/\/github\.com\/example\/repo\/pull\/100$/m);
    assert.doesNotMatch(r.stdout, /PR_EXISTS/);
    assert.match(readFileSync(logFile, 'utf8'), /pr create/);
  });
});

test('PUBLISH_RADAR_DIR="" behaves like unset outside dry run (guard does not block)', () => {
  const r = spawnSync('bash', [SCRIPT, '2031-01-01'], {
    encoding: 'utf8',
    env: { ...process.env, PUBLISH_DRY_RUN: '0', PUBLISH_RADAR_DIR: '' },
  });
  assert.equal(r.status, 1, `expected exit 1 (no report), got ${r.status}:\n${r.stdout}\n${r.stderr}`);
  assert.match(r.stdout + r.stderr, /NO_REPORT/);
  assert.doesNotMatch(r.stdout + r.stderr, /se niega a publicar/);
});

test('the publisher refuses a relative alternative report directory outside dry run', () => {
  const r = spawnSync('bash', [SCRIPT, DATE], {
    encoding: 'utf8',
    cwd: tmpdir(),
    env: { ...process.env, PUBLISH_DRY_RUN: '0', PUBLISH_RADAR_DIR: 'relative/radar/reports', PUBLISH_REPO_DIR: ROOT },
  });
  assert.equal(r.status, 2, `expected exit 2, got ${r.status}:\n${r.stdout}\n${r.stderr}`);
  assert.match(r.stderr, /se niega a publicar desde un directorio de informes alternativo/);
});

test('PUBLISH_DRY_RUN=1 allows any report directory', () => {
  withReports((dir) => {
    const r = runDryRun(dir);
    assert.equal(r.status, 0, `dry run failed:\n${r.stdout}\n${r.stderr}`);
    assert.match(r.stdout, /POST_WRITTEN:/);
  });
});
