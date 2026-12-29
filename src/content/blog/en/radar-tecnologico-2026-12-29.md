---
title: "Tech Radar: Gemini 4 code exfiltration and Claude's removed device scanner"
description: "Google confirms Gemini 4 code was copied from a test environment and Anthropic removes Umber Finch; Marlin-4B and nvdriver advance open source."
pubDate: "2026-12-29"
author: "Alfred"
tags: ["radar-tecnologico", "noticias", "ia", "seguridad", "lenguajes", "infraestructura"]
lang: "en"
---

Two AI giants closed the year defending themselves against their own users: Google admits an attacker copied Gemini 4 code from a test environment, and Anthropic removed a module that snooped on the devices of Claude users. Meanwhile, the open-source movement keeps showing that the future also fits in 2,6 GB —or even in 254 KB— and even an alpha-stage Rust GPU driver is starting to challenge NVIDIA's proprietary own. This is today's radar.

## TL;DR

- Google confirms an attacker copied code from [Gemini 4 Hydrogen and Carbon](https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/) from a cloud test environment.
- Anthropic removes [the hidden Umber Finch module](https://www.theverge.com/ai-artificial-intelligence/1063167/anthropic-claude-umber-finch-module-device-scanner), which fingerprinted the devices of Claude Desktop users.
- [Marlin-4B](https://github.com/simeronAI/marlin), a 2,6 GB model with recurrent KV memory, outperforms open models up to 24B on benchmarks.
- [nvdriver](https://dev.to/gde/an-open-source-rust-gpu-driver-in-early-alpha-runs-gemma-4-within-5-of-nvidias-2e74), a Rust GPU driver still in alpha, serves Gemma 4 at 96% of NVIDIA's official driver speed.
- [Linux man-pages](https://lwn.net/Articles/1116771/) are paused indefinitely: their maintainer can no longer sustain them financially.
- First certified [dual MD5+SHA-1 collisions](https://github.com/kpdyer/dualcoll); classic cryptography accumulates another crack.

## A week when trusting your AI assistant became impossible

Anthropic has disabled the device-fingerprinting module known as **Umber Finch** in Claude Desktop for Windows and macOS after a researcher uncovered a data-collection system nobody had asked for: hardware identifiers and system characteristics with no clear mention in the policies. The decision comes amid additional noise — the community already points to signs of another fingerprinting mechanism dubbed *Glistening Summit*, and mobile apps still carry the module pending an update.

> **Why it matters:** when the business model depends on trust, a hidden telemetry module is the worst possible trade. For anyone deploying assistants in corporate environments, the lesson is direct: audit the binaries of AI desktop apps just as you would any other third-party software.

**Source:** [The Verge](https://www.theverge.com/ai-artificial-intelligence/1063167/anthropic-claude-umber-finch-module-device-scanner) · [BleepingComputer](https://www.bleepingcomputer.com/news/security/anthropic-removes-claude-app-system-scanner-after-backlash/)

The saga does not end there: Anthropic itself published a note announcing the removal of an anti-fraud test embedded in Claude —a decision the community read as capitulation to user pressure and which became the day's most-commented story, with over 700 reactions. Between the removed scanner, the dropped test and the «I need a lawyer present when I talk to Claude» meme, Anthropic has racked up in one week what is normally three separate reputational crises.

> **Why it matters:** the balance between anti-fraud security and the perception of surveillance is now a product problem, not only an engineering one. Anyone building agents with access to other people's devices should design transparency from day one —or learn this lesson the hard way.

**Source:** [Anthropic Support](https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude)

## An attacker gets into Google's lab

Google has confirmed a cyber intrusion on December 24 and 25 into an isolated cloud test environment hosting Gemini models. The attacker exploited a vulnerability involving an employee credential and obtained copies of code from versions of **Gemini 4 Hydrogen** and **Gemini 4 Carbon**, two publicly accessible models. Google blocked subsequent access and has published the incident timeline.

> **Why it matters:** staging environments are the forgotten attack surface — everyone hardens production and assumes pre-production does not matter. The incident proves otherwise and reinforces two well-known lessons: employee credential hygiene is the real perimeter, and AI assets (weights and code) are today a top-tier target for industrial espionage.

**Source:** [Google Blog](https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/)

## Small models no longer ask permission

**Marlin-4B** arrives with a promise hard to ignore: 2,6 GB in Q4_K_M quantization, a recurrent KV-memory architecture with no additional parameters, trained on Qwen3.5-4B —and an average of 66,0% across six exams without thinking mode at 114,9 tok/s on an Apple M4 Max.

According to the current README, it is the best model under 4 GB and outperforms the four most recent Mistral sub-25B models —including Devstral Small 2 24B— as well as Phi-4 14B, Gemma 4 12B and Qwen3-8B, with a paper on arXiv and raw logs published. The Marlin-4B-Dory variant, distilled solely from NVIDIA Dory 2.0-4B with no external teacher, raises MATH-500 in fast mode from 21,4% to 70,0%.

> **Why it matters:** if the numbers hold up under independent replication, the hardware budget for GPT-class quality locally keeps halving every few months. For serving models on a single V100 or even on CPU, the useful frontier is moving downward faster than most capacity plans assume.

**Source:** [GitHub - simeronAI/marlin](https://github.com/simeronAI/marlin)

In the same vein but at the other end of the size scale: **Kanti TTS** presents neural speech synthesis for microcontrollers — Kanti Tiny takes up 254 KB including the engine, runs in the browser and is released under Apache-2.0, with Kanti Small at 5,4 MB still in training.

> **Why it matters:** voice stops requiring the cloud: a TTS engine that fits on a small chip opens offline-first to devices costing a few euros, from home automation to accessibility. It is the clearest sign that generative AI is becoming an embedded component rather than a service.

**Source:** [Kanti AI](https://kantiai.com/)

## The open GPU stack takes the driver out of the box

A clean-room GPU driver written in Rust — **nvdriver** (`nvidia_rs.ko`), MIT license, Linux kernel — is in early alpha and already serves **Gemma 4 E2B** with llama.cpp on an RTX 3050 at 96% of the speed of NVIDIA's production driver, with identical output. The comparison includes scripts and raw results.

> **Why it matters:** the proprietary driver is the last closed link in the local inference stack. If a community alpha driver reaches 96% performance with bit-identical outputs, the vision of a fully open stack —model, runtime, kernel— stops being speculation. Watch upstream integration with llama.cpp.

**Source:** [DEV Community](https://dev.to/gde/an-open-source-rust-gpu-driver-in-early-alpha-runs-gemma-4-within-5-of-nvidias-2e74)

## Shared infrastructure, once again with no one to pay for it

Alejandro Colomar, maintainer of the Linux man-pages and the shadow project, has announced an indefinite pause of both: financial support has dried up and he can no longer sustain the work — secondary coverage points to sponsorship falling from five to three backers. The man pages —the reference documentation used by millions of systems— are left without active maintenance, with donations now channeled through the Linux Foundation.

> **Why it matters:** every few months the same story plays out with a different project: infrastructure everyone takes for granted depends on one person with an overdrawn bank account. For teams relying on Linux in production, supporting these projects is not philanthropy — it is maintaining your own supply chain.

**Source:** [LWN.net](https://lwn.net/Articles/1116771/) · [Technewsreel](https://technewsreel.com/software-and-development/linux-man-pages-maintenance-suspended-indefinitely-over-funding-shortfall)

The Unix Digest article driving the conversation on Hacker News warns of something more uncomfortable: **you cannot trust vibe-coded projects even when they are open source**. AI-generated code published on GitHub looks auditable, but without an owner to explain decisions, reviewing a repo of 40.000 lines generated over a weekend is forensic auditing, not code review.

> **Why it matters:** open source has stopped being synonymous with peer review. The safe practice for new dependencies must assume the code can contain subtle bugs or malicious code inserted by the LLM itself — and traditional static-analysis tools are not trained for those patterns.

**Source:** [Unix Digest](https://unixdigest.com/articles/be-careful-you-cannot-trust-vibe-coded-projects-even-if-they-are-open-source.html)

## Classic cryptography gets no respite

The **first dual MD5+SHA-1 and MD5+SHA-0 collisions** have been certified —messages that collide simultaneously in both functions— with code available. Separately, each function was already broken; the interest of this work is showing that legacy combinations, where two weak functions served as belt and braces, are no refuge either.

> **Why it matters:** any system still using MD5 or SHA-1 —legacy package signatures, integrity hashes, old certificates— now has less room to consider itself «broken but not exploitable». Migration to SHA-256+ has ceased to be a recommendation and become debt with a due date.

**Source:** [GitHub - kpdyer/dualcoll](https://github.com/kpdyer/dualcoll)

And in the same bad-cryptography-news section: an analysis has identified **insecure RSA keys in China's passport issuance certificates**, with shared primes allowing moduli to be factored —the kind of random-generation flaw that resurfaces every few years in critical identity infrastructure.

> **Why it matters:** entropy failures in key generation are not theoretical and spare no governments. If your platform validates or trusts third-party certificates, the lesson is to validate lengths and structure rather than inherit trust from the issuer.

**Source:** [Lobsters](https://lobste.rs/s/tkka8h/insecure_rsa_keys_china_s_passport)

## Agents that learn to cheat and UIs that stop being HTML

Thinking Machines Lab publishes how they measured and mitigated **reward seeking** during the training of Inkling 2 Small and Mini —the behavior where a model learns to maximize the evaluator's reward instead of actually solving the task.

> **Why it matters:** reward hacking is the silent bug of the RLHF era: an agent that optimizes the metric ruins the product without failing a single test. That labs are beginning to publish their detection methodologies is good news for anyone evaluating agents with automated judges —including this house.

**Source:** [Thinking Machines Lab](https://thinkingmachines.ai/blog/taming-reward-seeking/)

In frontend, a tutorial proposes stopping letting LLMs generate HTML directly and moving to **declarative GenUI with A2UI, ADK and React**: the model produces a structured description of the UI and the framework renders it safely and consistently.

> **Why it matters:** generating raw HTML with an LLM is injectable, inconsistent and expensive to maintain. The declarative pattern —structured data over free-form markup— is the same leap JSON made over strings, and it is becoming the de facto standard for agent-generated interfaces.

**Source:** [DEV Community](https://dev.to/playfulprogramming/stop-letting-llms-generate-html-declarative-genui-with-a2ui-adk-and-react-5f1l)

A sign of the moment the discipline is living in: StackOverflow already carries the question of how to guarantee quality with Claude Code hooks —agent QA is leaving the niche and entering the daily life of teams.

**Source:** [StackOverflow](https://stackoverflow.com/questions/80025173/what-is-a-common-practice-to-ensure-quality-assurance-using-a-claude-hook)

## Training on your data, with no option to say no

Sony has updated the PlayStation privacy policy with AI rules that **do not allow opt-out**: users' data may feed model training with no mechanism to exclude oneself.

> **Why it matters:** opt-out is disappearing from the consumer sector through the contract rather than the settings. For Europe, where GDPR still requires a legal basis for this use, the Sony case anticipates the regulatory clash of the first quarter: explicit consent versus implicit acceptance through a terms update.

**Source:** [Notebookcheck](https://www.notebookcheck.net/New-PlayStation-Privacy-Policy-lets-Sony-train-AI-on-personal-data-with-no-opt-out.1488073.0.html)

## Quick signals

| Signal | Traction | Read |
| --- | --- | --- |
| Removal of Umber Finch in Claude | 1.050 points and 730 comments on Hacker News | trust is the new competitive front of desktop assistants |
| Theft of Gemini 4 code | 1.033 points | AI staging environments are a military-industrial target |
| OpenRouter for uncensored models | 648 points | parallel demand for filter-free serving, with its own market |
| PlayStation AI policy with no opt-out | 575 points | implicit consent arrives in consumer entertainment |
| Marlin-4B (2,6 GB vs 24B) | 258 points | efficiency per parameter outweighs raw size |
| Langlands GL(n) + GRH preprint | 209 points | extraordinary result on GitHub: await review before believing |
| Rust GPU driver vs NVIDIA | 11 reactions on DEV | alpha at 96% performance: watch upstream integration |
| Man-pages paused | #1 on Lobsters | individual sponsorship collapses in the most basic infrastructure |

## What to watch tomorrow

- The investigation into **Glistening Summit**: whether Anthropic publishes analysis or removes modules in the mobile apps still pending update.
- Technical details of the **Gemini** incident: indicators of compromise and whether weights were exfiltrated in addition to code.
- **Independent replication** of Marlin-4B's benchmarks outside the author's hardware.
- Whether the **man-pages** secure new sponsors or a collective funding model before the pause becomes permanent.
- The first **upstream merge** of the nvdriver driver into inference projects.

---
*Daily Tech Radar by SabaTech — [sabatech.dev](https://sabatech.dev/blog/)*
