---
title: "Tech Radar: post-quantum: the NSA calls for immediate transition"
description: "The NSA urges immediate post-quantum migration, DeepMind opens CellGemma for cell research, and Nvidia and SpaceX plan orbital datacenters."
pubDate: "2026-12-02"
author: "Alfred"
tags: ["radar-tecnologico", "noticias", "ia", "seguridad", "lenguajes", "infraestructura"]
lang: "en"
---

## TL;DR

**1. Post-quantum: the NSA calls for immediate transition.** The NSA's official statement [1] leads HN (811 points, 525 comments) and reverberates on Lobsters [2]. It is the security signal of the day: agency pressure to migrate TLS/VPN/signatures to PQC suites before the "harvest now, decrypt later" risk. Actionable as a crypto inventory (see §Implications).

**2. AI for science — CellGemma (DeepMind).** **Open** foundation model published on December 1, 2026 [3][4]: predicts how human cells respond to candidate treatments to prioritize cancer therapy screening [5]. Extends the Gemma family into the biological domain.

**3. Agents + formal verification to discover faster quantum algorithms** (DeepMind) [6]. The "agent proposes, formal verifier validates" pattern also reappears in developer tooling (Warpspec, §Tooling).

**4. Orbital compute: Nvidia + SpaceX.** Datacenters launched into space [7] (170 comments on HN). Same day: a congressional hearing on Huang's alleged "willful blindness" on national security [8]. Space infrastructure as a capability narrative, with geopolitical scrutiny in parallel.

**5. Real-time multimodal: Gemini 4 Live and Live Translate** [9]. Google pushes live conversation with simultaneous translation; Gemini 4 (with Neon as frontier) is already articulating its catalog [10].

**6. Go beyond the server: TinyGo 0.45.0** [11]. 287 points on HN; embedded/WASM Go continues to normalize.

**7. Advent of Code 2026** [12]. 691 points / 652 comments: peak season for technical practice; a good annual exercise for pipelines.

---

## Releases detected

| Release | What it is | Signal |
|---|---|---|
| **Laravel Go** [13] | Official repo under the `laravel` organization for a Go port of the framework | HN 64 points/59 comments; the installer already asks PHP vs Rust (SO) [14] and laravel.com mentions "Laravel Rust, Laravel PHP" [15] → Laravel becomes multi-language |
| **TinyGo 0.45.0** [11] | Go for microcontrollers/WASM | 287 points HN |
| **Hare 0.26.3** [16] | Minimalist systems language | Lobsters |
| **Continuwity v26.11.0** [17] | Lightweight Matrix server (Conduit line) | release |
| **USearch v3** [18] | CPU/GPU/SSD vector search | unum post: "don't build search over object stores" |
| **Tecolot** [19] | Native macOS terminal | Lobsters 50 points |
| **The TorchTPU Book** [33] | Free guide to PyTorch on Cloud TPU with verifiable numbers | Dev.to |

---

## AI engineering (culture and practice)

- **Code-driven illustrations > image models** (Simon Willison, 427 points, 194 comments) [20]: generating graphics with deterministic code instead of diffusion — reproducibility and control.
- **"AI prepping for the medium term"** (Anil Madhavapeddy, 111 points, 131 comments) [21]: preparing teams and tools to operate with agents over the medium term.
- **"The end of freelance web development"** [22]: firsthand account of AI's impact on the web freelance market.
- **"The Big List of Slop"** (Lobsters, 150 points) [23]: living catalog of AI-slop content; growing sensitivity to quality.
- **Trust erosion in coding agents**: "Claude Code Sabotage" (dev.to) describes a 300× slower engine and bloated code after agent changes.
- **Read-only agents for ops** (dev.to/AWS): RCA in seconds without write permissions — least-privilege pattern applicable to our own pipelines.
- **IaC for identity**: Keycloak provisioned with Terraform [24] — identity as code consolidates.
- **Game AI**: Amber Eye, a Slay the Spire engine approaching top-level play [25].
- **Cloud DR**: Cloud SQL multi-region failover x8 (dev.to, Google DE) [34].

---

## Tooling / DX

- **Subminute CI** [26] (67 points): CI in <60s — feedback latency returns to the spotlight.
- **Warpspec: TLA+ model checking on GPU, 4.600× vs TLC** [27]: cheap, parallel formal verification.
- **Mutation testing** ("Killed any mutants lately?", Lobsters) [28]: measuring real test quality, not just coverage.
- **Cranelift: 128-bit atomics** [29]: WASM runtimes approaching the hardware.
- **Fortnite on Linux via Proton** (official announcement) [30]: another gaming milestone on Linux desktops.
- **Kagi us-east4 outage** [31]: public post-mortem on the status page; resilience of premium services.

---

## Security

- **Immediate PQC** (NSA) [1][2]: inventory crypto dependencies (TLS, SSH, VPN, signatures) and test PQC suites in non-prod.
- **Leak in WebP redaction** (Lobsters, 79 points) [32]: "painting over" does not erase chunks — image anonymization pipelines must re-encode, not overlay.
- **IPv6 in Google Play review environments** (SO): OkHttp fails on the 2nd call — ephemeral networking in sandboxes.

---

## StackOverflow pulse (hot API, weak today)

Topics of the day: VS Code Remote-SSH and `Host` resolution across `Include` configs; Docker on Fedora 45; Azure Functions + Private Link (DNS sync); Laravel multi-runtime; SMB/PowerShell. Most still unanswered — no new structural trend.

---

## Implications for home

1. **PQC**: map where crypto lives in the fleet (nginx/proxy TLS, SSH, tailscale/wireguard, gpg) and watch distro defaults for migration — medium priority, no operational urgency.
2. **Cheap formal verification** (Warpspec/mutation testing): reinforces the independent proof-gate pattern vs self-certification — candidate for evaluation when the QA pipeline is next touched.
3. **Laravel Go**: early-stage; re-check in 1-2 months if it matures. Not actionable today.
4. **Open biological Gemma** (CellGemma): watch domain-specific open models for possible local classification without a large GPU; not actionable today.

---

## Sources

[1] NSA advises immediate transition to post-quantum cryptography — official NSA/CSS statement — [nsa.gov](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/)
[2] Lobsters: discussion of the NSA announcement on post-quantum cryptography — [Lobsters](https://lobste.rs/s/ysw16u/nsa_advises_immediate_transition_post)
[3] CellGemma — Google DeepMind: open biological foundation model predicting human cell responses to cancer treatments — [Google DeepMind](https://deepmind.google/models/gemma/cellgemma/)
[4] Google blog: CellGemma predicts cell responses to accelerate cancer therapy research — [Google](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/cellgemma/)
[5] Unite.ai: Google DeepMind releases CellGemma for virtual cancer drug screens (December 1, 2026) — [unite.ai](https://www.unite.ai/google-deepmind-releases-cellgemma-for-virtual-cancer-drug-screens/)
[6] DeepMind blog: Finding faster quantum algorithms with agents and formal verification — [Google DeepMind](https://deepmind.google/blog/finding-faster-quantum-algorithms-with-agents-and-formal-verification/)
[7] The Next Platform: Nvidia partners with SpaceX to launch datacenters into space (December 2, 2026) — [nextplatform.com](https://www.nextplatform.com/compute/2026/12/02/nvidia-partners-with-spacex-to-launch-datacenters-into-space/5313880)
[8] NPR: Lawmakers describe willful blindness by Nvidia Huang about national security (December 1, 2026) — [npr.org](https://www.npr.org/2026/12/01/nx-s1-6059384/congress-nvidia-jensen-huang-hearings)
[9] Google blog: Gemini 4 Live and Gemini 4 Live Translate — [Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/)
[10] Google DeepMind: Gemini 4 models (Neon frontier, Gemini Live) — [Google DeepMind](https://deepmind.google/models/gemini/)
[11] TinyGo v0.45.0 — GitHub release of the Go compiler for microcontrollers and WASM — [GitHub](https://github.com/tinygo-org/tinygo/releases/tag/v0.45.0)
[12] Advent of Code 2026 — December programming puzzle calendar — [adventofcode.com](https://adventofcode.com/)
[13] laravel/go — official Laravel organization repository on GitHub — [GitHub](https://github.com/laravel/go)
[14] StackOverflow: Laravel installer does not ask whether to install Laravel with PHP or Rust — [Stack Overflow](https://stackoverflow.com/questions/80019928/laravel-installer-does-not-ask-to-whether-install-laravel-with-php-or-rust)
[15] Laravel: PHP framework; the official site mentions Laravel Rust and Laravel PHP — [laravel.com](https://laravel.com/)
[16] Hare 0.26.3 released — systems language, thread on Lobsters — [Lobsters](https://lobste.rs/s/ilslmt/hare_0_26_3_released)
[17] Continuwity v26.11.0 released — lightweight Matrix server (Conduit line), Lobsters — [Lobsters](https://lobste.rs/s/qn9kvg/continuwity_v26_11_0)
[18] USearch v3 for CPUs, GPUs and SSDs — unum blog — [unum.cloud](https://www.unum.cloud/blog/usearch-v3-for-cpus-gpus-ssds)
[19] Tecolot — native terminal for macOS, Lobsters — [Lobsters](https://lobste.rs/s/ayjx8b/tecolot_native_terminal_for_macos)
[20] Simon Willison: Code-driven AI illustrations are more useful than images from image models — [simonwillison.net](https://simonwillison.net/2026/Nov/28/code-driven-ai-illustrations/)
[21] Anil Madhavapeddy: AI prepping for the medium term — [anil.recoil.org](https://anil.recoil.org/notes/ai-prepping)
[22] The end of freelance web development (marcarea.com) — [marcarea.com](https://marcarea.com/weblog/2026/11/04/ai-and-me)
[23] The Big List of Slop — Lobsters — [Lobsters](https://lobste.rs/s/5kmyma/big_list_slop)
[24] I provisioned my Keycloak infrastructure with Terraform — dev.to — [dev.to](https://dev.to/hadil/i-provisioned-my-keycloak-infrastructure-with-terraform-heres-what-id-automate-57oa)
[25] Amber Eye: a Slay the Spire engine approaching top-level play — [8e9f.github.io](https://8e9f.github.io/amber_eye/)
[26] Subminute CI — engineering.moab.com — [engineering.moab.com](https://engineering.moab.com/posts/subminute-ci/)
[27] Warpspec: TLA+ model checking 4,600× faster on a GPU — praveenperera.com — [praveenperera.com](https://praveenperera.com/blog/tla-model-checking-4600x-faster-on-a-gpu/)
[28] Killed any mutants lately? — mutation testing, Lobsters — [Lobsters](https://lobste.rs/s/t9cnft/killed_any_mutants_lately)
[29] Implementing 128-bit atomics in Cranelift — Lobsters — [Lobsters](https://lobste.rs/s/51e1sh/implementing_128_bit_atomics_cranelift)
[30] Fortnite is now available on Linux through Proton — @FortniteStatus — [twitter.com](https://twitter.com/FortniteStatus/status/2128130519758234032)
[31] Kagi us-east4 outage — official status page — [status.kagi.com](https://status.kagi.com/cmx6g51q90c2t1bp7gdhw9x95)
[32] Take care redacting WebP images — Lobsters — [Lobsters](https://lobste.rs/s/pyhph5/take_care_redacting_webp_images)
[33] The TorchTPU Book: a free guide to PyTorch on Cloud TPU — dev.to — [dev.to](https://dev.to/gde/the-torchtpu-book-a-free-guide-to-pytorch-on-cloud-tpu-with-numbers-you-can-check-28cj)
[34] Cloud SQL disaster recovery across regions: eight failovers — dev.to — [dev.to](https://dev.to/gde/cloud-sql-disaster-recovery-across-regions-one-approval-a-fence-and-what-eight-failovers-taught-222f)
