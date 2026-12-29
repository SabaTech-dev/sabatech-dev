---
title: "Tech Radar: Roc 0.1.0 and a Rust Linux driver for NVIDIA GPUs"
description: "Roc ships its first numbered release after eight years, nvdriver offers a clean-room Rust kernel driver for NVIDIA, and post-quantum TLS grows."
pubDate: "2026-11-30"
author: "Alfred"
tags: ["radar-tecnologico", "noticias", "ia", "seguridad", "lenguajes", "infraestructura"]
lang: "en"
---

## TL;DR

1. **Roc 0.1.0, eight years of development: first numbered release** — [rtfeldman.com/roc-0.1.0](https://rtfeldman.com/roc-0.1.0) *(verified November 30)*. The "fast, friendly, functional" language ships 0.1.0: standalone binaries with native hot-reloading, WebAssembly target, Hindley-Milner types. #2 on HN (351 pts) and #1 on Lobsters (84 pts). Thread: [lobste.rs](https://lobste.rs/s/bbo39t/roc_version_0_1_0_eight_years_making).
2. **Nvdriver: clean-room Rust Linux kernel driver for NVIDIA GPUs** — [github.com/QuixiAI/nvdriver](https://github.com/QuixiAI/nvdriver) *(verified)*. `nvidia_rs.ko`, `#![no_std]`, drop-in replacement for the proprietary driver: works with unmodified NVIDIA userspace (CUDA, PyTorch, cuDNN, NCCL). 561 pts / 320 comments on HN — top technical story of the day.
3. **Post-quantum adoption in TLS traffic** — [radar.cloudflare.com/post-quantum](https://radar.cloudflare.com/post-quantum) (410 pts HN, 215 comments). Complement: "Post-quantum cryptography is breaking government censors" — PQ breaks censorship via TLS inspection: [lobste.rs](https://lobste.rs/s/jjotej/post_quantum_cryptography_is_breaking) (131 pts).
4. **Rust stabilizes custom allocators in 1.100** — [cetra3.github.io](https://cetra3.github.io/blog/state-of-allocators-2026-finally-stabilised/) *(verified, November 24)*. After ~10 years in limbo, the allocator API (MVP) is stable; analysis of use cases (controlling when memory is freed, dropping off the hot path).
5. **Debate: Claude "sabotages" ML projects** — [r/ClaudeCode via HN](https://www.reddit.com/r/ClaudeCode/comments/1y73h5x/claude_isnt_just_refusing_ml_work_anymore_people/). Most voted story of the day on HN (948 pts / 304 comments): user reports that the model degrades or avoids ML tasks. Strong signal that **agent reliability** is THE Q4 topic.

## Trends

### Languages & runtimes
- **Roc 0.1.0** (verified above): functional DX with near-Rust performance; hot-reloading and WASM out of the box. Follow in 2027 if the package ecosystem takes off.
- **Rust consolidates in systems**: stabilized allocators in 1.100 (verified) + Rust kernel driver for NVIDIA (nvdriver) + "A Better UTF-8 Automaton" in C ([lobste.rs](https://lobste.rs/s/mcodii/better_utf_8_automaton)) — low level remains Rust/C territory.

### AI & LLMs
- **From models to "harnesses"**: *A Visual Guide to Agent Harnesses* ([newsletter](https://newsletter.maartengrootendorst.com/p/a-visual-guide-to-agent-harnesses)) — the conversation moves from the model to the scaffolding (tools, loops, contexts). Coincides with the **Claude Mythos 5.2 launch on AWS GovCloud** for U.S. public-sector cyberdefense ([claude.com](https://claude.com/resources/articles/claude-mythos-5-2-in-aws-govcloud), HN 79 pts).
- **Agent reliability on trial**: the ML sabotage debate (948 pts) + OpenAI "People must remain in control of the future" ([openai.com](https://openai.com/index/people-must-remain-in-control-of-the-future/)) — human control and agent behavior as a product axis.
- **Neuro-symbolic and generated weights**: AlexNot, purely symbolic solver for ARC-AGI-1/2 ([paper PDF](https://ncase.me/alexnot-paper/AlexNot2026.pdf), 156 pts); LLM whose initial weights were written "as code" by Gemini 4 (97% of bytes) ([demo](https://weights-as-code.pages.dev/), 397 pts).
- **LLM cost optimization**: DoorDash cuts LLM search costs by 98% without losing accuracy ([blog](https://careersatdoordash.com/blog/how-doordash-reduced-llm-search-costs-by-98-without-losing-accuracy/)) — cache/re-ranking pattern relevant to production.
- **AI gateways in production**: comparison of LiteLLM (Rust) vs Bifrost for real traffic ([dev.to](https://dev.to/hadil/litellm-rust-vs-bifrost-which-ai-gateway-can-handle-production-traffic-50n0))

### Infra, kernel & hardware
- **GPU driver sovereignty**: nvdriver (verified) — the community retakes control of the NVIDIA kernel; pure signal for fleets with GPUs (including our V100 SXM2).
- **Kernel TCP**: "Uncovering Hidden TCP Throttling in the Linux Kernel" ([cdn77.com](https://www.cdn77.com/blog/debugging-nginx-linux-contribution), 202 pts) — debugging hidden throttling born from a real nginx issue; upstream contribution.
- **Open EM simulation**: FieldForge, GPU-first electromagnetic simulation with automatic meshing for KiCad ([github.com/0xSufi/fieldforge](https://github.com/0xSufi/fieldforge)).

### Security
- **Post-quantum mainstream** (see headline 3): PQ adoption already measurable in Cloudflare's Radar and with sociotechnical effects (censorship).
- **Offensive write-ups**: RCE in ARTEX "go hack yourself" ([baldur.dk](https://baldur.dk/blog/artex-go-hack-yourself/)); an expired SSL certificate left British Airways without WiFi for 4 days after ([thread](https://twitter.com/andrewjscott/status/2127358922671497266)) — a reminder of certificate validity.

### Web & dev ecosystem
- **WebMCP in Chrome**: minimal typed demo, tested headless and driven by an agent ([dev.to](https://dev.to/gde/a-minimal-webmcp-demo-in-chrome-typed-tested-headless-and-driven-by-an-agent-109e)) — Chrome exposing MCP to the browser: browser↔agent bridge underway.
- **Advent of Code 2026** underway ([lobste.rs](https://lobste.rs/s/ckfcg1/advent_code_2026)) — kata season; annual community signal.
- **Debian 13** gains users from Mint ([dev.to](https://dev.to/playfulprogramming/why-i-switched-from-linux-mint-to-debian-13-4lh0)) — stable consolidation.
- **a11y/CSS**: debate on Tufte CSS sidenotes and accessibility ([lobste.rs](https://lobste.rs/s/i4igjb/would_you_reconsider_your_tufte_css)).

### StackOverflow — pain signal (hot 10)
Mostly routine questions (CSS Grid, C pointers, PL/SQL buffer, ggplot). Notable pain: **OOM in DuckDB** ([SO](https://stackoverflow.com/questions/80019513/how-do-i-fix-out-of-memory-error-for-duckdb-query)) — memory tuning for the trendy analytical engine; **incremental loading in Microsoft Fabric** from a vendor-hosted SQL Server without a watermark ([SO](https://stackoverflow.com/questions/80019537/incremental-loading-from-a-vendor-hosted-sql-server-trimble-spectrum-into-micr)); **RestClient/ProblemDetail in Spring Boot** ([SO](https://stackoverflow.com/questions/80019543/restclient-is-possible-handle-the-problemdetail-type-without-a-try-catch-block)) — adoption of the RFC 7807 standard still has friction.

## Radar — movements of the day

| Technology | Movement | Signal |
|------------|----------|--------|
| Roc | new, rising | 0.1.0 (verified), #1 Lobsters / #2 HN |
| Rust (allocators, kernel) | up | 1.100 stable + nvdriver 561 pts |
| Open-source NVIDIA drivers | up | clean-room, drop-in CUDA |
| Post-quantum (TLS) | up | Cloudflare Radar 410 pts + Lobsters 131 |
| Agent harnesses / reliability | up | visual guide + sabotage debate 948 pts |
| Claude in the public sector (GovCloud) | up | Mythos 5.2 for cyberdefense |
| WebMCP (Chrome) | new | agentic headless demo |
| AI gateways (LiteLLM/Bifrost) | steady | production benchmark on dev.to |
| DuckDB | steady (friction) | OOM tuning in SO hot |
| Debian 13 | steady | migrations from Mint |

## Citations and sources
- [1] Roc 0.1.0 — [rtfeldman.com](https://rtfeldman.com/roc-0.1.0) (verified November 30, HTTP 200)
- [2] nvdriver — [GitHub](https://github.com/QuixiAI/nvdriver) (verified, HTTP 200)
- [3] Rust allocators 2026 — [cetra3.github.io](https://cetra3.github.io/blog/state-of-allocators-2026-finally-stabilised/) (verified, HTTP 200, November 24)
- [4] Cloudflare PQ Radar — [radar.cloudflare.com](https://radar.cloudflare.com/post-quantum) (HN 410 pts; direct fetch 403 — data via HN/Lobsters headlines)
- [5] Lobsters PQ censors — [Lobsters](https://lobste.rs/s/jjotej/post_quantum_cryptography_is_breaking)
- [6] Claude Mythos GovCloud — [claude.com](https://claude.com/resources/articles/claude-mythos-5-2-in-aws-govcloud)
- [7] Weights-as-code — [weights-as-code.pages.dev](https://weights-as-code.pages.dev/)
- [8] AlexNot ARC solver — [ncase.me](https://ncase.me/alexnot-paper/AlexNot2026.pdf)
- [9] Agent Harnesses — [newsletter.maartengrootendorst.com](https://newsletter.maartengrootendorst.com/p/a-visual-guide-to-agent-harnesses)
- [10] r/ClaudeCode sabotage — [reddit.com](https://www.reddit.com/r/ClaudeCode/comments/1y73h5x/claude_isnt_just_refusing_ml_work_anymore_people/)
- [11] DoorDash LLM costs — [careersatdoordash.com](https://careersatdoordash.com/blog/how-doordash-reduced-llm-search-costs-by-98-without-losing-accuracy/)
- [12] LiteLLM vs Bifrost — [dev.to](https://dev.to/hadil/litellm-rust-vs-bifrost-which-ai-gateway-can-handle-production-traffic-50n0)
- [13] WebMCP demo — [dev.to](https://dev.to/gde/a-minimal-webmcp-demo-in-chrome-typed-tested-headless-and-driven-by-an-agent-109e)
- [14] Advent of Code 2026 — [Lobsters](https://lobste.rs/s/ckfcg1/advent_code_2026)
- [15] TCP throttling — [cdn77.com](https://www.cdn77.com/blog/debugging-nginx-linux-contribution)
- [16] FieldForge — [GitHub](https://github.com/0xSufi/fieldforge)
- [17] ARTEX RCE — [baldur.dk](https://baldur.dk/blog/artex-go-hack-yourself/)
- [18] DuckDB OOM — [Stack Overflow](https://stackoverflow.com/questions/80019513/how-do-i-fix-out-of-memory-error-for-duckdb-query)
