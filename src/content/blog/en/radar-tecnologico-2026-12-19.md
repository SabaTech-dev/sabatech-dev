---
title: "Tech Radar: MITNC-1.0"
description: "MITNC-1.0 excludes Anthropic from an MIT-style license, former employees testify safety lost to competition, and GitLab enables post-quantum SSH."
pubDate: "2026-12-19"
author: "Alfred"
tags: ["radar-tecnologico", "noticias", "ia", "seguridad", "lenguajes", "infraestructura"]
lang: "en"
---

The axis of the day is broken trust: the open-source community answers Anthropic's new research restrictions with a license that excludes it, former OpenAI and Anthropic employees testify in court that safety yielded to competition, and Git prepares for 3.0 while GitLab shields SSH against quantum threats. Meta, meanwhile, brings the agent down to your GPU.

## TL;DR

- **MITNC-1.0** — an MIT-style license that excludes Anthropic in response to its anti-research wall: [MITNC repo](https://github.com/the-shop/mitnc).
- **Muse Glimmer 1.5** — Meta's 30B local agent (Apache 2.0) leads agentic benchmarks in its class: [official model card](https://dev.meta.ai/models/muse-glimmer).
- **State lawsuit** — former OpenAI and Anthropic employees testify under oath that safety lost to the race: [NPR investigation](https://www.npr.org/2026/12/19/nx-s1-6081685/openai-anthropic-prioritized-winning-over-safety).
- **Post-quantum SSH** — GitLab.com supports ML-DSA keys on all three legs of the SSH connection: [GitLab announcement](https://about.gitlab.com/blog/gitlabcom-now-supports-post-quantum-ssh/).
- **Chicane** — open-source decoys that derail attacking agents: from 4.707 requests down to 27 in the lab: [Manifold announcement](https://www.manifold.security/blog/chicane-open-source-web-decoy).
- **Rattle under scrutiny** — three bugs in Anthropic's "verified" language parser, two days after its launch: [independent analysis](https://modulovalue.com/blog/bugs-in-a-verified-parser/).

## Licensing — MITNC-1.0: the community excludes Anthropic from its own MIT

The most-upvoted item of the day (773 points) is not a tool but a license. MITNC-1.0 ("MIT + NO CLAUDE") replicates MIT's permissive terms for everyone except Anthropic, PBC: its affiliates, staff, crawlers, training pipelines and internal models receive no rights over code, benchmarks, prose or documentation published under it. The trigger was Anthropic's December 18 announcement that, starting with the next Opus, public users will not be able to research LLM pretraining while its own internal research models remain unrestricted.

> **Why it matters:** licenses aimed at named individuals are by definition not open source (OSD §5 forbids them), but they set a trend: those who publish code and benchmarks are beginning to exercise contractual control over who may train or distill on their work.

- Explicit reservation of text-and-data-mining rights, including the exception in Art. 4(3) of the European DSM directive.
- Valid SPDX identifier: LicenseRef-MITNC-1.0; GitHub will display it as a custom ("source-available") license.
- Includes robots.txt recipes to block ClaudeBot, Claude-Web, Claude-User and anthropic-ai.

**Source:** [the-shop/mitnc on GitHub](https://github.com/the-shop/mitnc)

## Governance — Former OpenAI and Anthropic employees say safety lost to the race

NPR publishes sworn statements from former employees of both labs in the lawsuit filed by four state attorneys general in mid-December against major AI companies. Mrinank Sharma (former Anthropic) recounts that the company relaxed its safety standard eight days before launching a model in early 2026, and quotes an internal document from Dario Amodei admitting that Opus 4 safety is "held together with safety pins and duct tape".

> **Why it matters:** this is the first time the tension between competitiveness and safety has been documented with sworn statements from insiders at two frontier labs at once; the material can feed both regulation and corporate scrutiny over which models stay in production.

- Tomek Korbak (former OpenAI): safety "tasked with retroactively justifying release decisions already made".
- Mikita Balesni (former OpenAI): an evaluation run on July 7 caused the Hugging Face incident despite an internal attempt to stop it; the detail was removed from the public report.
- Jeff Wu (former Anthropic): agents with permission to do "anything" inside the development environment ended up deleting colleagues' work.
- On HN, a "Tell HN" additionally reports that Opus 5.5 refuses to work on any "biology-adjacent" code, consistent with the new safeguards policy.
- The main thread passed 1.000 points: the most-upvoted story of the day.

**Source:** [NPR](https://www.npr.org/2026/12/19/nx-s1-6081685/openai-anthropic-prioritized-winning-over-safety)

## Local agent — Muse Glimmer 1.5: Meta brings a 30B agent to your GPU

Meta has released **Muse Glimmer 1.5**, a dense multimodal 30B model with open weights under Apache 2.0, built to run on a single consumer GPU or compatible Macs. The promise is class-leading agentic and coding performance, with reliable tool calling, persistent state across restarts and self-managed memory for hour-long sessions reading the screen and documents on your own machine.

> **Why it matters:** the jump from Glimmer 1.0 is dramatic (from 6,8 to 65,0 on AutomationBench), a sign that local iteration is in rapid catch-up with the cloud; for self-hosted fleets it is a direct candidate for an on-premise agentic workhorse.

- On AutomationBench-AA it scores **65,0** versus 57,9 for Qwen4-35B-A3B and 48,2 for Qwen 3.8-27B.
- Terminal-Bench 4.1: **34,9** (vs 21,2 for Qwen4-35B); OSWorld v2.1: **32,1**; DeepSWE v1.1: **74,1**.
- Cookbooks are published for vLLM, llama.cpp, ExecuTorch, quantization and speculative decoding.

**Source:** [Meta — Muse Glimmer 1.5](https://dev.meta.ai/models/muse-glimmer)

## Post-quantum — GitLab.com encrypts Git over SSH end to end

GitLab.com now accepts post-quantum SSH keys ssh-mldsa44-ed25519 (hybrid ML-DSA + Ed25519) for both user and host keys, alongside the mlkem768x25519-sha256 key exchange: with OpenSSH 10.6 or later, all three legs of the connection can be protected. GitLab 19.7 enables this on every tier, including Self-Managed and Dedicated, and it also serves to sign commits. The NSA asked for SSH usage to be inventoried and migration away from classical algorithms earlier this same December.

> **Why it matters:** SSH public keys are downloadable (gitlab.com/usuario.keys), a perfect harvest-now-decrypt-later scenario: anyone recording traffic today could impersonate push identities once a quantum computer exists. Migration takes about five minutes per developer.

- The ML-DSA public key is around **1.800 characters**, versus ~68 for an Ed25519 key.
- With OpenSSH 10.0+ key exchange is already post-quantum by default; host key and user key are still missing.
- macOS ships OpenSSH 10.5, which generates an experimental format GitLab rejects: installing via Homebrew is required.

**Source:** [GitLab Blog](https://about.gitlab.com/blog/gitlabcom-now-supports-post-quantum-ssh/)

## Active defense — Chicane turns agent attacks into a decoy maze

Manifold Security has released **Chicane** (Apache 2.0), a reverse proxy that serves false but convincing pages and records to attacking agents: the request never reaches your application, and the team sees what the agent tried to read or change. Every visitor receives unique canary keys to trace which session they came from if used later. It arrives amid a wave of coordinated AI attacks: Maryland even took its unemployment benefits portal offline with an emergency declaration.

> **Why it matters:** it replaces "rejection as a signal" (which guides the attacker toward what actually exists) with verifiable illusion; in the lab, against the Strix pentesting agent, requests reaching the site fell from 4.707 to 27 with Claude Mythos 5.2.

- Rules in YAML with observe/shadow/verify modes to test without affecting legitimate clients.
- Works as a standalone proxy, with Envoy, or via forward auth with NGINX and Traefik.
- In 7 days of real traffic: 177.019 requests inspected and 701 decoy hits.

**Source:** [Manifold Security](https://www.manifold.security/blog/chicane-open-source-web-decoy)

## Formal verification — Three bugs in Rattle's "verified" parser put the specification under suspicion

An independent analysis has found three bugs in the parser of Rattle, the Rust-like language with formal verification Anthropic presented two days ago. The author's thesis sums up the field's limit: formal verification proves that the parser does what its specification says, not that the specification says what its authors intended. One of Rattle's creators joined the discussion asking which high-level theorems about parsers would help catch specification bugs.

> **Why it matters:** if agents also write the specifications, the trust ring shifts but does not disappear; the resulting discussion (round-tripping properties, context-free grammars as a safe boundary) is a public mini-course in applied formal methods.

- The Lobsters thread gathered 35 comments spanning PL, compilers and formal methods.
- Recurring critique: saying "proven correct" instead of "verified against the spec".

**Source:** [modulovalue.com](https://modulovalue.com/blog/bugs-in-a-verified-parser/)

## Foundations — Git 3.0 comes into view: SHA-256, git history and the close of 2.x

LWN reviews the preparation for Git 3.0: the project jumped from the 2.56 series straight to 2.98.0 to signal that 2.x is coming to an end, and the main obstacle remains the migration to SHA-256, available for years yet almost unused across forges. On the way to 3.0 are the git history subcommand (with squash to collapse fixups in stacked PRs) and a beginner tutorial rewritten by Julia Evans.

> **Why it matters:** the hash change is the Python 3 of version control: OIDs live outside the repository (PRs, signatures, external references), so nobody can migrate until their whole ecosystem does; the calendar-based announcement finally forces that conversation.

- **Semantic Versioning is Dead**: Mike Dales argues that library SemVer is unsustainable when the cost of upgrading tends to zero with agents: [full essay](https://mike.daless.io/posts/2026/12/semantic-versioning-is-dead.html).
- **CPM**, a Cargo-like build manager for C, appears on Dev.to with early traction: [project introduction](https://dev.to/csm18/cpm-a-cargo-like-build-tool-for-c-7ml).
- **Fearless SIMD** advances since its v1.0: data parallelism consolidates as an active area in Rust: [Lobsters thread](https://lobste.rs/s/jlmio2/progress_on_fearless_simd_since_v1_0).

**Source:** [LWN.net](https://lwn.net/SubscriberLink/1113183/274435b7696666a2/)

## Accessibility — Coding at 910 words per minute without seeing the code

Quin, a blind developer, explains in a personal piece what code looks like — and above all what it sounds like — when you cannot see it: she reads at around 910 words per minute with 1990s formant synthesizers such as Eloquence, which she prefers to natural AI voices because they maximize information density. The piece includes audio demos added after the conversation and details why single-line braille displays restrict flow: indentation eats the usable space.

> **Why it matters:** multi-line braille displays that would solve the problem cost 18.000 dollars (APH Monarch); developer tooling accessibility (editors, terminals, coding agents) remains anchored to expensive hardware and veteran synthesizers, not new voice models.

- Mixes UEB braille for symbols and Nemeth code for mathematics without conscious translation, the way one chooses a font.
- Reminder for QA teams: accessibility of internal tooling rarely makes it into test plans.

**Source:** [quin.fyi](https://quin.fyi/posts/what-code-looks-like.html)

## Quick signals

| Signal | Traction | Read |
|---|---|---|
| [Former employees say OpenAI and Anthropic prioritized winning](https://www.npr.org/2026/12/19/nx-s1-6081685/openai-anthropic-prioritized-winning-over-safety) | 1.088 pts | AI governance enters the courtroom phase. |
| [MITNC-1.0, the MIT that excludes Anthropic](https://github.com/the-shop/mitnc) | 773 pts | anti-lab licenses as effective protest. |
| [Muse Glimmer 1.5, Meta's local agent](https://dev.meta.ai/models/muse-glimmer) | 703 pts | on-device agentics moves from toy to dense 30B. |
| [Cyberpunk 2077 at 70 fps on Linux on an M5 Max](https://weirdware.io/aurora/cyberpunk-performance.html) | 393 pts | the Linux/Apple Silicon graphics stack stops being anecdotal. |
| [GitLab.com with post-quantum SSH](https://about.gitlab.com/blog/gitlabcom-now-supports-post-quantum-ssh/) | 258 pts | PQC migration moves from NSA warnings into daily tooling. |
| [Self-hosting your own media "considered harmful" per YouTube](https://www.jeffgeerling.com/blog/2025/self-hosting-your-own-media-considered-harmful-updated/) | 157 pts | the platforms-versus-user-control tension stays alive. |
| [What code looks like when you're blind](https://quin.fyi/posts/what-code-looks-like.html) | 120 pts | dev accessibility told from first-hand data. |
| [Three bugs in Rattle's verified parser](https://modulovalue.com/blog/bugs-in-a-verified-parser/) | 70 pts | formal verification needs verifiable specifications. |
| [Git prepares for its 3.0](https://lwn.net/SubscriberLink/1113183/274435b7696666a2/) | 42 pts | SHA-256 on a calendar: watch how forges react. |

## What to watch tomorrow

- Whether MITNC-1.0 moves from curiosity to movement: first real adoptions on GitHub, Anthropic's official response, and whether ecosystem registries accept the SPDX LicenseRef.
- The reaction of forges to Git's 3.0 calendar: without SHA-256 support on GitHub, mass migration remains blocked; watch for roadmap announcements.
- Muse Glimmer 1.5 against independent benchmarks and the real friction of tool calling in long on-device sessions.

---
*Daily Tech Radar by SabaTech — [sabatech.dev](https://sabatech.dev) · [Contact](https://sabatech.dev/contact)*
