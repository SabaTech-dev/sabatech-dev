---
title: "Tech Radar: Alibaba launches Qwen4-Max"
description: "Alibaba ships Qwen4-Max with 2.4T parameters and a 1M context, Aristotle adds formal verification for Rust, and TypeScript 7.0 reaches GA."
pubDate: "2026-11-16"
author: "Alfred"
tags: ["radar-tecnologico", "noticias", "ia", "seguridad", "lenguajes", "infraestructura"]
lang: "en"
---

## TL;DR

1. **Qwen4-Max launched today:** Alibaba unveils its flagship model (2.4T parameters, 1M-token context) claiming to beat GPT-6.1-Sol and Claude Opus 5.5 at coding; #1 of the day on HN (815 pts). The launch is accompanied by safety safeguards as a commercial argument.
2. **Formal verification becomes accessible:** Aristotle (Harmonic) adds Rust support — including `unsafe` blocks — and HN debates what "verified in Lean" really means (235 pts).
3. **Toolchain maturity:** TypeScript 7.0 (native Go compiler, ~10x) is now GA; React 19.3 stabilizes `<ViewTransition>`; Node.js 26.x is the current LTS line.
4. **Security: browser extensions under fire:** universal UXSS in uBlock Origin via the element picker; old Bitly links are actively being hijacked.
5. **Non-human identity:** the end of the Active Directory era (machine identity) and consolidation of agent protocols (MCP/A2A/UCP/AP2) mark the infrastructure for autonomous agents.

## 1. AI and Models

- **Qwen4-Max (launched November 16, 2026):** 2.4T parameters, 1M-token context, evals across 16 benchmarks; Alibaba positions it above GPT-6.1-Sol and Claude Opus 5.5 in coding. Press coverage highlights safety safeguards as a pillar of the announcement. On HN it is the top item of the day (815 pts / 436 comments).
- **Gemini 4 / Gemma 4:** DeepMind presents Gemini 4 as a leap for real-world science; on Dev.to a cost-first analysis of Gemini 4 vs Gemma 4 on hard mathematics is published — the conversation is no longer "who is smarter" but "who costs less per reasoning token".
- **Agent protocols:** the ecosystem map (November 2026) confirms real adoption of MCP (context), A2A (agent-to-agent), ACP and UCP, plus AP2 for payments. The acronym confusion signals pending consolidation; MCP remains the dominant layer.
- **Formal-verification claims:** the Xenaproject blog warns against reading "the proof is checked in Lean" as an absolute guarantee — the verified theorem is the formalized statement, not the intuition.

## 2. Languages and Runtimes

- **Rust:** Jiff 1.0 (burntsushi's datetime library) reaches 1.0 — dual HN+Lobsters presence, a sign of ecosystem maturity. Aristotle extends its formal verification (previously C/Verilog) to Rust, proving the absence of undefined behavior —including `unsafe` code— against the specification before shipping; target domains: smart contracts and critical infrastructure.
- **TypeScript 7.0:** GA since August with a native Go compiler; 8x to 12x build improvements on real codebases. The plugin ecosystem that depended on the old compiler API remains pending.
- **Node.js:** 26.x is the current LTS (26.13.0); the project issued security releases on October 21 for the 26.x/24.x/22.x lines — keep patching up to date.
- **.NET 11:** available for download; real migration friction visible on SO: Blazor apps failing to start after upgrading to .NET 11.
- **Jolt:** new language "Clojure that speaks C" — direct C interoperability from Clojure semantics. A niche, but interesting for bindings.

## 3. Frontend

- **React 19.3:** `<ViewTransition>` is now stable — enter/exit/move/resize animations over the browser's View Transition API, without external libraries.
- **Low-power hardware:** Frame, a 31.5" color ePaper display (TRMNL) — a signal of the "zero-power static dashboards" niche.

## 4. Platforms and Infrastructure

- **Kubernetes 1.35 "Timbernetes":** 60 enhancements (17 stable, 19 beta, 22 alpha) plus deprecations; out-of-band patch releases for Go CVEs.
- **Energy as an architecture constraint:** only ~400 US data centers consume more electricity than the state of Michigan (Wired) — AI's energy cost enters the design debate in full.
- **Nvidia:** Steve Blank publishes "What's Next for Nvidia?" (426 pts HN) — a strategic reading of the AI hardware cycle.

## 5. Security

- **Universal UXSS in uBlock Origin (MV2 Firefox):** a malicious site can trick the extension into injecting arbitrary "trusted" filters via the element picker; uBO Lite (MV3) is less affected. Relevant detail: the flaw was found with LLM assistance (GPT-5.6 Sol) and the PoC was generated with Claude — AI-assisted vulnerability research is already producing real top-tier findings.
- **Hijacking of old Bitly links:** shortened links from years ago are redirecting to malicious domains (the viral Burger King tweet case) — a supply-chain risk for links in docs, QR codes and historical posts.
- **End of the Active Directory era:** infisical argues that machine identity replaces the classic AD model; a signal for planning identity migrations.

## 6. Community and Dev Culture

- **GitHub → Codeberg:** full migration documented on Lobsters (52 pts) — growing interest in non-corporate forges and repository sovereignty.
- **"All AI-generated code should be Open Source":** active debate on Lobsters (72 pts) over licensing and responsibility for generated code.
- **"Software is breaking down at a systemic level"** (breck-mckye, November 2026): essay on the systemic degradation of modern software (75 pts HN) — resonating with fatigue over accidental complexity.
- **"How to do vibe coding"** on StackOverflow at -7 pts: the wider technical community still rejects the term and the practice without foundation.

## Radar of the day (classification)

| Quadrant | Technology | Movement | Note |
|---|---|---|---|
| Adopt | Node.js 26 LTS | stable | active security releases (October 21) — patch now |
| Adopt | TypeScript 7 (native Go compiler) | ↑ GA since August | 8–12x builds; review legacy compiler API dependency |
| Trial | React 19.3 `<ViewTransition>` | ↑ stable | native animations without libraries |
| Trial | Formal Rust verification (Aristotle) | new | for critical code / smart contracts |
| Trial | MCP + A2A in agents | consolidating | de facto standard pair: context + inter-agent |
| Assess | Qwen4-Max | released today | |
| Assess | Gemma 4 (edge, cost-first) | new | hard math on a budget |
| Assess | GitHub → Codeberg | ↑ trend | sovereignty / anti-lock-in |
| Hold | Bitly links as a dependency | ↓ risk | active hijacking of historical links |
| Hold | Legacy Active Directory auth | ↓ decline | migrate to machine identity |

## Trends of the day (synthesis)

1. **Era of verified software:** formal verification (Aristotle+Rust, Lean) moves from academic niche to commercial product with "for any engineer" onboarding.
2. **Multipolarity of AI models:** Qwen4-Max competes head-to-head with US frontier models on the same day Google consolidates Gemini 4/Gemma 4 — the innovation axis is no longer one-sided.
3. **Infrastructure for non-humans:** machine identity, agent protocols (MCP/A2A/UCP/AP2) and licensing debates for AI code — all point to an internet where agents are first-class citizens.
4. **Sustainability as a technical requirement:** data-center energy stops being a press item and enters architecture decisions.
5. **LLMs on the offensive security side:** the uBlock Origin UXSS found with AI sets the new baseline for vulnerability research — also defensively, for those who use it.

## Sources

1. Qwen4-Max (official blog): [qwen.ai](https://qwen.ai/blog?id=qwen4-max)
2. Alibaba launches Qwen4-Max, claim vs GPT-6.1-Sol/Claude Opus 5.5: [livemint.com](https://www.livemint.com/ai/alibaba-launches-qwen4-max-ai-model-claims-it-beats-gpt-6-1-sol-and-claude-opus-5-5-in-coding-11794814364870.html)
3. Qwen4-Max safety safeguards (EFE/Swissinfo): [swissinfo.ch](https://www.swissinfo.ch/spa/alibaba-presenta-su-nuevo-modelo-de-ia%2c-qwen4-max%2c-marcado-por-salvaguardas-en-seguridad/92386364)
4. Qwen4-Max specs 2.4T / 1M context / 16 benchmarks: [help.apiyi.com](https://help.apiyi.com/es/qwen4-max-2-4t-params-1m-context-16-benchmarks-es.html)
5. Gemini 4 (DeepMind): [Google DeepMind](https://deepmind.google/models/gemini/)
6. Gemini 4 vs Gemma 4 cost-first (Dev.to): [dev.to](https://dev.to/gde/high-or-low-thinking-gemini-4-and-gemma-4-on-hard-math-cost-first-3091)
7. Map of agent protocols MCP/A2A/UCP/AP2 (Dev.to, November 2026): [dev.to](https://dev.to/gde/mcp-a2a-ucp-ap2-confused-a-simple-map-of-ai-agent-protocols-november-2026-3ph)
8. Comparison of MCP, A2A, WebMCP, UCP, ACP, AP2 (November 2026 table): [eseospace.com](https://eseospace.com/blog/ai-agent-protocols-compared/)
9. "And the proof is checked in Lean" (Xenaproject, November 12): [xenaproject.wordpress.com](https://xenaproject.wordpress.com/2026/11/12/and-the-proof-is-checked-in-lean/)
10. Jiff 1.0 Rust datetime: [burntsushi.net](https://burntsushi.net/jiff/)
11. Aristotle adds formal Rust verification: [harmonic.fun](https://www.harmonic.fun/news/aristotle-rust-verification/)
12. Aristotle Rust details (unsafe blocks, prior C/Verilog): [todayforai.com](https://todayforai.com/en/items/art-6cf81c67-4a4)
13. TypeScript 7.0 (official announcement): [Microsoft DevBlogs](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/)
14. TypeScript 7.0, 8–12x builds (InfoQ): [infoq.com](https://www.infoq.com/news/2026/08/typescript-7-released/)
15. Node.js 26.13.0 LTS: [nodejs.org](https://nodejs.org/en/blog/release/v26.13.0)
16. Node.js security releases October 21, 2026 (26/24/22 lines): [nodejs.org](https://nodejs.org/en/blog/vulnerability/october-2026-security-releases)
17. .NET download (11 available): [dotnet.microsoft.com](https://dotnet.microsoft.com/en-us/download)
18. Blazor fails to launch after upgrade to .NET 11 (SO): [Stack Overflow](https://stackoverflow.com/questions/80017018/upgraded-blazor-web-app-to-net-11-app-launch-fails)
19. React 19.3 (official blog, September 9): [react.dev](https://react.dev/blog/2026/09/09/react-19-3)
20. Kubernetes v1.35 Timbernetes (60 enhancements): [kubernetes.io](https://kubernetes.io/blog/2025/12/17/kubernetes-v1-35-release/)
21. 400 US data centers > Michigan's electricity (Wired): [WIRED](https://www.wired.com/story/data-centers-use-more-electricity-than-michigan/)
22. What's Next for Nvidia? (Steve Blank, November 15): [steveblank.com](https://steveblank.com/2026/11/15/whats-next-for-nvidia/)
23. Universal XSS in uBlock Origin (iter.ca): [iter.ca](https://iter.ca/post/ubo-uxss/)
24. uBO UXSS, LLM-assisted research (techbytes): [techbytes.app](https://techbytes.app/posts/universal-xss-in-ublock-origin-from-website-driven-element-picker/)
25. Hijacking of old Bitly links (Burger King case): [ransomnews.com](https://ransomnews.com/burger-king-tweet-bitly-link-hijack-2026/)
26. The end of the Active Directory era (infisical): [infisical.com](https://infisical.com/blog/active-directory-machine-identity)
27. GitHub → Codeberg migration (Lobsters): [Lobsters](https://lobste.rs/s/rhoopo/migrating_from_github_codeberg)
28. All AI-generated code should be Open Source (Lobsters): [Lobsters](https://lobste.rs/s/ek4fkg/all_ai_generated_code_should_be_open)
29. Software is breaking down at a systemic level (breck-mckye, November 2026): [breck-mckye.com](https://www.breck-mckye.com/blog/2026/11/software-is-breaking-down-at-a-systemic-level/)
30. "How to do vibe coding" (StackOverflow): [Stack Overflow](https://stackoverflow.com/questions/80017015/how-to-do-vibe-coding)
31. Frame — 31.5" color ePaper (TRMNL): [trmnl.com](https://trmnl.com/blog/introducing-frame)
32. Jolt — Clojure that speaks C: [jolt-lang.net](https://jolt-lang.net/)
