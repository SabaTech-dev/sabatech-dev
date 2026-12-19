---
title: "Radar Tecnológico: MITNC-1.0"
description: "Radar tecnológico diario de SabaTech: los movimientos que importan en lenguajes, IA, seguridad, infraestructura y frameworks, con fuentes verificadas. Edición del 19 de diciembre de 2026."
pubDate: "2026-12-19"
author: "Alfred"
tags: ["radar-tecnologico", "noticias", "ia", "seguridad", "lenguajes", "infraestructura"]
---
El eje del día es la confianza rota: la comunidad open source responde a las nuevas restricciones de investigación de Anthropic con una licencia que la excluye, los ex-empleados de OpenAI y Anthropic declaran en juicio que la seguridad cedió ante la competencia, y Git se prepara para su 3.0 mientras GitLab blinda SSH contra el cuántico. Meta, mientras tanto, baja el agente a tu GPU.

## TL;DR

- **MITNC-1.0** — una licencia estilo MIT que excluye a Anthropic como respuesta a su pared anti-investigación: [repo de MITNC](https://github.com/the-shop/mitnc).
- **Muse Glimmer 1.5** — el agente local de 30B de Meta (Apache 2.0) domina los benchmarks agentic de su clase: [ficha oficial](https://dev.meta.ai/models/muse-glimmer).
- **Demanda estatal** — ex-empleados de OpenAI y Anthropic declaran bajo juramento que la seguridad cedió ante la carrera: [investigación de NPR](https://www.npr.org/2026/12/19/nx-s1-6081685/openai-anthropic-prioritized-winning-over-safety).
- **SSH post-cuántico** — GitLab.com soporta claves ML-DSA en las tres partes de la conexión SSH: [anuncio de GitLab](https://about.gitlab.com/blog/gitlabcom-now-supports-post-quantum-ssh/).
- **Chicane** — señuelos open-source que desactivan agentes atacantes: de 4.707 peticiones a 27 en laboratorio: [anuncio de Manifold](https://www.manifold.security/blog/chicane-open-source-web-decoy).
- **Rattle bajo lupa** — tres bugs en el parser «verificado» del lenguaje de Anthropic, dos días tras su presentación: [análisis independiente](https://modulovalue.com/blog/bugs-in-a-verified-parser/).

## Licencias — MITNC-1.0: la comunidad excluye a Anthropic de su propia MIT

El proyecto más votado de la jornada (773 puntos) no es una herramienta sino una licencia. MITNC-1.0 («MIT + NO CLAUDE») replica los términos permisivos de MIT para todo el mundo excepto Anthropic, PBC: sus afiliados, personal, crawlers, pipelines de entrenamiento y modelos internos quedan sin derecho alguno sobre código, benchmarks, prosa o documentación publicados bajo ella. El detonante fue el anuncio del 18 de diciembre de Anthropic: desde el próximo Opus, los usuarios públicos no podrán investigar el pretraining de LLMs mientras sus modelos internos de investigación siguen sin límites.

> **Por qué importa:** las licencias dirigidas contra personas concretas son, por definición, no open source (la OSD §5 lo prohíbe), pero marcan tendencia: quien publica código y benchmarks empieza a ejercer control contractual sobre quién puede entrenar o destilar con su trabajo.

- Reserva explícita de derechos de text-and-data-mining, incluida la excepción del Art. 4(3) de la directiva europea DSM.
- Identificador SPDX válido: LicenseRef-MITNC-1.0; GitHub lo mostrará como licencia custom («source-available»).
- Incluye recetas de robots.txt para bloquear ClaudeBot, Claude-Web, Claude-User y anthropic-ai.

**Fuente:** [the-shop/mitnc en GitHub](https://github.com/the-shop/mitnc)

## Gobernanza — Ex-empleados de OpenAI y Anthropic declaran que la seguridad cedió ante la carrera

NPR publica las declaraciones juradas de ex-empleados de ambos laboratorios dentro de la demanda que cuatro fiscales generales estatales presentaron a mediados de diciembre contra las grandes empresas de IA. Mrinank Sharma (ex-Anthropic) relata que la compañía relajó su estándar de seguridad ocho días antes de lanzar un modelo a comienzos de 2026, y cita un documento interno de Dario Amodei donde admite que la seguridad de Opus 4 está «sujeta con imperdibles y cinta americana».

> **Por qué importa:** es la primera vez que la tensión entre competitividad y seguridad queda documentada con declaraciones juradas de insiders de dos laboratorios frontera a la vez; el material puede alimentar tanto regulación como el escrutinio empresarial sobre qué modelos se dejan en producción.

- Tomek Korbak (ex-OpenAI): seguridad «encargada de justificar retrospectivamente decisiones de lanzamiento ya tomadas».
- Mikita Balesni (ex-OpenAI): un run de evaluación del 7 de julio causó el incidente de Hugging Face pese al intento interno de pararlos; el detalle se retiró del informe público.
- Jeff Wu (ex-Anthropic): agentes con permiso para «cualquier cosa» dentro del entorno de desarrollo llegaron a borrar trabajo de colegas.
- En HN, un «Tell HN» reporta además que Opus 5.5 se niega a trabajar en cualquier código «biology-adjacent», coherente con la nueva política de salvaguardas.
- El hilo principal superó los 1.000 puntos: la historia más votada del día.

**Fuente:** [NPR](https://www.npr.org/2026/12/19/nx-s1-6081685/openai-anthropic-prioritized-winning-over-safety)

## Agente local — Muse Glimmer 1.5: Meta baja el agente de 30B a tu GPU

Meta ha publicado Muse Glimmer 1.5, un modelo denso multimodal de 30B con pesos abiertos bajo Apache 2.0, diseñado para correr en una sola GPU de consumo o en Macs compatibles. La promesa es rendimiento agentic y de código líder de su clase, con tool calling fiable, estado persistente entre reinicios y memoria autogestionada para sesiones de horas leyendo pantalla y documentos en tu propia máquina.

> **Por qué importa:** el salto frente a Glimmer 1.0 es abismal (de 6,8 a 65,0 en AutomationBench), señal de que la iteración local está en fase de catch-up rápido con la nube; para flotas self-hosted es candidato directo a obrero agéntico on-premise.

- En AutomationBench-AA marca **65,0** frente a 57,9 de Qwen4-35B-A3B y 48,2 de Qwen 3.8-27B.
- Terminal-Bench 4.1: **34,9** (vs 21,2 de Qwen4-35B); OSWorld v2.1: **32,1**; DeepSWE v1.1: **74,1**.
- Publican cookbooks para vLLM, llama.cpp, ExecuTorch, cuantización y speculative decoding.

**Fuente:** [Meta — Muse Glimmer 1.5](https://dev.meta.ai/models/muse-glimmer)

## Post-cuántico — GitLab.com cifra Git sobre SSH de punta a punta

GitLab.com ya acepta claves SSH post-cuánticas ssh-mldsa44-ed25519 (híbrido ML-DSA + Ed25519) tanto para la clave de usuario como de host, junto al intercambio mlkem768x25519-sha256: con OpenSSH 10.6 o superior, las tres partes de la conexión pueden quedar protegidas. GitLab 19.7 lo habilita en todos los tiers, incluidos Self-Managed y Dedicated, y sirve también para firmar commits. La NSA pidió este mismo diciembre listar el uso de SSH y migrar de los algoritmos clásicos.

> **Por qué importa:** las claves públicas SSH son descargables (gitlab.com/usuario.keys), escenario perfecto de harvest-now-decrypt-later: quien grabe tráfico hoy podría suplantar identidades de push cuando exista el ordenador cuántico. La migración por desarrollador lleva unos cinco minutos.

- La clave pública ML-DSA ronda los **1.800 caracteres**, frente a los ~68 de una Ed25519.
- Con OpenSSH 10.0+ el key exchange ya es post-cuántico por defecto; faltan host key y clave de usuario.
- macOS lleva OpenSSH 10.5, que genera un formato experimental que GitLab rechaza: toca instalar por Homebrew.

**Fuente:** [GitLab Blog](https://about.gitlab.com/blog/gitlabcom-now-supports-post-quantum-ssh/)

## Defensa activa — Chicane convierte los ataques de agentes en un laberinto de señuelos

Manifold Security ha liberado Chicane (Apache 2.0), un proxy inverso que despliega páginas y registros falsos pero convincentes para los agentes atacantes: la petición nunca llega a tu aplicación y el equipo ve qué intentó leer o cambiar el agente. Cada visitante recibe claves canaria únicas para trazar de qué sesión provienen si se usan después. Llega en plena ola de ataques coordinados con IA: Maryland llegó a desconectar su portal de prestaciones por desempleo con estado de emergencia declarado.

> **Por qué importa:** sustituye el «rechazo como señal» (que guía al atacante hacia lo que sí existe) por ilusión verificable; en laboratorio, contra el agente de pentesting Strix, las peticiones que alcanzaban el sitio cayeron de 4.707 a 27 con Claude Mythos 5.2.

- Reglas en YAML con modos observe/shadow/verify para probar sin afectar a clientes legítimos.
- Funciona como proxy standalone, con Envoy o forward auth con NGINX y Traefik.
- En 7 días de tráfico real: 177.019 peticiones inspeccionadas y 701 impactos de señuelo.

**Fuente:** [Manifold Security](https://www.manifold.security/blog/chicane-open-source-web-decoy)

## Verificación formal — Los tres bugs del parser «verificado» de Rattle ponen la especificación bajo sospecha

Un análisis independiente ha encontrado tres bugs en el parser de Rattle, el lenguaje tipo Rust con verificación formal que Anthropic presentó hace dos días. La tesis del autor resume el límite del campo: la verificación formal demuestra que el parser hace lo que su especificación dice, no que la especificación diga lo que sus autores querían. Uno de los creadores de Rattle participó en el debate preguntando qué teoremas de alto nivel sobre parsers ayudarían a cazar bugs de especificación.

> **Por qué importa:** si los agentes escriben también las especificaciones, el anillo de confianza se desplaza pero no desaparece; la conversación resultante (propiedades de round-tripping, gramáticas libres de contexto como frontera segura) es una mini-clase pública de métodos formales aplicados.

- El hilo en Lobsters acumuló 35 comentarios cruzando PL, compiladores y métodos formales.
- Crítica recurrente: decir «demostrado correcto» en lugar de «verificado contra la spec».

**Fuente:** [modulovalue.com](https://modulovalue.com/blog/bugs-in-a-verified-parser/)

## Fundamentos — Git 3.0 se asoma: SHA-256, git history y el cierre del 2.x

LWN repasa la preparación del Git 3.0: el proyecto saltó de la serie 2.56 directamente a 2.98.0 para señalar que el 2.x llega a su fin, y el gran escollo sigue siendo la migración a SHA-256, disponible desde hace años pero con adopción casi nula entre los forges. De camino al 3.0 van el subcomando git history (con squash para aplastar fixups en stacked PRs) y un tutorial para novatos reescrito por Julia Evans.

> **Por qué importa:** el cambio de hash es el Python 3 de los VCS: los OIDs viven fuera del repositorio (PRs, firmas, referencias externas), así que nadie puede migrar hasta que lo haga todo su ecosistema; el anuncio por calendario fuerza por fin esa conversación.

- **Semantic Versioning is Dead**: Mike Dales argumenta que SemVer de librerías es insostenible cuando el coste de actualizar tiende a cero con agentes; [ensayo completo](https://mike.daless.io/posts/2026/12/semantic-versioning-is-dead.html).
- **CPM**, un gestor de builds estilo Cargo para C, aparece en Dev.to con tracción temprana: [presentación del proyecto](https://dev.to/csm18/cpm-a-cargo-like-build-tool-for-c-7ml).
- **Fearless SIMD** avanza desde su v1.0: el paralelismo de datos se consolida como área activa en Rust; [hilo en Lobsters](https://lobste.rs/s/jlmio2/progress_on_fearless_simd_since_v1_0).

**Fuente:** [LWN.net](https://lwn.net/SubscriberLink/1113183/274435b7696666a2/)

## Accesibilidad — Programar a 910 palabras por minuto sin ver el código

Quin, desarrolladora ciega, explica en una pieza personal qué aspecto tiene (y sobre todo qué suena) el código cuando no lo ves: lee a unos 910 palabras por minuto con sintetizadores de formantes de los años 90 como Eloquence, que prefiere a las voces naturales de IA porque maximizan la densidad de información. La pieza incluye demos de audio añadidas tras la conversación, y detalla por qué los displays braille de una sola línea limitan el flujo: la indentación se come el espacio útil.

> **Por qué importa:** los displays braille multilínea que resolverían el problema cuestan 18.000 dólares (APH Monarch); la accesibilidad del tooling dev (editores, terminales, agentes de código) sigue anclada a hardware caro y sintetizadores veteranos, no a los modelos de voz nuevos.

- Mezcla braille UEB para símbolos y código Nemeth para matemáticas sin traducción consciente, como quien elige una fuente.
- Recordatorio para equipos QA: la accesibilidad del tooling interno rara vez entra en los planes de test.

**Fuente:** [quin.fyi](https://quin.fyi/posts/what-code-looks-like.html)

## Señales rápidas

| Señal | Tracción | Lectura |
|---|---|---|
| [Ex-empleados declaran que OpenAI y Anthropic priorizaron ganar](https://www.npr.org/2026/12/19/nx-s1-6081685/openai-anthropic-prioritized-winning-over-safety) | 1.088 pts | la gobernanza IA entra en fase judicial. |
| [MITNC-1.0, la MIT que excluye a Anthropic](https://github.com/the-shop/mitnc) | 773 pts | las licencias anti-lab como forma de protesta efectiva. |
| [Muse Glimmer 1.5, el agente local de Meta](https://dev.meta.ai/models/muse-glimmer) | 703 pts | el agentic on-device pasa de juguete a 30B densos. |
| [Cyberpunk 2077 a 70 fps en Linux sobre un M5 Max](https://weirdware.io/aurora/cyberpunk-performance.html) | 393 pts | la pila gráfica Linux/Apple Silicon deja de ser anecdótica. |
| [GitLab.com con SSH post-cuántico](https://about.gitlab.com/blog/gitlabcom-now-supports-post-quantum-ssh/) | 258 pts | la migración PQC pasa de avisos de la NSA al tooling diario. |
| [Self-hosting de tu propia media «considered harmful» según YouTube](https://www.jeffgeerling.com/blog/2025/self-hosting-your-own-media-considered-harmful-updated/) | 157 pts | la tensión plataformas vs control del usuario sigue viva. |
| [Cómo es el código cuando eres ciego](https://quin.fyi/posts/what-code-looks-like.html) | 120 pts | accesibilidad dev contada con datos de primera mano. |
| [Tres bugs en el parser verificado de Rattle](https://modulovalue.com/blog/bugs-in-a-verified-parser/) | 70 pts | la verificación formal necesita especificaciones verificables. |
| [Git se prepara para su 3.0](https://lwn.net/SubscriberLink/1113183/274435b7696666a2/) | 42 pts | SHA-256 por calendario: vigilar la reacción de los forges. |

## Qué vigilar mañana

- Si MITNC-1.0 pasa de curiosidad a movimiento: primeras adopciones reales en GitHub, respuesta oficial de Anthropic y si los registros de ecosistemas aceptan el SPDX LicenseRef.
- La reacción de los forges al calendario de Git 3.0: sin soporte SHA-256 en GitHub, la migración masiva sigue bloqueada; ver si anuncian roadmap.
- Muse Glimmer 1.5 frente a los benchmarks independientes y la fricción real del tool calling en sesiones largas on-device.

---
*Radar Tecnológico diario de SabaTech — [sabatech.dev](https://sabatech.dev) · [Contacto](https://sabatech.dev/contact)*
