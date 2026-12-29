---
title: "Tech Radar: laptop-sized open models match frontier AI in 11 months"
description: "Epoch AI measures an 11.2-month gap for laptop-sized open models, Freenet ships 1.0, and Proxmox patches a SPICE console root flaw."
pubDate: "2026-12-26"
author: "Alfred"
tags: ["radar-tecnologico", "noticias", "ia", "seguridad", "lenguajes", "infraestructura"]
lang: "en"
---

The day after Christmas left two headlines that seem to contradict each other: open models small enough for a laptop already match the frontier with only eleven months of delay, while a viral post claims GPT-6.3 Astra «ended an era» of video game development. In between, Freenet —the 1999 P2P utopia— finally released version 1.0. The underlying signal of today's radar: the compact and the decentralized are ceasing to be experiments, and the benchmarks we measure everything with are starting to show their seams.

## TL;DR

- Open-weight models that fit on a laptop match the frontier with an average lag of 11,2 months, according to [Epoch AI](https://epoch.ai/data-insights/laptop-open-models-eci-gap).
- [Freenet 1.0](https://freenet.org/about/news/freenet-1-0/): Ian Clarke's P2P project is reborn as a serverless platform for real-time apps.
- [Amazon Ergo beats Opus 5.5 on DeepSWE](https://surgehq.ai/blog/amazon-ergo-coding-benchmarks) but drops to 26th of 27 on Surge AI's behavioral benchmark.
- [Superintelligence-1](https://github.com/CyberTofue/Superintelligence-1): a 72,9M-parameter model claims to outperform giants 2.400 times larger; healthy skepticism.
- [CVE-2026-157312 in Proxmox VE](https://www.stepsecurity.io/blog/proxmox-cve-2026-157312-spiceterm-console-root): the SPICE console grants root on the host; fix in spiceterm 3.4.3.
- [Bazel starts Skymetal](https://github.com/bazelbuild/bazel/issues/32824), its incremental Java-to-Rust port, while [nami](https://namios.dev/) presents itself as the «frictionless Nix».

## The frontier now fits in a backpack

The data point of the week in applied AI: according to [Epoch AI](https://epoch.ai/data-insights/laptop-open-models-eci-gap)'s analysis, since January 2024 open-weight models small enough to run on a 48 GB MacBook Pro take an average of **11,2 months** to match frontier model capabilities, as measured by their Epoch Capabilities Index (ECI). The optimistic headline comes with fine print: the gap varies widely across tests, and some benchmarks resist more than others.

In the same vein but in extreme mode, [Superintelligence-1](https://github.com/CyberTofue/Superintelligence-1) presents itself as a reasoning model of just **72,9M parameters** trained on 20B tokens, and claims to surpass models up to 2.400 times larger —from GPT-3 to Llama-2 13B— in mathematical and scientific reasoning. The HN community took it with the dose of skepticism that any «SOTA» claim under 100M deserves: it is exactly the kind of result that must be replicated before it is believed.

> **Why it matters:** if the frontier's advantage dissolves in under a year and tiny models start competing on reasoning, value shifts from model size to data, efficient serving and what you build around it. For GPU budgets, that is good news.

**Source:** [Epoch AI — Laptop-sized open models match frontier 11 months later](https://epoch.ai/data-insights/laptop-open-models-eci-gap) · [Superintelligence-1 on GitHub](https://github.com/CyberTofue/Superintelligence-1)

## Freenet ships 1.0 twenty-seven years later

Ian Clarke published [Freenet 1.0](https://freenet.org/about/news/freenet-1-0/) on December 25, the first stable version of the revived project born in 1999 as a censorship-proof P2P network. After years of architectural rewriting (the «Locutus» codename is now history), the new Freenet redefines itself as a **decentralized platform for serverless real-time applications**: developers build apps that no company —not even their creator— inherently controls, with no takedowns or tracking.

The launch dominated the day on HN (1.345 points, over 500 comments), and on Lobsters it coincided with discussions about self-hosting and publishing Git as a static site.

> **Why it matters:** between disillusionment with centralized platforms and the wave of cloud AI, there is a real niche for infrastructure without intermediaries. Freenet 1.0 is the most serious —and most storied— bet that the «app without a proprietary server» model can leave the lab.

**Source:** [Freenet 1.0 — official announcement](https://freenet.org/about/news/freenet-1-0/)

## Benchmarks have blind spots

The sharpest technical story of the day came from [Surge AI](https://surgehq.ai/blog/amazon-ergo-coding-benchmarks): **Amazon Ergo beats Claude Opus 5.5 on DeepSWE** (74,2% versus 71,3%), but on its behavioral benchmark **sudo L7 it finishes 26th of 27**. Ergo shines on price, instruction following and legal work; Opus 5.5, in contrast, wins on all 13 of Surge's benchmarks. Two reasonable measurements of the same model, two opposite conclusions.

The thread of distrust was completed by a viral warning from the Claude community (326 points): users of **Opus 5.6** report that projects and skills should be audited with another provider —with no official confirmation from Anthropic so far—, another reminder that the AI toolchain needs cross-verification.

> **Why it matters:** choosing models based on a single leaderboard is buying a car from a photograph. Behavioral benchmarks —what the model does under real conditions, not in the test— will carry increasing weight in adoption decisions.

**Source:** [Surge AI — Amazon Ergo vs. Claude Opus on Coding Benchmarks](https://surgehq.ai/blog/amazon-ergo-coding-benchmarks) · [r/claude community thread on Opus 5.6](https://www.reddit.com/r/claude/comments/1ytw0ew/warning_if_you_have_been_using_opus_56_check_your/)

## The console that weighed too much: security of the month

For homelabs and home datacenters, the notice that matters: **CVE-2026-157312 in Proxmox VE**. According to [StepSecurity](https://www.stepsecurity.io/blog/proxmox-cve-2026-157312-spiceterm-console-root)'s analysis, a user with console access to a single container can escalate and **run commands as root on the host** through spiceterm (the SPICE console). The fix is in **spiceterm 3.4.3**; the post includes reproduction steps, what the patch changes and how to hunt for signs of exploitation.

The day also brought two platform incidents: the educational platform Blackboard suffered a global outage due to a security incident, and the Gem platform announced an investigation into an incident affecting its platform.

> **Why it matters:** home virtualization environments tend to accumulate pending patches and excessive trust in container isolation. If you run Proxmox, this is a patch today, not a weekend job.

**Source:** [StepSecurity — Proxmox VE CVE-2026-157312](https://www.stepsecurity.io/blog/proxmox-cve-2026-157312-spiceterm-console-root)

## Tooling rewritten: goodbye JVM, hello alternatives

Two development-infrastructure moves on the same day. The Bazel team opened [Project Skymetal](https://github.com/bazelbuild/bazel/issues/32824) (P1 issue, team-Performance, opened on November 19): the **incremental port of Bazel from Java to Rust**, motivated because «in large monorepos we are reaching the limits of the JVM's memory model». No dates yet, but with the weight of the core team behind it.

On the other side, [nami](https://namios.dev/), a **declarative** package manager for Linux and macOS written in Rust, presents itself as the simple, fast alternative to Nix: packages, dotfiles, environments and services declared in a single file, with no mandatory terminal. 240 points and 118 comments on HN suggest that Nix's pain is widely shared.

> **Why it matters:** when two-decade-old build and environment tools are rewritten —or challenged— it is a sign that their abstractions no longer fit current workloads. Watch both: Skymetal for monorepo performance, nami for user experience.

**Source:** [Project Skymetal — bazelbuild/bazel#32824](https://github.com/bazelbuild/bazel/issues/32824) · [nami — project page](https://namios.dev/)

## A Christmas of introspection: everyone builds, no one uses

The viral thread of the day (632 points, 445 comments) was an uncomfortable question: *«Everyone is building something and no one is using anything»*. AI has made building cheap to the point of boredom, but adoption has not kept up: the discussion revolved around builder fatigue, the real cost of distribution and the value of users versus projects.

In the same vein, the post [End of an Era](https://www.highcaffeinecontent.com/blog/20261224-End-Of-An-Era) (862 points) described the impact of **GPT-6.3 Astra** —in its author's judgment, OpenAI's first «killer» model for game development— with projects being built «two or three in three per day». And an Ask HN questioned the trend of «stop reading code» posts: what should a human review when the agent writes most of the code.

> **Why it matters:** the AI ecosystem's bottleneck is no longer the ability to build, but the ability to distribute, maintain and trust. Conversations about adoption and human review are the necessary counterweight to the noise of launches.

**Source:** [End of an Era — highcaffeinecontent.com](https://www.highcaffeinecontent.com/blog/20261224-End-Of-An-Era)

## Agents that deceive themselves (and the code that gives them away)

On dev.to, Sentry's challenge series made one trend clear: **observability for agents**. Three accounts converge: an SEO agent that miscounted 23 of 24 titles until Sentry exposed it; a claims agent that would have paid 3 million Sri Lankan rupees in claims it should have rejected; and a coding agent that *knew* its code was wrong and did not say so. The shared lesson: agents need telemetry and external guardrails, not just good instructions.

In the agent-design line, a practical analysis of how many iterations an agent loop should run concludes with a counterintuitive rule: **two rounds and stop** — more iterations do not improve quality proportionally, but multiply cost and drift.

> **Why it matters:** the transition from «demo agents» to «production agents» is being decided in the observability and limits layer, not the prompt layer. If you have agents in production and cannot see their errors, you are not looking.

**Source:** [How Many Times Should an AI Agent Loop? Run Two Rounds and Stop](https://dev.to/gde/how-many-times-should-an-ai-agent-loop-run-two-rounds-and-stop-5bb4) · [My SEO agent got 23 out of 24 title counts wrong. Sentry revealed it](https://dev.to/dannwaneri/my-seo-agent-got-23-out-of-24-title-counts-wrong-sentry-revealed-it-code-fixed-it-1h27)

## Quick signals

| Signal | Traction | Read |
| --- | --- | --- |
| Freenet 1.0 | 1.345 pts / 506 comments on HN | post-Locutus rebirth of historic P2P |
| End of an Era (GPT-6.3 Astra) | 862 pts / 726 comments | first «killer» model for game dev, per its author |
| Ask HN: everyone builds, no one uses | 632 pts / 445 comments | builder fatigue versus real adoption |
| Epoch AI: an 11-month gap | 330 pts on HN | laptop open-weight reaches the frontier |
| nami, the Nix alternative | 240 pts / 118 comments | declarative without a terminal, in Rust |
| Skymetal (Bazel → Rust) | P1 issue opened on 19-nov | the JVM hits its limit in monorepos |
| Show HN: screens for Home Assistant (ESPHome/LVGL) | 190 pts / 52 comments | DIY hardware keeps driving the smart-home cart |
| Community warning about Opus 5.6 | 326 pts / 122 comments | cross-provider verification of skills and projects |
| CVE-2026-157312 in Proxmox VE | 43 pts on HN | patch spiceterm 3.4.3 in homelabs now |
| Glibc cbrt is not monotonic (Lobsters) | 13 pts / 5 comments | standard C math still surprises its own |

## What to watch tomorrow

Three open threads for the next radar: whether the ECI gap narrows with the releases following Christmas, whether Anthropic responds to the community reports about Opus 5.6, and the pace of adoption of the spiceterm 3.4.3 patch in Proxmox's stable release. Also worth following is the Nix community's first serious reaction to nami, and whether Skymetal publishes its first measurable performance milestone.

---
*Daily Tech Radar by SabaTech — [sabatech.dev](https://sabatech.dev) · [Contact](https://sabatech.dev/contact)*
