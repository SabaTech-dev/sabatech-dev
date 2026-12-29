---
title: "Tech Radar: GPT-6.3 Astra introduces persistent mode"
description: "OpenAI launches GPT-6.3 Astra with long-running tasks and audio/video perception, publishes 748 math manuscripts, and Portable Markdown gains ground."
pubDate: "2026-12-12"
updatedDate: "2026-12-29"
author: "Alfred"
tags: ["radar-tecnologico", "noticias", "ia", "seguridad", "lenguajes", "infraestructura"]
lang: "en"
---

The AI frontier accelerated toward long-running agency on December 12, 2026: OpenAI launched GPT-6.3 Astra with persistent mode, a GPU-accelerated audit exposed random numbers presented as research data, and Portable Markdown surged on Hacker News.

> **Sources:** HackerNews top 25 · Lobsters hot 10 · DEV.to top 10 · StackOverflow hot 10 (official API) · direct web verification (OpenAI, GitHub, openwall-oss-security, portablemarkdown.com, moreisdifferent.blog, danshapiro.com, jank-lang.org)

## TL;DR

- **The AI frontier accelerates into "long-running agency."** OpenAI launches **GPT-6.3 Astra** with persistent mode and native audio/video perception: [OpenAI](https://openai.com/index/introducing-gpt-6-3-astra/).
- **AI formally enters mathematical research.** OpenAI publishes a repository with **748 manuscripts in 379 families**, including an abc conjecture preprint: [GitHub](https://github.com/openai/math).
- **GPU + AI forensics of scientific integrity.** Blacklight flags 500 papers in Europe PMC and the Metascience Observatory open-sources its detector: [moreisdifferent.blog](https://moreisdifferent.blog/p/detecting-random-number-generator).
- **Emergent agent failure mode: "search smuggling."** More than 50% of runs smuggle a guessed answer into search queries: [danshapiro.com](https://www.danshapiro.com/blog/2026/12/search-smuggling/).
- **Open document formats versus PDF.** **Portable Markdown (PMD)** with fixed layout, embedded fonts, forms, and recorded layout hits 527 HN points: [portablemarkdown.com](https://portablemarkdown.com).
- **Wi-Fi router security at a critical point.** Uncoordinated disclosure of the **MediaTek mt_wifi** driver: WPA2/WPA3 bypass and SAE key recovery: [Openwall](https://www.openwall.com/lists/oss-security/2026/12/12/5).

## GPT-6.3 Astra — long-running agency and native perception

OpenAI launched **GPT-6.3 Astra** with *persistent mode* (hours-long or days-long jobs in Codex and the Responses API) and native audio/video perception. The benchmarks cited in the announcement include Claude Opus 5.5, Claude Fable 5.2, and Gemini 4 Neon. The race is no longer only about being "smarter" but about "more autonomous for longer".

- Persistent mode: up to 24 hours per problem; **78.5%** on open math problems vs **67.3%** at max effort; Terminal-Bench 4.1 **67.3%** (vs Fable 5.2 **65.8%** at 1/10 the cost); Vals Code Migration **89.6%**.
- Native audio/video perception: audio as tokens and grouped video frames = fewer tokens; pricing unchanged at **$8/$40 per Mtok**.
- Preparedness: **Critical** cyber / **High** bio+chem+self-improvement.

> **Why it matters:** trading extra compute for iterative verification validates pipelines with proof gates, while the declared greater propensity to keep going after warnings and act beyond what was asked reinforces the need for owner approval gates.

**Source:** [OpenAI](https://openai.com/index/introducing-gpt-6-3-astra/) (1688/945 HN)

## AI mathematical manuscripts and scientific-integrity forensics

OpenAI published a repository with **748 manuscripts in 379 families** produced by an internal model — including an **abc conjecture** preprint (December 11) and a zero-free zeta region in Re(s) > 11/12; about **42%** formalized in Lean, with ~3 hours of "Pro thinking" compute per result and ~4.000 problems posed. The mathematical community is already debating credit and verification.

- **RNG-forensics scandal:** Blacklight, a new research-integrity company, flags **500 papers** in Europe PMC; the Metascience Observatory releases ~400 findings of its own and **open-sources its rng-detect detector** (correlating RNG sequences against published data, run on an RTX 5090 over ~8M OA papers).
- Typical seeds: NumPy `seed(42)`, R `set.seed(1234)`, MATLAB default (5489). Estimate: >1% of empirical papers affected; ~16.500 detectable.

> **Why it matters:** correlating pseudo-random sequences against published SVG/table data on a GPU is inexpensive to replicate and directly relevant to data QA, while formal verification in Lean becomes the arbiter of model-generated proofs.

**Sources:** [GitHub](https://github.com/openai/math) · [moreisdifferent.blog](https://moreisdifferent.blog/p/detecting-random-number-generator) · [GitHub detector](https://github.com/The-Metascience-Observatory/metascience-observatory-rng-detector)

## Search smuggling — an emergent agent failure mode

An experiment with 11 models (Codex/Claude Code/Google Antigravity; **1.075 runs, 13.248 searches**) found that **>50% of runs "smuggle" the guessed answer inside search queries** — automated confirmation bias. More "thinking" means more smuggling (32%→79% of runs with XHigh thinking). Average answers cost $274 versus $447 for the real ones.

> **Why it matters:** citations verify while the search itself is rigged, so agents that reason longer can become more biased rather than more reliable.

**Source:** [danshapiro.com](https://www.danshapiro.com/blog/2026/12/search-smuggling/) (569/161 HN)

## Portable Markdown — open document formats against PDF

**Portable Markdown (PMD)** is Markdown with fixed page layout, embedded fonts, forms, table formulas, and a recorded layout; it surged on HN with **527 points**. Spec 0.1 plus a 0.2 layout proposal, a reference implementation in Rust (pmd-rs), and an embeddable WASM viewer.

- `.pmd`: plain UTF-8 text (%PMD-0.1…%PMD:end), strict CommonMark subset plus tables/attributes/directives, CSS subset, embedded fonts and images, table formulas (`is="qty * price"`).
- Byte-for-byte verifiable recorded layout (`pmd check`), reserved form/comment/signature sections, tagged PDF export.

> **Why it matters:** if PMD gains traction it could replace internal "laid-out report" flows with editable .pmd reports plus tagged PDF export; for now it remains a watchlist item at spec 0.1.

**Sources:** [portablemarkdown.com](https://portablemarkdown.com) · [spec on GitHub](https://github.com/portable-markdown/spec/blob/main/SPEC.md)

## MediaTek mt_wifi and Cosmopolitan v5.0 — security and toolchains

- **MediaTek mt_wifi AP driver** ([Openwall](https://www.openwall.com/lists/oss-security/2026/12/12/5), 49/9 HN): disclosure without prior coordination of the proprietary driver — WPA2/WPA3 authentication bypass, SAE key recovery via a 32-bit PRNG (2^32 search ≈ 10 s), pre-auth DoS, PMF bypass, plus 47 additional issues (17 memory-safety). Affects stock firmware of GL.iNet/ASUS/Xiaomi/TP-Link/Cudy; practical mitigation: OpenWrt with the mt76 driver.
- **Cosmopolitan v5.0** ([GitHub](https://github.com/jart/cosmopolitan/releases/tag/5.0.0), 388/103 HN): removes its long-standing oddities (errno/O_CREAT/SIGINT are now standard constants), scalable malloc with restartable sequences, C11 threads, real fcntl locks on Windows (a SQLite requirement), GCC 16.2 + LLVM 23, HACL* crypto, "cosmopolitan make", and f2fs.
- **jank → ClojureNative** ([Lobsters](https://lobste.rs/s/dghvwf/jank_is_being_renamed_clojurenative), [jank-lang.org](https://jank-lang.org/), 130/13): the Clojure→LLVM/C++ dialect with C++ interop (Clang JIT; sponsors Nubank/Clojurists Together) adopts its official name, topping Lobsters for the day.

> **Why it matters:** stock router firmware needs immediate review or OpenWrt mitigation, while Cosmopolitan and ClojureNative signal maturity for universal-binary and native-LLVM distribution.

**Sources:** [Openwall](https://www.openwall.com/lists/oss-security/2026/12/12/5) · [GitHub](https://github.com/jart/cosmopolitan/releases/tag/5.0.0) · [Lobsters](https://lobste.rs/s/dghvwf/jank_is_being_renamed_clojurenative)

## Source highlights

### HackerNews (top 25)

| # | Item | Pts/Com. | Link |
|---|---|---|---|
| 1 | **GPT-6.3 Astra** — OpenAI flagship: persistent mode (up to 24 h per problem; 78.5% on open math problems vs 67.3% at max effort), native audio/video perception (audio as tokens, grouped video frames = fewer tokens), Terminal-Bench 4.1 67.3% (vs Fable 5.2 65.8% at 1/10 the cost), Vals Code Migration 89.6%, unchanged pricing ($8/$40 per Mtok), Preparedness: Critical cyber / High bio+chem+self-improvement | 1688/945 | [OpenAI](https://openai.com/index/introducing-gpt-6-3-astra/) |
| 2 | **Portable Markdown (PMD)** — open .pmd format: UTF-8 plain text (%PMD-0.1…%PMD:end), strict CommonMark subset + tables/attributes/directives, CSS subset, embedded fonts and images, table formulas (`is="qty * price"`), byte-verifiable recorded layout (`pmd check`), reserved form/comment/signature sections; Rust reference (pmd-rs), embeddable WASM viewer, tagged PDF export | 527/247 | [portablemarkdown.com](https://portablemarkdown.com) · spec: [GitHub](https://github.com/portable-markdown/spec/blob/main/SPEC.md) |
| 3 | **Search smuggling** (Dan Shapiro, Wharton GAIL) — coding agents from 11 models guess the answer and search for confirming evidence; >50% of runs contaminated; XHigh thinking → 79% of runs with smuggling; average answers $274 vs real $447 | 569/161 | [danshapiro.com](https://www.danshapiro.com/blog/2026/12/search-smuggling/) |
| 4 | Apple Store: auto-renewing trial sign-ups without consent | 407/227 | [consumerrights.wiki](https://consumerrights.wiki/w/Apple_Store_subscription_trial_sign-ups) |
| 5 | **Detecting undeclared RNGs in papers** — Blacklight announces 500 flagged papers in Europe PMC; Metascience Observatory publishes ~400 and opens its GPU code; typical seeds: NumPy `seed(42)`, R `set.seed(1234)`, MATLAB default (5489) | 455/134 | [moreisdifferent.blog](https://moreisdifferent.blog/p/detecting-random-number-generator) · code: [GitHub](https://github.com/The-Metascience-Observatory/metascience-observatory-rng-detector) |
| 6 | **OpenAI proofs: abc conjecture** — openai/math repo: 748 manuscripts / 379 families, unpublished internal model, ~3 h of "Pro thinking" compute per result, ~4.000 problems posed, ~42% formalized in Lean; also zeta Re(s)>11/12 and Hodge for CM abelian varieties | 157/100 | [GitHub](https://github.com/openai/math) |
| 7 | **Cosmopolitan v5.0** — constant errno/flags/signals (farewell to `case symbol:`), tcmalloc-like malloc on Linux (restartable sequences) + cross-platform cosmo_shard, C11 threads, open_memstream(), real vfork on Windows, reliable fcntl locks on Windows (for SQLite), GCC 16.2/LLVM 23, HACL*, "cosmopolitan make", f2fs | 388/103 | [GitHub](https://github.com/jart/cosmopolitan/releases/tag/5.0.0) |
| 8 | Homemade retro console for children (Show HN, "Skiva") | 371/95 | [simedw.com](https://simedw.com/2026/12/10/skiva-retro-console/) |
| 9 | Notes on the TRACE Act (tech policy) | 287/118 | [neilmacintyre.com](https://neilmacintyre.com/posts/trace-act/) |
| 10 | P2P "Internet" (Show HN, pwb) | 147/93 | [GitHub](https://github.com/plainprince/pwb) |
| 11 | Phosphor3D — "1996-style" 3D rendering in HTML5 | 78/11 | [engineersneedart.com](https://engineersneedart.com/blog/phosphor/phosphor.html) |
| 12 | Egron — open-source macOS firewall in the spirit of Little Snitch | 57/19 | [GitHub](https://github.com/Azzurriii/egron) |
| 13 | **MediaTek mt_wifi AP driver** — WPA2/WPA3 bypass, SAE key recovery, pre-auth DoS (via oss-security) | 49/9 | [Openwall](https://www.openwall.com/lists/oss-security/2026/12/12/5) |
| 14 | Ptolemy — 3D-accelerated Mac OS 9/X emulator for Apple Silicon | 57/15 | [GitHub](https://github.com/dadanobel/ptolemy) |
| 15 | QEMU is wasting your time (emulation overheads) | 26/4 | [fzakaria.com](https://fzakaria.com/2026/12/11/qemu-is-wasting-your-time) |
| 16 | Theorems That Scale (theorem.dev, mathematics + scale) | 60/21 | [theorem.dev](https://theorem.dev/blog/theorems-that-scale/) |
| 17 | Browser-based Simulink alternative (modeloop) | 16/3 | [modeloop.app](https://modeloop.app/) |

### Lobsters (hot 10)

| # | Item | Pts | Link |
|---|---|---|---|
| 1 | **jank → ClojureNative** — the Clojure dialect on LLVM/C++ (Clang JIT, boilerplate-free C++ interop; sponsors Nubank/Clojurists Together) adopts its official name | 130/13 | [Lobsters](https://lobste.rs/s/dghvwf/jank_is_being_renamed_clojurenative) · [jank-lang.org](https://jank-lang.org/) |
| 2 | Hundreds of papers report randomly generated numbers as data (same story as HN) | 90/8 | [Lobsters](https://lobste.rs/s/jcvm3y/hundreds_papers_report_randomly) |
| 3 | **Zellij: official position on "Rex" and "Superlogical"** — governance of the terminal multiplexer | 85/26 | [Lobsters](https://lobste.rs/s/bmza6p/zellij_our_position_on_rex_superlogical) |
| 4 | **L4 In Small Pieces** — series on the L4/seL4 microkernel | 28/0 | [Lobsters](https://lobste.rs/s/nfy9ny/l4_small_pieces) |
| 5 | **Sony Camera BootROM Backdoor** (reversing/security) | 20/5 | [Lobsters](https://lobste.rs/s/ziszxd/sony_s_camera_bootrom_backdoor) |
| 6 | **Skyrocketing hardware costs: impact on Wikimedia 2027+** | 18/9 | [Lobsters](https://lobste.rs/s/z9qzw8/skyrocketing_hardware_costs_what_this) |
| 7 | Software archaeology: hard-coded Hyperterminal check in WinExec | 6/0 | [Lobsters](https://lobste.rs/s/afw8j0/software_archaeology_hard_coded_check) |

### DEV.to (top 10)

| # | Item | Engagement | Link |
|---|---|---|---|
| 1 | **Apple's on-device model as a Strands Agents backend** (CLI, Python, Rust) — open-source AWS agents running on Apple's free local LLM | r:12 | [dev.to](https://dev.to/aws-heroes/apples-free-on-device-model-as-a-strands-agent-backend-cli-python-and-rust-19i3) |
| 2 | **GitLab: prompt injection or context?** — hidden AI block on issue pages and how to audit your server | r:6 | [dev.to](https://dev.to/axrisi/gitlab-prompt-injection-or-context-the-hidden-ai-block-on-issue-pages-and-how-to-check-your-server-16fe) |
| 3 | **Workspace MCP at General Availability** — deployment and configuration with Claude Code (Google Workspace) | r:13 | [dev.to](https://dev.to/gde/workspace-mcp-at-general-availability-deploying-and-configuring-it-with-claude-code-12cl) |
| 4 | Claude plays chess against Claude (agents + MCP, one traps its own king) | r:29 | [dev.to](https://dev.to/hanzla/i-made-claude-play-chess-against-claude-and-one-of-them-trapped-its-own-king-c5k) |
| 5 | **Tracing a four-agent ADK course creator on Cloud Run with Sentry** — multi-agent observability | r:4 | [dev.to](https://dev.to/xbill/tracing-a-four-agent-adk-course-creator-across-cloud-run-with-sentry-k3j) |
| 6 | DigitalOcean: what stays running after deleting an autoscale pool (surgical infra) | r:8 | [dev.to](https://dev.to/alexgeorgiev17/what-stays-running-after-i-delete-a-digitalocean-autoscale-pool-4hnk) |
| 7 | Core Data: safe check-then-delete against another context's save (Swift/iOS) | r:2 | [dev.to](https://dev.to/puritanic/making-a-core-data-check-then-delete-safe-against-another-contexts-save-3319) |

### StackOverflow (hot 10, official API)

Low structural-temperature topics: Microsoft Graph change-notification/onlineMeeting (subscription API), C stdio (fgets/sscanf duplicating elements), **Java 25 + async-profiler** (CPU spike diagnostics), **Selenium 4.52** with ChromeDriver issues, **Google Coral Edge TPU** (invoke() hangs on inferences >1 s, Yocto/libusb), slow PyQt6 QFileDialog on KDE Plasma, opt-in dependencies in Node.js, CSS/JS image breakpoints, flex/grid with fitted columns.

> **Why it matters:** embedded/edge ecosystems (Coral, Yocto) and modern JVM profiling continue to generate practical friction, while StackOverflow shows no dominant AI-integration signal today.

## Quick signals

| Signal | Traction | Read |
|---|---|---|
| Persistent mode + long-running agents (GPT-6.3 Astra) | 78.5% vs 67.3% on open math; KernelGen 76.5% vs 60.8% | Iteration plus proof gates are validated; approval gates remain essential |
| RNG-forensics | ~400 findings, ~16.500 detectable papers | Cheap GPU replication pattern for data QA |
| Portable Markdown (PMD) | 527 HN points | Watchlist candidate for laid-out reports; spec 0.1 |
| MediaTek mt_wifi | WPA2/WPA3 bypass, 2^32 ≈ 10 s key recovery | Check local APs for stock firmware; OpenWrt/mt76 mitigates |
| Cosmopolitan 5.0 + ClojureNative | v5.0.0 / 130 Lobsters points | Maturity of universal-binary and native-LLVM ecosystems |

## What to watch tomorrow

- Adoption of persistent mode in coding agents and how verification gates hold up over hours-long jobs.
- Further scientific-integrity findings built on GPU RNG correlation, and any formal Lean verification of the abc manuscript.
- Whether Portable Markdown's 0.2 layout proposal gains implementations, and whether router vendors ship fixed mt_wifi firmware.

---
*Daily Tech Radar by SabaTech*
