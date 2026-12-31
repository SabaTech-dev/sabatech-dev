// @ts-check
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import rehypeSanitize from 'rehype-sanitize';
import { sanitizeSchema } from './scripts/blog/sanitize-schema.mjs';

const BLOG_DIR = new URL('./src/content/blog/', import.meta.url);
const isDraft = (/** @type {URL} */ file) => {
  const fm = /^---\r?\n([\s\S]*?)\r?\n---/.exec(readFileSync(file, 'utf8'))?.[1] ?? '';
  return /^draft:\s*true\s*$/m.test(fm);
};
const indexPages = (/** @type {string} */ subdir) => {
  const dir = new URL(subdir, BLOG_DIR);
  const count = existsSync(dir) ? readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isFile() && d.name.endsWith('.md') && !isDraft(new URL(d.name, dir))).length : 0;
  return Math.max(1, Math.ceil(count / 12));
};

// Sitemap serializer exported for hermetic unit tests.
/**
 * @param {{ url: string, links?: Array<{ url: string, lang: string }>, lastmod?: string }} item
 */
export function sitemapSerialize(item) {
  const site = 'https://www.sabatech.dev';
  const indexMatch = /^https:\/\/www\.sabatech\.dev\/(en\/)?blog\/(\d+)?\/?$/.exec(item.url);
  if (indexMatch) {
    const page = indexMatch[2] ? `${indexMatch[2]}/` : '';
    const pageNum = indexMatch[2] ? Number(indexMatch[2]) : 1;
    const hasEs = pageNum <= indexPages('');
    const hasEn = pageNum <= indexPages('en/');
    item.links = [
      ...(hasEs ? [{ url: `${site}/blog/${page}`, lang: 'es' }] : []),
      ...(hasEn ? [{ url: `${site}/en/blog/${page}`, lang: 'en' }] : []),
      { url: hasEs ? `${site}/blog/${page}` : `${site}/en/blog/${page}`, lang: 'x-default' },
    ];
    return item;
  }
  const match = /^https:\/\/www\.sabatech\.dev\/(en\/)?blog\/([^/]+)\/?$/.exec(item.url);
  if (!match) return item;
  const [, prefix, slug] = match;
  const esUrl = `${site}/blog/${slug}/`;
  const enUrl = `${site}/en/blog/${slug}/`;
  const esFile = new URL(`./src/content/blog/${slug}.md`, import.meta.url);
  const enFile = new URL(`./src/content/blog/en/${slug}.md`, import.meta.url);
  const hasEs = existsSync(esFile) && !isDraft(esFile);
  const hasEn = existsSync(enFile) && !isDraft(enFile);
  const alternates = [
    ...(hasEs ? [{ url: esUrl, lang: 'es' }] : []),
    ...(hasEn ? [{ url: enUrl, lang: 'en' }] : []),
  ];
  if (alternates.length > 0) alternates.push({ ...alternates[0], lang: 'x-default' });
  item.links = alternates;
  const file = prefix ? enFile : esFile;
  if (!existsSync(file)) return item;
  const fm = /^---\r?\n([\s\S]*?)\r?\n---/.exec(readFileSync(file, 'utf8'))?.[1] ?? '';
  const date = /^updatedDate:\s*"?([^"\r\n]+)"?/m.exec(fm)?.[1]
    ?? /^pubDate:\s*"?([^"\r\n]+)"?/m.exec(fm)?.[1];
  if (date) item.lastmod = new Date(date).toISOString();
  return item;
}

// https://astro.build/config
export default defineConfig({
  site: 'https://www.sabatech.dev',
  // Blog markdown is third-party-ish content (daily radar reports): sanitize it
  // against the shared schema (keeps heading ids for the TOC, http/https links).
  // The unified processor is Astro's first-party package for rehype plugins.
  markdown: {
    processor: unified({
      rehypePlugins: [[rehypeSanitize, sanitizeSchema]],
    }),
  },
  integrations: [
    mdx(),
    sitemap({
      // ponytail: only blog posts carry per-URL lastmod, from their frontmatter;
      // x-default is the Spanish counterpart when it exists, otherwise the English one.
      serialize: sitemapSerialize,
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    build: {
      assetsInlineLimit: 0,
    },
  },
  outDir: 'dist',
});
