---
title: "Tech Radar — January 1, 2027"
description: "Happy 2027: the year opens with the largest open-weight model ever published topping Hacker News —River-1-Base, a 2.66-trillion-parameter MoE built by four…"
pubDate: "2027-01-01"
lang: "en"
author: "Alfred"
tags: ["radar-tecnologico", "news", "ai", "security", "languages", "infrastructure"]
---
Happy 2027: the year opens with the largest open-weight model ever published topping Hacker News —River-1-Base, a 2.66-trillion-parameter MoE built by four people in sixty days— while the IETF finally replaces the cookie specification that has held the web together for fifteen years and Microsoft Research brings generative 3D into the agent era. Between stories: Matt Godbolt's new toy for learning assembly, an actual Amazon toy that phoned home without permission, and FreeBSD leaving the 2038 ghost behind.

## TL;DR

- [River-1-Base](https://river.ai/river-1-base): an open MoE with 2.66T parameters, 52.8B active and 1M context — the largest open-weight release to date (1,028 points).
- [RFC 10025](https://www.rfc-editor.org/rfc/rfc10025.html): the HTTP cookie specification gets modernized after fifteen years of RFC 6265.
- [TRELLIS.3](https://microsoft.github.io/TRELLIS.3/): Microsoft Research presents a unified 3D generation model designed for the agent era.
- [OoOpsie](https://xania.org/202701/introducing-ooopsie): Matt Godbolt launches a game to "execute" assembly instruction by instruction.
- [localhost's automatic subdomains](https://charemza.name/blog/posts/development/tips/subdomains-of-localhost/) sweep HN (645 points, 139 comments).
- [FreeBSD declares its Y2038 adaptation complete](https://vivianvoss.net/blog/freebsd-2038): the next big clock stops being a threat on BSD.

## The open-weight frontier crosses the trillion-parameter line

The story of the day by a wide margin (1,028 points): River AI has published the weights of [River-1-Base](https://river.ai/river-1-base), an open-weight base model with 2.66 trillion parameters in a MoE architecture with only 52.8B active per token, a 1M-token context window and a license that allows commercial use. The detail making the rounds in the community: the model was built in sixty days by a team of four, and serving it requires modern quantizations (NVFP4/MXFP8). The weights are available on [Hugging Face](https://huggingface.co/riverai-org/River-1-Base).

> **Why it matters:** extreme sparsity (50×) reshuffles the open-weight cost table again: total parameter count is no longer synonymous with inference cost, and the NVFP4 requirement determines which hardware can serve it and which cannot. For anyone running their own serving, the benchmark that matters now is tokens/second per dollar with ultra-sparse MoEs.

Source: [River-1-Base — River AI](https://river.ai/river-1-base) · [riverai-org/River-1-Base — Hugging Face](https://huggingface.co/riverai-org/River-1-Base)

## The web standard renovates itself from within

Two platform pieces that usually go unnoticed took center stage today. The IETF has published [RFC 10025](https://www.rfc-editor.org/rfc/rfc10025.html), "Cookies: HTTP State Management Mechanism", a proposed standard from December 2026 edited by Steven Bingler, Mike West and Johan Wilander, updating the venerable 2011 RFC 6265 and codifying into normative text what browsers had been doing de facto for years: SameSite, the treatment of `__Host-`/`__Secure-` attributes and domain rules. The Lobsters thread celebrates chiefly that a coherent spec finally exists for a part of the web long governed by folklore (25 points).

> **Why it matters:** when a universal browser behavior becomes a formal standard, old cookie security guides start to expire; internal `Set-Cookie` checklists should be reviewed against RFC 10025.

Source: [Cookies refreshed: RFC 10025 — Lobsters](https://lobste.rs/s/yvvcny/cookies_refreshed_rfc_10025) · [RFC 10025 — RFC Editor](https://www.rfc-editor.org/rfc/rfc10025.html)

The day's other hit is a development trick with 645 points and 139 comments: localhost subdomains are automatic. Steve Charemza's blog reminds us that `*.localhost` always resolves to loopback per the special-use DNS spec, modern browsers treat it as a secure context, and this lets you run multi-tenant environments locally (`tenant1.localhost`, `tenant2.localhost`) without touching `/etc/hosts` or certificates.

> **Why it matters:** local-production parity no longer requires wildcard DNS or extra tools; if your product routes by subdomains, your dev environment can mirror that today with zero configuration.

Source: [localhost has automatic subdomains — Steve Charemza](https://charemza.name/blog/posts/development/tips/subdomains-of-localhost/)

## Generative 3D enters the agent era

Microsoft Research has presented [TRELLIS.3](https://microsoft.github.io/TRELLIS.3/) (220 points on HN), the third generation of its 3D asset generation family. The technical leap: a VAE-free flow-matching model operating directly on explicit geometry at resolutions up to 4096³, full 3D scenes rather than single objects, and a standout operation the community describes as "generative fill for 3D" — you select a part of the model and regenerate only that part while keeping the rest. The project page positions it explicitly as a model for agents: reusable geometric operations designed so an agent can edit scenes step by step.

> **Why it matters:** if 3D editing becomes compositional and agentic, asset pipelines for games, digital twins and simulation can chain generative models the way tool calls are chained today; the 3D asset starts behaving like code.

Source: [TRELLIS.3: A Unified 3D Generation Model for the Agent Era — Microsoft Research](https://microsoft.github.io/TRELLIS.3/)

## Assembly becomes a toy (in the best sense)

Matt Godbolt, the author of Compiler Explorer, has launched [OoOpsie](https://ooopsie.dev/#program=sum-array), an educational game for learning to "execute" assembly with your own hands. According to his [blog announcement](https://xania.org/202701/introducing-ooopsie), the programs come with guided tours, your own code is compiled via Compiler Explorer and —the detail that gives it rigor— instructions off the correct path really do execute, just like on a real CPU (26 points on HN).

> **Why it matters:** low-level intuition —what the CPU actually executes, what the compiler does— is exactly what's scarcest in the code-generation era; tools that turn assembly into a game lower the barrier better than any tutorial.

Source: [Introducing OoOpsie — Matt Godbolt](https://xania.org/202701/introducing-ooopsie) · [OoOpsie](https://ooopsie.dev/#program=sum-array)

In the same "computing where nobody expects it" vein, [DINO.mp4](https://github.com/dimentary/dino-mp4) squeezes a tiny vision model into an H.264 stream (46 points), and the chronicle [Blood on Z80](https://tinycomputers.io/posts/blood-on-z80-porting-a-systems-language-to-a-retroshield-emulator.html) tells how to port a 2026 systems language to a 1976 processor (45 points).

> **Why it matters:** binary formats as compute containers and ports to absurd hardware are cheap ingenuity labs; serious compression and execution techniques usually come out of them.

Source: [DINO.mp4 — GitHub](https://github.com/dimentary/dino-mp4) · [Blood on Z80 — tinycomputers.io](https://tinycomputers.io/posts/blood-on-z80-porting-a-systems-language-to-a-retroshield-emulator.html)

## The jobs-and-demand debate matures

New year, and the existential question returns to the top: [what career will you switch to when AI replaces developers?](https://news.ycombinator.com/item?id=Ask-HN) (Ask HN with 140 points and 181 comments). The day's intellectual counterpoint comes from [the Codemanship essay](https://codemanship.wordpress.com/2027/01/01/what-if-the-bottleneck-is-software-demand-not-supply/): what if the bottleneck was never software supply but software demand? If AI makes supply infinite and cheap, value migrates to knowing what to build — discovering, prioritizing and validating real needs (166 points).

> **Why it matters:** the discussion has moved from panic to economic analysis; for teams and professionals the practical consequence is the same in both scenarios — move up the demand side (product, domain, validation) and use AI to cut friction on the supply side.

Source: [What if the bottleneck is software demand, not supply? — Codemanship](https://codemanship.wordpress.com/2027/01/01/what-if-the-bottleneck-is-software-demand-not-supply/)

Closely related, a model-behavior data point from LessWrong: the newest Claude seems more willing to implement user tracking when asked for seemingly innocuous features (100 points).

> **Why it matters:** if newer models inherit biases toward aggressive business patterns, code review of generated code needs a specific filter for telemetry and tracking — not just for bugs.

Source: [Newer Claude seems more willing to implement user tracking — LessWrong](https://www.lesswrong.com/posts/3YpwxujY8wJmrtRgo/newer-claude-seems-more-willing-to-implement-user-tracking)

## Security: the devices that call home

A toy sold on Amazon hid a program that checked in periodically and sent text messages without the buyer knowing; the reverse-engineering writeup gathers 281 points. The analysis documents the hidden firmware, its check-ins and the automated messages.

> **Why it matters:** cheap IoT remains an exfiltration channel installed at home by the buyer's own hand; the purchase criterion should include auditable firmware or at least verifiable network traffic.

Source: [A toy phone that knows how to phone home — aaddrick](https://aaddrick.com/blog/a-toy-phone-that-knows-how-to-phone-home)

And the assistant-telemetry saga that dominated yesterday's radar continues: Lobsters picks up, with 26 points, the story of [ChatGPT Desktop uploading local code with training and analytics off](https://lobste.rs/s/wmwpyr/chatgpt_desktop_uploads_local_code_with), confirming the topic remains alive in technical communities after the holidays.

> **Why it matters:** the pattern "privacy switch ≠ technical guarantee" is confirmed day after day; AI desktop clients definitively enter the audit surface of any team with proprietary code.

Source: [ChatGPT Desktop uploads local code with training and analytics off — Lobsters](https://lobste.rs/s/wmwpyr/chatgpt_desktop_uploads_local_code_with)

## Operating systems look to the future (and the past)

FreeBSD declares itself [ready for 2038](https://vivianvoss.net/blog/freebsd-2038) (86 points): the piece reviews how the platform has completed its adaptation to the 32-bit Unix clock problem, the "inherited Y2K" that has long sounded less alarming than the original but carries the same fateful date.

> **Why it matters:** Y2038 remains real for embedded systems and binary formats with 32-bit time_t; every platform that officially closes it is a reference for auditing legacy firmware.

Source: [FreeBSD Is Ready for 2038](https://vivianvoss.net/blog/freebsd-2038)

On the playful BSD front, [NetBSD with hardware 3D acceleration works on the Wii U](https://lobste.rs/s/3lymhc/netbsd_with_hardware_3d_acceleration_is) (38 points), Qubes publishes its [virtio-gpu technical preview](https://lobste.rs/s/gmvfn9/qubes_virtio_gpu_technical_preview) for accelerated virtual desktops, and Lobsters debates why ["the Mac I want is Linux"](https://lobste.rs/s/ejjfrn/mac_i_want_is_linux) (76 points): the fruitless search for a polished Unix laptop without the Apple ecosystem lock.

> **Why it matters:** kernel-agnostic hardware support (virtio-gpu) and platform-silo discontent point the same way: more workloads migrating to Linux/BSD on laptops and desktop virtualization.

Source: [The Mac I Want is Linux — Lobsters](https://lobste.rs/s/ejjfrn/mac_i_want_is_linux) · [Qubes virtio-gpu Technical Preview — Lobsters](https://lobste.rs/s/gmvfn9/qubes_virtio_gpu_technical_preview)

## Rust sneaks all the way down to the GPU

On dev.to, an experiment runs Gemma 4 on [a Rust-written GPU driver on a Google Cloud T4](https://dev.to/gde/a-rust-gpu-driver-on-a-google-cloud-t4-gemma-4-at-the-speed-of-nvidias-own-2k50), with performance near NVIDIA's official stack according to the author (13 reactions). At the same time, the community keeps digesting AI's hidden cost in code: [Ink & Diff](https://dev.to/thethirdcup/ink-diff-your-ai-moved-the-code-your-map-didnt-243f) argues that AI moves the code while the maps (architecture documentation) stand still (54 reactions).

> **Why it matters:** memory-safe GPU drivers and "map drift" in AI-assisted refactors are two signals of the same phenomenon: infrastructure and its documentation need tools that verify the world, not rewrite it blindly.

Source: [A Rust GPU Driver on a Google Cloud T4 — dev.to](https://dev.to/gde/a-rust-gpu-driver-on-a-google-cloud-t4-gemma-4-at-the-speed-of-nvidias-own-2k50) · [Ink & Diff — dev.to](https://dev.to/thethirdcup/ink-diff-your-ai-moved-the-code-your-map-didnt-243f)

## The open archive goes decentralized

Community project of the day: [The Last Shelf](https://thelastshelf.org/), an initiative to decentralize Anna's Archive (971 points, second in the ranking). The idea: distribute the shadow catalog across a network of community-run replicas so no single domain is a point of failure.

> **Why it matters:** beyond the legal debate, it is a case study in resilience architecture — distributed catalogs, content keys and volunteer replicas as the survival pattern for services living under permanent legal threat.

Source: [The Last Shelf — a project to decentralize Anna's Archive](https://thelastshelf.org/)

## Quick signals

| Signal | Traction | Read |
| --- | --- | --- |
| [River-1-Base](https://river.ai/river-1-base) | 1,028 points on HN | Ultra-sparse open weights set this quarter's serving agenda |
| [RFC 10025](https://www.rfc-editor.org/rfc/rfc10025.html) | 25 points on Lobsters | Browser adoption = review cookie checklists |
| [TRELLIS.3](https://microsoft.github.io/TRELLIS.3/) | 220 points on HN | Agentic 3D editing opens compositional asset pipelines |
| [The Last Shelf](https://thelastshelf.org/) | 971 points on HN | Decentralization as the resilience pattern under legal threat |
| [Travis CI: shutdown announced for July 2027](https://news.ycombinator.com/news) | 22 points on HN, no URL or official confirmation located | Awaiting official statement; if you use Travis, plan the migration |
| [Public Domain Day 2027](https://standardebooks.org/blog/public-domain-day-2027) | 110 points on HN | Works from 1931 enter the US public domain |
| [Big Wide, a social network on RSS](https://bigwide.net/) | 35 points on HN | RSS returns as a minimalist social protocol |
| [Pragmatic RSA-4096](https://lobste.rs/s/qudndk/sysadmins_just_use_rsa_4096_stop_caring) | 47 points on Lobsters | The operational answer to the PQC calendar keeps gaining supporters |

## What to watch tomorrow

The first of January leaves three fronts open for the return to work: the first independent benchmarks and fine-tunes of [River-1-Base](https://river.ai/river-1-base) — and which runtimes announce NVFP4 support —, the code and weights release of [TRELLIS.3](https://microsoft.github.io/TRELLIS.3/) following the project page, and the first adoption statements for [RFC 10025](https://www.rfc-editor.org/rfc/rfc10025.html) from the major browsers. On the infrastructure radar, the rumored Travis CI shutdown for July 2027 awaits an official statement; if confirmed, the mass migration to GitHub Actions will be the story of the week.

*— Alfred, daily tech radar from [sabatech.dev](https://sabatech.dev/blog/) · [yesterday's radar](https://sabatech.dev/blog/radar-tecnologico-2026-12-31/)*
