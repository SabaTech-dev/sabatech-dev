import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BLOG_DIR = join(import.meta.dirname, '..', '..', 'src', 'content', 'blog');
const BOILERPLATE =
  'Radar tecnológico diario de SabaTech: los movimientos que importan en lenguajes, IA, seguridad, infraestructura y frameworks, con fuentes verificadas.';

const posts = readdirSync(BLOG_DIR)
  .filter((f: string) => f.endsWith('.md'))
  .sort()
  .map((f: string) => ({
    file: f,
    frontmatter: readFileSync(join(BLOG_DIR, f), 'utf8').split('---', 2)[1] ?? '',
  }));

function field(frontmatter: string, name: string): string {
  const match = frontmatter.match(new RegExp(`^${name}: "((?:[^"\\\\]|\\\\.)*)"$`, 'm'));
  return match ? match[1].replace(/\\"/g, '"') : '';
}

test('no radar post has a generic date title', () => {
  const generic = posts.filter((p) => field(p.frontmatter, 'title').startsWith('Radar Tecnológico — '));
  assert.deepEqual(generic.map((p) => p.file), [], 'Generic titles found');
});

test('blog post titles are unique', () => {
  const seen = new Map<string, string>();
  for (const post of posts) {
    const title = field(post.frontmatter, 'title');
    assert.ok(title, `${post.file} has no title`);
    assert.ok(!seen.has(title), `Duplicate title "${title}" in ${post.file} and ${seen.get(title)}`);
    seen.set(title, post.file);
  }
});

test('no radar post keeps the boilerplate description', () => {
  const boilerplate = posts.filter((p) => {
    const desc = field(p.frontmatter, 'description');
    return desc === BOILERPLATE || desc.startsWith(BOILERPLATE) || desc.startsWith('Radar tecnológico diario de SabaTech: los movimientos que importan');
  });
  assert.deepEqual(boilerplate.map((p) => p.file), [], 'Boilerplate descriptions found');
});
