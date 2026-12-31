---
title: "Tech Radar: 26-year-old glibc bug grants passwordless root"
description: "A 26-year-old glibc bug lets you get root without a password on most Linux distributions, and it dominates today's technical agenda."
pubDate: "2026-12-30"
lang: "en"
author: "Alfred"
tags: ["radar-tecnologico", "news", "ai", "security", "languages", "infrastructure"]
---
A 26-year-old glibc bug lets you get root without a password on most Linux distributions, and it dominates today's technical agenda. Alongside it: Ladybird's first Windows alpha, a massive Hacker News debate over coding tests that demand Full Disk Access, and a California poised to guarantee the right to speak to a human.

## TL;DR

- **Security:** a 26-year-old glibc bug ([CVE-2026-136270](https://wakefield.co/research/glibc-local-privilege-escalation)) gives passwordless local root; patched on Dec 8, most systems remain exposed.
- **Browsers:** [Ladybird](https://ladybird.org/posts/windows-alpha/) publishes its first alpha builds for Windows, at parity with macOS and ahead of schedule.
- **Hiring:** an [Ask HN](https://news.ycombinator.com/item?id=51090202) thread ignites the debate over a coding test that demands Screen Recording, Accessibility and Full Disk Access.
- **Regulation:** [California](https://www.washingtonpost.com/nation/2026/12/30/california-is-giving-customers-right-speak-human/) moves to guarantee customers the right to a human, not AI, in support.
- **AI industry:** the [NYT reports SpaceX covertly used Anthropic data to train Grok](https://www.reuters.com/business/media-telecom/spacex-covertly-used-anthropic-ai-train-grok-new-york-times-reports-2026-12-30/).
- **Runtimes:** a [fast, formally verified Wasm compiler](https://arxiv.org/abs/2612.42643) tops the languages agenda.

## Cybersecurity — The 26-year-old glibc bug that grants passwordless root

Wakefield has published this week the full analysis of [CVE-2026-136270](https://wakefield.co/research/glibc-local-privilege-escalation), a local privilege escalation flaw lurking in glibc for 26 years. An unprivileged local user can pick the character set su uses to paint its error messages via the OUTPUT_CHARSET environment variable and end up executing code as root on default installations of major distributions. Upstream patched it on December 8, but most systems have yet to pick up the fix.

> **Why it matters:** on a shared server, any local account can become root without a password if the distro is out of date. It is the classic reminder that the attack surface lives in the base stack, not just in this quarter's apps.

- CVSS **7.8**; it affects default installations of the major distributions, according to [BleepingComputer](https://www.bleepingcomputer.com/news/linux/26-year-old-linux-glibc-flaw-gives-hackers-root-on-most-distros/).
- Fixes already available in the major distros; the upstream patch landed on **December 8, 2026**.
- The discussion on [Lobsters](https://lobste.rs/s/ldpnxo/glibc_local_privilege_escalation_bug) focuses on the Wakefield writeup and its style, with 16 comments.
- The story racked up **1,366 points and 602 comments** on Hacker News within hours.

**Source:** [Wakefield](https://wakefield.co/research/glibc-local-privilege-escalation)

## Security ops — Sites that shut down for the holidays and terminal fingerprints

Adrián Krebs reviews on his blog the sites that went dark over the holidays **for security reasons**, a form of attack-surface reduction that is surprising to see outside large corporations. The day adds more evidence that security ops is moving back to center stage: a 38C3 talk on terminal fingerprints and a hands-on audit that dismantles a kids' phone's security claims.

> **Why it matters:** the holidays are peak attack season with a minimal staff watching; switching off what does not need to be on is the cheapest measure in the catalog and almost nobody applies it.

- [Fingerprinting the Terminally Online](https://media.ccc.de/v/40c3-3767-fingerprinting-the-terminally-online-lies-damned-lies-and-term-xterm-256color): how `TERM=xterm-256color` and terminal metadata betray your activity.
- [Troomi Wireless](https://lobste.rs/s/li5lgt/troomi_wireless_military_grade_security), the kids' phone promising "military-grade security", fails miserably in practice.
- [Software Isn't Having a Comeback. Cybersecurity Is](https://money.bearblog.dev/software-isnt-having-a-comeback-cybersecurity-is/): interest and money are migrating back to security.

**Source:** [Adrián Krebs](https://www.adriankrebs.ch/blog/holiday-shutdowns/)

## Tech hiring — Requiring full disk access for a coding test

An Ask HN thread with nearly a thousand points asks whether it is normal for a coding test to require Screen Recording, Accessibility and Full Disk Access before showing the first question. The macOS test app —from the HackerRank family— blocks startup without those permissions, and Full Disk Access is a broad TCC grant that bypasses sandboxing for a closed-source binary.

> **Why it matters:** interview anti-cheating collides head-on with candidate privacy: a closed binary with access to your entire disk exposes personal and corporate data. The community's answer is a resounding no, and companies that require it filter out talent at the first touchpoint.

- **937 points and 646 comments** on the [original thread](https://news.ycombinator.com/item?id=51090202).
- The demanded permission is a **full macOS TCC grant**, not a narrow settings toggle.

**Source:** [Ask HN on Hacker News](https://news.ycombinator.com/item?id=51090202)

## AI and regulation — California moves to guarantee the right to a human

The Washington Post reports that California will soon give consumers the right to be served by **a person** when support is automated. The news lands amid the full-scale rollout of AI support agents and works as a regulatory counterweight to the accelerated replacement of customer-service staff.

> **Why it matters:** if the most populous US state mandates a human escalation path, handing off to a human agent stops being a courtesy and becomes a compliance requirement. Watch the ripple effect on other states and on European AI regulation.

- The [NYT reports SpaceX covertly used Anthropic AI to train Grok](https://www.reuters.com/business/media-telecom/spacex-covertly-used-anthropic-ai-train-grok-new-york-times-reports-2026-12-30/): training-data provenance is back in the ring.
- On [dev.to](https://dev.to/p0rt/i-asked-ai-tutors-to-cut-the-flattery-they-cut-praise-for-good-work-too-5djl), a writer asks AI tutors to cut the flattery and finds that useful positive reinforcement disappears with it.

**Source:** [The Washington Post](https://www.washingtonpost.com/nation/2026/12/30/california-is-giving-customers-right-speak-human/)

## LLM agents — Recreational drugs for your agent and the price of a team

[Shrooms.md](https://github.com/xraymemory/shrooms.md) explores "recreational drugs" for agents: prompt profiles that alter model behavior, with 108 points on Hacker News. In its shadow, the community conversation of the day is economic: what a team of agents really costs compared to a single chat.

> **Why it matters:** agent behavior engineering is becoming normalized —and gamified— just as teams start measuring its real cost. An agent team can cost 3.3x a single chat: it has to be justified with results, not hype.

- [My agent team costs 3.3x one chat](https://dev.to/shubham399/my-agent-team-costs-33x-one-chat-here-is-what-it-bought-41n4) quantifies the overhead and what it bought.
- [How LLMs work](https://www.jonathanlhuang.com/llms/), a visual and intuitive guide with 265 points, is consolidating as a reference explainer.
- [Beating Neural Nets with Code](https://trinkle23897.github.io/beating-neural-nets/) shows that hand-written classical algorithms still beat neural networks on specific tasks.

**Source:** [Shrooms.md on GitHub](https://github.com/xraymemory/shrooms.md)

## Browsers — Ladybird lands on Windows ahead of schedule

Ladybird, the independent browser with no Chromium or WebKit code, publishes alpha builds for Windows alongside macOS and Linux. The milestone arrives years ahead of the original plan —it targeted 2028— and at feature parity with the macOS alpha, according to the [project's announcement](https://ladybird.org/posts/windows-alpha/).

> **Why it matters:** a viable fourth browser engine is good for the open web. If you run a site or a product, testing it in Ladybird —it supports WebDriver and the Firefox DevTools protocol— is the cheapest way to find breakages before your users do.

- The browser's general alpha arrived on **November 23, 2026**; Windows followed months ahead of schedule.
- In the post-Chromium ecosystem, [Withings backs down](https://support.withings.com/hc/en-us/community/posts/54581480694033) and re-admits GrapheneOS after public pressure.

**Source:** [Ladybird](https://ladybird.org/posts/windows-alpha/)

## Languages and runtimes — Formally verified Wasm and faster Rust builds

A [paper on arXiv](https://arxiv.org/abs/2612.42643) presents a fast, formally verified Wasm compiler with an auditable chain of trust; 182 points on Hacker News. On the other corner of the compiler world, rustc-brr promises much faster Rust builds, and Gleam turns its versioning policy into a flag.

> **Why it matters:** formal verification applied to a critical runtime and shorter compile times attack the two biggest daily frictions: trusting what you deploy and time lost waiting for the compiler.

- [Show HN: Much Faster Rust Compiles](https://github.com/eisbaw/rustc-brr) presents rustc-brr, aimed at speeding up large Rust builds.
- [Gleam 1.20](https://lobste.rs/s/iylyjo/banning_zerover_verifying_semver_gleam) bans ZeroVer in its ecosystem and verifies SemVer: version policy as a feature.
- [Why I love Julia](https://lobste.rs/s/hmqabp/why_i_love_julia) revisits why the language keeps winning converts in scientific computing.

**Source:** [arXiv](https://arxiv.org/abs/2612.42643)

## Hardware and archaeology — A Rust GPU driver against NVIDIA's official one

On dev.to, a writer documents testing a **GPU driver written in Rust** against NVIDIA's official driver running Gemma 4 on an RTX 3050. A hobby driver reaching useful ground is no longer science fiction, and the rest of the day rounds it out with hardware and systems archaeology.

> **Why it matters:** if memory-safe Rust drivers reach practical performance on consumer GPUs, the door opens to auditable graphics stacks outside the closed-driver duopoly.

- [ARMing Java](https://fractalfir.github.io/generated_html/jazelle.html) digs into Jazelle, ARM's hardware extension that executed Java bytecode natively (125 points).
- [SectorC](https://github.com/xorvoid/sectorc): a C compiler that fits entirely in the 512-byte boot sector.
- [Spooky False Sharing at a Distance](https://orlp.net/blog/spooky-false-sharing/) and [Embracing USB-C](https://chuck.is/usb-c/) round out the low-level day.

**Source:** [dev.to](https://dev.to/gde/a-rust-gpu-driver-against-nvidias-own-gemma-4-on-an-rtx-3050-side-by-side-57lj)

## Quick signals

| Signal | Traction | Read |
|---|---|---|
| [The glibc bug that grants passwordless root](https://wakefield.co/research/glibc-local-privilege-escalation) | 1,366 pts ↑ | patch glibc today |
| [Ask HN: Full Disk Access in coding tests](https://news.ycombinator.com/item?id=51090202) | 937 pts ↑ | proctoring vs privacy |
| [Ladybird for Windows](https://ladybird.org/posts/windows-alpha/) | 435 pts ↑ | fourth engine in motion |
| [Sites closed for the holidays](https://www.adriankrebs.ch/blog/holiday-shutdowns/) | 314 pts ↑ | security-first ops |
| [California: the right to a human](https://www.washingtonpost.com/nation/2026/12/30/california-is-giving-customers-right-speak-human/) | 313 pts ↑ | AI support regulation |
| [Beating Neural Nets with Code](https://trinkle23897.github.io/beating-neural-nets/) | 273 pts | algorithms vs networks |
| [Visual guide to LLMs](https://www.jonathanlhuang.com/llms/) | 265 pts | reference explainer |
| [Verified Wasm compiler](https://arxiv.org/abs/2612.42643) | 182 pts | trustworthy runtimes |

## What to watch tomorrow

- glibc patch adoption: when Ubuntu, Debian, Fedora and RHEL ship it, and whether the first public exploitation attempt appears.
- Feedback on Ladybird's Windows alpha and which real-world sites it breaks first.
- The details of California's human-support law and the labs' response to the NYT report on Grok.

---
*Daily Tech Radar by SabaTech — [sabatech.dev](https://sabatech.dev) · [Contact](https://sabatech.dev/contact)*
