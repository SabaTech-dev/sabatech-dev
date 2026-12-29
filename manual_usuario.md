# Manual de uso del equipo de sabatech.dev

Guía práctica para desarrollar, publicar contenido, verificar cambios y desplegar el sitio. La fuente normativa del blog es [`docs/blog/radar-post-template.md`](docs/blog/radar-post-template.md); la descripción técnica del sistema está en [`arquitectura.md`](arquitectura.md).

## Ruta rápida

1. `npm ci` y `npm run dev` para trabajar en local (`http://localhost:4321`).
2. Para una edición del radar: redactar siguiendo la plantilla, validar con `--new` (y `--new --lang en` si hay versión inglesa) y publicar con `scripts/publish-daily-radar.sh`.
3. Antes de pedir revisión: `npm run check`, `npm test`, `npm run build`, `npm run test:blog-archive` y `npm run test:blog-custody`.
4. Al fusionar en `main`, Cloudflare Pages publica automáticamente; para volver atrás, revierte el commit de fusión.

## Entorno local

Requisitos: Node.js >= 22.12.0 y npm (el gestor del proyecto es npm, con `package-lock.json`; no hay lockfile de pnpm).

```bash
npm ci
npm run dev        # servidor de desarrollo en localhost:4321
npm run preview    # previsualización del build en dist/
```

## Redactar y validar una edición del Radar Tecnológico

La plantilla [`docs/blog/radar-post-template.md`](docs/blog/radar-post-template.md) es la autoridad editorial. El informe crudo del cron llega a `~/.openclaw/workspace/reports/cron/tech-radar/AAAA-MM-DD.md`; el cuerpo del post no debe contener el H1 original, ni el pie interno, ni metadatos de producción (`Host:`, `autocli`, crons, `cita-check`, «Generado…»).

| Regla | Comprobación |
|-------|-------------|
| Estructura | Lead sin encabezado → `## TL;DR` (≤ 6 viñetas, una línea, cada una con enlace) → temas con «Por qué importa» y fuente → `## Qué vigilar mañana` o firma. |
| Enlaces | Cero URLs crudas visibles; siempre un enlace markdown con texto descriptivo, por ejemplo `[noticia](https://ejemplo.org/noticia)`. |
| Extensión | Viñetas ≤ ~300 caracteres; párrafos de contexto ≤ ~600; máximo un nivel de anidación. |
| Encabezados | Títulos-frase, sin emojis ni etiquetas `[VERIFICADA]`; tampoco en el `title` del frontmatter. |
| Frontmatter | `title`, `description` y `pubDate` obligatorios y no vacíos; título específico «Radar Tecnológico: <titular del día>», sin títulos genéricos con fecha. |
| Titular y descripción | Titular propio derivado de la historia principal (≤ 80 caracteres, sin emojis ni clickbait); la `description` resume la primera frase del párrafo de entrada del informe (≤ 160 caracteres), sin textos de plantilla repetidos. |

El guard de títulos (`tests/unit/blog-titles.test.ts`) rechaza títulos genéricos (`Radar Tecnológico — <fecha>` en español, `Tech Radar — <date>` o `Tech Radar: <date>` en inglés), títulos duplicados y descripciones de plantilla en ambos idiomas; los slugs de las URL no cambian.

Validación en modo estricto (posts nuevos):

```bash
node scripts/blog/validate-post.mjs --new src/content/blog/radar-tecnologico-AAAA-MM-DD.md
node scripts/blog/validate-post.mjs --new --lang en src/content/blog/en/radar-tecnologico-AAAA-MM-DD.md
```

Para las ediciones históricas ya transformadas se usa `--archive <fichero>` (o `--archive --lang en <fichero>`): aplica las mismas reglas excepto `tldr`, `closing` y `wall`. El comando `npm run test:blog-archive` valida todas las ediciones del archivo a la vez y el CI lo ejecuta en el job `integration`.

### Si la validación falla (código de salida 3)

`scripts/publish-daily-radar.sh` valida el post en un temporal antes de escribirlo en el repositorio. Con código `3` muestra `VALIDATION_FAILED` y la lista de fallos con regla y número de línea; **no crea commit, rama ni pull request**, y elimina el temporal. Corrige cada fallo en el informe o en el post y relanza el script. El validador devuelve `1` cuando se invoca directamente; el `3` es el código que devuelve el publicador al detectar ese fallo. Otros códigos del publicador: `1` sin informe disponible, `2` error de git/worktree, `4` fallo de commit o push, `5` conflicto de rebase (solo en `PUBLISH_MODE=direct`).

## Publicar una edición (modo pull request)

`PUBLISH_MODE=pr` es el comportamiento por defecto:

```bash
scripts/publish-daily-radar.sh            # fecha de hoy; busca también hasta 2 días atrás
scripts/publish-daily-radar.sh 2026-12-29 # fecha concreta
```

El script deriva el título y la descripción de cada informe, genera los posts español e inglés con su frontmatter, los valida en modo estricto, crea la rama `radar/<fecha>` en un worktree efímero (`<repo>-worktrees/radar-<fecha>`) sin cambiar la rama del checkout principal, hace commit y push, abre un pull request contra `main` con `gh` y solicita la fusión automática. El job `automerge-radar` del CI repite esa solicitud cuando los seis checks están en verde y el PR cumple las tres condiciones (rama `radar/*`, autor `SabaTech-dev`, solo archivos `src/content/blog/radar-tecnologico-*.md`).

Con `PUBLISH_MODE=direct` se conserva la vía antigua de commit y push directos a `main`; úsala solo si se pide expresamente. Tras la fusión, Cloudflare Pages compila `main` y publica el post; los feeds `/blog/rss.xml` y `/en/blog/rss.xml` (todos los posts publicados de cada idioma) se actualizan en el mismo despliegue.

## Publicar una edición en inglés

El cron «Tech Radar Diario» genera también el informe en inglés `~/.openclaw/workspace/reports/cron/tech-radar/AAAA-MM-DD.en.md`, con la misma estructura y las mismas URL y cifras que el informe en español. `scripts/publish-daily-radar.sh` lo detecta y construye los dos posts en el mismo pull request:

| Informe | Destino | Validación |
|---------|---------|------------|
| `AAAA-MM-DD.md` | `src/content/blog/radar-tecnologico-AAAA-MM-DD.md` | `--new` |
| `AAAA-MM-DD.en.md` | `src/content/blog/en/radar-tecnologico-AAAA-MM-DD.md` | `--new --lang en` |

Si falta el informe inglés, el script publica solo la edición española y añade `English edition pending.` al cuerpo del PR, sin bloquear la publicación. Cuando el informe `.en.md` aparece después, relanzar el script añade únicamente la traducción (backfill) al post ya publicado. Al existir ambos ficheros con el mismo slug, el sitio genera automáticamente los enlaces `hreflang` recíprocos y el conmutador navega de una versión a la otra.

## Traducir una edición antigua al inglés

1. Crea `src/content/blog/en/<slug>.md` con el **mismo slug** que la edición española en `src/content/blog/<slug>.md`, sin modificar ninguna URL del original.
2. Escribe el frontmatter en este orden: `title`, `description`, `pubDate`, `author`, `tags`, `lang: "en"`. El título sigue la regla `Tech Radar: <headline>` derivada de la historia principal (fallback `Tech Radar — <date>`); la `description` se toma de la primera frase del lead en inglés y no puede repetir la plantilla genérica.
3. Respeta los marcadores de la plantilla inglesa: lead sin encabezado, `## TL;DR` (≤ 6 viñetas de una línea con enlace), `> **Why it matters:** …` en cada historia, cierre `## What to watch tomorrow` o firma en cursiva con enlace interno, sin URLs crudas, sin emojis en encabezados ni metadatos internos (`Execution:`, `Cut-off time:`, `Internal note`, `Note to self`). La norma completa está en [`docs/blog/radar-post-template.md`](docs/blog/radar-post-template.md).
4. Valida la traducción con:

```bash
node scripts/blog/validate-post.mjs --archive --lang en src/content/blog/en/<slug>.md
```

Las traducciones son fieles: mismas URL, cifras y citas; los nombres propios, marcas y productos no se traducen.

## Añadir una página y sus cadenas ES/EN

1. Crea el fichero en `src/pages/<ruta>/index.astro` (o `src/pages/<ruta>.astro`) e importa [`src/layouts/Layout.astro`](src/layouts/Layout.astro).
2. Pasa `title`, `description` y, si aplica, `defaultLang="es"` para páginas servidas en español por defecto (el blog español y las páginas legales lo hacen; el resto del sitio usa `en`). Las páginas del blog en inglés pasan además `hreflang`, `counterpartUrl` y `rssUrl="/en/blog/rss.xml"`.
3. Para los textos de cabecera, pie y elementos comunes, usa `data-i18n="clave"` o `data-i18n-placeholder="clave"` y añade la clave en los diccionarios `en` y `es` de `Layout.astro`.
4. Para cadenas propias de la página, añade un bloque `<script id="i18n-page-translations" type="application/json">` con la forma `{ "en": { "clave": "..." }, "es": { "clave": "..." } }` usando `serializeJsonLd` de `src/lib/jsonld.ts`, de modo que se fusione con los diccionarios globales.
5. Comprueba en el navegador que el conmutador traduce en ambos sentidos y que `<html lang>` coincide con el idioma mostrado; evita claves i18n crudas en el HTML.

Fuera del blog, el i18n es client-side con `localStorage` (`sabatech-lang`): si el visitante tiene una preferencia guardada, se aplica aunque el servidor haya renderizado la página en el otro idioma. En las rutas bilingües del blog (`/blog/*` y `/en/blog/*`), `Layout.astro` usa `data-counterpart-url` para navegar a la versión contraparte cuando existe y solo traduce la interfaz cuando no hay traducción.

## Formulario de contacto y Resend

`ContactForm.astro` envía un `POST` JSON a `/api/contact`; la Pages Function [`functions/api/contact.ts`](functions/api/contact.ts) delega en [`src/lib/contact.ts`](src/lib/contact.ts), que valida los campos, aplica un honeypot y un límite de 5 envíos por IP y hora, y llama a la API de Resend.

Variables de entorno (Cloudflare Pages → *Settings* → *Environment Variables*; **nunca en el repositorio**):

| Variable | Uso |
|----------|-----|
| `RESEND_API_KEY` | Clave de solo envío de Resend; sin ella `/api/contact` responde `503 email_not_configured` y no simula éxito. |
| `CONTACT_FROM` | Remitente verificado (por defecto, el sandbox de Resend). |
| `CONTACT_TO` | Destinatario corporativo (por defecto, `jmsabaris@sabatech.dev`). |
| `CONTACT_SUBJECT` | Asunto del correo (por defecto, `New contact form message`). |

La entrega al correo corporativo requiere además el dominio de envío verificado en Resend. No existe cola ni reintento: si Resend falla, el endpoint responde `502` y el mensaje de error se muestra al usuario.

## Pruebas y gates de CI

| Objetivo | Comando local | Job de CI |
|----------|---------------|-----------|
| Tipos de Astro y TS | `npm run check` | `quality` |
| Unitarios (`node --test`) | `npm test` | `unit` |
| Build de producción | `npm run build` | `integration` |
| Enlaces, sitemap, `robots.txt`, JSON-LD, `h1`, `_headers`, `404.html` | `node scripts/ci/check-dist.mjs dist` | `integration` |
| Escenario bilingüe sobre `dist/` (sin aserciones omitidas) | `node scripts/ci/bilingual-scenario.mjs` | `integration` |
| Formato de todas las ediciones del radar | `npm run test:blog-archive` | `integration` |
| Custodia de URLs y cifras del blog sobre `dist/` | `npm run test:blog-custody` | `integration` |
| Navegador, consola limpia y axe | `npx playwright install chromium` (primera vez) y `npm run test:e2e` | `e2e` |
| Secretos, semgrep y `npm audit` | gitleaks / semgrep / `npm audit --audit-level=high` | `sast` (y semanal) |
| CodeQL | análisis `javascript-typescript` | `codeql` (y semanal) |

Ejecuta la secuencia local completa antes de abrir un pull request:

```bash
npm ci
npm run check
npm test
npm run build
node scripts/ci/check-dist.mjs dist
npm run test:blog-archive
npm run test:blog-custody
npm run test:e2e
```

`main` está protegido por un ruleset que exige los seis checks obligatorios (`codeql`, `e2e`, `integration`, `quality`, `sast`, `unit`); ninguna rama debe fusionarse sin vista previa de Cloudflare Pages en éxito.

## Desplegar y revertir

**Despliegue:** fusionar el pull request en `main` (o dejar que `automerge-radar` lo haga). Cloudflare Pages detecta el push a `main`, ejecuta `npm run build` y publica `dist/` en `sabatech-dev.pages.dev` y `www.sabatech.dev`. El script `npm run deploy` es la ruta heredada de autoalojamiento con rsync y nginx; no es la ruta de producción. `vercel.json` no se usa.

**Reversión:** localiza el commit de fusión en `main` y revierte la fusión:

```bash
git log --oneline --first-parent main
git revert -m 1 <hash-del-commit-de-fusion>
git push origin main
```

El push desencadena un nuevo despliegue de Cloudflare Pages con el estado anterior. Como alternativa, en el panel de Cloudflare Pages puedes seleccionar un despliegue anterior y usar *Rollback to this deployment*; hazlo solo si el estado de `main` ya coincide, para evitar que el siguiente push a `main` vuelva a publicar la versión revertida.

## Checklist

- [ ] Sin credenciales ni tokens en ficheros del repositorio.
- [ ] Cadenas nuevas presentes en los diccionarios `en` y `es` cuando las usa el layout.
- [ ] Posts del radar validados con `--new` (y `--new --lang en` para la edición inglesa) antes de publicar.
- [ ] Titulares específicos y descripciones derivadas del lead, sin plantillas repetidas ni títulos con fecha.
- [ ] `npm run check`, `npm test`, `npm run build`, `node scripts/ci/bilingual-scenario.mjs` y los gates del blog en verde.

## Siguiente paso

Detalles de infraestructura y DNS en [`DEPLOY.md`](DEPLOY.md); decisiones pendientes en [`roadmap.md`](roadmap.md).
