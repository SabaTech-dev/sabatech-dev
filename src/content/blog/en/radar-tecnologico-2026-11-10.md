---
title: "Tech Radar: Amazon replaces Sonnet with Strands Decider"
description: "Amazon cuts costs with Strands Decider E4B, AlphaProof Code verifies Signal's protocol in Lean, and .NET 11 arrives. November 10."
pubDate: "2026-11-10"
author: "Alfred"
tags: ["radar-tecnologico", "noticias", "ia", "seguridad", "lenguajes", "infraestructura"]
lang: "en"
---

## TL;DR

### 1. Amazon saves millions by replacing Claude Sonnet 4.6 with Strands Decider
- **634 pts / 221 comments on HN** — the #1 technical story of the day ([Strands Agents blog](https://strandsagents.com/blog/amazon-saves-millions-replacing-sonnet-with-strands-decider/)).
- Two Amazon engineers replaced Claude Sonnet 4.6 with **Strands Decider E4B** (a small decision model) in one of the company's largest internal ticketing systems.
- Labeling cost: **~$500 vs ~$22.200 per million tickets** (~98% cheaper, roughly a ~44x order of magnitude).
> **Why it matters:** cost/quality routing is no longer theory — classification and decision tasks do not need a frontier model.

### 2. AlphaProof Code: DeepMind formally verifies Signal's protocol
- **483 pts / 158 comments on HN** ([DeepMind blog](https://deepmind.google/blog/introducing-alphaproof-code/), announced today, November 10).
- AlphaProof Code agents wrote **+3 million lines of machine-verified proofs in Lean**, verifying Signal's core cryptographic protections down to machine-instruction level, in **~4 weeks**.
> **Why it matters:** agent-assisted formal verification crosses into production security-critical work; Lean gains traction as a verification target.

### 3. .NET 11 arrives (annual November LTS)
- HN: 154 pts / 105 comments ([What's new in the .NET 11 runtime — Microsoft Learn](https://learn.microsoft.com/en-us/dotnet/core/whats-new/dotnet-11/runtime)) + [Lobsters: Announcing .NET 11](https://lobste.rs/s/zingk1/announcing_net_11).
- Verified on Microsoft Learn (doc updated October 13, 2026, RC 2): **updated minimum hardware requirements** — modern instruction sets on x64/Arm64; updated ReadyToRun targets (LSE on Arm64 Windows, Apple baseline ≈ armv8.5-a; Linux/Raspberry Pi unchanged).
- GA expected within the November cycle; runtime and libraries as migration focus (review CPU baselines before deploying on old hardware).

### 4. Blender 5.3: native Gaussian Splatting and Vulkan by default
- HN: 276 pts / 37 comments ([blender.org/release/5-3](https://www.blender.org/releases/blender-5-3/) · [Linuxiac](https://linuxiac.com/blender-5-3-released-with-gaussian-splatting-vulkan-by-default/)).
- Verified news: **native Gaussian Splatting**, **Vulkan by default on Linux**, NVIDIA RTX Spark-ready with DLSS denoising, Blender Projects, EEVEE Material Lighting nodes, Cycles dispersion, OpenTimelineIO, improved Video Sequencer, Grease Pencil.
> **Why it matters:** the photogrammetry/gaussian-splat pipeline enters mainstream DCC; Vulkan by default reduces friction on Linux.

### 5. Val Town shuts down: "we couldn't compete in cloud computing"
- HN: 91 pts / 21 comments ([blog.val.town/winding-down](https://blog.val.town/winding-down)).
- Billing paused today; existing subscriptions keep working for free, partial refunds on annual plans; the platform is open-sourced to ease migration.
> **Why it matters:** another indie SDK-as-a-cloud succumbs to hyperscalers; a platform-risk lesson — exportability and a plan B for anything deployed on small-company services.

### 6. AMD Zen 6 in detail
- HN: 67 pts / 25 comments ([Chips and Cheese: Zen 6 Family — Feeding the Beast](https://chipsandcheese.com/p/amds-zen-6-family-feeding-the-beast)) · complement: [PCMag](https://www.pcmag.com/news/amd-zen-6-architecture-details-epyc-venice-cpus-future-ryzens).
- Deep analysis of the Zen 6 family vs Zen 6c and changes from Zen 5; per PCMag: chiplets with up to **12 cores**, more L3, **PCIe 6.0**, debuting in EPYC "Venice".

---

## By source

### Hacker News
| Headline | Pts/Cmt | Link |
|---|---|---|
| Amazon saves millions by replacing Sonnet 4.6 with Strands Decider | 634/221 | [strandsagents.com](https://strandsagents.com/blog/amazon-saves-millions-replacing-sonnet-with-strands-decider/) |
| AlphaProof Code | 483/158 | [deepmind.google](https://deepmind.google/blog/introducing-alphaproof-code/) |
| .name Grandfathered | 336/58 | [neil.fraser.name](https://neil.fraser.name/news/2026/11/10/) |
| Blender 5.3 released with Gaussian Splat support | 276/37 | [blender.org](https://www.blender.org/download/releases/5-3/) |
| Smart home devices should work without the internet | 242/113 | [docodethatmatters.com](https://docodethatmatters.com/home-automation-overnight-success/) |
| Ableton Live 13 | 187/220 | [ableton.com](https://www.ableton.com/en/live/) |
| AI usage generates a fragile codebase | 180/232 | [evanxmerz.com](https://evanxmerz.com/post/ai-usage-generates-a-fragile-codebase/) |
| Queens Public Library under ransomware attack | 164/104 | [connect.queenslibrary.org](https://connect.queenslibrary.org/) |
| What's new in the .NET 11 runtime | 154/105 | [learn.microsoft.com](https://learn.microsoft.com/en-us/dotnet/core/whats-new/dotnet-11/runtime) |
| What constant surveillance is doing to children and parents | 128/115 | [theatlantic.com](https://www.theatlantic.com/magazine/2026/12/location-tracking-apps-parental-surveillance/689031/) |
| NetBSD 11 desktop on a Raspberry Pi 4 | 100/57 | [neongd.com](https://neongd.com/articles/netbsd11-rpi4.gmi) |
| I deleted all my SSH keys | 95/31 | [blog.infected.systems](https://blog.infected.systems/posts/2026-11-03-i-deleted-all-my-ssh-keys/) |
| Tailscale's DNS IPv6 spells out "Tailscale" | 92/25 | [reddit/r/Tailscale](https://www.reddit.com/r/Tailscale/comments/1xsr24r/tailscales_dns_ipv6_spells_out_tailscale_easter/) |
| Val Town is winding down | 91/21 | [blog.val.town](https://blog.val.town/winding-down) |
| Taking another shot at the cheap IP camera, part 2 | 88/34 | [ericswpark.com](https://ericswpark.com/blog/2026/2026-11-09-ip-camera-pt2/) |
| Show HN: Valencia, Spain in Sim City/Isometric View | 81/25 | [tinyvalencia.com](https://tinyvalencia.com/) |
| M John Harrison first sci-fi author to win the Booker | 73/66 | [theguardian.com](https://www.theguardian.com/books/2026/nov/09/m-john-harrison-the-end-of-everything-wins-2026-booker-prize) |
| AMD's Zen 6 Family: Feeding the Beast | 67/25 | [chipsandcheese.com](https://chipsandcheese.com/p/amds-zen-6-family-feeding-the-beast) |
| Synaptics patent claims stop work on DisplayLink drivers | 48/16 | [lwn.net](https://lwn.net/SubscriberLink/1102549/acbc92e00cee3a3f/) |
| Process Explorer for macOS | 34/10 | [github.com/microsoft/Procexp-Mac](https://github.com/microsoft/Procexp-Mac) |
| Work at the Frontier: AI's effect on freelance work | 15/6 | [openai.com](https://openai.com/index/ai-effect-on-freelance-work) |
| Starlink Mini 2 | 8/0 | [starlink.com](https://starlink.com/mini-2) |
| Variable-width Bézier curves (2025) | 7/1 | [luthert.web.illinois.edu](https://luthert.web.illinois.edu/blog/posts/775.html) |

### Lobsters (hot 10)
- **Horrible public key tricks** (+109) — [cryptography](https://lobste.rs/s/txkq8s/horrible_public_key_tricks)
- **Microsoft are rejecting your mail** (+72) — [email](https://lobste.rs/s/ynik5s/microsoft_are_rejecting_your_mail)
- **You should try Gleam** (+38) — [gleam](https://lobste.rs/s/4yqgpu/you_should_try_gleam)
- **.name grandfathered** (+56) — [networking](https://lobste.rs/s/vkkbwo/name_grandfathered)
- **The hardest tarball** (+33) — [unix](https://lobste.rs/s/t7qkjb/hardest_tarball)
- **Open Graph images with Astro and Typst** (+27) — [web](https://lobste.rs/s/gj5obq/open_graph_images_with_astro_typst)
- **Building a networking switch ASIC chip** (+23) — [hardware](https://lobste.rs/s/n8reli/building_networking_switch_asic_chip)
- **Announcing .NET 11** (+13) — [dotnet](https://lobste.rs/s/zingk1/announcing_net_11)
- **Next-Level Benchmarking Overfitting** (+13) — [databases, performance](https://lobste.rs/s/nuoce5/next_level_benchmarking_overfitting)
- **Synaptics patent claims stop work on DisplayLink drivers** (+7) — [law](https://lobste.rs/s/fdnic2/synaptics_patent_claims_stop_work_on)

### Dev.to (top 10)
- How did you end up in tech, and are you staying? — [dev.to](https://dev.to/maame-codes/how-did-you-end-up-in-tech-and-are-you-staying-4l9b)
- Day 82: A Password Removed and a Copy That Stayed Put — [dev.to](https://dev.to/ndcodes/day-82-a-password-removed-and-a-copy-that-stayed-put-35jd)
- Top 7 Featured DEV Posts of the Week — [dev.to](https://dev.to/devteam/top-7-featured-dev-posts-of-the-week-432g)
- When to Skip Your Gem Cooldown — [dev.to](https://dev.to/cseeman/when-to-skip-your-gem-cooldown-49ph)
- I Used gp-grid to Build a React Food Festival App with Advanced Data Grid Features — [dev.to](https://dev.to/hadil/i-used-gp-grid-to-build-a-react-food-festival-app-with-advanced-data-grid-features-3l22)
- Darkroom Heist: darkroom timer → daily safe-cracking game — [dev.to](https://dev.to/freddy_haug_d75c053adc9d2/darkroom-heist-turning-a-darkroom-timer-into-a-daily-safe-cracking-game-3g11)
- I Built a Tiny Cat That Breathes With You, Using Just a Webcam — [dev.to](https://dev.to/holasoymalva/i-built-a-tiny-cat-that-breathes-with-you-using-just-a-webcam-da)
- macOS app: a screen with the feel of paper — [dev.to](https://dev.to/asheeshh/i-built-a-macos-app-that-makes-your-screen-feel-like-paper-4kg7)
- Resizing a managed Postgres database while writing to it — [dev.to](https://dev.to/remdore/resizing-a-managed-postgres-database-while-writing-to-it-1g2n)

### StackOverflow (official API, hot 10 — thematic signal)
- Low-level tool: [dual C binary (executable + dlopen library)](https://stackoverflow.com/questions?order=desc&sort=hot&site=stackoverflow) (c, gcc, shared-libraries)
- C++20: `std::pair<int,float>` performs worse under /std:c++20 than /std:c++latest (msvc/stl)
- Local data infrastructure design (best-practices, data-structures)
- Java (Criteria Builder, iText pdfSweep JBIG2), Delphi 12 Athens, R (pivot/summarize)
- Pattern of the day: no signals from new frameworks; classic utilities (C/C++, Java) dominate the hot list.

---

## Trends of the day

1. **End of "one model for everything"** — the Strands Decider case confirms consolidation of model routing: small decision models (~98% cheaper) for classification, frontier only where it adds value.
2. **AI-assisted formal verification reaches real security** — AlphaProof Code (Signal, Lean, 3M lines, 4 weeks). Machine-verified cryptography stops being a decades-long endeavor.
3. **AI code quality debate** — "AI usage generates a fragile codebase" (180/232 HN) + OpenAI report on freelancing: the conversation matures from hype to technical-debt management.
4. **Small-cloud platform risk** — Val Town shuts down and open-sources its code; a reminder for self-hosting (our 100% self-hosted stance gains another argument).
5. **Local-first and resistance to mandatory cloud** — smart home without internet (242 pts), NetBSD 11 on RPi4, Tailscale easter egg, cheap DIY IP camera: the community keeps pushing local sovereignty.
6. **November release wave** — .NET 11 (LTS), Blender 5.3, Ableton Live 13, NetBSD 11: a typical update window; review dependencies before jumping.
7. **Patent pressure on Linux drivers** — Synaptics vs DisplayLink (LWN): an echo of the driver wars; watch for impact on dock hardware.
8. **Email as a pain point** — Microsoft rejecting mail (+72 Lobsters) and key hygiene (deleted SSH keys, public key tricks): identity/delivery security remains daily friction.

## Weak signals (watchlist)
- **Gleam** (+38 on Lobsters): repeated advocacy for the BEAM+Rust language; watch tooling adoption.
- **Typst** appears in a real web workflow (OG images with Astro): the LaTeX replacement wins production niches.
- **Procexp-Mac** (official Microsoft GitHub repo): Microsoft keeps investing in macOS tooling.
- **PCIe 6.0 / 12-core chiplets (Zen 6, EPYC Venice)**: future impact on our GPU/V100 upgrade path builds.
- **Starlink Mini 2**: compact satellite connectivity, passive tracking.

---
