# Arquitectura de sabatech.dev

sabatech.dev es un sitio estático generado con **Astro 7** y desplegado desde `main` en **Cloudflare Pages** (`sabatech-dev.pages.dev`, dominio canónico `www.sabatech.dev`). Una Pages Function en `functions/api/contact.ts` añade el único comportamiento dinámico: el envío del formulario de contacto mediante Resend. El código fuente, las pruebas y la configuración viven en este repositorio; la infraestructura de dominio y reglas de borde se gestiona en la cuenta de Cloudflare.

## Ruta rápida

1. Revisa la sección **Decisiones** para entender el modelo de despliegue y los límites del i18n.
2. Sigue los diagramas de **Flujos** para localizar cualquier proceso (build, contacto, blog, idioma).
3. Consulta [`DEPLOY.md`](DEPLOY.md) para la operación diaria y [`manual_usuario.md`](manual_usuario.md) para los comandos.

## Stack y fuentes de verdad

| Capa | Tecnología | Fuente |
|------|-----------|--------|
| Generación estática | Astro 7 (`^7.4.12`), `@astrojs/mdx`, `@astrojs/sitemap` | [`package.json`](package.json), [`astro.config.mjs`](astro.config.mjs) |
| Estilos | Tailwind CSS 4 vía `@tailwindcss/vite` | [`src/styles/global.css`](src/styles/global.css), [`src/styles/tokens.css`](src/styles/tokens.css) |
| Tipografía | Autoalojada con `@fontsource-variable/*` (latin/latin-ext, `font-display: swap`) | [`src/styles/global.css`](src/styles/global.css) |
| Tipado | `astro/tsconfigs/strict` | [`tsconfig.json`](tsconfig.json) |
| Contenido | Colección `blog` de Astro (Markdown, con campo `lang: "es" \| "en"`) | [`src/content.config.ts`](src/content.config.ts), `src/content/blog/`, `src/content/blog/en/` |
| Backend | Cloudflare Pages Function + Resend | [`functions/api/contact.ts`](functions/api/contact.ts), [`src/lib/contact.ts`](src/lib/contact.ts) |
| Entorno | Node.js >= 22.12.0, gestor npm (`package-lock.json`) | [`package.json`](package.json) |
| CI | GitHub Actions (Node 24) | [`.github/workflows/ci.yml`](.github/workflows/ci.yml) |

## Flujos

### Build y despliegue

```mermaid
flowchart LR
  subgraph Repo["Repositorio GitHub"]
    MAIN["rama main"]
    PR["pull request"]
  end
  subgraph CI["GitHub Actions · ci.yml"]
    CHECKS["quality · unit · integration · e2e · sast · codeql"]
    AUTOMERGE["automerge-radar"]
  end
  subgraph CF["Cloudflare"]
    PAGES["Cloudflare Pages<br/>npm run build → dist/"]
    FN["functions/api/contact.ts<br/>Pages Function"]
    EDGE["Borde Cloudflare<br/>_headers · _redirects · DNS · WAF"]
  end
  USER["Visitante · www.sabatech.dev"]

  PR --> CHECKS
  MAIN --> CHECKS
  CHECKS --> AUTOMERGE
  PR -->|vista previa| PAGES
  MAIN -->|push| PAGES
  PAGES --> FN
  PAGES --> EDGE
  FN --> EDGE
  EDGE --> USER
```

El repositorio no tiene job de despliegue en GitHub Actions: Cloudflare Pages está conectado a GitHub y compila `main` con `npm run build` y directorio de salida `dist`. Cada pull request genera además una vista previa; `main` está protegido por un ruleset que exige los seis checks obligatorios del CI. El script `npm run deploy` (build, `rsync` a `/srv/sabatech.dev/www/` y recarga de nginx) es una vía heredada de autoalojamiento, no la ruta de producción. `vercel.json` permanece en el repositorio como resto histórico y no se usa en producción.

### Formulario de contacto

```mermaid
sequenceDiagram
  participant U as Visitante
  participant F as ContactForm.astro
  participant API as /api/contact<br/>functions/api/contact.ts
  participant H as src/lib/contact.ts
  participant R as Resend API
  U->>F: rellena y envía JSON
  F->>API: POST /api/contact
  API->>H: handleContactPost(request, env)
  H->>H: valida campos, honeypot y límite por IP
  alt sin RESEND_API_KEY
    H-->>F: 503 email_not_configured (sin simular éxito)
  else clave configurada
    H->>R: POST https://api.resend.com/emails
    R-->>H: 200 o error
    H-->>F: 200 success / 429 / 502
  end
```

`src/lib/contact.ts` es un módulo sin dependencias de framework compartido por la Pages Function y por los tests unitarios. Aplica CORS restringido al mismo origen, establece cabeceras de seguridad en la respuesta (las respuestas de Pages Function no pasan por [`public/_headers`](public/_headers)), limita los envíos a 5 por IP y hora mediante la Cache API de Cloudflare y rechaza el cuerpo si falta `RESEND_API_KEY` en lugar de fingir una entrega.

### Publicación diaria bilingüe del Radar Tecnológico

```mermaid
sequenceDiagram
  participant CRON as Cron «Tech Radar Diario»<br/>20:00 Europe/Madrid
  participant REP as reports/cron/tech-radar/<br/>AAAA-MM-DD.md + AAAA-MM-DD.en.md
  participant PUB as Cron «blog-radar-diario»<br/>scripts/publish-daily-radar.sh
  participant VAL as scripts/blog/validate-post.mjs<br/>--new · --new --lang en
  participant PR as rama radar/AAAA-MM-DD<br/>pull request a main
  participant CI as CI · seis jobs<br/>+ bilingual-scenario.mjs
  participant AM as automerge-radar
  participant CF as Cloudflare Pages
  participant WD as Cron «Radar Watchdog»<br/>23:00 Europe/Madrid
  participant TG as Telegram

  CRON->>REP: escribe informe ES e informe EN
  REP-->>PUB: informe disponible (fecha o hasta 2 días atrás)
  PUB->>VAL: valida post ES y, si existe, post EN
  alt validación fallida (código 3)
    VAL-->>PUB: fallos por regla y línea
    PUB-->>PR: sin commit, rama ni PR
  else validación correcta (código 0)
    VAL-->>PUB: posts válidos
    PUB->>PR: commit ES + EN en worktree efímero y abre PR
    opt falta AAAA-MM-DD.en.md
      PUB->>PR: añade «English edition pending.» al cuerpo del PR
    end
    PR->>CI: quality · unit · integration · e2e · sast · codeql
    CI-->>AM: seis checks en verde
    AM->>PR: gh pr merge --auto --merge si cumple las condiciones
    PR->>CF: push a main → npm run build → dist/
  end
  WD->>PR: comprueba PR radar/* abiertos > 24 h
  WD->>CF: compara sitemap en vivo con último informe
  WD-->>WD: reports/cron/radar-watchdog/AAAA-MM-DD.md
  WD->>TG: líneas ALERT: cuando hay retraso o informe ausente
```

`scripts/publish-daily-radar.sh` genera los dos posts en un temporal y solo los mueve al worktree efímero `radar-<fecha>` cuando pasan la validación. Si aparece después el informe `.en.md`, una nueva ejecución añade solo la edición inglesa (backfill) sin reescribir la española.

**Vigilante operativo.** `~/.openclaw/workspace/scripts/radar-watchdog.sh` se ejecuta a las 23:00 (Europe/Madrid), con margen tras la publicación de las 20:15 y su CI, y escribe `reports/cron/radar-watchdog/AAAA-MM-DD.md`. Comprueba tres condiciones y emite líneas `ALERT:` que el cron retransmite a Telegram: un PR `radar/*` abierto más de 24 horas, una última edición del sitemap en vivo anterior al último informe de `reports/cron/tech-radar`, o la ausencia del informe del día a partir de las 21:00.

### Modelo bilingüe del blog

La versión **española es canónica** (`x-default`); la inglesa comparte slug y se enlaza con ella de forma recíproca solo cuando ambos ficheros existen y no son borradores.

| Pieza | Comportamiento |
|-------|----------------|
| Contenido | `src/content/blog/<slug>.md` (español) y `src/content/blog/en/<slug>.md` (inglés), con `lang: "en"` en el frontmatter inglés; la colección `blog` usa `glob("**/*.{md,mdx}")` sobre `src/content/blog`. |
| Rutas | `/blog` y `/blog/<slug>` en español; `/en/blog` y `/en/blog/<slug>` en inglés; ambos índices paginan a 12 entradas por página y agrupan por mes. |
| Feeds | `/blog/rss.xml` (`<language>es</language>`) y `/en/blog/rss.xml` (`<language>en</language>`), con todos los posts publicados de cada idioma y `lastBuildDate` del más reciente. |
| `hreflang` | `es`, `en` y `x-default` en el `<head>` y en el sitemap (`<xhtml:link rel="alternate">`), con `<lastmod>` de `updatedDate ?? pubDate`; `x-default` apunta a la contraparte española cuando existe. |
| Metadatos | `<html lang>` (`es`/`en`), `inLanguage` en `BlogPosting` y `Blog` JSON-LD, y `rssUrl` apropiado por idioma. |
| Conmutador | `Layout.astro` recibe `counterpartUrl` y lo guarda en `data-counterpart-url`; `toggleLang()` llama a `window.location.assign(counterpartUrl)` cuando existe traducción y solo cambia cadenas y `documentElement.lang` cuando no. |
| Listado de texto | `llms.txt` incluye las secciones «Blog» y «Blog (English)» y ambos enlaces RSS. |

Los enlaces alternos de página de índice conservan el número de página (`/blog/2/` ↔ `/en/blog/2/`) y solo se emiten para páginas que existen en cada idioma.

### Internacionalización del layout

```mermaid
flowchart LR
  SSR["Layout.astro<br/>defaultLang (en por defecto; es en blog y legales)"]
  HTML["HTML servido<br/>lang + texto del servidor"]
  LS["localStorage sabatech-lang"]
  DICT["diccionarios en y es<br/>+ data-i18n-json de página"]
  TOGGLE["#lang-toggle / #lang-toggle-mobile"]
  DOM["data-i18n · data-i18n-placeholder<br/>documentElement.lang"]

  SSR --> HTML
  LS -->|preferencia guardada| DICT
  HTML -->|sin preferencia| DICT
  TOGGLE --> LS
  DICT --> DOM
```

La traducción es **client-side** y se aplica en ambas direcciones: `Layout.astro` lee `sabatech-lang` y, si existe, sobrescribe el idioma con el que el servidor renderizó la página; al conmutar se actualizan los atributos `data-i18n`, los `placeholder` y `<html lang>`, y se emite el evento `sabatech:lang-change`. Las claves de página se aportan en el bloque `#i18n-page-translations` y se fusionan con los diccionarios del layout. Límite conocido: fuera del blog, el HTML inicial y los metadatos del servidor no cambian con la preferencia guardada, por lo que el contenido particular de cada página debe declararse en ambos idiomas; las páginas legales se sirven en español por defecto y el resto del sitio en inglés. En el blog, las rutas `/en/blog/*` son contenido servido en inglés y el conmutador navega a la contraparte cuando existe (detalle en **Modelo bilingüe del blog**).

## Estructura de directorios

```text
.
├── .github/workflows/ci.yml       # calidad, unitarios, integración, e2e, sast, codeql, automerge-radar
├── docs/                          # documentación viva y docs/archive/ (instantáneas históricas)
├── functions/api/contact.ts       # Pages Function POST/OPTIONS /api/contact
├── openspec/changes/              # decisiones y especificaciones de cambios
├── public/
│   ├── _headers                   # caché, HSTS, CSP y cabeceras de seguridad
│   ├── _redirects                 # redirecciones 301 de Cloudflare Pages
│   ├── robots.txt                 # sitemap-index.xml canónico con www
│   └── brand/                     # logotipos regenerables
├── scripts/
│   ├── blog/                      # validador, transformador y utilidades del radar
│   ├── brand/generate-brand.mjs   # generación de assets de marca
│   ├── ci/                        # check-dist.mjs, check-blog-custody.mjs y bilingual-scenario.mjs
│   └── publish-daily-radar.sh     # publicación bilingüe del radar por pull request
├── src/
│   ├── components/                # Layout y componentes reutilizables
│   ├── content/blog/              # ediciones ES del Radar Tecnológico y anuncio inicial
│   │   └── en/                    # ediciones EN con el mismo slug
│   ├── layouts/Layout.astro       # cabecera, pie, JSON-LD, hreflang, i18n
│   ├── lib/contact.ts             # lógica del formulario y envío por Resend
│   ├── pages/                     # rutas del sitio, blog paginado, RSS, llms.txt
│   └── styles/                    # tokens.css, global.css, blog-post.css
└── tests/
    ├── e2e/site.spec.ts           # Playwright + axe sobre dist/
    ├── fixtures/blog/             # posts de prueba del validador
    └── unit/                      # tests node --test
```

## Decisiones clave

| Tema | Decisión y motivo |
|------|------------------|
| Sitio estático | Astro genera HTML en build; solo `/api/contact` requiere cómputo en el borde. Menor superficie de ataque y cacheo sencillo. |
| Fuentes | Autoalojadas con `@fontsource-variable` y CSP `font-src 'self'`: sin dependencia de terceros ni peticiones a Google Fonts. |
| Cabeceras | [`public/_headers`](public/_headers) fija caché inmutable para `/_astro/*` y `/fonts/*`, HSTS y CSP para todo el sitio. Las respuestas de la Pages Function las fija `src/lib/contact.ts`. |
| Dominio | `www.sabatech.dev` es canónico (`astro.config.mjs`, `robots.txt` y sitemap); el ápice redirige 301 a `www`. |
| Redirecciones | `public/_redirects` publica `/orquestacion` → `/asistente-conversacional` con 301 y evita contenido duplicado. |
| Página 404 | `src/pages/404.astro` genera `dist/404.html`; `scripts/ci/check-dist.mjs` exige su presencia en cada build. |
| Blog | Bilingüe: ES canónico en `/blog` y EN en `/en/blog`, 12 entradas por página agrupadas por mes; `[slug].astro` excluye `draft: true`; feeds completos en `/blog/rss.xml` y `/en/blog/rss.xml`. |
| Datos estructurados | Un único nodo `Organization` con `@id` en `Layout.astro`, con `contactPoint` y `sameAs`; `BlogPosting` y `Blog` declaran `inLanguage`; el sitemap incluye `<lastmod>` y alternancias `hreflang` en las entradas del blog. |
| i18n | Conmutador ES/EN en cliente con `localStorage`, bidireccional y con `<html lang>` sincronizado; en el blog navega a la contraparte mediante `counterpartUrl`, mientras que el resto del sitio solo traduce la interfaz. |
| Identidad | Paleta P1 Deep Tech Cyan+, tipografía T1 y logotipo L1 Escudo-circuito; detalle en [`docs/brand-guidelines.md`](docs/brand-guidelines.md) y [`docs/design-system.md`](docs/design-system.md). |

## Mapa de pruebas y CI

| Verificación | Comando | Dónde se ejecuta |
|--------------|---------|-----------------|
| Tipos | `npm run check` (`astro check`) | Job `quality` |
| Unitarios | `npm test` (`node --test "tests/unit/**/*.test.ts"`) | Job `unit` |
| Build + verificación de `dist/` | `npm run build` + `node scripts/ci/check-dist.mjs dist` | Job `integration` |
| Escenario bilingüe sin omisiones | `node scripts/ci/bilingual-scenario.mjs` | Job `integration` (tras el build) |
| Custodia y formato del blog | `npm run test:blog-archive` y `npm run test:blog-custody` | Job `integration` (tras el build) |
| Navegador, accesibilidad y conmutador | `npm run test:e2e` (Playwright + axe, `tests/e2e/blog.spec.ts`) | Job `e2e` |
| Secretos, SAST y dependencias | gitleaks, semgrep, `npm audit --audit-level=high` | Job `sast` (también semanal) |
| Análisis de código | CodeQL `javascript-typescript` | Job `codeql` (también semanal) |
| Fusión automática del radar | `gh pr merge --auto --merge` | Job `automerge-radar`, tras los seis anteriores |

`automerge-radar` solo actúa si la rama de origen empieza por `radar/`, el autor es `SabaTech-dev` y todos los archivos modificados encajan con `src/content/blog/radar-tecnologico-*.md`; en cualquier otro caso no hace nada y registra el motivo.

## Checklist

- [ ] Los cambios de contenido pasan `npm run check`, `npm test` y `npm run build`.
- [ ] Los cambios en el blog pasan `npm run test:blog-archive` y `npm run test:blog-custody`.
- [ ] Ninguna rama se fusiona sin vista previa de Cloudflare Pages en éxito y CI en verde.
- [ ] Las credenciales de Resend y de Cloudflare viven en variables de entorno, nunca en el repositorio.

## Siguiente paso

Consulta [`DEPLOY.md`](DEPLOY.md) para la configuración de despliegue y [`manual_usuario.md`](manual_usuario.md) para el flujo de trabajo diario; los pendientes están en [`roadmap.md`](roadmap.md).
