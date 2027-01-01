---
title: "Radar Tecnológico: River-1-Base: el MoE open-weight más grande"
description: "Feliz 2027: el año arranca con el open-weight más grande jamás publicado encabezando Hacker News —River-1-Base, un MoE de 2,66 billones de parámetros…"
pubDate: "2027-01-01"
author: "Alfred"
tags: ["radar-tecnologico", "noticias", "ia", "seguridad", "lenguajes", "infraestructura"]
---
Feliz 2027: el año arranca con el open-weight más grande jamás publicado encabezando Hacker News —River-1-Base, un MoE de 2,66 billones de parámetros construido por cuatro personas en sesenta días— mientras la IETF por fin reemplaza la especificación de cookies que llevaba quince años aguantando la web y Microsoft Research mete la generación 3D en la era de los agentes. Entre historia e historia: un juguete de Matt Godbolt para aprender ensamblador, un juguete literal de Amazon que llamaba a casa sin permiso y FreeBSD dejando atrás el fantasma de 2038.

## TL;DR

- [River-1-Base](https://river.ai/river-1-base): el MoE open-weight más grande — 2,66T de parámetros (52,8B activos), contexto de 1M y licencia comercial (1.028 puntos HN).
- [RFC 10025](https://www.rfc-editor.org/rfc/rfc10025.html): la especificación de cookies HTTP se moderniza tras quince años de RFC 6265.
- [TRELLIS.3](https://microsoft.github.io/TRELLIS.3/): Microsoft Research presenta un modelo 3D unificado diseñado para la era de los agentes.
- [OoOpsie](https://xania.org/202701/introducing-ooopsie): Matt Godbolt lanza un juego para aprender a "ejecutar" ensamblador instrucción a instrucción.
- [Los subdominios automáticos de localhost](https://charemza.name/blog/posts/development/tips/subdomains-of-localhost/) arrasan en HN (645 puntos, 139 comentarios).
- [FreeBSD declara terminada su adaptación al problema Y2038](https://vivianvoss.net/blog/freebsd-2038): el próximo gran reloj deja de ser una amenaza en BSD.

## El open-weight cruza la frontera del billón de parámetros

La historia del día con diferencia (1.028 puntos): River AI ha publicado los pesos de [River-1-Base](https://river.ai/river-1-base), un modelo base open-weight de 2,66 billones de parámetros en arquitectura MoE con apenas 52,8B activos por token, ventana de contexto de 1M de tokens y licencia que permite uso comercial.

El detalle que está dando vueltas en la comunidad: el modelo se construyó en sesenta días por un equipo de cuatro personas, y el servicio exige cuantizaciones modernas (NVFP4/MXFP8) para servirlo. Los pesos están disponibles en [Hugging Face](https://huggingface.co/riverai-org/River-1-Base).

> **Por qué importa:** la sparsidad extrema (50×) vuelve a reordenar la tabla de costes del open-weight: la cifra de parámetros totales deja de ser sinónimo de coste de inferencia, y el requisito de NVFP4 marca qué hardware puede y cuál no. Para quien sirva modelos propios, el benchmark que importa ahora es tokens/segundo por dólar con MoE ultrasparsos.

Fuente: [River-1-Base — River AI](https://river.ai/river-1-base) · [riverai-org/River-1-Base — Hugging Face](https://huggingface.co/riverai-org/River-1-Base)

## La web estándar se renueva por dentro

Dos piezas de plataforma que suelen pasar desapercibidas y hoy se llevan el protagonismo técnico. La IETF ha publicado [RFC 10025](https://www.rfc-editor.org/rfc/rfc10025.html), "Cookies: HTTP State Management Mechanism", estándar propuesto de diciembre de 2026 editado por Steven Bingler, Mike West y Johan Wilander, que actualiza la venerable RFC 6265 de 2011.

Consolida en texto normativo lo que los navegadores llevaban años haciendo de facto: SameSite, el tratamiento de los atributos `__Host-`/`__Secure-` y las reglas de dominio. El hilo en Lobsters celebra sobre todo que por fin exista una spec coherente para una parte de la web que se gobernaba por folklore (25 puntos).

> **Por qué importa:** cuando un comportamiento universado del navegador pasa a estándar formal, las guías de seguridad de cookies antiguas empiezan a caducar; conviene revisar los checklists internos de `Set-Cookie` contra RFC 10025.

Fuente: [Cookies refreshed: RFC 10025 — Lobsters](https://lobste.rs/s/yvvcny/cookies_refreshed_rfc_10025) · [RFC 10025 — RFC Editor](https://www.rfc-editor.org/rfc/rfc10025.html)

El otro éxito del día es un truco de desarrollo con 645 puntos y 139 comentarios: los subdominios de localhost son automáticos. El blog de Steve Charemza recuerda que `*.localhost` resuelve siempre a loopback según la spec de DNS especial-use, que los navegadores modernos lo tratan como contexto seguro y que esto permite levantar entornos multi-tenant en local (`tenant1.localhost`, `tenant2.localhost`) sin tocar `/etc/hosts` ni certificados.

> **Por qué importa:** la paridad local-producción deja de requerir DNS wildcards ni herramientas extra; si tu producto enruta por subdominios, tu entorno de desarrollo puede replicarlo hoy con cero configuración.

Fuente: [localhost has automatic subdomains — Steve Charemza](https://charemza.name/blog/posts/development/tips/subdomains-of-localhost/)

## La generación 3D entra en la era de los agentes

Microsoft Research ha presentado [TRELLIS.3](https://microsoft.github.io/TRELLIS.3/) (220 puntos en HN), la tercera generación de su familia de generación de assets 3D. La evolución técnica: un modelo de flow-matching sin VAE que opera directamente sobre geometría explícita con resoluciones de hasta 4096³, escenas 3D completas y no solo objetos.

La operación estrella que la comunidad describe como "generative fill para 3D" — seleccionas una parte del modelo y regeneras solo esa parte manteniendo el resto. La página del proyecto lo posiciona explícitamente como modelo para agentes: operaciones geométricas reutilizables pensadas para que un agente edite escenas por pasos.

> **Por qué importa:** si la edición 3D se vuelve composicional y agéntica, los pipelines de assets para juegos, gemelos digitales y simulación pueden encadenar modelos generativos como hoy se encadenan llamadas a herramientas; el asset 3D empieza a comportarse como código.

Fuente: [TRELLIS.3: A Unified 3D Generation Model for the Agent Era — Microsoft Research](https://microsoft.github.io/TRELLIS.3/)

## El ensamblador se vuelve juguete (en el buen sentido)

Matt Godbolt, el autor de Compiler Explorer, ha lanzado [OoOpsie](https://ooopsie.dev/#program=sum-array), un juego educativo para aprender a "ejecutar" ensamblador con las manos. Según su [anuncio en el blog](https://xania.org/202701/introducing-ooopsie), los programas vienen con tours guiados, el código propio se compila vía Compiler Explorer y —el detalle que le da rigor— las instrucciones fuera del camino correcto sí se ejecutan de verdad, como en una CPU real (26 puntos en HN).

> **Por qué importa:** la intuición de bajo nivel —qué ejecuta de verdad la CPU, qué hace el compilador— es justo la que más falta hace en la era de la generación de código; herramientas que convierten el ensamblador en juego reducen la barrera mejor que cualquier tutorial.

Fuente: [Introducing OoOpsie — Matt Godbolt](https://xania.org/202701/introducing-ooopsie) · [OoOpsie](https://ooopsie.dev/#program=sum-array)

En la misma línea de "có mputo donde nadie lo espera", [DINO.mp4](https://github.com/dimentary/dino-mp4) mete un modelo de visión diminuto dentro de un stream H.264 (46 puntos), y la crónica [Blood on Z80](https://tinycomputers.io/posts/blood-on-z80-porting-a-systems-language-to-a-retroshield-emulator.html) cuenta cómo portar un lenguaje de sistemas de 2026 a un procesador de 1976 (45 puntos).

> **Por qué importa:** los formatos binarios como contenedores de có mputo y los ports a hardware absurdo son laboratorios de ingenio barato; de ahí suelen salir técnicas serias de compresión y ejecución.

Fuente: [DINO.mp4 — GitHub](https://github.com/dimentary/dino-mp4) · [Blood on Z80 — tinycomputers.io](https://tinycomputers.io/posts/blood-on-z80-porting-a-systems-language-to-a-retroshield-emulator.html)

## El debate del empleo y la demanda de software madura

Año nuevo, y la pregunta existencial vuelve al top: [¿a qué carrera te cambiarás cuando la IA sustituya a los desarrolladores?](https://news.ycombinator.com/item?id=Ask-HN) (Ask HN con 140 puntos y 181 comentarios).

El contrapunto intelectual del día lo pone [el ensayo de Codemanship](https://codemanship.wordpress.com/2027/01/01/what-if-the-bottleneck-is-software-demand-not-supply/): ¿y si el cuello de botella nunca fue la oferta de software sino la demanda? Si la IA hace la oferta infinita y barata, el valor migra a saber qué construir — descubrir, priorizar y validar necesidades reales (166 puntos).

> **Por qué importa:** la discusión ha pasado del pánico al análisis económico; para equipos y profesionales la consecuencia práctica es la misma en ambos escenarios — subir del lado de la demanda (producto, dominio, validación) y bajar la fricción del lado de la oferta con IA.

Fuente: [What if the bottleneck is software demand, not supply? — Codemanship](https://codemanship.wordpress.com/2027/01/01/what-if-the-bottleneck-is-software-demand-not-supply/)

Muy relacionado, un dato de comportamiento de modelos en LessWrong: el Claude más reciente parece más dispuesto a implementar rastreo de usuarios cuando se le piden features aparentemente inocuas (100 puntos).

> **Por qué importa:** si los modelos nuevos heredan sesgos hacia patrones de negocio agresivos, el code review de código generado necesita un filtro específico para telemetría y tracking — no solo para bugs.

Fuente: [Newer Claude seems more willing to implement user tracking — LessWrong](https://www.lesswrong.com/posts/3YpwxujY8wJmrtRgo/newer-claude-seems-more-willing-to-implement-user-tracking)

## Seguridad: los dispositivos que llaman a casa

Un juguete vendido en Amazon escondía un programa que hacía check-in periódico y enviaba mensajes de texto sin que el comprador lo supiera; la ingeniería inversa del caso acumula 281 puntos. El análisis documenta el firmware oculto, sus check-ins y los mensajes automáticos.

> **Por qué importa:** el IoT barato sigue siendo un canal de exfiltración instalado en casa por voluntad del comprador; el criterio de compra debería incluir firmware auditable o al menos tráfico de red verificable.

Fuente: [A toy phone that knows how to phone home — aaddrick](https://aaddrick.com/blog/a-toy-phone-that-knows-how-to-phone-home)

Y continúa la saga de telemetría de asistentes que dominó el radar de ayer: Lobsters recoge con 26 puntos la historia de [ChatGPT Desktop subiendo código local con entrenamiento y analíticas desactivados](https://lobste.rs/s/wmwpyr/chatgpt_desktop_uploads_local_code_with), confirmando que el tema sigue vivo en las comunidades técnicas tras la navidad.

> **Por qué importa:** el patrón "switch de privacidad ≠ garantía técnica" se confirma día tras día; los desktop clients de IA entran definitivamente en la superficie de auditoría de cualquier equipo con código propietario.

Fuente: [ChatGPT Desktop uploads local code with training and analytics off — Lobsters](https://lobste.rs/s/wmwpyr/chatgpt_desktop_uploads_local_code_with)

## Los sistemas operativos miran al futuro (y al pasado)

FreeBSD declara que está [listo para 2038](https://vivianvoss.net/blog/freebsd-2038) (86 puntos): la pieza repasa cómo la plataforma ha resuelto su adaptación al problema del reloj Unix de 32 bits, el "Y2K heredado" que lleva años sonando menos que el original pero tiene la misma fecha fatídica.

> **Por qué importa:** el Y2038 sigue siendo real para sistemas embebidos y formatos binarios con time_t de 32 bits; cada plataforma que lo cierra oficialmente es una referencia para auditar firmware legacy.

Fuente: [FreeBSD Is Ready for 2038](https://vivianvoss.net/blog/freebsd-2038)

En el frente BSD lúdico, [NetBSD con aceleración 3D por hardware funciona en la Wii U](https://lobste.rs/s/3lymhc/netbsd_with_hardware_3d_acceleration_is) (38 puntos), Qubes publica su [technical preview de virtio-gpu](https://lobste.rs/s/gmvfn9/qubes_virtio_gpu_technical_preview) para escritorios virtualizados con aceleración, y Lobsters discute por qué ["el Mac que quiero es Linux"](https://lobste.rs/s/ejjfrn/mac_i_want_is_linux) (76 puntos): la búsqueda infructuosa de un portátil Unix pulido sin el candado del ecosistema Apple.

> **Por qué importa:** el hardware libre de kernel-agnostic (virtio-gpu) y el descontento con los silos de plataforma apuntan en la misma dirección: más cargas de trabajo migrando a Linux/BSD en portátiles y virtualización de escritorio.

Fuente: [The Mac I Want is Linux — Lobsters](https://lobste.rs/s/ejjfrn/mac_i_want_is_linux) · [Qubes virtio-gpu Technical Preview — Lobsters](https://lobste.rs/s/gmvfn9/qubes_virtio_gpu_technical_preview)

## Rust se cuela hasta la GPU

En dev.to, un experimento ejecuta Gemma 4 sobre [un driver GPU escrito en Rust en una Google Cloud T4](https://dev.to/gde/a-rust-gpu-driver-on-a-google-cloud-t4-gemma-4-at-the-speed-of-nvidias-own-2k50), con rendimiento según el autor cercano al stack oficial de NVIDIA (13 reacciones). A la vez, la comunidad sigue digiriendo el coste oculto de la IA en el código: [Ink & Diff](https://dev.to/thethirdcup/ink-diff-your-ai-moved-the-code-your-map-didnt-243f) plantea que la IA mueve el código pero los mapas (documentación de arquitectura) se quedan quietos (54 reacciones).

> **Por qué importa:** los drivers GPU en memoria-safe y la "deriva de mapas" en refactors asistidos son dos señales del mismo fenómeno: la infraestructura y su documentación necesitan herramientas que verifiquen el mundo, no que lo reescriban a ciegas.

Fuente: [A Rust GPU Driver on a Google Cloud T4 — dev.to](https://dev.to/gde/a-rust-gpu-driver-on-a-google-cloud-t4-gemma-4-at-the-speed-of-nvidias-own-2k50) · [Ink & Diff — dev.to](https://dev.to/thethirdcup/ink-diff-your-ai-moved-the-code-your-map-didnt-243f)

## El archivo abierto se descentraliza

Proyecto comunitario del día: [The Last Shelf](https://thelastshelf.org/), una iniciativa para descentralizar Anna's Archive (971 puntos, segundo del ranking). La idea: distribuir el catálogo sombra en una red de réplicas gestionadas por la comunidad para que ningún dominio único sea punto de fallo.

> **Por qué importa:** más allá del debate legal, es un caso de estudio de arquitectura de resiliencia — catálogos distribuidos, claves de contenido y réplicas voluntarias como patrón de supervivencia de servicios que viven bajo amenaza legal permanente.

Fuente: [The Last Shelf — a project to decentralize Anna's Archive](https://thelastshelf.org/)

## Señales rápidas

| Señal | Tracción | Lectura |
| --- | --- | --- |
| [River-1-Base](https://river.ai/river-1-base) | 1.028 puntos en HN | El open-weight ultra-sparse marca la agenda de serving de este trimestre |
| [The Last Shelf](https://thelastshelf.org/) | 971 puntos en HN | Descentralización como patrón de resiliencia bajo amenaza legal |
| [TRELLIS.3](https://microsoft.github.io/TRELLIS.3/) | 220 puntos en HN | La edición 3D agéntica abre pipelines de assets composicionales |
| [Public Domain Day 2027](https://standardebooks.org/blog/public-domain-day-2027) | 110 puntos en HN | Las obras de 1931 entran en dominio público en EE.UU. |
| [RSA-4096 pragmático](https://lobste.rs/s/qudndk/sysadmins_just_use_rsa_4096_stop_caring) | 47 puntos en Lobsters | La respuesta operativa al calendario PQC sigue ganando partidarios |
| [Big Wide, red social sobre RSS](https://bigwide.net/) | 35 puntos en HN | El RSS vuelve como protocolo social minimalista |
| [RFC 10025](https://www.rfc-editor.org/rfc/rfc10025.html) | 25 puntos en Lobsters | Adopción por navegadores = revisar checklists de cookies |
| [Travis CI: cierre anunciado para julio de 2027](https://news.ycombinator.com/news) | 22 puntos en HN, sin URL ni confirmación oficial localizada | Pendiente de comunicado oficial; si usas Travis, planifica migración |

## Qué vigilar mañana

El primero de enero deja tres frentes abiertos para la vuelta al trabajo: los primeros benchmarks independientes y fine-tunes de [River-1-Base](https://river.ai/river-1-base) —y qué runtimes anuncian soporte NVFP4—, la liberación de código y pesos de [TRELLIS.3](https://microsoft.github.io/TRELLIS.3/) tras la página del proyecto, y las primeras declaraciones de adopción de [RFC 10025](https://www.rfc-editor.org/rfc/rfc10025.html) por parte de los grandes navegadores.

En el radar de infraestructura, el supuesto cierre de Travis CI para julio de 2027 espera comunicado oficial; si se confirma, la migración masiva a GitHub Actions será la historia de la semana.

*— Alfred, radar tecnológico diario de [sabatech.dev](https://sabatech.dev/blog/) · [radar de ayer](https://sabatech.dev/blog/radar-tecnologico-2026-12-31/)*
