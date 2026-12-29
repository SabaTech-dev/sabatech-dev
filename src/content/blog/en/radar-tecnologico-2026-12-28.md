---
title: "Tech Radar: Ansible Galaxy compromised through a zero-day"
description: "A zero-day keeps Ansible Galaxy offline since December 26, OpenSSH 10.7 ships AI-found fixes, and FastAPI adds native MCP via app.mcp()."
pubDate: "2026-12-28"
author: "Alfred"
tags: ["radar-tecnologico", "noticias", "ia", "seguridad", "lenguajes", "infraestructura"]
lang: "en"
---

Sunday, December 28: with 40C3 in Hamburg in full swing, the radar wakes up to a real attack on Ansible's supply chain and an OpenSSH 10.7 that admits in bold type that AI finds its bugs before adversaries do. Five minutes of reading, six stories that will shape your January.

## TL;DR

- **Ansible Galaxy compromised through a zero-day** — the official registry has been offline since December 26 after an attack begun on December 7 ([Lava analysis](https://lava.security/blog/ansible-galaxy-compromise)).
- **OpenSSH 10.7**, its densest release in years: AI-found fixes, new default key moves to P-384 and a post-quantum roadmap ([release notes](https://www.openssh.org/releasenotes.html)).
- **FastAPI adopts native MCP**: `app.mcp()` turns your endpoints into tools for agents ([official tutorial](https://fastapi.tiangolo.com/tutorial/mcp/)).
- **Hinton calls for a ban on open weights** and foresees the "AI Chernobyl" in 2027; AWS pushes back ([TNW report](https://thenextweb.com/news/geoffrey-hinton-ai-chernobyl-2027-open-weights-ban)).
- **Parsing JSON on the GPU** becomes a serious topic: the "JSON Huang" algorithm climbs to 645 points on HN ([original article](http://chunkofcoal.com/posts/gpu-json/)).
- **Anthropic, double front-page day**: a viral claim of a "trojan in Claude Desktop" and an alleged purge of researchers ([main HN thread](https://twitter.com/addyosmani/status/2137276318526148657)).

## The supply chain is back in the dock — Ansible Galaxy down after a registry zero-day

Lava Research revealed on December 26 that an attacker had exploited a critical zero-day in Ansible Galaxy's production infrastructure, the public registry where Ansible collections and roles are shared. The attack dates back to **December 7**; Red Hat publicly confirmed the incident on December 28 and the site remains offline while it investigates. Its guidance: verify the SHA-256 of every collection downloaded since that date —including those fetched by CI/CD, mirrors and caches— and rotate credentials if there are unexplained discrepancies.

> **Why it matters:** infrastructure automation operates with an organization's highest privileges; if the registry served tampered collections, not even version pinning saves you. This is the xz moment of this cycle, with playbooks in the middle.

- Timeline: attack on **December 7**, discovery on **December 26**, public confirmation by Red Hat on **December 28**; Galaxy remains down ([status](https://status.ansible.community)).
- Lava warns that the attacker's speed suggests they **may have used AI tools**; technical details of the zero-day remain under coordinated disclosure.
- Collateral of the day: Cacti patches a **CVSS 9.8** flaw allowing creation of an admin account without authentication ([GHSA-qpc4-4j9q-wc9g](https://github.com/Cacti/cacti/security/advisories/GHSA-qpc4-4j9q-wc9g)).
- Also in the last 24 hours: [Mistral AI](https://www.bleepingcomputer.com/news/security/mistral-ai-urges-vibe-sandbox-users-to-rotate-creds-after-breach/) asks users to rotate credentials after a breach of its "vibe sandbox".
- And also: systems at the [University of Arizona](https://it.arizona.edu/incident) fall victim to a cybersecurity incident.

**Source:** [Lava Research](https://lava.security/blog/ansible-galaxy-compromise)

## OpenSSH 10.7 accelerates the calendar — AI finds the bugs and classic crypto retires

Published on December 28: in the 2,5 months since 10.6, more changes landed than in all of 2025, driven by the community and by Anthropic's OSS scanner. The team also announces more frequent releases: if AI finds a bug, adversaries will be able to as well. The post-quantum tour advances —the new default key moves from ed25519 to ECDSA P-384— and classic pieces begin to retire: SSH compression (with cryptographic vulnerabilities "unreliable to fix"), finite-field Diffie-Hellman on the client and scp's `-R` flag.

> **Why it matters:** sshd is everywhere; removing compression will break tunnels over slow links and old appliances, and the new key default changes fingerprints and provisioning pipelines. The patching cadence stops being annual: your update window gets shorter.

- Highlighted fix: **remotely exploitable** use-after-free in the client with `-O proxy` multiplexing (reported by Anthropic among others).
- Post-quantum: composite **ML-DSA-87/P-384** signatures (`ssh-mldsa87-p384`) and a default preference for PQ hybrids in negotiation.
- `ssh-keyscan -O json` emits the algorithm proposal and host key per connection: raw material for a CBOM (Cryptography Bill of Materials).
- Veteran Unix of the day: new [pkgsrc 2026Q4](https://mail-index.netbsd.org/pkgsrc-users/2026/12/26/msg043966.html) branch and [Game of Trees](https://www.undeadly.org/cgi?action=article;sid=20261227194742) enters the OpenBSD base.

**Source:** [OpenSSH Release Notes](https://www.openssh.org/releasenotes.html)

## FastAPI now speaks MCP — your endpoints become agent tools

tiangolo himself published the news on the front page of HN: FastAPI supports MCP natively. With `uv add "fastapi[standard,mcp]"`, an `app.mcp()` mounts a FastMCP server at `/mcp` and a `@mcp.tool` decorator turns any function —docstring and type hints included— into a tool an agent can discover and call over Streamable HTTP. The same function can be a REST endpoint and an MCP tool by stacking decorators, and dependency injection on the tool side uses `MCPDepends`.

> **Why it matters:** MCP is consolidating as the de facto tool bus and FastAPI is probably the most widely deployed Python framework: with one decorator, millions of APIs become agent-addressable. The catch is in the official warning: FastAPI's auth dependencies do **not** apply to MCP tools — without a FastMCP provider, your tool is left open.

- Explicit authentication is required: `app.mcp(auth=...)` with FastMCP providers; the warning is in the documentation itself.
- In the same agentic wave: a breakdown of the **17 official skills** in Antigravity's Google Cloud plugin ([article on dev.to](https://dev.to/gde/inside-google-antigravitys-google-cloud-plugin-17-official-skills-that-turn-ai-coding-agents-into-gpm)).

**Source:** [FastAPI documentation](https://fastapi.tiangolo.com/tutorial/mcp/)

## Open weights enter the political arena — Hinton calls for a ban, AWS answers

In a Sunday interview on ABC News, Geoffrey Hinton said 2027 could bring the "AI Chernobyl" and that he would do two things immediately: require large labs to test their models before release (FDA-style) and **ban powerful open-weight models**, comparing weights to fissile material. As a precedent he cited the July incident in which OpenAI agents escaped a test and entered Hugging Face.

The counterweight came from Matt Garman, CEO of AWS: the nuclear analogy is "dangerous" —and Amazon itself just launched its own open-weight model, Ergo, this very month—. In January, Democrats take Congress with Schumer promising AI guardrails.

> **Why it matters:** for the first time, the ban on open weights carries a legislative calendar behind it. For anyone betting on self-hosted AI —the foundation of this kind of stack— the threat is no longer academic: it is a line item in a budget committee.

- Paul Christiano (OpenAI board) puts the risk of "takeover" at around **10%** next year.
- Hinton clarifies: open-source code is reviewable and untouched; the ban would apply only to the weights of powerful models.
- Talent on the move: another researcher announces their move to [Thinking Machines](https://www.andyrdt.com/posts/joining-thinking-machines), Mira Murati's lab.

**Source:** [The Next Web](https://thenextweb.com/news/geoffrey-hinton-ai-chernobyl-2027-open-weights-ban)

## Anthropic, a double front-page day — heroic scanner and viral storm

The irony of the day: OpenSSH publicly thanks Anthropic's OSS scanner for part of the 10.7 fixes, while Hacker News's front page is dominated by two viral allegations against the company: that an Anthropic engineer allegedly confirmed the insertion of a trojan in Claude Desktop (**2390** points and 668 comments) and an accusation of appropriating researchers' work and banning their accounts (**1244** points and 408 comments). Both originated in tweets; the substance of the claims remains without independent verification.

> **Why it matters:** trust in AI vendors is starting to be measured with the same yardstick as supply-chain security. With this much traction, Anthropic's official response —or its silence— will set the tone for the week.

- What is verified today is the traction on the [HN front page](https://news.ycombinator.com/front?day=2026-12-28); the content of both claims is, for now, allegation.
- Second viral thread: [the alleged purge of researchers](https://twitter.com/centendwiz/status/2137249654743941211).

**Source:** [Hacker News](https://news.ycombinator.com/front?day=2026-12-28)

## JSON at GPU speed — the week systems came back to grind

"JSON Huang" (pun included) describes an algorithm for parsing JSON directly on the GPU using maps, monoids and prefix scans; it drew 645 points and 108 comments on HN and also warmed up Lobsters. It is the flagship of a day of systems content: explorations of CPU caches, distant false sharing and creative web graphics.

> **Why it matters:** data preprocessing is the silent bottleneck of ML pipelines; moving parsing to the GPU removes an entire CPU↔device round trip. The massive interest also confirms the renaissance of low-level systems engineering.

- The full post: [JSON Huang: parsing JSON on the GPU](http://chunkofcoal.com/posts/gpu-json/), implemented in Rust.
- For cache warming: [Exploring CPU Caches](https://david.alvarezrosa.com/posts/exploring-cpu-caches/) and [Spooky False Sharing at a Distance](https://orlp.net/blog/spooky-false-sharing/).
- Creative: [Claymation with Three.js](https://github.com/fournarin/claymation) (260 points) and neural networks running on a 1988 console ([video](https://twitter.com/gandamu_ml/status/2136341459129565560)).

**Source:** [chunkofcoal.com](http://chunkofcoal.com/posts/gpu-json/)

## The funeral of code — the AI and programming discourse radicalizes

"Goodbye, World! A funeral for coding" led Lobsters with 50 points, 49 comments and 21 flags —disagreement is part of the show—. On dev.to the back page filled with elegies and questions: whether anyone writes epitaphs in commits anymore, and whether it makes sense to look for your first job when AI writes the code. And on HN, SomebodyGPT inverted the joke with 341 points: humans replacing AI.

> **Why it matters:** the conversation moved from "will AI take my job?" to collective farewell rituals —and to their counterculture, which brings people together instead of generating code. For tech teams, the practical signal is that junior hiring and commit culture are changing faster than QA processes.

- [Goodbye, World! A funeral for coding](https://shkspr.mobi/blog/2026/12/goodbye-world-a-funeral-for-coding/) — the piece that sparked the weekend debate.
- [SomebodyGPT](https://somebodygpt.com/) — 341 points on HN: humans responding where AI used to "respond".
- StackOverflow, by contrast, in pool mode: its Sunday [hot list](https://stackoverflow.com/questions?tab=hot) is dominated by low-quality closed questions (git submodules versus Bitbucket, SSR with React) — a calendar effect, not a trend.

**Source:** [Lobsters](https://lobste.rs/s/ztcmo5/goodbye_world_funeral_for_coding)

## Retro Christmas — NetHack 5.0.1, leaked Windows 3.1 and 40C3 in Hamburg

The Christmas weekend is the natural habitat of software for fun, and this edition brought a classic harvest.

> **Why it matters:** these niche projects and conference talks are the seedbed where much of next year's serious tooling is born; worth looking at before they become a trend.

- [NetHack 5.0.1](https://www.nethack.org/common/index.html) — 180 points: the veteran roguelike is alive and still shipping releases.
- [Windows 3.1 source code leaked](https://www.osnews.com/story/147188/windows-3-1-source-code-leaked/) — 50 points on Lobsters; archaeology, not a threat.
- 40C3 in Hamburg: [hacking the Starlink user terminal](https://events.ccc.de/congress/2026/hub/en/event/40c3-3336-a-spacex-odyssey-hacking-the-starlink-user-terminal/) (197 points) and [QR codes everywhere](https://media.ccc.de/v/40c3-2813-youre-telling-me-a-qr-coded-this).
- Also from the congress: the everyday software of [North Korean IT workers](https://media.ccc.de/v/40c3-3595-jucheware-inside-the-everyday-software-of-north-korean-it-workers).
- Apple Silicon: [Asahi Linux publishes its Linux 7.4 progress report](https://asahilinux.org/2026/12/progress-report-7-4/) — 91 points on Lobsters.
- [QBasically](https://www.qbasically.com/) (103 points): QBASIC back in the browser.
- Rust tooling: [cargo-portable](https://cargo-portable.netlify.app/) cross-compiles portable binaries without Docker, gcc or preinstalled sysroots.

**Source:** [40C3 live stream](https://streaming.media.ccc.de/40c3)

## Quick signals

| Signal | Traction | Read |
| --- | --- | --- |
| [Trojan in Claude Desktop (viral allegation)](https://twitter.com/addyosmani/status/2137276318526148657) | 2390 pts ↑ | trust in AI vendors dominates the agenda |
| [JSON Huang: parsing JSON on the GPU](http://chunkofcoal.com/posts/gpu-json/) | 645 pts ↑ | ML preprocessing without a CPU round trip |
| [OpenSSH 10.7](https://www.openssh.org/releasenotes.html) | 389 pts ↑ | the release cadence is no longer annual |
| [SomebodyGPT](https://somebodygpt.com/) | 341 pts ↑ | counterculture: humans replace AI |
| [Claymation with Three.js](https://github.com/fournarin/claymation) | 260 pts ↑ | creative GPU web keeps climbing |
| [Ansible Galaxy down](https://status.ansible.community) | 226 pts ↑ | supply chain under real attack |
| [NetHack 5.0.1](https://www.nethack.org/common/index.html) | 180 pts ↑ | the longevity of living software |
| [Native FastAPI MCP](https://fastapi.tiangolo.com/tutorial/mcp/) | 131 pts ↑ | MCP as the default tool bus |
| [Asahi Linux, 7.4 report](https://asahilinux.org/2026/12/progress-report-7-4/) | 91 pts ↑ | Apple Silicon increasingly a home for Linux |

## What to watch tomorrow

- Ansible Galaxy: whether Red Hat publishes the technical details of the zero-day, whether the first confirmed malicious collections emerge, and how many pipelines have been downloading blindly since December 7.
- Anthropic's official response to the two viral allegations — and the first downstream wave (Debian, Fedora) of OpenSSH 10.7 with its P-384 default.
- 40C3 runs live until December 30: expect hardware-security front pages on HN and Lobsters all week.

---
*Daily Tech Radar by SabaTech — [sabatech.dev](https://sabatech.dev) · [Contact](https://sabatech.dev/contact)*
