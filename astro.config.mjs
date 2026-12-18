// @ts-check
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
    sitemap(),
  ],
  vite: {
    plugins: [tailwindcss()],
    build: {
      assetsInlineLimit: 0,
    },
  },
  outDir: 'dist',
});
