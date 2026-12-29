# Manual de uso del equipo de sabatech.dev

Guía práctica para desarrollar, publicar contenido, verificar cambios y desplegar el sitio. La fuente normativa del blog es [`docs/blog/radar-post-template.md`](docs/blog/radar-post-template.md); la descripción técnica del sistema está en [`arquitectura.md`](arquitectura.md).

## Ruta rápida

1. `npm ci` y `npm run dev` para trabajar en local (`http://localhost:4321`).
2. Para una edición del radar: redactar siguiendo la plantilla, validar con `--new` y publicar con `scripts/publish-daily-radar.sh`.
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
| Frontmatter | `title`, `description` y `pubDate` obligatorios y no vacíos; título «Radar Tecnológico: <titular del día>». |

Validación en modo estricto (posts nuevos):

```bash
node scripts/blog/validate-post.mjs --new src/content/blog/radar-tecnologico-AAAA-MM-DD.md
```

Para las ediciones históricas ya transformadas se usa `--archive <fichero>`: aplica las mismas reglas excepto `tldr`, `closing` y `wall`. El comando `npm run test:blog-archive` valida todas las ediciones del archivo a la vez y el CI lo ejecuta en el job `integration`.

### Si la validación falla (código de salida 3)

`scripts/publish-daily-radar.sh` valida el post en un temporal antes de escribirlo en el repositorio. Con código `3` muestra `VALIDATION_FAILED` y la lista de fallos con regla y número de línea; **no crea commit, rama ni pull request**, y elimina el temporal. Corrige cada fallo en el informe o en el post y relanza el script. El validador devuelve `1` cuando se invoca directamente; el `3` es el código que devuelve el publicador al detectar ese fallo. Otros códigos del publicador: `1` sin informe disponible, `2` error de git/worktree, `4` fallo de commit o push, `5` conflicto de rebase (solo en `PUBLISH_MODE=direct`).

## Publicar una edición (modo pull request)

`PUBLISH_MODE=pr` es el comportamiento por defecto:

```bash
scripts/publish-daily-radar.sh            # fecha de hoy; busca también hasta 2 días atrás
scripts/publish-daily-radar.sh 2026-12-29 # fecha concreta
```

El script deriva el título, genera el post con el frontmatter, lo valida en modo estricto, crea la rama `radar/<fecha>` en un worktree efímero (`<repo>-worktrees/radar-<fecha>`) sin cambiar la rama del checkout principal, hace commit y push, abre un pull request contra `main` con `gh` y solicita la fusión automática. El job `automerge-radar` del CI repite esa solicitud cuando los seis checks están en verde y el PR cumple las tres condiciones (rama `radar/*`, autor `SabaTech-dev`, solo archivos `src/content/blog/radar-tecnologico-*.md`).

Con `PUBLISH_MODE=direct` se conserva la vía antigua de commit y push directos a `main`; úsala solo si se pide expresamente. Tras la fusión, Cloudflare Pages compila `main` y publica el post; el feed `/blog/rss.xml` (español, todos los posts publicados) se actualiza en el mismo despliegue.

## Añadir una página y sus cadenas ES/EN

1. Crea el fichero en `src/pages/<ruta>/index.astro` (o `src/pages/<ruta>.astro`) e importa [`src/layouts/Layout.astro`](src/layouts/Layout.astro).
2. Pasa `title`, `description` y, si aplica, `defaultLang="es"` para páginas servidas en español por defecto (el blog y las páginas legales lo hacen; el resto del sitio usa `en`).
3. Para los textos de cabecera, pie y elementos comunes, usa `data-i18n="clave"` o `data-i18n-placeholder="clave"` y añade la clave en los diccionarios `en` y `es` de `Layout.astro`.
4. Para cadenas propias de la página, añade un bloque `<script id="i18n-page-translations" type="application/json">` con la forma `{ "en": { "clave": "..." }, "es": { "clave": "..." } }` usando `serializeJsonLd` de `src/lib/jsonld.ts`, de modo que se fusione con los diccionarios globales.
5. Comprueba en el navegador que el conmutador traduce en ambos sentidos y que `<html lang>` coincide con el idioma mostrado; evita claves i18n crudas en el HTML.

El i18n es client-side con `localStorage` (`sabatech-lang`): si el visitante tiene una preferencia guardada, se aplica aunque el servidor haya renderizado la página en el otro idioma.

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
- [ ] Posts del radar validados con `--new` antes de publicar.
- [ ] `npm run check`, `npm test`, `npm run build` y los gates del blog en verde.

## Siguiente paso

Detalles de infraestructura y DNS en [`DEPLOY.md`](DEPLOY.md); decisiones pendientes en [`roadmap.md`](roadmap.md).
