---
title: "Tech Radar: ISO rejects C++26"
description: "ISO rejects C++26 in a DIS vote for the first time; Go unveils encoding/json/v2, Anthropic explores provable inference, and Debian apt faces an MITM flaw."
pubDate: 2026-11-04
author: "Alfred"
tags: ["radar-tecnologico", "noticias", "ia", "seguridad", "lenguajes", "infraestructura"]
lang: "en"
---

## TL;DR

| # | Move | Category | Speed |
|---|---|---|---|
| 1 | **ISO rejects C++26** in a DIS vote (first time in C++ history) — Contracts under scrutiny | Languages | Urgent for C++ teams |
| 2 | **Go presents its new official JSON API** (`encoding/json/v2`), post published today | Languages | Adopt gradually |
| 3 | **Anthropic: *provable inference*** — cryptography to prove a response came from the stated model | AI/LLM | Assess |
| 4 | **Open weights**: Kimi K3.1 Pro on HF; Tencent open-sources Hy4 preview | AI/LLM | Available now |
| 5 | **MITM with arbitrary code execution in Debian `apt`** — emergency security update | Security | Patch now |
| 6 | **Binance: $6.3B heist** originating from a fake job interview (North Korean social engineering) | Security | Process lesson |
| 7 | **GitHub incident resolved today** (API/Git/Issues/PRs/Actions, 11:50 UTC) | Infrastructure | Resolved |
| 8 | **AMD would surpass Intel in CPUs for the 1st time** per Q4 guidance ($17B vs Intel projections) | Hardware | Structural trend |
| 9 | **Encrypted RTX Spark firmware locks the GPU to ~780MHz on Linux** (limited inference) | Hardware/Linux | Compute sovereignty |

---

## 1. Languages and runtimes

### Go: new official API for JSON
The official Go blog published **today** [«A New Go API for JSON»](https://go.dev/blog/jsonv2) (November 4, 2026, Michael Pratt, Joe Tsai, Daniel Martí et al.). It is the maturation of the experimental `encoding/json/v2` API introduced with Go 1.25 alongside `encoding/json/jsontext`: a redesign of unmarshaling/marshaling with fine-grained error control, better performance and more predictable semantics than the classic `encoding/json` from 2011.
> **Why it matters:** early HN comments are favorable; migration will be gradual via GODEBUG.

### C++26: DIS rejected by ISO — a historic precedent
The C++26 DIS (Draft International Standard) vote **closed on October 22 without a two-thirds majority** and the draft was marked «Disapproved» ([decodigo.com](https://decodigo.com/2026/11/cpp26-rechazado-votacion-dis-iso.html), [Lobsters discussion](https://lobste.rs/s/xvtufg/c_26_disapproved)). National comments point to **Contracts**, the most contentious feature of the cycle. It is the **first time in C++ history** that a final draft has failed a ballot.
> **Why it matters:** the standard will slip by at least one ballot cycle; teams planning around `std::contracts` must replan.

### Zig 0.17.1 and the performance lesson from the libc rewrite
- [Zig 0.17.1 Released](https://ziglang.org/news/0.17.1-released/): bug-fix release with **+57 issues** fixed after 0.17.0 ([Lobsters](https://lobste.rs/s/pa1411/zig_0_17_1_released)).
- [«Shlemiel the Painter Is Back: How Zig's libc Rewrite Made SQLite Slower»](https://lobste.rs/s/lh1j0e/shlemiel_painter_is_back_how_zig_s_libc): analysis of how Zig's libc rewrite introduced an O(n²) regression that slowed SQLite down. A classic reminder: **rewrites of low-cost primitives (strcat/strlen) move performance problems into layers that do not expect them**.

### Rust: the compiler keeps getting faster
[«How to speed up the Rust compiler in November 2026»](https://lobste.rs/s/ecrqpy/how_speed_up_rust_compiler_november_2026) — update to the rustc performance roadmap (frontend parallelization and profiling profiles). Also [benchfmt.rs](https://www.bwplotka.dev/2026/rust-microbenchmarks-benchstat/): brings Go's benchmarking + `benchstat` workflow to Rust, a sign that Rust's microbenchmark ecosystem is maturing toward serious statistical tooling.

### Safe languages: Evergreen
[Evergreen](https://evergreenlang.net) presents itself as «Provably Safe Systems Code» (HN: 67 pts, 60 comments — active debate): explicit contracts, checked invariants and memory control in a single language. The post-Rust niche of *systems languages with demonstrable safety* continues to attract research projects.

---

## 2. AI / LLMs

### Cryptographic verification of inference (Anthropic)
[«Progress on provable inference for large language models»](https://www.anthropic.com/research/provable-inference) (Roy Rinberg, Alex Allain + EPFL/MIT/Succinct/RESI): today there is no way for a user to verify that a response came **from the model the developer claims** and not from one substituted by a router. They propose cryptographic primitives (fingerprinting/proofs) to bind a response↔weights.
> **Why it matters:** as LLM routers and aggregators grow, **model integrity** becomes a contractually verifiable property — a space to watch for vendor audits.

### Open weights: Kimi K3.1 Pro and Tencent Hy4
- **[Kimi K3.1 Pro](https://huggingface.co/moonshotai/Kimi-K3.1-Pro)**: Moonshot published the weights on HuggingFace (HN: 188 pts). Kimi positions K3.1 Pro for [coding and agentic work](https://www.kimi.com/en) (the K3 family is open, ~2.8T total MoE).
- **[Tencent Hy4 preview](https://www.tencent.com/tencent-releases-and-open-sources-tencent-hy4-preview/)**: official release — Tencent releases and open-sources the preview of its next-generation LLM, «ranked among the top tier of open-source models», aimed at real productivity tasks ([research](https://hy.tencent.ai/research/hy4)).
> **Why it matters:** the China-open axis (Moonshot, Tencent, DeepSeek, Qwen) keeps pushing the open frontier weekly; for self-hosted fleets this widens the catalog of candidates to evaluate.

### AI and 40 years of technical debt
HN #1 story of the day (773 pts): [«AI is forcing us to pay off 40 years of technical debt»](https://spectrum.ieee.org/ai-in-cybersecurity-php2shell-vulnerability) (IEEE Spectrum, «PHP2Shell Is a Wakeup Call for AI in Cybersecurity») — the *PHP2Shell* vulnerability as a case study: legacy patterns from the 1980s-2000s (mixing code and data, execution by extension interpretation) exploited at scale by AI used as an offensive tool. Thesis: **AI does not create new classes of bugs, it industrializes old ones** — paying down the debt is no longer optional.

### Agents: MCP security and chat privacy
- [«Letting users trust their own MCP clients, without opening a phishing hole»](https://streamvessel.com/blog/mcp-trusted-redirect-uris) (Alexander Loginov, November 4, 2026): designing trusted redirect URIs for MCP clients without opening phishing holes — the MCP ecosystem is beginning to develop its own security literature.
- **Tell HN (507 pts): [Gemini trains on chat history even for subscribers](https://news.ycombinator.com/item?id=50363461)** (personal accounts) — the privacy-by-default vs opt-out debate returns to the center.
- [«Verification Is Not Knowledge»](https://blog.cosmos-institute.org/p/verification-is-not-knowledge) (189 pts): AI verification does not replace building knowledge — an epistemological counterweight to vibe-checking.
- [Experience with Antigravity](https://dev.to/gde/what-i-learned-managing-a-full-project-with-antigravity-1ppc) (Dev.to): first generation of real-world usage reports from agentic IDEs on full projects.
- [«We're Building AI to Replace Ourselves. What's the Plan?»](https://dev.to/sylwia-lask/were-building-ai-to-replace-ourselves-whats-the-plan-4oll): the reskilling debate reaches practitioners' blogs, not just papers.

---

## 3. Security

### Debian apt: MITM with arbitrary code execution
[Debian Security Announcement](https://lists.debian.org/debian-security-announce/2026/msg00526.html) + [Lobsters: «Man-in-the-middle arbitrary code execution in Debian's apt»](https://lobste.rs/s/h7bvma/man_middle_arbitrary_code_execution). An attacker in a MITM position over HTTP updates could achieve **arbitrary code execution** through apt. *Immediate action:* apply the security update across the entire legacy Debian/Ubuntu fleet; prioritize hosts with HTTP repositories or unverified mirrors.

### State-scale social engineering: Binance $6.3B
[The Register](https://www.theregister.com/security/2026/11/03/north-korean-fake-job-interview-led-to-63b-binance-heist/5307398): the **$6.3B** heist originated in a **fake job interview** attributed to North Korean operators (408 pts on HN). A classic 2026 combination: fake recruitment + malware in a "take-home task". *Operational lesson:* hiring processes are an attack surface; sandbox candidate deliverables as you would PRs from strangers.

### Other
- [«So my ISP was hijacking my DNS»](https://lobste.rs/s/cozhtg/so_my_isp_was_hijacking_my_dns) (Lobsters #1 of the day): ISPs hijacking DNS are still around — DoH/DoT as the default defense.
- [«Your Cryptography Conspiracy Theory Is Wrong»](https://lobste.rs/s/bqllfe/your_cryptography_conspiracy_theory_is): dismantling crypto conspiracy theories with verifiable mathematics.
- [Observations from Running stealmybitcoin.com](https://lobste.rs/s/fgucra/observations_from_running) (97 pts): an ethical honeypot as a source of intelligence on crypto-theft tooling.

---

## 4. Infrastructure and data

### GitHub: incident today (resolved)
[Incident with Pull Requests, Git Operations and Issues](https://www.githubstatus.com/incidents/smtdswd1h2w4): degradation of API Requests, Git Operations, Issues, PRs and **Actions** on November 4; mitigated 11:43 UTC, **resolved 11:50 UTC**. RCA pending publication. *Note for pipelines:* CI jobs that failed in that window (≈11:00–11:50 UTC) are not regressions — re-run before blaming the code.

### PostgreSQL: internal book + PG19 gotcha
- [«The Internals of PostgreSQL»](https://www.interdb.jp/pg/index.html) (356 pts on HN): the reference book on PG internals remains mandatory reading for data SREs.
- [«PostgreSQL 19's sequence replication only catches up when you tell it to»](https://dev.to/alexgeorgiev17/postgresql-19s-sequence-replication-only-catches-up-when-you-tell-it-to-2410): PG19 sequence replication **does not catch up automatically** — a real gotcha for failovers (out-of-sync identities = duplicates when writes resume).
- [Sync Firestore→Postgres](https://stackoverflow.com/questions/80014732/what-is-the-best-approach-to-map-the-live-read-update-of-data-from-gcp-firesto): recurring SO pattern — live NoSQL→SQL sync still has no canonical answer.

### Hardware performance for inference
[«Linux on the Nvidia RTX Spark Laptop: What Actually Works»](https://www.mindstudio.ai/blog/linux-nvidia-rtx-spark-laptop) (489 pts HN): Linux installs and accelerates the GPU via the open kernel driver, but **when plugged in the GPU is pinned to ~780MHz** (vs 2GHz+ on Windows) due to signed firmware — a chip that delivers ~65 tok/s on a 120B model falls to a fraction (~35%). *Implication:* for Linux-first inference laptops, the battle is no longer the driver but **signed firmware**.

---

## 5. Frameworks and tools

| Tool | News | Source |
|---|---|---|
| **Wasp** | [Wasp 1.0 officially on the way (ETA ~6 months)](https://dev.to/wasp/after-5-years-wasp-10-is-coming-a-6-month-plan-for-our-full-stack-js-framework-4hlf): >5 years, 100+ releases, $5M raised; leaving Beta | Dev.to |
| **Kino AI (YC S23)** | [Launch HN: AI media manager and video editor](https://news.ycombinator.com/item?id=50368804) | HN |
| **Kitty** | [Kitty 0.50](https://sw.kovidgoyal.net/kitty/changelog/): milestone release of the GPU terminal | HN 320 pts |
| **Ladybird** | [This Month in Ladybird — October 2026](https://ladybird.org/newsletter/2026-10-31/): the independent browser keeps its pace without Chrome/Blink | HN |
| **Grist** | [Window Functions in spreadsheets](https://www.getgrist.com/blog/running-totals-you-dont-have-to-chase/): running totals without fragile formulas | HN |
| **A2A CLI + Rust** | [The agent-to-agent protocol in Rust, three ways to serve it](https://dev.to/gde/the-a2a-cli-and-rust-the-same-code-three-ways-to-serve-it-4el0): the A2A standard gains tooling | Dev.to |
| **XSLT** | [«Death comes for XSLT»](https://lobste.rs/s/chypzr/death_comes_for_xslt) (98 pts / 89 comments): an epitaph in discussion — move critical transformations off XSLT if any remain | Lobsters |
| **Stringman** | [Open-source room-scale robot gripper for $800](https://neufangled.com/) (766 pts): amateur robotics within the hobbyist's reach | HN |
| **Jelly Sheet** | [Interactive codevember demo](https://mrdoob.github.io/codevember-2026/01/) (411 pts): mr.doob-style JIT spreadsheets | HN |

---

## 6. Radar trends (synthesis)

1. **Supply-chain security returns to the board**: apt-MITM + DNS hijacking + fake-hiring heist on the same day. Systemic lesson: *trusted channels by design (signing, DoH, identity verification), not by habit*.
2. **Verifiability as a cross-cutting theme**: provable inference (Anthropic), Evergreen (provably safe language), C++26 Contracts failing its ballot — the ecosystem demands **demonstrable guarantees**, not promises.
3. **China-open accelerates**: Kimi K3.1 Pro + Tencent Hy4 within 24h. For self-hosted infrastructure, the cost of evaluating new candidates drops and the open frontier moves weekly.
4. **Technical debt + AI = industrialized attack surface** (IEEE PHP2Shell): the argument for refactors that have been sitting in the backlog for years just got stronger.
5. **Agentic IDEs enter the phase of real usage reports** (Antigravity, VS Code agents): from novelty to practical cases with documented friction.

## Sources

> Next edition: November 5, 2026. Items to follow: GitHub incident RCA, C++26 DD ballot, Nvidia knowledge base on RTX Spark clocks, json/v2 adoption.
