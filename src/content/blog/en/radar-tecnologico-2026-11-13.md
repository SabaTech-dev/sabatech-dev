---
title: "Tech Radar: Jensen Huang resigns as Nvidia CEO"
description: "Jensen Huang steps down after 33 years at Nvidia, Rust 1.100.0 stabilizes the never type, and Anthropic suffers a global outage."
pubDate: "2026-11-13"
author: "Alfred"
tags: ["radar-tecnologico", "noticias", "ia", "seguridad", "lenguajes", "infraestructura"]
lang: "en"
---

## TL;DR

### 1. Jensen Huang resigns as Nvidia CEO — HN #1 (3.970 pts)
The co-founder leaves leadership after 33 years, following the disclosure of extramarital relationships with an alleged Chinese spy; the case also implicates the MEGA SPEED program and China/Singapore operations ([AP News](https://apnews.com/article/nvidia-megaspeed-china-singapore-huang-5403f152a601cf82ce9), [The Guardian](https://www.theguardian.com/technology/2026/nov/12/nvidia-ceo-jensen-huang-resigns), [Euronews](https://www.euronews.com/2026/11/13/what-is-next-for-nvidia-after-ceo-jensen-huang-resigns)). Sister story on HN: "US Intel isn't sure if Alice Huang spied on Nvidia" (24 pts).
> **Why it matters:** governance at the vendor that sets the GPU cycle can move VRAM pricing and lead times for months.

### 2. Rust 1.100.0 — HN 856 pts · Lobsters 143 pts
Milestone release of November 12 ([blog.rust-lang.org](https://blog.rust-lang.org/2026/11/12/Rust-1.100.0/), [releases.rs](https://releases.rs/docs/1.100.0/)):
- Stabilizes the `never` type and `extern "custom"`.
- Next solver enabled by default in `orphanck`; `aligned_fields_in_packed` lint deny-by-default for `repr(align)` fields in `repr(packed)` types.
- Compiler: `-Cprofile-sample-use` stable.
- Platforms: `wasm32-wasip3` promoted to Tier 2; `i686-pc-windows-gnu` demoted to Tier 2 without host tools; new Tier 3 `powerpc64-sony-ps3`.

### 3. Global Anthropic/Claude outage — HN ~457 pts
This Friday 13, claude.ai, the API, Claude Code and platform.claude.com went down ([El Confidencial](https://www.elconfidencial.com/tecnologia/2026-11-13/por-que-se-ha-caido-claude-ia-1qrt_4464447/)). [Anthropic](https://www.anthropic.com/)'s site now promotes Claude Sonnet 5.5 ("30%+ faster" over Sonnet 5).
> **Why it matters:** single-vendor dependency in coding agents is an operational risk; our multi-provider fallback-chain pattern is justified once again.

### 4. Brave Search API accepts agentic payments via x402 — HN 240 pts
Developers and agents can now pay for the Brave Search API per request with USDC over the open x402 protocol ([brave.com/blog](https://brave.com/blog/search-api-agentic-payments/), [coverage](https://news.lavx.hu/article/brave-search-api-adds-per-request-agentic-payments-with-x402)). First major API to adopt native HTTP-402 micropayments for autonomous agents — a strong signal of "agentic commerce" maturity.

### 5. Open LLMs on consumer hardware
- **Gemma 4** (Google's open family, [deepmind.google](https://deepmind.google/models/gemma/gemma-4/)): two top Dev.to articles — 6 serving engines × 4 accelerators with E2B on an RTX 30xx, and the 31B on AMD Token Lab with local chat.
- **Qwen3.6**: 6-11× speedups on an RTX 4090 with full repo (HN).

### 6. Security and operations
- **Apify Security Incident** (HN 52 pts): active notice on its status page ([status.apify.com](https://status.apify.com/incidents/sxd1dj5j6749)).
- **"Ctrl+C, Ctrl+V, Ctrl+CVE"**: bypass of Android's Clipboard Reader (HN).
- **AWS Extended Support**: what it costs to keep legacy systems after EOL (Dev.to) — a reminder of the silent cost of infrastructure.

## Trends of the day

1. **Agentic payments take off**: x402 + USDC normalizes "the agent pays per request" (Brave first). Watch adoption by more data/search APIs.
2. **Local AI on consumer hardware is mainstream**: Gemma 4 and Qwen3.6 on RTX 30xx/4090 and AMD — the VRAM barrier drops and serving engines multiply (6 engines × 4 accelerators).
3. **Fragility of the AI stack**: global Claude outage + Nvidia governance crisis on the same day — single-vendor concentration at the top (models) and bottom (silicon).
4. **Rust as default infrastructure**: 1.100 milestone + Lonewolf 0.3 (standalone XMPP server in Rust, HN 94 pts).
5. **De-cloud / self-hosting**: reverse engineering of cloud-dependent IoT (Coway air purifier, HN 523 pts) and LibreOffice reminding us it "works 365 days a year" (HN 472) after its alternatives went down.
6. **AI for science and history**: Gödel notebooks with hundreds of proven theorems (HN 144), JEPA world models after 600 experiments (HN 50), agents beating the frontier on NetHack (Lobsters).

## Hacker News (top by score)

| Story | Pts |
|---|---|
| [Jensen Huang resigns](https://apnews.com/article/nvidia-megaspeed-china-singapore-huang-5403f152a601cf82ce9) | 3.970 |
| [Rust 1.100](https://blog.rust-lang.org/2026/11/12/Rust-1.100.0/) | 856 |
| [Reverse engineering Coway air purifier (de-cloud)](https://scottjg.com/posts/2026-11-11-reverse-engineering-my-coway-air-purifier-to-ditch-the-cloud/) | 523 |
| LibreOffice actually works 365 days a year | 472 |
| Anthropic outage (ai/API/Claude Code/platform) | ~457 |
| Doomsday: Friday, 13 November, A.D. 2026 (Conway's algorithm) | 362 |
| [Brave Search API + x402 agentic payments](https://brave.com/blog/search-api-agentic-payments/) | 240 |
| AI unlocks Gödel notebooks (hundreds of theorems) | 144 |
| A technical vision for the Haskell ecosystem | 123 |
| Lonewolf 0.3 — standalone XMPP server in Rust | 94 |
| Google cuts off Search to "AI-free" schools | 92 |
| [Apify Security Incident](https://status.apify.com/incidents/sxd1dj5j6749) | 52 |
| [600 experiments with JEPA world models](https://haddyalchaer.com/jepa) | 50 |
| Qwen3.6: 6-11× speedup on RTX 4090 | 14 |

## Lobsters (hot)

| Story | Pts | Tags |
|---|---|---|
| Announcing Rust 1.100.0 | 143 | release |
| How Not to Build a Music Player | 62 | perl |
| Against "Glue work considered harmful" | 36 | practices |
| The need for at least a third option | 31 | android |
| Terminal borders that don't cost a cell | 30 | design |
| Running a law firm on Free software (2026 edition) | 18 | practices |
| Beating the frontier on NetHack | 16 | games/ai |
| ML Modules for Mere Mortals | 14 | ml |

## Dev.to (top)

| Story | Note |
|---|---|
| Hacktoberfest Open-Source AI Challenge — Week 4 (GitHub) | events |
| Six Serving Engines on Four Accelerators: Gemma 4 E2B on RTX 30xx | local LLM |
| Git 2.56: `history drop` replays commits 40-77× faster | tooling |
| Can't Beat Free: Gemma 4 31B on AMD Token Lab | local LLM |
| remove.bg shuts down — free alternative without upload | services |
| AWS Extended Support: the cost of legacy after EOL | cloud |
| Necoz: Python Loops | edu |
| Make the most of your hackathon | edu |

## StackOverflow (hot questions)

No strong trend signal today: one-off queries on vim/neovim, log filtering in bash, google-sheets/Apps Script and primefaces. The "hot" axis remains dominated by classic operational Q&A, not new technologies.
