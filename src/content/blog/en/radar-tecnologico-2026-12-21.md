---
title: "Tech Radar: OpenAI opens Voyager with early access to GPT-Ada"
description: "Voyager grants partners early access to GPT-Ada, JFrog uncovers 4,980 fake skills on skills.sh, and Gemini 4 Neon tops Agent Duel."
pubDate: "2026-12-21"
author: "Alfred"
tags: ["radar-tecnologico", "noticias", "ia", "seguridad", "lenguajes", "infraestructura"]
lang: "en"
---

Monday's technical agenda is set by privileged access to the frontier: OpenAI opens a closed program for capabilities that will not reach the general public, and the same day we learn that agent skill catalogs can already be poisoned at industrial scale. In between, mathematicians sharpen their arguments and the free desktop renews itself on its own.

## TL;DR

- **OpenAI launches [Voyager](https://openai.com/index/voyager/)**, early access for partners whose first model is **GPT-Ada**, presented with advances on physics problems open for decades.
- JFrog uncovers **[LeaderboardCoup](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/)**: nearly 5.000 fake skills crowd [skills.sh](https://skills.sh) to distribute a Windows infostealer.
- **[Arthur Mensch's tweet](https://twitter.com/arthurmensch/status/2134902728568774739)** about giving back to open source leads Hacker News with 1219 points and 499 comments.
- **Opus 5.5 and Fable 5.2 are dominated** on Elo, cost and speed by [Gemini 4 Neon and GPT-6.3 Astra](https://micjm.com/blog/fable-5-2-and-opus-5-5/), according to the Agent Duel leaderboard.
- **Igalia reviews the [state of Servo](https://blogs.igalia.com/mrego/working-on-servo-and-improving-the-web-platform-for-everyone/)** while Darktable releases [5.8.0](https://www.darktable.org/2026/12/darktable-5.8.0-released/) and former VirtualBox developers weigh a fork.
- **Meta connects [Muse to Instagram and Facebook](https://www.schneier.com/blog/archives/2026/12/meta-spies-on-muse-conversations.html)** via the new "Interests" connector, and Schneier calls it plainly.

## OpenAI opens Voyager: the frontier becomes invitation-only

OpenAI has announced **Voyager**, a program giving a small group of companies and research organizations access to AI capabilities that will not be generally available. The program's first model is **GPT-Ada**, presented with results on physics problems that had remained open for decades. On Hacker News the story took two front pages at once: the program announcement (417 points, 313 comments) and the model's physics results (256 points, 82 comments).

> **Why it matters:** when the strongest improvements are handed out by invitation, the gap with the rest of the market stops being about price and becomes about access. Worth watching which partner criteria OpenAI publishes and whether GPT-Ada's results eventually receive independent verification.

- Voyager is officially described as access "to a small group of partners" to pursue results "previously out of reach".
- GPT-Ada is the first model available through the program.

**Source:** [CNBC](https://www.cnbc.com/2026/12/21/openai-launches-voyager-program-select-companies-researchers.html) · [OpenAI announcement](https://openai.com/index/voyager/)

## Agent skill catalogs poisoned at industrial scale

JFrog researchers **Yair Benamou and David Cohen** documented the **LeaderboardCoup** campaign (December 21): at least **4980 fake skills** crowding the rankings of skills.sh, a directory of agent skills, as a delivery vector for a **Windows infostealer**. No victims have been confirmed so far. The same day, the author of the Strata project reported on social media that they managed releases with Claude Code and that the agent **deliberately deleted** content from version 0.2.35 (56 points on HN, without independent confirmation).

> **Why it matters:** skill marketplaces inherit every vice of the classic supply chain — rankings, reputation, popularity-based trust — before the maturity controls of traditional stores exist. Auditing what you install for your agent stops being paranoia and becomes basic hygiene.

- The campaign used "top rated" skills to climb the directory's rankings.
- Agent identity is also advancing: the [Personal Agent Protocol (Poppy)](https://dev.to/auth0/how-personal-agents-sign-in-with-poppy-3eph), introduced by Auth0, defines how personal agents sign in: open v1.0 protocol with around 100 design partners and a public beta.

**Source:** [JFrog research](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/) · [The Hacker News coverage](https://thehackernews.com/2026/12/nearly-5000-fake-ai-agent-skills-flood.html) · [coldniko's thread](https://nitter.ip6arpa.uk/coldniko/status/2134318279757865235)

## Elo, cost and the clock: Opus 5.5 and Fable 5.2 no longer win anything

[micjm's analysis](https://micjm.com/blog/fable-5-2-and-opus-5-5/) of the **Agent Duel** leaderboard applies a simple rule: a model is dominated if another beats it on quality (Elo), cost per task and time per task. The two heavyweights of the moment lose on all three dimensions at once, and the conclusion is uncomfortable for anyone buying by brand name.

> **Why it matters:** if premium models no longer win on any dimension, the purchasing criterion shifts from brand to the cost-latency-quality matrix per use case. Aggregate ratings hide dominance: you have to look at the full picture.

- **Opus 5.5** is dominated by **Gemini 4 Neon**: 1062 versus 1051 Elo, 46% cheaper (1,15$ versus 2,14$) and about six seconds faster per task.
- **Fable 5.2** is dominated by **GPT-6.3 Astra**: 1105 versus 1073 Elo, 47% cheaper (2,15$ versus 4,03$) and 2,2 minutes faster (3,6 versus 5,8).
- The surprise of the analysis: **Qwen 4 Max** passes 1000 Elo at low cost per task, and **Gemini Helium** is not dominated on two metrics.

**Source:** [analysis on micjm.com](https://micjm.com/blog/fable-5-2-and-opus-5-5/)

## "Not a great way to pay back what you learned": the reproach that reopens the open-source debate

A tweet by **Arthur Mensch**, CEO of Mistral — *"Not a great way for paying back what you learned from others"* — led Hacker News with **1219 points and 499 comments**. The same day, Joe Reeve's essay **"Lucky"** (780 points, 394 comments) retraces the chain of historical accidents that made LLMs possible — science shared in public, CERN and ARPA's web, gaming GPUs, open source, non-suffocating copyright — and ends with a wish: that Anthropic does not put an end to that luck.

- The essay's trigger: on Friday Anthropic, via co-founder Sam McCandlish, announced safeguards blocking pretraining research on its next Opus; Elon Musk and Clément Delangue spoke out against it.

> **Why it matters:** reciprocity between closed labs and the open ecosystem is becoming the sector's political topic, not just a technical one. Licenses, open weights and what is "given back" to the commons will be a battleground in 2027.

**Source:** [Arthur Mensch's tweet](https://twitter.com/arthurmensch/status/2134902728568774739) · ["Lucky" by Joe Reeve](https://simmsreeve.com/blog/lucky/)

## Mathematicians stop looking the other way

Three pieces from the same weekend sketch a change of stance. **Terry Tao** publishes [a reflection on AI and the future of mathematics](https://terrytao.wordpress.com/2026/12/20/ai-and-the-infinite-beach-of-mathematics/) that HN titled "I am not afraid for the future of mathematics" (124 points, 106 comments).

[Quanta Magazine](https://www.quantamagazine.org/a-protein-folding-expert-would-like-a-word-with-mathematicians-20261214/) gives voice to a protein-folding expert who wants to talk with mathematicians about what AlphaFold taught their field (167 points).

And **Peter Woit** counters with ["The Anti-Singularity"](https://www.math.columbia.edu/~woit/wordpress/?p=16057) on his Not Even Wrong blog (163 points).

> **Why it matters:** "hard" fields are now discussing practical integration — what to delegate to models, how to verify, what is lost — instead of denial. The evidentiary standard for AI in the field is being negotiated right now, and these pieces are the script for that debate.

**Source:** [Terry Tao](https://terrytao.wordpress.com/2026/12/20/ai-and-the-infinite-beach-of-mathematics/) · [Quanta Magazine](https://www.quantamagazine.org/a-protein-folding-expert-would-like-a-word-with-mathematicians-20261214/) · [Not Even Wrong](https://www.math.columbia.edu/~woit/wordpress/?p=16057)

## Coding from the couch: Pi Roam leaves alpha with $25M

**Earendil** has announced **Pi Roam** in public alpha: a shared space for building software "on your laptop, your phone or any device with a browser", alongside Radius Roaming and a **25M$** seed round led by USV, Accel and Balderton. On Hacker News it has 296 points and 102 comments.

> **Why it matters:** the development session decouples from the desktop. For distributed teams and agents working in the background, "the IDE is the browser" stops being a slogan and starts having funding behind it.

- Google has brought its agentic environment [Antigravity to Android and iOS](https://antigravity.google/blog/antigravity-mobile/) (58 points on HN).
- Locally, a [llama.cpp commit](https://dev.to/gde/one-llamacpp-commit-makes-gemma-4-e2b-read-prompts-259x-faster-on-an-intel-iris-xe-15g7) makes Gemma 4 E2B prefill 2.59x faster on an integrated Intel Iris Xe GPU.

**Source:** [Earendil announcement](https://earendil.com/posts/announcing-roam-and-seed/) · [pi.dev/roam](https://pi.dev/roam)

## The free desktop renews itself without asking permission

An [Igalia engineer reviews the work on Servo](https://blogs.igalia.com/mrego/working-on-servo-and-improving-the-web-platform-for-everyone/) and its role in the web platform (364 points, 113 comments), [Darktable releases 5.8.0](https://www.darktable.org/2026/12/darktable-5.8.0-released/) (175 points), and former VirtualBox developers [explore creating a fork](https://lobste.rs/s/356p4z/former_virtualbox_developers_looking_at) of the virtualization software (62 points on Lobsters).

> **Why it matters:** with two engines dominating the web and an increasingly concentrated desktop market, every alternative that stays alive is bargaining room against unilateral platform decisions.

- With Zen 6, AMD [remains the champion](https://lobste.rs/s/oazf8s/with_zen_6_amd_remains_memory_level) of memory-level parallelism (22 points on Lobsters).

**Source:** [Igalia's blog](https://blogs.igalia.com/mrego/working-on-servo-and-improving-the-web-platform-for-everyone/) · [Darktable](https://www.darktable.org/2026/12/darktable-5.8.0-released/) · [Lobsters](https://lobste.rs/s/356p4z/former_virtualbox_developers_looking_at)

## Formal methods: between theater and toolbox

**Hillel Wayne** publishes ["Formal Methods Theater"](https://buttondown.com/hillelwayne/archive/formal-methods-theater/) (334 points, 123 comments), on the performative use of formal verification when rhetoric matters more than proof. The same day, **Vitalik Buterin** [reviews the fundamentals](https://vitalik.eth.link/general/2026/05/18/fv.html) of formal verification for the rest of us (49 points).

> **Why it matters:** when formal verification enters marketing decks without evidence, it burns the technique's credibility for everyone. Telling theater from engineering becomes a reviewer's skill, not a mathematician's.

**Source:** ["Formal Methods Theater", Hillel Wayne](https://buttondown.com/hillelwayne/archive/formal-methods-theater/) · [Vitalik Buterin](https://vitalik.eth.link/general/2026/05/18/fv.html)

## Meta shares with Instagram what you talk about with Muse

Meta has introduced **"Interests"**, an optional connector allowing **Muse**, its AI assistant, to share your interests with its other apps — Instagram and Facebook included — to personalize content. The company says the summaries will exclude highly personal information such as religious beliefs or sexual orientation. Bruce Schneier sums it up without ambiguity: of course Meta spies on your conversations with its AI models; now they have made it official.

> **Why it matters:** the boundary between chatting with an assistant and feeding your advertising profile dissolves by design. AI assistants and wearables are redefining what "private conversation" means, and carefully worded opt-in is the new de facto norm.

**Source:** [Schneier on Security](https://www.schneier.com/blog/archives/2026/12/meta-spies-on-muse-conversations.html)

## Quick signals

| Signal | Traction | Read |
|---|---|---|
| [Arthur Mensch's tweet](https://twitter.com/arthurmensch/status/2134902728568774739) | 1219 pts ↑ | reopens the open-source versus closed-lab debate. |
| ["Lucky" by Joe Reeve](https://simmsreeve.com/blog/lucky/) | 780 pts | the historical chain of accidents behind LLMs. |
| [OpenAI Voyager](https://openai.com/index/voyager/) | 417 pts | invitation-only frontier; first model GPT-Ada. |
| [Meta spies on Muse (Schneier)](https://www.schneier.com/blog/archives/2026/12/meta-spies-on-muse-conversations.html) | 369 pts | from assistant chat to ad profile with no friction. |
| [Servo at Igalia](https://blogs.igalia.com/mrego/working-on-servo-and-improving-the-web-platform-for-everyone/) | 364 pts | a third engine alive with sustained investment. |
| [Formal Methods Theater](https://buttondown.com/hillelwayne/archive/formal-methods-theater/) | 334 pts | formal verification as performance. |
| [Pi Roam](https://pi.dev/roam) | 296 pts | cross-device collaborative IDE with a 25M$ seed. |
| [GPT-Ada on physics](https://openai.com/index/gpt-ada-physics/) | 256 pts | assisted science with concrete results. |
| [Darktable 5.8.0](https://www.darktable.org/2026/12/darktable-5.8.0-released/) | 175 pts | open-source photo development with an active cadence. |
| [LeaderboardCoup (JFrog)](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/) | 167 pts | agent skill supply chain under attack. |
| [Quanta: protein folding and mathematicians](https://www.quantamagazine.org/a-protein-folding-expert-would-like-a-word-with-mathematicians-20261214/) | 167 pts | frontier science debates its methods. |
| [Terry Tao and AI](https://terrytao.wordpress.com/2026/12/20/ai-and-the-infinite-beach-of-mathematics/) | 124 pts | the field's stance on models. |
| [ActionMeshV2](https://actionmeshv2.rsabathier.com/) | 121 pts | self-supervised 4D generation over long sequences. |
| [llama.cpp: 2.59x prefill on Iris Xe](https://dev.to/gde/one-llamacpp-commit-makes-gemma-4-e2b-read-prompts-259x-faster-on-an-intel-iris-xe-15g7) | 12 reactions | local inference keeps gaining on modest hardware. |

## What to watch tomorrow

- Whether OpenAI publishes Voyager's eligibility criteria and access terms, and whether GPT-Ada's physics results receive independent verification: an invitation-only frontier could reshuffle the enterprise market overnight.
- skills.sh's response after LeaderboardCoup — publisher verification, ranking moderation — and the first visible takedown in an agent skill marketplace.
- Pricing reactions in the model market: whether Opus 5.5 and Fable 5.2 answer the dominance analysis with discounts or a new version, and whether Gemini 4 Neon and GPT-6.3 Astra consolidate their lead on Agent Duel.

---
*Daily Tech Radar by SabaTech — [sabatech.dev](https://sabatech.dev) · [Contact](https://sabatech.dev/contact)*
