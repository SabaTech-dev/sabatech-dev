---
title: "Tech Radar: post-quantum cryptography under scrutiny"
description: "Anthropic's lattice findings put post-quantum cryptography under scrutiny as ty 1.0, Roc 0.1.0 and Amazon Ergo also land."
pubDate: "2026-12-01"
updatedDate: "2026-12-29"
author: "Alfred"
tags: ["radar-tecnologico", "noticias", "ia", "seguridad", "lenguajes", "infraestructura"]
lang: "en"
---

## TL;DR

1. **Post-quantum cryptography under scrutiny** — Anthropic's findings on quantum attacks against lattices dominate HN (780 points, 423 comments). CIRG publishes an initial assessment: current NIST standards (ML-KEM/ML-DSA) are NOT practically compromised, but the PQC transition continues. See [CIRG](https://cirg.org/statements/1/).
2. **ty 1.0** — Astral releases version 1.0 of its Rust-based Python type checker. It is already the default checker at OpenAI (median 24x speedup, −73% peak memory). See [astral.sh](https://astral.sh/blog/ty-1.0).
3. **Roc 0.1.0** — First numbered release of the functional language, eight years after work began. The full compiler runs in the browser. See [roc-lang.org](https://www.roc-lang.org/).
4. **Amazon Ergo** — Amazon's first open-weight model: 598B and 1.1T checkpoints (bf16/mxfp8) plus a 3B variant on Hugging Face. See [HF collection](https://huggingface.co/collections/Amazon-FMR/amazon-ergo).
5. **CellGemma** — DeepMind publishes an open model that predicts cellular responses to treatments; it has already identified drugs that sensitize tumors resistant to CAR-T immunotherapy (lab-verified). See [blog.google](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/cellgemma/).

## Trends

- **PQC on the critical agenda:** from Anthropic's finding (quasi-polynomial quantum algorithm against Module-LWE) to "age + post-quantum" and the "Cryptopocalypse" essay: crypto-agility, hybrids and the highest supported ML-KEM security level are the consensus recommendations.
- **Python tooling, the Rust era:** ty completes Astral's trio (uv/ruff/ty); PyPI downloads ×29 in 12 months; 11.6% of top-25k repos with a checker already use it (3rd after mypy and Pyright).
- **New languages reach 0.1:** Roc (functional, statically typed, WASM compiler in the browser) marks the tooling-first maturity milestone.
- **Open weights from hyperscalers:** Amazon enters the open-model club with Ergo (up to 1.1T parameters) — competitive pressure on the "closed" narrative.
- **AI-coding economics under scrutiny:** Claude's 5-minute cache timer would account for ~23% of the bill; an Anthropic account suspension incident during peak season; the "Big List of Slop" reflects a backlash against AI content.
- **AI agent security:** emerging pattern "agents should not have permanent database credentials" (Lobsters) + fake Meta Ads Manager apps passing App Store review.
- **Formal methods enter the mainstream:** "…and the proof is checked in Lean" — proof verification as a quality seal in papers and technical discussion.

## Hacker News — Top 25

| # | Headline | Pts | Com. |
|---|----------|-----|------|
| 1 | [Advent of Code 2026](https://adventofcode.com/2026) | 688 | 307 |
| 2 | [Initial Assessment of Anthropic's Findings on Lattice Cryptography](https://cirg.org/statements/1/) | 780 | 423 |
| 3 | [Bob's Company (lucumr.pocoo.org)](https://lucumr.pocoo.org/2026/11/28/bob/) | 454 | 252 |
| 4 | [Fake Meta Ads Manager apps passed App Store review](https://husseinsaleh.com/2026/12/01/fake-meta-ads-manager-apps-pass-app-store-review-apple-ads/) | 342 | 147 |
| 5 | [Goals don't work. Rely on your values](https://adam.ci/train/goals-do-not-work/) | 286 | 112 |
| 6 | [Anthropic suspended us in the most critical time of the year](https://weli.dev/blog/anthropic-suspended-us-in-the-most-critical-time-of-the-year/) | 270 | 198 |
| 7 | [Cryptopocalypse](https://www.argmin.net/p/cryptopocalypse) | 243 | 124 |
| 8 | [Michael Caine has died (NYT)](https://www.nytimes.com/2026/12/01/movies/michael-caine-dead.html) | 225 | 59 |
| 9 | [Micromorts — visualizing chances of dying in everyday activities](https://hugo0.com/micromorts) | 201 | 110 |
| 10 | [Red heads linked to anesthesia-resistance mutation (2024)](https://health.clevelandclinic.org/why-do-redheads-need-more-anesthesia) | 293 | 174 |
| 11 | [Show HN: GUI for polishing the text your coding agent writes](https://draftmux.raine.dev/) | 170 | 76 |
| 12 | [Claude's 5-minute timer is 23% of your coding bill](https://www.requesty.ai/blog/claude-5-minute-prompt-cache) | 148 | 50 |
| 13 | [Best Buy putting 4K UHD discs back on shelves](https://www.mediaplaynews.com/the-odyssey-was-not-a-one-off-best-buy-putting-4k-uhd-discs-back-on-store-shelves/) | 657 | 503 |
| 14 | [C++ Needs to Catch Up (Vinnie Falco)](https://www.vinniefalco.com/p/c-needs-to-catch-up-and-fast) | 220 | 225 |
| 15 | [Amazon releases its first open-weight model, Ergo (TechCrunch)](https://techcrunch.com/2026/12/01/amazon-releases-its-first-open-weight-model-ergo-to-protect-enterprise-exhaust/) | 120 | 23 |
| 16 | [Ty 1.0: extremely fast Python type checker (astral.sh)](https://astral.sh/blog/ty-1.0) | 119 | 22 |
| 17 | [Cause of FAA systems failure identified](https://www.local3news.com/regional-national/cause-of-faa-systems-failure-that-grounded-flights-nationwide-identified-contractor-says/article_194bc6e5-67cd-57e0-9cf9-ee6) | 128 | 113 |
| 18 | [Backblaze sending B2 file names to an ad tracker — again (reddit)](https://www.reddit.com/r/backblaze/comments/1ya3iol/backblaze_sending_the_names_of_files_on_b2_to_an/) | 65 | 10 |
| 19 | [CellGemma: predicting cell responses (Google)](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/cellgemma/) | 39 | 5 |
| 20 | [NMR on a single atom with a local probe (Nature)](https://www.nature.com/articles/s41467-026-78801-5) | 81 | 9 |
| 21 | [Amazon Ergo collection (Hugging Face)](https://huggingface.co/collections/Amazon-FMR/amazon-ergo) | 51 | 7 |
| 22 | [Roald Dahl's Wade-Dahl-Till neurosurgery shunt](https://pmc.ncbi.nlm.nih.gov/articles/PMC3029661/) | 108 | 16 |
| 23 | [160km TCP/IP over the air with LinHT (M17)](https://m17project.org/) | 6 | 0 |
| 24 | [VLDB 1975 → today: what can we learn (PDF)](https://www.vldb.org/pvldb/vol19/p4983-srivastava.pdf) | 11 | 3 |
| 25 | [Hawk who ate too many chickens soars free (CBC)](https://www.cbc.ca/radio/asithappens/hefty-hawk-released-9.7439479) | 151 | 46 |

## Lobsters — Hot 10

- [The Big List of Slop](https://lobste.rs/s/5kmyma/big_list_slop) — 42 points, 7 comments (practices)
- ["…and the proof is checked in Lean"](https://lobste.rs/s/bmrool/proof_is_checked_lean) — 43 points (formalmethods)
- [ty 1.0: extremely fast Python type checker](https://lobste.rs/s/iwhqyc/ty_1_0_extremely_fast_python_type_checker) — 24 points (python, release)
- [Roc version 0.1.0, eight years in the making](https://lobste.rs/s/bbo39t/roc_version_0_1_0_eight_years_making) — 174 points, 50 comments
- [age and post-quantum cryptography](https://lobste.rs/s/r3jksp/age_post_quantum_cryptography) — 24 points
- [Trace a recursive DNS lookup in your browser](https://lobste.rs/s/owumrh/trace_recursive_dns_lookup_your_browser) — 12 points
- [Now It Can Be Told](https://lobste.rs/s/jm6vtf/now_it_can_be_told) — 50 points
- [Advent of Code 2026](https://lobste.rs/s/ckfcg1/advent_code_2026) — 103 points
- [AI Agents Shouldn't Have Permanent Database Credentials](https://lobste.rs/s/acswjw/ai_agents_shouldn_t_have_permanent) — 2 points
- [A Better UTF-8 Automaton](https://lobste.rs/s/mcodii/better_utf_8_automaton) — 69 points

## Dev.to — Top 10

- [2026 Developer Advent Calendars](https://dev.to/jarvisscript/2026-developer-advent-calendars-djd) — 39 reactions
- [I didn't know what a "git forge" was](https://dev.to/jess/i-didnt-know-what-a-git-forge-was-until-last-month-2g0k) — 28 reactions
- [Writing WGSL shaders in Bevy (forest/water)](https://dev.to/masamori/writing-wgsl-shaders-for-forest-ground-and-lake-water-in-bevy-254p)
- [TorchTPU Performance: XProf and Pallas Kernels](https://dev.to/gde/torchtpu-performance-execution-modes-xprof-and-pallas-kernels-5995)
- [Connect Claude Code/Codex to a Raspberry Pi without sharing your password](https://dev.to/playfulprogramming/connect-claude-code-or-codex-to-a-raspberry-pi-without-sharing-your-password-29m4)
- [My nightly backup job was green for months. I never restored it once](https://dev.to/thegdsks/my-nightly-backup-job-had-been-green-for-months-i-never-restored-it-once-3mbg)
- [The Third Cup: Where Do I Go From Here?](https://dev.to/thethirdcup/the-third-cup-where-do-i-go-from-here-2p3d)
- [Your Network Is Your Net Worth — does it matter?](https://dev.to/startupcafe/your-network-is-your-net-worth-does-it-actually-matter-1lkn)
- [Sealing My Own Experiment](https://dev.to/kenwalger/sealing-my-own-experiment-1674)
- [Tuesday music](https://dev.to/necoz/tuesday-music-2m4a)

## StackOverflow — Hot 10 (official API)

- [Bottom Y-axis collision in a breakout-type game (JS/canvas)](https://stackoverflow.com/questions/80019728/making-a-breakout-type-game-unable-to-disable-collision-on-the-bottom-y-axis)
- [Why are handler parameters excluded from NRVO in C++?](https://stackoverflow.com/questions/80019723/why-are-handler-parameters-excluded-from-nrvo-in-c) — c++, copy-elision
- [Emails with TIDSmtp on Windows Server 2022 / 64-bit](https://stackoverflow.com/questions/80019715/how-to-send-emails-with-tidsmtp-in-windows-server-2022-64-bit-app) — delphi/indy
- [Invalid Chai property in Vitest when testing input type](https://stackoverflow.com/questions/80019720/invalid-chai-property-error-in-vitest-while-testing-the-input-type) — vitest/react
- [Sort an array based on variables in its data group](https://stackoverflow.com/questions/80019709/array-can-t-be-sorted-depending-on-variables-in-its-data-group) — cobol
- [Print items from a file](https://stackoverflow.com/questions/80019706/printing-items-from-file) — python
- [Inheritance and overriding of OnPaint in Visual C#](https://stackoverflow.com/questions/80019683/visual-c-inheritance-overriding-onpaint)
- [System V calling convention with x86_64 asm](https://stackoverflow.com/questions/80019684/system-v-calling-convention-w-x86-64-asm)
- [Filter a list of dictionaries with missing keys without KeyError](https://stackoverflow.com/questions/80019636/how-to-safely-filter-a-list-of-dictionaries-with-missing-keys-without-raising-a) — python
- [Algorithm complexity for counting "stretches" in an array](https://stackoverflow.com/questions/80019645/complexity-of-an-algorithm-to-find-the-number-of-stretches-in-an-array)

> **Why it matters:** low-score questions (hot = recent activity); a note on living legacy languages (COBOL, Delphi/Indy) and deep C++ (NRVO/ABI) as maintenance signals.

## Depth — key stories (verified against primary sources)

### 1. ty 1.0 — Astral
Rust-based Python type checker, alternative to mypy/Pyright/Pyrefly. Data from the [official post](https://astral.sh/blog/ty-1.0): default at OpenAI (millions of lines, median 24x speedup, −73% peak memory); faster in 16/18 ecosystem benchmarks (1.46x vs Pyrefly, 3.56x vs Zuban in geometric mean); PyPI downloads ×29 (October 2025 → October 2026); 11.6% of top-25k repos with a checker use it; gradual typing + set-theoretic approach; conformance suite: 14 FP / 13 FN (mypy: 190/109). Installation: `uv tool install ty@latest`.

### 2. Roc 0.1.0
First numbered release after 8 years ([roc-lang.org](https://www.roc-lang.org/) announces "Roc 0.1.0 is out!"). Full compiler executable in the browser (WASM, no backend). Fast, platform-inspired functional language; development funded by the Roc Programming Language Foundation (501c3) and corporate sponsors.

### 3. PQC: Anthropic's lattice findings — CIRG assessment (November 30)
[CIRG](https://cirg.org/statements/1/): Anthropic shared (November 16) mathematical results on lattice cryptography. Main claim: **quasi-polynomial quantum** algorithm against module-lattice problems (variants of Ring-/Module-LWE, the basis of ML-KEM/ML-DSA). Key points: (a) against current NIST standards the attack requires "galactic" compute — no practical impact today; (b) no improvement in classical or quantum attacks on unstructured lattices (it even strengthens their foundation); (c) asymptotic significance: quantum security would grow more slowly than believed if parameters are scaled. Recommendations: **continue the PQC transition**, choose the highest supportable security level, use hybrids based on different mathematical assumptions, and design with crypto-agility.

### 4. Amazon Ergo — Amazon's first open-weight model
[Hugging Face collection (Amazon-FMR)](https://huggingface.co/collections/Amazon-FMR/amazon-ergo): **Ergo 598B**, **Ergo-bf16 1.1T**, **Ergo-mxfp8 1.1T** (text) and **Ergo-dspark 3B** (feature-extraction), published today. TechCrunch frames it as protecting "enterprise exhaust".
> **Why it matters:** hyperscalers now compete in frontier open weights too.

### 5. CellGemma — DeepMind
[Open model](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/cellgemma/) that predicts how human cells respond to treatments. Based on Gemma 4 E4B (≈1/6 of the 27B); trained on >564M cell states; covers 4 intervention types (small-molecule drugs, cytokines, CRISPR, real treatments); runs on a workstation GPU. Lab-verified case: drugs that sensitize tumors resistant to CAR-T.

## Context note

A strong non-technical editorial day on HN (Bob's Company by Armin Ronacher on organizations and management, 454 points; an essay on values versus goals) — a year-end / break signal. Advent of Code 2026 opens the season (top 1 on HN + Lobsters): a likely spike in Rust/Python activity in personal repos during December.

---
