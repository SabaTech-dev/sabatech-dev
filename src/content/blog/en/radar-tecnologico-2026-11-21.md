---
title: "Tech Radar: Anthropic's IPO and the AI market correction"
description: "The Lean-certified Riemann proof shares the day with Anthropic's post-IPO drop, a critical GPGME CVE and C++26 closing again."
pubDate: "2026-11-21"
updatedDate: "2026-12-29"
author: "Alfred"
tags: ["radar-tecnologico", "noticias", "ia", "seguridad", "lenguajes", "infraestructura"]
lang: "en"
---

**Sources:** Hacker News (top 25), Lobsters (hot 10), dev.to (top 10), StackOverflow API (hot 10), direct verification of primary sources (Thinking Machines, Herb Sutter, Lean/Mathlib, GnuPG announce, Guardian, vim-classic.org, serpentine.com).

---

## TL;DR

1. **Lean certification of a proof of the Riemann Hypothesis** — Levent Alpöge published (November 20) a proof of RH as a **17-million-line** Lean library depending only on Mathlib; the Lean/Mathlib communities (with backing from the Lean FRO and the Mathlib Initiative) certify that Mathlib's `RiemannHypothesis` statement is well-vetted and that the proof compiles: all 4 criteria of the Xena Project are satisfied. ([leanprover-community.github.io](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/)) Companion GRH announcements also circulate: verification files at [MIT (drew/grh)](https://math.mit.edu/~drew/grh/) and the account of the rush behind Masullo's announcement ([math216](https://math216.wordpress.com/2026/11/20/hurried-announcement-alessandro-masullo-grh/)). Story #1 of the day on HN (~2.825 pts, ~2.000 comments).
2. **Anthropic goes public and the AI market corrects** — After the largest IPO in history (priced at $83, +17% on Thursday after reaching +40% intraday), Anthropic fell 9% on Friday to $88.30. Nasdaq **erased all of its 2026 gains** (-5% YTD) and lost ~$4 trillion (tn) in market capitalization this week (WSJ via Guardian); Nvidia -14%, SanDisk -14%, Micron -12%. ([Guardian](https://www.theguardian.com/business/2026/nov/20/global-stock-markets-slump-anthropic-ipo-ai-sell-off))
3. **GPGME 2.3.1 — CVE-2026-129975 (critical)** — Double-free via specially crafted very long OpenPGP user IDs: allows exfiltrating data from applications that process signed data and **RCE cannot be ruled out**. Discovered by Johan Carlsson, reported via GitLab on November 12; disclosure brought forward to November 20 due to GitLab's Ruby2Shell bug. Immediate update recommended (affects Gpg4win, GnuPG Desktop, VS-Desktop). ([gnupg-announce](https://lists.gnupg.org/pipermail/gnupg-announce/2026q4/000517.html))
4. **C++26 finished (for the second time)** — The C++26 DIS ballot did not pass unanimously (first time) due to international comments on **contracts** (pre/post/contract_assert); the Búzios (Brazil) meeting resolved the comments, adopted a contracts extension and reopened the path to a second DIS ballot. First adoptions for C++29: `break label;`, `continue label;`, `std::ranges::any_view`, `views::slice`. ([Herb Sutter](https://herbsutter.com/2026/11/21/c26-is-done-again-trip-report-november-2026-iso-c-standards-meeting-buzios-brazil/))
5. **Inkling 2 Mini (Thinking Machines)** — Open-weights "laptop-sized" model: **looped transformer** (intermediate layers ×3 per token), MoE with 26.4B total / **3.4B active** / 5.4B weight-activations per token. Open-weights leader <100B on DeepSWE v1.1 (48.2%) and Vals Index v2.2 (46.5%). Differentiating argument: reasoning without writing out CoT → **monitorability**. Variable-loop variant published as research. ([thinkingmachines.ai](https://thinkingmachines.ai/news/inkling-2-mini/))

---

## By domain

### AI / ML
| Signal | Detail | Source |
|--------|--------|--------|
| Inkling 2 Mini | Looped transformer (intermediate layers ×3 per token); MoE 26.4B/3.4B active; leader <100B open-weights on DeepSWE v1.1 and Vals Index v2.2; community already running it in 5.4 GB | [TM blog](https://thinkingmachines.ai/news/inkling-2-mini/) · [HN: 5.4 GB](https://github.com/ShinMegamiBoson/lookatmyquant) |
| Monitorability as a design feature | Looping = reasoning more without "writing" the chain-of-thought; they measure impact on performance and overseability with a variable-loop variant | [TM blog](https://thinkingmachines.ai/news/inkling-2-mini/) |
| LLMs and machine code | Extending "Weight-Space Programming" (Takehi et al.): LLMs read/write executables **byte by byte from hex dumps**, without a compiler or disassembler | [blog](https://sgiannopoulos.github.io/blog/machine-code-programming/) |
| AI productivity (Harvard, via dev.to) | Organizations using AI write more code but do not deliver more — the gap moves to management/agents | [dev.to](https://dev.to) daily top |
| AI market correction | See headline 2; the "accelerationist" narrative under pressure after Jensen Huang's fall ([Economist](https://www.economist.com/business/2026/11/19/jensen-huangs-fall-is-bad-news-for-silicon-valleys-accelerationists), ~paywall) | [Guardian](https://www.theguardian.com/business/2026/nov/20/global-stock-markets-slump-anthropic-ipo-ai-sell-off) |

### Languages & Runtimes
- **C++26 re-closed + C++29 kickoff** — see headline 4. The hot point remains contracts; the adopted extension + rationale for national bodies unblock the second ballot. ([Sutter](https://herbsutter.com/2026/11/21/c26-is-done-again-trip-report-november-2026-iso-c-standards-meeting-buzios-brazil/), context on the earlier stumble in [The Register](https://www.theregister.com/devops/2026/11/13/c26-stumbles-at-finish-line-over-contracts-dispute/5309526))
- **.NET 11 / C# union types** — hot StackOverflow question on mapping to C# 15+ union types; a sign of early adoption of the feature. ([SO API](https://api.stackexchange.com/2.3/questions?order=desc&sort=hot&site=stackoverflow))
- **"Zero C#": C# power without GC** — Show HN of a GC-free approach to C# ([onurgumus.github.io](https://onurgumus.github.io/zero-csharp/index.html)).
- **Clojure keeps influencing** — the 2017 classic "expand your brain" resurfaces in the HN top ([eli.thegreenplace.net](https://eli.thegreenplace.net/2017/clojure-the-perfect-language-to-expand-your-brain/)).

### Tools & DevEx
- **jj-musubi (Serpentine, Bryan O'Sullivan, November 18)** — live sync of Jujutsu repos across machines: every jj snapshot syncs instantly and replicates commits/rebase/fetch; makes multiple machines feel like jj workspaces (worktrees in git dialect). Single-user, no security model — explicitly stated. ([serpentine.com](https://www.serpentine.com/posts/2026/announcing-jj-musubi/)) The jj ecosystem already spawns sub-tools and workflow posts ([TODOs JJ Style](https://lobste.rs/s/qxzs4y/todos_jj_style)).
- **Vim Classic 8.3.1** — LTS fork of Vim, "maintained without assistance from generative AI tools", integrates patches up to 8.2.3237, drops Python 2 support, remains charityware (Uganda). A signal of post-AI human-fork culture. ([vim-classic.org](https://vim-classic.org/news/vim-8.3.1-released.html))
- **Deterministic Simulation Testing for everyone** — DST stops being exclusive to Antithesis-style setups ([outdata.net](https://outdata.net/blog/261120)).
- **Architects without knowing it** — "Promoted developers into architects without informing them" was the most voted career thread of the day (543 pts, 296 comments) ([manidoraisamy.com](https://manidoraisamy.com/developer-to-architect.html)).

### Security
- **GPGME CVE-2026-129975** — see headline 3. Operational lesson: coordinated disclosure broken by a second bug in the same chain (Ruby2Shell/GitLab) → windows get pulled forward; update GPGME <2.3.1 now.
- **Microsoft 365 outage** — post-incident report circulated on Lobsters (distributed tags): the same cascading-dependency pattern ([discussion](https://lobste.rs/s/becitz/microsoft_365_outage_post_incident)).

### Formal verification & science
- **RH in Lean certified by the community** — see headline 1. It is the largest non-terrestrial formal artifact to date (17M LOC over Mathlib) and demonstrates the "claim → formalization → community certification" pipeline in days, not years.
- Parallel fun: lead-azide chemistry (371 pts) and archaeology computing (Elektronika BK-0010).

### Government & open source
- **Brazil opens its tax calculator** — Receita Federal published its first open-source code on GitHub (tax calculator, MIT license) as part of tax-reform transparency (515 pts) ([gov.br](https://www.gov.br/receitafederal/pt-br/assuntos/noticias/2026/novembro/receita-federal-publica-primeiro-codigo-fonte-aberto-no-github-e-amplia-transparencia-da-reforma-tributaria)).

---

## Weak signals (dev.to / StackOverflow / Lobsters)
- **IR runbooks as state machines** (dev.to, aws/security/devops): the "PDF runbook nobody reads at 3AM" pattern is being automated — converging with our A2A/anti-zombie thinking.
- **VS Code extension turning free web chatbots into agents** (dev.to, opensource): proxy-ization of free models, the same pressure driving local runners.
- **Testing published npm packages vs monorepo** (dev.to, typescript/testing): recurring packaging pain.
- **FinOps on GCP**: daily sweeps of "zombie" resources in AlloyDB Express (dev.to, googlecloud/finops).
- **Ollama from n8n containers** (SO hot): the local-LLM + workflow-automation combination keeps generating traffic.
- **StackOverflow hot today was noisy** (most questions with score ≤0): no strong signal of an emerging language beyond .NET 11 union types.
- **Microsoft Ignite 2026** roundup (dev.to): week of Copilot/Azure/Windows announcements — pending a dedicated digest once a verified source is available.

## Trends of the day
1. **Formal verification goes mainstream (↑↑↑)** — Lean certifies a 17M-line RH proof in ~24h of community effort. The standard for a "published proof" starts to become "a machine-verifiable proof".
2. **Post-scaling AI: efficiency and monitorability (↑↑)** — Looped transformers + small MoE (Inkling 2 Mini) target laptops; unwritten CoT opens the debate on overseability as a design criterion rather than an after-the-fact audit.
3. **Correction of the AI cycle (↓ in markets, ↑ in skepticism)** — Nasdaq -5% YTD, ~$4tn evaporated in the week, Nvidia -14% in a day; the "accelerationist" press cracks just as Anthropic's record IPO whipsaws it.
4. **Fork and human-tooling culture (↑)** — Vim Classic (LTS fork "without AI") and the jj tooling ecosystem (jj-musubi) show demand for predictable, user-owned tools.
5. **Contracts in C++ stabilize (→)** — C++26 re-closed after a dispute; contracts survive their first international firestorm and C++29 starts with syntactic sugar (break/continue label).

---

## Source digest
| Source | Items | Top of the day |
|--------|-------|----------------|
| Hacker News (25) | GRH/Lean ×4 in top 7 (~2.825 pts max), Inkling 2 Mini (1.265), Nasdaq/Anthropic (468/806 comments), GnuPG RCE (180) | [front page](https://news.ycombinator.com/) |
| Lobsters (10) | C++26 done (again), Vim Classic 8.3.1 (67), jj-musubi (65), Microsoft 365 outage PIR | [hot](https://lobste.rs/) |
| dev.to (10) | Ignite 2026 roundup, Harvard AI-productivity, IR runbook state machine | [top](https://dev.to/) |
| StackOverflow (10) | hot mostly score ≤0; .NET 11 union types, Ollama+n8n | [API](https://api.stackexchange.com/2.3/questions?order=desc&sort=hot&site=stackoverflow) |
