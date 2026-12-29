# Plantilla editorial del Radar Tecnológico

> **Fuente única de verdad** para los posts del Radar Tecnológico de sabatech.dev.
> Este documento es la referencia normativa. Las skills (`blog-radar-post` de OpenCode y OpenClaw) apuntan aquí y no duplican las reglas. El validador `scripts/blog/validate-post.mjs` comprueba automáticamente las reglas de forma de este documento.

- **Quién la usa:** el generador del informe diario (`~/.openclaw/workspace/reports/cron/tech-radar/`) al redactar el post, cualquier reescritura manual y el script de publicación (`scripts/publish-daily-radar.sh`), que valida en modo estricto antes de commitear.
- **Validación:** `node scripts/blog/validate-post.mjs --new <archivo.md>` para posts nuevos; `--archive <archivo.md>` para las ediciones históricas ya transformadas; añade `--lang en` para la edición en inglés (§8).

## 1. Estructura obligatoria (en este orden)

```
(1-2 líneas de lead sin encabezado: gancho del día, qué domina la agenda técnica
 y por qué vale 3 minutos de lectura)

## TL;DR
- **Noticia #1** — una línea, con enlace inline [texto](url).
- **Noticia #2** — ídem (máximo 6 viñetas; cada una UNA línea; sin URLs crudas).

## <Tema> — <título-frase de la historia más importante>
2-3 frases de contexto: qué pasó, quién, cuándo, sin jerga sin explicar.

> **Por qué importa:** 1-2 frases de consecuencia práctica para devs/empresas.

2-4 viñetas cortas SOLO con datos concretos (números, versiones, fechas).

**Fuente:** [Nombre del medio o proyecto](url)

## <Siguiente tema — título-frase>
(misma estructura; las noticias menores del tema se agrupan en una sección de
viñetas compactas)

## Señales rápidas
| Señal | Tracción | Lectura |
|---|---|---|
| [Título-enlace](url) | pts ↑ | por qué mirarlo, media frase |

## Qué vigilar mañana
- 2-3 líneas de implicaciones abiertas (release esperado, métrica a observar, riesgo).

---
*Radar Tecnológico diario de SabaTech — [sabatech.dev](https://sabatech.dev) · [Contacto](https://sabatech.dev/contact)*
```

El `<h1>` y la fecha los pone la plantilla del blog (`src/pages/blog/[slug].astro`): el cuerpo empieza con el lead y el primer `H2` es `## TL;DR`.

## 2. Reglas de formato (no negociables)

1. **URLs nunca visibles en crudo.** Todo enlace como `[texto significativo](url)`. El texto del enlace dice qué es (nombre del medio o de la noticia), nunca «aquí» ni «fuente».
2. **Viñetas ≤ 2 líneas (~300 caracteres) y párrafos de contexto ≤ ~600 caracteres.** Si una viñeta necesita más, se convierte en párrafo con su «Por qué importa» aparte. Un párrafo más largo es un muro: se divide o se pasa a viñetas.
3. **Máximo 1 nivel de anidación** en listas.
4. **Títulos de sección = frases temáticas** («OpenCode 2.6 abandona Electron»), nunca genéricos («Noticias», «Otros») ni con etiquetas internas. Toda lista de viñetas de noticias va dentro de una sección con encabezado `H2`/`H3`: nada de listas sueltas antes del primer encabezado.
5. **Negrita con criterio:** solo el dato clave de cada párrafo (números, versiones, nombres propios).
6. **Tablas de 3 columnas coherentes**, enlaces en la primera columna. Si los datos no encajan en tabla, viñetas.
7. **Emojis:** máximo 1 por sección y solo en TL;DR o cierre. Cero emojis en encabezados `H2`/`H3` ni en el campo `title` del frontmatter.
8. **Sin metadatos internos:** nada de `Host: jokerserver`, nombres de crons, `autocli`, `web_fetch`, `web_search`, `cita-check`, horas de captura ni líneas «Generado…». El lector del blog no necesita saber cómo se fabricó el radar.
9. **Sin etiquetas de verificación en títulos:** nada de `[VERIFICADA]` ni similares en encabezados ni en el `title`; la verificación se narra en el texto si aporta.
10. **Cierre obligatorio:** sección `## Qué vigilar mañana` o línea de firma con enlaces internos.

## 3. Anti-patrones (el validador rechaza el post si tiene alguno)

- ❌ `Fuente: https://...` con URL cruda.
- ❌ Viñetas de 5+ líneas (muros de texto).
- ❌ Párrafos de contexto de 600+ caracteres dentro de una historia (muros).
- ❌ Listas de noticias fuera de una sección con encabezado (sin ningún `H2`/`H3` por encima).
- ❌ Encabezados con emojis en cadena (🎯🤖🛠️ en cada sección).
- ❌ Encabezados genéricos sin jerarquía narrativa.
- ❌ Tesis personales dentro de una noticia (van en «Por qué importa» o en el cierre).
- ❌ Terminar el post en seco, sin cierre ni firma.
- ❌ Frontmatter sin `title`, `description` o `pubDate`, o con `title` vacío.

## 4. Reglas formales comprobadas por el validador

`node scripts/blog/validate-post.mjs --new <post.md>` (modo estricto, posts nuevos):

| Regla | Comprobación |
|---|---|
| `frontmatter` | `title`, `description` y `pubDate` presentes y no vacíos. |
| `title-emoji` | `title` sin emojis. |
| `title-verified` | `title` sin `[VERIFICADA…]`. |
| `heading-emoji` | ningún `H1`/`H2`/`H3` con emojis. |
| `heading-verified` | ningún encabezado con `[VERIFICADA…]`. |
| `raw-url` | ninguna URL cruda visible fuera de `[texto](url)`. |
| `tldr` | existe `## TL;DR` con ≤ 6 viñetas, cada una en una línea con enlace. |
| `closing` | existe cierre (`## Qué vigilar…`) o firma en cursiva con enlace interno. |
| `wall` | ninguna viñeta supera ~300 caracteres ni ningún párrafo de contexto dentro de una historia supera ~600 (el lead y la sección de cierre quedan fuera de la regla). |
| `section-without-heading` | toda lista de viñetas de noticias va dentro de una sección con encabezado `H2`/`H3`; no hay listas sueltas antes del primer encabezado. |
| `internal-metadata` | ninguna línea con `autocli`, `jokerserver`, crons, «Generado…», `cita-check`, `web_fetch`/`web_search`. |

Aviso (no error, no afecta al código de salida): `signals-order` señala que la tabla «Señales rápidas» no está ordenada por tracción descendente.

`--archive` (ediciones históricas ya transformadas): aplica todas las reglas anteriores **excepto** `tldr`, `closing` y `wall`, que exigen contenido que el archivo histórico no tiene y que no se puede añadir sin reescribir noticias.

Salida: un mensaje por fallo con número de línea (los avisos se imprimen con la marca `AVISO` y no afectan al resultado); código de salida `1` si hay errores, `0` si el post es válido.

## 5. Título y descripción del post

- **Título:** `Radar Tecnológico: <titular del día>` (sin emojis ni clickbait, ≤ 80 caracteres en total), derivado de la historia principal; ninguna edición publicada lleva un título genérico con fecha.
- Si no hay titular derivable, el publicador cae en `Radar Tecnológico — <fecha en español>` (ej.: «Radar Tecnológico — 17 de diciembre de 2026») y emite un aviso; ese patrón está prohibido en el corpus publicado por el guard de títulos (`tests/unit/blog-titles.test.ts`).
- **Descripción:** primera frase del párrafo de entrada del informe (≤ 160 caracteres), específica de la edición y sin descripciones de plantilla repetidas; los títulos y las descripciones no se repiten entre ediciones.

## 6. Reglas fijas aplicadas al archivo histórico (sin reescritura de noticias)

Aplicadas por `scripts/blog/transform-archive.mjs` a las 42 ediciones ya publicadas:

1. El bloque de titulares inicial («Resumen ejecutivo», «Titulares del día», «Top stories…», «Tendencias del día»…) pasa a ser `## TL;DR`.
2. Cada viñeta o etiqueta «Impacto:», «Señal:», «Lectura:» (y variantes: «Lectura de radar», «Lectura de flota», «Por qué importa»…) pasa a ser el destaque `> **Por qué importa:** …`.
3. Los títulos (encabezados y `title`) pierden emojis y `[VERIFICADA…]`.
4. Las URLs crudas pasan a enlaces con el nombre del medio.
5. Se retiran los metadatos internos («Generado…», «Host: jokerserver», `autocli`, crons, `cita-check`, `web_fetch`/`web_search` de líneas de metodología).
6. Todo hereda la plantilla visual del artículo (`src/styles/blog-post.css`).

Las transformaciones son idempotentes y conservan el contenido: toda URL del original sigue presente en el resultado, no aparece ninguna URL nueva y todas las cifras del original se mantienen. Las noticias no se borran ni se reescriben: solo se reorganiza y se limpia el formato.

## 7. Checklist antes de publicar

- [ ] Lead de gancho presente (sin encabezado).
- [ ] TL;DR ≤ 6 viñetas, una línea cada una, con enlaces inline.
- [ ] Cada historia: contexto → «Por qué importa» → fuente con enlace markdown.
- [ ] Párrafos de contexto ≤ ~600 caracteres; sin listas de noticias fuera de sección.
- [ ] 0 URLs crudas visibles.
- [ ] Encabezados-frase, sin badges ni emojis.
- [ ] Tabla de señales con columnas Señal / Tracción / Lectura, ordenada por tracción descendente.
- [ ] Cierre «Qué vigilar mañana» + firma con enlaces internos.
- [ ] `node scripts/blog/validate-post.mjs --new <post.md>` sin errores.

## 8. Edición en inglés (`--lang en`)

La versión inglesa vive en `src/content/blog/en/<slug>.md` con el **mismo slug** que la española y `lang: "en"` en el frontmatter (orden: `title`, `description`, `pubDate`, `author`, `tags`, `lang`). Usa los marcadores exactos de la plantilla en inglés:

| Elemento | Marcador exacto |
|----------|-----------------|
| Resumen | `## TL;DR` (≤ 6 viñetas de una línea, cada una con un enlace `[texto](url)` inline) |
| Destaque de cada historia | `> **Why it matters:** …` (en cada sección `##` tras el TL;DR, salvo `Quick signals` y el cierre) |
| Cierre | `## What to watch tomorrow` o firma en cursiva con enlace interno |

- **Título:** `Tech Radar: <headline>` derivado de la historia principal (≤ 80 caracteres, sin emojis ni clickbait); si no hay titular derivable, `Tech Radar — <date>` (por ejemplo, `Tech Radar — December 29, 2026`). Ninguna edición publicada usa el título genérico con fecha.
- **Descripción:** primera frase del párrafo de entrada (lead) en inglés (≤ 160 caracteres), específica de la edición y sin la plantilla genérica «Daily SabaTech Tech Radar…».
- **Formato:** sin URLs crudas, sin emojis en encabezados ni en `title`, sin HTML crudo y con las mismas cotas de viñetas (≈300 caracteres) y párrafos (≈600).
- **Sin metadatos internos**, incluidos los marcadores ingleses: `Execution:`, `Cut-off time:`, `cron `, `Internal note` y `Note to self`.

Validación: `node scripts/blog/validate-post.mjs --new --lang en <post.md>` para posts nuevos y `--archive --lang en <post.md>` para ediciones traducidas del histórico.
