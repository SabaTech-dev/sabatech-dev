#!/usr/bin/env node
// transform-archive.mjs — Applies the fixed editorial rules of
// docs/blog/radar-post-template.md (§6) to historical radar editions.
//
// Fixed rules (no content rewriting, no deletion of news):
//   1. The headlines block becomes "## TL;DR".
//   2. "Impacto:"/"Señal:"/"Lectura:" labels become "> **Por qué importa:**" callouts.
//   3. Headings and the frontmatter title lose emojis and "[VERIFICADA…]".
//   4. Raw URLs become markdown links with the media name.
//   5. Internal metadata lines ("Generado…", "Host: jokerserver", autocli,
//      crons, cita-check, web_fetch/web_search methodology) are removed;
//      lines that carry URLs are scrubbed instead of deleted.
//   6. Stray pseudo-frontmatter blocks and body H1s are removed.
//
// Usage:
//   node scripts/blog/transform-archive.mjs <post.md>            # print result
//   node scripts/blog/transform-archive.mjs <post.md> --write    # write in place
//   node scripts/blog/transform-archive.mjs --title [--pubdate YYYY-MM-DD] <body.md>
//     # print only the §5 title ("Radar Tecnológico: <headline>") for a body;
//     # the daily publisher calls this so both share one title rule.
//
// The transformation is idempotent and pure functions are exported for tests.

import { readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const EMOJI_RE = /[\p{Extended_Pictographic}\u{FE0F}\u{200D}\u{1F3FB}-\u{1F3FF}]/gu;
const MAX_TITLE_LEN = 72;

const MONTHS_ES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio',
  'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

// Curated media names for the most common source hosts (rule 4).
// Fallback: the host itself without "www.".
const MEDIA_NAMES = {
  'news.ycombinator.com': 'Hacker News',
  'hn.algolia.com': 'HN Search',
  'lobste.rs': 'Lobsters',
  'dev.to': 'dev.to',
  'stackoverflow.com': 'Stack Overflow',
  'stackexchange.com': 'Stack Exchange',
  'github.com': 'GitHub',
  'gist.github.com': 'GitHub',
  'gitlab.com': 'GitLab',
  'huggingface.co': 'Hugging Face',
  'anthropic.com': 'Anthropic',
  'openai.com': 'OpenAI',
  'alignment.openai.com': 'OpenAI Alignment',
  'deepmind.google': 'Google DeepMind',
  'deepmind.com': 'Google DeepMind',
  'mistral.ai': 'Mistral AI',
  'go.dev': 'Go',
  'golang.org': 'Go',
  'ziglang.org': 'Zig',
  'rust-lang.org': 'Rust',
  'servo.org': 'Servo',
  'webkit.org': 'WebKit',
  'developer.mozilla.org': 'MDN',
  'web.dev': 'web.dev',
  'learn.microsoft.com': 'Microsoft Learn',
  'devblogs.microsoft.com': 'Microsoft DevBlogs',
  'microsoft.com': 'Microsoft',
  'apple.com': 'Apple',
  'google.com': 'Google',
  'blog.google': 'Google',
  'cloud.google.com': 'Google Cloud',
  'aws.amazon.com': 'AWS',
  'blender.org': 'Blender',
  'openssh.org': 'OpenSSH',
  'alpinelinux.org': 'Alpine Linux',
  'kernel.org': 'kernel.org',
  'lwn.net': 'LWN.net',
  'seclists.org': 'oss-sec',
  'openwall.com': 'Openwall',
  'theregister.com': 'The Register',
  'arstechnica.com': 'Ars Technica',
  'theverge.com': 'The Verge',
  'wired.com': 'WIRED',
  'techcrunch.com': 'TechCrunch',
  'phoronix.com': 'Phoronix',
  'zdnet.com': 'ZDNet',
  'pcmag.com': 'PCMag',
  'theguardian.com': 'The Guardian',
  'nytimes.com': 'The New York Times',
  'reuters.com': 'Reuters',
  'apnews.com': 'AP News',
  'bbc.com': 'BBC',
  'elpais.com': 'El País',
  'elconfidencial.com': 'El Confidencial',
  'xataka.com': 'Xataka',
  'strandsagents.com': 'Strands Agents',
  'chipsandcheese.com': 'Chips and Cheese',
  'opencode.ai': 'OpenCode',
  '1password.com': '1Password',
  'terra.security': 'Terra Security',
  'ownyourphone.org': 'Own Your Phone',
  'edwingao.com': 'Edwin Gao',
  'payments.ca': 'Payments Canada',
  'decodigo.com': 'decodigo.com',
  'blog.val.town': 'Val Town',
  'val.town': 'Val Town',
  'example.com': 'Example',
};

// Internal metadata that must never reach the blog
// (docs/blog/radar-post-template.md §2 rule 8; expanded per security audit M3).
const METADATA_LINE_PATTERNS = [
  /^\s*(?:>\s*)?[*_]{0,2}\s*Generado\b/i,
  /\bautocli\b/i,
  /\bjokerserver\b/i,
  /\bHost:\s*[*_]*\s*jokerserver/i,
  /\bcita-check\b/i,
  /\bweb_fetch\b/i,
  /\bweb_search\b/i,
  /\bcron [ \t]*[`'"]?tech[ -]radar/i,
  /\bcron\b[^.]{0,60}\b[0-9a-f]{6,}\b/i,
  /^\s*(?:date|type|cron|sources?|generated)\s*:/,
  /^\s*#{1,6}\s+.*\([^)]*\d{1,2}:\d{2}[^)]*\)/, // headings with capture timestamps
  {
    re: /^\s*[-*+]\s+\**(?:relevancia (?:local|interna|directa)|lectura para (?:nuestra )?flota)\b[^:]*:/i,
  },
  {
    re: /(?:litellm|producci[óo]n|\bprod\b|flota|puerta)[^.)]*(?::8009|:8002|:4000)|(?::8009|:8002|:4000)[^.)]*(?:litellm|producci[óo]n|\bprod\b|flota|puerta)/i,
  },
];

// Sentences carrying internal ports, the internal hostname or the owner's
// name/tools are infrastructure notes, not news: they get scrubbed out of
// lines that also carry news content.
const INTERNAL_SENTENCE_RE = /jokerserver|(?::8009|:8002|:4000)|\bjoker\b|owner-lane/i;
const INTERNAL_CONTEXT_RE = /(?:litellm|producci[óo]n|\bprod\b|flota|puerta|nuestra|stack)/i;

// Internal-analysis sections removed whole (audit M3): they are notes about the
// owner's infrastructure, not third-party news.
const INTERNAL_SECTION_RE = /(?:relevancia interna|relevancia local|implicaciones para (?:la )?flota|notas operativas|recomendaciones accionables)/i;

// Trends sections whose implications are internal (round 3, 12-16 edition):
// the editorial trends table is content; only the internal column and notes go.
function isTrendsInternalSection(heading) {
  return /tendencias/i.test(heading) && /(?:flota|implicaciones)/i.test(heading);
}

// Internal process sections the publisher already cuts from raw reports
// (see scripts/publish-daily-radar.sh) — removed here for the historical archive.
const SECTION_CUT_RE = /^(?:##\s+cita-check|📄 Reporte completo)[\s\S]*$/m;

export function isInternalMetadataLine(line) {
  return METADATA_LINE_PATTERNS.some((p) => (p instanceof RegExp ? p : p.re).test(line));
}

/** True for a heading line that opens an internal infrastructure section. */
export function isInternalSectionHeading(line) {
  return isHeading(line) && INTERNAL_SECTION_RE.test(cleanHeading(line));
}

function hasUrl(line) {
  return /https?:\/\//.test(line);
}

function stripEmojis(text) {
  return text.replace(EMOJI_RE, '');
}

/** Cleans a heading line (with leading #) and returns the text without the marker. */
export function cleanHeading(line) {
  const m = /^#{1,6}\s+(.*)$/.exec(line);
  let text = m ? m[1] : line;
  text = text.replace(/\[VERIFICAD[AO][^\]]*\]/gi, '');
  text = text.replace(/\((?:[^)]*(?:autocli|web_fetch|web_search|snapshot|captura)[^)]*)\)/gi, '');
  text = text.replace(/\([^)]*\d{1,2}:\d{2}[^)]*\)/g, '');
  text = text.replace(/\b(?:con |vía |via )?(?:web_fetch|web_search|autocli)\b/gi, '');
  text = text.replace(EMOJI_RE, '');
  text = text.replace(/\(\s*\)/g, '');
  text = text.replace(/\s{2,}/g, ' ').trim();
  text = text.replace(/[\s—–-]+$/, '');
  return text;
}

const HEADLINES_RE = /^(?:\d+[.)]\s*)?(?:resumen ejecutivo|titulares del día|top stories del día|top del día|tendencias del día|tendencias fuertes|tl;dr)\b/i;

/**
 * "Impacto:" / "Señal:" / "Lectura:" / "Por qué importa" labels (with bounded
 * qualifiers like "para nuestra infra", "de radar", "SO") become callouts.
 * Two shapes: label at line start (list/quote/numbered prefix allowed) and
 * label mid-line after a sentence boundary (no numbered prefix: years like
 * "2011. Señal:…" must not lose their number).
 */
const LABEL_KEYWORD = '(Impacto|Señal|Lectura|Por qué importa)\\b';
const LABEL_QUALIFIERS = '((?:\\s+(?:[a-záéíóúñ]{1,12}|[A-Z]{1,3})){0,4})?';
const LABEL_CLOSE = '\\s*:\\s*(\\*\\*|__|\\*)?';
const LABEL_RE_ANCHORED = new RegExp(
  '^\\s*(?:[-*+]\\s+|\\d+\\.\\s+|>\\s*)?(\\*\\*|__|\\*)?' + LABEL_KEYWORD + LABEL_QUALIFIERS + LABEL_CLOSE,
  'u',
);
const LABEL_RE_INLINE = new RegExp(
  '(?<=[\\s.!?·»)"\\]\'"*\u201d])(?:[-*+]\\s+|>\\s*)?(\\*\\*|__|\\*)?' + LABEL_KEYWORD + LABEL_QUALIFIERS + LABEL_CLOSE,
  'u',
);

const QUOTE = '> **Por qué importa:** ';

/** Converts label occurrences in one line; returns one or two lines. */
export function convertLabelsInLine(line) {
  if (line.startsWith('|') || line.startsWith('#')) return [line];
  const m = LABEL_RE_ANCHORED.exec(line) ?? LABEL_RE_INLINE.exec(line);
  if (!m) return [line];
  const before = line.slice(0, m.index);
  const rest = line.slice(m.index + m[0].length).trim();
  if (!rest) return [line];
  const callout = QUOTE + rest;
  if (before.trim() === '') return [callout];
  return [before.replace(/\s+$/, ''), callout];
}

/** Rewrites bare URLs as markdown links with the media name. */
export function linkifyLine(line) {
  if (!/https?:\/\//.test(line)) return line;
  const parts = line.split(/(\[[^\]]*\]\([^)]*\)|`[^`]*`)/g);
  return parts
    .map((part, idx) => {
      if (idx % 2 === 1) return part; // existing link or code span
      return part.replace(/https?:\/\/[^\s<>"')\]]+/g, (raw) => {
        const url = trimUrl(raw);
        if (!url) return raw;
        return `[${mediaName(url)}](${url})`;
      });
    })
    .join('');
}

function trimUrl(raw) {
  let url = raw.replace(/[.,;:!?·…'"»””]+$/, '');
  while (url.endsWith(')')) {
    const opens = (url.match(/\(/g) ?? []).length;
    const closes = (url.match(/\)/g) ?? []).length;
    if (closes > opens) url = url.slice(0, -1);
    else break;
  }
  return url;
}

export function mediaName(url) {
  const m = /^https?:\/\/([^/?#]+)/i.exec(url);
  if (!m) return url;
  const host = m[1].toLowerCase().replace(/:\d+$/, '');
  return MEDIA_NAMES[host] ?? MEDIA_NAMES[host.replace(/^www\./, '')] ?? host.replace(/^www\./, '');
}

/** Rewrites links whose destination is itself a markdown link —
 * `[text [pdf]]([GitHub](https://…))` — so the real URL becomes the href
 * (audit QA-2: renderers produced broken `href="%5B…"` links). */
function repairNestedLinks(line) {
  return line.replace(/\]\(\s*(?:\[[^\]]*\]\((https?:\/\/[^)\s]*)\))\s*\)/g, ']($1)');
}

/** Bold "Fuente:" / "Fuentes:" labels at line start (rule 4 companion). */
function boldFuenteLabel(line) {
  return line.replace(/^(\s*)([-*+]\s+)?(Fuentes?)\s*:\s*/, (_all, sp, bullet, word) => `${sp}${bullet ?? ''}**${word}:** `);
}

/** Scrubs internal-metadata fragments from a line that carries URLs (rule 5). */
function scrubLine(line) {
  line = line.replace(/\s*\((?:vía|via)\s+autocli[^)]*\)/gi, '');
  line = line.replace(/\s*\([^)]*\bautocli\b[^)]*\)/gi, '');
  line = line.replace(/\*{0,2}\s*Generado\b[^·—]*[·—]\s*/i, '');
  line = line.replace(/[·—|]\s*\**Host:\**\s*jokerserver\s*/gi, '');
  return line;
}

/** Scrubs internal infrastructure sentences (ports, jokerserver) from a line,
 * keeping news content and original separators. Returns the line untouched
 * when nothing is dropped. */
function scrubInternalSentences(line) {
  // table rows: drop the internal CELLS and keep the editorial ones
  if (line.startsWith('|')) {
    const parts = line.split('|');
    const head = parts[0];
    const tail = parts[parts.length - 1];
    const inner = parts.slice(1, -1);
    const kept = inner.filter((c) => !INTERNAL_SENTENCE_RE.test(c));
    if (kept.length === inner.length) return line;
    if (kept.length === 0) return '';
    return [head, ...kept, tail].join('|');
  }
  const pieces = line.split(/((?:[.!?…]["»”)]*)\s+|\s+—\s+)/);
  let out = '';
  let dropped = false;
  let pendingSep = '';
  for (let i = 0; i < pieces.length; i += 2) {
    const content = pieces[i];
    const sep = pieces[i + 1] ?? '';
    if (INTERNAL_SENTENCE_RE.test(content)) {
      dropped = true;
      pendingSep = '';
      continue;
    }
    out += pendingSep + content;
    pendingSep = sep;
  }
  if (!dropped) return line;
  return out.replace(/\s{2,}/g, ' ').trim();
}

function isFenceMarker(line) {
  return /^\s*```/.test(line);
}

function isListItem(line) {
  return /^\s*(?:[-*+]|\d+[.)])\s+/.test(line);
}

function isHeading(line) {
  return /^#{1,6}\s/.test(line);
}

/** Extracts the headline of the day from the TL;DR block (§5).
 * Raw daily reports name the block "Resumen ejecutivo", "Titulares del día",
 * etc. before the transformer renames it to TL;DR: those headings are matched
 * with the same HEADLINES_RE the rename uses, so the title rule is identical
 * for raw reports and transformed posts. */
export function extractHeadline(body) {
  const lines = body.split('\n');
  const headingIdx = lines.findIndex((l) => /^##\s+TL;DR\b/.test(l) || (isHeading(l) && HEADLINES_RE.test(cleanHeading(l))));
  if (headingIdx === -1) return null;
  const candidates = [];
  for (let i = headingIdx + 1; i < lines.length; i++) {
    const line = lines[i];
    if (/^#{2}\s/.test(line)) break; // next H2 ends the block
    if (line.trim() === '') continue;
    const cleaned = stripEmojis(line).replace(/\[VERIFICAD[AO][^\]]*\]/gi, '');
    if (/^#{3,}\s/.test(cleaned)) {
      candidates.push(cleaned.replace(/^#{3,}\s+/, ''));
    } else if (isListItem(cleaned)) {
      candidates.push(cleaned.replace(/^\s*(?:[-*+]|\d+[.)])\s+/, ''));
    }
    for (const bold of cleaned.matchAll(/\*\*([^*]+)\*\*/g)) {
      candidates.push(bold[1]);
    }
  }
  for (const candidate of candidates) {
    const text = cleanHeadlineText(candidate);
    if (isSaneHeadline(text)) return text;
  }
  return null;
}

// A usable headline needs at least a few letters ("(1)" or "2026" are not titles).
function isSaneHeadline(text) {
  return ((text.match(/[a-záéíóúñü]/gi) ?? []).length >= 3);
}

function cleanHeadlineText(text) {
  return stripEmojis(text)
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1') // links → text
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/^\s*\d+[.)]\s*/, '')
    .replace(/^\s*\(\d+\)\s*/, '') // enumeration markers like "(1)"
    .split(/\s+—\s+|\s+–\s+/)[0]
    .replace(/\s*\*\*$/, '')
    .replace(/[.:!¡¿?*\s]+$/, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

export function formatDateEs(dateStr) {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(dateStr ?? ''));
  if (!m) return null;
  const day = parseInt(m[3], 10);
  const month = parseInt(m[2], 10);
  const year = m[1];
  if (month < 1 || month > 12) return null;
  return `${day} de ${MONTHS_ES[month - 1]} de ${year}`;
}

/** §5 — "Radar Tecnológico: <titular del día>" or "Radar Tecnológico — <fecha>". */
export function buildTitle(body, pubDate) {
  const headline = extractHeadline(body);
  if (headline) {
    const t = `Radar Tecnológico: ${headline}`;
    if (t.length <= MAX_TITLE_LEN) return t;
  }
  const date = formatDateEs(pubDate);
  if (date) return `Radar Tecnológico — ${date}`;
  return null;
}

const PSEUDO_FM_RE = /^---\r?\n(?:\s*[A-Za-z][\w-]*\s*:.*\r?\n)+\s*---[ \t]*\r?\n/;

/** Applies the fixed rules to a full post file. Idempotent. */
export function transformPost(text) {
  const fmMatch = /^---\r?\n[\s\S]*?\r?\n---/.exec(text);
  const fm = fmMatch ? text.slice(fmMatch.index, fmMatch.index + fmMatch[0].length) : '';
  let body = fmMatch ? text.slice(fmMatch.index + fmMatch[0].length).replace(/^\r?\n/, '') : text;

  body = transformBody(body);

  const pubDate = /(?:^|\n)pubDate:\s*"?([^"\n]+)"?/.exec(fm)?.[1]?.trim();
  const newTitle = buildTitle(body, pubDate);
  if (newTitle && fm) {
    const safe = newTitle.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
    const replaced = fm.replace(/(?:^|\n)title:\s*"(?:[^"\\]|\\.)*"/, `\ntitle: "${safe}"`);
    return replaced + '\n\n' + body.replace(/\n{3,}/g, '\n\n').replace(/\s+$/, '') + '\n';
  }
  return (fm ? fm + '\n\n' : '') + body.replace(/\n{3,}/g, '\n\n').replace(/\s+$/, '') + '\n';
}

/** Applies the fixed rules to a body (frontmatter already stripped). */
export function transformBody(body) {
  const pm = PSEUDO_FM_RE.exec(body);
  if (pm && /(?:^|\n)\s*(?:date|type|cron|sources|generated)\s*:/m.test(pm[0])) {
    body = body.slice(pm[0].length);
  }

  // internal process sections are cut to the end of the file
  body = body.replace(SECTION_CUT_RE, '');

  const lines = body.split('\n');
  const out = [];
  let fence = false;
  let h2Seen = false;
  let previousBlank = false;
  let skipHeadingLevel = null;
  let trendsSection = false;
  let implicationsIdx = null;

  for (const raw of lines) {
    let line = raw;
    if (isFenceMarker(line)) {
      fence = !fence;
      out.push(line);
      previousBlank = false;
      continue;
    }
    if (fence) {
      out.push(line);
      continue;
    }

    // leading blank lines (left by removals) never survive the output
    if (out.length === 0 && line.trim() === '') continue;

    // inside a removed internal section: skip until a heading of the same or
    // higher level ends the section (audit M3)
    if (skipHeadingLevel !== null) {
      const h = /^(#{1,6})\s/.exec(line);
      if (h && h[1].length <= skipHeadingLevel) {
        skipHeadingLevel = null; // re-join the pipeline on this heading
      } else {
        continue;
      }
    }

    // a horizontal rule as first body element (or doubled) confuses the page
    // render: Astro swallows everything up to the next `---` after frontmatter
    if (/^---\s*$/.test(line)) {
      const lastNonBlank = [...out].reverse().find((l) => l.trim() !== '');
      if (out.length === 0 || lastNonBlank === '---') continue;
    }

    // 6. body H1 removal (the page template renders the H1)
    if (/^#\s/.test(line)) continue;

    // headings: clean, rename the headlines block to TL;DR, drop internal sections
    if (isHeading(line)) {
      const level = /^#{1,6}/.exec(line)[0];
      const cleaned = cleanHeading(line);
      trendsSection = false;
      implicationsIdx = null;
      if (level === '##' && !h2Seen) {
        h2Seen = true;
        if (HEADLINES_RE.test(cleaned) && !/^TL;DR/i.test(cleaned.trim())) {
          out.push('## TL;DR');
          previousBlank = false;
          continue;
        }
      }
      // editorial trends table survives; only the internal column and notes go
      if (isTrendsInternalSection(cleaned)) {
        trendsSection = true;
        implicationsIdx = null;
        out.push(`${level} Tendencias del día`);
        previousBlank = false;
        continue;
      }
      if (INTERNAL_SECTION_RE.test(cleaned)) {
        skipHeadingLevel = level.length;
        continue;
      }
      const text = cleaned || line.replace(/^#{1,6}\s+/, '');
      out.push(`${level} ${text}`.trimEnd());
      previousBlank = false;
      continue;
    }

    // 5b. internal infrastructure content (ports, jokerserver, owner clauses):
    // scrubbed sentence/cell-wise so news figures and urls survive
    const ownerMention = /(?:jokerserver|\bjoker\b|owner-lane)/i.test(line);
    const portMention = INTERNAL_SENTENCE_RE.test(line) && INTERNAL_CONTEXT_RE.test(line);
    if (ownerMention || portMention) {
      line = scrubInternalSentences(line);
      if (!line.trim()) continue;
    }

    // QA-2: nested destination links break rendering; keep the real URL
    line = repairNestedLinks(line);

    // trends section with internal implications: keep the editorial table
    // (Tendencia | Evidencia hoy), drop the Implicación column and internal notes
    if (trendsSection) {
      if (line.startsWith('|')) {
        const cells = line.split('|').slice(1, -1).map((c) => c.trim());
        const headerHit = cells.findIndex((c) => /implicac/i.test(c));
        if (headerHit !== -1) implicationsIdx = headerHit;
        if (cells.every((c) => /^:?-+:?$/.test(c))) {
          out.push(`|${cells.map(() => '---').join('|')}|`);
        } else if (implicationsIdx !== null && implicationsIdx > -1 && cells.length > implicationsIdx) {
          out.push(`| ${cells.filter((_c, i) => i !== implicationsIdx).join(' | ')} |`);
        } else {
          out.push(`| ${cells.join(' | ')} |`);
        }
        continue;
      }
      if (/^\s*\*\*Relevancia directa\b/i.test(line)) continue;
    }

    // 5. internal metadata: drop the line, or scrub it when it carries URLs
    if (isInternalMetadataLine(line)) {
      if (hasUrl(line)) {
        line = scrubLine(line);
        if (!line.trim()) continue;
      } else {
        continue;
      }
    }

    // 2. labels → callouts (raw urls inside the callout are linkified too)
    const pieces = convertLabelsInLine(line);
    for (const piece of pieces) {
      let final = linkifyLine(piece);
      // linkify re-wraps the bare URL of a repaired nested link, so repair
      // after linkify too (idempotent in both directions)
      final = repairNestedLinks(final);
      if (!final.startsWith(QUOTE)) {
        final = boldFuenteLabel(final);
      }
      const blank = final.trim() === '';
      if (blank && previousBlank) continue;
      out.push(final);
      previousBlank = blank;
    }
  }

  return out.join('\n');
}

function main() {
  const args = process.argv.slice(2);
  if (args.includes('--title')) {
    const pubDateFlag = args.includes('--pubdate') ? args[args.indexOf('--pubdate') + 1] : undefined;
    const flags = new Set(['--title', '--pubdate']);
    if (pubDateFlag !== undefined) flags.add(pubDateFlag);
    const files = args.filter((a) => !flags.has(a));
    if (files.length !== 1) {
      console.error('Uso: transform-archive.mjs --title [--pubdate YYYY-MM-DD] <body.md>');
      process.exit(2);
    }
    const text = readFileSync(files[0], 'utf8');
    const pubDate = pubDateFlag ?? /(?:^|\n)pubDate:\s*"?([^"\n]+)"?/.exec(text)?.[1]?.trim();
    const title = buildTitle(text, pubDate);
    if (!title) {
      console.error('ERROR: no title derivable (no headline block and no usable pubDate)');
      process.exit(1);
    }
    console.log(title);
    return;
  }
  const write = args.includes('--write');
  const files = args.filter((a) => !a.startsWith('--'));
  if (files.length === 0) {
    console.error('Uso: transform-archive.mjs <post.md> [--write]');
    process.exit(2);
  }
  for (const file of files) {
    const before = readFileSync(file, 'utf8');
    const after = transformPost(before);
    if (write) {
      writeFileSync(file, after, 'utf8');
      console.log(`TRANSFORMED: ${file}`);
    } else {
      process.stdout.write(after);
    }
  }
}

const invokedAsScript = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (invokedAsScript) {
  main();
}
