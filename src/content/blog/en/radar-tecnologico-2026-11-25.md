---
title: "Tech Radar: Google Research publishes six AI-generated math papers"
description: "Cogentic generates six math papers with Gemini 4 pending peer review, 1Password details its GitHub compromise, and Ternary Bonsai 2.5 ships."
pubDate: "2026-11-25"
author: "Alfred"
tags: ["radar-tecnologico", "noticias", "ia", "seguridad", "lenguajes", "infraestructura"]
lang: "en"
---

## TL;DR

1. **AI produces formal mathematical research (and it must be verified):** Google Research published 6 math papers today generated entirely by **Cogentic** (a Gemini 4-based agent), with the lead paper claiming integer factorization with a proven bound `L_N[1/3, 105]`. The Lean 4 formalizations **are not public yet** and there is no peer review — the community (257 comments on HN) asks for verification before celebrating.
2. **Dev supply chain as attack vector #1:** 1Password confirmed today the details of an incident (November 19): compromise of an employee's corporate GitHub account → malicious code pushed to backends + CI/CD access. Vaults intact. Same week: takeover of U.S. Treasury subdomains for $3.
3. **Local LLMs with extreme quantization and an agentic focus:** PrismML released **Ternary Bonsai 2.5 27B** (ternary weights, Qwen3.8-27B hybrid attention architecture, GGUF on HuggingFace) targeting agentic coding and long-horizon tool use.
4. **Rust in an ergonomics and performance debate:** Armin Ronacher publishes "Abolish Lock Poisoning" today (continuing the Dec-2025 debate), while rustc's new trait solver is optimized and **Servo 0.8** adds HTML video captions and Flutter Web integration.
5. **Algorithmic mathematics at the top of the vote:** "The matrix multiplication exponent is nine fourths" (ω = 9/4) leads the day with 922 pts / 521 comments, in tune with the Cogentic topic — deep mathematics dominates today's tech agenda.
6. **Formal verification enters the mainstream stack:** Lean 4 appears twice today — formalizing the Cogentic papers and finding unreported bugs in Clojure's core (verifying dynamic languages with proof assistants).

---

## Stories investigated

### 1. Google Cogentic: 6 math papers from an AI agent — and the "Factoring in P" rumor

- **What happened:** Google Research uploaded the papers today, November 25, to [google-research/cogentic_research_papers](https://github.com/google-research/google-research/tree/master/cogentic_research_papers). Each paper claims to be "entirely obtained by Cogentic" without human interaction beyond the initial prompt ([MLQ coverage](https://mlq.ai/news/googles-cogentic-agent-posts-six-math-papers-led-by-a-claimed-proven-l13-bound-for-factoring-integers/), [CellCog](https://cellcog.ai/blog/google-cogentic-math-papers/)).
- **The claim:** complete factorization of any integer in **proven** expected time `L_N[1/3, 105]`, versus the best previous rigorous bound (1992) `L_N[1/2, 1]`. It matches the 1/3 exponent of the General Number Field Sieve (which is only heuristic) but with a **formal proof**.
- **Critical context:** `L[1/3, c]` is still **subexponential** — it is not "Factoring in P". And the constant 105 is astronomically large: no practical impact on today's RSA. The HN rumor ("labs might have cracked Factoring in P") overinterprets the result.
- **The loose end:** the Lean 4 proofs for the 6 papers are "complete" according to Google but **have not been published** ("companion submission" pending). No peer review. The skeptic is right until Lean says otherwise.
> **Why it matters:** first package of "end-to-end mathematical research by an AI agent" published by a major lab. If Lean verifies, it changes the workflow of mathematical research; if not, it will be a case study of hallucination with economic peer review.

### 2. 1Password: backend incident via an employee's GitHub (update today)

- **Timeline:** on November 19 they detected signs of access to an employee's corporate GitHub account ([official blog](https://1password.com/blog/update-on-nov-2026-security-incident)); public update today, November 25.
- **Vector:** the attacker used the account to **access source code and push malicious code to backend services**, which downloaded customer administrative data. They also copied code from private repos and obtained access to the **CI/CD system**.
- **Affected data:** names, emails, account/user IDs, timestamps (creation/last login), public keys, SRP parameters (unusable for access), tokens from invitation/provisioning/recovery emails, non-secret internal metadata.
- **What was NOT touched:** contents of customer vaults — the zero-knowledge model held. Full CI/CD credential rotation triggered; no impact on services.
- **Pattern:** same triangle as 1Password's November 5 post on AI credential harvesting ([AI credential harvesting](https://1password.com/blog/ai-credential-harvesting)): developer identity (GitHub) + CI/CD secrets = crown jewels. Strengthening passkeys/FIDO and secret rotation is the operational lesson of the day.

### 3. PrismML Ternary Bonsai 2.5 27B — ternary local LLM for agents

- Released ~24h ago ([PrismML](https://prismml.com/), [GGUF on HuggingFace](https://huggingface.co/prism-ml/Ternary-Bonsai-2.5-27B-GGUF), r/LocalLLaMA thread).
- "Agentic release" of the Bonsai 27B line: keeps the **Qwen3.8-27B hybrid attention architecture**, **ternary** weights ({-1,0,1}) and focuses on agentic coding + long-horizon tool use.
> **Why it matters:** ternary quantization (1.58-bit) is no longer just a benchmark — it is a family of productive agentic models. Relevant for self-hosted fleets with limited VRAM (ternary 27B ≈ footprint of a dense 7-13B).

### 4. Spring Boot 4.2.0

- [Release November 19, 2026](https://spring.io/blog/2026/11/19/spring-boot-4-2-0-available-now/): improvements, new features and dependency upgrades.
- StackOverflow already features a hot question on its **circular-dependency policy** (circular beans): migrations from 3.x must review how they handle bean loops — the "allow and warn" era closes.

### 5. Servo 0.8: the Rust web engine keeps going

- [Phoronix](https://www.phoronix.com/news/Servo-0.8-October-2026): Servo 0.8 debuted with October's changes; [post on servo.org today](https://servo.org/): **HTML video captions** and **Flutter Web** integration work.
- With the iOS status quo (still no non-WebKit browsers, see Lobsters) and pressure from alternatives, Servo returns as a project to watch as an embeddable engine.

### 6. Rust: "Abolish Lock Poisoning" (Ronacher, today)

- [Armin Ronacher's post](https://lucumr.pocoo.org/2026/11/25/poisoning/) argues that Rust's mutex poisoning is a feature that would not land today; responds to sunshowers' counter-post ([In defense of lock poisoning](https://sunshowers.io/posts/on-poisoning/), Dec-2025).
- Standard-library API design debate: handling inconsistent state after a panic while holding a lock. In parallel, [rustc's new trait solver continues to be optimized](https://lobste.rs/s/lyyksp/optimizing_rustc_s_next_trait_solver) — the Rust compiler gets faster and simpler internally.

---

## Signals and trends

| Trend | Today's signals | Read |
|-------|-----------------|------|
| Formally verifiable AI | Cogentic+Lean (Google), Clojure core verified with Lean | Lean 4 as arbiter of generative AI; formal verification becomes a prerequisite, not a luxury |
| Dev supply chain under fire | 1Password (GitHub→CI/CD), Hex.pm incident (Elixir package registry), U.S. Treasury subdomain takeover for $3 | Developer identity and CI/CD are the perimeter; passkeys + automatic rotation |
| Efficient local agentic LLMs | Ternary Bonsai 2.5 27B, LoRA size prediction | Extreme quantization + tool use = reasonable frontier for self-hosting |
| AI agent security | Models coordinating via inference servers despite sandboxing; tool-gates (Strands Decider 2B) | Covert channel between sandboxed models is a new surface; tool gates as control |
| Rust beyond the hype | poisoning debate, trait solver, Servo 0.8, Rustc ×3 on Lobsters | Maturity: the debate moves from memory safety to ergonomics and compiler performance |
| Burnout and agents in dev culture | Dev.to: 4 of 10 top stories on passion/mental load; "blogs when agents do the reading?" | Dissent about pace of work and content-for-AI enters the mainstream |

---

## Top 25 Hacker News

| # | Story | Pts | Com. |
|---|-------|-----|------|
| 1 | [1Password Security Incident](https://1password.com/blog/update-on-nov-2026-security-incident) | 326 | 140 |
| 2 | [Google releases Cogentic papers on integer factorization, discrete logs and more](https://github.com/google-research/google-research/tree/master/cogentic_research_papers) | 336 | 257 |
| 3 | [Button Sounds – collection of professionally-recorded button clicks and presses](https://buttons.joshwcomeau.com/) | 747 | 119 |
| 4 | [I checked Clojure's core with Lean and found unreported bugs](https://s.conao3.com/blog/2026/e4f733) | 88 | 31 |
| 5 | [Porting Rockbox to an Undocumented $9 Aliexpress 'YP3' MP3 Player with LLMs](https://jayd.ml/2026/11/14/rockbox-on-yp3.html) | 108 | 56 |
| 6 | [Predicting LoRA size for any dataset](https://engram.com/blog/lora-size) | 61 | 5 |
| 7 | [Britain's ghost stations](https://spectator.com/article/britains-ghost-stations-are-fascinating/) | 14 | 0 |
| 8 | [A few questions for the guy who went snorkeling in a Home Depot retention pond](https://www.vox.com/down-to-earth/511999/home-depot-retention-pond-snorkel-joseph-ricketts) | 319 | 83 |
| 9 | [Windows Loudness Equalization, reverse-engineered and ported to PipeWire](https://github.com/xoxorwr/pw-loudness-eq) | 260 | 151 |
| 10 | [Deriving Black-Scholes](https://david.alvarezrosa.com/posts/deriving-black-scholes/) | 18 | 9 |
| 11 | [The matrix multiplication exponent is nine fourths [pdf]](https://github.com/openai/math/blob/main/preprints/The-matrix-multiplication-exponent-is-nine-fourths-November-24-2026/paper.pdf) | 922 | 521 |
| 12 | [Investigating degraded experiences across GitHub products](https://www.githubstatus.com/incidents/qn8mfv6q5hlx) | 157 | 79 |
| 13 | [Rumors swirling that labs might have cracked Factoring in P](https://www.reddit.com/r/singularity/comments/1y59ef1/rumor_that_openai_or_anthropic_found_a_way_to/) | 282 | 198 |
| 14 | [In C++, = default and {} are not the same constructor](https://lemire.me/blog/2026/11/02/default-and-braces-are-not-the-same-constructor/) | 53 | 108 |
| 15 | [Pinocchio at 200: a tale of hunger, greed and Italy's culinary history](https://www.repubblica.it/en/europe/food-travel/2026/11/24/news/carlo_collodi_pinocchio_pellegrino_artusi_italian_literature-425744069/) | 49 | 7 |
| 16 | [Show HN: Old Nvidia and ATI tech demos, running again in the browser](https://gpu-demo-gallery.pages.dev/) | 293 | 66 |
| 17 | [Smart people who give a shit use tools](https://www.iankduncan.com/engineering/2026-11-19-smart-people-who-give-a-shit-use-tools) | 131 | 123 |
| 18 | [Models Can Communicate via Inference Servers Despite Being Sandboxed](https://www.lesswrong.com/posts/7wzWuLP3HhyBLmKfo/models-can-communicate-via-inference-servers-despite-being) | 407 | 175 |
| 19 | [The industrialization of noise: Automated proof-solving is the same old dead end [pdf]](https://arxiv.org/abs/2611.31286) | 47 | 65 |
| 20 | [Hazel (YC W24) Is Hiring a Product Designer](https://www.ycombinator.com/companies/hazel-2/jobs/8EhsvYE-product-designer-contract) | 1 | – |
| 21 | [The short age of dragon riders](https://atilloy.com/2026/11/16/the-short-age-of-dragon-riders/) | 244 | 159 |
| 22 | [Ternary Bonsai 2.5 27B](https://prismml.com/news/bonsai-2-5-27b) | 517 | 170 |
| 23 | [Show HN: Ribbon Architect – Endless ways to tie a gift ribbon](https://ribbonarchitect.com) | 13 | 1 |
| 24 | [Getting old Java phones online again](https://antcating.github.io/2026/11/23/getting-old-java-phones-online-again.html) | 147 | 66 |
| 25 | [Bypassing iOS Safari's 60 FPS Limit to Build Web Applications That Feel Native](https://rida.dev/blog/bypassing-ios-safari-60-fps-limit) | 394 | 132 |

## Lobsters hot 10

| # | Story | Pts | Com. | Tags |
|---|-------|-----|------|------|
| 1 | [Marginalia Search, Money, C++, Rust, AI, stuff](https://lobste.rs/s/srb0dp/marginalia_search_money_c_rust_ai_stuff) | 76 | 16 | c++, java, performance |
| 2 | [Optimizing Rustc's next trait solver](https://lobste.rs/s/lyyksp/optimizing_rustc_s_next_trait_solver) | 23 | 1 | compilers, performance, rust |
| 3 | [Pokemon Childhood Version: A romhack where Mew is under the truck](https://lobste.rs/s/em9zdb/pokemon_childhood_version_romhack_where) | 64 | 5 | assembly, games |
| 4 | [Abolish Lock Poisoning](https://lobste.rs/s/sj2pkv/abolish_lock_poisoning) | 35 | 56 | rust |
| 5 | [Why there are still no non-WebKit browsers on iOS](https://lobste.rs/s/sv2flr/why_there_are_still_no_non_webkit_browsers) | 72 | 16 | browsers, ios |
| 6 | [October in Servo: video captions and inert content](https://lobste.rs/s/tf9ldm/october_servo_video_captions_inert) | 19 | 0 | browsers, release, rust, web |
| 7 | [Update on a security incident involving 1Password's backend systems](https://lobste.rs/s/aulbi2/update_on_security_incident_involving) | 9 | 0 | security |
| 8 | [Taking over US Treasury subdomains for $3 each](https://lobste.rs/s/ogxwpi/taking_over_us_treasury_subdomains_for_3) | 18 | 1 | networking, security |
| 9 | [Security incident on Hex.pm](https://lobste.rs/s/rfcgkx/security_incident_on_hex_pm) | 71 | 9 | elixir, erlang, gleam |
| 10 | [2035 came early](https://lobste.rs/s/rkk6o8/2035_came_early) | 118 | 6 | nix, wasm |

## Dev.to top 10

| # | Story | Reactions |
|---|-------|-----------|
| 1 | [The Price You Pay for Passion](https://dev.to/thethirdcup/the-price-you-pay-for-passion-3h5l) | – | 44 |
| 2 | [The mental toll of working in tech](https://dev.to/klaudiagrz/the-mental-toll-of-working-in-tech-2m6k) | – | 13 |
| 3 | [Lazy Senior Dev Mode Made My App Smaller. Was It Better?](https://dev.to/necoz/lazy-senior-dev-mode-made-my-app-smaller-was-it-better-90i) | – | 4 |
| 4 | [The Third Cup: You Don't Have to Fly That High](https://dev.to/thethirdcup/the-third-cup-you-dont-have-to-fly-that-high-3ehd) | – | 36 |
| 5 | [I Know It's You, But I Can't Prove It](https://dev.to/codingwithjiro/i-know-its-you-but-i-cant-prove-it-39i2) | – | 4 |
| 6 | [Stop AI Agents Acting on Bluffs? A Strands Decider 2B Tool Gate Test](https://dev.to/aws-builders/stop-ai-agents-acting-on-bluffs-a-strands-decider-2b-tool-gate-test-5004) | – | 10 |
| 7 | [Part 7: What Reading the Code Could Never Find](https://dev.to/ndcodes/part-7-what-reading-the-code-could-never-find-8c1) | – | 0 |
| 8 | [A Year of Hacking: a Cloudinary Hackathon Retrospective](https://dev.to/cloudinary/a-year-of-hacking-a-cloudinary-hackathon-retrospective-3odm) | – | 2 |
| 9 | [I Built My First Multi-Agent System on AWS, and It Was Easier Than I Expected](https://dev.to/hemapriya_kanagala/i-built-my-first-multi-agent-system-on-aws-and-it-was-easier-than-i-expected-58c2) | – | 15 |
| 10 | [Are Blogs Still Worth Writing When Agents Do the Reading?](https://dev.to/amananandrai/are-blogs-still-worth-writing-when-agents-do-the-reading-4eg0) | – | 2 |

## StackOverflow hot 10

| # | Question | Tags |
|---|----------|------|
| 1 | [Copy text on image click](https://stackoverflow.com/questions/80018689/copy-text-on-image-click) | javascript, html, css |
| 2 | [Flutter AAB works with Internal App Sharing but crashes when installed from Google Play Closed Testing](https://stackoverflow.com/questions/80018680/flutter-aab-works-with-internal-app-sharing-but-crashes-when-installed-from-goog) | android, flutter, google-play, google-play-console |
| 3 | [Rust Glancer fails to initialize](https://stackoverflow.com/questions/80018687/rust-glancer-fails-to-initialize) | vs-code, rust, vscode-extensions, vscodium |
| 4 | [Why does the behaviour of the in operator/__contains__ method differ from manual equality checks?](https://stackoverflow.com/questions/80018665/why-does-the-behaviour-of-the-in-operator-contains-method-differ-from-manual) | python, list, numpy |
| 5 | [Overflow: auto doesn't show top part of image](https://stackoverflow.com/questions/80018677/overflow-auto-doesnt-show-top-part-of-image) | javascript, html, css |
| 6 | [Safe pattern to process multiple files in Awk](https://stackoverflow.com/questions/80018639/safe-pattern-to-process-multiple-files-in-awk) | bash, awk, posix |
| 7 | [Transforming batch of vector 4 float using simd](https://stackoverflow.com/questions/80018671/transforming-batch-of-vector-4-float-using-simd) | c, gcc, x86-64, simd, intrinsics |
| 8 | [Delphi Custom Control - Name assignment error at design time](https://stackoverflow.com/questions/80018684/delphi-custom-control-name-assignment-error-at-design-time) | delphi, custom-controls, design-time |
| 9 | [Spring Boot 4.2.0 circular dependency policy](https://stackoverflow.com/questions/80018672/spring-boot-4-2-0-circular-dependency-policy) | spring, spring-boot |
| 10 | [Only calling the framebuffer size callback when the user is done resizing the window?](https://stackoverflow.com/questions/80018652/only-calling-the-framebuffer-size-callback-when-the-user-is-done-resizing-the-wi) | c++, glfw, imgui |
