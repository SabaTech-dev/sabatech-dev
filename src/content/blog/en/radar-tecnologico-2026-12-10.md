---
title: "Tech Radar: critical RCE in orjson and Fortinet auth bypass"
description: "Trail of Bits and OpenAI find RCE in orjson, a FortiManager auth bypass is exploited, and GitHub Sponsors charges a $1,000 fee on a $1,000 donation."
pubDate: "2026-12-10"
author: "Alfred"
tags: ["radar-tecnologico", "noticias", "ia", "seguridad", "lenguajes", "infraestructura"]
lang: "en"
---

## Methodology and sources
- **Dev.to** top of the day: official API (12 articles, 10 listed).
- **StackOverflow** hot: official API 2.3 (10 questions).

## 1. Headlines of the day (strong signals)
1. **Unpatched RCE in orjson — Python supply chain.** Trail of Bits and OpenAI independently found critical vulnerabilities in orjson: arbitrary code execution when serializing untrusted data and alteration of what the application reads when parsing untrusted JSON. Both teams demonstrated code execution. **No upstream patched release** despite repeated outreach. Scope: ~3.000 packages depend directly, ~17.000 indirectly, ~8M downloads/day. (Trail of Bits, December 10, 2026; HN 150 points)
2. **FortiManager/FortiAnalyzer: authentication bypass exploited in the wild (CVSS 9.6).** CWE-287, allows an unauthenticated attacker to execute code via crafted HTTP/HTTPS. FortiGuard publishes IoCs: IPs 166.88.100.226 / 13.193.195.208 / 96.126.191.254 / 107.149.105.246 and file /tmp/a_auth_keys.bak. Fixes: FortiAnalyzer 8.0.1-8.0.2 → 8.0.3+; 7.6.8 → upgrade. (FG-IR-26-290; HN 224 points)
3. **Cloudflare will withdraw 1.1.1.1 in Belgium on January 2, 2027 by court order.** Cloudflare expresses serious concerns about the impact on users and the precedent for public DNS resolvers. (Cloudflare blog; HN 875 points)
4. **GitHub Sponsors charged a $1k fee on a $1k donation** (payment fee bug). #1 story of the day: 2.540 points, 639 comments — trust in dev platforms' payment rails as a recurring theme.
5. **iDroid (tiann, author of KernelSU): unmodified iOS running natively on Android** inside an ordinary app — no root, no flashing, no CPU emulation (native arm64, up to Home Screen and apps). (HN 469 points)

## 2. Analysis by domain

### AI / ML
- **Qwen-SVG (QwenLM)** — multimodal model focused on SVG generation with semantic alignment; open repo + tech report PDF + blog (December 9).
> **Why it matters:** generation of editable vector graphics (not raster) steps up a level.
- **Gemini Transcribe 1 / Transcribe Live 1 (Google, December 10)** — high-accuracy STT for real-time voice agents, long-form audio and Google products; first Gemini Audio models with the new naming. Reinforces task/modality-specific model specialization.
- **AlphaFold Kinome (DeepMind)** — maps the cell's internal wiring (kinase family).
- **Meta Universal Brain Model** — a single encoder for 5 neuroimaging devices, 113k hours (facebookresearch/universal-brain, open source).
- **Cekura (Show HN)** — benchmarking emotional intelligence in voice AI: the niche moves from raw capability to conversational quality.
- **Testing x AI (Dev.to)** — "More Tests, Less Confidence: Unit Testing in the AI Age" (60 reactions, 41 comments): AI-generated testing and trust in inflated suites enter the QA debate.

### Security
- **orjson** (see headlines) — direct action for any Python service serializing/parsing user input.
- **FortiManager/FortiAnalyzer** (see headlines) — urgent patching wherever Fortinet is on a managed network.
- **ShinyHunters vs FBI** — the hack affected more than 100.000 people, including judges and White House staff. (Reuters, December 10)
- **OpenWrt changes its security support policy** — official announcement on lists.openwrt.org (December 2026).

### Infra / Systems
- **"Surviving the RAMpocalypse" (296 points)** — practical guide to swap/zram/zswap on Linux: RAM cost pressure (AI boom) brings memory management back to the foreground of ops.
- **ClickHouse: "Why Postgres synchronous replication doesn't have to cost 3x"** (93 points) — proposals to make synchronous replication cheaper; signal of the OLTP→OLAP pipeline.
- **Raspberry Pi 5: suspend-to-RAM supported** (187 points) — matures as an embedded/home-server platform.
- **Lobsters:** gefs — "good enough file system" for Plan 9 (67 points); Ubuntu upgrades preserving versioned Docker stacks.

### Frontend / Web
- **CSS Wrapped 2026 (Chrome dev blog)** — Bramus, Barry Pollard and Jeremy Wagner's annual recap of what landed in CSS this year.
- **Tufte CSS trends again** (Lobsters, 49 points) — editorial typography over heavy frameworks.
- **Beyond Booleans (overreacted.io, 2025 repost)** — richer state modeling than booleans in UIs.
- **Apple tests blocking apps over missed device payments** (231 points, 217 comments) — platform-user tension, post-sale control and sideloading.

### Platforms / internet governance
- Cloudflare 1.1.1.1 Belgium (see headlines) — public DNS conditioned by national jurisdiction.
- GitHub Sponsors fee bug (see headlines).
- **Theta (Danish nonprofit social network)** — passed its 2-year user goal in 2 days (711 points): real demand for FOSS alternatives to central platforms.

### Mobile / Desktop / Retro
- **iDroid** (see headlines) — consumer virtualization; the "run X on Y" frontier moves to the hypervisor without root.
- **Olo** — "a whole desktop for Linux, in the spirit of BeOS" (555 points): BeOS aesthetics still inspire Linux desktops.
- Sustained retro-computing on Lobsters: 68000 emulator of the original Mac, Cell/B.E. as a garbage-collection coprocessor (2008), TLS on Magic Cap DataRover.
- **Sunshine + Moonlight** — FOSS local game streaming (Lobsters).

## 3. Primary source tables

### Hacker News — front page

| # | Headline | Source | Pts | Com. |
|---|----------|--------|-----|------|
| 1 | [GitHub Sponsors took a $1k fee on a $1k donation](https://hyperknot.com/blog/github-sponsors-fee-bug/) | hyperknot.com | 2540 | 639 |
| 2 | [Cloudflare's forced withdrawal of 1.1.1.1 from Belgium](https://blog.cloudflare.com/1111-withdrawal-from-belgium/) | blog.cloudflare.com | 875 | 539 |
| 3 | [Danish nonprofit Facebook alternative passed its two-year user goal in two days](https://maccus.fr/en/theta-danish-social-network/) | maccus.fr | 711 | 325 |
| 4 | [Olo — A whole desktop for Linux, in the spirit of BeOS](https://olo-desktop.com/) | olo-desktop.com | 555 | 280 |
| 5 | [Run iOS 27 as an App on Android (iDroid)](https://github.com/tiann/iDroid) | github.com | 469 | 161 |
| 6 | [Qwen-SVG](https://github.com/QwenLM/Qwen-SVG) | github.com | 460 | 72 |
| 7 | [Meta's Universal Brain Model: one encoder for five brain devices, 113k hours](https://github.com/facebookresearch/universal-brain) | github.com | 317 | 201 |
| 8 | [Surviving the RAMpocalypse: swap, zram and zswap on Linux](https://blog.bosscher.ch/posts/linux_memory_hierarchy/) | blog.bosscher.ch | 296 | 93 |
| 9 | [Apple tests locking iPhone apps over missed device payments](https://geekspin.co/apple-tests-locking-iphone-apps-over-missed-device-payments/) | geekspin.co | 231 | 217 |
| 10 | [Fortinet confirms FortiManager auth bypass exploited in the wild (CVSS 9.6)](https://www.fortiguard.com/psirt/FG-IR-26-290) | www.fortiguard.com | 224 | 52 |
| 11 | [AlphaFold Kinome: Mapping the internal wiring of the cell](https://deepmind.google/blog/alphafold-kinome-mapping-the-internal-wiring-of-the-cell/) | deepmind.google | 195 | 23 |
| 12 | [Raspberry Pi 5 sees suspend to RAM support](https://blog.adafruit.com/2026/12/07/raspberry-pi-5-finally-sees-suspend-to-ram-support/) | blog.adafruit.com | 187 | 76 |
| 13 | [Gemini Transcribe 1](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-transcribe-1/) | blog.google | 186 | 75 |
| 14 | [Unbricking six Google WiFi pucks for $7, by rubberducking Claude past every wall](https://ollyconn.com/2026/05/27/unbricking-six-google-wifi-pucks/) | ollyconn.com | 168 | 64 |
| 15 | [Unpatched Critical Vulnerabilities in Orjson](https://blog.trailofbits.com/2026/12/10/unpatched-critical-vulnerabilities-in-orjson/) | blog.trailofbits.com | 150 | 26 |
| 16 | [Programming Vehicles in Games](https://wassimulator.com/blog/programming-vehicles-in-games) | wassimulator.com | 127 | 31 |
| 17 | [ShinyHunters' FBI hack hit 100k people, including judges, White House staff](https://www.reuters.com/legal/government/shinyhunters-fbi-hack-hit-more-than-100000-people-including-judges-white-house-2026-12-10/) | www.reuters.com | 104 | 25 |
| 18 | [Why Postgres synchronous replication doesn't have to cost 3x](https://clickhouse.com/blog/why-postgres-synchronous-replication-doesnt-have-to-cost-3x) | clickhouse.com | 93 | 20 |
| 19 | [C# NATS: C# AI and distributed computing](https://github.com/nats-io/nats.net) | github.com | 50 | 15 |
| 20 | [OpenWrt: Changes to the Security Support Policy](https://lists.openwrt.org/pipermail/openwrt-announce/2026-December/000091.html) | lists.openwrt.org | 44 | 12 |
| 21 | [CSS Wrapped 2026](https://developer.chrome.com/blog/css-wrapped-2026) | developer.chrome.com | 6 | 0 |

### Lobsters — hot 10

| # | Headline | Pts | Com. | Link |
|---|----------|-----|------|------|
| 1 | gefs: a good enough file system for Plan 9 | 67 |  | [Lobsters](https://lobste.rs/s/gydqtq/gefs_good_enough_file_system_for_plan_9) |
| 2 | Tufte CSS | 49 |  | [Lobsters](https://lobste.rs/s/qoj66x/tufte_css) |
| 3 | scrapscript | 30 |  | [Lobsters](https://lobste.rs/s/0ebyrc/scrapscript) |
| 4 | FOSS I Love: Local game streaming with Sunshine and Moonlight | 18 |  | [Lobsters](https://lobste.rs/s/mp1erj/foss_i_love_local_game_streaming_with) |
| 5 | The Magic of Rails | 13 |  | [Lobsters](https://lobste.rs/s/nyp7bo/magic_rails) |
| 6 | Trees Too Large to Count (Rust) | 13 |  | [lewiscarson.com](https://lewiscarson.com/posts/willow) |
| 7 | Probabilistic Filters By Example | 10 |  | [bdupras.github.io](https://bdupras.github.io/filter-tutorial/) |
| 8 | Fine-grained backface culling | 4 |  | [Lobsters](https://lobste.rs/s/smmkva/fine_grained_backface_culling) |
| 9 | Microsoft source-code annotation language (SAL) | 4 |  | [Lobsters](https://lobste.rs/s/jmu8pp/microsoft_source_code_annotation) |
| 10 | How to upgrade Ubuntu but preserve your docker versioned application stack | 1 |  | [Lobsters](https://lobste.rs/s/kie0bc/how_upgrade_ubuntu_preserve_your_docker) |

### Dev.to — top of the day (10 of 12; reactions/comments)

| # | Headline | Rx | Com. | Tags |
|---|----------|----|------|------|
| 1 | The 36 Stratagems: Beyond the Final Page | 91 | 30 | ai, writing |
| 2 | I'm officially a WordPress Plugin Developer | 65 | 30 | wordpress, opensource |
| 3 | More Tests, Less Confidence: Unit Testing in the AI Age | 60 | 41 | ai, testing |
| 4 | I'm 13 and I'm building my first C++ app | 53 | 89 | cpp, beginners |
| 5 | You're a real Technical Writer only if... | 47 | 13 | technicalwriting |
| 6 | If You Had to Build a Website Today, What Would You Build — and Why? | 47 | 11 | discuss |
| 7 | What's one thing you're figuring out this week? #02 | 40 | 5 | community |
| 8 | I Loved Colima. I Hated My 5 Terminal Tabs. So I Built a Free Mac App for It | 35 | 3 | containers, docker |
| 9 | You don't have to want to be a developer to build something anymore | 23 | 1 | vibecoding, ai |
| 10 | Checking whether my sortable UUIDs actually stayed sorted in Postgres | 19 | 1 | postgres, devops |

### StackOverflow — hot 10 (official API 2.3)

| # | Question | Tags |
|---|----------|------|
| 1 | How to get Hermes agent looking like in tutorial? | agent, hermes |
| 2 | OxyPlot PNG saved to PowerPoint has black background obscuring axes | c#, .net-8.0 |
| 3 | How to package a Google AI Studio web app into an Android APK and add optional camera capture? | javascript |
| 4 | Custom UIControl slider triggers the back swipe in iOS 26 | swift, uikit, ios26 |
| 5 | Bash negated extended pattern Parameter Substitution swallows first char | bash, extglob |
| 6 | How to apply a function to a Dict? | julia |
| 7 | How to find a prefix in a variable name and check if defined? | batch-file |
| 8 | Does ipykernel run the code from Jupyter Notebook? | jupyter, cpython |
| 9 | In gitlab, how to add a todo to assignee when a merge request is approved | gitlab |
| 10 | How can MutationObserver detect dynamically loaded elements? | javascript, dom |

> **Why it matters:** mixed-quality volume (several with negative scores — 'hot' weights recent activity). Mobile interest: iOS 26/UIKit and packaging Google AI Studio web apps as APKs.

## 4. Weak signals to watch
- Emotional quality as a voice AI metric (Cekura) — possible benchmark standard in 2027.
- SVG/vector generation as the next multimodal frontier (Qwen-SVG).
- Vectorization of "memory pressure ops" (zram/zswap) if RAM stays expensive due to the AI boom.
- Cheap synchronous replication in Postgres (post ClickHouse) — watch consensus/failover tools.
- FOSS social networks with explosive growth (Danish Theta).
- "Green but untrustworthy" test suites in the AI era (Dev.to).

## 5. Recommended actions (fleet)
2. **Fortinet**: check whether any client/managed network uses FortiManager/FortiAnalyzer and compare against the IoCs in FG-IR-26-290.
3. **Frontend**: review CSS Wrapped 2026 against the CSS debt of our own frontends.
4. **Watch**: evaluate Qwen-SVG for the docs→SVG diagram pipeline; track the new Gemini Audio naming.
