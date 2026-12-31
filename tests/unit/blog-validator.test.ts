import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validatePost, parseFrontmatter } from '../../scripts/blog/validate-post.mjs';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const VALIDATOR = join(import.meta.dirname, '..', '..', 'scripts', 'blog', 'validate-post.mjs');

interface Issue { rule: string; line: number; message: string }
interface Result { ok: boolean; errors: Issue[]; warnings: Issue[] }

function errorsFor(result: Result, rule: string): Issue[] {
  return result.errors.filter((e: Issue) => e.rule === rule);
}

const VALID_STRICT = `---
title: "Radar Tecnológico: OpenCode 2.6 mata Electron"
description: "Los movimientos del día en lenguajes, IA y seguridad, con fuentes verificadas. Edición del 18 de diciembre de 2026."
pubDate: "2026-12-18"
author: "Alfred"
tags: ["radar-tecnologico"]
---

La agenda del día la domina el desktop nativo y un parche de kernel urgente.

## TL;DR
- **OpenCode 2.6 mata Electron** — desktop nativo en Rust, [changelog oficial](https://opencode.ai/changelog/v2.6.0).
- **Privesc en kTLS** — parchear ya, [aviso en oss-sec](https://seclists.org/oss-sec/2026/q4/1214).

## Seguridad — privesc en kernel Linux

> **Por qué importa:** cualquier servidor con el módulo cargado es root en minutos.

Detalle técnico con números y versiones concretas.

**Fuente:** [oss-sec](https://seclists.org/oss-sec/2026/q4/1214)

## Qué vigilar mañana
- Ventana de parcheo y métricas de despliegue.

---
*Radar Tecnológico diario de SabaTech — [sabatech.dev](https://sabatech.dev)*
`;

test('internal-metadata rule (strict): capture-time markers from the audit fail', () => {
  const cases: [string, string][] = [
    ['Ejecución:', 'Ejecución: 20:00 CET'],
    ['Hora de corte:', 'Hora de corte: 19:45 CET'],
    ['agente Alfred (main)', 'Preparado por el agente Alfred (main)'],
    ['requieren Chrome', 'Adapters descartados (requieren Chrome): reddit, arxiv'],
    ['Fuentes (HH:MM', 'Fuentes (19:42) · doce medios'],
    ['Nota interna', 'Nota interna: revisar antes de publicar'],
  ];
  for (const [name, line] of cases) {
    const post = VALID_STRICT.replace('Detalle técnico con números y versiones concretas.', line);
    const r = validatePost(post, { mode: 'new' }) as Result;
    assert.ok(errorsFor(r, 'internal-metadata').length >= 1, `expected ${name} to be flagged`);
    const ra = validatePost(post, { mode: 'archive' }) as Result;
    assert.equal(errorsFor(ra, 'internal-metadata').length, 0, `strict only: ${name}`);
  }
});

test('strict mode: a compliant post passes', () => {
  const r = validatePost(VALID_STRICT, { mode: 'new' }) as Result;
  assert.equal(r.ok, true, JSON.stringify(r.errors, null, 2));
  assert.equal(r.errors.length, 0);
});

test('archive mode: a post without TL;DR or closing still passes', () => {
  const post = `---
title: "Radar Tecnológico — 10 de noviembre de 2026"
description: "Edición del 10 de noviembre de 2026."
pubDate: "2026-11-10"
author: "Alfred"
---

Titulares con [enlace](https://example.com) y párrafos larguísimos que en modo
estricto serían un muro pero en archive no se exigen.

- Viñeta larga con más de trescientos caracteres para comprobar que el modo archive no la rechaza: ${'x'.repeat(320)}

**Fuente:** [ejemplo](https://example.com)
`;
  const r = validatePost(post, { mode: 'archive' }) as Result;
  assert.equal(r.ok, true, JSON.stringify(r.errors, null, 2));
});

test('archive mode still rejects raw urls, emoji headings and metadata', () => {
  const post = `---
title: "Radar Tecnológico — 10 de noviembre de 2026"
description: "Edición del 10 de noviembre de 2026."
pubDate: "2026-11-10"
author: "Alfred"
---

## 🔝 Titulares del día
- La fuente: https://example.com/noticia

Generado 20:00 CET (cron tech-radar diario)
`;
  const r = validatePost(post, { mode: 'archive' }) as Result;
  assert.equal(r.ok, false);
  assert.ok(errorsFor(r, 'heading-emoji').length >= 1);
  assert.ok(errorsFor(r, 'raw-url').length >= 1);
  assert.ok(errorsFor(r, 'internal-metadata').length >= 1);
});

test('every error carries its own line number', () => {
  const post = VALID_STRICT.replace('- **Privesc en kTLS** — parchear ya, [aviso en oss-sec](https://seclists.org/oss-sec/2026/q4/1214).', '- Privesc sin enlace');
  const r = validatePost(post, { mode: 'new' }) as Result;
  const tldr = errorsFor(r, 'tldr').find((e: Issue) => e.message.includes('enlace'));
  assert.ok(tldr, 'expected a TL;DR item without link');
  assert.ok(tldr.line > 12, `expected a real line number, got ${tldr.line}`);
});

test('frontmatter rule: missing fields fail', () => {
  const post = `---
title: "Radar Tecnológico"
---

Cuerpo con [enlace](https://example.com).
`;
  const r = validatePost(post, { mode: 'new' }) as Result;
  assert.ok(errorsFor(r, 'frontmatter').length >= 1);
  assert.ok(errorsFor(r, 'frontmatter').some((e: Issue) => e.message.includes('description')));
});

test('frontmatter rule: empty frontmatter block fails', () => {
  const r = validatePost('# Sin frontmatter\n\ntexto\n', { mode: 'new' }) as Result;
  assert.ok(errorsFor(r, 'frontmatter').length >= 1);
});

test('title-emoji rule: emojis in title fail in both modes', () => {
  const post = VALID_STRICT.replace('title: "Radar Tecnológico: OpenCode 2.6 mata Electron"', 'title: "Radar Tecnológico: 🎯 titulares"');
  for (const mode of ['new', 'archive'] as const) {
    const r = validatePost(post, { mode }) as Result;
    assert.ok(errorsFor(r, 'title-emoji').length === 1, `mode ${mode}`);
  }
});

test('title-verified rule: [VERIFICADA] in title fails', () => {
  const post = VALID_STRICT.replace('title: "Radar Tecnológico: OpenCode 2.6 mata Electron"', 'title: "Radar Tecnológico: OpenCode [VERIFICADA ✅]"');
  const r = validatePost(post, { mode: 'new' }) as Result;
  assert.ok(errorsFor(r, 'title-verified').length === 1);
});

test('heading-emoji rule: emoji in H2/H3 fails', () => {
  const post = VALID_STRICT.replace('## Seguridad — privesc en kernel Linux', '## 🔒 Seguridad');
  const r = validatePost(post, { mode: 'new' }) as Result;
  assert.equal(errorsFor(r, 'heading-emoji').length, 1);
});

test('heading-verified rule: [VERIFICADA] in a heading fails', () => {
  const post = VALID_STRICT.replace('## Seguridad — privesc en kernel Linux', '## Seguridad [VERIFICADA ✅]');
  const r = validatePost(post, { mode: 'new' }) as Result;
  assert.equal(errorsFor(r, 'heading-verified').length, 1);
});

test('raw-url rule: bare urls fail, markdown links, inline code and fences pass', () => {
  const post = `---
title: "Radar"
description: "d"
pubDate: "2026-01-01"
---

Véase [el anuncio](https://go.dev/blog/jsonv2) y el campo \`https://no-es-un-enlace\`.

\`\`\`
curl "https://api.example.com/v1?x=1"
\`\`\`

## TL;DR
- **Noticia** — [enlace](https://example.com)

Cierre.
`;
  const r = validatePost(post, { mode: 'new' }) as Result;
  assert.equal(errorsFor(r, 'raw-url').length, 0, JSON.stringify(errorsFor(r, 'raw-url')));
});

test('raw-url rule: a bare url outside code still fails', () => {
  const post = VALID_STRICT.replace(
    'Detalle técnico con números y versiones concretas.',
    'La fuente: https://seclists.org/oss-sec/2026/q4/1214',
  );
  const r = validatePost(post, { mode: 'new' }) as Result;
  assert.equal(errorsFor(r, 'raw-url').length, 1);
});

test('raw-url rule: urls inside markdown link destinations are not flagged', () => {
  const post = VALID_STRICT;
  const r = validatePost(post, { mode: 'new' }) as Result;
  assert.equal(errorsFor(r, 'raw-url').length, 0);
});

test('tldr rule (strict): missing TL;DR fails', () => {
  const post = VALID_STRICT.replace(/## TL;DR[\s\S]*?\n\n## Seguridad/, '## Seguridad');
  const r = validatePost(post, { mode: 'new' }) as Result;
  assert.ok(errorsFor(r, 'tldr').some((e: Issue) => e.message.includes('TL;DR')));
});

test('tldr rule (strict): more than six bullets fails', () => {
  const bullets = Array.from({ length: 7 }, (_v, i) => `- **Noticia ${i + 1}** — [enlace](https://example.com/${i + 1}).`).join('\n');
  const post = VALID_STRICT.replace(
    /## TL;DR\n(- .*\n)+/,
    `## TL;DR\n${bullets}\n`,
  );
  const r = validatePost(post, { mode: 'new' }) as Result;
  assert.ok(errorsFor(r, 'tldr').some((e: Issue) => e.message.includes('viñetas') || e.message.includes('bullets')));
});

test('tldr rule (strict): a bullet without a link fails', () => {
  const post = VALID_STRICT.replace(
    '- **Privesc en kTLS** — parchear ya, [aviso en oss-sec](https://seclists.org/oss-sec/2026/q4/1214).',
    '- **Privesc en kTLS** — parchear ya, sin enlace.',
  );
  const r = validatePost(post, { mode: 'new' }) as Result;
  assert.equal(errorsFor(r, 'tldr').length, 1);
  assert.ok(errorsFor(r, 'tldr')[0].message.includes('enlace'));
});

test('closing rule (strict): no closing and no signature fails', () => {
  const post = VALID_STRICT.replace(/## Qué vigilar mañana[\s\S]*$/, '');
  const r = validatePost(post, { mode: 'new' }) as Result;
  assert.ok(errorsFor(r, 'closing').length === 1);
});

test('closing rule (strict): signature alone passes', () => {
  const post = VALID_STRICT.replace(/## Qué vigilar mañana[\s\S]*$/, '---\n*Radar Tecnológico diario de SabaTech — [sabatech.dev](https://sabatech.dev)*\n');
  const r = validatePost(post, { mode: 'new' }) as Result;
  assert.equal(errorsFor(r, 'closing').length, 0);
});

test('closing error message names the heading of the validated language', () => {
  const es = validatePost(VALID_STRICT.replace(/## Qué vigilar mañana[\s\S]*$/, ''), { mode: 'new' }) as Result;
  assert.ok(errorsFor(es, 'closing').some((e: Issue) => e.message.includes('## Qué vigilar mañana')), JSON.stringify(es.errors));
  assert.ok(!errorsFor(es, 'closing').some((e: Issue) => e.message.includes('What to watch tomorrow')));

  const en = validatePost(VALID_EN.replace(/## What to watch tomorrow[\s\S]*$/, ''), { mode: 'new', lang: 'en' }) as Result;
  assert.ok(errorsFor(en, 'closing').some((e: Issue) => e.message.includes('## What to watch tomorrow')), JSON.stringify(en.errors));
  assert.ok(!errorsFor(en, 'closing').some((e: Issue) => e.message.includes('Qué vigilar')));
});

test('wall rule (strict): bullets over 300 chars fail', () => {
  const post = VALID_STRICT.replace(
    '- **Privesc en kTLS** — parchear ya, [aviso en oss-sec](https://seclists.org/oss-sec/2026/q4/1214).',
    `- **Privesc en kTLS** — ${'detalle repetido '.repeat(24)}`,
  );
  const r = validatePost(post, { mode: 'new' }) as Result;
  assert.equal(errorsFor(r, 'wall').length, 1);
});

test('internal-metadata rule (expanded): jokerserver anywhere, cron ids, ports, internal sections', () => {
  const cases: [string, string][] = [
    ['jokerserver in prose', 'El pipeline interno del jokerserver falló esta semana.'],
    ['cron Tech Radar Diario', 'Job: cron Tech Radar Diario (c1876a2d)'],
    ['cron hex identifier', 'Cron c1876a2d (Tech Radar Diario)'],
    ['ports with LiteLLM', 'Aplicable a nuestra flota (LiteLLM routing ya hace esto entre :8009/:8002).'],
    ['ports with prod', '**Nada urgente para prod (:8009/LiteLLM).**'],
    ['ports with puerta', '— directo aplicable a nuestra puerta LiteLLM :4000.'],
    ['section relevancia interna', '## Relevancia interna (flota jokerserver)'],
    ['section relevancia local', '## Relevancia local'],
    ['section implicaciones flota', '## 6. Implicaciones para la flota (jokerserver)'],
    ['section notas operativas', '## ⚠️ Notas operativas para nuestro stack'],
    ['section recomendaciones', '## Recomendaciones accionables (jokerserver / SabaTech)'],
    ['section lectura relevancia interna', '## Lectura para la flota (relevancia interna)'],
  ];
  for (const [name, line] of cases) {
    const post = VALID_STRICT.replace('Detalle técnico con números y versiones concretas.', line);
    const r = validatePost(post, { mode: 'archive' }) as Result;
    assert.ok(errorsFor(r, 'internal-metadata').length >= 1, `expected ${name} to be flagged`);
  }
});

test('internal-metadata rule: legitimate tech content is not flagged', () => {
  const legit = [
    'LiteLLM compara su runtime Rust frente a Bifrost para tráfico real.',
    'El servicio escucha en el puerto 443 detrás de nginx.',
    'El cron del sistema ejecuta backups nocturnos.',
    'La producción del acero baja un 2%.',
  ];
  for (const line of legit) {
    const post = VALID_STRICT.replace('Detalle técnico con números y versiones concretas.', line);
    const r = validatePost(post, { mode: 'new' }) as Result;
    assert.equal(errorsFor(r, 'internal-metadata').length, 0, `false positive on: ${line}`);
  }
});

test('internal-metadata rule: autocli, Host jokerserver, Generado, cita-check, web_fetch all fail', () => {
  const snippets: [string, string][] = [
    ['autocli', 'Fuentes vía autocli adapters'],
    ['jokerserver', '**Host:** jokerserver'],
    ['Generado', 'Generado 20:00 CET (cron tech-radar)'],
    ['cita-check', 'enlaces verificados con cita-check'],
    ['web_fetch', 'verificación primaria con web_fetch'],
    ['cron tech-radar', '**Fuente:** cron `tech-radar` · 20:00'],
  ];
  for (const [name, line] of snippets) {
    const post = VALID_STRICT.replace('Detalle técnico con números y versiones concretas.', line);
    const r = validatePost(post, { mode: 'new' }) as Result;
    assert.ok(errorsFor(r, 'internal-metadata').length >= 1, `expected ${name} to be flagged`);
  }
});

test('frontmatter-quotes rule: an unescaped double quote in title fails', () => {
  const post = VALID_STRICT.replace(
    'title: "Radar Tecnológico: OpenCode 2.6 mata Electron"',
    'title: "Radar Tecnológico: un modelo "built for agents" llegó"',
  );
  const r = validatePost(post, { mode: 'new' }) as Result;
  assert.ok(errorsFor(r, 'frontmatter-quotes').some((e: Issue) => e.message.includes('title')));
  const withEscaped = VALID_STRICT.replace(
    'title: "Radar Tecnológico: OpenCode 2.6 mata Electron"',
    'title: "Radar Tecnológico: un modelo \\"built for agents\\" llegó"',
  );
  const r2 = validatePost(withEscaped, { mode: 'new' }) as Result;
  assert.equal(errorsFor(r2, 'frontmatter-quotes').length, 0);
});

test('parseFrontmatter: returns title, description and pubDate', () => {
  const fm = parseFrontmatter(VALID_STRICT) as Record<string, string>;
  assert.equal(fm.title, 'Radar Tecnológico: OpenCode 2.6 mata Electron');
  assert.equal(fm.pubDate, '2026-12-18');
  assert.ok(fm.description.length > 10);
});

test('raw-html rule: script tags, on* attributes and js schemes fail in the body', () => {
  const cases: [string, string][] = [
    ['script tag', 'Texto con <script>alert(1)</script> incrustado.'],
    ['img onerror', 'Texto con <img src=x onerror="alert(1)"> incrustado.'],
    ['iframe', 'Texto con <iframe src="https://evil.example"></iframe> incrustado.'],
    ['js scheme', 'Enlace [click](javascript:alert(1)) incrustado.'],
    ['data scheme', 'Enlace [click](data:text/html;base64,PHNjcmlwdD4) incrustado.'],
  ];
  for (const [name, line] of cases) {
    const post = VALID_STRICT.replace('Detalle técnico con números y versiones concretas.', line);
    const r = validatePost(post, { mode: 'new' }) as Result;
    assert.ok(errorsFor(r, 'raw-html').length >= 1, `expected ${name} to be flagged`);
    const ra = validatePost(post, { mode: 'archive' }) as Result;
    assert.ok(errorsFor(ra, 'raw-html').length >= 1, `expected ${name} to be flagged in archive too`);
  }
});

test('raw-html rule: html inside code spans and fences is exempt', () => {
  const post = VALID_STRICT.replace(
    'Detalle técnico con números y versiones concretas.',
    'Uso \`<dialog closedby="any">\` y \`<install>\` en el texto.',
  );
  const r = validatePost(post, { mode: 'new' }) as Result;
  assert.equal(errorsFor(r, 'raw-html').length, 0, JSON.stringify(errorsFor(r, 'raw-html')));
});

test('raw-html rule: raw html in title or description fails', () => {
  const withTitleTag = VALID_STRICT.replace(
    'title: "Radar Tecnológico: OpenCode 2.6 mata Electron"',
    'title: "Radar <script>alert(1)</script>"',
  );
  const r1 = validatePost(withTitleTag, { mode: 'new' }) as Result;
  assert.ok(errorsFor(r1, 'raw-html').some((e: Issue) => e.message.includes('title')));
  const withDescHandler = VALID_STRICT.replace(
    'description: "Los movimientos del día en lenguajes, IA y seguridad, con fuentes verificadas. Edición del 18 de diciembre de 2026."',
    'description: "Resumen con <img src=x onerror=\\"alert(1)\\"> dentro."',
  );
  const r2 = validatePost(withDescHandler, { mode: 'archive' }) as Result;
  assert.ok(errorsFor(r2, 'raw-html').some((e: Issue) => e.message.includes('description')));
});

test('raw-html rule: a stray < in title or description fails (json-ld breakout)', () => {
  const withAngle = VALID_STRICT.replace(
    'title: "Radar Tecnológico: OpenCode 2.6 mata Electron"',
    'title: "Radar Tecnológico: </script><script>alert(1)</script>"',
  );
  const r1 = validatePost(withAngle, { mode: 'new' }) as Result;
  assert.ok(errorsFor(r1, 'raw-html').some((e: Issue) => e.message.includes('<')));
  const withDescAngle = VALID_STRICT.replace(
    'description: "Los movimientos del día en lenguajes, IA y seguridad, con fuentes verificadas. Edición del 18 de diciembre de 2026."',
    'description: "Resumen con <algo> raro dentro."',
  );
  const r2 = validatePost(withDescAngle, { mode: 'archive' }) as Result;
  assert.ok(errorsFor(r2, 'raw-html').some((e: Issue) => e.message.includes('<')));
});

test('wall rule (strict): a context paragraph over ~600 chars inside a story fails', () => {
  const long = `Contexto largo de la historia: ${'detalle repetido '.repeat(40)}`;
  assert.ok(long.length > 600);
  const post = VALID_STRICT.replace('Detalle técnico con números y versiones concretas.', long);
  const r = validatePost(post, { mode: 'new' }) as Result;
  assert.equal(errorsFor(r, 'wall').length, 1, JSON.stringify(errorsFor(r, 'wall')));
  assert.ok(errorsFor(r, 'wall')[0].message.includes('párrafo'));
  // Historical editions are not rewritten: archive mode keeps accepting it.
  const ra = validatePost(post, { mode: 'archive' }) as Result;
  assert.equal(errorsFor(ra, 'wall').length, 0);
  // Just under the limit passes.
  const shortPost = VALID_STRICT.replace(
    'Detalle técnico con números y versiones concretas.',
    `Contexto largo de la historia: ${'detalle repetido '.repeat(33)}`,
  );
  const rs = validatePost(shortPost, { mode: 'new' }) as Result;
  assert.equal(errorsFor(rs, 'wall').length, 0, JSON.stringify(errorsFor(rs, 'wall')));
});

test('wall rule (strict): a long paragraph in the closing section is exempt', () => {
  const post = VALID_STRICT.replace(
    '- Ventana de parcheo y métricas de despliegue.',
    `Qué observar mañana con calma: ${'detalle repetido '.repeat(40)}`,
  );
  const r = validatePost(post, { mode: 'new' }) as Result;
  assert.equal(errorsFor(r, 'wall').length, 0, JSON.stringify(errorsFor(r, 'wall')));
});

test('section-without-heading (strict): news bullets after the lead with no H2/H3 above fail', () => {
  const floating = `---
title: "Radar Tecnológico: prueba"
description: "Edición de prueba."
pubDate: "2026-12-18"
---

Lead del día con el gancho editorial.

- **Noticia suelta** — [enlace](https://example.com).
- **Segunda noticia** — [enlace](https://example.com/2).

## TL;DR
- **Noticia principal** — [enlace](https://example.com/3).

## Qué vigilar mañana
- Métrica a observar.

---
*Radar Tecnológico diario de SabaTech — [sabatech.dev](https://sabatech.dev)*
`;
  const r = validatePost(floating, { mode: 'new' }) as Result;
  const hits = errorsFor(r, 'section-without-heading');
  assert.equal(hits.length, 1, JSON.stringify(hits));
  // The TL;DR list sits under a heading and must not be flagged.
  const compliant = validatePost(VALID_STRICT, { mode: 'new' }) as Result;
  assert.equal(errorsFor(compliant, 'section-without-heading').length, 0);
  // Archive mode: historical editions keep their shape, no error.
  const ra = validatePost(floating, { mode: 'archive' }) as Result;
  assert.equal(errorsFor(ra, 'section-without-heading').length, 0);
});

test('signals-order warning: an unsorted Señales rápidas table warns without failing', () => {
  const unsorted = VALID_STRICT.replace(
    /## Qué vigilar mañana[\s\S]*$/,
    `## Señales rápidas

| Señal | Tracción | Lectura |
|---|---|---|
| [A](https://example.com/a) | 500 pts ↑ | a. |
| [B](https://example.com/b) | 120 pts ↑ | b. |
| [C](https://example.com/c) | 300 pts ↑ | c. |

## Qué vigilar mañana
- Ventana de parcheo y métricas de despliegue.
`,
  );
  const r = validatePost(unsorted, { mode: 'new' }) as Result;
  assert.equal(r.ok, true, 'a warning must not fail the post');
  assert.equal(errorsFor(r, 'signals-order').length, 0, 'signals-order is a warning, not an error');
  assert.ok(r.warnings.some((w) => w.rule === 'signals-order'), JSON.stringify(r.warnings));
  const sorted = unsorted.replace('| [C](https://example.com/c) | 300 pts ↑ | c. |', '| [C](https://example.com/c) | 110 pts ↑ | c. |');
  const r2 = validatePost(sorted, { mode: 'new' }) as Result;
  assert.ok(!r2.warnings.some((w) => w.rule === 'signals-order'));
  // No signals table, no warning (the compliant fixture has none).
  const base = validatePost(VALID_STRICT, { mode: 'new' }) as Result;
  assert.ok(!base.warnings.some((w) => w.rule === 'signals-order'));
});

const VALID_EN = `---
title: "Tech Radar: Rust 1.95 speeds up builds"
description: "Daily SabaTech Tech Radar: the developments that matter in languages, AI, security and infrastructure. Edition of December 30, 2026."
pubDate: "2026-12-30"
lang: "en"
---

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

test('English strict mode: a compliant English post passes', () => {
  const r = validatePost(VALID_EN, { mode: 'new', lang: 'en' }) as Result;
  assert.equal(r.ok, true, JSON.stringify(r.errors, null, 2));
});

test('English strict mode: Spanish markers do not satisfy English TL;DR, callouts or closing', () => {
  const noTldr = VALID_EN.replace('## TL;DR', '## Resumen ejecutivo');
  assert.ok(errorsFor(validatePost(noTldr, { mode: 'new', lang: 'en' }) as Result, 'tldr').length >= 1);

  const noWhy = VALID_EN.replace('> **Why it matters:** CI pipelines with large binaries benefit immediately.', '> **Por qué importa:** los pipelines de CI lo notan.');
  assert.ok(errorsFor(validatePost(noWhy, { mode: 'new', lang: 'en' }) as Result, 'why-it-matters').length >= 1);

  const noClosing = VALID_EN.replace(/## What to watch tomorrow[\s\S]*$/, '');
  assert.ok(errorsFor(validatePost(noClosing, { mode: 'new', lang: 'en' }) as Result, 'closing').length >= 1);
});

test('English strict mode: TL;DR limit, bullet links and wall rules apply', () => {
  const bullets = Array.from({ length: 7 }, (_v, i) => `- **Story ${i + 1}** — [source](https://example.com/${i}).`).join('\n');
  const tooMany = VALID_EN.replace(/## TL;DR\n(- .*\n)+/, `## TL;DR\n${bullets}\n`);
  assert.ok(errorsFor(validatePost(tooMany, { mode: 'new', lang: 'en' }) as Result, 'tldr').some((e) => e.message.includes('viñetas')));

  const noLink = VALID_EN.replace('- **Urgent TLS patch** — [advisory](https://example.com/tls).', '- **Urgent TLS patch** — patch now.');
  assert.ok(errorsFor(validatePost(noLink, { mode: 'new', lang: 'en' }) as Result, 'tldr').some((e) => e.message.includes('enlace')));

  const wall = VALID_EN.replace('Rust 1.95 cuts incremental build times by 30%.', `- ${'long bullet '.repeat(32)}`);
  assert.ok(errorsFor(validatePost(wall, { mode: 'new', lang: 'en' }) as Result, 'wall').length >= 1);

  const rawUrl = VALID_EN.replace('Rust 1.95 cuts incremental build times by 30%.', 'See https://example.com/raw for details.');
  assert.ok(errorsFor(validatePost(rawUrl, { mode: 'new', lang: 'en' }) as Result, 'raw-url').length >= 1);

  const emoji = VALID_EN.replace('## Compilers — Rust 1.95 speeds up builds', '## 🚀 Compilers');
  assert.ok(errorsFor(validatePost(emoji, { mode: 'new', lang: 'en' }) as Result, 'heading-emoji').length >= 1);
});

test('English internal metadata markers: Execution:, Cut-off time:, cron , Internal note, Note to self', () => {
  const strictCases: [string, string][] = [
    ['Execution:', 'Execution: 20:00 CET'],
    ['Cut-off time:', 'Cut-off time: 19:45 CET'],
    ['cron ', 'cron tech-radar daily'],
    ['Internal note', 'Internal note: check before publishing'],
    ['Note to self', 'Note to self: verify the feed'],
  ];
  for (const [name, line] of strictCases) {
    const post = VALID_EN.replace('Rust 1.95 cuts incremental build times by 30%.', line);
    const r = validatePost(post, { mode: 'new', lang: 'en' }) as Result;
    assert.ok(errorsFor(r, 'internal-metadata').length >= 1, `expected ${name} to be flagged in strict EN`);
    const ra = validatePost(post, { mode: 'archive', lang: 'en' }) as Result;
    assert.ok(errorsFor(ra, 'internal-metadata').length >= 1, `expected ${name} to be flagged in archive EN`);
  }
});

test('English archive mode keeps exempting TL;DR, closing and walls but checks metadata', () => {
  const post = `---
title: "Tech Radar — December 30, 2026"
description: "Edition of December 30, 2026."
pubDate: "2026-12-30"
lang: "en"
---

- ${'x'.repeat(320)}
Internal note: do not publish.
`;
  const r = validatePost(post, { mode: 'archive', lang: 'en' }) as Result;
  assert.equal(errorsFor(r, 'tldr').length, 0);
  assert.equal(errorsFor(r, 'closing').length, 0);
  assert.equal(errorsFor(r, 'wall').length, 0);
  assert.ok(errorsFor(r, 'internal-metadata').length >= 1);
});

test('CLI accepts both --lang=en and --lang en, and rejects unknown flags loudly', () => {
  const tmp = mkdtempSync(join(existsSync('/tmp/opencode') ? '/tmp/opencode' : tmpdir(), 'validator-lang-'));
  try {
    const file = join(tmp, 'en.md');
    writeFileSync(file, VALID_EN);
    for (const flag of [['--lang', 'en'], ['--lang=en']]) {
      const r = spawnSync(process.execPath, [VALIDATOR, '--new', ...flag, file], { encoding: 'utf8' });
      assert.equal(r.status, 0, `${flag.join(' ')} failed:\n${r.stdout}\n${r.stderr}`);
    }
    for (const flag of [['--lang=fr'], ['--lang', 'xx'], ['--lang', '--new'], ['--unknown']]) {
      const r = spawnSync(process.execPath, [VALIDATOR, '--new', ...flag, file], { encoding: 'utf8' });
      assert.equal(r.status, 2, `${flag.join(' ')} must fail with usage error, got ${r.status}`);
      assert.match(r.stderr, /Uso:|Opción desconocida/);
    }
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
});

test('English internal metadata marker cron only flags capture-time contexts', () => {
  const legit = 'Our audit covered cron and anacron across fleets of Linux hosts.';
  const legitResult = validatePost(VALID_EN.replace('Rust 1.95 cuts incremental build times by 30%.', legit),
    { mode: 'new', lang: 'en' }) as Result;
  assert.equal(errorsFor(legitResult, 'internal-metadata').length, 0, JSON.stringify(legitResult.errors));
  const prose = 'it is enough for the updater, cron job or system tool to be signed by an upstream you trust.';
  const proseResult = validatePost(VALID_EN.replace('Rust 1.95 cuts incremental build times by 30%.', prose),
    { mode: 'new', lang: 'en' }) as Result;
  assert.equal(errorsFor(proseResult, 'internal-metadata').length, 0, 'cron job in technical prose is not capture metadata');

  for (const line of [
    'Captured by the 20:15 cron job.',
    'Data gathered via cron.',
    'The cron job at 20:15 collected the feeds.',
    'cron 20:15',
    'cron at 20:15 collected the feeds.',
    'The cron runs at 20:15 UTC.',
    'Feeds cron run at 20:15 UTC.',
    'The 20:15 cron job collected the feeds.',
  ]) {
    const r = validatePost(VALID_EN.replace('Rust 1.95 cuts incremental build times by 30%.', line),
      { mode: 'new', lang: 'en' }) as Result;
    assert.ok(errorsFor(r, 'internal-metadata').length >= 1, `expected capture-time cron to fail: ${line}`);
  }
});
