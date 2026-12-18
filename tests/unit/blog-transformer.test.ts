import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  transformPost,
  transformBody,
  extractHeadline,
  buildTitle,
  cleanHeading,
  linkifyLine,
  formatDateEs,
  isInternalMetadataLine,
  isInternalSectionHeading,
} from '../../scripts/blog/transform-archive.mjs';

const BLOG_DIR = join(import.meta.dirname, '..', '..', 'src', 'content', 'blog');
const FIXTURES_DIR = join(import.meta.dirname, '..', 'fixtures', 'blog');
const radarFiles = readdirSync(BLOG_DIR)
  .filter((f: string) => /^radar-tecnologico-.*\.md$/.test(f))
  .sort();

// Pre-transform copies of two real editions: custody and format rules are
// checked against real-shaped data, so the tests stay meaningful after the
// archive itself has been transformed.
const realFixtures = readdirSync(FIXTURES_DIR)
  .filter((f: string) => /^radar-tecnologico-.*\.md$/.test(f))
  .sort()
  .map((f: string) => ({ name: f, text: readFileSync(join(FIXTURES_DIR, f), 'utf8') }));

const FIXTURE = `---
title: "Radar Tecnológico — 10 de noviembre de 2026: 🔝 Titulares del día"
description: "Radar tecnológico diario de SabaTech: los movimientos que importan. Edición del 10 de noviembre de 2026."
pubDate: "2026-11-10"
author: "Alfred"
tags: ["radar-tecnologico"]
---
**Generado:** 10-nov-2026 20:00 CET (cron tech-radar diario) · **Host:** jokerserver

## 🔝 Titulares del día

### 1. Amazon ahorra millones reemplazando Claude Sonnet 4.6 por Strands Decider [VERIFICADA ✅]
- **634 pts / 221 comentarios en HN** — la historia técnica #1 del día ([Strands Agents blog](https://strandsagents.com/blog/amazon-saves-millions-replacing-sonnet-with-strands-decider/)).
- Dos ingenieros de Amazon sustituyeron el modelo grande por **Strands Decider E4B** en un sistema interno.
- Lectura: el routing por coste/calidad ya no es teoría — las tareas de decisión no necesitan un frontier model.
- Fuente: https://strandsagents.com/blog/amazon-saves-millions-replacing-sonnet-with-strands-decider/

## 📊 Por fuente

### Hacker News (top 25, captura 20:00 CET)
| Titular | Pts/Com. | Enlace |
|---|---|---|
| Blender 5.3 released | 276/37 | [blender.org](https://www.blender.org/releases/blender-5-3/) |

- La fuente del día: https://news.ycombinator.com (vía autocli hackernews, 25 items)

**Impacto:** presión directa sobre el pricing de los proveedores de nube.

## Fuentes primarias verificadas con web_fetch (17-dic 19:03-19:04 UTC)

1. https://www.blender.org/releases/blender-5-3/ — release oficial de Blender
`;

function allUrls(text: string): string[] {
  return [...text.matchAll(/https?:\/\/[^\s<>")\]}]+/g)].map((m: RegExpMatchArray) => m[0]);
}

function digitsOf(text: string): string[] {
  return [...text.matchAll(/\d+(?:[.,:]\d+)*/g)].map((m: RegExpMatchArray) => m[0]);
}

function digitsOutsideMetadata(text: string): string[] {
  const lines = text.split('\n');
  const kept: string[] = [];
  let skip: number | null = null;
  for (const line of lines) {
    if (skip !== null) {
      const h = /^(#{1,6})\s/.exec(line);
      if (h && h[1].length <= (skip as number)) skip = null;
      else continue;
    }
    if (isInternalSectionHeading(line)) {
      skip = (/^(#{1,6})/.exec(line) as RegExpMatchArray)[1].length;
      continue;
    }
    if (!isInternalMetadataLine(line)) kept.push(line);
  }
  return kept.join('\n').match(/\d+(?:[.,:]\d+)*/g) ?? [];
}

test('URL custody: every original URL survives, no new URLs appear', () => {
  for (const { name, text } of realFixtures) {
    const out = transformPost(text);
    const before = new Set(allUrls(text));
    const after = new Set(allUrls(out));
    for (const url of before) {
      assert.ok(
        [...after].some((u: string) => u.includes(url) || url.includes(u)),
        `${name}: URL missing after transform: ${url}`,
      );
    }
    for (const url of after) {
      assert.ok(
        [...before].some((u: string) => url.includes(u) || u.includes(url)),
        `${name}: new URL introduced: ${url}`,
      );
    }
  }
});

test('figure custody: every original figure (outside metadata lines) survives', () => {
  for (const { name, text } of realFixtures) {
    const out = transformPost(text);
    for (const n of digitsOutsideMetadata(text)) {
      assert.ok(out.includes(n), `${name}: figure missing after transform: ${n}`);
    }
  }
});

test('transformer is idempotent on the real archive', () => {
  for (const file of radarFiles) {
    const original = readFileSync(join(BLOG_DIR, file), 'utf8');
    const once = transformPost(original);
    const twice = transformPost(once);
    assert.equal(once, twice, `${file}: transform is not idempotent`);
  }
});

test('transformer is idempotent on the fixture', () => {
  const once = transformPost(FIXTURE);
  const twice = transformPost(once);
  assert.equal(once, twice);
});

test('headlines block is renamed to TL;DR', () => {
  const out = transformPost(FIXTURE);
  assert.ok(out.includes('## TL;DR'), out.slice(0, 400));
  assert.ok(!out.includes('## 🔝 Titulares del día'));
  assert.ok(!out.includes('Titulares del día\n'));
});

test('an existing TL;DR heading with subtitle is kept', () => {
  const body = '## TL;DR — 5 señales del día\n\n- **A** — [enlace](https://example.com)\n';
  const out = transformBody(body);
  assert.ok(out.includes('## TL;DR — 5 señales del día'));
  assert.ok(!out.includes('## TL;DR\n'));
});

test('headings lose emojis and [VERIFICADA]', () => {
  const out = transformPost(FIXTURE);
  assert.ok(out.includes('### 1. Amazon ahorra millones reemplazando Claude Sonnet 4.6 por Strands Decider'));
  assert.ok(!/\[VERIFICADA/.test(out));
  assert.ok(!out.includes('## 📊 Por fuente'));
  assert.ok(out.includes('## Por fuente'));
});

test('Impacto/Señal/Lectura labels become "Por qué importa" callouts', () => {
  const out = transformBody([
    '- **Impacto:** mueve la frontera abierta hacia abajo en precio.',
    '- **Señal:** el discovery agéntico pasa de demo a producto.',
    '- Lectura: el routing por coste ya no es teoría.',
    '**Lectura:** la comunidad está diseccionando el incidente.',
    'Contexto de la noticia. Impacto: el estándar se retrasará un ciclo.',
    '- Esto no es una etiqueta y queda igual.',
    'Semántica previa a 2011. *Señal:* los comentarios son favorables.',
    '1. **Impacto:** etiqueta en lista numerada también se convierte.',
  ].join('\n'));
  assert.ok(out.includes('> **Por qué importa:** mueve la frontera abierta hacia abajo en precio.'));
  assert.ok(out.includes('> **Por qué importa:** el discovery agéntico pasa de demo a producto.'));
  assert.ok(out.includes('> **Por qué importa:** el routing por coste ya no es teoría.'));
  assert.ok(out.includes('> **Por qué importa:** la comunidad está diseccionando el incidente.'));
  assert.ok(out.includes('> **Por qué importa:** el estándar se retrasará un ciclo.'));
  assert.ok(out.includes('- Esto no es una etiqueta y queda igual.'));
  assert.ok(out.includes('Semántica previa a 2011.'), 'the year sentence must stay intact');
  assert.ok(out.includes('> **Por qué importa:** los comentarios son favorables.'));
  assert.ok(out.includes('> **Por qué importa:** etiqueta en lista numerada también se convierte.'));
  assert.ok(!/^\s*-\s+\*\*Impacto:\*\*/m.test(out));
});

test('raw urls become links with the media name', () => {
  assert.equal(
    linkifyLine('Fuente: https://mistral.ai/news/mistral-5/'),
    'Fuente: [Mistral AI](https://mistral.ai/news/mistral-5/)',
  );
  assert.equal(
    linkifyLine('- La fuente del día: https://news.ycombinator.com (vía autocli)',
    ),
    '- La fuente del día: [Hacker News](https://news.ycombinator.com) (vía autocli)',
  );
  const out = linkifyLine('Véase https://example.com/noticia. y https://unknown-host.org/x');
  assert.ok(out.includes('[unknown-host.org](https://unknown-host.org/x)'));
  assert.ok(out.includes('[Example](https://example.com/noticia)'));
  assert.ok(!out.includes('.](https://example.com/noticia.)'));
});

test('existing markdown links and code spans are untouched by linkify', () => {
  const line = 'Ya [linkeado](https://example.com) y `code https://in-code.example` y [otro](https://x.example).';
  assert.equal(linkifyLine(line), line);
});

test('Fuente bullets are bolded', () => {
  const out = transformBody('- Fuente: https://strandsagents.com/blog/post/\n');
  assert.ok(out.includes('- **Fuente:** [Strands Agents](https://strandsagents.com/blog/post/)'));
});

test('internal metadata lines are removed; url-bearing ones are scrubbed, not deleted', () => {
  const out = transformPost(FIXTURE);
  assert.ok(!out.includes('Generado:** 10-nov-2026'), 'metadata line should be gone');
  assert.ok(!out.includes('jokerserver'));
  assert.ok(out.includes('[Hacker News](https://news.ycombinator.com)'), 'scrubbed line keeps its URL');
  assert.ok(!out.includes('autocli'));
});

test('stray pseudo-frontmatter block after the real one is removed', () => {
  const body = '---\ndate: 2026-11-04\ntype: tech-radar\ncron: c1876a2d-450a-4dc8\nsources: [hn]\ngenerated: 2026-11-04T20:00+01:00\n---\n\n## Contenido\n\ntexto\n';
  const out = transformBody(body);
  assert.ok(!out.includes('type: tech-radar'));
  assert.ok(out.includes('## Contenido'));
});

test('internal verification sections (cita-check) are cut to the end', () => {
  const body = '## Contenido\n\nnoticia con [fuente](https://example.com)\n\n## cita-check\n\nPASS=7 PARTIAL=3 FAIL=0\n\n| L16 | wiz.io/blog/x | OK |\n';
  const out = transformBody(body);
  assert.ok(out.includes('## Contenido'));
  assert.ok(out.includes('noticia con'));
  assert.ok(!out.includes('cita-check'));
  assert.ok(!out.includes('PARTIAL=3'));
});

test('internal infrastructure sections are removed whole (audit M3)', () => {
  const body = [
    '## Contenido',
    '',
    'noticia con [fuente](https://example.com)',
    '',
    '## Relevancia interna (flota jokerserver)',
    '',
    '- nota interna uno',
    '- nota interna dos con detalles',
    '',
    '## Fuentes',
    '',
    'fin del post',
  ].join('\n');
  const out = transformBody(body);
  assert.ok(out.includes('noticia con'));
  assert.ok(out.includes('## Fuentes'));
  assert.ok(out.includes('fin del post'));
  assert.ok(!out.includes('Relevancia interna'));
  assert.ok(!out.includes('nota interna'));
});

test('internal sections stop at the next heading of the same level', () => {
  const body = [
    '## Contenido',
    '',
    'noticia legítima',
    '',
    '## Implicaciones para la flota',
    '',
    'texto interno de la sección',
    '',
    '### Sub-interna',
    '',
    'más texto interno',
    '',
    '## Cierre real',
    '',
    'contenido final',
  ].join('\n');
  const out = transformBody(body);
  assert.ok(!out.includes('texto interno'));
  assert.ok(!out.includes('Sub-interna'));
  assert.ok(out.includes('## Cierre real'));
  assert.ok(out.includes('contenido final'));
  assert.ok(out.includes('noticia legítima'));
});

test('jokerserver prose items are removed whole, news items stay', () => {
  const body = [
    '## Notas',
    '',
    '1. **Auditar orjson en jokerserver**: detectar entornos Python con orjson.',
    '2. **Noticia real** — un fabricante publica parches ([fuente](https://example.com/a)).',
  ].join('\n');
  const out = transformBody(body);
  assert.ok(!out.includes('orjson en jokerserver'));
  assert.ok(out.includes('**Noticia real**'));
  assert.ok(hasExactUrl(out, 'https://example.com/a'), out);
});

// Exact URL validation (CodeQL #9/#8): no substring checks on URLs — parse and
// compare protocol, host and href.
function hasExactUrl(text: string, expected: string): boolean {
  let want: URL;
  try {
    want = new URL(expected);
  } catch {
    return false;
  }
  for (const m of text.matchAll(/https?:\/\/[^\s<>")\]]+/g)) {
    try {
      const got = new URL(m[0]);
      if (got.protocol === want.protocol && got.host === want.host && got.href === want.href) return true;
    } catch {
      // not a parseable URL; keep looking
    }
  }
  return false;
}

test('internal port sentences are scrubbed, news figures and urls kept', () => {
  const out1 = transformBody('1. **Fin del "un modelo para todo"** — el caso confirma la consolidación del model routing: modelos pequeños (~98% más baratos) para clasificación. Directamente aplicable a nuestra flota (LiteLLM routing ya hace esto entre :8009/:8002).');
  assert.ok(out1.includes('~98% más baratos'));
  assert.ok(!out1.includes(':8009'));
  assert.ok(!out1.includes('Directamente aplicable'));
  const out2 = transformBody('- **AI gateways en producción**: comparativa LiteLLM (Rust) vs Bifrost ([dev.to](https://dev.to/hadil/litellm-rust-vs-bifrost)) — directo aplicable a nuestra puerta LiteLLM :4000.');
  assert.ok(hasExactUrl(out2, 'https://dev.to/hadil/litellm-rust-vs-bifrost'), out2);
  assert.ok(out2.includes('comparativa LiteLLM (Rust) vs Bifrost'));
  assert.ok(!out2.includes(':4000'));
  assert.ok(!out2.includes('directo aplicable'));
});

test('cron id and variant metadata lines are removed', () => {
  const out = transformBody([
    '**Fecha:** domingo 15-11-2026 · ~20:00 CET · **Job:** cron Tech Radar Diario (c1876a2d)',
    '',
    '## Sección',
    '',
    'contenido',
    '',
    '*Próxima revisión: 2026-11-20 · Cron c1876a2d (Tech Radar Diario) · Alfred*',
    '',
    '- **Relevancia local:** nuestra build es anterior a esta línea; re-audit pendiente.',
  ].join('\n'));
  assert.ok(!out.includes('c1876a2d'));
  assert.ok(!out.includes('cron Tech Radar'));
  assert.ok(!out.includes('Relevancia local'));
  assert.ok(out.includes('## Sección'));
  assert.ok(out.includes('contenido'));
});

test('trends sections with internal implications keep the editorial table (round 3)', () => {
  const body = [
    '## Contenido',
    '',
    'noticia [x](https://example.com)',
    '',
    '## 6. Tendencias del día → implicaciones para la flota',
    '',
    '| Tendencia | Evidencia hoy | Implicación |',
    '|---|---|---|',
    '| IA ofensiva automatizada se industrializa | ARTEX + forks, FBI PSA, Allstate | La higiene de credenciales de jokerserver y VPS es la defensa #1 |',
    '| Modelos eficientes comen el benchmark | DeepSeek V4.1 Flash 1214 top-5 a $0.13/tarea | Refuerza el patrón que ya usamos; re-eval solo si Joker lo pide |',
    '| Infra IA genera fricción local | Moratoria data centres Toronto, presión memoria | El coste seguirá volátil; nada accionable hoy |',
    '',
    '**Relevancia directa para nuestros proyectos:** DeepSeek confirma la apuesta por modelos flash baratos.',
    '',
    '## Fuentes',
    '',
    'fin',
  ].join('\n');
  const out = transformBody(body);
  assert.ok(out.includes('## Tendencias del día'), out);
  assert.ok(!out.includes('Implicación'));
  assert.ok(!out.includes('jokerserver'));
  assert.ok(!out.includes('Joker'));
  assert.ok(!out.includes('Relevancia directa'));
  assert.ok(out.includes('| IA ofensiva automatizada se industrializa | ARTEX + forks, FBI PSA, Allstate |'));
  assert.ok(out.includes('| Modelos eficientes comen el benchmark | DeepSeek V4.1 Flash 1214 top-5 a $0.13/tarea |'));
  assert.ok(out.includes('| Infra IA genera fricción local | Moratoria data centres Toronto, presión memoria |'));
  assert.ok(out.includes('|---|---|'));
  assert.ok(out.includes('## Fuentes'));
  assert.ok(out.includes('noticia'));
});

test('internal relevance bullets and joker clauses are removed (round 4)', () => {
  // 12-14: párrafo entero de relevancia interna con variante "para nuestro stack"
  const out1 = transformBody(
    '- **Relevancia directa para nuestro stack:** `og/deepseek-v4.1-flash` está en la fallback chain de varias lanes — re-eval cuando toque ventana con Joker (owner-lane).',
  );
  assert.ok(!out1.includes('Relevancia directa'), out1);
  assert.ok(!out1.includes('Joker'), out1);
  assert.ok(!out1.includes('fallback chain'), out1);

  // 11-16: la noticia se queda; solo se recorta la cláusula interna que nombra a Joker
  const out2 = transformBody(
    '- **Qwen4-Max (lanzamiento 16-nov-2026):** 2.4T parámetros, contexto de 1M tokens. Cobertura de prensa destaca las salvaguardas. En HN es el item top del día (815 pts / 436 comentarios). *Acción sugerida: pruebas de modelos = owner-lane (Joker), sin despachar a la flota.*',
  );
  assert.ok(out2.includes('2.4T parámetros'), out2);
  assert.ok(out2.includes('815 pts / 436 comentarios'), out2);
  assert.ok(!out2.includes('Acción sugerida'), out2);
  assert.ok(!out2.includes('Joker'), out2);
  assert.ok(!out2.includes('owner-lane'), out2);

  // 11-16: fila de tabla — solo se recorta la celda interna, la noticia sigue
  const out3 = transformBody(
    '| Assess | Qwen4-Max | 🔥 lanzado hoy | evals = owner-lane; sin despachar a la flota |',
  );
  assert.ok(out3.includes('| Assess | Qwen4-Max | 🔥 lanzado hoy |'), out3);
  assert.ok(!out3.includes('owner-lane'), out3);

  // 12-14: fila de tabla con la celda interna en segunda posición
  const out4 = transformBody(
    '| DeepSeek V4.1-Flash-1214 con CUA | Re-eval en ventana owner-lane cuando toque |',
  );
  assert.ok(out4.includes('| DeepSeek V4.1-Flash-1214 con CUA |'), out4);
  assert.ok(!out4.includes('owner-lane'), out4);
});

test('nested links are rewritten so the real url becomes the href (audit QA-2)', () => {
  const out = transformBody('1. [Levent Alpöge claims proof [pdf]]([alpo.ge](https://alpo.ge/remark.pdf)) — 1762 pts');
  assert.ok(out.includes('[Levent Alpöge claims proof [pdf]](https://alpo.ge/remark.pdf)'), out);
  assert.ok(!out.includes('](([alpo.ge]'));
  const out2 = transformBody('| 11 | [The exponent is nine fourths [pdf]]([GitHub](https://github.com/x/paper.pdf)) | 922 |');
  assert.ok(out2.includes('(https://github.com/x/paper.pdf)'));
  assert.ok(!out2.includes('](([GitHub]'));
});

test('body H1 is removed', () => {
  const out = transformBody('# 📡 Tech Radar — 4 de noviembre de 2026\n\n## Sección\n\ntexto\n');
  assert.ok(!out.includes('# 📡'));
  assert.ok(out.includes('## Sección'));
});

test('leading and doubled horizontal rules are dropped (Astro swallows them)', () => {
  const out = transformBody('\n---\n\n## TL;DR\n\n1. **A** — [x](https://example.com)\n\n---\n\n---\n\n## Siguiente\n\ntexto\n');
  const lines = out.split('\n').filter((l: string) => l.trim() !== '');
  assert.notEqual(lines[0], '---', `first non-blank line must not be a rule: ${lines[0]}`);
  assert.ok(out.includes('## TL;DR'));
  assert.ok(!out.includes('---\n\n---'));
});

test('content inside fenced code blocks is untouched', () => {
  const fence = '```\necho "install tls /bin/false" | sudo tee /etc/modprobe.d/x.conf\n```\n';
  const out = transformBody(fence + '\nFuente: https://example.com\n');
  assert.ok(out.includes('echo "install tls /bin/false" | sudo tee /etc/modprobe.d/x.conf'));
  assert.ok(out.includes('[Example](https://example.com)') || out.includes('[example.com](https://example.com)'));
});

test('headline extraction: bold text wins, numbering is stripped', () => {
  const headline = extractHeadline('## TL;DR\n\n1. **OpenCode v2.6.0 mata Electron** — desktop nativo en Rust.\n2. **Segunda** — más.\n');
  assert.equal(headline, 'OpenCode v2.6.0 mata Electron');
});

test('headline extraction: enumeration markers and letterless bolds are rejected', () => {
  const h = extractHeadline('## TL;DR\n\nEl domingo lo dominan: **(1)** el preprint sobre la **conjetura abc** arrasa en HN.\n');
  assert.equal(h, 'conjetura abc');
  const h2 = extractHeadline('## TL;DR\n\n1. **(1) la iteración acelerada de modelos flash agénticos** — detalle.\n');
  assert.equal(h2, 'la iteración acelerada de modelos flash agénticos');
  assert.equal(extractHeadline('## TL;DR\n\n1. **(1)** y **(2)**.\n'), null);
});

test('headline extraction: plain list item and heading variants', () => {
  const h1 = extractHeadline('## TL;DR\n\n1. Amazon ahorra millones reemplazando Claude Sonnet por Strands Decider — 634 pts\n');
  assert.equal(h1, 'Amazon ahorra millones reemplazando Claude Sonnet por Strands Decider');
  const h2 = extractHeadline('## TL;DR\n\n### 2. AlphaProof Code verifica el protocolo de Signal\n');
  assert.equal(h2, 'AlphaProof Code verifica el protocolo de Signal');
  const h3 = extractHeadline('## TL;DR\n\n| # | Movimiento | Cat |\n|---|---|---|\n| 1 | **ISO rechaza C++26** en DIS | Lenguajes |\n');
  assert.equal(h3, 'ISO rechaza C++26');
  assert.equal(extractHeadline('## Tema del día\n\nhistoria\n'), null);
});

test('headline extraction: raw report headline blocks work without a TL;DR heading', () => {
  // Raw daily reports name the headlines block "Resumen ejecutivo", "Titulares
  // del día", etc. (the transformer renames it to TL;DR). The title rule must
  // find the headline in that block too, so the publisher and the transformer
  // share the same derivation.
  const raw = '## 🎯 Resumen ejecutivo (tendencias del día)\n\n1. **OpenCode v2.6.0 mata Electron** — desktop nativo en Rust, la noticia #1 de HN.\n2. **Mistral 5** — open weight con NVIDIA.\n';
  assert.equal(extractHeadline(raw), 'OpenCode v2.6.0 mata Electron');
  assert.equal(buildTitle(raw, '2026-12-17'), 'Radar Tecnológico: OpenCode v2.6.0 mata Electron');
  const raw2 = '## Titulares del día\n\n- **Mistral 5 (NemoChonks)** — Nano de 95B y Flash de 422B.\n';
  assert.equal(buildTitle(raw2, '2026-12-18'), 'Radar Tecnológico: Mistral 5 (NemoChonks)');
});

test('headline extraction: non-headline first sections still yield no headline', () => {
  assert.equal(extractHeadline('## Open weight — historia\n\ncontexto\n'), null);
});

test('title: short headline gets the colon format, long falls back to date-only', () => {
  const t1 = buildTitle('## TL;DR\n\n1. **OpenCode v2.6.0 mata Electron** — más.\n', '2026-12-17');
  assert.equal(t1, 'Radar Tecnológico: OpenCode v2.6.0 mata Electron');
  const long = 'Amazon ahorra millones reemplazando Claude Sonnet 4.6 por Strands Decider';
  const t2 = buildTitle(`## TL;DR\n\n1. ${long}\n`, '2026-11-10');
  assert.equal(t2, 'Radar Tecnológico — 10 de noviembre de 2026');
  const t3 = buildTitle('## Tema del día\n\nhistoria\n', '2026-11-05');
  assert.equal(t3, 'Radar Tecnológico — 5 de noviembre de 2026');
});

test('title never contains emojis and always starts with Radar Tecnológico', () => {
  for (const file of radarFiles) {
    const original = readFileSync(join(BLOG_DIR, file), 'utf8');
    const out = transformPost(original);
    const m = /(?:^|\n)title:\s*"(.*)"/.exec(out);
    assert.ok(m, `${file}: title line not found`);
    const title = m[1];
    assert.ok(title.startsWith('Radar Tecnológico'), `${file}: ${title}`);
    assert.ok(!/\p{Extended_Pictographic}/u.test(title), `${file}: emoji in title: ${title}`);
    assert.ok(title.length <= 90, `${file}: title too long: ${title}`);
  }
});

test('real pre-transform fixtures get TL;DR, clean headings and no raw urls', () => {
  for (const { name, text } of realFixtures) {
    const out = transformPost(text);
    assert.ok(!/\[VERIFICADA/.test(out), `${name}: VERIFICADA badge left`);
    assert.ok(!out.match(/^#{1,3} .*[\p{Extended_Pictographic}]/mu), `${name}: emoji in heading`);
    const prose = out.replace(/\]\([^)]*\)/g, ' ').replace(/`[^`]*`/g, ' ');
    assert.ok(!/https?:\/\//.test(prose), `${name}: raw urls left (see validator)`);
    assert.ok(!out.includes('autocli'), `${name}: autocli left`);
  }
});

test('frontmatter other than title is preserved', () => {
  const out = transformPost(FIXTURE);
  assert.ok(out.includes('description: "Radar tecnológico diario de SabaTech: los movimientos que importan. Edición del 10 de noviembre de 2026."'));
  assert.ok(out.includes('pubDate: "2026-11-10"'));
  assert.ok(out.includes('author: "Alfred"'));
});

test('cleanHeading strips emojis, badges, timestamps and internal tool names', () => {
  assert.equal(cleanHeading('## 🔝 Titulares del día'), 'Titulares del día');
  assert.equal(cleanHeading('### Mistral 5 Nano y Flash — preview [VERIFICADA ✅]'), 'Mistral 5 Nano y Flash — preview');
  assert.equal(cleanHeading('## Fuentes primarias verificadas con web_fetch (17-dic 19:03-19:04 UTC)'), 'Fuentes primarias verificadas');
  assert.equal(cleanHeading('### Lobsters — hot 10 (snapshot autocli)'), 'Lobsters — hot 10');
  assert.equal(cleanHeading('### Hacker News (top 25, captura 20:00 CET)'), 'Hacker News');
});

test('formatDateEs renders Spanish long dates', () => {
  assert.equal(formatDateEs('2026-12-17'), '17 de diciembre de 2026');
  assert.equal(formatDateEs('2026-11-04'), '4 de noviembre de 2026');
});

test('isInternalMetadataLine matches the documented patterns', () => {
  assert.ok(isInternalMetadataLine('**Generado:** 10-nov-2026 20:00 CET (cron tech-radar diario)'));
  assert.ok(isInternalMetadataLine('*Generado: 2026-11-14 20:00 Europe/Madrid · cron Tech Radar*'));
  assert.ok(isInternalMetadataLine('**Fuentes:** HN top 25 — autocli adapters verificados'));
  assert.ok(isInternalMetadataLine('date: 2026-11-04'));
  assert.ok(isInternalMetadataLine('cron: c1876a2d-450a-4dc8'));
  assert.ok(isInternalMetadataLine('source: cron:c1876a2d (tech-radar)'));
  assert.ok(isInternalMetadataLine('### Hacker News (top 25, captura 20:00 CET)'));
  assert.ok(!isInternalMetadataLine('## Titulares del día'));
  assert.ok(!isInternalMetadataLine('- **634 pts / 221 comentarios en HN** — historia #1'));
  assert.ok(!isInternalMetadataLine('La votación cerró el 22-oct sin la mayoría.'));
});
