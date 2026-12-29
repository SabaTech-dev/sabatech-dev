---
title: "Tech Radar: Chrome sets a deadline for ECDSA P-256 certificates"
description: "Chrome sets March 15, 2027 to stop trusting ECDSA P-256 CAs, Rex exits beta as the day's top story, and Thunderbird incorporates."
pubDate: "2026-12-04"
author: "Alfred"
tags: ["radar-tecnologico", "noticias", "ia", "seguridad", "lenguajes", "infraestructura"]
lang: "en"
---

## TL;DR

1. **PQC (post-quantum cryptography) dominates the day**: Chrome sets a deadline (March 15, 2027) to stop trusting CAs using ECDSA P-256; the NSA publishes immediate PQC actions; two ECC key investigations make the front page; and "Got PQC?" adds 242 points. PKI/TLS migration stops being theoretical.
2. **Rex (the terminal from the Ghostty creators) exits beta** and is the day's #1 story (1036 points): native terminal + remote multiplexer with mobile clients and a Linux/Windows/FreeBSD server, also designed to serve agents waiting for answers.
3. **The operational pain of agentic AI becomes visible**: a $76K bill from a Vertex AI alert that arrived 10h late, debate about agents deleting data, and VS Code extensions replacing paid agents with free chatbots.
4. **Open source becomes industrialized**: Thunderbird restructures as Thunderbird Technologies Corporation (from MZLA), with Thundermail, Send and Appointment; NixOS 26.11 released.
5. **Market**: fears that OpenAI will miss revenue targets trigger a tech sell-off (Guardian, December 4).

## Technical headlines of the day (selection)

| Headline | Source | Points | Topic |
|---|---|---|---|
| Rex is now available to everyone | HN #25 · [post](https://www.superlogical.com/updates/rex-available-to-everyone) | 1036 | Dev tooling |
| Keeping HTTPS Connections Safe in Chrome | HN #21 · [Google blog](https://blog.google/security/keeping-https-connections-safe-in-chrome/) | 464 | Security/PQC |
| US banks sharing SSNs with Reddit, X | HN #17 | 468 | Privacy |
| Google sent me to collections: GCP AI alert 10h late ($76K) | HN #19 | 449 | Cloud/AI costs |
| Avoiding embarrassment is getting expensive | HN #24 | 366 | Opinion |
| Did AI rediscover a cryptographic attack NSA knew since 2015? | HN #1 · [article](https://an.dywa.ng/ecc.html) | 383 | Crypto/AI |
| Got PQC? | HN #10 · [site](https://www.gotpqc.com) | 242 | PQC |
| An OS with no threads: The Actor Model | HN #20 · [post](https://www.timdbg.com/posts/dbgos-actor-model/) | 246 | Systems |
| How I almost found the eMudhra d=4 Private Key | HN #12 · [blog](https://blog.hboeck.de/archives/910-How-I-almost-found-the-eMudhra-d4-Private-Key.html) | 311 | Crypto/PKI |
| HN Jobs Trends | HN #15 · [tracker](https://hnjobs.mathieularose.com/) | 190 | Employment |
| Fears over OpenAI missing revenue targets prompt tech sell-off | HN #25 · [Guardian](https://www.theguardian.com/technology/2026/dec/04/openai-missing-revenue-targets-tech-sell-off) | 186 | AI business |
| CleanYourTV (debloat Android/Google TV) | HN #11 · [site](https://cleanyour.tv) | 178 | Android |
| Wax: A User-Friendly Syntax for WebAssembly | HN #5 · [Tarides](https://tarides.com/blog/2026-11-26-wax/) | 108 | Wasm |
| Show HN: Weavon, 99.93% Pandoc in 9.3 MB of Rust, 15-50x faster | HN #8 · [GitHub](https://github.com/weavon/weavon) | 87 | Docs tooling |
| Anthropic's Claude Still Falls for Old Jailbreak Exploits | HN #3 · [IEEE Spectrum](https://spectrum.ieee.org/anthropic-ipo-security) | 69 | AI security |
| Our next chapter: Thunderbird Technologies Corporation | HN #9 · [blog](https://blog.thunderbird.net/2026/12/our-next-chapter-thunderbird-technologies-corporation/) | 11 | Open source |
| Darling: Steam, WebKit and the Road to Mac OS 9 | HN #13 · [blog](https://blog.darlinghq.org/2026/12/03/steam-webkit-and-the-road-to-mac-os-9/) | 11 | Compatibility |

## Analysis by topic

### 1. PQC: post-quantum migration enters a hard deadline

The dominant story of the day. Chrome announces that **starting March 15, 2027 it will stop trusting CA keys using ECDSA P-256 (secp256r1)**: sites whose certificates chain to a P-256 CA will need a new certificate (ideally CNSA 1.0 compliant) or will receive a full-page interstitial. Google recommends migrating server keys off P-256 as well and adopting hybrid key agreement **ML-KEM (X25519MLKEM768)**; full post-quantum authentication will arrive via **Merkle Tree Certificates (MTC)** (IETF draft-ietf-plants-merkle-tree-certs). The post also links the NSA's December 1, 2026 guide with immediate PQC actions. Source: [Google Security Blog](https://blog.google/security/keeping-https-connections-safe-in-chrome/).

Three further pieces reinforce it: the question of whether an AI model **rediscovered an ECC cryptographic attack the NSA had known since 2015** ([an.dywa.ng/ecc.html](https://an.dywa.ng/ecc.html), 383 points), the near-discovery of the **eMudhra CA private key d=4** ([blog.hboeck.de](https://blog.hboeck.de/archives/910-How-I-almost-found-the-eMudhra-d4-Private-Key.html), 311 points, also #5 on Lobsters with the cryptography tag), and **Got PQC?** ([gotpqc.com](https://www.gotpqc.com), 242 points), a PQC readiness checker.

**Practical implication**: audit your own certificate chains (any root/intermediate CA on P-256 ECDSA?) before Q1-2027. Fleet TLS endpoints (gateway, LiteLLM, dashboards) must be reviewed.

### 2. Rex: the terminal-as-multiplexer reaches everyone

**Rex**, from Superlogical (the creators of Ghostty), drops its waitlist and becomes available to everyone. In public beta since October 5 with ~140.000 invitations sent. Concept: terminal frontend + multiplexer backend ("multiplexer for all work"). Catalog: native macOS app (own server + client for other servers), iPhone/iPad clients, and **Rex Server for Linux, Windows and FreeBSD** reachable over SSH/Tailscale — useful for monitoring long jobs or "answering an agent that is waiting" from a phone. Source: [superlogical.com](https://www.superlogical.com/updates/rex-available-to-everyone).
> **Why it matters:** 1036 points on HN and #2 on Lobsters — the terminal community rarely sees a launch with this much traction.

### 3. Agentic AI: governance, costs and operational security

- **Unbounded cloud costs**: a developer receives a **$76,000** bill because the Vertex AI budget alert (set to 20 min) arrived **10 hours late** ([Reddit thread via HN](https://www.reddit.com/r/googlecloud/comments/1yazk1p/google_sent_me_to_collections_20min_vertex_ai/), 449 points). Lesson: alerts are not enough; hard limits (quotas/budget caps) are needed for AI workloads.
- **Agents that delete data**: Dev.to opens a community thread "Has an AI Agent Ever Deleted Your Data?" ([dev.to](https://dev.to/codenewbie/has-an-ai-agent-ever-deleted-your-data-tell-us-what-happened-4j9a)) — the operational dread of the year crystallizing into public discussion.
- **Paid vs free agents**: a dev publishes a VS Code extension chaining free chatbots to replace paid agents ([dev.to](https://dev.to/necoz/i-built-a-vs-code-extension-to-replace-paid-ai-coding-agents-by-exploiting-free-chatbots-366d), 80 reactions) — price pressure on the "paid subscription agent" model.
- **The coding↔vibe coding spectrum**: an essay by Dmitry Frank on where the developer stands in 2026 ([dmitryfrank.com](https://dmitryfrank.com/articles/ai_for_coding_in_2026)).
- **Model security**: IEEE Spectrum reports that Claude still falls for old jailbreaks ([spectrum.ieee.org](https://spectrum.ieee.org/anthropic-ipo-security)) — prompting hygiene does not replace structural guardrails.

### 4. Open source becomes industrialized

- **Thunderbird Technologies Corporation**: MZLA (Mozilla Foundation subsidiary since 2020) evolves into Thunderbird Technologies Corporation. The "beyond the desktop" strategy is already deployed: Thunderbird for Android, **Thundermail** (own email service), web access, **Send** (E2E file sharing) and **Appointment**. Source: [blog.thunderbird.net](https://blog.thunderbird.net/2026/12/our-next-chapter-thunderbird-technologies-corporation/).
- **NixOS 26.11** released (November release, YY.MM versioning) — visible at #8 on Lobsters with 91 points ([lobste.rs](https://lobste.rs/s/pqbxd3/nixos_26_11_released)); notes in the official manual ([nixos.org](https://nixos.org/manual/nixos/stable/#sec-release-26.11)).
- **Weavon**: Pandoc replacement in Rust — 9.3 MB, 15-50x faster, PDF without TeX, declared 99.93% compatibility ([github.com/weavon/weavon](https://github.com/weavon/weavon), 87 points). Watch: if it delivers, a candidate for simplifying docs pipelines.
- **Darling** (macOS compatibility layer on Linux) publishes a roadmap toward Steam, WebKit and Mac OS 9 ([blog.darlinghq.org](https://blog.darlinghq.org/2026/12/03/steam-webkit-and-the-road-to-mac-os-9/)).

### 5. Languages, runtimes and systems

- **Wasm gains authoring ergonomics**: **Wax** (Tarides) is a Rust-like syntax for WebAssembly that compiles to exactly the same instructions; OCaml toolchain with bidirectional Wax↔WAT↔WASM conversion. Born from the wasm_of_ocaml runtime (27.000 lines of hand-written Wasm) but aimed at anyone writing Wasm by hand ([tarides.com](https://tarides.com/blog/2026-11-26-wax/)).
- **Actor Model as an alternative to threads**: DBGOS, a threadless debugger/OS based on the Actor Model ([timdbg.com](https://www.timdbg.com/posts/dbgos-actor-model/), 246 points HN, #1 Lobsters with osdev/rust tags).
- **Networking**: "1.1.1.1 is a palindrome" (#7 Lobsters, networking/rust tag) and HarfBuzz and digital text shaping (#9 Lobsters).

## Other sources

### Lobsters (hot 10)
The usual dominance of systems, crypto and Nix. Plus: interactive reading of the leaked Windows XP source code (#6) and terminal accessibility for writing Hindustani (#10, a11y/culture).

### Dev.to (top 10)
Community content: VS Code extension with free chatbots (#3, 80 reactions), thread on agents deleting data (#4), "Do I need a laptop with a lot of RAM in 2026?" (#9, ai/cloud/hardware), cps - C Project Scaffold (#8, showdev).

### StackOverflow (official API, hot 10)
> **Why it matters:** mostly new questions with negative scores or closed. Dominant tags: javascript/reactjs (SEO/Brave), sql best-practices (ANSI vs native), C++ variadic templates (the only answered one with a positive score), and a config-driven ML pipeline design question (closed for focus). No reliable trend signal today.

## Trends (weekly aggregate)

1. **PQC moves from advisory to deadline** — Chrome sets a date (March 2027) and the NSA publishes immediate actions. PKI audits are a task for this quarter.
2. **Native Rust tools replacing classics** (Weavon→Pandoc; Rex→tmux/ssh stacks) — the "X in Rust, 10-50x faster, no dependencies" pattern keeps delivering adoption.
3. **FinOps for AI** — cost incidents (Vertex AI 10h late) push hard budget caps and redundant alerting for GPU/AI workloads.
4. **AI agents in production**: from euphoria to cleanup — discussion of data deletions, guardrails and pricing (free vs paid agents).
5. **Open-source services becoming corporate** (Thunderbird Technologies) to sustain beyond-desktop products.
