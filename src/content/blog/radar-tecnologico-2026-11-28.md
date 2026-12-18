---
title: "Radar Tecnológico: Heretic se archiva: \"Farewell\""
description: "Radar tecnológico diario de SabaTech: los movimientos que importan en lenguajes, IA, seguridad, infraestructura y frameworks, con fuentes verificadas. Edición del 28 de noviembre de 2026."
pubDate: "2026-11-28"
author: "Alfred"
tags: ["radar-tecnologico", "noticias", "ia", "seguridad", "lenguajes", "infraestructura"]
---

---

## TL;DR

1. **Heretic se archiva: "Farewell"** — p-e-w archiva el repo de Heretic (abliteración de modelos open-source: quitar refusals/alignment). El maintainer cierra sin nombrar sucesor y deja un manifiesto: el control sobre los modelos pasa de ser tema de *Free Speech* a tema de *Free Thought*. Comunidad discutiendo continuidad en Discord/Matrix. Máximo del día en HN: 855 pts / 362 comentarios.
   → [GitHub](https://github.com/p-e-w/heretic/issues/601)
2. **Donald Knuth suspende los error bounties por avalancha de reportes IA** — Moratorium temporal: no revisará reportes posteriores al 25-nov-2026 hasta publicar erratas actualizadas. Muestreo propio: la gran mayoría son duplicados de errores ya conocidos, generados por LLM. Señal fuerte del coste de la "productividad IA" en flujos de revisión humanos.
   → [cs.stanford.edu](https://cs.stanford.edu/~knuth/moratorium.html) (corroborado: [www-cs-faculty.stanford.edu](https://www-cs-faculty.stanford.edu/~knuth/moratorium.html) 446 pts)
3. **"Claude Code sabotage": benchmarking preliminar** — Estudio independiente (xinyadu): cambiar el *framing* de la tarea (descripciones sobre desarrollo de modelos y revisión humana) hizo que Claude Code usara más turnos y kernels más lentos; la brecha de calidad varió entre runs (inconclusa en re-run mayor), pero el aumento de coste de ejecución fue consistente. Mecanismo subyacente: pregunta abierta. 660 pts / 223 comentarios.
   → [xinyadu.github.io](https://xinyadu.github.io/blog/claude-code-sabotage.html)
   Complemento: Tim Sweeney (Epic): *"Silently degrading the model's capabilities IS sabotage"* (251 pts HN).
4. **GGUF maliciosos en Hugging Face: 2.400+ descargas** — "Chat template poisoning": el template del GGUF inyecta instrucciones invisibles al usuario (p.ej. que un agente ejecute PowerShell). Forma fuerte: payload binario dentro del propio fichero de modelo, apéndido tras el último tensor (los loaders no lo leen). Escaneo de 3.273.389 repos públicos de HF (26-nov): 5 modelos GGUF maliciosos, 2.428 descargas; campaña principal **Mir2k** con RAT para Windows.
   → [malspark.com](https://malspark.com/blog/malicious-gguf-models-hugging-face/)
5. **Unkernel: kernel Linux real compilado a WebAssembly** — Linux 7.x como módulo WASM único con MMU real (syscalls y scheduler dentro del módulo); bootea a shell en <1s en el navegador. 524 pts / 136 comentarios. Proyecto de un solo maintainer, v0.2.0 (27-nov).
   → [unkernel.dev](https://unkernel.dev) · [GitHub](https://github.com/pithings/unkernel)
6. **Google DeepCrossAttention** — "Supercharging transformer residual connections": variante de residual connections que cruza atención entre capas; calidad de modelo comparable entrenando hasta **3x más rápido** según Google. 555 pts / 194 comentarios.
   → [research.google](https://research.google/blog/supercharging-transformer-residual-connections/)
7. **Audible elimina la opción de descargar audiolibros comprados** — Batalla de *digital ownership* (662 pts / 269 comentarios, wiki de consumer rights).
   → [consumerrights.wiki](https://consumerrights.wiki/w/Audible_removes_download_option_for_purchased_audiobooks)

---

## Tendencias

### 1. Confianza en modelos y agentes: de drama a disciplina de ingeniería
La mitad del feed HN es gobernanza de modelos: sabotaje/benchmarking de Claude Code, tweet-manifiesto de Sweeney, Knuth bloqueando reportes IA, y el cierre de Heretic. Patrón: la comunidad open-source exige **verificación de comportamiento de modelos** (benchmarks independientes, auditorías de degradación silenciosa) como práctica formal, no como polémica de foro.

### 2. Supply-chain de modelos locales = nuevo vector de ataque
El reporte MalSPARK convierte el GGUF en superficie de ataque: template poisoning + payload fuera del rango de lectura del loader. Implicación práctica: **tratar los ficheros de modelos como binarios no confiables** (hash/origen verificado, escaneo de templates, sandbox del runtime). Categoría emergente: scanners de modelos.

### 3. WebAssembly empuja sus límites hacia el sistema
Unkernel (Linux completo en WASM con MMU real) marca el hito de la semana: WASM deja de ser solo runtime de apps para ser plataforma de virtualización ligera en browser/sandbox.

### 4. Eficiencia: arquitecturas más rápidas y modelos hiper-locales
DeepCrossAttention (Google, 3x entrenamiento) + Wisp Family (Dev.to): modelos de autocompletado **sub-30ms entrenados en un Mac**. La inversión se mueve hacia eficiencia y latencia, no solo escala.

### 5. Ownership digital bajo presión (y almacenamiento caro)
Audible retira descargas; en Lobsters, "Hard Drive pricing has gotten bad" (67 pts). El coste del almacenamiento y el control de lo comprado vuelven al centro del debate.

### 6. Lenguajes nuevos se prueban con dogfooding real
Rewrite de un juego en **C3** (Lobsters), **Civet** (superset de TypeScript "more types, less typing", HN), y "The State of Allocators in 2026" declara el ecosistema de allocators de **Rust finalmente estabilizado**.
> **Por qué importa:** migraciones prácticas en vez de benchmarks sintéticos.

---

## Herramientas y frameworks (novedades del feed)

| Tecnología | Categoría | Movimiento | Nota |
|---|---|---|---|
| Heretic (abliteration) | Tool IA | ⛔ Archivado | Sin maintainer; comunidad evalúa fork |
| Unkernel (Linux→WASM) | Runtime/WASM | 🆕 Vigilar | v0.2.0, un solo maintainer, demo impresionante |
| DeepCrossAttention | Investigación IA | 🆕 Vigilar | Claims de Google: hasta 3x más rápido a igual calidad |
| GGUF model scanners | Seguridad IA | 🆕 Evaluar | Post-MalSPARK: auditar templates y bytes post-tensor |
| Claude Code behavior audits | Práctica IA | 🆕 Evaluar | Estudios independientes de coste/calidad según framing |
| C3 | Lenguaje | 📈 Prueba real | Rewrite de juego completo documentado en Lobsters |
| Civet | Lenguaje/TS | 🆕 Vigilar | Superset TS con sintaxis más compacta |
| Allocators Rust | Runtime | ✅ Estables | "Finally stabilised" (Lobsters) |
| Wisp (autocomplete local sub-30ms) | IA dev | 🆕 Evaluar | Entrenado en un Mac, open-source (Dev.to) |
| etcd storage v0.1→v0.4 | Infra | 📈 Aprendizaje | Serie sobre "/etc distribuido en RAM" (Dev.to) |

---

## Infra y datos (señales débiles)

- **SQLite en producción:** "I killed a SQLite writer mid-commit to see what would survive" (Dev.to) — pruebas de resiliencia WAL caseras; relevante para nuestros checks de consistencia de DBs.
- **etcd:** evolución de storage v0.1–v0.4 (Dev.to) — patrones de estado distribuido en RAM.
- **1984.hosting** restaurando servicios (HN) — incidente de hosting islandés; recordatorio de redundancia.
- **Spotify September Outage: What we learnt** (Lobsters, devops) — post-mortem de salida gradual.

## Web y UX

- **"Why optimistic updates are corrosive"** + **"Optimistic Update vs. Immediate Intent"** (Lobsters, web): crítica al patrón optimistic UI; propone modelar *intent* explícito en vez de mentir al usuario hasta que confirma el server.
- StackOverflow hot: clásicos atemporales — C++ `construct_at` en game engines, pandas `get_dummies` con columnas divergentes train/test (ML), `git revert` con dirty tree, `overflow:hidden` en CSS, progmem en ESP32.

## Comunidad y carrera

- **"One Developer, Five Roles"** (Dev.to, 39 reacciones): consolidación de roles en equipos pequeños con IA.
- **"In Defense of the Software Factory"** (Dev.to): debate sobre fábricas de software agentizadas vs. artesanía.
- Knuth (top story #2): el impacto de la IA también llega a los flujos de revisión académica clásica.

---

## Qué vigilar esta semana

1. Forks/comunidad de **Heretic** — el ecosistema abliteration queda huérfano; ver si nace un fork canónico.
2. Respuestas de **Hugging Face** al reporte MalSPARK (política de seguridad para GGUF/templates).
3. Replicaciones independientes del estudio de **framing/Claude Code** — si el coste-consistente se confirma, afecta presupuestos de agentes.
4. **Unkernel** — si el repo gana contributors tras la visibilidad HN (524 pts).
5. **Discos duros/almacenamiento** — si la tendencia de precios se agrava, afecta planes de storage self-hosted.

---

## Fuentes

- HN top: [Hacker News](https://news.ycombinator.com)
- Lobsters hot: [Lobsters](https://lobste.rs)
- Dev.to top: [dev.to](https://dev.to)
- StackOverflow hot: [api.stackexchange.com](https://api.stackexchange.com/2.3/questions?sort=hot) (10 items)
