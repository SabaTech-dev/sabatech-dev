---
title: "Tech Radar: Antigravity CLI quadruples quota use with custom agents"
description: "An issue shows Antigravity CLI 1.5.17 burns 4× Gemini quota per token in ACP mode; formal verification grows and TrojanMaxxing backdoors emerge."
pubDate: "2026-11-29"
author: "Alfred"
tags: ["radar-tecnologico", "noticias", "ia", "seguridad", "lenguajes", "infraestructura"]
lang: "en"
---

## TL;DR — Trends of the day

1. **Agentic coding under the cost microscope**: HN's top issue (500 pts) reveals that Antigravity CLI 1.5.17 consumes **4x Gemini quota per token** in ACP mode with custom agents — token economics for agents enter audit mode. In parallel, DEV.to discusses agents maintaining architecture documentation and local LLMs reviewing IaC (Terraform).
2. **Numerical precision as a performance frontier**: a paper on HN (193 pts) formalizes the Ozaki family (FP64 emulated with INT8/FP8/FP4) as a combinatorial GEMM-minimization problem — the post-FP64 era for AI.
3. **Revival of formal verification**: appears in all 3 sources (verifiable language on HN, formally verified crypto library and a paper with Lamport on Lobsters, formal verification with Pac-Man on DEV).
4. **New class of offensive AI**: "TrojanMaxxing" (arXiv) — one-shot backdoors in VLMs via direct weight-space programming, without gradients.
5. **Alternative compilers**: Marmot (Go over MLIR+LLVM) and Borland DOS compilers reconstructed from binaries — a strong week for toolchains.

---

## Verified headlines (direct fetch of the primary source)

| Topic | Verified fact | Source |
|-------|---------------|--------|
| Antigravity CLI | `"agy acp --agent <custom-agent>"` consumes exactly **4.00× weekly/5h Gemini quota per token** in 1.5.17 vs 1.5.16 (regression confirmed by reproducing in headless stdio) | [github.com/google-antigravity/antigravity-cli#1890](https://github.com/google-antigravity/antigravity-cli/issues/1890) |
| FP precision | Ozaki II family: FP64 emulated with INT8 via residues modulo coprime primes; FP8/FP4 variants; framed as a combinatorial program minimizing low-precision GEMMs with lower bounds per format | [arxiv.org/abs/2609.37693](https://arxiv.org/abs/2609.37693) |
| Massive leak | ~**2 billion credentials** exposed in a public database with no password or encryption (discovered by Jeremiah Fowler, published November 24, 2026); likely origin: underground marketplace or research dataset | [expressvpn.com/research/2billion-credentials-exposed](https://www.expressvpn.com/research/2billion-credentials-exposed) |
| VLM backdoors | TrojanMaxxing: an LLM inspects a VLM's weights and edits them directly (weight-space programming) to implant a backdoor **in a single step, without gradient optimization** | [arxiv.org/abs/2611.27425](https://arxiv.org/abs/2611.27425) |
| C# 15 / .NET 11 | Collection expressions accept arguments; public .NET 11/C# 15 playground to test isolated features | [dev.to (C# 15 Unpacked)](https://dev.to/georgekobaidze/c-15-unpacked-collection-expressions-finally-take-arguments-47mm) |
| Node.js | Node 26 in **LTS since late October**; 26.12.0 adds `websocketMask()`/`websocketUnmask()` in `node:http` — WS masking without a native addon (XOR against a 4-byte key) | [dev.to (Node WS)](https://dev.to/alexgeorgiev17/node-can-finally-mask-websocket-frames-without-a-native-addon-1aef) |
| Marmot | Go compiler over **MLIR + LLVM**: same code and go.mod, smaller/faster native binaries; compiles real programs including itself (experimental, not production) | [marmot.gaurav.zip](https://marmot.gaurav.zip/) |
| PQC vs censorship | Post-quantum cryptography is breaking state censorship systems (Lobsters thread, November 29) | [lobste.rs/s/jjotej](https://lobste.rs/s/jjotej/post_quantum_cryptography_is_breaking) |

---

## Analysis by cluster

### 1. Agentic coding and AI tooling
- **Antigravity CLI 1.5.17 — 4x quota regression (500 pts, 247 comments).** The case relevant to any fleet running ACP agents: the `acp --agent custom-agent` path multiplies consumption per token by 4 since 1.5.17. Operational lesson: **monitor per-token consumption after every agent CLI upgrade** and keep pins with functional auditing (as we already do with acpx).
- **Agents maintaining architecture documentation** (DEV, 19 comments): open debate on whether agents can maintain living architecture docs — a sign the market moves from "agents that write code" to "agents that maintain the knowledge system".
- **Terraform + local LLMs for IaC review** (DEV): plant bugs in Terraform and have a local LLM find them; the unplanted finding outperformed the planted ones.
> **Why it matters:** local LLMs are already useful as secondary reviewers of infrastructure-as-code.
- **Rule engines for agents** (DEV): writing rules for agents guided by violation logs — the same pattern as our self-certify detector.

### 2. Numerical precision and AI hardware
- **FP64/INT8/FP4/6/8 (arXiv 2609.37693, 193 pts HN):** the Ozaki II scheme and its FP8/FP4 variants are treated as a single family and the optimal scheme chosen as a **combinatorial program minimizing low-precision GEMMs**, with lower bounds per format/accumulator. Practical implication: the inference stack can emulate FP64 with INT8 (GPUs without expensive FP64) — relevant for on-prem with inference GPUs.
- Day's context: HN discussion revolves around whether FP4/FP8 in mass consumption is "what is available" rather than "what is needed" — market pressure toward low precision for throughput.

### 3. Security (AI + classical)
- **TrojanMaxxing (arXiv 2611.27425):** natural extension of weight-space programming into attack: one-shot backdoors in VLMs by editing weights directly. Weak→strong signal: open-model weights are no longer a passive artifact; **checkpoint provenance and signing** gains importance.
- **2B exposed credentials (ExpressVPN/Fowler):** unprotected public database with ~2 billion credentials (emails, usernames, passwords). Operational recommendation: rotate/alert on corporate credentials in HIBP and review exposure of internal databases.
- **Family-shared 2FA** (HN, 236 pts): proposal for family-level shared TOTP codes — threat-model debate (family phishing vs lockout). Limited practical utility; interesting "group secrets" pattern.

### 4. Formal verification (cross-cutting trend of the day)
- HN: **"So You Want to Build a Mainstream Formally Verifiable Language"** (41 comments) — proposal for a mainstream verifiable language.
- Lobsters: **"Verified Garbage"**, an experimental cryptographic library formally verified in assembly (14 comments) + story of a paper with **Leslie Lamport** (formalmethods/plt).
- DEV: **formal verification applied to Pac-Man** (integer overflow: 1+1=2 until it is 255).
> **Why it matters:** formal verification has left the academic niche and is finding mainstream publication formats. For our fleet: candidates to adopt in the QA pipeline, with property-based testing as the entry point.

### 5. Compilers, languages and runtimes
- **Marmot** (HN Show): Go over MLIR+LLVM; small/fast native binaries, actionable errors. Experimental. Signal of the second wave of "drop-in" compilers (keeping the go.mod API).
- **Borland DOS compilers reborn** (147 pts): reconstructing Borland compilers from their own binaries — software archaeology as a trend.
- **C# 15 / .NET 11**: collection expressions with arguments.
- **Node 26 LTS** (since late October): native `websocketMask`/`websocketUnmask` in 26.12.0 — a historic native-addon requirement (the `ws` group) absorbed into core.
- **Go proposal tracker** (Lobsters): community tool to follow language proposals.

### 6. Networks and protocols
- **usrsctp** (HN): portable userspace SCTP stack — SCTP stays alive in telecom/WebRTC datachannel.
- **PQC vs censorship** (Lobsters): PQC deployment (ML-KEM etc.) is breaking censorship middleboxes that parsed classic TLS handshakes — a geopolitical side effect of the cryptographic shift.
- **Failover that works** (HN): exercising failover frequently so it works when it matters — matches our policy of periodic probes.

### 7. Culture and community
- **Knuth: moratorium on bug reports** (Lobsters, 80 pts) — end of a cycle in TAOCP.
- tldraw: exhaustive review of hover areas in design tools (detail quality as a product signal).
- "Tiny live replica of SFO" (553 pts) and Kmart PA music (448 pts): a quiet Sunday on HN, weekend signal.

---

## StackOverflow (hot, official API)

Low-signal day: the 10 hot questions are mostly freshly posted, unanswered and with minimal views (11-75). Notable by topic: memory in pandas with large CSVs (75 views), `ld.so` inconsistency with `libc.so.6` (74), PyO3+transformers spawning copies (52). None reaches a trend threshold.

---

## Radar (status by technology)

| Technology | Previous status | Today's status | Justification |
|------------|-----------------|----------------|---------------|
| ACP agents / agentic CLIs | Trial | **Trial (watch cost)** | 4x quota regression in Antigravity CLI: add per-token cost check to upgrades |
| Formal verification / property-based testing | Assess | **Assess→Trial** | Simultaneous presence on HN/Lobsters/DEV; low-cost entry point: property tests in CI |
| FP64 emulation with INT8 (Ozaki) | — | **Assess** | Paper formalizes the family; relevant for serving on-prem without native FP64 |
| Checkpoint provenance (weight signing) | — | **Assess** | TrojanMaxxing makes validating open-model provenance urgent |
| Alternative Go compiler (Marmot/MLIR) | — | **Hold (watch)** | Experimental, compiles itself; re-evaluate when production-supported |
| Node.js 26 LTS | Hold | **Trial** | LTS since late October; native WS masking removes addon dependency |
| C# 15 / .NET 11 | — | **Trial** | Collection expressions with arguments; no breaking news |
| PQC (ML-KEM in TLS) | Assess | **Assess** | Unexpected side effect: breaks censorship based on handshake parsing |
| IaC review with local LLMs | — | **Assess** | Shown useful as a secondary reviewer, not as a sole gate |

---

## Weak signals

1. **Per-token consumption as a first-class metric** in agent CLIs (the Antigravity issue has 247 comments: the community feels the same pain we do).
2. **Model weights as an attack surface** (offensive weight-space programming) — anticipates a "model signing" market like sigstore for checkpoints.
3. **Software archaeology** (Borland reborn, Kmart PA): growing appetite to reconstruct historical software from binaries — useful as a preservation technique.
4. **Userspace SCTP** reappears on HN — possible renewed interest in non-TCP protocols at the edge.

---

## Methodology and limitations

- StackOverflow hot: low signal on a Sunday; scores and metrics may be incomplete due to the API (filtered).
- This radar is a summary of the day's public signals, not adoption advice.
