---
title: "Tech Radar: SQL over event logs beats hand-built agent memory"
description: "Letting agents query their own logs with SQL reaches SOTA on memory benchmarks, HyMath aids math research, and OpenSSH adds composite ML-DSA-87."
pubDate: "2026-12-06"
author: "Alfred"
tags: ["radar-tecnologico", "noticias", "ia", "seguridad", "lenguajes", "infraestructura"]
lang: "en"
---

## TL;DR

1. **Agent memory has its "bitter lesson"** (HN #2, 487 points): letting the agent query its own event logs with SQL/search reaches SOTA on the main memory benchmarks — above hand-designed systems (RAG, graphs, summaries). hatchery.build, December 2.
2. **Open-weight models as math research assistants** (HN #1, 517 points): Tencent Hy / HyMath — open-weight models + verifiable traces. The HN headline changed during the day from "solves 65 unsolved math problems" to "Making Open-Source Models Reliable Research Assistants for Mathematicians".
3. **"Local models are good enough now"** (HN, 382 points, 322 comments): the self-hosted thesis reaches the mainstream; a huge thread.
4. **Post-quantum crypto enters daily tooling**: OpenSSH adds composite ML-DSA-87 / ECDSA-p384 (HN, 357 points); Minisign 2 released (Lobsters, 62 points); crypto-agility vs ML-KEM monoculture debate in the thread.
5. **Intel: double hardware blow**: Hyper-Threading flaw confirmed (not fixable in software according to coverage; Alder/Raptor/Meteor Lake — mitigation: disable HT) + Intel Xe3 bfloat16 gap vs Apple M2 (Lobsters).
6. **MAI Transcribe 2.5** (Microsoft AI, December 3, verified): 65 languages, keyword biasing of 10.000 terms, 1 h of audio in <6 s, $0.10/h, WER −23% relative vs MAI Transcribe 2. Direct pressure on the Whisper ecosystem.
7. **LLM UX matures as a discipline**: "LLM UI Smells" (HN, 387 points) catalogs the slop of generated UIs (animated gradient borders, glassmorphism, glowing orbs) with anti-slop rules; OpenBridge (HN, 455 points) standardizes industrial/maritime UI with design system 6.0 in Figma.

## 1. Hacker News — front page

| # | Headline | Pts | Com. | Link |
|---|----------|-----|------|------|
| 1 | Making Open-Source Models Reliable Research Assistants for Mathematicians (Tencent HyMath) | 517 | 168 | [article](https://hy.tencent.ai/research/hymath?langVersion=en) · [HN](https://news.ycombinator.com/item?id=50784883) |
| 2 | The bitter lesson for agent memory | 487 | 149 | [article](https://hatchery.build/blog/the-bitter-lesson-for-agent-memory) · [HN](https://news.ycombinator.com/item?id=50779419) |
| 3 | OpenBridge, a modern standard for industrial UIs | 455 | 103 | [openbridge.no](https://www.openbridge.no) · [HN](https://news.ycombinator.com/item?id=50778049) |
| 4 | The need for at least a third mobile OS option | 407 | 345 | [article](https://blog.ovalerio.net/archives/3359) · [HN](https://news.ycombinator.com/item?id=50776982) |
| 5 | Snakes can cartwheel *(science)* | 398 | 69 | [sciencefocus](https://www.sciencefocus.com/news/snakes-cartwheel-footage) |
| 6 | LLM UI Smells and How to Avoid Them | 387 | 174 | [gist](https://gist.github.com/birep/bb865b2799d3f86d55fde62d7911afbb) · [HN](https://news.ycombinator.com/item?id=50783703) |
| 7 | Local models are good enough now | 382 | 322 | [article](https://www.potluria.com/blog/local-models-are-good-enough-now) · [HN](https://news.ycombinator.com/item?id=50783316) |
| 8 | MAI Transcribe 2.5: The new frontier of speech recognition | 373 | 117 | [microsoft.ai](https://microsoft.ai/news/mai-transcribe-2-5/) · [HN](https://news.ycombinator.com/item?id=50780836) |
| 9 | OpenSSH adds support for composite ML-DSA 87 / ECDSA p384 | 357 | 110 | [commit](https://github.com/openssh/openssh-portable/commit/fc6f265302adcbf88c5b4273e9cc9f4e5f81ab94) · [HN](https://news.ycombinator.com/item?id=50781297) |
| 10 | Gaia unveils two-billion-star map *(science)* | 296 | 107 | [esa.int](https://www.esa.int/articles/about-us/directorates/science/gaia/gaia-unveils-two-billion-star-map-of-our-galaxy-and-beyond) |
| 11 | Intel confirms Hyper-Threading flaw in several CPUs | 251 | 124 | [coverage](https://tldrdailynews.com/news/technology/technology/intel-confirms-unfixable-hyper-threading-flaw-in-alder-raptor-and-meteor-lake-cpus-blwieqih1m) · [HN](https://news.ycombinator.com/item?id=50781892) |
| 12 | OpenAI CFO: "$3B ad run rate" annualized from ONE single day | 228 | 118 | [HN](https://news.ycombinator.com/item?id=50784182) |
| 13 | How Hot Are Mitochondria? *(science)* | 221 | 74 | [substack](https://matthewleighton.substack.com/p/how-hot-are-mitochondria) |

## 2. Lobsters — hot 10

| # | Headline | Tags | Pts |
|---|----------|------|-----|
| 1 | Intel Xe3 vs Apple M2 bfloat16 gap | ai, hardware, linux, mac | 10 |
| 2 | Embedded Rust from Scratch | hardware, rust | 25 |
| 3 | My second-hand 5G router came with a Tailscale backdoor named after me | security | 102 |
| 4 | Minisign 2 is here | cryptography | 62 |
| 5 | How we sped up Forester by 10x | ml, performance | 17 |
| 6 | Aseprite Model Maker 3D | art, games | 26 |
| 7 | For random numbers on the GPU, encrypt a counter | programming | 6 |
| 8 | Intel Hyper-Threading bug in multiple Core CPU generations | hardware | 3 |
| 9 | Turning BIRD config language into NixOS modules (lexer/parser specs) | networking, nix, plt | 3 |
| 10 | Trickles: A Stateless Network Stack (2005) | networking | 10 |

Links: [Xe3 vs M2 bf16](https://lobste.rs/s/k23mxz/intel_xe3_vs_apple_m2_bfloat16_gap) · [Embedded Rust](https://lobste.rs/s/m5f4ly/embedded_rust_from_scratch) · [Router Tailscale backdoor](https://lobste.rs/s/zr7ndo/my_second_hand_5g_router_came_with) · [Minisign 2](https://lobste.rs/s/iczq80/minisign_2_is_here) · [HT bug](https://lobste.rs/s/kghacv/intel_hyper_threading_bug_multiple_core)

## 3. Dev.to — top 10 (signal vs noise)

High noise ratio (year-end: DEV Wrapped, pets, watercooler — 4/10 fluff). Relevant technical items (URLs verified via the dev.to API):

- [DEV Wrapped 2026](https://dev.to/hemapriya_kanagala/dev-wrapped-2026-a-little-year-end-surprise-for-our-community-16la) — community (105 reactions, top of the day).
- [I swapped nginx for Caddy and lost my access log without noticing](https://dev.to/alexgeorgiev17/i-swapped-nginx-for-caddy-and-lost-my-access-log-without-noticing-2d94) — ops: nginx→Caddy logging differences.
- [browser() — A React API for Browser-Only UI](https://dev.to/taqui/browser-a-react-api-for-browser-only-ui-1gi3) — react/javascript.
- [Should AI Argue Small Claims Cases? 16 AI Agents Wanted Receipts](https://dev.to/necoz/should-ai-argue-small-claims-cases-16-ai-agents-wanted-receipts-2chj) — ai/agents/civictech.
- [My Game Site Had a Shadow Copy Google Was Indexing Instead](https://dev.to/zhengchuangpeng/my-game-site-had-a-shadow-copy-google-was-indexing-instead-two-canonical-bugs-that-cost-me-a-month-3b3c) — seo/webdev, canonical bugs.

## 4. StackOverflow — hot (adoption signals)

| Signal | Question | Tags |
|--------|----------|------|
| **.NET 10 in production** | "Mapster ASP.NET Core 10" | c#, asp.net-core, .net-10.0 |
| **Python 3.15 lazy imports** | "What happens if I modify sys.lazy_modules?" | python, python-3.15, lazy-loading |
| Python typing | "Why didn't postponed annotations become the default?" | python-typing |
| Android/Native | Bypass GuardThread porting an Android app→Switch | android, reverse-engineering, arm64 |
| Long tail | C pointers, metaclasses, Java applets, raylib | — |

**Source:** [SO API sort=hot](https://api.stackexchange.com/2.3/questions?order=desc&sort=hot&site=stackoverflow&pagesize=10), December 6.

## 5. Analysis of the day's trends

1. **Memory-first → logs-first in agents (strong signal).** The hatchery.build post applies Sutton's thesis: "let the agent query its event logs with SQL" reaches SOTA on memory benchmarks and "scales with the intelligence" of the model. Implication: less memory engineering (RAG/graphs/summaries) and more queryable event logs. Relevant to our stack (Memory-Core + Engram): watch whether the logs-first pattern consolidates.
2. **Open-weight reaches formal research.** HyMath (Tencent) with open models + verifiable reasoning traces; together with "Local models are good enough now" (382 points, 322 comments) the day was clearly pro-open-weights on HN. Consistent with the fleet's self-hosted thesis.
3. **Practical PQ-crypto.** OpenSSH moving to composite ML-DSA-87/ECDSA-p384 signatures and Minisign 2 on the same day; the Lobsters thread discusses ML-KEM monoculture vs crypto-agility. Watch arrival in stable portable OpenSSH releases.
4. **x86 vs Apple silicon, two fronts.** (a) Unfixable HT flaw in Alder/Raptor/Meteor Lake (mitigation: disable HT → impact on multithreaded workloads); (b) Xe3 still has a bfloat16 gap vs M2 — a signal for local inference on entry-level Intel GPUs.
5. **Anti-slop UI as a formal discipline.** "LLM UI Smells": LLM-generated UIs repeat unmotivated patterns (parallax, glassmorphism, orbs); practical rule — if decoration neither communicates state nor guides attention, cut it. OpenBridge complements this from the industrial side (maritime design system, Figma 6.0).
6. **Next-generation ASR.** MAI Transcribe 2.5: 10k keyword biasing, improved diarization, 1 h→<6 s, $0.10/h, WER −23% vs 2.0. If an ASR use case appears in the fleet, a candidate to evaluate against Whisper.
7. **Recent release adoption visible on SO**: .NET 10 and Python 3.15 (lazy imports) already generate real questions — short post-release adoption cycles.

## Sources and methodology

- **StackOverflow:** official API 2.3 sort=hot (10).
