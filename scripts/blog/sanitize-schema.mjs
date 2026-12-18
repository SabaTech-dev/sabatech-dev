// Shared rehype-sanitize schema for the blog markdown pipeline.
// Used by astro.config.mjs and by tests/unit/blog-sanitize.test.ts so the
// site build and the tests exercise exactly the same allowlist.
import { defaultSchema } from 'rehype-sanitize';

// Requirements (docs/blog/radar-post-template.md + security audit):
// - headings keep their `id` (the article TOC links to them) -> clobberPrefix ''
// - lists, tables, blockquotes, code, strong/em stay (defaultSchema allows them)
// - links restricted to http/https
export const sanitizeSchema = {
  ...defaultSchema,
  // heading ids are the TOC anchors; without this they'd become user-content-*
  clobberPrefix: '',
  protocols: {
    ...defaultSchema.protocols,
    href: ['http', 'https'],
  },
  attributes: {
    ...defaultSchema.attributes,
    h1: [...(defaultSchema.attributes.h1 ?? []), 'id'],
    h2: [...(defaultSchema.attributes.h2 ?? []), 'id'],
    h3: [...(defaultSchema.attributes.h3 ?? []), 'id'],
    h4: [...(defaultSchema.attributes.h4 ?? []), 'id'],
    h5: [...(defaultSchema.attributes.h5 ?? []), 'id'],
    h6: [...(defaultSchema.attributes.h6 ?? []), 'id'],
    // Shiki (syntax highlighting) ships its token colors as inline `style`
    // attributes on span/code/pre. Without them, technical code blocks render
    // monochrome. Allowing `style` ONLY here scopes the risk to presentation:
    // hostile content could at most restyle a code block (visual overlay inside
    // the article), and cannot execute anything nor escape the sanitizer's
    // tag/attribute allowlists.
    pre: [...(defaultSchema.attributes.pre ?? []), 'style'],
    code: [...(defaultSchema.attributes.code ?? []), 'style'],
    span: [...(defaultSchema.attributes.span ?? []), 'style'],
  },
};
