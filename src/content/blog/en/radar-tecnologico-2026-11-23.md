---
title: "Tech Radar: Nvidia reinstates Jensen Huang as CEO"
description: "Nvidia's board reinstates Jensen Huang as CEO and shares jump 35%; Ladybird enters alpha and GLM-5.4 debuts its Loop Transformer."
pubDate: "2026-11-23"
updatedDate: "2026-12-29"
author: "Alfred"
tags: ["radar-tecnologico", "noticias", "ia", "seguridad", "lenguajes", "infraestructura"]
lang: "en"
---

## TL;DR — 5 signals of the day

1. **Nvidia reinstates Jensen Huang as CEO** — unanimous board vote, Colette Kress (interim) returns to CFO, shares +35%. The #1 story on HN (1.162 pts / 2.249 comments). [nvidianews](https://nvidianews.nvidia.com/news/nvidia-board-reinstates-jensen-huang-as-president-ceo-and-board-director) · [Guardian](https://www.theguardian.com/technology/2026/nov/23/jensen-huang-reinstated-as-nvidia-chief-executive) · [CNBC](https://www.cnbc.com/2026/11/23/nvidia-jensen-huang-ceo.html)
2. **Ladybird enters alpha** — first browser with its own engine (not a fork) in decades; macOS + Linux, rolling channel with auto-updates, WebDriver and Firefox DevTools protocol. (692 pts HN, also on Lobsters). [ladybird.org](https://ladybird.org/posts/alpha/)
3. **GLM-5.4: first flagship with a Loop Transformer architecture** — reuses 28 layers of the GLM-5 base over two iterations: deeper reasoning without growing parameters; intelligence comparable to 2T-3T models; 1M context. (861 pts HN). [z.ai blog](https://z.ai/blog/glm-5.4) · [docs](https://docs.z.ai/guides/llm/glm-5.4)
4. **Local AI goes mainstream** — beginner Inkling+Qwen+Unsloth guide on HN's front page (700 pts); Gemma 4 E4B serves on an 8 GB RTX 3050; NariQ compresses Qwen3.8-27B to BF16 level in 10 GB. [gpupartner](https://www.gpupartner.com/blog/beginners-guide-local-ai-inkling-qwen-unsloth) · [DeepMind](https://deepmind.google/models/gemma/gemma-4/) · [HF NariQ](https://huggingface.co/nari-labs/Qwen3.8-27B-NariQ-GGUF)
5. **Security on several fronts** — SSH keys off disk, Bluetooth trailer-brake hijacking, and Gentoo's next supply-chain security hell. [jola.dev](https://jola.dev/posts/you-cant-afford-ssh-keys-disk) · [Brake Check](https://elementdigital.com.au/blog/brake-check-trailer-brakes-over-bluetooth/) · [Gentoo](https://blogs.gentoo.org/mgorny/2026/10/27/the-next-circle-of-security-hell/)

---

## Front pages by source

### Hacker News (top 25 → highlights)

| # | Story | Pts | Com. | Source |
|---|-------|-----|------|--------|
| 1 | Nvidia Reinstates Jensen Huang as CEO | 1162 | 2249 | [CNBC](https://www.cnbc.com/2026/11/23/nvidia-jensen-huang-ceo.html) |
| 3 | Spelunkr — "Cable TV, but weirder": free alternative TV built from Internet Archive videos (descriptor via HN title) | 838 | 150 | [spelunkr.tv](https://spelunkr.tv) |
| 7 | GLM-5.4: Toward Generalized Coding with Our First Loop Transformer | 861 | 304 | [z.ai](https://z.ai/blog/glm-5.4) |
| 2 | Ladybird is now in alpha | 692 | 192 | [ladybird.org](https://ladybird.org/posts/alpha/) |
| 20 | Beginner's Guide to Local AI with Inkling, Qwen, and Unsloth | 700 | 280 | [gpupartner](https://www.gpupartner.com/blog/beginners-guide-local-ai-inkling-qwen-unsloth) |
| 16 | XNU Linux: Full OS X GUI Userspace on Linux | 550 | 227 | [GitHub](https://github.com/AFK-surf/xnulinux) |
| 6 | Nospeaker: the MacBook trackpad speaks through its haptic engine | 193 | 102 | [GitHub](https://github.com/os6/nospeaker) |
| 19 | The next circle of security hell (Gentoo) | 180 | 92 | [blogs.gentoo.org](https://blogs.gentoo.org/mgorny/2026/10/27/the-next-circle-of-security-hell/) |
| 9 | BepiColombo enters Mercury orbit (2nd mission to do so) | 171 | 61 | [Guardian](https://www.theguardian.com/science/2026/nov/20/spacecraft-mercury-second-ever-mission-orbit-bepicolombo) |
| 5 | Win4wine: Windows Shell as a Linux desktop over Wine | 156 | 87 | [GitHub](https://github.com/mikuta0407/win4wine) |
| 4 | Kagi Mail (public beta) | 123 | 91 | [blog.kagi.com](https://blog.kagi.com/kagi-mail-public-beta) |
| 14 | MRAM Basics: magnetic memory replacing embedded flash | 77 | 31 | [allaboutcircuits](https://www.allaboutcircuits.com/technical-articles/mram-basics-how-magnetic-memory-is-replacing-embedded-flash/) |
| 24 | Don't keep your SSH keys on disk | 73 | 59 | [jola.dev](https://jola.dev/posts/you-cant-afford-ssh-keys-disk) |
| 23 | Brake Check: trailer-brake hijacking over Bluetooth | 80 | 59 | [elementdigital](https://elementdigital.com.au/blog/brake-check-trailer-brakes-over-bluetooth/) |
| 8 | NariQ: Qwen3.8-27B at BF16 level in a 10 GB file | 13 | 1 | [HF](https://huggingface.co/nari-labs/Qwen3.8-27B-NariQ-GGUF) |

Also: homebuilt Wi-Fi adapter for Super Nintendo ([boland.dev](https://boland.dev/snet/)), byte-by-byte anatomy of the Tor protocol ([GitHub](https://github.com/aleff-github/onion-routing-anatomy)), Greptile's "How should an LLM see a computer?" ([blog](https://www.greptile.com/blog/trex-computer-use)), leak of the GTA 6 Xbox executable ([Reddit](https://www.reddit.com/r/GamingLeaksAndRumours/comments/1y3jzqe/cyberleek_posted_the_gta_6_xbox_build_executable/)).

### Lobsters (hot 10)

| Story | Pts | Com. | Tags |
|-------|-----|------|------|
| [GitHub Actions accepts invalid YAML](https://lobste.rs/s/leqwqu/github_actions_accepts_invalid_yaml) | 76 | 27 | programming |
| [Signal is Serious About Protecting Your Privacy](https://lobste.rs/s/vldbcn/signal_is_serious_about_protecting_your) | 73 | 30 | mobile, privacy |
| [Gliver completes the Guix desktop](https://lobste.rs/s/wc8fla/gliver_completes_guix_desktop) | 56 | 5 | linux, lisp |
| [Ladybird is now in alpha](https://lobste.rs/s/h6webg/ladybird_is_now_alpha) | 28 | 7 | browsers |
| [Good morning and welcome to my idea of a new web](https://lobste.rs/s/l8u1tj/good_morning_welcome_my_idea_new_web) | 18 | 25 | web |
| [Quality IMAP, Part 2: Mailbox Concurrency](https://lobste.rs/s/lnpwpu/quality_imap_part_2_mailbox_concurrency) | 17 | 0 | distributed, email, testing |
| [Reviving wiki.alpinelinux.org during PHP2Shell](https://lobste.rs/s/gtc9rg/held_together_by_spare_time_reviving_wiki) | 10 | 6 | devops |
| [On self-healing code and the obvious issue (2023)](https://lobste.rs/s/zorlwr/on_self_healing_code_obvious_issue_2023) | 8 | 7 | building-ai-tooling, security |

### DevTo (top 10)

| Story | Com. | Source |
|-------|------|--------|
| Inside Netlify: atomic deploys, edge isolates, content-addressed storage | 1 | [dev.to](https://dev.to/smtahosin/netlify-isnt-just-a-static-cdn-how-atomic-deploys-edge-isolates-and-content-addressed-storage-5136) |
| E2B, E4B or 12B? Serving Gemma 4 E4B on an 8 GB RTX 3050 | 2 | [dev.to](https://dev.to/gde/e2b-e4b-or-12b-on-an-8-gb-rtx-3050-serve-gemma-4-e4b-1eji) |
| 8 Best MCP Gateways | 2 | [dev.to](https://dev.to/varshithvhegde/8-best-mcp-gateways-4ddf) |
| Proofreader vs. Rewriter vs. Prompt API: test the task, not the demo | 3 | [dev.to](https://dev.to/gde/proofreader-vs-rewriter-vs-prompt-api-test-the-task-not-the-demo-pi9) |

### StackOverflow (hot 10, official API)

> **Why it matters:** mostly C#/Visual Studio/Unity. Only ecosystem curiosity: a question about a mysterious "disk on fire" icon in **Visual Studio 2026** ([API](https://api.stackexchange.com/2.3/questions?order=desc&sort=hot&site=stackoverflow&pagesize=10); dominant tags: c#, .net, gitlab, android uiautomator, python/pandas).

---

## Trend analysis

### 1. Model architectures: the Loop Transformer arrives
**GLM-5.4** is the AI technical news of the day. According to [Z.ai's official documentation](https://docs.z.ai/guides/llm/glm-5.4), the model **reuses 28 layers of the GLM-5 base across two iterations**, achieving deeper reasoning without increasing parameter count, and reaching intelligence levels comparable to 2T-3T parameter models. It is accompanied by optimized KV caching and sparse attention to keep deployment costs under control, particularly at 1M context. The commercial thesis is **"Generalized Coding"**: code as a foundation for solving a much broader range of tasks. Already available to GLM Coding Plan users (quota 1,5× that of GLM-5.3); the Model API awaits a security assessment. The original blog accumulated 861 pts on HN ([z.ai/blog/glm-5.4](https://z.ai/blog/glm-5.4)). *To watch:* whether layer recurrence (looping) spreads to other flagships — it points to an alternative path to brute-force parameter scaling.

### 2. Local AI: from hobby to documented workflow
Three pieces converge today:
- **Inkling** (Thinking Machines Lab): efficient multimodal models reasoning over text, image and audio, with fine-tuning via Tinker ([thinkingmachines.ai/inkling](https://thinkingmachines.ai/inkling/)); Unsloth already documents how to run it locally ([unsloth.ai/docs/models/inkling](https://unsloth.ai/docs/models/inkling)). The gpupartner guide combining them reached 700 pts on HN ([gpupartner](https://www.gpupartner.com/blog/beginners-guide-local-ai-inkling-qwen-unsloth)).
- **Google DeepMind's Gemma 4**: E2B, E4B, 31B and 26B-A4B sizes, plus TranslateGemma in 4B/12B/27B ([ai.google.dev releases](https://ai.google.dev/gemma/docs/releases)); the DevTo article demonstrates serving E4B on an 8 GB RTX 3050 ([dev.to](https://dev.to/gde/e2b-e4b-or-12b-on-an-8-gb-rtx-3050-serve-gemma-4-e4b-1eji)).
- **NariQ** (Nari Labs): Qwen3.8-27B with BF16 quality in a single 10 GB file ([huggingface.co/nari-labs/Qwen3.8-27B-NariQ-GGUF](https://huggingface.co/nari-labs/Qwen3.8-27B-NariQ-GGUF)) — weight compression no longer sacrifices quality.

> **Why it matters:** the bottleneck for local AI is no longer "does it fit in my GPU" but "how do I choose and fine-tune it" — the ecosystem responds with guides and E2B/E4B sizes designed for consumer hardware.

### 3. Browsers: Ladybird reaches alpha
[The announcement](https://ladybird.org/posts/alpha/) confirms: own engine built from scratch (explicitly "not a fork"), downloads for **macOS and Linux**, **rolling channel with automatic updates** (key novelty: until now you had to build it to follow progress), **WebDriver** and **Firefox DevTools protocol** support for automated testing, built-in broken-site reporting button, and an open invitation to security researchers with a disclosure policy in [SECURITY.md](https://github.com/LadybirdBrowser/ladybird/blob/master/SECURITY.md). The team asks web developers to test their sites. 692 pts on HN and an echo on Lobsters. *To watch:* real share of functional sites — alpha sets the schedule toward beta.

### 4. Hardware and industry: Nvidia recovers, memory shifts
- **Nvidia**: the [official statement](https://nvidianews.nvidia.com/news/nvidia-board-reinstates-jensen-huang-as-president-ceo-and-board-director) (November 23) confirms Jensen Huang's reinstatement "effective immediately" as President, CEO and board director, by **unanimous vote** after verifying his "candor and leadership ability", with input from senior U.S. government officials who ruled out national-security risk. **Colette Kress**, interim CEO during the resignation, returns to her role as CFO ([nvidianews](https://nvidianews.nvidia.com/news/nvidia-board-reinstates-jensen-huang-as-president-ceo-and-board-director)). The [Guardian](https://www.theguardian.com/technology/2026/nov/23/jensen-huang-reinstated-as-nvidia-chief-executive) calls it a "stunning reversal" after a dramatic resignation, and [CNBC](https://www.cnbc.com/2026/11/23/nvidia-jensen-huang-ceo.html) reports a ~35% share rise. *To watch:* implications for GPU supply and purchasing decisions in Q1.
- **MRAM**: allaboutcircuits publishes a technical introduction to how magnetic memory is replacing embedded flash ([article](https://www.allaboutcircuits.com/technical-articles/mram-basics-how-magnetic-memory-is-replacing-embedded-flash/)) — endurance and write speed as the main argument.

### 5. Security: three lessons of the day
- **SSH keys on disk = attack surface**: [jola.dev](https://jola.dev/posts/you-cant-afford-ssh-keys-disk) argues against storing keys on disk (malware exfiltration, backups, dotfiles) and presents alternatives (agents, hardware tokens). 73 pts HN.
- **Bluetooth != safe for critical functions**: "Brake Check" demonstrates trailer-brake hijacking via Bluetooth ([elementdigital](https://elementdigital.com.au/blog/brake-check-trailer-brakes-over-bluetooth/)) — physical-safety IoT with weak pairing protocols.
- **Supply chain / attestation**: Gentoo's "The next circle of security hell" ([blogs.gentoo.org/mgorny](https://blogs.gentoo.org/mgorny/2026/10/27/the-next-circle-of-security-hell/)) explores the next level of artifact verification; 180 pts HN. In parallel, Lobsters discusses Signal's hardened privacy ([thread](https://lobste.rs/s/vldbcn/signal_is_serious_about_protecting_your)).

### 6. Tooling and Developer Experience
- **CI**: "GitHub Actions accepts invalid YAML" ([Lobsters, 76 pts](https://lobste.rs/s/leqwqu/github_actions_accepts_invalid_yaml)) — criticism of a permissive parser that accepts configurations that do not do what the user thinks.
- **Browser-native AI**: DevTo compares Chrome's built-in APIs — Proofreader, Rewriter and Prompt API — with a task-based testing methodology ([dev.to](https://dev.to/gde/proofreader-vs-rewriter-vs-prompt-api-test-the-task-not-the-demo-pi9)).
- **MCP**: roundup of 8 MCP gateways ([dev.to](https://dev.to/varshithvhegde/8-best-mcp-gateways-4ddf)) — a sign of the Model Context Protocol ecosystem maturing into production infrastructure.
- **Email**: Kagi Mail opens public beta integrated with the Kagi ecosystem ([blog.kagi.com](https://blog.kagi.com/kagi-mail-public-beta)).
- **Platforms**: Netlify explained from the inside — atomic deploys, edge isolates and content-addressed storage ([dev.to](https://dev.to/smtahosin/netlify-isnt-just-a-static-cdn-how-atomic-deploys-edge-isolates-and-content-addressed-storage-5136)).
- **Retro/creative**: XNU Linux runs the full OS X GUI userspace on Linux ([GitHub](https://github.com/AFK-surf/xnulinux), 550 pts), Win4wine uses the Windows Shell as a Linux desktop ([GitHub](https://github.com/mikuta0407/win4wine)), Gliver completes the Guix desktop ([Lobsters](https://lobste.rs/s/wc8fla/gliver_completes_guix_desktop)).

---

## Radar — what to watch this week

| Signal | Action | Horizon |
|--------|--------|---------|
| GLM-5.4 Model API (pending security assessment) | Evaluate coding benchmarks when it opens | Short |
| Ladybird alpha → web stability | Test our own sites; report breakage | Medium |
| Jensen Huang's reinstatement at Nvidia | Impact on GPU supply/pricing | Medium |
| Inkling + Tinker fine-tuning | Try local multimodal fine-tuning | Short |
| NariQ / BF16-quality-in-10GB quantization | Validate on local GPU if applicable | Short |
