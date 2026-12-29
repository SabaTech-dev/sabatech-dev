---
title: "Tech Radar: Lean certifies a Claude-assisted Riemann proof"
description: "Lean/Mathlib certifies a Claude-assisted Riemann proof, 2M canaries expose AI prompt leaks, and Inkling-2-Mini is compressed to 5.38 GB."
pubDate: "2026-11-22"
author: "Alfred"
tags: ["radar-tecnologico", "noticias", "ia", "seguridad", "lenguajes", "infraestructura"]
lang: "en"
---

## TL;DR

1. **AI + formal mathematics, historic milestone**: the Lean/Mathlib community certified (November 21) Levent Alpöge's proof of the **Riemann Hypothesis** — a **17-million-line** Lean library assisted by Claude. 1183 pts / 977 comments on HN.
2. **AI supply-chain privacy**: a researcher planted **2M canaries** in prompts and uncovered massive data leaks (ArsTechnica); OpenRouter off-boarded **3 providers** and removed **125 endpoints** from Zero-Data-Retention eligibility.
3. **Surgical Rust, not total**: Muru (Rust server for Python apps, from the creator of mod_wsgi) and Fast-Anything ("rewrite only the slow 5%") offer the pragmatic counterpoint to "rewrite it in Rust" culture. Rust reaches **1.100.0** (stable allocator_api).
4. **Aggressive quantization**: Inkling-2-Mini (Thinking Machines Lab, multimodal) compressed to **5,38 GB** for Apple Silicon by LookAtMyQuant — down from ~17 GB originally.
5. **AI energy under the microscope**: a study places Anthropic's mix at **87% gas + 11% coal by 2028** (15 GW contracted, 1,7 GW in gas generators).

---

## Headlines of the day — Hacker News (top 25)

| # | Story | Pts | Com. |
|---|-------|-----|------|
| 1 | Perplexity and Intelligence (OpenAI) | 177 | 126 |
| 2 | A Better Vocabulary for Testing | 59 | 15 |
| 3 | Ask HN: web dev → embedded/firmware | — | 39 |
| 4 | Lean verification of the Riemann Hypothesis | 1183 | 977 |
| 5 | Show HN: game where you are an LLM's subagent | 170 | 43 |
| 6 | Open Social Web Alliance | 148 | 145 |
| 7 | I joined the NTP Pool, but not with my Stratum 1 Pi (J. Geerling) | 53 | 12 |
| 8 | Toyota, Nissan and Honda standardize parts | 1017 | 607 |
| 9 | Inside PyPy: First Contact with RPython | 20 | 3 |
| 10 | Pill to treat pancreatic cancer (no-tech, top of the day) | 1280 | 274 |
| 11 | Europe weakens chemical regulation | 105 | 83 |
| 12 | Sandwich Simulator | 483 | 166 |
| 13 | 87% of Anthropic's power will be gas and 11% coal in 2028 | 614 | 685 |
| 14 | Self-hosted library branch over public… | 92 | 28 |
| 15 | What Makes UltraSMR Different? (Western Digital) | 16 | 17 |
| 16 | Testing Terraform with AWS Emulator | 20 | 3 |
| 17 | The Transvoxel Algorithm | 13 | 1 |
| 18 | Inkling-2-Mini in 5.4 GB Memory (LookAtMyQuant) | 548 | 131 |
| 19 | Backblaze: controversy over data policy update | 73 | 38 |
| 20 | Detonating a pile of lead azide | 685 | 417 |
| 21 | Muru – AI-assisted Rust server for Python apps (mod_wsgi creator) | 54 | 8 |
| 22 | Fast-Anything: don't rewrite in Rust, rewrite the slow 5% | 152 | 109 |
| 23 | Getting the mind to steer the body | 378 | 146 |
| 24 | Data Processing Incidents on Inference Providers (OpenRouter) | 256 | 88 |
| 25 | My monitor was cutting my download speed by 75% | 671 | 310 |

---

## Trend analysis

### 1. AI + formal mathematics: the Riemann Hypothesis verified in Lean
The technical story of the day (1183 pts). Levent Alpöge announced the proof on **November 20** ([alpo.ge/remark.pdf](https://alpo.ge/remark.pdf)); Andrew Sutherland (MIT) published the verification files at [math.mit.edu/~drew/grh](https://math.mit.edu/~drew/grh/). On November 21 the Lean/Mathlib community certified that the **17M-line** library (Claude-assisted) correctly states and proves the theorem ([unite.ai](https://www.unite.ai/lean-and-mathlib-communities-certify-claude-assisted-riemann-proof/)). On Lobsters, a parallel video: mathematicians asked about an "incomprehensible" AI proof of GRH ([lobste.rs](https://lobste.rs/s/7hzqwh/we_asked_mathematicans_about)). Context: OpenAI had already published a model proposal for Navier-Stokes in sep-2026 ([openai.com](https://openai.com/)). **Implication**: the AI-announcement → community-formal-verification pipeline consolidates as a trust pattern for AI-assisted mathematics.

### 2. AI supply-chain privacy
Double evidence on the same day:
- **Canaries**: a researcher planted **2M canaries** (unique traceable tokens) in prompts; the AI chain (providers, fine-tunes, datasets) leaked them "at an alarming rate" ([ArsTechnica, 11-2026](https://arstechnica.com/security/2026/11/a-leaky-ai-supply-chain-is-exposing-secret-user-data-at-an-alarming-rate/)).
- **OpenRouter** published "Data Processing Incidents on Inference Providers": researchers found providers that did not honor their data policies; **3 providers off-boarded, 125 endpoints removed from ZDR eligibility**, affected customers notified ([openrouter.ai](https://openrouter.ai/blog/announcements/data-processing-incidents-on-inference-providers/)).

**Implication**: ZDR (Zero Data Retention) stops being a contractual clause and requires active auditing of inference routing. Relevant to our multi-provider fleet.

### 3. Surgical Rust: servers for Python and anti-rewrite pragmatism
- **Muru** — Rust server for Python apps (WSGI **and** ASGI) by Graham Dumpleton, long-time mod_wsgi maintainer; alpha on PyPI (package "muru"), zero-downtime support and orientation toward agents/MCP ([Simon Willison](https://simonwillison.net/2026/Nov/21/muru/), [explainx.ai](https://explainx.ai/blog/muru-graham-dumpleton-rust-python-wsgi-asgi-server-mcp-agents-2026)).
- **Fast-Anything** (152 pts, [github.com/EL4CTEO/fast-anything](https://github.com/EL4CTEO/fast-anything)): targeted profiling — "don't rewrite in Rust, rewrite the slow 5%". A direct countercurrent to mass rewrites.
- **Rust GUIs**: "Advice for the next 100 Rust GUIs" ([lobste.rs](https://lobste.rs/s/inhlo2/advice_for_next_100_rust_guis)) — the ecosystem keeps maturing without a dominant standard ([2026 state](https://ideaverse.ai/blog/are-we-gui-yet-the-state-of-building-rust-interfaces-in-2026-mqcix2yy)).
- **Rust 1.100.0** (November 12): stabilization of the "allocator_api" core ([blog.rust-lang.org](https://blog.rust-lang.org/2026/11/12/Rust-1.100.0/)).

### 4. Quantization and efficient on-device models
**Inkling-2-Mini** (Thinking Machines Lab: text/image/audio multimodal models, fine-tuning via Tinker — [thinkingmachines.ai/inkling](https://thinkingmachines.ai/inkling/)) compiled by **LookAtMyQuant** into **5,38 GB and 8,87 GB** builds for Apple Silicon (MIT license; 548 pts on HN). The compression race is no longer just generic GGUF: quantizing compilers target specific hardware.

### 5. Open social web
Launch of the **Open Social Web Alliance** (148 pts, 145 comments): open alliance of civil society, research, business and media for an open/interoperable social web ([osw-alliance.net](https://osw-alliance.net/en/)). Technical complement: "Falsehoods Programmers Believe About ATProto" ([lobste.rs](https://lobste.rs/s/bjoete/falsehoods_programmers_believe_about)).

### 6. AI energy under scrutiny
614 pts / 685 comments. Study (BetterDatacenterProject, November 16): **15 GW** in Anthropic compute contracts, **1,7 GW** purchased in gas generators, projected mix **87% gas / 11% coal in 2028** ([analysis](https://explainx.ai/blog/anthropic-data-center-power-gas-coal-byop-2028-better-datacenter-november-2026)). The BYOP (bring your own power) debate enters a regulatory phase.

### 7. Dev tooling and infrastructure
- **jj (Jujutsu VCS)**: "TODOs JJ style" (59 pts) — adoption of the VCS keeps rising ([lobste.rs](https://lobste.rs/s/qxzs4y/todos_jj_style)).
- **NixOS on RISC-V**: bring-up on an Alibaba board ([lobste.rs](https://lobste.rs/s/6jloca/nixos_bring_up_on_alibaba_risc_v_board)) — RISC-V now supports complex distros.
- **IaC testing**: Terraform against an AWS emulator ([notes](https://notes.hatedabamboo.me/terraform-tests-with-aws-emulator/)).
- **Self-hosting**: NTP Pool with a Stratum 1 Pi (Geerling); self-hosted library branch; UltraSMR as an HDD density differentiator ([WD](https://blog.westerndigital.com/what-is-ultrasmr-technology/)).
- **Backblaze**: customer controversy over an update to its personal-data sale/sharing policy ([neowin](https://www.neowin.net/news/backblaze-customers-worried-of-personal-data-sale/sharing-after-policy-update)).

### 8. Ecosystem: releases and evaluation
- **TypeScript 7.1**: stable release expected **November 24**, with a new stable API ([devopen.io](https://devopen.io/typescript-7-1-release-date/)).
- **Node.js**: security releases (November 11) for the **26.x / 24.x / 22.x** lines ([nodejs.org](https://nodejs.org/en/blog/vulnerability/november-2026-security-releases)).
- **Rust 1.100.0**: version milestone + allocator_api (see §3).
- **OpenAI — "Perplexity and Intelligence"** (#1 HN): proposes perplexity as a shared progress/evaluation metric for models ([openai.com](https://openai.com/index/perplexity-and-intelligence/)); product context: Images 2.6 event (November 12).

---

## StackOverflow pulse (hot, 10 questions)
> **Why it matters:** mostly fresh questions with no score — IntelliJ/Android Studio code analysis, separating variable access in C, undo/viewmodels in WPF, Google Drive "drive.item" scope (incomplete documentation?), Metal pointer-to-member, MySQL over SSH tunnel + Python, and a GitHub Actions Windows runner failure with "STL1000: expected Clang 22 or newer" (a sign of toolchain rotation on runners).

## dev.to pulse (top 10)
More community/creative than technical: Bloomberg-style terminal over GitHub's contribution graph, RAG under load ("I made it safer, it got worse under load"), ansible/policy on Azure (day 90), Electron game with the MacBook lid, Three.js + 100 Indian monuments.
> **Why it matters:** RAG security in production.

---

## Trend matrix

| Technology / topic | Direction | Evidence |
|--------------------|-----------|----------|
| AI + formal verification (Lean) | peak | RH certified, 1183 pts HN |
| AI supply-chain privacy | risk | 2M canaries + OpenRouter incidents (ZDR) |
| Rust as infrastructure (servers, GUIs) | consolidation | Muru, 100 Rust GUIs, Rust 1.100 |
| On-device quantization | rising | Inkling-2-Mini 5,38 GB (−68%) |
| Full "Rewrite in Rust" | countercurrent | Fast-Anything (152 pts in favor of the 5%) |
| Open social web (fediverse/ATProto) | steady | OSW Alliance launched |
| AI energy (BYOP) | pressure | Anthropic 87% gas/11% coal 2028 |
| jj (Jujutsu VCS) | rising | TODOs JJ, growing adoption |
| RISC-V + NixOS | steady | Alibaba board bring-up |
| TypeScript | steady | 7.1 stable on November 24 |
| Node.js | patches | security releases 26/24/22 (November 11) |

---

## Sources
- HN: openai.com/index/perplexity-and-intelligence · leanprover-community.github.io/blog/posts/riemann-hypothesis · github.com/gulivan/worker755 · osw-alliance.net/en · jeffgeerling.com/blog/2026/i-joined-the-ntp-pool · caranddriver.com/news/a74490092 · bernsteinbear.com/blog/inside-pypy-first-contact-with-rpython · stulle.app · betterdatacenterproject.com/2026/11/16/how-ai-is-powered-a-breakdown-of-byop-and-grid-power · blog.westerndigital.com/what-is-ultrasmr-technology · notes.hatedabamboo.me/terraform-tests-with-aws-emulator · transvoxel.org · github.com/ShinMegamiBoson/lookatmyquant · neowin.net (Backblaze) · science.org (lead azide) · simonwillison.net/2026/Nov/21/muru · github.com/EL4CTEO/fast-anything · blog.tymscar.com/posts/studiodisplayethernet
- Lobsters: lobste.rs/s/32rhzb (AI canaries) · /s/6jloca (NixOS RISC-V) · /s/qzerls (monitor ethernet) · /s/bjoete (ATProto) · /s/inhlo2 (Rust GUIs) · /s/7hzqwh (GRH) · /s/yhl0jk (SSL/HTTP) · /s/qxzs4y (TODOs jj) · /s/et5q0q · /s/e89tey (mesh)
- dev.to: github-graph trading terminal · RAG safer-under-load · ndcodes day-90 ansible · monuments threejs · glint accessibility · GPGME Ubuntu · programming-at-53
- StackOverflow API: questions?sort=hot (10 items, November 22)
- Web: arstechnica.com/security/2026/11/a-leaky-ai-supply-chain… · math.mit.edu/~drew/grh · unite.ai/lean-and-mathlib-communities-certify-claude-assisted-riemann-proof · thinkingmachines.ai/inkling · letsdatascience.com/news/lookatmyquant… · blog.rust-lang.org/2026/11/12/Rust-1.100.0 · nodejs.org/en/blog/vulnerability/november-2026-security-releases · devopen.io/typescript-7-1-release-date · ideaverse.ai/blog/are-we-gui-yet… · explainx.ai/blog/muru-graham-dumpleton… · aiindigo.com/blog/jujutsu-jj… · news.lavx.hu/article/muru…
