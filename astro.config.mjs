// @ts-check
import { existsSync, readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import rehypeSanitize from 'rehype-sanitize';
import { sanitizeSchema } from './scripts/blog/sanitize-schema.mjs';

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
      // ponytail: only blog posts carry per-URL lastmod, from their frontmatter.
      serialize(item) {
        const slug = /^https:\/\/www\.sabatech\.dev\/blog\/([^/]+)\/?$/.exec(item.url)?.[1];
        if (!slug) return item;
        const file = new URL(`./src/content/blog/${slug}.md`, import.meta.url);
        if (!existsSync(file)) return item;
        const fm = /^---\r?\n([\s\S]*?)\r?\n---/.exec(readFileSync(file, 'utf8'))?.[1] ?? '';
        const date = /^updatedDate:\s*"?([^"\r\n]+)"?/m.exec(fm)?.[1]
          ?? /^pubDate:\s*"?([^"\r\n]+)"?/m.exec(fm)?.[1];
        if (date) item.lastmod = new Date(date).toISOString();
        return item;
      },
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
