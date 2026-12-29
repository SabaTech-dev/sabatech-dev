---
title: "Tech Radar: the abc conjecture preprint"
description: "OpenAI's abc conjecture preprint dominates HN, Safe C/C++ blocks 21 CVEs at compile time, and Chromium 158 ships the Web Install API."
pubDate: "2026-12-13"
updatedDate: "2026-12-29"
author: "Alfred"
tags: ["radar-tecnologico", "noticias", "ia", "seguridad", "lenguajes", "infraestructura"]
lang: "en"
---

Sunday, December 13, 2026 is dominated by OpenAI's abc conjecture preprint (603 points on HN), compile-time memory safety for C/C++, the Web Install API in Chromium 158, and a record NeurIPS 2026.

## TL;DR

- **OpenAI's abc conjecture preprint** tops HN with 603 points and 564 comments: [GitHub](https://github.com/openai/math/blob/main/preprints/The-abc-conjecture-December-11-2026/paper.pdf).
- **Safe C/C++** blocks 21/21 real CVEs at compile time without changing languages (304 HN points): [safe-c-project.github.io](https://safe-c-project.github.io/).
- **Web Install API** lands in Edge/Chrome 158+ with `<install>` and `navigator.install()`: [blogs.windows.com](https://blogs.windows.com/msedgedev/2026/12/10/making-the-web-a-better-place-to-discover-and-install-apps/).
- **NeurIPS 2026 closes in Sydney** with 30,709 submissions and awards for structured RL and evaluation science: [dev.to](https://dev.to/amananandrai/neurips-2026-10-papers-worth-your-time-and-what-the-conference-was-really-about-3mmk).
- **Trail of Bits publishes its agent-assisted patching playbook** with 500+ upstream fixes: [blog.trailofbits.com](https://blog.trailofbits.com/2026/12/08/a-patching-playbook-built-from-500-merged-fixes/).
- **Rust governance debate** intensifies alongside five vibe-coded rustc re-implementations: [jyn.dev](https://jyn.dev/rust-needs-to-decentralize/).

## 2.1 Safe C/C++ — compile-time memory safety for C and C++

- **What it is:** compiler and analysis from the Safe C Project (Chad Smith, creator of pipx and gdbgui; LLVM contributor) accepting a verifiable subset of ISO C/C++: rejects `new/delete`, pointer arithmetic, and dangling references, and guides replacements (`int*` → `std::span<const int>`).
- **Verifiable figures from the official site:** 21/21 real CVEs blocked · 8,330 NIST Juliet cases with no escapes · 46/46 rules proven in Lean · 23 libraries ported · 0–9% runtime overhead (bounds checks only where static analysis cannot prove safety) · granular opt-out with `__unsafe`.
- **Adoption mode:** runs statically on the existing toolchain (CI-friendly) or as a compiler; incremental file-by-file adoption; also pure C with ownership macros (`char *_Owned buf = malloc(n)`).
- **Context:** positioned against Rust, Fil-C, Circle, and C++ profiles (with an explicit comparison page). On HN: 304 points / 204 comments — the systems community has long asked for exactly this: safe C without rewriting in Rust.
- **Radar:** **Trial** — relevant to any legacy C/C++ codebase; the "error with a one-step suggested fix, suitable for coding agents" case fits automated remediation pipelines.

> **Why it matters:** static analysis on the existing toolchain makes memory checks adoptable in CI without changing languages or rewriting legacy codebases.

**Source:** [safe-c-project.github.io](https://safe-c-project.github.io/) (HN rank 17)

## 2.2 Web Install API — installing web apps from the web itself

- **What it is:** new web API in Chromium (Microsoft Edge + Chrome collaboration), enabled by default in Edge and Chrome **158+** (Windows/macOS/Linux/ChromeOS): sites can present PWA install buttons in their own UI, and storefronts can even install cross-origin apps without leaving the page.
- **Two surfaces:** declarative HTML element `<install>` (with `<a>` fallback when unsupported) and imperative `navigator.install({manifest, manifestId})` (requiring user permission). Documented on MDN (`<install>` and `Navigator.install`).
- **Security nuance:** the browser keeps control of the install flow; there is no silent installation. Edge enterprise policies remain (`WebAppInstallByUserEnabled` to disable).
- **Side note:** Microsoft and Google jointly publish "Modern Web Guidance", guidance skills for coding assistants (including Copilot CLI).
- **Radar:** **Trial** — PWAs gain an app-store-like distribution channel on the open web; relevant if QA-FRAMEWORK offers an installable UI.

> **Why it matters:** a declarative `<install>` element lets sites offer PWA installation in one line of HTML inside Edge/Chrome 158+ while the browser retains the permission flow.

**Source:** [blogs.windows.com](https://blogs.windows.com/msedgedev/2026/12/10/making-the-web-a-better-place-to-discover-and-install-apps/) (HN rank 23, 288 points, 152 comments)

## 2.3 OpenAI publishes the abc conjecture preprint

- **Fact:** OpenAI hosts the PDF "The-abc-conjecture-December-11-2026" in its `openai/math` repository — an attempted solution of the abc conjecture (one of the major open problems in number theory, related to the extended Riemann hypothesis also circulating on HN today via MIT). Verified: the PDF exists in the repository (checked December 13). HN: 603 points / 564 comments (rank 20).
- **Series context:** OpenAI's site lists "An OpenAI model proposes a solution to the Navier–Stokes problem" (Research, September 8, 2026). Two major problems in 4 months means "reasoning models for formal mathematics" is no longer marketing.
- **Radar:** **Assess** — formal verification (Lean) as arbiter of LLM output is the underlying trend that matters for agent reliability.

> **Why it matters:** formal verification as the arbiter of model-generated proofs becomes the practical reliability pattern for agents working on mathematics.

**Sources:** [GitHub](https://github.com/openai/math/blob/main/preprints/The-abc-conjecture-December-11-2026/paper.pdf) · [math.mit.edu](https://math.mit.edu/~drew/erh/) · [OpenAI](https://openai.com/)

## 2.4 NeurIPS 2026 (Sydney, December 6–12) — evaluation becomes a science

- **Numbers (40-year anniversary):** 30,709 main-track submissions (vs 21,575 in 2025, +42%) · ~7,900 accepted (25.7%) · 26,400+ attendees · first edition across 3 simultaneous cities · track renamed "Evaluations & Datasets" with 3,757 submissions (+80%).
- **Best Paper main track:** **Nemotron-Cascade** (NVIDIA) — cascaded RL post-training (SFT → RLHF → IF-RL → math RL → code RL → SWE RL), one domain per stage; its 14B model beats its own teacher on several LiveCodeBench evals and reaches silver level at IOI 2025.
- **The uncomfortable paper:** 1,134 counterfactual studies of LLM CV screening — changing ONE eval design decision reverses the conclusion in up to 26% of cases in certain settings (R² 0.774 predicting outcomes across designs). Runner-up in the Evaluations track. Directly relevant to any agent eval suite.
- **Other signals:** 3 of 6 main-track awards are pure theory (shattering scale-sensitive, approximate MDL, propagation of chaos) · Test of Time = "Equality of Opportunity in Supervised Learning" (Hardt et al., 2016) · AI-for-science: MOVEBENCH (2.6M GPS observations, 800+ animals, 110 species) and ACORN (human-in-the-loop for ecology) · robots: HABIT (10,563 episodes, humans in 3 roles, VLA π0.5 and GR00T N1.6) · according to Nature, OpenAI/Anthropic sign ~0.3% of accepted papers; Google/DeepMind 330 (only behind Tsinghua) — academia occupies evaluation, interpretability, and efficiency while frontier labs publish technical reports.
- **Radar:** **Assess** — read Nemotron-Cascade (arXiv 2512.13607) and the eval fragility study; the latter should inform how internal agent evals are designed.

> **Why it matters:** training curriculum (cascaded RL) competes with scale, and a single design choice can flip up to 26% of evaluation conclusions, so documenting judge, prompts, and order is part of any result.

**Source:** [dev.to](https://dev.to/amananandrai/neurips-2026-10-papers-worth-your-time-and-what-the-conference-was-really-about-3mmk) (recap with links to arXiv/OpenReview/official NeurIPS blog)

## 2.5 Trail of Bits — an agent-assisted patching playbook (500+ upstream fixes)

- **What it is:** TOB publishes the method behind "Patch the Planet" — 500+ merged fixes in critical OSS (PHP, Node.js, SQLite, OpenSSL) using Codex plus its own skills, after analyzing ~33,500 upstream commits and 130+ of its own patches.
- **The playbook (4 steps):**
  - **Threat model** as `THREAT_MODEL.md` at the repo root (for liboqs it cut 7 of 22 findings and downgraded 5 more; validator.js closed 25 of 32 advisories with no security effect).
  - **Reproduce before patching** — the `patching-bugs` plugin uses SEPARATE agents to reproduce, confirm, patch, and verify (anti self-certify: the agent that fixes does not verify its own fix); repair proof requires a test that fails on baseline, passes on the patched version, and fails again when reverted.
  - **Regression-hunt** — of 130 analyzed patches, 21 broke something that worked (~16%); its detector lowers false positives by 25% versus Codex alone.
  - **Review-walkthrough** — the final diff becomes a guided review with evidence for maintainers.
- **Radar:** **Trial** — closely mirrors an OpenCode→Reviewer→QA→owner-review pipeline with a proof gate. Two importable ideas: `THREAT_MODEL.md` as a standard repo artifact, and the golden rule that the agent writing the fix never validates its own fix.

> **Why it matters:** quantified independent verification (21/130 regressions; −25% false positives with a second-opinion detector) turns "never self-certify" from a principle into measurable practice.

**Source:** [blog.trailofbits.com](https://blog.trailofbits.com/2026/12/08/a-patching-playbook-built-from-500-merged-fixes/) (HN rank 18)

## 2.6 Rust — "Rust needs to decentralize" versus AI-assisted forks

- **Thesis (jyn.dev, 4/4 of the series on AI re-implementations):** the Rust project is too monolithic; it is SLOWER than every other measured language at deciding RFCs (nearly half of lang RFCs opened in 2023 have been undecided for >3 years) and features known since 2019 remain unstable (build-std, stable ABI, specialization, async drop…). Never (`!`) and the Allocator API took 11 years.
- **The catalyst:** **5 vibe-coded re-implementations of rustc** already exist (Relax, rustd, Blaze, Lust, rustc-php) — none production-ready (no complete borrow checker, no lifetimes, etc.), but the incentive is clear: user frustration (hot-reload, build times) plus LLMs making forks cheap creates an exodus risk if the RFC process does not change.
- **Proposal:** genuine librarification (librarized `rustc_driver`, custom lints via Trustfall, executable spec to check fork compatibility) and **encouraging toolchain forks** (not language forks) as an experimentation valve. Context: Rust adopted a formal LLM policy in August 2026 amid generated-PR spam.
- **Parallel symptom on Lobsters today:** "And now we are Rust" (release, #1) and "We can do better than realloc" — the ecosystem stays productively active while its governance is debated.
- **Radar:** **Monitor** — Rust is a third-party toolchain for us; the broader pattern "OSS governance + cheap LLM forks" is the general trend to follow.

> **Why it matters:** lowering the cost of forking a toolchain with LLMs turns slow RFC governance into a competitive risk for foundational open-source projects.

**Source:** [jyn.dev](https://jyn.dev/rust-needs-to-decentralize/) (HN rank 6)

## The rest of the day's signal

### Hacker News (selected top)

| # | Story | Pts/Com. | Note |
|---|---|---|---|
| 9 | Ask HN: What are you optimistic about? | 493/937 | Meta-thread of the year; post-AI technological optimism |
| 12 | Reused images in Alzheimer's papers (Casey Handmer analysis) | 667/304 | Data-analysis-assisted scientific integrity |
| 14 | The extended Riemann hypothesis (MIT, Drew) | 451/264 | Heavy mathematics on the front page two days running |
| 19 | Cat Petting Simulator | 460/141 | Weekend-warrior gem |
| 3 | Deterministic BitTorrent infohashes for open-weight models | 127/25 | P2P distribution of LLM weights — deterministic hash per model |
| 21 | Smart-home firmware extracted with Electromagnetic Fault Injection | 174/23 | Hardware hacking: EM glitching against Bosch |
| 22 | CertiRocq: verified compiler | 64/3 | Formally certified compilers, same line as Lean |
| 16 | "The era of NDAs is over" (Politico) | 46/19 | Tech regulation/labor |
| 1 | Apple offline password reset (503) | 301/159 | Availability incident in a critical identity service |
| 2 | Hometown turned into a 144 km² open world from an Echo Dot | 193/98 | LLM + procedural 3D as a long-form demo |

### Lobsters

- **"And now we are Rust"** (release, 42 points) — full Rust migration of a project.
- **"We can do better than realloc"** (32 points) — the eternal allocator debate.
- **JXL Art Gallery – JPEG XL** (68 points) — the next-gen image format keeps gaining culture.
- **Wikimedia: skyrocketing hardware costs for 2027+** (55 points, 25 comments) — the open web's infra bill grows with AI (crawlers/bots).
- **MediaTek mt_wifi: WPA2/WPA3 authentication bypass, SAE key recovery, pre-auth DoS** (8 points) — AP driver with serious CVEs; patch embedded routers.
- **Data diode with a webcam** (26 points) — creative air-gapping.
- **EmacsConf 2026** (46 points) · **Miser: economical Common Lisp** (37 points).

### Dev.to

- **"The Keynote Had Me at Hello"** (ai/google/agents, 31 reactions) — reactions to Google's agents keynote.
- **Gemma 4 + ADK from a 4 GB laptop GPU** (11 reactions) — local small LLMs: ADK Hello World with Gemma 4 on minimal hardware.
- **Temporal Nexus: durable cross-namespace calls without a shared DB** (Go/distributed architecture) — durable workflow orchestration across namespaces.
- **Pizza tracker for builds** (46 reactions) — playful observability of agentic pipelines (buildinpublic/vibecoding).
- **Caddy: filtering health checks from the access log** (devops) · **ASNIPP v2** (C++).

### StackOverflow (hot, official API)

Product-integration friction rather than language signals: WhatsApp Cloud API coexistence/Embedded Signup error 1007 · Polars emulating Postgres `jsonb_object_agg` · CMake broken after a Flutter upgrade · `@Transactional` in Spring Data FalkorDB (graphs) · Rails `class_name` at the DB level · `Promise.resolve(thenable)` in JS · RVV/RISC-V: advantages of LMUL>1 versus manual unrolling (vector SIMD).

> **Why it matters:** the day's pain sits in **closed-cloud integrations (Meta)** and **data/graphs (Polars, FalkorDB)**, while StackOverflow's hot list shows no dominant language trend.

## Quick signals

| Signal | Traction | Read |
|---|---|---|
| Formal verification for LLMs (Lean, CertiRocq, executable spec) | 603 / 667 HN points | abc + Riemann + verified compiler in 48 hours |
| Structured RL post-training (cascade/curriculum) | 30,709 NeurIPS submissions | Nemotron-Cascade takes Best Paper |
| Memory-safe C/C++ (Safe C++, Fil-C, profiles) | 304 HN points, 21/21 CVEs | Mature tooling with quantified evidence |
| Web Install API / PWA distribution | Landed in Chromium 158, MDN documented | One-line HTML install path |
| Agent-driven OSS patching with skills + threat models | 500+ merged fixes | Playbook quantifies the method |
| OSS governance under LLMs (cheap forks) | 5 rustc re-implementations | jyn.dev series; watch fork velocity |
| P2P model distribution (BitTorrent/infohash) | 127 HN points | Niche but fits open weights |
| LLM evaluations as a discipline | 3,757 submissions, 26% fragility | Track renamed; eval fragility quantified |
| VLA / human-aware robots | HABIT runner-up, 10,563 episodes | π0.5, GR00T N1.6 |
| JPEG XL | 68 Lobsters points | Cultural gallery; real adoption still slow |
| Niche formats/languages (Hangul array-lang, LAP, Miser Lisp) | Experiment | Creative Sunday on HN/Lobsters |

## What to watch tomorrow

- **Fragile evaluations (NeurIPS resume-screening):** document design decisions (judge model, prompts, order) as part of every result; the 26% fragility applies to any LLM-as-judge eval when a single choice changes.
- **Quantified independent validation (TOB):** independent checks are cheap to reproduce — a `THREAT_MODEL.md` per repository and a separate verification agent are now backed by concrete numbers.
- **Web Install API:** a declarative `<install>` element offers PWA installation from the web UI in Edge/Chrome 158+ with one line of HTML.
- **Safe C++ for legacy code:** static analysis on the existing toolchain makes memory checks viable in continuous integration without migrating the language.

---
*Daily Tech Radar by SabaTech*
