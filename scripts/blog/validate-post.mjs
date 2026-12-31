#!/usr/bin/env node
// validate-post.mjs — Validates radar blog posts against docs/blog/radar-post-template.md.
//
// Usage:
//   node scripts/blog/validate-post.mjs --new [--lang en|--lang=en] <post.md>      # strict, for new posts
//   node scripts/blog/validate-post.mjs --archive [--lang en|--lang=en] <post.md>  # historical editions
//
// Exit codes: 0 valid · 1 validation errors · 2 usage/read error.
// Pure functions are exported so tests can import them without the CLI.

import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const EMOJI_RE = /[\p{Extended_Pictographic}\u{FE0F}\u{200D}\u{1F3FB}-\u{1F3FF}]/gu;
const VERIFIED_RE = /\[VERIFICAD[AO][^\]]*\]/i;
const WALL_MAX_CHARS = 300;
const WALL_PARAGRAPH_MAX_CHARS = 600;
const TLDR_MAX_ITEMS = 6;

// Internal metadata that must never appear in a published post
// (source: docs/blog/radar-post-template.md, rule "sin metadatos internos";
// expanded per security audit M3).
const INTERNAL_METADATA_PATTERNS = [
  { re: /autocli/i, label: 'autocli' },
  { re: /jokerserver/i, label: 'Host interno (jokerserver)' },
  { re: /\bjoker\b|owner-lane/i, label: 'mención interna al dueño (Joker/owner-lane)' },
  { re: /^#{1,6}\s+cita-check/i, label: 'sección cita-check' },
  { re: /verificados con cita-check/i, label: 'cita-check' },
  { re: /ver footer [`'"]?cita-check/i, label: 'cita-check' },
  { re: /\bweb_fetch\b/i, label: 'web_fetch' },
  { re: /\bweb_search\b/i, label: 'web_search' },
  { re: /^\s*(?:>\s*)?[*_]{0,2}\s*Generado\b/i, label: 'línea "Generado…"' },
  { re: /\bcron [ \t]*[`'"]?tech[ -]radar/i, label: 'nombre del cron interno' },
  { re: /\bcron\b[^.]{0,60}\b[0-9a-f]{6,}\b/i, label: 'identificador hexadecimal de cron' },
  {
    re: /(?:litellm|producci[óo]n|\bprod\b|flota|puerta)[^.)]*(?::8009|:8002|:4000)|(?::8009|:8002|:4000)[^.)]*(?:litellm|producci[óo]n|\bprod\b|flota|puerta)/i,
    label: 'puertos internos (:8009/:8002/:4000)',
  },
  {
    re: /^#{1,6}\s+.*(?:relevancia interna|relevancia local|implicaciones para (?:la )?flota|notas operativas|recomendaciones accionables)/i,
    label: 'sección interna (flota/operaciones)',
  },
  {
    re: /^\s*[-*+]\s+\**(?:relevancia (?:local|interna|directa)|lectura para (?:nuestra )?flota)\b[^:]*:/i,
    label: 'rótulo de viñeta interno',
  },
];

// Capture-time metadata from the 2026-12 audit: strict mode only so historical
// editions remain valid under --archive.
const STRICT_INTERNAL_METADATA_PATTERNS = [
  { re: /Ejecuci[óo]n\s*:/i, label: 'línea "Ejecución:"' },
  { re: /Hora de corte\s*:/i, label: 'línea "Hora de corte:"' },
  { re: /agente Alfred\s*\(main\)/i, label: 'mención al agente Alfred (main)' },
  { re: /requieren Chrome/i, label: 'nota de adapters que requieren Chrome' },
  { re: /Fuentes\s*\(\s*\d{1,2}:\d{2}/i, label: 'hora de captura en "Fuentes (HH:MM"' },
  { re: /Nota interna/i, label: 'Nota interna' },
];

// English editorial markers (docs/blog/radar-post-template.md, English edition).
const EN_INTERNAL_METADATA_PATTERNS = [
  { re: /Execution\s*:/i, label: 'line "Execution:"' },
  { re: /Cut-off time\s*:/i, label: 'line "Cut-off time:"' },
  {
    re: /\bcron\s+\d{1,2}:\d{2}\b|\b\d{1,2}:\d{2}\s+cron\b|\b(?:via|by|through)\s+cron\b|\bcron\s+job\s+(?:at|every|on|that)\b|\bcron\s+(?:schedule|daily|trigger|at\s+\d{1,2}:\d{2}|runs?)\b/i,
    label: 'cron (internal capture)',
  },
  { re: /Internal note\b/i, label: 'Internal note' },
  { re: /Note to self\b/i, label: 'Note to self' },
];
const EN_TLDR_RE = /^##\s+TL;DR\b/;
const EN_CLOSING_RE = /^##\s+What to watch tomorrow\b/i;
const EN_WHY_RE = /^\s*>\s*\*\*Why it matters:\*\*\s+\S/i;
const EN_NON_STORY_RE = /^##\s+(?:What to watch tomorrow|Qué vigilar|Quick signals|Señales rápidas)\b/i;

function lineLength(text) {
  return text.length;
}

/** Parses the leading YAML-ish frontmatter of a markdown file (flat keys only). */
export function parseFrontmatter(text) {
  const block = parseFrontmatterBlock(text);
  return block.data;
}

function parseFrontmatterBlock(text) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---/.exec(text);
  if (!match) return { data: {}, startLine: 0, endLine: 0, raw: '' };
  const raw = match[1];
  const lines = raw.split(/\r?\n/);
  const data = {};
  for (const line of lines) {
    const m = /^([A-Za-z][\w-]*)\s*:\s*(.*)$/.exec(line);
    if (m) data[m[1]] = m[2].trim().replace(/^"(.*)"$/, '$1');
  }
  const startLine = 1;
  const endLine = text.slice(0, match.index).split(/\r?\n/).length + lines.length + 1;
  return { data, startLine, endLine, raw };
}

function bodyAndOffset(text) {
  const fm = parseFrontmatterBlock(text);
  if (fm.endLine === 0) return { body: text, offset: 0 };
  const rest = text.slice(text.indexOf('---', 3) + 3);
  return { body: rest.replace(/^\r?\n/, ''), offset: fm.endLine };
}

function globalLineOf(offset, bodyOffset) {
  // bodyOffset is 0-based index within body; frontmatter occupies offset lines.
  return bodyOffset + offset + 1;
}

/** Strips markdown link destinations and code spans, leaving plain prose (URLs in code are not "visible raw urls"). */
function visibleProse(line) {
  return line
    .replace(/`[^`]*`/g, ' ')
    .replace(/\]\([^)]*\)/g, ' ');
}

function hasEmoji(line) {
  EMOJI_RE.lastIndex = 0;
  return EMOJI_RE.test(line);
}

function isHeading(line) {
  return /^#{1,6}\s/.test(line);
}

function isListItem(line) {
  return /^\s*(?:[-*+]|\d+[.)])\s+/.test(line);
}

function isTableRow(line) {
  return /^\s*\|/.test(line);
}

function isQuoteLine(line) {
  return /^\s*>/.test(line);
}

// Raw HTML that must never reach the blog (security audit C1): real HTML tags
// (allowlist: `<int,float>` or `<custom-agent>` in tech prose are not HTML),
// on* handlers and non-http(s) link schemes. Inline code and fenced code are
// exempt (the corpus legitimately mentions HTML elements like `<install>`).
const RAW_TAG_RE = /<\/?(?:script|iframe|object|embed|applet|meta|base|link|style|form|input|button|select|textarea|svg|math|template|frame|frameset|a|img|video|audio|source|track|div|span|p|body|head|html|title|details|dialog|marquee|noscript)\b[^>]*>/i;
const ON_ATTR_RE = /\son[a-z]+\s*=/i;
const BAD_SCHEME_MD_RE = /\]\(\s*(?:javascript|data|vbscript|file|ftp)\s*:/i;
const FRONT_SCHEME_RE = /\b(?:javascript|data|vbscript|file|ftp)\s*:/i;

function hasRawHtml(line) {
  if (RAW_TAG_RE.test(line) || ON_ATTR_RE.test(line) || BAD_SCHEME_MD_RE.test(line)) return true;
  return false;
}

/** Splits body into TL;DR heading line + its list items (list ends at next heading or prose paragraph). */
function extractTldr(body, tldrRe = /^##\s+TL;DR\b/) {
  const lines = body.split(/\r?\n/);
  const headingIdx = lines.findIndex((l) => tldrRe.test(l));
  if (headingIdx === -1) return null;
  const items = [];
  let i = headingIdx + 1;
  let sawList = false;
  for (; i < lines.length; i++) {
    const line = lines[i];
    if (isHeading(line)) break;
    if (line.trim() === '') continue;
    if (isListItem(line)) {
      sawList = true;
      items.push({ line, number: i + 1 });
      continue;
    }
    break;
  }
  return { headingNumber: headingIdx + 1, sawList, items };
}

/**
 * Validates a radar post.
 * @param {string} text full file contents (frontmatter + body)
 * @param {{ mode: 'new' | 'archive', lang?: 'es' | 'en' }} opts mode `new` = strict, `archive` = historical editions
 * @returns {{ ok: boolean, errors: Array<{rule:string,line:number,message:string}>, warnings: Array }}
 */
export function validatePost(text, { mode, lang = 'es' }) {
  const strict = mode === 'new';
  const isEn = lang === 'en';
  const errors = [];
  const warnings = [];
  const add = (rule, line, message) => errors.push({ rule, line, message });

  const fmBlock = parseFrontmatterBlock(text);
  const fm = fmBlock.data;
  const fmLineOf = (key) => {
    const idx = fmBlock.raw.split(/\r?\n/).findIndex((l) => new RegExp(`^${key}\\s*:`).test(l));
    return idx === -1 ? 1 : idx + 2;
  };

  // R1 frontmatter
  for (const key of ['title', 'description', 'pubDate']) {
    if (!fm[key] || String(fm[key]).trim() === '') {
      add('frontmatter', 1, `frontmatter sin campo "${key}" (o vacío)`);
    }
  }

  // R2/R3 title rules
  const title = String(fm.title ?? '');
  if (title) {
    if (hasEmoji(title)) add('title-emoji', fmLineOf('title'), 'el "title" del frontmatter contiene emojis');
    if (VERIFIED_RE.test(title)) add('title-verified', fmLineOf('title'), 'el "title" contiene la etiqueta [VERIFICADA]');
  }

  const { body, offset } = bodyAndOffset(text);
  const lines = body.split(/\r?\n/);
  const metadataPatterns = [
    ...INTERNAL_METADATA_PATTERNS,
    ...(isEn ? EN_INTERNAL_METADATA_PATTERNS : []),
    ...(strict ? STRICT_INTERNAL_METADATA_PATTERNS : []),
  ];

  // R4/R5 headings + R10 metadata, line by line
  lines.forEach((line, i) => {
    const n = globalLineOf(i, offset);
    if (isHeading(line)) {
      if (hasEmoji(line)) add('heading-emoji', n, `encabezado con emojis: "${line.slice(0, 60).trim()}"`);
      if (VERIFIED_RE.test(line)) add('heading-verified', n, 'encabezado con la etiqueta [VERIFICADA]');
    }
    for (const { re, label } of metadataPatterns) {
      if (re.test(line)) add('internal-metadata', n, `metadato interno (${label}): "${line.slice(0, 60).trim()}"`);
    }
  });

  // R6 raw urls: outside fences, strip links and code, then look for bare http(s)
  let inFence = false;
  lines.forEach((line, i) => {
    if (/^\s*```/.test(line)) {
      inFence = !inFence;
      return;
    }
    if (inFence) return;
    const prose = visibleProse(line);
    const m = /https?:\/\/\S*/.exec(prose);
    if (m) add('raw-url', globalLineOf(i, offset), `URL cruda visible: "${m[0].slice(0, 60)}" (usa [texto](url))`);
  });

  // R6b raw html (security audit): tags, on* handlers, dangerous schemes.
  // Body: outside fences, outside inline code. Frontmatter: title/description.
  inFence = false;
  lines.forEach((line, i) => {
    if (/^\s*```/.test(line)) {
      inFence = !inFence;
      return;
    }
    if (inFence) return;
    const prose = line.replace(/`[^`]*`/g, ' ');
    if (hasRawHtml(prose)) {
      add('raw-html', globalLineOf(i, offset), 'HTML crudo, atributo on* o esquema de enlace no permitido en el cuerpo');
    }
  });
  for (const key of ['title', 'description']) {
    const value = String(fm[key] ?? '');
    if (!value) continue;
    if (RAW_TAG_RE.test(value) || ON_ATTR_RE.test(value) || FRONT_SCHEME_RE.test(value)) {
      add('raw-html', fmLineOf(key), `HTML crudo o esquema peligroso en "${key}" del frontmatter`);
    }
    // JSON-LD breakout: a bare `<` in frontmatter escapes the ld+json tag
    if (value.includes('<')) {
      add('raw-html', fmLineOf(key), `carácter "<" en "${key}" del frontmatter (riesgo de escape del JSON-LD)`);
    }
  }

  // Comillas sin escapar rompen el frontmatter YAML (audit L6): el escalar
  // entre comillas dobles debe ser válido (sin " sin escapar ni cola extra).
  for (const key of ['title', 'description']) {
    if (!fm[key]) continue;
    const line = fmBlock.raw.split(/\r?\n/).find((l) => new RegExp(`^${key}\\s*:`).test(l)) ?? '';
    const quoted = new RegExp(`^${key}\\s*:\\s*"(?:[^"\\\\]|\\\\.)*"\\s*$`).exec(line);
    if (line.includes('"') && !quoted) {
      add('frontmatter-quotes', fmLineOf(key), `"${key}" contiene comillas dobles sin escapar (usa \\" dentro del valor)`);
    }
  }

  // R7 TL;DR (strict only)
  if (strict) {
    const tldr = extractTldr(body, isEn ? EN_TLDR_RE : /^##\s+TL;DR\b/);
    if (!tldr) {
      add('tldr', 1, 'falta la sección "## TL;DR"');
    } else {
      if (!tldr.sawList) add('tldr', tldr.headingNumber + offset, '"## TL;DR" no tiene lista de noticias');
      if (tldr.items.length > TLDR_MAX_ITEMS) {
        add('tldr', tldr.headingNumber + offset, `"## TL;DR" tiene ${tldr.items.length} viñetas (máximo ${TLDR_MAX_ITEMS})`);
      }
      for (const item of tldr.items) {
        if (!/\]\(https?:\/\/[^)]+\)/.test(item.line)) {
          add('tldr', item.number + offset, 'viñeta del TL;DR sin enlace [texto](url)');
        }
      }
    }

    // R8 closing: "Qué vigilar" / "What to watch tomorrow" or italic signature line
    const hasClosing = lines.some((l) => (isEn ? EN_CLOSING_RE.test(l) : /^##\s+Qué vigilar/i.test(l)));
    const hasSignature = lines.some((l) => /^\*[^*]+\*\.?\s*$/.test(l) && /\]\(https?:\/\/|\bsabatech/i.test(l));
    if (!hasClosing && !hasSignature) {
      add('closing', lines.length, isEn
        ? 'missing the "## What to watch tomorrow" closing or the signature with an internal link'
        : 'falta el cierre "## Qué vigilar mañana" o la firma con enlace interno');
    }

    // English template: every story section carries a "> **Why it matters:**" callout.
    if (isEn) {
      let seenTldr = false;
      let inStory = false;
      let hasCallout = false;
      const closeStory = (line) => {
        if (inStory && !hasCallout) {
          add('why-it-matters', line, 'cada historia debe incluir "> **Why it matters:**"');
        }
        inStory = false;
        hasCallout = false;
      };
      lines.forEach((line, i) => {
        if (isHeading(line)) {
          closeStory(globalLineOf(i, offset));
          if (EN_TLDR_RE.test(line)) seenTldr = true;
          else if (seenTldr && /^##\s/.test(line) && !EN_NON_STORY_RE.test(line)) inStory = true;
          return;
        }
        if (inStory && EN_WHY_RE.test(line)) hasCallout = true;
      });
      closeStory(lines.length + offset);
    }

    // R9 walls: list items that are text walls (skip tables and quotes)
    lines.forEach((line, i) => {
      if (isListItem(line) && !isTableRow(line) && !isQuoteLine(line) && lineLength(line) > WALL_MAX_CHARS) {
        add('wall', globalLineOf(i, offset), `viñeta de ${lineLength(line)} caracteres (máximo ~${WALL_MAX_CHARS})`);
      }
    });

    // R9b walls: a context paragraph over ~600 chars inside a story. Prose
    // paragraphs are consecutive non-blank lines that are not headings, list
    // items, tables, quotes or fences. The lead (before TL;DR) and the closing
    // section are exempt: only stories carry "2-3 sentences of context".
    {
      let inFencePara = false;
      let seenTldr = false;
      let inClosing = false;
      let paraStart = -1;
      let paraLen = 0;
      const endParagraph = () => {
        paraStart = -1;
        paraLen = 0;
      };
      lines.forEach((line, i) => {
        if (/^\s*```/.test(line)) {
          inFencePara = !inFencePara;
          endParagraph();
          return;
        }
        if (inFencePara) return;
        if (isHeading(line)) {
          if (/^##\s/.test(line)) {
            seenTldr = seenTldr || (!isEn && /^##\s+TL;DR\b/.test(line)) || (isEn && EN_TLDR_RE.test(line));
            inClosing = /^##\s+Qué vigilar/i.test(line) || (isEn && EN_CLOSING_RE.test(line));
          }
          endParagraph();
          return;
        }
        if (line.trim() === '' || isListItem(line) || isTableRow(line) || isQuoteLine(line)) {
          endParagraph();
          return;
        }
        if (!seenTldr || inClosing) return;
        if (paraStart === -1) {
          paraStart = i;
          paraLen = 0;
        }
        paraLen += lineLength(line) + 1;
        if (paraLen > WALL_PARAGRAPH_MAX_CHARS) {
          add('wall', globalLineOf(paraStart, offset), `párrafo de ${paraLen} caracteres (máximo ~${WALL_PARAGRAPH_MAX_CHARS})`);
          endParagraph();
        }
      });
    }

    // R11 section-without-heading: a list of news bullets that appears after a
    // paragraph with no H2/H3 heading anywhere above it — content floating
    // before the first heading. The TL;DR list lives under its own heading.
    {
      let seenH2H3 = false;
      let proseSeen = false;
      let listRunFlagged = false;
      lines.forEach((line, i) => {
        if (isHeading(line)) {
          if (/^#{2,3}\s/.test(line)) seenH2H3 = true;
          listRunFlagged = false;
          return;
        }
        if (line.trim() === '') return;
        if (isListItem(line)) {
          if (!seenH2H3 && proseSeen && !listRunFlagged) {
            add('section-without-heading', globalLineOf(i, offset), 'lista de viñetas de noticias sin encabezado de sección (no hay ningún H2/H3 antes de esta lista)');
            listRunFlagged = true;
          }
          return;
        }
        proseSeen = true;
        listRunFlagged = false;
      });
    }

    // Warning (not an error): the "Señales rápidas" table should be sorted by
    // descending traction. One warning per table, at the first inversion.
    {
      let i = 0;
      while (i < lines.length) {
        if (isTableRow(lines[i]) && /tracción/i.test(lines[i])) {
          let prev = null;
          let warned = false;
          let j = i + 1;
          for (; j < lines.length && isTableRow(lines[j]); j++) {
            const cells = lines[j].split('|').slice(1, -1).map((c) => c.trim());
            if (cells.every((c) => /^:?-+:?$/.test(c))) continue;
            const traction = cells[1] ?? '';
            const numMatch = /\d[\d.,' ]*/.exec(traction);
            if (!numMatch) {
              prev = null;
              continue;
            }
            const value = parseInt(numMatch[0].replace(/[.,'\s]/g, ''), 10);
            if (!warned && prev !== null && value > prev) {
              warnings.push({
                rule: 'signals-order',
                line: globalLineOf(j, offset),
                message: `la tabla de señales no está ordenada por tracción descendente (${value} tras ${prev})`,
              });
              warned = true;
            }
            prev = value;
          }
          i = j;
          continue;
        }
        i++;
      }
    }
  }

  return { ok: errors.length === 0, errors, warnings };
}

function main() {
  const args = process.argv.slice(2);
  const mode = args.includes('--new') ? 'new' : args.includes('--archive') ? 'archive' : null;
  const langEq = args.find((a) => a.startsWith('--lang='));
  const langFlag = args.findIndex((a) => a === '--lang');
  let lang = 'es';
  if (langEq !== undefined) {
    lang = langEq.slice('--lang='.length);
  } else if (langFlag !== -1) {
    lang = args[langFlag + 1] ?? '';
  }
  if (!['es', 'en'].includes(lang)) {
    console.error('Uso: --lang es|en');
    process.exit(2);
  }
  const knownFlags = new Set(['--new', '--archive', '--lang', `--lang=${lang}`]);
  for (const arg of args) {
    if (arg.startsWith('--') && !knownFlags.has(arg)) {
      console.error(`Opción desconocida: ${arg}`);
      process.exit(2);
    }
  }
  const skip = new Set(['--new', '--archive', '--lang', langEq, langFlag !== -1 ? lang : '']);
  const files = args.filter((a) => !skip.has(a));
  if (!mode || files.length === 0) {
    console.error('Uso: validate-post.mjs --new|--archive [--lang en] <post.md> [mas posts...]');
    process.exit(2);
  }
  // Every file is validated: a run over the whole archive must fail if any
  // single edition fails, so the CI cannot pass on the first file alone.
  let failed = 0;
  for (const file of files) {
    let text;
    try {
      text = readFileSync(file, 'utf8');
    } catch (err) {
      console.error(`ERROR: no se puede leer ${file}: ${err.message}`);
      process.exit(2);
    }
    const result = validatePost(text, { mode, lang });
    for (const e of result.errors) {
      console.log(`${file}:${e.line}: [${e.rule}] ${e.message}`);
    }
    for (const w of result.warnings) {
      console.log(`${file}:${w.line}: AVISO [${w.rule}] ${w.message}`);
    }
    if (result.ok) {
      if (files.length === 1) console.log(`OK (${mode}): ${file}`);
    } else {
      failed += 1;
      console.log(`FALLO (${mode}): ${file} — ${result.errors.length} errores`);
    }
  }
  if (files.length > 1) console.log(`${mode}: ${files.length} artículos, ${failed} con errores`);
  process.exit(failed === 0 ? 0 : 1);
}

// Only run CLI when executed directly (import as module keeps it side-effect free).
const invokedAsScript = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (invokedAsScript) {
  await main().catch((err) => {
    console.error(err);
    process.exit(2);
  });
}
