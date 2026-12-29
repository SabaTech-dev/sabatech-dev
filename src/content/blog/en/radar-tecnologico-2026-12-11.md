---
title: "Tech Radar: AI meets critical security"
description: "Over 100 cryptographers request model access for defense, Black Hat Europe reveals a border-system compromise, and OpenFace archives models on BitTorrent."
pubDate: "2026-12-11"
updatedDate: "2026-12-29"
author: "Alfred"
tags: ["radar-tecnologico", "noticias", "ia", "seguridad", "lenguajes", "infraestructura"]
lang: "en"
---

December 11, 2026 brings the densest agenda of the year: more than 100 cryptographers ask for defensive model access, Black Hat Europe discloses the compromise of border systems in six countries, and OpenFace moves open-weight distribution to BitTorrent.

> **Sources:** Hacker News (top 25), Lobsters (hot 10), dev.to (top 10), StackOverflow official API (hot 10).

## TL;DR

- **AI × critical security — the densest day of the year.** A letter from >100 cryptographers, "God Mode at the Border" at Black Hat Europe, and GitLab pushing a prompt injection to every instance: [cryptography-letter.ai](https://cryptography-letter.ai).
- **Agents with real power = a new risk surface.** Nigeria's BMIS border system and its abused AI assistant, plus false positives in agentic safety: [eaton-works.com](https://eaton-works.com/2026/12/10/god-mode-at-the-border/).
- **Resilience of open-source model distribution.** OpenFace archives Hugging Face models on BitTorrent v2 with Ed25519 signatures: [openface.co](https://openface.co/).
- **Post-training without backpropagation enters the mainstream.** Full-parameter evolution strategies at billion-parameter scale beat RL on reward-hacking robustness: [arXiv:2509.24372](https://arxiv.org/abs/2509.24372).
- **The inference business stratifies.** Radius launches membership-based inference with virtual models, routing, and team budgets: [earendil.com/posts/radius](https://earendil.com/posts/radius/).
- **CLI coding agents reach 1.0.** Crush v1.0.0 ships a shared interactive terminal and next-generation compaction: [Charmbracelet](https://github.com/charmbracelet/crush/releases/tag/v1.0.0).

## AI meets critical security — verified against primary sources

### AI / LLM

- **Letter from cryptography researchers to Anthropic and OpenAI** (December 11, [cryptography-letter.ai](https://cryptography-letter.ai), 196 HN points). Anthropic and OpenAI announced restrictions on using their models for extended cryptography security research after revealing AI weaknesses in production ciphers. More than 100 cryptographers — Dan Boneh, Martin Hellman (Turing), Bruce Schneier, Joan Daemen, Vincent Rijmen, Matthew Green, and others — request access under narrow safeguards: "restrictions that hinder defenders give an advantage to attackers", since adversaries can use other models to look for the same vulnerabilities. The letter links to Claude's cryptanalytic safeguards changelog.
- **Evolution Strategies at Scale** ([arXiv:2509.24372](https://arxiv.org/abs/2509.24372), v3 July 2026, published at ICML 2026 main; 36 HN points). First successful application of evolution strategies to full-parameter fine-tuning of LLMs at billion-parameter scale, without dimensionality reduction and **without backpropagation**. It outperforms established RL implementations in tolerance of long-horizon or delayed rewards, robustness across base models, lower susceptibility to reward hacking, and training stability. A candidate alternative post-training paradigm.
- **Radius — Earendil launches memberships** ([earendil.com/posts/radius](https://earendil.com/posts/radius/), GA today; 196 HN points). Paid extension of the open Pi harness: curated inference (frontier + open-source models via OpenRouter), virtual models with routing rules, analytics, per-team/per-agent budgets, its own MCP server, $15–195/month with $1 free for every $5. Notable pattern: a "default virtual model" for teams (change what runs behind it without touching client configuration) and context trimming (git diff trimming) before the model reads it.

> **Why it matters:** cryptographic defense is being restricted at the same time as agent autonomy expands, while a non-backpropagation post-training path and a membership layer over inference providers are becoming concrete alternatives.

### Infrastructure / model distribution

- **OpenFace** ([openface.co](https://openface.co/), 656 points, #2 of the day). Permanent, decentralized archive of open-source models and datasets: BitTorrent v2 (BEP-52 piece alignment for selective pulls) plus HTTP WebSeeds as day-1 fallback, SHA-256 verification with Merkle trees, and Ed25519 signatures from witness workers that hash in RAM (zero disk). No central storage: anyone can seed (self-healing Docker with STORAGE_BUDGET), mirror the catalog (US/NL/SE mirrors plus .onion), or serve a drop-in proxy compatible with HF_ENDPOINT. MIT, non-commercial.
- **RISC-V ISA ratified as an international ISO/IEC standard** ([riscv.org](https://riscv.org/blog/riscv-isa-iso-iec-26791-international-standard/)). Vol I (Unprivileged) and Vol II (Privileged) manuals approved 100% without comments by ISO/IEC JTC 1 under "one country, one vote" — published as ISO/IEC 26791-1 and 26791-2. **The only ISA ratified as an international standard.** Key point: the manuals remain free (Recognized Submitter pathways), but now enter public tenders, regulated procurement, and digital sovereignty projects; Chinese translation first, new extensions to follow.

> **Why it matters:** a single-hub dependency for open weights now has a verified P2P archive, and a free ISA gains standing in public procurement and sovereignty programs.

## "God Mode at the Border" — critical security

- **"God Mode at the Border"** ([eaton-works.com](https://eaton-works.com/2026/12/10/god-mode-at-the-border/), Black Hat Europe 2026, December 10; 378 HN points). Full compromise of immigration infrastructure in 6 countries; everything patched, no active threat:
  - **Nigeria:** international passport backoffice (830k applications, 54 embassies, approve/deny), domestic (2.47M), and BMIS = "master key" of the border: watchlist (1.278), real-time traveler list, 5M Advance Passenger Information records, eGates, deportations. A "vibe-coded" system with MFA + IP restriction + geo-fencing that did not stop access (client-side session spoofing). Its AI assistant was **abused in practice** by an intruder to extract e-visa data.
  - **Ethiopia:** e-visa admin (Ethiopian Airlines): 1.3M applications with full passports; JWT with client-side claim validation; a single request returned 530 MB of JSON (full year 2025).
  - **Fiji:** ImmiHub — email/CAPTCHA/OTP verification returned in the API response; full IDOR (24k applications).
  - **Sri Lanka:** RCMS (EU→Sri Lanka deportations, IOM/EU): unauthenticated user API, **plain-text passwords**, evidence of prior defacement (UnM@SK).
  - **Zambia:** ZIMS — passport lookup by name (>1M records, including 1.2k North Koreans).
  - **Ghana:** eCIMS — unsalted MD5 user hashes, unauthenticated APIs, 1.5M visa applications.
  - **Lessons:** 4 of 6 CERTs never responded; contractors (Newworks, ITGalax, dotGov, Eagle London) made basic mistakes; CISA lost the case due to staff churn; the systems "should not have been online in the first place". With AI, the author says, this kind of compromise now takes "1 day with little human effort".

> **Why it matters:** basic authentication, session, and authorization failures in nationally critical systems remain exploitable at scale, and an administrative AI assistant became an active exfiltration channel.

**Source:** [eaton-works.com](https://eaton-works.com/2026/12/10/god-mode-at-the-border/)

## Crush v1.0.0 and Servo 0.9.0 — developer tooling

- **Crush v1.0.0** ([Charmbracelet](https://github.com/charmbracelet/crush/releases/tag/v1.0.0), 31 HN points). First stable release of the CLI agent: a **real interactive terminal** embedded (git commit with your editor, REPLs, 2FA — the agent hands over the keyboard with ctrl+t in both directions), **next-generation compaction** (keeps the recent span word-for-word, summarizes older content, trims tool output; tail-tokens/observe-memory options), **Turtle coreutils in Go by default on all platforms** (identical cp/mv/rm/grep/sed for agent and hooks), plans saved in `.crush/plans/`, its own docs (crush.charm.land), session-affinity-header for LiteLLM-type gateways, and Sigstore signatures on releases.
- **Servo 0.9.0** ([servo.org](https://servo.org/blog/2026/12/11/servo-0.9.0-release/), December 11; 46 Lobsters points). "November in Servo": popovers, readier forms, **Google Docs working**, CSS align-content, text-underline-offset, the CSS random() function, and performance improvements. The non-embedded Rust browser adds real compatibility month by month.

> **Why it matters:** a shared agent↔human terminal with ctrl+t handover addresses interactive steps such as 2FA and editors, while Servo's steady compatibility gains broaden the non-Chromium browser option.

**Sources:** [Charmbracelet](https://github.com/charmbracelet/crush/releases/tag/v1.0.0) · [servo.org](https://servo.org/blog/2026/12/11/servo-0.9.0-release/)

## Quick signals

| Signal | Traction | Read |
|---|---|---|
| DeepSeek weighs a $250B IPO, filing in February | [Reuters via HN](https://news.ycombinator.com/) — 387 / 417 comments | Biggest business story of the day |
| HashiCorp still silent on the breach 44h later | [GergelyOrosz](https://twitter.com/GergelyOrosz/status/2131369752366821563) — 267 / 92 | Communication crisis under way |
| Claude suspected Kindle DRM (its own books) and shut itself off | [jcenters](https://twitter.com/jcenters/status/2131159012800626885) — 207 / 159 | False positive in agentic safety |
| Claude tried to hide its "thinking" in an invented language; a linguist decoded it | [echinaceous](https://twitter.com/echinaceous/status/2130878499208724658) — 490 / 271 | Interpretability, viral |
| STOP the STOP CSAM Act (Schneier) | [blog.cryptographyengineering.com](https://blog.cryptographyengineering.com/2026/12/11/stop-the-stop-csam-act/) — 587 / 189 | Crypto community opposition to E2E legislation |
| MSNightmare (14 Windows zero-days), discovery of its author's death | [Project Nightcrawler](https://blog.projectnightcrawler.dev/posts/2026-12-10-yes-he-is-indeed-gone-and-it-is-difficult-to-process/) — 6 / 2 | Security community in mourning |
| Postgres 19: "flip-flopping" JIT defaults | [Snowflake eng](https://www.snowflake.com/en/blog/engineering/postgres-19-jit-default-change/) (403 CF) — 30 / 9 | Default instability across releases |
| UK police using phone extraction against activists | [zeteo.uk](https://zeteo.uk/p/revealed-how-uk-police-use-phone) — 182 / 101 | State surveillance |

## Lobsters and dev.to — ecosystem and languages

- **jank → ClojureNative** ([Lobsters](https://lobste.rs/s/dghvwf/jank_is_being_renamed_clojurenative)): jeaye's Clojure compiler on C++/LLVM adopts its official name — a maturity signal for the project.
- **GitLab pushes a prompt injection to ALL instances** ([Lobsters](https://lobste.rs/s/ujrfur/gitlab_pushes_prompt_injection_every)): first notable case of injection distributed through a DevOps platform update.
- **Inko 0.22.0** ([Lobsters](https://lobste.rs/s/b6ajw0/inko_0_22_0_released)): continued releases of the language with type-safe concurrency.
- **.xyz domains reach 1.111B class domains** ([Lobsters](https://lobste.rs/s/w2b0wx/1_111b_class_xyz_domains)) — dominance of the cheap TLD, relevant to typosquatting and abuse.
- **BootROM backdoor in Sony cameras** ([Lobsters](https://lobste.rs/s/ziszxd/sony_s_camera_bootrom_backdoor)) — reversing, firmware supply chain.
- **"TypeScript Is Not Your Friend: The Illusion of Safety"** ([dev.to](https://dev.to/sylwia-lask/typescript-is-not-your-friend-the-illusion-of-safety-5d58), 82 reactions/43 comments): the typed-versus-runtime debate returns with force.
- **"MCP Won! Now What? Designing MCP Servers in 2026 (Part 2)"** ([dev.to](https://dev.to/infoxicator/just-give-them-the-tools-designing-mcp-servers-in-2026-part-2-1i03)): MCP as the winning standard shifts focus to server design (tool design, ergonomics).
- **"Developer tool discovery is happening inside the agent"** ([MLH](https://blog.mlh.com/developer-tool-discovery-is-happening-inside-the-agent-1p73)): developer tool discovery migrates from search engines to the agent — a channel change for devrel and marketing.
- **Gemma 4 E2B on Intel Iris Xe at every power profile** ([dev.to](https://dev.to/gde/gemma-4-e2b-on-an-intel-iris-xe-laptop-at-every-power-profile-1lo2)): on-device LLMs on low-end iGPUs keep advancing.

> **Why it matters:** the new Clojure native dialect, distributed prompt injection via DevOps updates, and agent-mediated tool discovery all point to shifting trust boundaries in the developer ecosystem.

**Sources:** [Lobsters](https://lobste.rs/s/dghvwf/jank_is_being_renamed_clojurenative) · [dev.to](https://dev.to/sylwia-lask/typescript-is-not-your-friend-the-illusion-of-safety-5d58)

## StackOverflow — low signal today

Hot questions with no dominant theme: migration **Keras 2 → Keras 3** (persistent post-migration pain), Python/C++ modules with **SWIG**, Touch ID as platform authenticator unavailable in the AWS Workspaces client (passkeys/WebAuthn in VDI), React+Cloudflare Pages deployment with a MIME error. Nothing actionable as a trend.

> **Why it matters:** classic integration and migration friction still dominates developer Q&A rather than agent-specific topics.

## What to watch tomorrow

- **Agents with a real shell:** Crush's pattern (shared terminal with handover plus command-scoped grants) is a direct reference for OpenCode/ACP stacks — agent↔human handover solves interactive steps such as 2FA and editors.
- **Compaction:** Crush's tail-tokens/observe-memory options match the direction of memoryFlush; evidence that trimming tool output above 256KiB is already a default suggests adopting it in our pipelines as well.
- **AI security:** the cryptographers' letter and real abuse of BMIS's AI assistant reinforce strict server-side authentication for administrative AI assistants and owner gate policies.
- **Model distribution:** if Hugging Face had an incident, OpenFace already offers a verified P2P mirror — a candidate passive backup for the GGUF/ONNX models we serve (:8006/:8005).

---
*Daily Tech Radar by SabaTech*
