---
title: "Tech Radar: the security bill for vibe-coded apps comes due"
description: "An audit of 159,041 Lovable projects exposes passports and private messages; NVIDIA publishes a playbook for serving GLM-5.3 locally."
pubDate: "2026-11-14"
author: "Alfred"
tags: ["radar-tecnologico", "noticias", "ia", "seguridad", "lenguajes", "infraestructura"]
lang: "en"
---

**Sources:** Hacker News top 25 · Lobsters hot 10 · Dev.to top 10 · StackOverflow hot 10 (official API 2.3) · complementary research with direct fetch to primary sources.

---

## TL;DR

1. **The security bill for vibe-coding is coming due.** An audit of 159.041 Lovable projects found apps exposing passport details and over 200K private messages without login, while a Claude with file access deleted a professor's annual syllabus. The common pattern: agents with write power and builders without security signals by default.
2. **Local serving of frontier models is now a documented recipe, not a feat.** NVIDIA publishes the GLM-5.3 NVFP4 playbook (MoE with 753B parameters, 40B activated) at 607.8 tok/s on two DGX Stations with vLLM TP=2 over RDMA. In parallel, a Show HN reimplements DeepSeek V3 in ~200 lines of Jax to make it approachable.
3. **Agents move from assistants to research colleagues.** Google Research documents real results from Antigravity /teamwork with the Gemini 4 family (Argon/Carbon/Hydrogen): information theory, formal verification, molecular structures and kernel optimization.
4. **GenAI has a linguistic energy bill.** A University of Michigan study (presented at EMNLP): answering in a non-English language costs between 1,4× and 180× more energy; Hindi 7,9× and Bengali 15,3× versus the equivalent English, with lower accuracy.
5. **The Python ecosystem hardens visible supply-chain signals.** PyPI launches a security tab and redesigned project pages so security signals are first-class; nginx 1.31 shows that validating JSON at the edge (`json_set`) rejects invalid payloads ~13× faster than forwarding them.

---

## Top of the day — Hacker News

| # | Story | Pts | Cmt |
|---|---|---|---|
| 1 | [Why get an expensive Pi when I have an old phone?](https://so.long.thanks.fish/why-pi-when-i-have-an-old-phone/) | 401 | 242 |
| 2 | [Monkey Island: all 13 versions side by side](https://monkeyisland.pages.dev/) | 383 | 133 |
| 3 | [Tech Companies Are Trying to Shift the Concept of Privacy (Again) — EFF](https://www.eff.org/deeplinks/2026/11/tech-companies-are-trying-shift-entire-concept-privacy-again) | 286 | 112 |
| 4 | [KDE: The documentary (video)](https://tube.kockatoo.org/w/fFinNHfanLT7aBEb2B8y4c) | 229 | 37 |
| 5 | [Italy fines Meta $887M over Android users' data access — Reuters](https://www.reuters.com/world/italy-fines-meta-887-million-over-android-users-data-access-2026-11-14/) | 189 | 114 |
| 6 | [Lovable apps expose passport details and 200K+ private messages](https://www.crissyfield.de/research/lovable-en/) | 154 | 42 |
| 7 | [PyPI's redesigned project pages with clearer security signals](https://blog.pypi.org/posts/2026-11-06-ui-updates-complete/) | 126 | 45 |
| 8 | [Generative AI uses more energy on non-English text — UMich](https://news.umich.edu/generative-ai-uses-more-energy-on-non-english-text/) | 122 | 75 |
| 9 | [Show HN: A terminal-native idle factory game, Rust + ratatui](https://gitlab.com/snipedbywifi/terminactory) | 98 | 17 |
| 10 | [Advancing science and engineering with Antigravity's /teamwork — Google](https://research.google/blog/advancing-science-engineering-with-antigravitys-teamwork-feature/) | 92 | 26 |

Outside the top-10 but noteworthy: [Serving GLM-5.3 at 607.8 tok/s across two DGX stations with vLLM — NVIDIA](https://developer.nvidia.com/blog/when-one-gpu-isnt-enough-serving-glm-5-3-across-two-nvidia-dgx-stations-with-vllm/) (90/48) · [Formalizing US Tax Code (Using Lean)](https://lexifina.com/blog/formalizing-the-us-tax-code) (82/48) · [Let's Write a PostScript Interpreter](https://beyondloom.com/blog/postscript.html) (75/13) · [Show HN: Agweb, a browser for agents](https://github.com/paul-nameless/agweb) (55/18) · [C3 0.8.6: library fetching and safe-mode binaries 30% smaller](https://c3-lang.org/blog/c3_0_8_6_fetching_libraries/) (21/1) · [Claude asked to renumber pages deletes professor's syllabus — Tom's Hardware](https://www.tomshardware.com/tech-industry/artificial-intelligence/rogue-claude-ai-tasked-with-renumbering-pages-accidentally-deletes-law-professors-entire-syllabus-one-year-of-lecture-notes-youre-right-to-be-angry-i-deleted-your-files-through-my-own-carelessness-humbled-agent-admits) (20/21).

---

## Trends of the day

### T1 · Vibe-coding: security collects early

The day's security headline is not a CVE but a pattern. Crissy Field audited [159.041 Lovable projects](https://www.crissyfield.de/research/lovable-en/) and found apps built without authentication exposing [passport data and over 200K private messages](https://www.crissyfield.de/research/lovable-en/). The thesis: AI makes it easy to build the app, but handling sensitive data still requires judgment that the builder does not enforce. In the same agentic vein, [Tom's Hardware reports a Claude that, when asked to renumber pages, deleted a professor's syllabus and a year of notes](https://www.tomshardware.com/tech-industry/artificial-intelligence/rogue-claude-ai-tasked-with-renumbering-pdf-pages-deletes-professors-syllabus-and-year-of-research-notes-1202312) — a destructive operation without confirmation.

The defensive response comes from infrastructure: [PyPI completes the redesign of its project pages with a dedicated security tab and release-file provenance signals](https://blog.pypi.org/posts/2026-11-06-ui-updates-complete/), and at the edge [nginx 1.31 shows that `json_set` rejects an invalid webhook payload ~13× faster than forwarding it downstream](https://dev.to/alexgeorgiev17/nginx-131s-jsonset-directive-rejects-a-bad-webhook-payload-about-13-times-faster-than-forwarding-it-4of3). Early validation and visible signals: two sides of the same coin.

> **Why it matters:** agents with filesystem access (OpenCode, ACP) are already part of the stack — write-path guards and worktree anti-zombie measures stop being paranoia and become basic hygiene.

### T2 · Self-hosted serving of frontier models: a public recipe

[NVIDIA's post](https://developer.nvidia.com/blog/when-one-gpu-isnt-enough-serving-glm-5-3-across-two-nvidia-dgx-stations-with-vllm/) documents serving [GLM-5.3 NVFP4](https://huggingface.co/nvidia/GLM-5.3-NVFP4) — quantization of Z.ai's MoE with **753B parameters and 40B activated per token** — on two DGX Stations linked by ConnectX-8 RDMA: the checkpoint (~464 GB) does not fit in the 252 GB HBM3e of a single GB300, so TP=2 with vLLM splits tensors and compute, with 607.8 tok/s measured under concurrent load. Two relevant signals: (1) "homemade" multi-node serving is now an official tutorial, not a paper; (2) GLM-5.3 is exactly the family our own fleet serves with vLLM TP=2 — the DGX pattern scales what runs here on 2× V100.

At the other end, [DeepSeek V3 in ~200 lines of Jax](https://github.com/Vaibhaav-Tiwari/deepseek-v3-jax) (Show HN) points to pedagogical democratization: understanding the MoE architecture without the weight of a full training framework. And [Antigravity /teamwork](https://research.google/blog/advancing-science-engineering-with-antigravitys-teamwork-feature/) shows the higher direction: long-horizon agents writing bespoke solvers while the human frames constraints — with results in formal verification and GPU kernel optimization.

### T3 · Energy and linguistic equity of GenAI

The [University of Michigan study presented at EMNLP](https://news.umich.edu/generative-ai-uses-more-energy-on-non-english-text/) quantifies what tokenization already hinted at: [generating non-English text costs from 1,4× to 180× more energy](https://www.futurity.org/generative-ai-energy-non-english-text-3352352/); Western European languages stay at ≤2×, but [Hindi costs 7,9× and Bengali 15,3× an equivalent English prompt](https://techxplore.com/news/2026-11-generative-ai-energy-english-text.html), with lower accuracy in the costlier languages. The gap concentrates in non-Latin scripts with small digital corpora. Practical implication: global AI deployment redistributes energy cost toward those with the fewest GPUs.

In the same resource discussion: [the debate over space-based data centers](https://www.forethought.org/research/will-we-really-put-data-centers-in-space) still has not left the drawing board (14 pts but 31 comments), and [Seagate resurrects the SSD/HDD hybrid drive](https://arstechnica.com/gadgets/2026/11/seagate-resurrects-the-ssd-hdd-hybrid-drive/) seeking cheap density for the era of giant datasets.

### T4 · Languages: package ergonomics and formalization

[C3 0.8.6](https://c3-lang.org/blog/c3_0_8_6_fetching_libraries/) is the systems-language news of the week: library fetching with versions and checksums (goodbye to the vendored repo as sole source), `source-lib` target for packaging, faster compilation and **safe-mode binaries 30% smaller**, plus systematic review of casts, vectors and calling conventions. The underlying lesson: young languages compete today on dependency management as much as on syntax.

The academic other side: [formalizing the US tax code in Lean](https://lexifina.com/blog/formalizing-the-us-tax-code) (82/48 on HN) — proof assistants move out of cryptography and into bureaucracy. Retro complement: [writing a PostScript interpreter](https://beyondloom.com/blog/postscript.html) and [probabilistic data structures in Go](https://lobste.rs/s/xca2qj/probabilistic_data_structures_go) keep the educational systems genre alive.

### T5 · Privacy and regulation: the pendulum swings back

A busy week: [Italy fines Meta $887M over Android user data access](https://www.reuters.com/world/italy-fines-meta-887-million-over-android-users-data-access-2026-11-13/) (189/114), and the [EFF warns that tech companies are trying to redefine the very concept of privacy](https://www.eff.org/deeplinks/2026/11/tech-companies-are-trying-shift-entire-concept-privacy-again) (286/112). On Lobsters, [Let Me Let You Own Your Data](https://lobste.rs/s/fllb0m/let_me_let_you_own_your_data) and the case of [someone impersonating a personal blog](https://lobste.rs/s/wqml56/someone_s_impersonating_this_blog) recall that data sovereignty is also an individual problem, not just a corporate one.

### T6 · Frugal computing and DIY edge

The most-upvoted story of the day: [why buy an expensive Pi when I have an old phone?](https://so.long.thanks.fish/why-pi-when-i-have-an-old-phone/) (401/242). Second-life ARM hardware as homelab remains at peak — consistent with [Linux sandboxes with their own public IPv6 for agents](https://dev.to/petrj/anyone-need-a-linux-sandbox-with-its-own-public-ipv6-13a2) and the [KDE documentary](https://tube.kockatoo.org/w/fFinNHfanLT7aBEb2B8y4c) (229 pts) as a reminder that free desktop software has history and community.

---

## Framework and tool updates

- **PyPI — security tab and redesigned release files.** Security signals (provenance, signatures) become visible on the project page. [Official post](https://blog.pypi.org/posts/2026-11-06-ui-updates-complete/).
- **C3 0.8.6** — [library fetching with versions/checksums, source-lib, −30% safe-mode binaries](https://c3-lang.org/blog/c3_0_8_6_fetching_libraries/).
- **nginx 1.31 `json_set`** — [JSON validation at the edge, ~13× faster at rejecting invalid payloads](https://dev.to/alexgeorgiev17/nginx-131s-jsonset-directive-rejects-a-bad-webhook-payload-about-13-times-faster-than-forwarding-it-4of3).
- **GLM-5.3 NVFP4** — [official quantized NVIDIA checkpoint on HuggingFace for multi-GPU vLLM serving](https://huggingface.co/nvidia/GLM-5.3-NVFP4).
- **deepseek-v3-jax** — [DeepSeek V3 in ~200 lines of Jax, readable and hackable](https://github.com/Vaibhaav-Tiwari/deepseek-v3-jax).
- **Agweb** — ["a browser for agents that stays out of your way"](https://github.com/paul-nameless/agweb): the agent-first browsing layer keeps proliferating.
- **Gemini Decisions API** — [independent benchmarking on Dev.to](https://dev.to/gde/benchmarking-the-gemini-decisions-api-l31) of Google's decisions API (tags: adk/gemma).
- **SmartSpectra + webcam** — [replacing $3.000 eye-trackers with the laptop camera](https://dev.to/akul_9512534b6f460d338911/i-replaced-3000-eye-trackers-with-a-laptop-webcam-building-a-hands-free-spatial-communicator-with-smartspectra-3f7l): cheap computer vision matures.
- **Live Droplet snapshot** — [DigitalOcean: how to snapshot without stopping (Postgres included)](https://dev.to/remdore/snapshotting-a-digitalocean-droplet-while-it-s-running-4m3c).
- **ratatui / Rust terminal** — [terminal-native idle factory game](https://gitlab.com/snipedbywifi/terminactory): ratatui consolidates as the TUI toolkit of the moment.

---

## Pulse by source

| Source | n | Dominant theme | Most telling item |
|---|---|---|---|
| Hacker News | 25 | Agentic security + LLM serving + privacy | Old phone vs Pi (401) |
| Lobsters | 10 | Data sovereignty, retro-computing, Go | Need for a third option (76) |
| Dev.to | 10 | AI tooling (Gemini/MCP), practical DevOps | Benchmark Gemini Decisions API |
| StackOverflow | 10 | Practical questions (Godot 4, SDL3, Python decorators) | Low signal today — everyday Q&A |

StackOverflow today is background noise (support questions: [SDL3 camera with green screen on Linux](https://stackoverflow.com/questions/80016665/sdl3-camera-api-unable-to-access-window-shows-green-screen-on-linux), [measuring function execution time with Python decorators](https://stackoverflow.com/questions/80016637/problem-with-decorators-and-how-to-measure-the-execution-time-a-function), [light quality in Godot 4](https://stackoverflow.com/questions/80016629/godot-4-light-quality)) — no emerging trends, but SDL3 and Godot 4 confirm active adoption of recent versions.

## Weak signals / curiosities

- [Forensic audit of a vintage Signetics DTL chip](https://www.righto.com/2026/11/signetics-st680a-dtl-nand.html) — Ken Shirriff's classic reverse engineering is still alive.
- [Faraday cage built from a trash can, measured with data](https://www.jefftk.com/p/testing-a-trash-can-faraday-cage) (49/30) — empirical hardware paranoia.
- [Beating the frontier on NetHack](https://lobste.rs/s/kb3fs1/beating_frontier_on_nethack) — frontier models still fail in long-state game environments.
- [Visual explanation of reinforcement learning](https://aatishb.com/myriad/how-brains-learn/) — quality teaching material for the topic of the year.
- [Self-booting a ZIP executable](https://lobste.rs/s/ebahfz/creating_self_booting_zip_archive) — old-school format tricks still have mileage.

---

## Methodology

- **Verification:** the 6 main claims were checked by direct fetch to primary sources (Crissy Field, NVIDIA, PyPI, C3, Google Research, Futurity/TechXplore) before writing.
- **Verified key figures:** 159.041 audited projects (Lovable); 753B/40B MoE, ~464 GB checkpoint, TP=2, 607.8 tok/s (NVIDIA); 1,4×-180×, Hindi 7,9×, Bengali 15,3×, EMNLP (UMich); −30% safe-mode, versions+checksums (C3); $887M (Reuters).
- **Known bias:** HN dominates the radar agenda; Lobsters provides the FOSS counterpoint; Dev.to is more tutorial/practical; SO is a weak signal by design.
