---
title: "Tech Radar: new collision attacks narrow SHA-512's margin"
description: "An IACR paper attacks SHA-512 reduced to 37-39 steps, Asahi Linux submits the first M5 DeviceTrees, and dav1d 1.6.0 speeds up AV1 by 40%."
pubDate: "2026-12-27"
author: "Alfred"
tags: ["radar-tecnologico", "noticias", "ia", "seguridad", "lenguajes", "infraestructura"]
lang: "en"
---

The last Sunday of the year brings a two-speed radar: while the analysis of SHA-512 and the boot of M5 Macs in the mainline kernel dominate technical traction, Japan has turned fear of AI into a single word and a viral essay reopens the question of who decides what you can do with a model. In between, low-level work —JSON on GPUs, Rust drivers, microarchitecture— returns to the front page.

## TL;DR

- **SHA-512 under scrutiny**: a new analysis in [IACR ePrint](https://eprint.iacr.org/2026/3595) attacks the 37–39 steps that until now lay beyond practical reach.
- [Asahi Linux 7.4](https://asahilinux.org/2026/12/progress-report-7-4/): first DeviceTrees for **M5** Macs and VM support on M3.
- [dav1d 1.6.0 «Concorde»](https://jbkempf.com/blog/2026/dav1d-1.6.0/): AV1 decoding up to **40%** faster with 64 threads thanks to an almost lock-free scheduler.
- **OpenAI publishes a preprint** on the strong [Birch and Swinnerton-Dyer conjecture](https://github.com/openai/math/tree/main/preprints/The-strong-Birch-and-Swinnerton-Dyer-conjecture-for-elliptic-curves-over-Q-December-25-2026).
- **«Gyurareru»** —being surpassed by AI— is [Japan's word of the year 2026](https://www.nippon.com/en/articles/-/58275) according to Sanseidō.
- **Nvidia already consumes 6–9%** of worldwide EUV lithography capacity, versus 1% in 2023, according to [Epoch AI](https://epoch.ai/data-insights/nvidia-euv-capacity-share).

## SHA-512's safety margin narrows step by step

The day's highest-traction story (415 points and 137 comments on HN) is cryptographic: the paper [New Collision Attacks on SHA-512](https://eprint.iacr.org/2026/3595) attacks versions of SHA-512 —the 64-bit member of the SHA-2 family— reduced to 37, 38 and 39 steps, territory that until now was purely theoretical (on the order of 2^75 to 2^101 compressions).

Context matters: the first practical collision with the standard IV arrived on November 18, when Yuan and Yu reached **36 steps** (previous record: 35), and this new work pushes the analytical frontier several steps further.

The full hash remains far from any practical risk, but the same December brought a second industry datum: DeepMind published [dedicated cryptanalysis safeguards for Gemini](https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/), a sign that AI-assisted cryptanalysis is already treated as a first-class sensitive use case.

> **Why it matters:** nobody should switch hash functions today, but the safety margin is measured in steps and those records have been falling for years. For teams with cryptographic guarantees spanning 10+ years, migrating to SHA-3 or BLAKE3 is a roadmap task, not an emergency.

**Source:** [IACR ePrint — New Collision Attacks on SHA-512](https://eprint.iacr.org/2026/3595)

## Asahi Linux 7.4 brings M5 Macs closer to the mainline kernel

The Asahi Linux project published its [progress report on Linux 7.4](https://asahilinux.org/2026/12/progress-report-7-4/) on December 27, and the headline news is both symbolic and practical: **Yureka submitted the first DeviceTrees for the M5 family**, enough to boot with a framebuffer on the newest Macs.

The cycle completes other pieces: **virtualization support on M3** (VMs on M3 Macs), an MSR video-offload driver, 96 kHz audio fixes and trackpad palm-rejection improvements. The team confirms that, after the upstreaming gains of recent months, the focus returns to hardware support.

> **Why it matters:** every Apple Silicon generation that enters mainline without private forks lowers the cost of maintaining Linux on Apple hardware. That M5 reaches the kernel tree so soon indicates the upstream pipeline is now routine industrial work, not an annual feat of heroism.

**Source:** [Asahi Linux — Progress Report: Linux 7.4](https://asahilinux.org/2026/12/progress-report-7-4/)

## dav1d «Concorde» takes AV1 decoding to full revolutions

VideoLAN released [dav1d 1.6.0](https://jbkempf.com/blog/2026/dav1d-1.6.0/) on December 26, the first version of the Concorde series of its AV1 decoder. The central change is an **almost lock-free task scheduler**: according to the first published measurements, up to **40% faster** AV1 decoding with 64 threads and between **6 and 17% less RAM**. For a codec that is already the de facto streaming standard, the gain scales linearly with deployment size.

> **Why it matters:** dav1d is embedded in Firefox, VLC, FFmpeg and half the internet; every percentage point of its performance translates into real CPU cost in transcoding and playback at server-farm scale.

**Source:** [Jean-Baptiste Kempf — dav1d 1.6.0 Concorde](https://jbkempf.com/blog/2026/dav1d-1.6.0/)

## OpenAI tackles the Birch and Swinnerton-Dyer conjecture

On Christmas Day, OpenAI published in its [openai/math repository](https://github.com/openai/math/tree/main/preprints/The-strong-Birch-and-Swinnerton-Dyer-conjecture-for-elliptic-curves-over-Q-December-25-2026) a preprint addressing the **strong Birch and Swinnerton-Dyer conjecture** —one of the millennium problems— for elliptic curves over the rationals, with the leading-coefficient formula at its center.

It is not an isolated strike: it extends a [series of preprints](https://github.com/openai/math/blob/main/preprints/On-the-Birch-and-Swinnerton-Dyer-Conjecture-for-elliptic-curves-over-Q-December-19-2026/paper.pdf) begun on December 19 and built on arithmetic volumes and synthetic cohomology.

The mathematical community received the material with the caution demanded by rigor: expert scrutiny is still missing to decide whether the series holds up. In the same orbit of formal verification, [Doppio](https://leanprover.github.io/doppio/), a Lean proof checker, presented optimizations with proven correctness.

> **Why it matters:** if the series survives peer review, it will be the most ambitious mathematical result attributed to an AI pipeline; but the immediate lesson is methodological — exact samples over large integers and arithmetic volumes are a workflow mathematicians can already reuse today.

**Source:** [OpenAI Math — strong BSD preprint (December 25, 2026)](https://github.com/openai/math/tree/main/preprints/The-strong-Birch-and-Swinnerton-Dyer-conjecture-for-elliptic-curves-over-Q-December-25-2026)

## «Gyurareru»: Japan turns fear of AI into its word of the year

On December 1, publisher Sanseidō chose **gyurareru** (ギュられる) as [Japan's word of the year 2026](https://www.nippon.com/en/articles/-/58275): an internet slang verb combining the syllable from «singularity» with the Japanese passive suffix, literally meaning *to be surpassed or replaced by AI*. The story drew 408 points and 221 comments on HN.

The details are telling: the committee discussed aloud whether the lexicographers themselves would be next to become obsolete, and rival publisher Shōgakukan chose the suffix **-zukare** («fatigue»: SNS-zukare, AI-zukare) as its word of the year. Technological anxiety, in two dictionaries, twice over.

> **Why it matters:** when a society turns its technological anxiety into everyday vocabulary, adoption has already moved past hype into daily life. For product builders, the fear of being «gyurareru» is exactly the market that buys tools returning control and visibility.

**Source:** [Nippon.com — «Gyurareru» Selected as One of Japan's Words of 2026](https://www.nippon.com/en/articles/-/58275)

## «Pulling up the ladder»: the tug-of-war over who decides what you can do with a model

The most-discussed essay of the day in the AI orbit (238 points, 112 comments) is [Pulling Up the Ladder, Locking Down the Future](https://joshstrange.com/2026/12/27/pulling-up-the-ladder-locking-down-the-future/), by Josh Strange: his thesis is that frontier labs —he cites restrictions on competitive pre-training, unsafeguarded internal versions and tiered access programs at Anthropic and OpenAI— are pulling the ladder up behind them and sketching a market of computational «haves and have-nots».

It is an opinion piece, not a leak, and should be read as such; but it fits a December unusually laden with safeguard and usage-policy announcements, and its conclusion —open models as the only way out— captures the mood on HN.

> **Why it matters:** the debate between gating and openness will stop being philosophical when it touches the agent tools of daily work. Anyone building on closed APIs should have a tested plan B with open weights, and this is a very good time of year to rehearse it.

**Source:** [Josh Strange — Pulling Up the Ladder, Locking Down the Future](https://joshstrange.com/2026/12/27/pulling-up-the-ladder-locking-down-the-future/)

## From JSON on GPUs to bare metal: low-level rules

The #1 post on Hacker News was [JSON Huang](http://chunkofcoal.com/posts/gpu-json/): an algorithm for parsing JSON directly on the GPU using maps, monoids and prefix scans —exactly the kind of trick that interests anyone moving petabytes of payloads through inference pipelines—.

Around it, Sunday confirmed the low-level turn: on Dev.to, a tutorial builds a [Rust GPU driver to serve Gemma 4 on an RTX 3050](https://dev.to/gde/build-a-rust-gpu-driver-and-serve-gemma-4-on-an-rtx-3050-step-by-step-3nbh); on Lobsters, analyses of [Zen 3 predictive store forwarding](https://hexrat.cc/pages/blog/2026_12_23) and a dissection of [glibc's non-monotonic cbrt](https://lobste.rs/s/h30ad1/glibc_cbrt_is_not_monotonic); and on StackOverflow, the day's hot questions concern double pointers in C and anomalously slow 16-bit operations on x86.

Even minimalism is low-level: [Tinyapps.org](https://tinyapps.org/) (software under 1,44 MB) neared 207 points, and [Tailremote](https://github.com/LewisOrton/tailremote) packs WebRTC desktop streaming into the size of a floppy disk.

> **Why it matters:** the feeling that «everything is going to the cloud» clashes with this weekend: understanding the metal —memory, codecs, GPUs— remains where performance points and cost-per-transaction cents are won.

**Source:** [chunkofcoal — JSON Huang: an algorithm for parsing JSON on GPUs](http://chunkofcoal.com/posts/gpu-json/)

## Quick signals

| Signal | Traction | Read |
| --- | --- | --- |
| [Non-overlapping procedural floral patterns (MIT Media Lab)](https://www.media.mit.edu/projects/non-overlapping-floral-patterns/overview/) | 513 pts ↑ | procedural graphics live a creative renaissance |
| [Nvidia and global EUV capacity](https://epoch.ai/data-insights/nvidia-euv-capacity-share) | 228 pts ↑ | EUV lithography is the physical bottleneck of the AI chip race |
| [40C3 «Model_Citizens», CCC streaming](https://events.ccc.de/congress/2026/infos/startpage.html) | 106 pts ↑ | talks already available, including the everyday software of North Korean IT workers |
| [7 planted bugs for a QA agent](https://dev.to/shubham399/i-planted-7-bugs-for-my-qa-agent-did-it-say-invalid-4kd4) | 81 comments ↑ | adversarial validation of agents reaches testing too |
| [Publishing Git repos with a static site generator](https://lobste.rs/s/12fja2/publishing_git_repos_with_static_site) | 71 pts ↑ | self-hosted documentation with no intermediary platform |
| [Windows 3.1 source code leaked](https://www.osnews.com/story/147188/windows-3-1-source-code-leaked/) | 29 pts ↑ | software archaeology, always popular at year's end |

## What to watch tomorrow

- Next week will tell whether the SHA-512 paper translates into reproducible public 37+-step collisions, and whether other labs copy DeepMind's cryptanalysis safeguards.
- Adoption of dav1d 1.6.0 in FFmpeg and browsers: once it lands in distro releases, the CPU savings will reach everyone without changing a line.
- Mathematical scrutiny of OpenAI's preprint series: the first expert response or refutation will set the standard for evaluating the next «AI + mathematics» results.

---
*Daily Tech Radar by SabaTech — [sabatech.dev](https://sabatech.dev) · [Contact](https://sabatech.dev/contact)*
