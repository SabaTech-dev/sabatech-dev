import { test } from 'node:test';
import assert from 'node:assert/strict';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkRehype from 'remark-rehype';
import rehypeRaw from 'rehype-raw';
import rehypeStringify from 'rehype-stringify';
import astroConfig from '../../astro.config.mjs';

/**
 * Replicates the Astro markdown pipeline (remark -> rehype, raw HTML enabled)
 * with the rehype plugins configured in astro.config.mjs, so the sanitization
 * schema itself is what gets tested.
 */
function renderPipeline() {
  const config = astroConfig as {
    markdown?: {
      processor?: { options?: { rehypePlugins?: unknown[] } };
      rehypePlugins?: unknown[];
    };
  };
  const markdown = config.markdown ?? {};
  const options = markdown.processor?.options ?? markdown;
  const rehypePlugins = options.rehypePlugins ?? [];
  let processor: any = unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeRaw);
  for (const entry of rehypePlugins) {
    processor = Array.isArray(entry) ? processor.use(entry[0], entry[1]) : processor.use(entry);
  }
  return processor.use(rehypeStringify);
}

const HOSTILE = `## TL;DR

- **Noticia legítima** — [fuente válida](https://example.com/noticia).

<script>alert('xss')</script>

<img src=x onerror="alert(1)">

<iframe src="https://evil.example"></iframe>

[click me](javascript:alert(1))

[download](data:text/html;base64,PHNjcmlwdD4)

<span style="color:#ff0000" onclick="alert(1)">span hostil sin handlers</span>

> **Por qué importa:** el destaque legítimo debe sobrevivir.

| Señal | Lectura |
|---|---|
| [dato](https://example.com/dato) | tabla legítima |
`;

test('hostile markdown renders without scripts, handlers, js links or frames', async () => {
  const html = String(await renderPipeline().process(HOSTILE));
  assert.ok(!/<script/i.test(html), `script tag survived: ${html}`);
  assert.ok(!/onerror/i.test(html), `onerror handler survived: ${html}`);
  assert.ok(!/onclick/i.test(html), `onclick handler survived: ${html}`);
  assert.ok(!/javascript:/i.test(html), `javascript: link survived: ${html}`);
  assert.ok(!/data:text\/html/i.test(html), `data: link survived: ${html}`);
  assert.ok(!/<iframe/i.test(html), `iframe survived: ${html}`);
  assert.ok(!/position:\s*fixed/i.test(html), `hostile style survived outside code: ${html}`);
});

test('hostile markdown renders without scripts, handlers, js links or frames', async () => {
  const html = String(await renderPipeline().process(HOSTILE));
  assert.ok(!/<script/i.test(html), `script tag survived: ${html}`);
  assert.ok(!/onerror/i.test(html), `onerror handler survived: ${html}`);
  assert.ok(!/onclick/i.test(html), `onclick handler survived: ${html}`);
  assert.ok(!/javascript:/i.test(html), `javascript: link survived: ${html}`);
  assert.ok(!/data:text\/html/i.test(html), `data: link survived: ${html}`);
  assert.ok(!/<iframe/i.test(html), `iframe survived: ${html}`);
});

test('shiki-style inline colors survive on span, code and pre (and only there)', async () => {
  const style = 'color:#c678dd';
  const html = String(await renderPipeline().process(
    `<span style="${style}">token</span> <code style="${style}">x</code> <pre style="background-color:#282c34">y</pre> <div style="${style}">div</div>`,
  ));
  assert.match(html, /<span style="color:#c678dd">token<\/span>/, `span style stripped: ${html}`);
  assert.match(html, /<code style="color:#c678dd">x<\/code>/, `code style stripped: ${html}`);
  assert.match(html, /<pre[^>]*style="background-color:#282c34">y<\/pre>/, `pre style stripped: ${html}`);
  assert.ok(!/<div style=/i.test(html), `style allowed outside span/code/pre: ${html}`);
});

test('benign blog structures survive sanitization', async () => {
  const html = String(await renderPipeline().process(HOSTILE));
  assert.match(html, /<h2[^>]*>TL;DR<\/h2>/);
  assert.match(html, /href="https:\/\/example\.com\/noticia"/);
  assert.match(html, /<blockquote>/);
  assert.match(html, /<strong>Noticia legítima<\/strong>/);
  assert.match(html, /<table>/);
  assert.match(html, /<blockquote>[\s\S]*?Por qué importa[\s\S]*?<\/blockquote>/);
});
