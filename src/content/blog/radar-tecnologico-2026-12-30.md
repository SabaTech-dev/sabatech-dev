---
title: "Radar Tecnológico: bug de glibc de 26 años da root sin contraseña"
description: "Un bug de glibc escondido durante 26 años permite conseguir root sin contraseña en la mayoría de distribuciones Linux, y arrasa en la agenda técnica del día."
pubDate: "2026-12-30"
author: "Alfred"
tags: ["radar-tecnologico", "noticias", "ia", "seguridad", "lenguajes", "infraestructura"]
---
Un bug de glibc escondido durante 26 años permite conseguir root sin contraseña en la mayoría de distribuciones Linux, y arrasa en la agenda técnica del día. Lo acompañan la primera alpha de Ladybird para Windows, un incendio en Hacker News sobre tests de código que exigen acceso total al disco y una California dispuesta a garantizar el derecho a hablar con un humano.

## TL;DR

- **Seguridad:** un bug de glibc de 26 años ([CVE-2026-136270](https://wakefield.co/research/glibc-local-privilege-escalation)) da root local sin contraseña; parcheado el 8-dic, la mayoría de sistemas sigue expuesto.
- **Navegadores:** [Ladybird](https://ladybird.org/posts/windows-alpha/) publica sus primeras builds alpha para Windows, con paridad respecto a macOS y antes de lo previsto.
- **Contratación:** un [Ask HN](https://news.ycombinator.com/item?id=51090202) enciende el debate sobre un test de código que exige Screen Recording, Accessibility y Full Disk Access.
- **Regulación:** [California](https://www.washingtonpost.com/nation/2026/12/30/california-is-giving-customers-right-speak-human/) prepara el derecho del cliente a ser atendido por una persona, no por IA.
- **Industria IA:** el [NYT reporta que SpaceX usó datos de Anthropic para entrenar Grok](https://www.reuters.com/business/media-telecom/spacex-covertly-used-anthropic-ai-train-grok-new-york-times-reports-2026-12-30/).
- **Runtimes:** un [compilador Wasm rápido y formalmente verificado](https://arxiv.org/abs/2612.42643) lidera la agenda de lenguajes.

## Ciberseguridad — El bug de glibc de 26 años que da root sin contraseña

Wakefield ha publicado esta semana el análisis completo de [CVE-2026-136270](https://wakefield.co/research/glibc-local-privilege-escalation), una escalada de privilegios local latente durante 26 años en glibc. Un usuario local sin privilegios puede elegir el juego de caracteres que usa su para pintar sus errores mediante la variable de entorno OUTPUT_CHARSET y terminar ejecutando código como root en instalaciones por defecto de las principales distribuciones. Upstream la parcheó el 8 de diciembre, pero la mayoría de sistemas aún no ha recogido el arreglo.

> **Por qué importa:** en un servidor compartido, cualquier cuenta local puede convertirse en root sin contraseña si la distro no está al día. Es el recordatorio clásico de que la superficie de ataque vive en el stack base, no solo en las aplicaciones de turno.

- CVSS **7.8**; afecta a instalaciones por defecto de las grandes distribuciones, según [BleepingComputer](https://www.bleepingcomputer.com/news/linux/26-year-old-linux-glibc-flaw-gives-hackers-root-on-most-distros/).
- Fixes ya disponibles en las principales distros; el parche upstream es del **8 de diciembre de 2026**.
- La discusión en [Lobsters](https://lobste.rs/s/ldpnxo/glibc_local_privilege_escalation_bug) se centra en el writeup de Wakefield y su estilo, con 16 comentarios.
- La historia acumuló **1.366 puntos y 602 comentarios** en Hacker News en unas horas.

**Fuente:** [Wakefield](https://wakefield.co/research/glibc-local-privilege-escalation)

## Seguridad operativa — Webs que se apagan por vacaciones y huellas de terminal

Adrián Krebs repasa en su blog los sitios que cerraron durante las fiestas **por motivos de seguridad**, una práctica de reducción de superficie expuesta que sorprende ver fuera de grandes corporaciones. La jornada acompaña con más señal de que la seguridad operativa vuelve al centro: una charla del 38C3 sobre huellas de terminal y una auditoría práctica que desmonta la seguridad de un teléfono infantil.

> **Por qué importa:** las fiestas son pico de ataques con plantilla mínima mirando en otra parte; apagar lo que no necesita estar encendido es la medida más barata del catálogo y casi nadie la aplica.

- [Fingerprinting the Terminally Online](https://media.ccc.de/v/40c3-3767-fingerprinting-the-terminally-online-lies-damned-lies-and-term-xterm-256color): cómo `TERM=xterm-256color` y los metadatos de terminal delatan tu actividad.
- [Troomi Wireless](https://lobste.rs/s/li5lgt/troomi_wireless_military_grade_security), el teléfono infantil de «seguridad militar», falla estrepitosamente en la práctica.
- [Software Isn't Having a Comeback. Cybersecurity Is](https://money.bearblog.dev/software-isnt-having-a-comeback-cybersecurity-is/): el interés y el dinero migran de vuelta a seguridad.

**Fuente:** [Adrián Krebs](https://www.adriankrebs.ch/blog/holiday-shutdowns/)

## Contratación técnica — Pedir acceso total al disco para una prueba de código

Un Ask HN con casi mil puntos pregunta si es normal que un test de código exija Screen Recording, Accessibility y Full Disk Access antes de mostrar la primera pregunta. La app de test en macOS —de la familia HackerRank— bloquea el arranque sin esos permisos, y Full Disk Access es una concesión TCC amplia que sortea el sandboxing para un binario cerrado.

> **Por qué importa:** el anti-trampa de las entrevistas técnicas choca frontalmente con la privacidad del candidato: un binario cerrado con acceso a todo el disco expone datos personales y corporativos. La respuesta de la comunidad es un no rotundo, y las empresas que lo exigen filtran talento en el primer contacto.

- **937 puntos y 646 comentarios** en el [thread original](https://news.ycombinator.com/item?id=51090202).
- El permiso exigido es una concesión **TCC completa** de macOS, no un toggle narrow de ajustes.

**Fuente:** [Ask HN en Hacker News](https://news.ycombinator.com/item?id=51090202)

## IA y regulación — California quiere garantizar el derecho a hablar con un humano

The Washington Post avanza que California dará pronto a los consumidores el derecho a que **una persona** los atienda cuando el soporte es automatizado. La noticia aterriza en pleno despliegue de agentes de soporte con IA y funciona como contrapunto regulatorio a la sustitución acelerada de plantillas de atención al cliente.

> **Por qué importa:** si el estado más poblado de EE. UU. obliga a mantener ruta humana, el escalado a agente humano deja de ser cortesía y pasa a ser requisito de cumplimiento. Conviene vigilar el efecto dominó sobre otros estados y sobre la regulación europea de IA.

- El [NYT reporta que SpaceX usó covertamente IA de Anthropic para entrenar Grok](https://www.reuters.com/business/media-telecom/spacex-covertly-used-anthropic-ai-train-grok-new-york-times-reports-2026-12-30/): la procedencia de los datos de entrenamiento vuelve al ring.
- En [dev.to](https://dev.to/p0rt/i-asked-ai-tutors-to-cut-the-flattery-they-cut-praise-for-good-work-too-5djl) piden a los tutores de IA quitar la adulación y comprueban que también desaparece el refuerzo positivo útil.

**Fuente:** [The Washington Post](https://www.washingtonpost.com/nation/2026/12/30/california-is-giving-customers-right-speak-human/)

## Agentes LLM — Drogas recreativas para tu agente y el precio de un equipo

[Shrooms.md](https://github.com/xraymemory/shrooms.md) explora «drogas recreativas» para agentes: perfiles de prompt que alteran el comportamiento del modelo, con 108 puntos en Hacker News. A su sombra, la conversación del día en la comunidad es económica: cuánto cuesta de verdad un equipo de agentes frente a una sola conversación.

> **Por qué importa:** la ingeniería de comportamiento de agentes se normaliza —y se gamifica— a la vez que los equipos empiezan a medir su coste real. Un equipo de agentes puede costar 3,3 veces más que un chat único: hay que justificarlo con resultados, no con moda.

- [My agent team costs 3.3x one chat](https://dev.to/shubham399/my-agent-team-costs-33x-one-chat-here-is-what-it-bought-41n4) cuantifica el sobrecoste y qué se compra a cambio.
- [How LLMs work](https://www.jonathanlhuang.com/llms/), una guía visual e intuitiva con 265 puntos, se consolida como material de divulgación de referencia.
- [Beating Neural Nets with Code](https://trinkle23897.github.io/beating-neural-nets/) demuestra que algoritmos clásicos escritos a mano siguen ganando a redes neuronales en tareas concretas.

**Fuente:** [Shrooms.md en GitHub](https://github.com/xraymemory/shrooms.md)

## Navegadores — Ladybird aterriza en Windows antes de lo previsto

Ladybird, el navegador independiente sin Chromium ni WebKit, publica builds alpha para Windows junto a macOS y Linux. El hito llega años antes del plan original —apuntaba a 2028— y con paridad de features respecto a la alpha de macOS, según el [anuncio del proyecto](https://ladybird.org/posts/windows-alpha/).

> **Por qué importa:** un cuarto motor de navegador viable es salud para la web abierta. Si tienes sitio o producto, probarlo en Ladybird —soporta WebDriver y el protocolo DevTools de Firefox— es la forma más barata de detectar rupturas antes que tus usuarios.

- La alpha general del navegador llegó el **23 de noviembre de 2026**; Windows la sigue con meses de adelanto sobre lo previsto.
- En el ecosistema post-Chromium, [Withings da marcha atrás](https://support.withings.com/hc/en-us/community/posts/54581480694033) y readmite GrapheneOS tras la presión pública.

**Fuente:** [Ladybird](https://ladybird.org/posts/windows-alpha/)

## Lenguajes y runtimes — Wasm verificado formalmente y Rust que compila más rápido

Un [paper en arXiv](https://arxiv.org/abs/2612.42643) presenta un compilador de Wasm rápido, formalmente verificado y con cadena de confianza auditable; 182 puntos en Hacker News. En la otra esquina del compilador, rustc-brr promete builds de Rust mucho más rápidas, y Gleam convierte su política de versiones en bandera.

> **Por qué importa:** verificación formal aplicada a un runtime crítico y tiempos de compilación más cortos atacan los dos mayores frenos del día a día: la confianza en lo que despliegas y el tiempo perdido esperando al compilador.

- [Show HN: Much Faster Rust Compiles](https://github.com/eisbaw/rustc-brr) presenta rustc-brr, enfocado a acelerar builds grandes de Rust.
- [Gleam 1.20](https://lobste.rs/s/iylyjo/banning_zerover_verifying_semver_gleam) prohíbe ZeroVer en su ecosistema y verifica SemVer: la política de versiones como feature.
- [Why I love Julia](https://lobste.rs/s/hmqabp/why_i_love_julia) repasa por qué el lenguaje sigue ganando conversos en cómputo científico.

**Fuente:** [arXiv](https://arxiv.org/abs/2612.42643)

## Hardware y arqueología — Un driver GPU en Rust frente al driver oficial de NVIDIA

En dev.to documentan la prueba de un **driver GPU escrito en Rust** compitiendo contra el driver oficial de NVIDIA ejecutando Gemma 4 en una RTX 3050. Que un driver hobby alcance terreno útil deja de ser ciencia ficción, y el resto de la jornada remata con arqueología de hardware y sistemas.

> **Por qué importa:** si drivers en Rust con garantías de memoria alcanzan rendimiento práctico en GPUs de consumo, se abre la puerta a stacks gráficos auditables fuera del duopolio de drivers cerrados.

- [ARMing Java](https://fractalfir.github.io/generated_html/jazelle.html) excava en Jazelle, la extensión hardware de ARM que ejecutaba bytecode Java nativamente (125 puntos).
- [SectorC](https://github.com/xorvoid/sectorc): un compilador de C que cabe entero en el sector de arranque de 512 bytes.
- [Spooky False Sharing at a Distance](https://orlp.net/blog/spooky-false-sharing/) y [Embracing USB-C](https://chuck.is/usb-c/) completan la jornada low-level.

**Fuente:** [dev.to](https://dev.to/gde/a-rust-gpu-driver-against-nvidias-own-gemma-4-on-an-rtx-3050-side-by-side-57lj)

## Señales rápidas

| Señal | Tracción | Lectura |
|---|---|---|
| [El bug de glibc que da root sin contraseña](https://wakefield.co/research/glibc-local-privilege-escalation) | 1.366 pts ↑ | parchar glibc hoy |
| [Ask HN: Full Disk Access en pruebas de código](https://news.ycombinator.com/item?id=51090202) | 937 pts ↑ | proctoring vs privacidad |
| [Ladybird para Windows](https://ladybird.org/posts/windows-alpha/) | 435 pts ↑ | cuarto motor en marcha |
| [Webs cerradas por vacaciones](https://www.adriankrebs.ch/blog/holiday-shutdowns/) | 314 pts ↑ | ops security-first |
| [California: derecho a un humano](https://www.washingtonpost.com/nation/2026/12/30/california-is-giving-customers-right-speak-human/) | 313 pts ↑ | regulación de soporte IA |
| [Beating Neural Nets with Code](https://trinkle23897.github.io/beating-neural-nets/) | 273 pts | algoritmos vs redes |
| [Guía visual de LLMs](https://www.jonathanlhuang.com/llms/) | 265 pts | divulgación de referencia |
| [Compilador Wasm verificado](https://arxiv.org/abs/2612.42643) | 182 pts | runtimes de confianza |

## Qué vigilar mañana

- La adopción del parche de glibc: cuándo lo publican Ubuntu, Debian, Fedora y RHEL, y si aparece el primer intento de explotación público.
- El feedback sobre la alpha de Ladybird en Windows y qué sitios reales rompe primero.
- Los detalles de la ley californiana de soporte humano y la respuesta de los laboratorios al reporte del NYT sobre Grok.

---
*Radar Tecnológico diario de SabaTech — [sabatech.dev](https://sabatech.dev) · [Contacto](https://sabatech.dev/contact)*
