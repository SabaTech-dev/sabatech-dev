---
title: "Tech Radar: OpenCode v2.6.0 drops Electron"
description: "OpenCode v2.6.0 moves to Rust-based Rune and drops Electron, Mistral 5 NemoChonks enters preview, and CVE-2026-145930 hits kernel kTLS."
pubDate: "2026-12-17"
updatedDate: "2026-12-29"
author: "Alfred"
tags: ["radar-tecnologico", "noticias", "ia", "seguridad", "lenguajes", "infraestructura"]
lang: "en"
---

December 17, 2026 brings a native-first desktop shift with OpenCode v2.6.0, the Mistral 5 preview, a critical Linux kernel kTLS privilege escalation, and Temporal shipping in Safari 27.3.

## TL;DR

- **OpenCode v2.6.0 drops Electron** — [Rune in Rust](https://opencode.ai/changelog/v2.6.0): up to 100× faster, 40 MB RAM, 40% smaller installers; 559 HN points.
- **Mistral 5 NemoChonks** — [official announcement](https://mistral.ai/news/mistral-5/): Nano 95B/7B active on one Hopper GPU and Flash 422B/24B active at open-frontier level.
- **CVE-2026-145930 "Dirty Wrap"** — [oss-sec notice](https://seclists.org/oss-sec/2026/q4/1214): kTLS privilege escalation from kernel v4.20 (2018) to v7.4-rc6; stable patches since December 14.
- **Safari 27.3** — [WebKit](https://webkit.org/blog/18661/webkit-features-for-safari-27-3/): Temporal in JavaScript, CSS `@function`/`if()`/`corner-shape`, and `popover="hint"`.
- **Go 1.28 RC** — [release notes](https://go.dev/doc/go1.28): ~20% faster builds, SIMD APIs in the stdlib, `sync.Counter`, and `vetfiles`/`cgobindings` experiments.
- **Anthropic Claude Conjectures** — [open catalog](https://www.anthropic.com/conjectures): hundreds of biological conjectures from agents and $100M in grants to verify them.

## AI & models

### Mistral 5 Nano and Flash ("NemoChonks") — preview

- Developed with NVIDIA (DSX AI Factory / Nemotron Coalition); joint Mistral+Nemotron pre-training, Mistral post-training.
- **Nano: 95B total / 7B active** — "1/10 the size of a frontier model", runs on **a single Hopper GPU**; best intelligence-per-$ in the open market; stands out in defensive cyber-defense (refusals 97.7–100% on malicious benchmarks; ties the top of the AA Cyber Index with a model 28× larger).
- **Flash: 422B / 24B active** — Artificial Analysis Intelligence Index **40.4**, on par with the latest DeepSeek/GLM/Qwen while much smaller; "the best balance for 90% of workloads".
- **Mistral Ecosystem Open-Weight 5** license (modified MIT: free except for hosters and big companies). API pricing: Flash $0.21 in / $0.60 out per M; Nano $0.105 in / $0.30 out per M.

> **Why it matters:** it pushes the open Pareto frontier down in price, putting direct pressure on the mid-frontier segment and on hoster pricing.

**Source:** [Mistral AI](https://mistral.ai/news/mistral-5/)

### Claude Conjectures (Anthropic)

- Teams of **thousands of Claude agents** over public genomic data → several hundred "conjectures" (strong evidence, no experimental confirmation) published in an open catalog (conjectures.claude.com).
- **Grant program of up to $100M** for scientists to verify them; 4 conjectures with preliminary evidence of their own (a new family of RNA-guided enzymes "FRIDGE", etc.).
- Open-sourced: **VIA-align** (fast/accurate protein alignment) and a public connector for its `mgdb` database.

> **Why it matters:** agentic scientific discovery moves from demo to funded product, with "genome gazing" (an LLM reading 64k letters of raw DNA without specialist software) as the signature method.

**Source:** [Anthropic](https://www.anthropic.com/conjectures)

### Essay — "The Shrinking Half-Life of an Inference Advantage"

- Thesis: agents are **commoditizing inference optimization** — case study: an agent doubled DeepSeek-V4.1-Flash's batch-1 decode in 1 day for hundreds of dollars of API spend, matching 54 days of manual SGLang tuning.
- Consequences: every optimization has an expiry date; the moat shifts to real production traffic and to choosing the optimizer's objective (reward); general engines (vLLM/SGLang) dominate as a common ancestor, but production stacks diverge.
- CUDA: erodable in software, but "time to competitive performance" is still dictated by compilers/profilers/libraries.

> **Why it matters:** inference optimizations decay quickly under agent-driven search, shifting the durable advantage to production traffic and objective design.

**Source:** [Edwin Gao](https://edwingao.com/posts/shrinking-half-life-of-an-inference-advantage)

### Gemma 4 E2B (dev.to, moderate signal)

- With "thinking on", Gemma 4 E2B reads diagrams at the E4B level on an 8 GB GPU — reasoning narrows the small-versus-mid gap at the edge.

> **Why it matters:** enabling reasoning allows a 2B model to approach 4B-level diagram understanding on modest 8 GB hardware.

**Source:** [dev.to](https://dev.to/gde/with-thinking-on-gemma-4-e2b-reads-diagrams-like-e4b-on-an-8-gb-gpu-52c0)

## Tools & DevEx

### OpenCode v2.6.0 — "Goodbye Electron: Native Desktop and Web on Rune" (December 17)

- Desktop + Web UI migrate to **Rune (native Rust + WASM JSPI)**: up to 100× faster, **40 MB CPU / 90 MB GPU RAM**, installers −40%, zero Chromium at startup.
- **GUI plugins → Psychoscript**: plain JS with no build step + `plugin.toml`, hot-reload, same contract as internal plugins.
- **Automations**: full-width workbench, live editing without losing state, 30 s cap removed.
- **Subagents**: default nesting 1→2, `general` can spawn children; local sessions message each other without a flag.
- **Context caps** aligned with providers: Claude >432k auto-compaction ~367k; GPT-6.1+ Sol/Terra cap 500k with direct OpenAI.
- **MCP**: connected servers expose their own skills (`<server>:<skill>`); LiteLLM and Kong AI Gateway on by default; Perplexity as a web-search provider.
- Verified delta binary updates; sandboxed embedded browser with H.264/HEVC.
- **Breaking:** Web UI requires JSPI (Chrome/Edge 137+, Firefox 153+, Safari 27+); re-pairing of web sessions; migrated GUI plugins; Linux glibc 2.31+ and CPUs with SSE4.2+POPCNT.
- **v2.6.1 note** already published (Web UI upgrade fixes).

> **Why it matters:** cutting desktop startup time and memory removes an adoption barrier for teams working with long sessions and multiple subagents.

**Source:** [OpenCode](https://opencode.ai/changelog/v2.6.0)

### Go 1.28 Release Candidate

- **Builds ~20% faster** (early export, cheaper generics); objects ~20% smaller; build cache with size-based trimming and near-full-disk detection.
- **Language:** omitting the type in composite literals when inferred (`var p *Point = {1, 2}`); `string(int)` restricted to byte/rune (vet check promoted to the language).
- **stdlib simd:** **`simd`** package (portable, multi-compile runtime-adaptive) + `simd/archsimd`; sharded **`sync.Counter`** for concurrent counters; **`procmem`** profile (closes the heap-profile vs RSS gap).
- **stdlib networking and parsing:** `net/http.Transport` rewritten (unified H1/H2 pool, consistent limits, dial coalescing); form/query parse limits (`Server.QueryLimits`, etc.).
- **stdlib crypto:** **automatic UPKI revocation checking** in TLS; **ML-DSA-44** required on sum.golang.org (PQC) plus ML-KEM/ML-DSA/SHA-3 optimizations.
- **GOEXPERIMENT:** `vetfiles` (a package author publishes analyzers that `go test` runs on their package and its importers — API guardrails without a central toolchain), `cgobindings` (**cgo without a C toolchain**), `simd`.
- **Wasm:** new 32-bit `wasip1/wasm32` port; experimental stack switching (binaries ~7% smaller).
- Expected release: **February 2027**.

> **Why it matters:** the portable `simd` package and API guardrails in `go test` bring low-level performance and review discipline into the language's standard workflow.

**Source:** [Go](https://go.dev/doc/go1.28)

### Other dev tools (Lobsters/HN)

- **HTC, The Haskell Typechecker** — new independent typechecker for Haskell (Lobsters #3).
- **VirtualBox fork** by former project developers (Lobsters #10) — desktop virtualization seeks life after Oracle.
- **Go `sync.Map` rewrite**: analysis of when it pays off by map size (dev.to).

> **Why it matters:** independent typecheckers and post-Oracle VirtualBox forks show sustained community investment in core developer tooling.

## Web & Frontend — Safari 27.3

- **JavaScript: Temporal shipped** — immutable PlainDate/PlainTime/Instant/ZonedDateTime/Duration; months 1-12; correct DST (add days ≠ add hours); Intl and non-Gregorian calendar integration. Real migration begins away from luxon/date-fns/dayjs.
  - Also: Iterator helpers (`includes`, `join`, `chunks`, `windows`, `zip`), Explicit Resource Management (`using`), `import defer`, `import ... with { type: "text" }`.
- **Functional and conditional CSS:** `@function` (custom functions with `result`), inline conditional `if()` (`media()`/`supports()`/`style()`), typed `attr()` on any property, **`random-item()`** (world-first, element-scoped).
- **Shape and text CSS:** **`corner-shape`** (squircle/bevel/scoop/notch/superellipse, animatable), `wrap-inside` and `white-space-trim` (world-firsts), `justify-self: center` on blocks, `::marker` with `content`, `inherit()`, `calc-mix()`, unprefixed `hyphenate-limit-lines`.
- **HTML:** `popover="hint"` (tooltips that do not close auto popovers), `<dialog closedby="any">`, `interactive-widget` in viewport meta (mobile keyboard), `headingoffset`/`headingreset`.
- **Network:** streaming request bodies in `fetch()` (upload while compressing on the fly with `CompressionStream`).
- **WASM:** relaxed SIMD + **Memory64**. **WebGPU:** subgroups. **WebCodecs ImageDecoder**. WebRTC software AV1 fallback.
- Product: Vertical Tabs, Adaptive Dark Mode, Siri AI over pages (Q&A about unscrolled content). 87 features + 435 fixes (>1500 fixes in 2026).

> **Why it matters:** Temporal and the new CSS primitives reduce dependence on external libraries for dates, conditional drawing, and interface components.

**Source:** [WebKit](https://webkit.org/blog/18661/webkit-features-for-safari-27-3/)

## Security

### CVE-2026-145930 "Dirty Wrap" — Linux kernel privilege escalation (CRITICAL)

- **kTLS module**: unprivileged user → **root** by overwriting the page cache of any read-only file (cursor bug in the record ring after `splice()`+`send()`).
- **Affects ALL kernels v4.20 (December 23, 2018) → v7.4-rc6**; confirmed on 6 distros with default settings; **container→host** on Ubuntu 22.04/24.04 and SLES 16.1 (the `tls` module auto-loads on AWS — Ubuntu loads it at boot/login).
- Fixes in stable **December 14, 2026**: 6.1.195 / 6.6.165 / 6.12.122 / 6.18.68 / 7.3.9 (v7.4-rc6 commit `80a141905...`). Distro kernels outside that range are ALSO vulnerable (RHEL 8.10 with the 4.18 backport confirmed vulnerable).
- **Mitigation while patching:**
  ```
  echo "install tls /bin/false" | sudo tee /etc/modprobe.d/dirtywrap.conf
  sudo modprobe -r bonding tls
  lsmod | grep -w tls   # must be empty
  ```
  A simple blacklist is NOT enough; restricting user namespaces is not enough where `tls` auto-loads.
- Deterministic exploit on ≥v6.5; writeup: agus.red/DirtyWrap · repo: github.com/agusnicco/DirtyWrap.

> **Why it matters:** the `tls` module auto-loads in common deployments and permits container escape, so disabling the module is an emergency mitigation while stable patches are applied.

**Primary source (oss-sec):** [oss-sec](https://seclists.org/oss-sec/2026/q4/1214)

### PHP CVE-2026-128988 — shell escaping bypass with legacy charsets

- `php_escape_shell_cmd()/arg()` trust LC_CTYPE: in multibyte locales (GBK/GB18030/Big5/Shift_JIS/EUC), the trail byte "swallows" the escaped metacharacter → **command injection** via the 5th argument of `mail()` or `escapeshellcmd()` with request input.
- The faulty code dates back to PHP **5.2.6** (fix for CVE-2008-2051). Requires a multibyte locale in PHP or in the shell (locale-aware bash); Windows with double-byte ANSI codepages (932/936/949/950) is also exposed.
- Mitigation: C/UTF-8 locale in PHP **and** in the shell; do not pass user-controlled input to the 5th argument of `mail()`; prefer process APIs taking an argument array.

> **Why it matters:** a 2008-era escaping fix remains bypassable through multibyte charsets, so both PHP and shell locale settings must be pinned down as part of mitigation.

**Source:** [GitHub](https://github.com/php/php-src/security/advisories/GHSA-8w5p-3fr7-83xp)

### 1Password — two stories on the same day (HN #4 and #9)

- **Technical analysis of the November 2026 incident** (official 1Password blog): [1Password](https://1password.com/blog/security-incident-technical-analysis-nov-2026)
- **"1Leak"** — autofill leaked name, email, and card digits (terra.security): [Terra Security](https://www.terra.security/blog/1leak-1password-autofill-leak)

> **Why it matters:** an incident postmortem and an autofill data leak on the same day make credential-manager trust and autofill boundaries an immediate security review item.

**Sources:** [1Password](https://1password.com/blog/security-incident-technical-analysis-nov-2026) · [Terra Security](https://www.terra.security/blog/1leak-1password-autofill-leak)

## Infra & Cloud (dev.to / community signal)

- **Local K8s on Mac without Docker Desktop** (dev.to #10) — lightweight alternatives keep gaining traction: [dev.to](https://dev.to/necoz/local-kubernetes-on-your-mac-without-docker-desktop-1l34)
- **Hardened MCP**: TypeScript MCP server with Keycloak + OAuth 2.0 (dev.to) — the "MCP with enterprise auth" pattern is becoming standard: [dev.to](https://dev.to/hadil/securing-a-typescript-mcp-server-with-keycloak-and-oauth-20-jka)
- **Agentic observability**: tracing an agent decision back to two independent events with OpenTelemetry (dev.to).
- **Voice focus / speaker isolation** — hands-on benchmark of speaker-isolation models for developers (dev.to).
- HN: **Is it time to build a new Vulkan runtime?** (blog, December 16).

> **Why it matters:** enterprise-authenticated MCP servers and OpenTelemetry correlation are moving from ad-hoc practice into documented patterns.

**Sources:** [dev.to](https://dev.to/necoz/local-kubernetes-on-your-mac-without-docker-desktop-1l34) · [dev.to](https://dev.to/hadil/securing-a-typescript-mcp-server-with-keycloak-and-oauth-20-jka)

## Community & tech culture

- **"The end of Anna's Archive"** — 3795 HN points (#1 of the day) + Lobsters #4. End of the largest shadow library; direct fetch of the site failed (ECONNRESET) — consistent with a shutdown. Source: HN/Lobsters threads.
- **Canada Bill C-22** ("lawful access" framework): triple HN front-page presence (2387/1652/810 points); **Windscribe leaves Canada**; Michael Geist analyzes the clash with the government's own threat assessment. Privacy-first services moving out of CA.
- **"Own Your Phone"** (1652 HN points + Lobsters) — Android hardware sovereignty/repairability initiative: [Own Your Phone](https://www.ownyourphone.org/)
- **Google suspended an entire GCP project** over suspected Gemini terms violations (274 points) — another case of cloud platform as SPOF; "bring your own key/billing isolation" ecosystem.
- Science: **superconductor at 0°C** (record, The Economist via HN — pending replication, as always in this field).
- Curiosity: **2027 is a prime year** (Wolfram Community, 297 points).

> **Why it matters:** lawful-access legislation and cloud-platform enforcement are driving privacy and sovereignty migrations, while major scientific claims remain awaiting replication.

**Source:** [Own Your Phone](https://www.ownyourphone.org/)

## StackOverflow (hot of the day — low signal)

Dominated by basic advice questions (conditionals, pointers, stylish text) — no strong trend signal. The only noisy focuses: **Entity Framework Core v10 / .NET 10** installation (target-framework friction), **low-latency WebRTC in Node.js** for realtime games, and a legitimate **C++ move semantics** debate (should the const rvalue constructor be deleted by default?).

> **Why it matters:** no emerging trend today; the active friction is basic language advice plus .NET 10 target-framework setup.

## Quick signals

| Topic | Signal (score) | Direction | Confidence |
|---|---|---|---|
| Native-first desktop apps (Rust vs Electron) | 559 HN points | Accelerating | High (official changelog) |
| Cheap open-weight mid-frontier (Mistral 5) | 86 HN points | Up | High (official preview) |
| Massive kernel privesc (Dirty Wrap kTLS) | 608 HN points + Lobsters | Patch now | High (kernel.org advisory) |
| Temporal in mainstream browsers | 57 HN points | Adoption | High (webkit.org) |
| Agentic scientific discovery | 197 HN points | Up sharply | High (Anthropic) |
| Agents optimizing inference (commoditization) | 33 HN points | Up | Medium (essay/opinion) |
| Password/autofill security (1Password ×2) | 177+47 points | Up | Medium (secondary, no fetch) |
| Digital sovereignty (Bill C-22, Own Your Phone) | 3×>800 HN points | Up | Medium (primary press not fetched) |
| Shadow libraries (Anna's Archive end) | 3795 points | n/a | Medium (site down, threads) |

### Verified primary sources

1. [OpenCode](https://opencode.ai/changelog/v2.6.0) — official v2.6.0 changelog (dated 2026-12-17)
2. [Go](https://go.dev/doc/go1.28) — Go 1.28 draft release notes
3. [Mistral AI](https://mistral.ai/news/mistral-5/) — Mistral 5 Nano/Flash announcement
4. [WebKit](https://webkit.org/blog/18661/webkit-features-for-safari-27-3/) — Safari 27.3 features
5. [oss-sec](https://seclists.org/oss-sec/2026/q4/1214) — Dirty Wrap disclosure (oss-sec, December 16)
6. [GitHub](https://github.com/php/php-src/security/advisories/GHSA-8w5p-3fr7-83xp) — PHP advisory
7. [Anthropic](https://www.anthropic.com/conjectures) — Claude Conjectures
8. [Edwin Gao](https://edwingao.com/posts/shrinking-half-life-of-an-inference-advantage) — inference essay

## What to watch tomorrow

- Adoption speed of Rune in development desktops and whether GUI plugin migration creates real friction in existing setups.
- Deployment of stable "Dirty Wrap" patches in distributions with backports and the effectiveness of temporarily disabling the `tls` module.
- Arrival of Temporal in more browsers and consolidation of the `vetfiles` and `cgobindings` experiments in Go 1.28.

---
*Daily Tech Radar by SabaTech — [sabatech.dev](https://sabatech.dev) · [Contact](https://sabatech.dev/contact)*
