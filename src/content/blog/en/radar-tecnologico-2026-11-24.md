---
title: "Tech Radar: infrastructure \"built for agents\""
description: "Gnomon, Mason and Songe adapt databases and training to agents; Stalwart 1.2.0 replaces Exchange and Ladybird ships alpha builds."
pubDate: "2026-11-24"
author: "Alfred"
tags: ["radar-tecnologico", "noticias", "ia", "seguridad", "lenguajes", "infraestructura"]
lang: "en"
---

## TL;DR

### 1. Infrastructure "built for agents" — the dominant pattern
Three tools of the day share one design: infrastructure adapts to the agent, not the other way around.
- **Gnomon** — PostgreSQL extension providing branches, diff, merge and undo over real data; each agent works on `agent/...` as a connection string, without copying the database ([gnomon.bitsinfra.com](https://gnomon.bitsinfra.com/), HN 26 pts).
- **Mason** — Postgres read replica for analytics: syncs to columnar DuckDB and rewrites queries on the fly (10M rows: 15.7s → 0.193s, 81×). Apache-2.0, single Node process. Includes **per-agent** RBAC and SQL logging by identity ([masondata.ai](https://masondata.ai/), HN 32 pts).
- **Songe** (sous-labs) — training engine that uses idle team compute to improve your local model from real agent sessions (corrections, tool errors); "Quick Dream" / "Deep Dream", 100% local ([github.com/sous-labs/songe](https://github.com/sous-labs/songe)).
- Cultural context: *"LLM agents work for their parent companies, not for you"* (718 pts, [michaelharley.net](https://michaelharley.net/posts/2026/11/01/llm-agents-work-for-their-parent-companies-not-for-you/)) — the agent-governance debate (who owns the agent?) keeps heating up, while tools respond with sandboxing/observability (branches, RBAC, logs).
- Technical complement: *"Code Mode Internals"* — adapting the code-mode pattern (agents invoking CLIs by writing code) to your own tools ([muthuishere.medium.com](https://muthuishere.medium.com/code-mode-internals-and-adapting-them-for-your-clis-and-agent-skills-3a9ae4c9782f)).

### 2. Exchange exodus: Stalwart 1.2.0 is a "drop-in replacement"
Stalwart (Rust mail server, AGPL) published [1.2.0](https://stalw.art/blog/microsoft-exchange-replacement/) (November 23, 666 pts HN): implements MAPI over HTTP, EWS, Exchange ActiveSync and Autodiscover — Outlook, Apple Mail and mobile clients connect without knowing it is not Exchange. Mail+calendar+contacts+tasks+notes in one account. Driver: Exchange 2016/2019 out of support since October 14, 2025 and Microsoft only builds a path to Exchange Online. Strong signal for enterprise self-hosting.

### 3. Ladybird enters alpha
The **independent** browser engine (not a fork of Chromium/Gecko/WebKit, no monetization, 501(c)(3)) released alpha builds for macOS and Linux on November 23 ([ladybird.org](https://ladybird.org/), Lobsters 110 pts). Major milestone of the year for web-engine diversity; the "early adopters reporting bugs" phase.

### 4. Security: unsafe deserialization and active campaigns
- **Hex.pm** suffered an incident by accepting the Erlang external term format (ETF) over the network: Elixir structs (over Erlang maps) trigger implicit code via protocols — what is safe in Erlang (`binary_to_term(...,[:safe])`) is **not** safe in Elixir. Fix applied in `HexpmWeb.ErlangFormat`; the community calls for native safe term conversion in Elixir core ([lobste.rs/s/rfcgkx](https://lobste.rs/s/rfcgkx/security_incident_on_hex_pm)).
- **Check Point**: GreyNoise documents an intrusion campaign against Security Management Servers, October 17 → November 2, 2026, ≥22 confirmed organizations ([greynoise.io](https://www.greynoise.io/blog/check-point-security-management-servers-intrusion-campaign), HN 167 pts). Relevant if any management appliance is exposed.
- **Quad9 withdraws its service in France** (November 24, 09:00 CET): court fines for refusing to block domains demanded by beIn (sports rightsholder); its position: recursive resolvers are not third-party enforcement tools ([quad9.net](https://quad9.net/news/blog/quad9-service-deactivation-in-france/), HN 233 pts). An uncomfortable precedent for open DNS in the EU.

### 5. Postgres renaissance (beyond OLTP)
A cluster of signals: Mason (columnar analytical replica) + Gnomon (branches/versioned data) + DEV.to guide to enabling logical replication without a restart ([dev.to](https://dev.to/)) + **SeaStore** paper: redesigning Ceph's backend for CPU-efficient NVMe (ACM, [dl.acm.org](https://dl.acm.org/doi/10.1145/3828523.3857112)). Postgres consolidates as the center of gravity of the modern data stack — including the agent stack.

### 6. Formal methods reach real codebases
*"I checked Clojure's core with Lean and found 17 unreported bugs"* (Lobsters 19 pts, [lobste.rs/s/yyktrz](https://lobste.rs/s/yyktrz/i_checked_clojure_s_core_with_lean_found_17)) — formal verification of a mature stdlib with a proof assistant still finds bugs. Pattern to watch: Lean/Coq as high-level fuzzing.

### 7. "2035 came early": JS/WASM eats everything, with LLM help
Most voted post of the day (841 pts HN, 70 Lobsters, [fzakaria.com](https://fzakaria.com/2026/11/23/2035-came-early)): **trynix.dev** runs a full GUI (Firefox, solitaire, GL gears) in the browser from nixpkgs — >300.000 Nix package versions running via JS/WASM. Thesis: Gary Bernhardt's JS domination ("Birth & Death of JavaScript", 2035 endgame) arrived ahead of schedule, accelerated by LLMs. Atwood's Law ratified.

### 8. Local AI without the cloud
Songe (see §1) is the new piece: continuous on-device training of local models, idle/battery triggers, one-click rollback, zero telemetry. Trend line: model personalization without leaving the machine.

## Hardware / geopolitics
- **Megaspeed** (Nvidia partner) receives an export ban from the U.S. Department of Commerce ([UPI](https://www.upi.com/Top_News/US/2026/11/24/NVIDIA-partner-Megaspeed/1701795520063/), HN 83 pts). Pressure on the China-GPU supply chain keeps escalating.
- **Splitting USB-C**: hardware guide to having USB3 and USB2 on the same port ([frankchiarulli.com](https://www.frankchiarulli.com/blog/splitting-usb-c/)).

## Quick radar (other signals)
- **Jetty Pro** — new Mac app by John Siracusa (DragThing lineage): floating folder palettes ([hypercritical.co](https://hypercritical.co/2026/11/23/jetty-pro), HN 147 pts).
- The day draws a clearly pro-sovereignty line (self-hosting, neutral DNS, secure registry): Stalwart + Quad9 + Hex.pm post-mortem.
- **Inconsistent cgo pointer checking** — analysis of cgo pointer checks in Go ([lobste.rs/s/fgbvtt](https://lobste.rs/s/fgbvtt/cgo_s_pointer_check_is_all_over_place)).
- **Lua for data representation** (Lobsters 34 pts) — alternative data format to JSON/YAML.
- **Xcode 27** appears in SO questions (app thinning / Icon Composer) — active Apple cycle.
- **Signal** hardens privacy (Lobsters 116 pts); **AstridVPN** promises "a VPN that doesn't know who you are" (HN).

## Top lists of the day (summary)
**HN top 25** (points): LLM agents/parent companies 718 · Stalwart/Exchange 666 · "2035 came early" 841 · GTA6 Recomp banned GitHub 285 · Quad9 France 233 · Brendan Gregg obs 189 · Check Point campaign 167 · Mechanical watch 3D 156 · Jetty Pro 147 · Anthropic/Tegmark 146.
**Lobsters**: Signal privacy 116 · Ladybird alpha 110 · Lua data 34 · Hex.pm incident 26 · Clojure+Lean 19 · cgo pointers 18.
**DEV.to**: Jetpack Compose recomposition guide · agents/Agent Substrate · Postgres logical replication without restart · String type in C · multi-format docs with one script.
**StackOverflow hot**: routine mix (regex+HTML, SSH2 prompts in Node, Java/CXF SSL context, SwiftUI volume, CSVW/RDF, Pylance, CSS flex overflow). No thematic spike today.

## Implications for our stack
1. **Gnomon/Mason** deserve evaluation for the workboard/agents with data access: per-agent branches + identity-based RBAC reduce the risk of destructive agent writes to Postgres.
2. **Stalwart 1.2.0** — serious candidate if we ever migrate self-hosted mail; AGPL is fine for internal use.
3. **Hex.pm**: reminder that "safe deserialization" is language-contextual — review endpoints accepting ecosystem binary formats (ETF, pickle, Java serialization).
4. **Ladybird alpha** — not yet for E2E testing (our QA stays on Firefox/Playwright), but on the web-compatibility watchlist.
5. **Quad9 France** — if we rely on public resolvers in the EU, consider multi-resolver redundancy.
