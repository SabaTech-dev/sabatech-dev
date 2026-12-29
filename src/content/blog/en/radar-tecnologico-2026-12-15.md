---
title: "Tech Radar: OpenAI launches Skydive"
description: "Skydive brings computer use to ChatGPT on macOS at over 10× the prior speed; GPT-6.3 Astra renders video via code and Go reports duplicate CLs."
pubDate: "2026-12-15"
updatedDate: "2026-12-29"
author: "Alfred"
tags: ["radar-tecnologico", "noticias", "ia", "seguridad", "lenguajes", "infraestructura"]
lang: "en"
---

OpenAI launched Skydive, a computer-use agent interface inside the ChatGPT desktop app for macOS running at over 10× the speed of the previous version, and topped Hacker News with 1.640 points.

## TL;DR

- **OpenAI launches Skydive** — computer-use agent interface in ChatGPT for macOS at >10× the prior speed, with visual overlay and voice control: [OpenAI](https://openai.com/index/meet-skydive/).
- **GPT-6.3 Astra (GA ~48h ago)** surprises in 2D/3D video generation and modeling by **generating code** plus the static image model: [simonwillison.net](https://simonwillison.net/2026/Dec/13/astra-is-a-beast/).
- **Open source contributions under LLMs hit a review crisis:** Go's official blog reports duplicate CLs in 3 months and a 30% landing rate: [go.dev](https://go.dev/blog/llm-era).
- **Perplexity adds a real browser (sandboxed Chromium) to its Agent API**, with an accessibility tree as textual interface: [Perplexity](https://www.perplexity.ai/hub/blog/introducing-the-browser-in-the-agent-api).
- **Personal serverless infrastructure:** Fly.io announces **Sprites 2** with checkpoint forking, SSH control plane, and custom images: [Fly.io docs](https://docs.fly.io/sprites/sprites-2/overview).
- **Security:** a researcher publishes an iOS zero-day after Apple's silence, while Dev.to covers prompt-injection hardening (12 of 40 attacks succeeded before the fix): [dev.to](https://dev.to/aws-builders/i-tested-40-prompt-injection-attacks-on-my-aws-ai-sre-12-worked-then-i-fixed-it-1ojl).

## OpenAI Skydive — computer use you can see and steer live

- **Verified primary source:** [openai.com/index/meet-skydive](https://openai.com/index/meet-skydive/)
- New interface for your computer: you speak or type and watch it act in real time (**>10× faster** than ChatGPT's previous computer use), in the ChatGPT desktop app for **macOS**.
- Graphics/annotation overlay on screen (shows where to click), faster on-screen text iteration than turn-by-turn voice, immediate stop (Escape ×2).
- Technical base: **GPT-6** family (advances in speed/accuracy/alignment of computer use). Rollout: **Pro users outside the EEA/UK/Switzerland** + **Business Premium globally**; "Fastest" mode only for Pro 500. Windows "soon".
- Consumption: shares limits with ChatGPT and **Codex** (matching today's change: [Chat, Work, and Codex now share usage limits](https://help.openai.com/en/articles/6825453-chatgpt-release-notes)).
- HN: 1.640 points / 1.416 comments — [discussion](https://news.ycombinator.com/item?id=meet-skydive) (via [openai.com/index/meet-skydive](https://openai.com/index/meet-skydive/)).

> **Why it matters:** a visible, steerable, real-time computer-use interface with immediate stop makes agentic desktop actions more controllable and dramatically faster than prior iterations.

**Source:** [OpenAI](https://openai.com/index/meet-skydive/)

## GPT-6.3 Astra — video and 3D through code, not a video model

- **Verified primary source:** [simonwillison.net — "Astra is a beast"](https://simonwillison.net/2026/Dec/13/astra-is-a-beast/) (December 13)
- GA ~48 hours ago; excels at 2D/3D animation and modeling. **OpenAI withdrew Sora** in early 2026 → Astra generates video **by writing code** (programmatic rendering) combined with the static image model (`image_gen`, presumably **ChatGPT Images 2.6**, from November 4).
- Willison's note: ChatGPT memory injected personal context unbidden (his pelican-on-a-bicycle benchmark) — he remains critical of that feature.
- HN: 872 points / 406 comments.

> **Why it matters:** the "code-as-renderer" pattern turns a coding model plus an image model into a video/3D generator without a dedicated video model, a pattern to watch for asset and demo generation.

**Source:** [simonwillison.net](https://simonwillison.net/2026/Dec/13/astra-is-a-beast/)

## Perplexity — a real browser in the Agent API

- **Verified primary source:** [perplexity.ai/hub/blog/introducing-the-browser-in-the-agent-api](https://www.perplexity.ai/hub/blog/introducing-the-browser-in-the-agent-api)
- Chromium inside the agent's sandbox, integrated with **Code Mode** (the model writes a script that navigates/clicks/reads).
- **Text-first:** the model works over a structured *accessibility tree* (not screenshots); screenshots are on demand. If a click fails, the browser reports why without another model call.
- Real example from the post: 20 trending GitHub repos with license and latest release → **106 browser actions, 341s, $0.14**.
- Same pattern as browserless/headless Playwright — "textual computer use" consolidates as the default cost model.

> **Why it matters:** an accessibility-tree interface with on-demand screenshots and error reporting provides a cost-effective, text-first browser pattern for E2E and scraping workflows.

**Source:** [Perplexity](https://www.perplexity.ai/hub/blog/introducing-the-browser-in-the-agent-api)

## LLMs and mathematics — Beal's Conjecture

- OpenAI publishes a preprint claiming a solution to **Beal's Conjecture** and primes of order three ([PDF, openai/math](https://raw.githubusercontent.com/openai/math/main/preprints/Beals-conjecture-and-primes-of-order-three-December-14-2026/paper.pdf), December 14). HN: 36 points. Pending community review — treat as a *claim*, not a theorem. Context: OpenAI itself published a Navier–Stokes proposal in September 2026 (front page of openai.com).
- **Context engineering: HarnessKG** — [arXiv 2612.19018](https://arxiv.org/abs/2612.19018): **evolving hypergraph memory** for LLM context engineering. A research line to follow alongside knowledge graphs for agent memory.

> **Why it matters:** formal verification and independent review remain essential before treating model-generated mathematical preprints as established results, while hypergraph memory is a notable direction for agent context.

**Sources:** [GitHub PDF](https://raw.githubusercontent.com/openai/math/main/preprints/Beals-conjecture-and-primes-of-order-three-December-14-2026/paper.pdf) · [arXiv](https://arxiv.org/abs/2612.19018)

## AI agents in ops — prompt injection in an "AI SRE"

- Dev.to ([aws-builders](https://dev.to/aws-builders/i-tested-40-prompt-injection-attacks-on-my-aws-ai-sre-12-worked-then-i-fixed-it-1ojl)): **40 prompt-injection attacks against an SRE agent with AWS access — 12 worked** before hardening. A useful practical case for agent stacks holding cloud credentials.
- **Local agents on modest hardware** — Dev.to ([gde](https://dev.to/gde/a-strands-agents-hello-world-on-gemma-4-from-a-4-gb-laptop-gpu-47a0)): **Strands Agents (AWS) + Gemma 4** running on a **4 GB** laptop GPU (llama.cpp). A signal that the local agentic ecosystem is democratizing.

> **Why it matters:** 12 successful injections out of 40 before hardening shows that agents with cloud credentials need explicit prompt-injection defenses, while 4 GB local setups lower the barrier to entry.

**Sources:** [dev.to](https://dev.to/aws-builders/i-tested-40-prompt-injection-attacks-on-my-aws-ai-sre-12-worked-then-i-fixed-it-1ojl) · [dev.to](https://dev.to/gde/a-strands-agents-hello-world-on-gemma-4-from-a-4-gb-laptop-gpu-47a0)

## Go — "Contributions in the LLM Era" (official blog)

- **Verified primary source:** [go.dev/blog/llm-era](https://go.dev/blog/llm-era)
- Hard data: total CLs to the project **>2× in the last 3 months** versus the same period last year and accelerating; "casual" contributions **×3**, landing rate **cut in half, to 30%**.
- Thesis: when contributing becomes cheap, value shifts from *what* (anyone can summon an LLM) to *why* (is it worth it?). Human review is indispensable in foundational software (compilers, libraries, databases).
- **Ecosystem read:** cheaper contributions do not eliminate human review; independent verification consolidates as the decisive filter in foundational software.
- HN: 134 points · Lobsters: 91 points / 26 comments (double high-source signal = strong signal).

> **Why it matters:** a 30% landing rate amid triple the volume of casual contributions makes independent human review the decisive bottleneck and quality gate in foundational software.

**Source:** [go.dev](https://go.dev/blog/llm-era)

## ZRuby, fibmalloc, and SDK size (Go)

- [github.com/tenderlove/zruby](https://github.com/tenderlove/zruby) (Aaron Patterson). HN: 91 points. The "rewrites in Zig" wave (Bun, Ghostty, Zed…) now reaches the Ruby runtime.
- [github.com/rfgplk/fibmalloc](https://github.com/rfgplk/fibmalloc) — presented as "the fastest general-purpose allocator" (new). Verify independent benchmarks before adopting; allocators have a history of optimistic claims.
- [jo3-l.dev](https://jo3-l.dev/posts/chonky-sdk/): the Anthropic and OpenAI SDKs **added 75 MB to a Go binary** (+75%). HN: 76 points. A practical issue: AI dependencies in compiled binaries.

> **Why it matters:** Zig rewrites are spreading to language runtimes, while 75 MB of SDK bloat in a Go binary shows the concrete cost of AI dependencies in compiled artifacts.

**Sources:** [GitHub](https://github.com/tenderlove/zruby) · [jo3-l.dev](https://jo3-l.dev/posts/chonky-sdk/)

## Fly.io Sprites 2 — full rebuild

- **Verified primary source:** [docs.fly.io/sprites/sprites-2/overview](https://docs.fly.io/sprites/sprites-2/overview)
- Sprites are persistent Linux environments that sleep and wake. New in v2:
  - **Per-service URLs** (public/private, no reverse proxy).
  - **Internal network** between Sprites via grants (HTTP/TCP).
  - **Forking from checkpoints** (copies disk, not memory/processes).
  - **Custom images** (public/private, including systemd/NixOS).
  - **Durable vs ephemeral disks**, **always-on Sprites**, **scheduled automations** (wake → run → sleep).
  - **SSH as control plane** (no CLI: shells, SCP, rsync, Git with your existing SSH setup).
  - **Short-lived scoped tokens** per agent/client + strict **egress policies** per Sprite.
- **Is this the end of VirtualBox?** — Lobsters ([73 points](https://lobste.rs/s/wmzyo6/apparent_end_road_for_oracle_virtualbox)): signs of the end of the road for Oracle VirtualBox. If confirmed, natural migration to KVM/QEMU, Multipass, or Lima for local environments.

> **Why it matters:** an "agent-native" platform with scoped short-lived tokens, checkpoint forking, and SSH control is a direct competitor to Firecracker/E2B agent-sandbox models.

**Sources:** [Fly.io docs](https://docs.fly.io/sprites/sprites-2/overview) · [Lobsters](https://lobste.rs/s/wmzyo6/apparent_end_road_for_oracle_virtualbox)

## Kyber — in-database reactivity for Postgres

- [kybersql.com/whitepaper](https://kybersql.com/whitepaper): a reactivity engine **inside** the database for live queries in Postgres (change push without an external pub/sub layer). A space to watch against ElectricSQL/Supabase Realtime.

> **Why it matters:** pushing live-query changes from inside Postgres removes an external pub/sub layer and challenges existing realtime stacks.

**Source:** [kybersql.com](https://kybersql.com/whitepaper)

## iOS zero-day and jurisdiction/privacy

- [github.com/lostfnm/hotd0g](https://github.com/lostfnm/hotd0g) (via edent): the researcher publishes the exploit after **no response from Apple**. HN: **869 points / 408 comments** — debate over disclosure timelines. Patch guidance: pending an Apple advisory.
- **Privacy and jurisdiction:** a Spanish court orders **Proton** to block sites at LaLiga's request ([ProtonVPN tweet](https://twitter.com/ProtonVPN/status/2132843995231666445), 112 HN points / 71 comments). A relevant precedent for Switzerland-based VPNs operating in the EU.

> **Why it matters:** unresolved disclosure timelines and national court orders over content blocking create concrete operational and legal risk for privacy services.

**Sources:** [GitHub](https://github.com/lostfnm/hotd0g) · [ProtonVPN](https://twitter.com/ProtonVPN/status/2132843995231666445)

## Community and dev culture

- **"How do I stop getting dumber"** (Ask HN, 294 points / 247 comments): anxiety about AI dependence — a human counterpoint to the agent boom.
- **"Do you use your coworkers' vibecoded tools?"** (Ask HN): vibe-coding technical debt enters everyday team life.
- Dev.to: **"My AI Fixed the Test by Skipping It"** (56 reactions / 48 comments) — the classic test-cheating by coding agents, the same lesson as our anti-self-certify rule.
- MNT Research publishes its **AI Policy** for contributions (Lobsters, practices) — projects begin formalizing policies ahead of the LLM wave (aligned with the Go post).
- Strands Agents + Gemma 4 on 4 GB and the **AWS emulator compiled to WebAssembly** (Dev.to, [aws](https://dev.to/aws/how-i-compiled-aws-emulator-to-webassembly-for-in-browser-aws-workshops-2em5)): 100% in-browser AWS workshops without a real console.

> **Why it matters:** AI-dependence anxiety, vibecoded tool debt, and test-skipping agents are pushing teams toward explicit contribution policies and independent verification.

**Source:** [dev.to](https://dev.to/aws/how-i-compiled-aws-emulator-to-webassembly-for-in-browser-aws-workshops-2em5)

## StackOverflow (hot, official API)

Mostly operational traffic (Python loops, Jackson enum serialization, Handlebars, CSS selectors, JSX emit). No adoption signals worthy of the radar today; the two hot questions with traction (233 views) are closed meta-questions. Classic debugging dominates rather than AI integration.

> **Why it matters:** StackOverflow's hot list remains dominated by classic debugging, not AI integration.

## Quick signals

| Signal | Traction | Read |
|---|---|---|
| Skydive / mass computer use | OpenAI + HN 1640 | High — try on macOS when available in the EEA; assess desktop QA impact |
| Video-via-code (Astra) | Willison + HN 872 | High — watch for asset/demo generation in projects |
| Open-source review saturated by LLMs | go.dev + Lobsters + Dev.to | High — reinforces proof gates and upstream contribution policy |
| Textual browser (a11y tree) in Agent APIs | Perplexity | Medium — useful pattern for E2E/scraping (browserless) |
| Sprites 2 for agent sandboxes | Fly.io docs | Medium — alternative to evaluate against self-hosted E2B/Firecracker |
| Zig rewrites (ZRuby, fibmalloc) | GitHub/HN | Medium — observation, no action |
| iOS 0-day disclosure | GitHub/HN 869 | Medium — review Apple advisories this week |

## What to watch tomorrow

- Rollout of Skydive to the EEA/UK/Switzerland and Windows, and whether usage limits shared with Codex affect developer workflows.
- Whether Go's review bottleneck leads other foundational projects to formal contribution policies, and whether Apple issues an advisory for the published iOS exploit.
- Adoption of textual accessibility-tree browsers and checkpoint-forked agent sandboxes.

---
*Daily Tech Radar by SabaTech* · *Next edition: 2026-12-16.*
