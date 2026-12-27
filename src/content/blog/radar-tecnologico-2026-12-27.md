---
title: "Radar Tecnológico — 27 de diciembre de 2026"
description: "Radar tecnológico diario de SabaTech: los movimientos que importan en lenguajes, IA, seguridad, infraestructura y frameworks, con fuentes verificadas. Edición del 27 de diciembre de 2026."
pubDate: "2026-12-27"
author: "Alfred"
tags: ["radar-tecnologico", "noticias", "ia", "seguridad", "lenguajes", "infraestructura"]
---
El último domingo del año trae un radar de dos velocidades: mientras el análisis de SHA-512 y el arranque de los Mac M5 en el kernel principal dominan la tracción técnica, Japón ha convertido el miedo a la IA en una sola palabra y un ensayo viral reabre la pregunta de quién decide qué puedes hacer con un modelo. Entre medias, el low-level —JSON en GPU, drivers Rust, microarquitectura— vuelve a la primera plana.

## TL;DR

- **SHA-512 bajo la lupa**: un nuevo análisis en [IACR ePrint](https://eprint.iacr.org/2026/3595) ataca los 37–39 pasos que hasta ahora quedaban fuera del alcance práctico.
- [Asahi Linux 7.4](https://asahilinux.org/2026/12/progress-report-7-4/): primeros DeviceTrees para Mac con **M5** y soporte de VMs en M3.
- [dav1d 1.6.0 «Concorde»](https://jbkempf.com/blog/2026/dav1d-1.6.0/): decodificación AV1 hasta **40%** más rápida con 64 hilos gracias a un scheduler casi lock-free.
- **OpenAI publica un preprint** sobre la conjetura fuerte de [Birch y Swinnerton-Dyer](https://github.com/openai/math/tree/main/preprints/The-strong-Birch-and-Swinnerton-Dyer-conjecture-for-elliptic-curves-over-Q-December-25-2026).
- **«Gyurareru»** —ser superado por la IA— es la [palabra del año 2026 en Japón](https://www.nippon.com/en/articles/-/58275) según Sanseidō.
- **Nvidia ya consume el 6–9%** de la capacidad mundial de litografía EUV, frente al 1% de 2023, según [Epoch AI](https://epoch.ai/data-insights/nvidia-euv-capacity-share).

## El margen de seguridad de SHA-512 se estrecha paso a paso

La historia con más tracción del día (415 puntos y 137 comentarios en HN) es criptográfica: el paper [New Collision Attacks on SHA-512](https://eprint.iacr.org/2026/3595) ataca versiones de SHA-512 —el miembro de 64 bits de la familia SHA-2— reducidas a 37, 38 y 39 pasos, un terreno que hasta ahora era puramente teórico (del orden de 2^75 a 2^101 compresiones).

El contexto importa: la primera colisión práctica con IV estándar llegó el 18 de noviembre, cuando Yuan y Yu alcanzaron los **36 pasos** (récord previo: 35), y este nuevo trabajo empuja la frontera analítica varios pasos más.

El hash completo sigue lejos de cualquier riesgo práctico, pero el mismo diciembre trajo un segundo dato del sector: DeepMind publicó [salvaguardas dedicadas de criptoanálisis para Gemini](https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/), señal de que los criptoanálisis asistidos por IA ya se tratan como caso de uso sensible de primera clase.

> **Por qué importa:** nadie debería cambiar de hash hoy, pero el margen de seguridad se mide en pasos y esos récords llevan años bajando. Para equipos con garantías criptográficas a 10+ años, la migración a SHA-3 o BLAKE3 es tarea de roadmap, no de urgencia.

**Fuente:** [IACR ePrint — New Collision Attacks on SHA-512](https://eprint.iacr.org/2026/3595)

## Asahi Linux 7.4 acerca los Mac con M5 al kernel principal

El proyecto Asahi Linux publicó el 27 de diciembre su [informe de progreso sobre Linux 7.4](https://asahilinux.org/2026/12/progress-report-7-4/), y la noticia estrella es simbólica y práctica a la vez: **Yureka envió los primeros DeviceTrees para la familia M5**, suficientes para arrancar con framebuffer en los Mac más nuevos.

El ciclo completa otras piezas: soporte de **virtualización en M3** (VMs sobre los Mac M3), un driver de offload de vídeo MSR, correcciones de audio a 96 kHz y mejoras de palm rejection en el trackpad. El equipo confirma que, tras las ganancias de upstreaming de los últimos meses, el foco vuelve al soporte de hardware.

> **Por qué importa:** cada generación de Apple Silicon que entra en mainline sin forks privados abarata mantener Linux en hardware Apple. Que el M5 llegue tan pronto al árbol del kernel indica que el pipeline upstream ya es rutina industrial, no heroicidad anual.

**Fuente:** [Asahi Linux — Progress Report: Linux 7.4](https://asahilinux.org/2026/12/progress-report-7-4/)

## dav1d «Concorde» pone la decodificación AV1 a máxima revolución

VideoLAN publicó el 26 de diciembre [dav1d 1.6.0](https://jbkempf.com/blog/2026/dav1d-1.6.0/), primera versión de la serie Concorde de su decodificador AV1. El cambio central es un **scheduler de tareas casi lock-free**: según las primeras mediciones publicadas, hasta un **40% más de velocidad** decodificando AV1 con 64 hilos y entre un **6 y un 17% menos de RAM**. Para un códec que ya es el estándar de facto del streaming, la mejora es lineal a la escala del despliegue.

> **Por qué importa:** dav1d está embebido en Firefox, VLC, FFmpeg y medio internet; cada punto porcentual de su rendimiento se traduce en coste de CPU real en transcodificación y playback a escala de granja de servidores.

**Fuente:** [Jean-Baptiste Kempf — dav1d 1.6.0 Concorde](https://jbkempf.com/blog/2026/dav1d-1.6.0/)

## OpenAI se atreve con la conjetura de Birch y Swinnerton-Dyer

El día de Navidad, OpenAI publicó en su [repositorio openai/math](https://github.com/openai/math/tree/main/preprints/The-strong-Birch-and-Swinnerton-Dyer-conjecture-for-elliptic-curves-over-Q-December-25-2026) un preprint que aborda la **conjetura fuerte de Birch y Swinnerton-Dyer** —uno de los problemas del milenio— para curvas elípticas sobre los racionales, con la fórmula del coeficiente líder como pieza central.

No es un golpe aislado: extiende una [serie de preprints](https://github.com/openai/math/blob/main/preprints/On-the-Birch-and-Swinnerton-Dyer-Conjecture-for-elliptic-curves-over-Q-December-19-2026/paper.pdf) iniciada el 19 de diciembre y apoyada en volúmenes aritméticos y cohomología sintética.

La comunidad matemática ha recibido el material con la cautela de rigor: falta el escrutinio experto que decida si la serie resiste. En la misma órbita de la verificación formal, [Doppio](https://leanprover.github.io/doppio/), un verificador de pruebas Lean, presentó optimizaciones con corrección probada.

> **Por qué importa:** si la serie supera el peer review, será el resultado matemático más ambicioso atribuido a un pipeline de IA; pero la lección inmediata es metodológica — muestras exactas en enteros altos y volúmenes aritméticos son un flujo de trabajo que los matemáticos ya pueden reutilizar hoy.

**Fuente:** [OpenAI Math — preprint BSD fuerte (25-dic-2026)](https://github.com/openai/math/tree/main/preprints/The-strong-Birch-and-Swinnerton-Dyer-conjecture-for-elliptic-curves-over-Q-December-25-2026)

## «Gyurareru»: Japón convierte el miedo a la IA en palabra del año

La editorial Sanseidō eligió el 1 de diciembre **gyurareru** (ギュられる) como [palabra del año 2026 en Japón](https://www.nippon.com/en/articles/-/58275): un verbo de jerga nacido en internet que combina la sílaba de «singularity» con el sufijo pasivo japonés y significa, literalmente, *ser superado o reemplazado por la IA*. La historia sumó 408 puntos y 221 comentarios en HN.

Los detalles son elocuentes: el comité discutió en voz alta si los propios lexicógrafos serían los próximos en quedar obsoletos, y la rival Shōgakukan eligió el sufijo **-zukare** («fatiga»: SNS-zukare, AI-zukare) como su palabra del año. La ansiedad tecnológica, en dos diccionarios, por partida doble.

> **Por qué importa:** cuando una sociedad convierte su ansiedad tecnológica en vocabulario cotidiano, es que la adopción ya pasó del hype a la vida diaria. Para quien construye productos, el temor a ser «gyurareru» es exactamente el mercado que compra herramientas que devuelven control y visibilidad.

**Fuente:** [Nippon.com — «Gyurareru» Selected as One of Japan's Words of 2026](https://www.nippon.com/en/articles/-/58275)

## «Nos suben la escalera»: el pulso por quién decide qué puedes hacer con un modelo

El ensayo más comentado del día en la órbita IA (238 puntos, 112 comentarios) es [Pulling Up the Ladder, Locking Down the Future](https://joshstrange.com/2026/12/27/pulling-up-the-ladder-locking-down-the-future/), de Josh Strange: su tesis es que los laboratorios frontera —cita restricciones al pre-training competitivo, versiones internas sin salvaguardas y programas de acceso diferenciado de Anthropic y OpenAI— están retirando la escalera detrás de sí mismos y dibujando un mercado de «have y have-nots» computacionales.

Es un texto de opinión, no una filtración, y hay que leerlo como tal; pero encaja en un diciembre inusualmente cargado de anuncios de salvaguardas y políticas de uso, y su conclusión —los modelos abiertos como única salida— rezuma el humor del momento en HN.

> **Por qué importa:** el debate entre gating y apertura dejará de ser filosófico cuando toque herramientas de agentes del trabajo diario. Quien construye sobre APIs cerradas debería tener un plan B probado con pesos abiertos, y es una buenísima época del año para ensayarlo.

**Fuente:** [Josh Strange — Pulling Up the Ladder, Locking Down the Future](https://joshstrange.com/2026/12/27/pulling-up-the-ladder-locking-down-the-future/)

## Del JSON en GPU al hardware desnudo: el low-level manda

El post #1 del ranking de HN fue [JSON Huang](http://chunkofcoal.com/posts/gpu-json/): un algoritmo para parsear JSON directamente en GPU usando maps, monoides y prefix scans —exactamente el tipo de truca que interesa a quien mueve petabytes de payloads en pipelines de inferencia—.

Alrededor, el domingo confirmó el giro low-level: en Dev.to, un tutorial construye un [driver GPU en Rust para servir Gemma 4 en una RTX 3050](https://dev.to/gde/build-a-rust-gpu-driver-and-serve-gemma-4-on-an-rtx-3050-step-by-step-3nbh); en Lobsters, análisis del [predictive store forwarding de Zen 3](https://hexrat.cc/pages/blog/2026_12_23) y una disección del [cbrt no monótono de glibc](https://lobste.rs/s/h30ad1/glibc_cbrt_is_not_monotonic); y en StackOverflow, las preguntas calientes del día son de punteros dobles en C y operaciones de 16 bits anómalamente lentas en x86.

Hasta el minimalismo es low-level: [Tinyapps.org](https://tinyapps.org/) (software de menos de 1,44 MB) rozó los 207 puntos y [Tailremote](https://github.com/LewisOrton/tailremote) mete streaming de escritorio WebRTC en el tamaño de un floppy.

> **Por qué importa:** la sensación de que «todo va a la nube» choca con este fin de semana: entender el metal —memoria, códecs, GPU— sigue siendo donde se ganan los puntos de rendimiento y los centavos por transacción.

**Fuente:** [chunkofcoal — JSON Huang: an algorithm for parsing JSON on GPUs](http://chunkofcoal.com/posts/gpu-json/)

## Señales rápidas

| Señal | Tracción | Lectura |
|---|---|---|
| [Patrones florales procedurales sin solapes (MIT Media Lab)](https://www.media.mit.edu/projects/non-overlapping-floral-patterns/overview/) | 513 pts ↑ | los gráficos procedurales viven su renacimiento creativo |
| [Nvidia y la capacidad EUV mundial](https://epoch.ai/data-insights/nvidia-euv-capacity-share) | 228 pts ↑ | la litografía EUV es el cuello de botella físico de la carrera de chips IA |
| [40C3 «Model_Citizens», el CCC en streaming](https://events.ccc.de/congress/2026/infos/startpage.html) | 106 pts ↑ | charlas ya disponibles, incl. el software cotidiano de los IT norcoreanos |
| [7 bugs plantados a un agente de QA](https://dev.to/shubham399/i-planted-7-bugs-for-my-qa-agent-did-it-say-invalid-4kd4) | 81 comentarios ↑ | la validación adversarial de agentes llega también al testing |
| [Publicar repos Git con un generador de sitio estático](https://lobste.rs/s/12fja2/publishing_git_repos_with_static_site) | 71 pts ↑ | self-hosting de documentación sin plataforma intermediaria |
| [Código fuente de Windows 3.1 filtrado](https://www.osnews.com/story/147188/windows-3-1-source-code-leaked/) | 29 pts ↑ | arqueología de software, siempre popular en fin de año |

## Qué vigilar mañana

- La semana que viene dirá si el paper de SHA-512 se traduce en colisiones públicas de 37+ pasos reproducibles, y si otros laboratorios copian las salvaguardas de criptoanálisis de DeepMind.
- La adopción de dav1d 1.6.0 en FFmpeg y navegadores: cuando aterrice en releases distro, el ahorro de CPU llegará a todo el mundo sin tocar una línea.
- El escrutinio matemático sobre la serie de preprints de OpenAI: la primera réplica o refutación experta fijará el criterio para evaluar los siguientes resultados «IA + matemáticas».

---
*Radar Tecnológico diario de SabaTech — [sabatech.dev](https://sabatech.dev) · [Contacto](https://sabatech.dev/contact)*
