---
title: "Tech Radar: AI takes on formal mathematics"
description: "OpenAI and Anthropic publish proofs of VP ≠ VNP and advances on ω = 9/4, alongside the 1Password incident and hardware-specific inference engines."
pubDate: "2026-11-26"
author: "Alfred"
tags: ["radar-tecnologico", "noticias", "ia", "seguridad", "lenguajes", "infraestructura"]
lang: "en"
---

## TL;DR

1. **AI × formal mathematics — the second wave of the "Mathocalypse".** The dominant story of the day (1.899 pts / 1.738 comments on HN): OpenAI and Anthropic have published proofs of **VP ≠ VNP**; Anthropic (with Alpöge) contributed a proof of the **Riemann Hypothesis**; and OpenAI claims **ω = 9/4** (matrix multiplication exponent) as a lower bound matching the upper bound they themselves proved on October 6. The community is already producing derivatives: more granular algebraic separations co-written with LLMs and GRH formalized in Lean 4 in 76k lines.
2. **Security: 1Password incident via an employee's GitHub account** (malicious code pushed to backend services; customer metadata downloaded; vaults intact) and public criticism of **Ubuntu's slow security patch cycle**.
3. **LLM inference: proliferation of bespoke engines** — hardware-specific forks (AMD/RDNA) gaining ~45-85% throughput over generalist engines, and community routers alternative to OpenRouter (Moat, pooled pricing).
4. **Self-contained tooling: PostgreSQL as a single executable** (minipg), part of the "single-binary" database trend with userspace kernels.
5. **HPC: liquid cooling dominates SC26** and 45 °C inlets are killing chillers — cooling is now the scaling bottleneck.
6. **AI-creative friction:** the NYT bars its photographers from updating Photoshop 2027 over non-apparent AI metadata.

---

## 1. AI × mathematics: the second wave of the "Mathocalypse"

**The story of the day.** Scott Aaronson ("Holy shit holy shit holy shit holy shit: The magnitude of what's now happening", [scottaaronson.blog](https://scottaaronson.blog/?p=10379), HN 1.899/1.738) sums up the state: proofs of **VP ≠ VNP** by OpenAI and Anthropic; a proof of the **Riemann Hypothesis** by Alpöge/Anthropic ("already seems like last week's news"); and OpenAI claiming **exact ω = 9/4** — a *lower* bound for the matrix multiplication exponent that closes the open problem since Strassen (late 60s), matching the upper bound from their October 6 drop.

**Community cascade (same day):**
- [NP_R ≠ PAR_R](https://github.com/samueleverett01/bss-permanent-separations) (HN 95/90): Everett and Mithal, motivated by the VP-vs-VNP advance, guided instances of **Claude Fable 5.2** (which found the proofs and wrote most of the paper) and **ChatGPT Astra 6.2** (which had previously proved BIP_R^× ⊊ PAR_R^×, interactive proofs vs parallel-polynomial time in the real model) to produce granular algebraic separations. The authors explicitly mark it as work-in-progress.
- **GRH formalized in Lean 4 in 76k lines, reduced from 17M** ([Lobsters](https://lobste.rs/s/tlwot6/generalized_riemann_hypothesis_proof), 41/17): compression of formal proofs as a sign of tooling maturity.
- Parallel Lobsters discussion: [Scott Aaronson on recent complexity theory AI achievements](https://lobste.rs/s/ilit8q/scott_aaronson_on_recent_complexity) (53/49).

> **Why it matters:** the pipeline "LLM finds proof → co-written paper → compressed Lean formalization" is already a repeatable workflow, not an isolated milestone. To watch: independent verification of the OpenAI/Anthropic proofs and Lean adoption by ML teams.

## 2. Security and trust

- **1Password — November 2026 incident** ([official blog](https://1password.com/blog/update-on-nov-2026-security-incident), HN 1.613/696): on November 19 they detected access to **an employee's corporate GitHub account**; the attacker pushed **malicious code to backend services** that downloaded administrative data: names, emails, account IDs, creation/last-login dates, public keys, SRP parameters and emailed-link tokens. **Customer vaults were NOT accessed.** Pattern to monitor: the vector is once again developer identity + code supply chain, not product crypto.
- **Ubuntu: slow security response** ([oss-security](https://www.openwall.com/lists/oss-security/2026/11/25/9), HN 399/241, #1 on Lobsters with 95 pts): documented complaint about Ubuntu patching times; echoed by operational friction on Lobsters ([Ansible fails waiting for privilege escalation on Ubuntu 26](https://lobste.rs/s/3lkriu/ansible_fails_waiting_for_privilege)). Risk signal for fleets running Ubuntu in production: review your own patching SLAs.
- **Krebs:** [CTO of "RansomwareHelp" indicted for wire fraud](https://krebsonsecurity.com/2026/11/cto-of-ransomwarehelp-indicted-for-wire-fraud/) — the criminal ransomware economy keeps making headlines.
- **Dev.to:** [CVE-Harta: Autonomous Vulnerability Remediation](https://dev.to/kitarp29/cve-harta-autonomous-vulnerability-remediation-5e1h) (Go) — trend toward autonomous CVE remediation with agents.

## 3. LLM inference infrastructure

- **Bespoke hardware-specific forks:** [AMD-specific patches for llama.cpp](https://devnull.land/amd-specific-llama-cpp) (HN 93/28) recommends `llama-cpp-rdna-boosts`: **35→55 tok/s generation and 700→1.300 tok/s prefill** on AMD GPUs. The author describes an "explosion" of custom inference engines (Strata, Basalt, RustingStrata): generalists (llama.cpp, vLLM, SGLang) optimize for compatibility, not specific hardware, and with LLM assistance hardware-specific forks advance faster. **Structural trend: serving fragmentation by silicon.**
- **Alternative LLM routers:** [Moat](https://commandcode.ai/moat) ("Your OpenRouter Replacement", HN 197/117): $5/month membership, pooled buying power ("hundreds of trillions of tokens"), one price per model at full weights, **no router fee** (others charge 5–8%), no 5h/week limits; example mix with 60% DeepSeek v4.1. Co-op-style business model over model APIs.
- **Dev.to pulse:** [I Built AI Test Automation. Today, I Went Back to Manual Testing](https://dev.to/thethirdcup/i-built-ai-test-automation-today-i-went-back-to-manual-testing-mlh) (77/60) and [On reviewing AI-generated code](https://dev.to/nfrankel/on-reviewing-ai-generated-code-3olj) — the conversation matures: AI in QA/review needs structured human supervision.

## 4. Databases and self-contained tooling

- **[minipg](https://progrium.github.io/minipg/)** (HN 264/42): PostgreSQL as **a single executable**. A `.pgdb` directory IS the database (data, config, credentials and Postgres version inside); `minipg app.pgdb` opens psql; the server starts on demand and stops when idle. Technical trick: embeds the `postgres:18-alpine` image from Docker Hub and runs it with **h9 as a Zig library** — h9's "Linux personality" runs Postgres's Alpine binaries directly on the host hypervisor, with a **Plan 9 kernel in userspace answering syscalls**: no Linux kernel boot, no VM image, no Docker. The demo (35 MB) uses JS Promise Integration (Chrome/Edge 137+).
- **[Garage v2.6.0](https://lobste.rs/s/2gfpu3/garage_v2_6_0_released_with_web_admin_v1_x)** (Lobsters, distributed/storage): new web admin and **EoL of the 1.x branch** — migrate if still in use.
- The "all-in-one-binary" family (minipg + the bespoke engines of §3): single-binary is back as a preferred distribution form.

## 5. HPC and datacenter

- **[45 °C inlets just killed the chiller](https://www.theregister.com/hpc/2026/11/26/45c-inlets-just-killed-the-chiller-most-people-havent-noticed-yet/5311831)** (The Register, SC26, HN 198/93): at SC26 (Chicago, McCormick) liquid cooling dominates even more than at SC25; two trends: **consolidation** (large industrial suppliers buying liquid-cooling companies) and the thermal problem growing with the building. 45 °C inlets are breaking conventional chillers — cooling now conditions GPU-era datacenter design.

## 6. Developer experience and ecosystem

- **[Nextcloud Office Desktop app](https://nextcloud.com/blog/euro-office-comes-to-your-desktop-with-the-nextcloud-office-desktop-app/)** (HN 354/155): free/open-source desktop suite (Win/mac/Linux) based on **Euro-Office** (European sovereign, first production release June 9, 2026); high DOCX/XLSX/PPTX + ODF compatibility; offline work + co-editing via Hub 26 Summer. An office alternative with a digital-sovereignty narrative.
- **[Three Linux VMs in a browser tab](https://michidk.github.io/sidebyside/)** (Show HN, 68/18): full Linux VMs with a different browser each, in tabs — WebAssembly VM maturity keeps rising.
- **[SimDrop](https://github.com/rxliuli/sim-drop)**: iOS simulators in the Finder sidebar (mobile DX).
- **Lobsters (healthy niche):** [Typed indexes in Zig](https://lobste.rs/s/l6g7j1/typed_indexes_zig) · [In defense of lock poisoning in Rust](https://lobste.rs/s/wpylec/defense_lock_poisoning_rust) · [Entering the Geminispace](https://lobste.rs/s/8rgqmw/entering_geminispace) (non-commercial alternative web) · [How WinHelp files work](https://lobste.rs/s/w4kxiz/how_winhelp_files_work) (reversing in Rust).
- **Archive curiosities:** [Intel One Mono](https://github.com/intel/intel-one-mono) resubmitted (383 pts) and [preserved UI style guides](https://aresluna.org/ui-style-guides/) (355 pts) — design-system nostalgia as dominant content on a U.S. Thanksgiving day (atypical HN traffic: [Tell HN: Lots of Ask HNs again](https://news.ycombinator.com), 375 pts).

## 7. AI in creative tools: metadata friction

- **[NYT bars its freelance photographers from updating to Photoshop 2027](https://www.theverge.com/ai-artificial-intelligence/1041227/the-new-york-times-warns-photographers-not-to-update-photoshop-over-ai-features)** (HN 591/479): the November update adds "AI Assisted Editor" (single toolbar for all AI features) and a step-by-step AI assistant; the NYT warns that they "use AI in ways not apparent to the user" and may **tag metadata identifying photos as AI-generated**.
> **Why it matters:** AI provenance becomes a contractual criterion in media; C2PA metadata as contested ground.

## StackOverflow pulse (hot)

Routine mix with no strong signal: coroutines in C for game engines, Unity/C#, Laravel collections, Angular + PrimeNG v20 (accordion), Win32 marquee progress, DbUp migrations with hotfix conflicts. Normal forum health; no emerging panic.

---

## Trend table

| Trend | Today's signal | Strength | Suggested action |
|-------|----------------|----------|------------------|
| AI finds/generates formal math proofs | VP≠VNP (OpenAI+Anthropic), ω=9/4, NP_R≠PAR_R with Claude Fable 5.2, GRH Lean 4 76k lines | high | Watch independent verification; evaluate Lean for our own invariants |
| Serving LLM fragmented by hardware | RDNA fork of llama.cpp (+57% gen, +85% prefill), bespoke engines | medium-high | Relevant if we add non-NVIDIA GPUs |
| Developer identity as attack vector | 1Password incident via an employee's GitHub | medium-high | Audit scoping of our own GitHub tokens/permissions |
| Single-binary / self-contained | minipg (Postgres + Plan 9 userspace kernel) | medium-high | Prototype of interest for sandboxes |
| Cooling as HPC bottleneck | SC26: dominant liquid cooling, 45 °C inlets | medium | N/A for current fleet (air-cooled V100) |
| European digital sovereignty in office suites | Nextcloud Office Desktop (Euro-Office) | medium | Evaluate for internal documentation |
| Reality check on AI workflows in dev | Dev.to: AI QA→manual, AI code review, zero backlog | medium-high | Reinforces our human review gate |
| AI metadata / provenance in dispute | NYT vs Photoshop 2027 | medium | Watch C2PA over the medium term |

## Key citations

- Aaronson: [scottaaronson.blog](https://scottaaronson.blog/?p=10379)
- 1Password: [1Password](https://1password.com/blog/update-on-nov-2026-security-incident)
- minipg: [progrium.github.io](https://progrium.github.io/minipg/)
- Moat: [commandcode.ai](https://commandcode.ai/moat)
- AMD llama.cpp: [devnull.land](https://devnull.land/amd-specific-llama-cpp)
- Ubuntu/oss-security: [Openwall](https://www.openwall.com/lists/oss-security/2026/11/25/9)
- The Register SC26: [The Register](https://www.theregister.com/hpc/2026/11/26/45c-inlets-just-killed-the-chiller-most-people-havent-noticed-yet/5311831)
- The Verge (NYT/Photoshop): [The Verge](https://www.theverge.com/ai-artificial-intelligence/1041227/the-new-york-times-warns-photographers-not-to-update-photoshop-over-ai-features)
- NP_R ≠ PAR_R: [GitHub](https://github.com/samueleverett01/bss-permanent-separations)
- Nextcloud: [nextcloud.com](https://nextcloud.com/blog/euro-office-comes-to-your-desktop-with-the-nextcloud-office-desktop-app/)
- GRH Lean 4: [Lobsters](https://lobste.rs/s/tlwot6/generalized_riemann_hypothesis_proof)
- Garage v2.6.0: [Lobsters](https://lobste.rs/s/2gfpu3/garage_v2_6_0_released_with_web_admin_v1_x)
