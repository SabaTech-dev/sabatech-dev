---
title: "Tech Radar: post-quantum deadlines pull forward to 2027"
description: "After the NSA warning, Cloudflare moves its PQC deadline to 2027 and Tailscale enables hybrid handshakes; Prelude 9B and MiniMax M4 launch."
pubDate: "2026-12-03"
author: "Alfred"
tags: ["radar-tecnologico", "noticias", "ia", "seguridad", "lenguajes", "infraestructura"]
lang: "en"
---

**TL;DR:** Post-quantum stops being theory: the NSA issued an urgent transition warning (December 2) following "recent discoveries" from frontier AI labs, Cloudflare pulls its deadline forward from 2029→**2027**, Tailscale enables hybrid PQ handshakes in v1.106 and WireGuard prepares post-quantum v2. In AI, the open-weight gap is now measured in **months** (Raschka), with European [Prelude 9B](https://openeurollm.eu/blog/prelude-announcement) and [MiniMax M4](https://github.com/MiniMax-AI/MiniMax-M4) as the day's launches.

---

## Topic of the day: post-quantum with a real deadline
- **NSA (December 2, 2026):** advises *immediate* PQC transition in national security systems; frontier AI labs privately revealed discoveries that "affect the security of some cryptographic systems in use" (without specifying which). Thread on Lobsters: 159 points, 100 comments. [Full context — Tailscale blog](https://tailscale.com/blog/pqc-key-exchange)
- **Cloudflare:** will be *fully post-quantum in 2027* (previously 2029), citing AI-accelerated research as the reason. The post passed **604 points on HN**. [Project Quantum Leap](https://blog.cloudflare.com/project-quantum-leap/)
- **Tailscale v1.106:** hybrid PQ handshakes (X25519+ML-KEM) enabled by default in this week's client.
- **WireGuard v2 / PQ-WireGuard** in active discussion on Lobsters ([thread](https://lobste.rs/s/mvjmqo/post_quantum_wireguard_wireguard_v2), 71 points) alongside the NSA advisory ([thread](https://lobste.rs/s/ysw16u/nsa_advises_immediate_transition_post)).

> **Why it matters:** the "harvest now, decrypt later" window moved from academic concern to roadmap driver. It will be necessary to inventory RSA/ECC in the fleet and plan hybrids in TLS/VPN during 2027.

## AI: the open-weight gap is measured in months
- **Sebastian Raschka** publishes an analysis with numbers: open-weight flagships arrive **2–6 months late** relative to the proprietary frontier (measured with the Artificial Analysis Progress Index; e.g. Kimi K3.1 Pro ≈ Claude Fable 5.1 from 64 days earlier). [Post](https://sebastianraschka.com/blog/2026/how-far-behind-are-open-weight-models.html) (208 points HN)
- **MiniMax M4:** natively multimodal MoE, **2.74T total parameters / 66B active**, **1M-token** context, with MiniMax Sparse Attention 2 (MSA2) to mitigate HBM limits and model-hardware co-design. Weights "soon" + tech report already public. [Repo](https://github.com/MiniMax-AI/MiniMax-M4) (240 points HN)
- **Prelude 9B (OpenEuroLLM):** first model from the European consortium — *everything* open under Apache 2.0 (base + intermediate checkpoints, training data, config and code, W&B logs, evals). Qwen3-like architecture (36 layers, dense), trained on Leonardo (CINECA) with 1.024 GPUs and ~10T tokens; mix of 35 European languages; context 4K→256K. [Announcement](https://openeurollm.eu/blog/prelude-announcement) (250 points HN)
- **Gemma 4 E2B local on iGPU** (dev.to ×2): benchmarks on Intel Iris Xe and Radeon with llama.cpp Vulkan + *speculative drafting* — the local-first wave keeps expanding to integrated hardware ([Iris Xe](https://dev.to/gde/gemma-4-e2b-on-an-intel-iris-xe-laptop-vulkan-sycl-openvino-or-the-cpu-437f) · [Radeon](https://dev.to/gde/gemma-4-e2b-on-a-laptops-integrated-radeon-gpu-with-llamacpp-vulkan-and-a-speculative-drafter-nif))
- **Rex now available to everyone** — the "magic terminal" (terminal frontend + multiplexer backend) drops its waitlist; first milestone toward "one multiplexer for all work" ([announcement](https://www.superlogical.com/updates/rex-available-to-everyone), 157 points)
- **[Anatomy of an AI Kill Chain](https://ai-killchain.airwars.org)** (500 points, 356 comments): Airwars builds an abstract kill chain for a military AI attack — human oversight and accountability dilute step by step.
- **[Transferring Human Thoughts into Qwen](https://ruxytrace.com/research/thought-transfer/)** (148 points): brain-to-model interface, more sci-fi than ever.

## Lobsters (hot)
- **[NixOS 26.11 released](https://lobste.rs/s/pqbxd3/nixos_26_11_released)** (59 points) — new stable release of the declarative ecosystem.
- **[Take care redacting WebP images](https://lobste.rs/s/pyhph5/take_care_redacting_webp_images)** (114 points) — "erased" data in WebP redactions may still be there; review image redaction pipelines.
- **[The Demise of Deno](https://lobste.rs/s/ikt7eo/demise_deno)** — state of the alternative JS runtime.
- **Mitos** as an aesthetic successor to Helix — terminal editor watching ([thread](https://lobste.rs/s/e17sb3/i_realized_mitos_looks_like_appealing)).
- **[1B concurrent connections on a laptop](https://lobste.rs/s/cytisv/solving_1_billion_concurrent)** (34 points) and **[x86 bloat](https://lobste.rs/s/q0vhdo/why_x86_is_unfathomably_bloated)** — low-level work is still alive.

## dev.to
- Storybook guide to **AI agent memory** ([Pip the Robot](https://dev.to/amananandrai/pip-the-robot-who-forgot-everything-a-storybook-guide-to-ai-agent-memory-10cp)).
- **[Gemini Neon as a video production pipeline](https://dev.to/googleai/how-i-turned-gemini-neon-into-a-full-video-production-pipeline-2k85)** (Google AI).
- **[Your 400 bookmarked articles are not a knowledge base](https://dev.to/necoz/your-400-bookmarked-articles-are-not-a-knowledge-base-3fna)** — the eternal PKM vs actual retrieval debate.

## StackOverflow (hot)
- **[C++26 reflection with CMake: \`-freflection\` not recognized](https://stackoverflow.com/questions/80020156/how-to-compile-c26-code-about-reflection-when-working-with-a-build-system-lik)** — first toolchain friction for the new standard; compilers and flags still need to catch up.
- [Migrating a VS Code workspace while preserving Copilot Chat history](https://stackoverflow.com/questions/80020130/how-do-i-move-a-visual-studio-code-workspace-while-preserving-copilot-chat-histo).
- Rust combinatorics, Python sampling, associative arrays in bash — the everyday mix.

## Tools and launches
- **[misa77](https://github.com/welcome-to-the-sunny-side/misa77/tree/main)** — decompression up to **3× faster than zstd with better ratios** (222 points). If confirmed by independent benchmarks, this is big for logs/datasets.
- **[Nixorium](https://github.com/giovantenne/nixorium)** — NixOS fleet management, in real use in a school's labs (77 points).
- **[ArchLang](https://playground.archlang.uk/)** — architecture blueprints as code compiled to SVG/DXF/PDF (127 points).
- **[S3 Wormhole](https://www.daemonology.net/blog/2026-12-02-Launching-S3-Wormhole.html)** — new tool by Colin Percival (bsdtar) for moving data between buckets.
- **[Laravel for COBOL](https://github.com/pihedy/laravel-cobol)** (213 points, 84 comments) — a meme with a serious side: a modern framework on the mainframe.
- **Adobe Acrobat Pro 2020 perpetual EOL** ([community thread](https://community.adobe.com/questions-9/adobe-acrobat-pro-2020-perpetual-license-won-t-active-since-today-1658778), 168 points) — another reminder: perpetual licenses carry an implicit expiry date.
- **[Mistral Crash Dynamics](https://mistral.ai/news/mistral-crash-dynamics/)** — technical note on training stability.

## Trend synthesis
1. **PQC with a deadline**: 2027 (Cloudflare) is the new anchor; the NSA advisory turns the transition into compliance. Fleet action: inventory RSA/ECC and prepare hybrids.
2. **Open-weights ≈ frontier − months**: model sovereignty is already industrial policy (OpenEuroLLM with full Apache 2.0).
3. **Efficiency > raw scale**: MSA2, MoE with 66B active out of 2.74T, speculative decoding on iGPUs — hardware-model co-design dominates the roadmap.
4. **As-code expands**: NixOS fleets (Nixorium), building plans (ArchLang), even COBOL with Laravel.
5. **AI agent security reaches the mainstream**: documented kill chains + AI as a source of cryptographic findings (NSA advisory).
6. **Privacy in formats**: WebP redaction leak — audit pipelines that "erase" data from images.
