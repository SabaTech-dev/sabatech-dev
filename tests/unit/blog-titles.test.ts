import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const BLOG_DIR = join(import.meta.dirname, '..', '..', 'src', 'content', 'blog');
const TMP_ROOT = existsSync('/tmp/opencode') ? '/tmp/opencode' : tmpdir();
const BOILERPLATE =
  'Radar tecnológico diario de SabaTech: los movimientos que importan en lenguajes, IA, seguridad, infraestructura y frameworks, con fuentes verificadas.';
const EN_BOILERPLATE =
  'Daily SabaTech Tech Radar: the developments that matter in languages, AI, security, infrastructure and frameworks, with verified sources.';

export interface Post {
  file: string;
  frontmatter: string;
}

export function collectPosts(dir: string = BLOG_DIR): Post[] {
  return readdirSync(dir, { recursive: true })
    .map(String)
    .filter((f) => f.endsWith('.md'))
    .sort()
    .map((f) => ({
      file: f,
      frontmatter: readFileSync(join(dir, f), 'utf8').split('---', 2)[1] ?? '',
    }));
}

function field(frontmatter: string, name: string): string {
  const match = frontmatter.match(new RegExp(`^${name}: "((?:[^"\\\\]|\\\\.)*)"$`, 'm'));
  return match ? match[1].replace(/\\"/g, '"') : '';
}

const EN_DATE = '(?:January|February|March|April|May|June|July|August|September|October|November|December) \\d{1,2}, \\d{4}|\\d{4}-\\d{2}-\\d{2}';
const GENERIC_TITLE_RE = new RegExp(`^(?:Radar Tecnológico — |Tech Radar(?: — |: )(?:${EN_DATE})$)`);

export function genericTitles(posts: Post[]): string[] {
  return posts
    .filter((p) => GENERIC_TITLE_RE.test(field(p.frontmatter, 'title')))
    .map((p) => p.file);
}

export function duplicateTitles(posts: Post[]): string[] {
  const seen = new Set<string>();
  const dupes: string[] = [];
  for (const post of posts) {
    const title = field(post.frontmatter, 'title');
    assert.ok(title, `${post.file} has no title`);
    if (seen.has(title)) dupes.push(post.file);
    seen.add(title);
  }
  return dupes;
}

export function boilerplateDescriptions(posts: Post[]): string[] {
  return posts
    .filter((p) => {
      const desc = field(p.frontmatter, 'description');
      return desc === BOILERPLATE
        || desc.startsWith(BOILERPLATE)
        || desc.startsWith('Radar tecnológico diario de SabaTech: los movimientos que importan')
        || (p.file.startsWith('en/') && (desc === EN_BOILERPLATE || desc.startsWith(EN_BOILERPLATE)));
    })
    .map((p) => p.file);
}

const posts = collectPosts();

test('no radar post has a generic date title', () => {
  assert.deepEqual(genericTitles(posts), [], 'Generic titles found');
});

test('blog post titles are unique', () => {
  assert.deepEqual(duplicateTitles(posts), [], 'Duplicate titles found');
});

test('no radar post keeps the boilerplate description', () => {
  assert.deepEqual(boilerplateDescriptions(posts), [], 'Boilerplate descriptions found');
});

test('title guard applies generic, duplicate and boilerplate checks to English posts under en/', () => {
  const dir = mkdtempSync(join(TMP_ROOT, 'blog-titles-'));
  try {
    mkdirSync(join(dir, 'en'), { recursive: true });
    const fm = (title: string, description: string) => `---\ntitle: "${title}"\ndescription: "${description}"\n---\n`;
    writeFileSync(join(dir, 'en', 'generic.md'), fm('Tech Radar — December 30, 2026', 'Specific description A.'));
    writeFileSync(join(dir, 'en', 'duplicate.md'), fm('Tech Radar — December 30, 2026', BOILERPLATE));
    const found = collectPosts(dir);
    assert.deepEqual(found.map((p) => p.file), ['en/duplicate.md', 'en/generic.md']);
    assert.deepEqual(genericTitles(found), ['en/duplicate.md', 'en/generic.md']);
    assert.deepEqual(duplicateTitles(found), ['en/generic.md']);
    assert.deepEqual(boilerplateDescriptions(found), ['en/duplicate.md']);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('title guard rejects English date-only titles and the publisher English boilerplate', () => {
  const dir = mkdtempSync(join(TMP_ROOT, 'blog-titles-en-'));
  try {
    mkdirSync(join(dir, 'en'), { recursive: true });
    const fm = (title: string, description: string) => `---\ntitle: "${title}"\ndescription: "${description}"\n---\n`;
    writeFileSync(join(dir, 'en', 'date-colon.md'), fm('Tech Radar: December 30, 2026', 'Specific description A.'));
    writeFileSync(join(dir, 'en', 'date-dash.md'), fm('Tech Radar — December 30, 2026', 'Specific description B.'));
    writeFileSync(join(dir, 'en', 'boilerplate.md'), fm('Tech Radar: Rust 1.95 speeds up builds', `${EN_BOILERPLATE} Edition of December 30, 2026.`));
    const found = collectPosts(dir);
    assert.deepEqual(genericTitles(found), ['en/date-colon.md', 'en/date-dash.md']);
    assert.deepEqual(boilerplateDescriptions(found), ['en/boilerplate.md']);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
