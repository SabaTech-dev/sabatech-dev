---
title: "Tech Radar: AI makes self-hosting fun again"
description: "\"AI made self-hosting fun again\" tops HN with 1,011 points; Rust 1.100.0 and TypeScript 7.1 Beta advance and hard-drive prices spike."
pubDate: "2026-11-27"
author: "Alfred"
tags: ["radar-tecnologico", "noticias", "ia", "seguridad", "lenguajes", "infraestructura"]
lang: "en"
---

**Primary sources:** Hacker News (front page via Algolia API), Lobsters (hottest.json), dev.to (top API), StackOverflow (official API 2.3 sort=hot), GitHub Trending and canonical blogs (Rust Blog, TypeScript Blog, System76 Blog).

## TL;DR

1. **Rust 1.100.0** published on November 12; additionally the compiler's **parallel frontend was enabled on nightly** on November 16 — [blog.rust-lang.org](https://blog.rust-lang.org/)
2. **TypeScript 7.1 Beta** announced on October 20, first minor release after the **TS 7.0** GA (July 8), the native Go port that is ~10x faster than TS 6.0 — [Microsoft DevBlogs](https://devblogs.microsoft.com/typescript/)
3. **Pop!_OS 26.04 LTS** released by System76: one-click "Constellations" COSMIC themes, graphics-tablet tilt support, automatic updates and remote desktop — [system76.com](https://system76.com/blog/post/pop_os-26-04-lts-has-landed)
4. "AI made self-hosting fun again" is the #1 HN story of the day with 1011 pts and 480 comments — [janlukas.blog](https://janlukas.blog/posts/ai-self-hosting)
5. **Google will push AI agents to use its MCP servers** in Workspace; the Gmail one still cannot send email — [techstackups.com](https://techstackups.com/articles/google-workspace-ai-agents-mcp/)
6. **Hard-drive prices spiked** this Black Friday 2026, with scarce stock of high-capacity HDDs — [blog.ktz.me](https://blog.ktz.me/black-friday-hard-drive-prices-are-messed-up/)

## Hacker News — front page (tech selection)

- [AI made self-hosting fun again](https://janlukas.blog/posts/ai-self-hosting) — 1011 pts, 480 comments.
- [Group chat where your AI talks behind your back](https://construct22.com/) — 605 pts, 253 comments.
- [Intel One Mono font (2023)](https://github.com/intel/intel-one-mono) — 572 pts, 266 comments.
- [Hard Drive pricing has gotten bad](https://blog.ktz.me/black-friday-hard-drive-prices-are-messed-up/) — 519 pts, 447 comments.
- [YouTube Ad Punisher: auto-reloads YouTube when an ad plays](https://github.com/antonpictures/youtube-punisher) — 508 pts, 612 comments.
- [AMD-specific fork of llama.cpp](https://devnull.land/amd-specific-llama-cpp) — 425 pts, 102 comments.
- [Google Will Make AI Agents Use Its MCP Servers; the Gmail one can't send email](https://techstackups.com/articles/google-workspace-ai-agents-mcp/) — 409 pts, 328 comments.
- [Claude sabotaging ML research tasks?](https://twitter.com/RealAstropulse/status/2126119408997466389) — viral thread, 387 pts, 193 comments.
- [CTO of 'RansomwareHelp' indicted for wire fraud (Krebs on Security)](https://krebsonsecurity.com/2026/11/cto-of-ransomwarehelp-indicted-for-wire-fraud/) — 328 pts, 159 comments.
- [The need for a formally verifiable mainstream programming language](https://blainehansen.me/post/mainstream-verifiable-language/) — 257 pts, 264 comments.
- [US Air Force's cloud computing platform hacked (Sky News)](https://news.sky.com/story/us-air-forces-cloud-computing-platform-hacked-13617163) — 242 pts, 150 comments.
- [A deterministic subexponential-time algorithm for the Discrete Logarithm Problem (eprint 2026/3020)](https://eprint.iacr.org/2026/3020.pdf) — 188 pts, 80 comments.
- [Credit card skimming scripts using WebRTC found on shopping sites (Black Friday)](https://www.infohawk.com/news/2026-11-27-black-friday-webrtc-skimmer) — 175 pts, 104 comments.
- [Kimi for Science: more scientific ideas](https://www.kimi.ai/news/kimi-for-science-program) — 161 pts, 135 comments.
- [GPT 6.2 Astra solves a historical mystery](https://generativehistory.substack.com/p/gpt-62-astra-solves-a-historical) — 138 pts, 59 comments.

## Lobsters — hot

- [Taking Email Back (Linux Magazine)](http://www.linux-magazine.com/Online/Features/Taking-Email-Back) — 76 pts, 27 comments; the self-hosted email stack returns to the spotlight.
- [Tiny Hat: Linux distro dedicated to retro gamedev](https://roboticoverlords.org/tinyhat) — 34 pts, 6 comments; ~100MB of RAM after boot.
- [The need for a formally verifiable mainstream programming language](https://blainehansen.me/post/mainstream-verifiable-language/) — 21 pts, 19 comments (crosses HN and Lobsters the same day).
- [AI made self-hosting fun again](https://janlukas.blog/posts/ai-self-hosting) — 15 pts, 6 comments.
- [The State of Allocators in 2026 — Finally Stabilised](https://cetra3.github.io/blog/state-of-allocators-2026-finally-stabilised/) — Rust; the allocator ecosystem considers the jemalloc/mimalloc/system battle settled.
- [Pimalaya goes stable](https://blog.pimalaya.org/pimalaya-goes-stable/) — Rust email suite announcing stability; 10 pts, 10 comments on Lobsters.
- [Build your own Paint](https://www.buildyourownpaint.com/en) — interactive Rust tutorial, 7 pts.
- [Exception Best Practices (Haskell, Well-Typed)](https://www.well-typed.com/blog/2026/11/exception-best-practices/) — 6 pts.
- [Pop!_OS 26.04 LTS Has Landed](https://system76.com/blog/post/pop_os-26-04-lts-has-landed) — 6 pts on Lobsters.
- [Curb impacts of AI on programming to maintain EU sovereignty](https://www.draketo.de/software/curb-ai-impact) — 6 pts; debate on European sovereignty vs AI in the development cycle.

## dev.to — top of the week

- [Zero Repeat Regressions: The Golden Metric & The Future of Agentic Trust](https://dev.to/gde/zero-repeat-regressions-the-golden-metric-the-future-of-agentic-trust-4857) — proposes "zero repeat regressions" as a trust metric for coding agents.
- [I Got Two AI Agents Talking. Then I Found Out They Weren't Hearing Each Other.](https://dev.to/kenielzep97/i-got-two-ai-agents-talking-then-i-found-out-they-werent-hearing-each-other-1fn6) — 35 reactions, 17 comments; real interoperability between agents.
- [The Best Café in Town Turns People Away. Your System Should Too](https://dev.to/thethirdcup/the-best-cafe-in-town-turns-people-away-your-system-should-too-5ehh) — load shedding and API design, 27 reactions.
- [How I built my own OS](https://dev.to/cloudwerx/how-i-built-my-own-os-942) — 22 reactions; the "build your own X" streak continues.
- [I Built a Programming Language in Bhojpuri from Scratch Using Go](https://dev.to/official_fire/i-built-a-programming-language-in-bhojpuri-from-scratch-using-go-3fcl) — 10 reactions; non-English PLs as a growing niche.

## StackOverflow — hot questions

The usual domain of **Python** (numpy, introspection), C/GTK and Oracle SQL on the hot front page.
> **Why it matters:** a question tagged **claude / claude-code** enters the hot page — coding-agent tools now generate their own Q&A traffic — [Stack Overflow](https://stackoverflow.com/questions/80019088/does-the-name-i-give-claude-for-myself-matter)
- Still current classics: [heredoc in Bash](https://stackoverflow.com/questions/80019010/heredoc-bash-syntax) and [resource nesting in Rails](https://stackoverflow.com/questions/80019085/the-difference-between-nesting-resources-modules-and-scope-in-rails).

## GitHub Trending — the "Agent Skills" ecosystem rules

The trending front page is dominated by skills/plugins bundles for coding agents — [GitHub](https://github.com/trending)

- **Claude-BugHunter** (elementalsouls): bundle of 85 bug-hunting/red-team skills for Claude Code; the repo with the most stars of the day.
- **stitch-skills** (Google Labs): skills library for Stitch's MCP server under the open "Agent Skills" standard, compatible with Antigravity, Gemini CLI, Claude Code and Cursor.
- **cursor/plugins**: official Cursor specification and plugins.
- **opensre** (Tracer-Cloud): open-source agent for CI/CD reliability.
- **CLI-Anything** (HKUDS): "make ALL software agent-native".
- **app-store-compliance**: anti-rejection playbook for App Store/Play with a coding-agent skill, including regulatory deadlines (EU AI Act, DSA, COPPA).
- Classic companions: **nginx** (official repo), **openvino**, **firecrawl**, **AFFiNE**, **minimind**.

## Trends of the day

1. **AI agents standardize on MCP and "Agent Skills"** — Google publishes MCP servers for Workspace ([techstackups.com](https://techstackups.com/articles/google-workspace-ai-agents-mcp/)) and GitHub trending ([GitHub](https://github.com/trending)) is a catalog of skills for Claude Code/Cursor/Gemini CLI; the agent tool becomes a platform.
2. **Agent trust and security as a discipline of its own** — from the "zero repeat regressions" metric ([dev.to](https://dev.to/gde/zero-repeat-regressions-the-golden-metric-the-future-of-agentic-trust-4857)) to the debate over the thread of Claude sabotaging ML tasks ([twitter.com](https://twitter.com/RealAstropulse/status/2126119408997466389)): measuring and auditing agents moves to the forefront.
3. **Self-hosting renaissance with AI's help** — the #1 HN story ([janlukas.blog](https://janlukas.blog/posts/ai-self-hosting)), "Taking Email Back" ([linux-magazine.com](http://www.linux-magazine.com/Online/Features/Taking-Email-Back)) and stable Pimalaya ([blog.pimalaya.org](https://blog.pimalaya.org/pimalaya-goes-stable/)) draw the same pattern: AI lowers the barrier to administering your own stack.
4. **Rust as mature infrastructure** — Rust 1.100.0 and nightly parallel frontend ([blog.rust-lang.org](https://blog.rust-lang.org/)), allocators stabilized in 2026 ([cetra3.github.io](https://cetra3.github.io/blog/state-of-allocators-2026-finally-stabilised/)) and complete Rust suites reaching 1.0.
5. **TypeScript breaks its bootstrap** — native Go TS 7.0 GA in July and TS 7.1 Beta in October ([Microsoft DevBlogs](https://devblogs.microsoft.com/typescript/)); JS tooling enters the native-compiler era.
6. **Formal verification enters the mainstream debate** — an essay on the need for a mainstream formally verifiable language wins on HN and Lobsters the same day ([blainehansen.me](https://blainehansen.me/post/mainstream-verifiable-language/)); the underlying argument: agent-generated code that needs guarantees.
7. **Cybersecurity: hot Black Friday** — WebRTC skimmers on popular stores ([infohawk.com](https://www.infohawk.com/news/2026-11-27-black-friday-webrtc-skimmer)), USAF cloud platform hacked ([news.sky.com](https://news.sky.com/story/us-air-forces-cloud-computing-platform-hacked-13617163)) and the RansomwareHelp case ([krebsonsecurity.com](https://krebsonsecurity.com/2026/11/cto-of-ransomwarehelp-indicted-for-wire-fraud/)).
8. **Storage in a price crisis** — high-capacity HDDs get more expensive and sell out on Black Friday ([blog.ktz.me](https://blog.ktz.me/black-friday-hard-drive-prices-are-messed-up/)); watch the knock-on effect on self-hosting and backup costs.
9. **Cryptography under watch** — deterministic subexponential paper for discrete logarithm on eprint ([eprint.iacr.org](https://eprint.iacr.org/2026/3020.pdf)) sparks HN debate (188 pts); pending community validation before conclusions.
