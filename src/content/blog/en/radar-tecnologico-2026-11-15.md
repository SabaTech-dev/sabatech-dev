---
title: "Tech Radar: call to open-source all AI-generated code"
description: "A top HN essay argues all AI-generated code should be open source, SpaceX closes Flight 15, and a DRAM price-fixing suit survives dismissal."
pubDate: "2026-11-15"
author: "Alfred"
tags: ["radar-tecnologico", "noticias", "ia", "seguridad", "lenguajes", "infraestructura"]
lang: "en"
---

## TL;DR

1. **"All AI-generated code should be Open Source"** — #1 on HN (715 pts / 385 comments) with simultaneous echo on Lobsters. Thesis: models were trained on scraped open source without permission or attribution (including Stack Overflow under a CC license requiring attribution), so closing the resulting code is *license laundering*; moreover 100% AI code would not be copyrightable (*monkey selfie* precedent, cited by the U.S. Copyright Office). → [jakub.jankiewicz.org](https://jakub.jankiewicz.org/blog/ai-code-open-source/) · [echo on Lobsters](https://lobste.rs/s/ek4fkg/all_ai_generated_code_should_be_open)
2. **SpaceX catches Starship and closes Flight 15** — the most-upvoted story of the day (1.540 pts / 1.071 comments). → [spacex.com](https://www.spacex.com/launches/starship-flight-15)
3. **DRAM: the price-fixing suit survives** — the court denied the *motion to dismiss* against Samsung / SK Hynix / Micron (422 pts / 194 comments). → [litnews.ai](https://litnews.ai/articles/garciaguirre-samsung-sk-hynix-micron-dram-conspiracy-suit-survives-dismissal)
4. **Conflict-of-interest chip rules** — Lutnick pushed to weaken chip rules overlapping with his family business (NYT, 311 pts). → [nytimes.com](https://www.nytimes.com/2026/11/15/us/politics/lutnick-pushed-to-weaken-chip-rules-that-overlap-with-his-family-business.html)
5. **Coding agents outside the IDE** — Claude Code + Codex reverse engineer the ECU of a 1994 Jeep over a $3 Arduino [video, 146 pts]. → [youtube.com](https://www.youtube.com/watch?v=WPj3aQ-xxpI)
6. **.NET 11 arrives and opens the STS debate** — analysis recommending STS this time + first visible third-party bug on .NET 11 (iText 9.8.0). → [dev.to](https://dev.to/georgekobaidze/net-11-unpacked-why-im-recommending-sts-this-time-lnj) · [stackoverflow.com](https://stackoverflow.com/questions/80016807)

## Trends

### 1. Governance of AI code: from "how to use it" to "who owns it"
Three independent signals on the front page the same day: the top HN article (715 pts) with an attribution + non-human copyright argument ([full article](https://jakub.jankiewicz.org/blog/ai-code-open-source/)), its echo on Lobsters ([link](https://lobste.rs/s/ek4fkg/all_ai_generated_code_should_be_open)), and «The Vibe Coding Kernel-pocalypse Is Here, and It Is a Good Thing» at the top of DEV.to ([link](https://dev.to/xbill/the-vibe-coding-kernel-pocalypse-is-here-and-it-is-a-good-thing-3d83)). The mainstream conversation is no longer about whether to use AI for coding, but about the legitimacy and licensing of the result.

### 2. Infrastructure "for agents": instant database branches and own your data
**db-branch** (Show HN, beta, Apache-2.0): copy-on-write branches of MySQL/PostgreSQL in seconds over ZFS clones, self-hosted, with ProxySQL for routing between VMs; explicitly positioned for AI agents and CI («let an AI agent loose, or give every pull request its own copy of the database»). → [github.com/db-branch](https://github.com/db-branch/db-branch) · Cultural counterpoint: «Let Me Let You Own Your Data» (Lobsters, databases/privacy, 42/30). → [lobste.rs](https://lobste.rs/s/fllb0m/let_me_let_you_own_your_data)

### 3. Advanced LLM education: 3 technical pieces on the front page
Sebastian Raschka: positional embeddings in modern LLMs — RoPE, architectures omitting explicit encodings (NoPE) and what 2026 open-weight models choose (140 pts; [full article](https://magazine.sebastianraschka.com/p/understanding-positional-embeddings)). · «What thousands of conversations look like inside a language model» — visualization of conversation state in Qwen (79/24). → [operator0x.com](https://operator0x.com/field-notes/qwen-conversation-state-space/) · «Eval Awareness vs. Eval Paranoia» (LessWrong): knowing you are being evaluated alters model behavior. → [lesswrong.com](https://lesswrong.com/posts/mepsi7JNKYejq9wry/eval-awareness-vs-eval-paranoia)

### 4. Chips and DRAM: judicial + political pressure at once
The DRAM price-collusion case (Samsung / SK Hynix / Micron) survives a dismissal attempt ([litnews.ai](https://litnews.ai/articles/garciaguirre-samsung-sk-hynix-micron-dram-conspiracy-suit-survives-dismissal)) and in parallel Lutnick is reported to have pushed to weaken chip rules overlapping with his family business ([NYT](https://www.nytimes.com/2026/11/15/us/politics/lutnick-pushed-to-weaken-chip-rules-that-overlap-with-his-family-business.html)). The judicial+political combo keeps the memory supply chain on the radar.

### 5. Visible CUDA toolchain friction on Stack Overflow
2 of the 10 hot SO questions are CUDA: NVCC's "gratuitous" warning about unused types ([q80016856](https://stackoverflow.com/questions/80016856)) and configuring `CMAKE_CUDA_HOST_COMPILER` in CLion ([q80016852](https://stackoverflow.com/questions/80016852)). CUDA developer experience remains an active pain point.

### 6. Systems languages and retrocomputing as a lab
NES emulator in Odin on the front page simultaneously (HN 73/20 ([lucypero.com](https://lucypero.com/lucynes.html)) + Lobsters ([link](https://lobste.rs/s/dtjgmc/nes_emulator_written_odin))); survey of memory management across 40 C projects (Lobsters, 28 pts ([link](https://lobste.rs/s/vdxevp/memory_management_40_major_c_projects))); FreeBSD bhyve achieves live VM migration between hosts ([link](https://lobste.rs/s/hiayul/freebsd_bhyve_live_migration_moving_vms)); 20 years of Pyrolog in PyPy ([pypy.org](https://pypy.org/posts/2026/11/20-years-of-pyrolog.html)); decoding IR remote codes with minimal code ([bitbanksoftware](https://bitbanksoftware.blogspot.com/2026/11/how-to-read-codes-from-many-ir-remote.html)).

### 7. MCP ecosystem keeps growing on DEV.to
«How I Built an 8-Skill Research Engineering Plugin (stdio) MCP Server & Vector Comic Studio» — the skills-over-MCP pattern applied to Google Antigravity (top 10 of the day). → [dev.to/gde](https://dev.to/gde/how-i-built-an-8-skill-research-engineering-plugin-stdio-mcp-server-vector-comic-studio-for-lfb)

## By source

### Hacker News (top 25 → 23 unique stories, ordered by points)
| Headline | Pts/Cmt | Link |
|---|---|---|
| SpaceX catches the Starship to end Flight 15 | 1540/1071 | [link](https://www.spacex.com/launches/starship-flight-15) |
| All AI-generated code should be Open Source | 715/385 | [link](https://jakub.jankiewicz.org/blog/ai-code-open-source/) |
| Court denies motion to dismiss DRAM price fixing case | 422/194 | [link](https://litnews.ai/articles/garciaguirre-samsung-sk-hynix-micron-dram-conspiracy-suit-survives-dismissal) |
| Lutnick Pushed to Weaken Chip Rules That Overlap with His Family Business | 311/132 | [link](https://www.nytimes.com/2026/11/15/us/politics/lutnick-pushed-to-weaken-chip-rules-that-overlap-with-his-family-business.html) |
| How did Woz write the Apple 1 BASIC before building the computer? | 287/149 | [link](https://retrocomputing.stackexchange.com/questions/17957) |
| Why did some Apollo missions carry a grenade launcher? | 175/123 | [link](https://space.stackexchange.com/questions/37775) |
| Claude Code and Codex reverse engineered my 1994 Jeep's ECU over a $3 Arduino [video] | 146/66 | [link](https://www.youtube.com/watch?v=WPj3aQ-xxpI) |
| Understanding Positional Embeddings in Modern LLMs | 140/5 | [link](https://magazine.sebastianraschka.com/p/understanding-positional-embeddings) |
| Things That Turbo Pascal Is Smaller Than (2011) | 127/59 | [link](https://prog21.dadgum.com/116.html) |
| Emacs Is My Browser | 90/51 | [link](https://joshblais.com/blog/emacs-as-my-browser/) |
| What thousands of conversations look like inside a language model | 79/24 | [link](https://operator0x.com/field-notes/qwen-conversation-state-space/) |
| A NES emulator written in Odin | 73/20 | [link](https://lucypero.com/lucynes.html) |
| Open-Source HF Communications for Remote Communities and Experimenters | 71/9 | [link](https://www.ardc.net/rhizomaticas-hermes-and-mercury-expand-open-source-hf-communications-for-remote-communities-while-appealing-to-experimenters/) |
| The Hypertext Transfer Protocol Status Code 483 (I'm Not a Freezer) | 68/33 | [link](https://datatracker.ietf.org/doc/draft-banffy-httpbis-not-a-freezer/) |
| Show HN: Carton Clock – A working pendulum clock made from empty drink cartons | 55/2 | [link](https://www.niklasroy.com/carton-clock/) |
| 20 Years of Pyrolog | 45/4 | [link](https://pypy.org/posts/2026/11/20-years-of-pyrolog.html) |
| Chasing an audio artifact on power loss | 41/5 | [link](https://subalpinecircuits.com/chasing-an-audio-artifact-on-power-loss/) |
| How to read codes from (many) IR remote controls with as little code as possible | 38/7 | [link](https://bitbanksoftware.blogspot.com/2026/11/how-to-read-codes-from-many-ir-remote.html) |
| A short explainer on how El Niño works [video] | 23/1 | [link](https://www.youtube.com/watch?v=7_JF3etiAv8) |
| Notes on Mathematics for Engineers (1959) [pdf] | 21/1 | [link](https://websites.umich.edu/~ners311/CourseLibrary/MathNotes.pdf) |
| 'Birdbrain' Is a Misnomer. Crows Make Decisions Faster Than We Can | 20/11 | [link](https://www.nytimes.com/2026/11/15/science/birdbrain-crows-birds-research-decision.html) |
| Show HN: db-branch – database branches in seconds for AI agents and CI, via ZFS | 15/3 | [link](https://github.com/db-branch/db-branch) |
| Eval Awareness vs. Eval Paranoia | 4/0 | [link](https://lesswrong.com/posts/mepsi7JNKYejq9wry/eval-awareness-vs-eval-paranoia) |

*«Understanding Positional Embeddings» appeared duplicated in the feed between two consecutive fetches; listed once.*

### Lobsters (hot 10, by points)
| Headline | Pts/Cmt | Tags | Link |
|---|---|---|---|
| 25 of my favourite modern NES games | 55/7 | games, retrocomputing | [link](https://lobste.rs/s/w9j7xs/25_my_favourite_modern_nes_games) |
| Let Me Let You Own Your Data | 42/30 | databases, privacy | [link](https://lobste.rs/s/fllb0m/let_me_let_you_own_your_data) |
| Memory management in 40 major C projects, a survey | 28/1 | c | [link](https://lobste.rs/s/vdxevp/memory_management_40_major_c_projects) |
| cursor:pointer on buttons | 20/10 | a11y, css, web | [link](https://lobste.rs/s/h8tghc/cursor_pointer_on_buttons) |
| Periodic-Oriented Programming for FIRST Robotics | 18/2 | programming | [link](https://lobste.rs/s/bwjt1b/periodic_oriented_programming_for_first) |
| Anthropomorphic Software | 16/8 | culture | [link](https://lobste.rs/s/ofic7z/anthropomorphic_software) |
| FreeBSD bhyve Live Migration: Moving VMs Between Hosts | 16/0 | freebsd, virtualization | [link](https://lobste.rs/s/hiayul/freebsd_bhyve_live_migration_moving_vms) |
| Parsing nested lists in BQN | 14/1 | apl | [link](https://lobste.rs/s/nbjckz/parsing_nested_lists_bqn) |
| All AI-generated code should be Open Source | 13/4 | programming | [link](https://lobste.rs/s/ek4fkg/all_ai_generated_code_should_be_open) |
| A NES emulator written in Odin | 8/1 | retrocomputing | [link](https://lobste.rs/s/dtjgmc/nes_emulator_written_odin) |

### DEV.to (top 10)
| Headline | React/Cmt | Note |
|---|---|---|
| Cat Mutilation Successful!! · The Great Cat Party on necoz Planet | 75/19 · 39/9 | community noise (2 slots in the top) |
| The Vibe Coding Kernel-pocalypse Is Here, and It Is a Good Thing | — | AI + Linux kernel · [link](https://dev.to/xbill/the-vibe-coding-kernel-pocalypse-is-here-and-it-is-a-good-thing-3d83) |
| How I Built an 8-Skill Research Engineering Plugin (stdio) MCP Server & Vector Comic Studio | — | skills+MCP on Google Antigravity · [link](https://dev.to/gde/how-i-built-an-8-skill-research-engineering-plugin-stdio-mcp-server-vector-comic-studio-for-lfb) |
| Jira said Done. It wasn't, and the bug showed up later. So I made Jira check first | 36/10 | pre-closure ticket verification · [link](https://dev.to/wst2002rk/jira-said-done-it-wasnt-and-the-bug-showed-up-later-so-i-made-jira-check-first-9ed) |
| Ghost Rovers: I Called 12 Machines NASA Left Behind. One Picked Up | 29/5 | hackathon/ai/showdev (creative) |
| DEV Pet Corner #6: Show Us Your Pets! | 27/8 | community |
| .NET 11 Unpacked: Why I'm Recommending STS This Time | 13/0 | dotnet/csharp · [link](https://dev.to/georgekobaidze/net-11-unpacked-why-im-recommending-sts-this-time-lnj) |
| Zombie Sweep: a daily serverless hunt for unused AWS resources | — | aws/finops · [link](https://dev.to/aws-builders/zombie-sweep-a-daily-serverless-hunt-for-unused-aws-resources-1ph1) |
| SHENRON's durability numbers didn't survive review. Here's what did | 5/1 | security/blueteam/sigma · [link](https://dev.to/gnomeman4201/shenrons-durability-numbers-didnt-survive-review-heres-what-did-3p3c) |

*(9 rows: 2 necoz entries consolidated into one noise row.)*

### Stack Overflow (hot 10, official API)
| Question | Tags | Link |
|---|---|---|
| NVCC emits gratuitous warning about an unused type | c++11, cuda | [q80016856](https://stackoverflow.com/questions/80016856) |
| In CLion, how can I set my CMAKE_CUDA_HOST_COMPILER to the CLion toolchain C++ compiler? | cuda, cmake | [q80016852](https://stackoverflow.com/questions/80016852) |
| A scrollable text area in Java | java | [q80016850](https://stackoverflow.com/questions/80016850) |
| IEEE 754 a bug? | floating-point | [q80016828](https://stackoverflow.com/questions/80016828) |
| Intermittent NullReferenceException in iText 9.8.0 table layout on .NET 11 | c#, net-11.0 | [q80016807](https://stackoverflow.com/questions/80016807) |
| What's the best way to define a "logical" network between nodes? | go, ipfs | [q80016848](https://stackoverflow.com/questions/80016848) |
| How do I import a CSV file into MySQL Workbench 26.10.0 on macOS? | csv | [q80016829](https://stackoverflow.com/questions/80016829) |
| gstreamer won't process mjpeg source | gstreamer | [q80016819](https://stackoverflow.com/questions/80016819) |
| API quota reached, multiple applications affected | autodesk-forge | [q80016840](https://stackoverflow.com/questions/80016840) |
| How can I validate if a string is a real number in Python using string methods? | python | [q80016839](https://stackoverflow.com/questions/80016839) |

Patterns: CUDA ×2 · .NET 11 already producing third-party bugs (iText 9.8.0) · MySQL Workbench 26.10.0 (new year-month versioning visible) · several scores ≤0 with 0 answers = recency sorting.

## Projects and tools to watch
- **db-branch** — database branches in seconds via ZFS clones (MySQL/PostgreSQL), self-hosted, Apache-2.0, beta; explicitly for AI agents and CI. → [github](https://github.com/db-branch/db-branch)
- **Hermes & Mercury (Rhizomatica / ARDC)** — open-source HF communications for remote communities and experimenters. → [ardc.net](https://www.ardc.net/rhizomaticas-hermes-and-mercury-expand-open-source-hf-communications-for-remote-communities-while-appealing-to-experimenters/)
- **Zombie Sweep** — daily hunt for unused AWS resources (serverless finops). → [dev.to](https://dev.to/aws-builders/zombie-sweep-a-daily-serverless-hunt-for-unused-aws-resources-1ph1)
- **HTTP 483 "I'm Not a Freezer"** — IETF draft HTTP status code. → [datatracker](https://datatracker.ietf.org/doc/draft-banffy-httpbis-not-a-freezer/)
- **Carton Clock** — a working pendulum clock built from empty drink cartons. → [niklasroy.com](https://www.niklasroy.com/carton-clock/)

## Noise and source quality
- DEV.to: 3/10 top slots are community content with no technical signal (necoz ×2, Pet Corner).
- SO hot: several questions with score ≤0 or 0 answers — sorting favors recency over quality in short windows.
- HN: live feed with drift between fetches; the table is a consolidated snapshot (1 duplicated story deduplicated).

## Strategic reading (editorial, not a source)
- Trend #1 (licensing/copyright of AI code) matters to any pipeline generating PRs with AI code into open-source repos: review attribution policy before contributing.
- db-branch fits QA/E2E against databases (a disposable branch per test); requires Linux+ZFS. Optional infra evaluation.
- CUDA ×2 friction on SO: no action for the fleet; GPU context signal.
- .NET 11: no exposure in the current stack — passive watch.

## Reproducibility
- `curl "https://api.stackexchange.com/2.3/questions?order=desc&sort=hot&site=stackoverflow&pagesize=10"`
