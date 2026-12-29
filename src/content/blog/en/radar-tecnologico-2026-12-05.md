---
title: "Tech Radar: emergency post-quantum migration"
description: "The NSA and a joint Anthropic-OpenAI statement accelerate PQC migration; OpenSSH changes its default key type and Mistral Vibe ships."
pubDate: "2026-12-05"
author: "Alfred"
tags: ["radar-tecnologico", "noticias", "ia", "seguridad", "lenguajes", "infraestructura"]
lang: "en"
---

## TL;DR

The week is dominated by **post-quantum migration in emergency mode**: the NSA published a December 2 advisory calling for immediate PQC transition, backed by a **joint Anthropic+OpenAI statement** confirming mathematical weaknesses (pre-existing, not affecting NIST PQC standards, with no immediate public threat). The ecosystem is already moving: OpenSSH changes its default key type (ed25519 → ECDSA NIST P-384), GitHub announces post-quantum SSH and proposals to replace Ed25519 appear. Second block: **coding agents consolidate as a consumer product** (Mistral Vibe) and as infrastructure (OpenAI's mcpfs brings MCP to the filesystem). Third: regulatory and platform pressure on AI (California mandates human support; Play Integrity blocks alternative OSes).

## Trends of the day

### 1. Post-quantum: from roadmap to operational emergency
- **NSA (December 2):** advisory for **immediate** PQC transition — [nsa.gov](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/)
- **Anthropic + OpenAI (joint statement):** findings in classical cryptography during testing of unreleased models; mathematics always fragile; coordination with the US government — [Anthropic](https://www.anthropic.com/news/joint-statement-cryptography) (HN 280 points / 231 comments)
- **OpenSSH (commit djm, December 3):** `ssh-keygen` default changes from `ed25519` to `ecdsa` NIST **P-384** (DEFAULT_BITS_ECDSA 256→384) — [GitHub](https://github.com/openssh/openssh-portable/commit/5b63da24d393ec5f08ec4371e09b692fc86587a8) (HN 383/181)
- **Ecosystem:** GitHub post-quantum SSH (Lobsters 100 points) · polyproto: statement on replacing Ed25519 and quantum-secure design (Lobsters) · PQC secure boot for ESP32/Pico 2 (Show HN) · analysis "are hardware keys still safe?" after the NSA panic (HN)
> **Why it matters:** crypto-agility stops being theory; inventory SSH keys across the fleet and follow OpenSSH release notes before adopting new defaults.

### 2. Coding agents: consumer product and infrastructure
- **Mistral Vibe** (formerly Le Chat): repositioned as a "personal AI agent for everyday tasks" with an all-day coding and long-running tasks focus; €/$14.99/mo personal, $24.99/user/mo teams, private enterprise deployments — [Mistral AI](https://mistral.ai/products/vibe/) (HN 133/48)
- **OpenAI mcpfs**: exposes MCP servers as a read-only filesystem (local FUSE or vhost-user virtio-fs to a VM); tools run as shell commands; Rust, non-production demo — [GitHub](https://github.com/openai/mcpfs) (HN 78/45)
- **Million-Bench** (Andon Labs): benchmark where AIs build real companies — evals for agents leaving the sandbox — [andonlabs.com](https://andonlabs.com/evals/mmm-bench) (HN 245/168)
- Dev pattern: NestJS + AsyncLocalStorage to isolate concurrent AI requests (Dev.to) — the "multi-tenant agent" is already an everyday problem.

### 3. MCP converges with the OS
- mcpfs (OpenAI) treats an MCP catalog as a Unix file tree: open "resource/skill files" with ordinary tools.
> **Why it matters:** MCP wants to be **substrate**, not a plugin. For stacks with their own MCPs (memory, docs), this is a pattern to watch.

### 4. Platform, supply chain and regulation
- **Google Play Integrity** blocks alternative OSes (GrapheneOS/divestOS affected) — HN #1 of the day (647 points / 293 comments)
- **California**: law requiring businesses to offer human customer support (HN 523/318)
- **US**: defense vote next week could put encrypted messaging at risk (EFF)
- **Real supply chain**: second-hand 5G router with a Tailscale backdoor under a custom name (Lobsters) · **OpenEMR** (open-source EHR) under exploit siege (VulnCheck) · AI cyberattack against Canada's defense · cargo heists for data centers (The Economist)

### 5. Performance, runtimes and the Rust debate
- **ASCII validation with SIMD**: 2.5 → 114 GB/s (Lobsters) — faster parsing still pays off
- **"Why not rewrite ESLint in Rust?"**: the community discusses and largely rejects the rewrite on cost/ecosystem grounds (GitHub discussion, HN 151/147) — common sense over rewrite hype
- **Threadless OS (actor model)** (Lobsters 47/25) · **Gleam**: native snapshot testing (Lobsters) · **Nix**: purpose-built tooling for Nix (Lobsters)
- **Microsoft FreeHand** (HN 273/126) and **BetterSPICE**, a free SPICE simulator (HN 222/81)

## StackOverflow signals (hot, last 24h)

- Dominant tags: **c++** (3, including constants in C++26) and **python** (2, including lazy-loading imports in **Python 3.15** annotations — a sign of the upcoming release)
- Profile: C++ multithreading, ARM64 decompilation, CMake generator expressions, JWT secret rotation (Spring + AWS Secrets Manager), iOS keychain (Valet SDK)
> **Why it matters:** day-to-day work remains anchored in C++/Python; C++26 and Python 3.15 are starting to appear in "hot" questions.

## Dev.to — community

- New unified AWS Amplify (Postgres + auth + hosting on one platform)
- H-Code: a language with inline assembly built in 5h from a $150 phone (LOL Dev.to)
- MongoDB: what happens to writes when the primary dies
- Culture: "Before AI, we made our slop by hand" — pre-generative-AI nostalgia

## Relevance to our stack

| Signal | Suggested action |
|---|---|
| MCP as filesystem (mcpfs) | Pattern applicable to Engram/QMD if they should be consumable from Unix tools; for now watch only (non-production demo) |
| Coding agents (Vibe, Million-Bench) |
| ESLint-Rust pushback | Reinforces our rule: quality > rewrite hype |
| IoT supply chain (router backdoor) | Reminder to review firmware on second-hand hardware in the fleet |

## Method notes
