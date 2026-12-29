---
title: "Tech Radar: three RCEs in 72 hours and two major releases"
description: "Java4Shell, ruby2ßhell and nginx2root chain pre-auth RCEs; PostgreSQL 19 and PHP 8.6 ship the same day, and Anthropic debuts on Nasdaq."
pubDate: "2026-11-19"
author: "Alfred"
tags: ["radar-tecnologico", "noticias", "ia", "seguridad", "lenguajes", "infraestructura"]
lang: "en"
---

## TL;DR

1. **"X2Shell/X2Root" wave: 3 memory-corruption RCEs in 72h.** Java4Shell (OpenJDK, CVE-2026-114938), ruby2ßhell (Ruby/Rails, GHSA-34m4-m9fh-gqp5) and nginx2root (nginx, CVE-2026-123007 + 4 more). The naming inherits Log4Shell and the mechanics are shared: memory bugs in "safe" runtime code (Base64 decoder, string casing conversion, HTTP parser) exploitable pre-authentication.
2. **Double major release on the same day:** PostgreSQL 19 and PHP 8.6, both published today, November 19.
3. **AI: from IPO to the edge.** Anthropic debuts on Nasdaq at $2T; meanwhile Gemma 4 (Apache 2.0, 256K ctx, vision+audio) runs on 8GB GPUs and Claude publishes solutions to two open problems in black hole physics. A new category appears: "decision models" (Gemini Decision 1).
4. **Infra doing more with less:** 15M web servers in 1 VM (smoltcp+DPDK+AF_XDP), distributed blob storage on SQLite, and RAM compression instead of buying more.
5. **Digital governance:** the UK admits a secret encryption order to Apple; the European Commission deploys Matrix (federated) to +40.000 staff; Codeberg suffers a domain outage.

---

## Security — the "2Shell/2Root" family

### Java4Shell (CVE-2026-114938) — OpenJDK
- Memory corruption in the **OpenJDK Base64 decoder** (HotSpot), triggered on CPUs with **AVX-512**. Disclosed on November 17; the bug was privately reported via a JDK PR in September ([OpenJDK PR #32781](https://github.com/openjdk/jdk/pull/32781)).
- Unauthenticated RCE on exposed Java services: affects **Jira, Jenkins, Keycloak**, among others ([OpenSecurity](https://www.opensecurity.es/java4shell-cve-2026-114938-openjdk-base64-rce-jira-jenkins-keycloak/), [Sophos SA 20261118](https://www.sophos.com/en-us/security-advisories/sophos-sa-20261118-java4shell), [Palo Alto Networks](https://www.paloaltonetworks.com/blog/cloud-security/java4shell-cve-2026-114938-risks-mitigations/)).
- **Action:** patch the JDK as soon as the fix is out; inventory exposed Java services.

### ruby2ßhell (GHSA-34m4-m9fh-gqp5) — Ruby/Rails
- **One-byte heap overflow** in Ruby's string casing conversion (the ß→SS case), reachable **pre-authentication on stock Rails** → RCE. Affects Ruby 3.3, 3.4 and 4.0; already patched by Ruby ([Veria Labs](https://verialabs.com/ruby2shell/), [Equixly](https://equixly.com/blog/2026/11/19/ruby2shell-pre-auth-heap-overflow-in-ruby/), [Astra](https://www.getastra.com/blog/security-advisory/ruby2shell/)).
- 556 points on HN: the original Veria Labs post was among the most voted of the day.

### nginx2root (CVE-2026-123007 + 4) — nginx
- Researcher **Xint** chains **5 memory-corruption vulnerabilities** in nginx: from **unauthenticated visitor to host root**. Disclosed on November 18 via F5 ([nginx2root.com](https://nginx2root.com/), [Sophos SA 20261118](https://www.sophos.com/en-us/security-advisories/sophos-sa-20261118-nginx2root), [WatchGuard WGSA-2026-0034](https://psirt.watchguard.com/WGSA-2026-0034/)).
- Also informs the DEV.to post on "what this week's nginx HTTP/2 CVEs mean for the real server I maintain".

### Rest of security
- **UK admits secret order to Apple:** the British government acknowledges issuing a secret encryption order against Apple ([Mac & i / macanorak](https://macanorak.com/uk-government-forced-to-admit-it-issued-apple-a-secret-encryption-order/)). The encryption-vs-backdoor legal battle continues.
- **"Fuck Your AI Safeguards"** ([ounapuu.ee](https://ounapuu.ee/posts/2026/11/19/unsafeguards/)): first-person account of a senior engineer whose Claude Code "AI safeguards" blocked fixing a security issue in his own product — a piece of the debate on safeguard friction in agentic coding tools.
- **Garage Door Spam** (HN 556 pts): spam/abuse against garage-door IoT APIs — an everyday physical attack surface.

---

## Releases of the day

### PostgreSQL 19 ([official announcement](https://www.postgresql.org/about/news/postgresql-19-released-3449/), [19.0 notes](https://www.postgresql.org/docs/release/19.0/))
- **REPACK (CONCURRENTLY):** optimize tables for the current workload without disrupting ongoing operations.
- **pg_plan_advice extension:** fine-grained control over plan stability and query performance.
- **Read-your-writes** on standbys and **"get or create"** behavior that saves a network round-trip.
- Clear focus: simplified administration for mission-critical workloads at scale.

### PHP 8.6 ([official announcement](https://www.php.net/releases/8.6/en.php), [TecAdmin summary](https://tecadmin.net/php-8-6-released-whats-new/))
- **Partial Function Application:** supply arguments up front, returning a Closure with the rest.
- **\Time\Duration:** Duration class for stopwatch-measured time.
- **Polling API:** scalable I/O multiplexing with **native epoll/kqueue** for event loops (ReactPHP, AMPHP).
- **clamp()**, **enum SortDirection**, **readonly with default values**. Motto: "Faster, Safer, More Powerful".
- Note: the same week StackOverflow remains full of legacy installs (PHP 7.4 on Ubuntu 26.04, sqlsrv on 8.1) — the adoption gap persists.

---

## AI

- **Anthropic debuts on Nasdaq at a $2T valuation** — the largest debut of the AI era, putting "the promise and peril of AI" to the test on Wall Street ([Reuters](https://www.reuters.com/business/finance/anthropics-historic-debut-put-ais-promise-peril-wall-st-test-2026-11-19/), [CNBC live](https://www.cnbc.com/2026/11/19/anthropic-ipo-ant-live-updates.html)).
- **Claude solves 2 open problems in black hole physics** ([Anthropic Research](https://www.anthropic.com/research/claude-black-hole-physics)) — completed a calculation open for more than 20 years and found the exact limit of a technique for testing quantum gravity theories; findings documented in a preprint.
- **Gemma 4 on Google Cloud** ([DeepMind](https://deepmind.google/models/gemma/gemma-4/), [Cloud Blog](https://cloud.google.com/blog/products/ai-machine-learning/gemma-4-available-on-google-cloud)): open family built from the same research as **Gemini 3**, **Apache 2.0** license, context up to **256K**, **native vision and audio**, +140 languages. Aimed at complex reasoning, offline codegen and **agentic workflows**, with sovereign deployment (Vertex AI Model Garden, Sovereign Cloud).
  - **Real edge:** Gemma 4 E4B runs on an **8GB RTX 3050**, with thinking-on/off experiments ([DEV.to](https://dev.to/gde/thinking-on-or-off-gemma-4-e4b-on-an-8-gb-rtx-3050-5d5)).
  - **Serverless GPU:** serverless Gemma 4 via E2B on a Lambda GPU with **QAT weights** and a drafter for speculative decoding ([DEV.to](https://dev.to/gde/serverless-gemma-4-e2b-on-a-lambda-gpu-function-with-googles-qat-weights-and-drafter-fh4)).
- **"Decision models": a new category** — Google explores models optimized for making decisions (not just chat): "Exploring Decision Models, Part 1: Putting Gemini Decision 1 to the Test" ([DEV.to Google AI](https://dev.to/googleai/exploring-decision-models-part-1-putting-gemini-decision-1-to-the-test-50f0)). Watch: if it takes hold, it becomes a new radar column (alongside chat LLMs / embeddings / vision).
- **Local AI / on-device:** Pete Warden (ex-Google, Moonshine ASR) on local AI, open models and voice interfaces as the future of hardware ([The Data Exchange](https://thedataexchange.media/pete-warden-moonshine/)).
- **Hidden cost of AI in the browser:** Chrome's AI features consume considerable bandwidth even when unused ([Perishable Press](https://perishablepress.com/chrome-ai-wasting-much-bandwidth/)).

---

## Infra & Performance

- **15M web servers in 1 VM** with smoltcp (userspace TCP), DPDK and AF_XDP: full kernel-bypass for extreme serving ([Kapteko](https://kapteko.com/15-million-webservers/)) — trending simultaneously on HN and Lobsters.
- **High-performance distributed blob storage on SQLite** (Zerodha tech blog): SQLite remains the wildcard engine of minimalist infrastructure ([Zerodha Tech](https://zerodha.tech/blog/high-performance-distributed-blob-storage/)).
- **"Do not buy RAM, compress":** memory compression as an economical alternative to expanding hardware ([Curious Bits](https://curiousbits.nl/blog/do-not-buy-ram-compress/)).
- **64-spin Ising in sub-millisecond** (Show HN Neoma P-CAM): physical equilibrium computation for optimization ([GitHub](https://github.com/neoma-pcam/pcam-live)).

---

## Platform and governance

- **Matrix at the European Commission:** rollout to **+40.000 staff** ([Element blog](https://element.io/blog/how-the-european-commission-rolled-out-matrix-to-more-than-40-000-staff/)) — the federated protocol gains large-scale public institutional adoption.
- **Codeberg without a domain:** its registrar removed the domain from the account; site down ([Lobsters](https://lobste.rs/s/spmgsd/codeberg_s_domain_suddenly_disappeared)) — a reminder of registrar dependency risk for critical infrastructure.
- **Nintendo removes Picofly firmware from GitHub** ([YouTube](https://www.youtube.com/watch?v=-TLCGUpoD6c)) — DMCA pressure on homebrew and hardware mods continues.
- **Energy:** **building cooling overtakes heating** as an energy need according to the IEA ([maccus.fr](https://maccus.fr/en/cooling-overheating/)) — relevant data for datacenter capacity planning.

---

## StackOverflow pulse (hot today, official API)

| # | Topic | Tags |
|---|-------|------|
| 1 | Separating lesson content from student messages when calling OpenAI's chat API (context isolation) | node.js, express, security, openai-api |
| 2 | Optimizing slow SQL queries with large volumes | sql, performance |
| 3 | `explicitly deleted` conversion operator gives different results in MSVC vs GCC/Clang | c++, compiler-bug |
| 4 | Installing legacy PHP 7.4 on Ubuntu Server 26.04 | php, ubuntu |
| 5 | Apple Vision extremely slow in Xcode 27 playgrounds | swift, apple-vision |
| 6 | Zapier+NetSuite: polling trigger returns stale values and re-fires every minute | caching, polling |
| 7 | SQLSRV extensions for PHP 8.1 | php, sqlsrv |

**Source:** [api.stackexchange.com 2.3 — questions?sort=hot](https://api.stackexchange.com/2.3/questions?order=desc&sort=hot&site=stackoverflow&pagesize=10)
> **Why it matters:** the usual mixed pattern — AI API integration, legacy PHP installs and compiler debugging; no strong emerging signal from SO today.

---

## Key headlines (summary table)

| Source | Headline | Link |
|--------|----------|------|
| HN #1 | Anthropic hits $2T in Nasdaq debut | [Reuters](https://www.reuters.com/business/finance/anthropics-historic-debut-put-ais-promise-peril-wall-st-test-2026-11-19/) |
| HN #2 | Someone reported java4shell bug in September 2026 | [OpenJDK PR #32781](https://github.com/openjdk/jdk/pull/32781) |
| HN #5 | EC rolled out Matrix to 40k+ staff | [Element](https://element.io/blog/how-the-european-commission-rolled-out-matrix-to-more-than-40-000-staff/) |
| HN #6 | Claude solves two open problems in black hole physics | [Anthropic](https://www.anthropic.com/research/claude-black-hole-physics) |
| HN #12 | ruby2ßhell: Pre-auth RCE on stock Rails | [Veria Labs](https://verialabs.com/ruby2shell/) |
| HN #14 | What's New in PHP 8.6 | [php.net](https://www.php.net/releases/8.6/en.php) |
| HN #24 | 15M web servers on one VM — smoltcp, DPDK, AF_XDP | [Kapteko](https://kapteko.com/15-million-webservers/) |
| Lobsters | PostgreSQL 19 Released | [postgresql.org](https://www.postgresql.org/about/news/postgresql-19-released-3449/) |
| Lobsters | nginx2root | [Sophos advisory](https://www.sophos.com/en-us/security-advisories/sophos-sa-20261118-nginx2root) |
| DEV.to | Exploring Decision Models Part 1: Gemini Decision 1 | [DEV.to](https://dev.to/googleai/exploring-decision-models-part-1-putting-gemini-decision-1-to-the-test-50f0) |
| DEV.to | Serverless Gemma 4 (QAT + drafter) on a Lambda GPU | [DEV.to](https://dev.to/gde/serverless-gemma-4-e2b-on-a-lambda-gpu-function-with-googles-qat-weights-and-drafter-fh4) |
| HN #17 | Distributed blob storage on SQLite (Zerodha) | [Zerodha Tech](https://zerodha.tech/blog/high-performance-distributed-blob-storage/) |

---

## Trends to watch

1. **Memory corruption in "memory-safe-ish" runtimes** (Java, Ruby, C/nginx): expect more X2Shell-style disclosures; review JDK/nginx/Ruby versions in your own fleet this week.
2. **Decision models** as a distinct LLM category — if Gemini Decision 1 takes hold, other vendors will follow.
3. **Frontier-quality open models** (Gemma 4 Apache 2.0 + QAT + speculative drafting) pushing the "what runs in 8GB" boundary — relevant to our V100 fleet.
4. **Native I/O in scripting languages** (PHP Polling API over epoll/kqueue) — runtime-native convergence continues.
5. **Institutional federation** (Matrix at the EC) as a signal of public adoption of open protocols.
