# Changelog

Todos los cambios notables de este proyecto se documentarán en este archivo.

El formato está basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/),
y este proyecto adhiere a [Semantic Versioning](https://semver.org/lang/es/spec/v2.0.0.html).

## [Unreleased]

### Added
- Licencia del repositorio: PolyForm Noncommercial 1.0.0 (`LICENSE`), reflejada en el README y en el pie del sitio.
- **Blog bilingüe (español canónico e inglés)**: rutas `/en/blog`, `/en/blog/<slug>`, `hreflang` recíproco (`es`, `en`, `x-default`) en páginas y sitemap, feed `/en/blog/rss.xml`, `inLanguage` en JSON-LD y `<html lang>` por idioma; el conmutador navega a la contraparte cuando existe traducción y solo cambia la interfaz cuando no.
- **Contenido y validación en inglés**: campo `lang` en la colección `blog`, directorio `src/content/blog/en/`, marcadores ingleses en la plantilla (`docs/blog/radar-post-template.md`) y opción `--lang en` en `scripts/blog/validate-post.mjs` (`--new` y `--archive`).
- **Publicación diaria bilingüe**: `scripts/publish-daily-radar.sh` genera y valida los posts ES y EN en el mismo pull request, marca `English edition pending.` si falta el informe `.en.md` y permite completar la traducción después; 53 ediciones inglesas del histórico traducidas.
- **Titulares y descripciones específicos**: ninguna edición conserva un título genérico con fecha (en español ni en inglés), con descripciones propias por edición y guard unitario de títulos duplicados o de plantilla.
- **Escenario bilingüe en CI**: `node scripts/ci/bilingual-scenario.mjs` en el job `integration`, más cobertura unitaria y e2e de alternancias, feeds, sitemap y conmutador.
- **Vigilante del radar**: guion `radar-watchdog.sh` y cron diario a las 23:00 que avisa si un PR `radar/*` lleva más de 24 horas abierto o si la última edición publicada no alcanza al último informe del radar.
- **Manifest y Dependabot**: `public/site.webmanifest` enlazado desde `Layout.astro` y `.github/dependabot.yml` para npm y GitHub Actions (agrupado minor/patch, sin majors, cooldown de 7 días).

### Changed
- `scripts/publish-daily-radar.sh` deriva la `description` del frontmatter de la primera frase del párrafo de entrada del informe (≤ 160 caracteres) en lugar de reutilizar una descripción de plantilla.
- Dependencias parche/minor actualizadas: Astro 7.5.5, Vite 8.4.6, Tailwind CSS 4.3.5, `@astrojs/mdx` 7.0.8, `@astrojs/rss` 4.0.20 y `@astrojs/sitemap` 3.7.8; `packageManager` fijado a npm 11.21.3.
- Contenido de negocio: `/saba-agent-os` cambia «99.9% Uptime» por el dato verificable «1.500+ tareas completadas» (se mantiene «200+ Tasks/Month»); CTAs unificadas («Solicitar auditoría gratuita» / «Request a free audit», «Más sobre…» / «More about…»); fuera superlativos no demostrables y emojis en encabezados.

### Fixed
- El publicador deja de bloquearse cuando ya existe un PR fusionado o cerrado en la rama `radar/<fecha>`: sólo cuenta un PR abierto (`gh pr list --state open`) y un resultado `null` equivale a ningún PR; un push rechazado falla con código 4 e indica la rama que hay que borrar.
- Validador inglés: el marcador `cron` cubre «cron at 20:15», «cron runs» y variantes; el escenario bilingüe de CI muestra la salida capturada cuando falla un comando dist; el sitemap omite `x-default` si no existe ninguna versión; el e2e ignora borradores al emparejar traducciones; tests de la guarda del publicador (directorio vacío, relativo, enlace) y de la ruta no seca con un `gh` falso.

## [0.1.0] - 2026-12-29

Renovación completa del sitio: identidad P1 Deep Tech Cyan+, blog con plantilla y validación, CI y seguridad, correcciones de contenido e idioma, y documentación del proyecto al estado vigente.

### Added

- **Identidad visual P1 Deep Tech Cyan+** (aprobada el 18-dic-2026): fondo `#0a1220`, superficie `#101c2e`, primario `#00d4ff`, violeta de IA `#7c3aed` (texto `#a78bfa`), éxito `#34d399`, texto `#e6edf7`/`#9ba3ae`; tokens canónicos en `src/styles/tokens.css` y escala de Tailwind repintada en `src/styles/global.css`.
- **Tipografía T1**: Space Grotesk (titulares), Inter (texto) y JetBrains Mono (código), autoalojadas con `@fontsource-variable` (latin/latin-ext, `font-display: swap`), sin peticiones a terceros y con CSP `font-src 'self'`.
- **Logotipo «L1 Escudo-circuito»**: S como pista de circuito con pads dentro de un escudo, componente `src/components/Logo.astro`, variantes SVG, favicon e imagen para compartir regenerables con `scripts/brand/generate-brand.mjs`.
- **Tests de marca**: `tests/unit/brand-contrast.test.ts`, `tests/unit/brand-fonts.test.ts` y `tests/unit/brand-no-legacy-colors.test.ts`; documentación en `docs/brand-guidelines.md` y `docs/design-system.md`.
- **CI completo** en `.github/workflows/ci.yml`: `quality` (`astro check`), `unit`, `integration` (build, `check-dist.mjs`, `test:blog-archive`, `test:blog-custody`), `e2e` con Playwright y axe, `sast` (gitleaks, semgrep, `npm audit`), `codeql` y `automerge-radar`; `main` protegido por un ruleset con los seis checks obligatorios.
- **Formulario funcional**: `functions/api/contact.ts` y `src/lib/contact.ts` envían por Resend al correo corporativo, con validación, honeypot, límite por IP, CORS de mismo origen y respaldo explícito `503` sin clave; HSTS y CSP por cabecera en `public/_headers`.
- **Blog con plantilla y custodia**: `docs/blog/radar-post-template.md`, `scripts/blog/validate-post.mjs` (`--new` y `--archive`), transformación idempotente del archivo con `scripts/blog/transform-archive.mjs`, publicación por pull request (`PUBLISH_MODE=pr`) y fusión automática de ediciones del radar; feed RSS en `/blog/rss.xml` en español con todos los posts publicados.
- **Página 404** (`src/pages/404.astro`) y gate que exige `404.html` en `scripts/ci/check-dist.mjs`; paginación del blog a 12 entradas por página en `src/pages/blog/[...page].astro`; redirección 301 de `/orquestacion` a `/asistente-conversacional` en `public/_redirects`.
- **Accesibilidad (WCAG 2.2 AA)**: `aria-label` en enlaces icon-only, `aria-hidden` en SVGs decorativos, `role="img"` y `aria-label` en SVGs informativos, orden secuencial de encabezados, enlace de salto, `focus-visible`, `autocomplete` y `aria-required` en el formulario, `role="status" aria-live="polite"`, landmarks semánticos y meta `theme-color`/`color-scheme`.
- **Documentación del proyecto**: `arquitectura.md`, `roadmap.md` y `manual_usuario.md`, `DEPLOY.md` actualizado al estado vigente y archivo de instantáneas históricas en `docs/archive/`.

### Changed

- **Astro 7** y dependencias actualizadas; gestor de paquetes npm (`npm ci`, `package-lock.json`).
- **Editorial y negocio**: datos de experiencia del equipo, composición de agentes, precios de QA-FRAMEWORK en beta privada, tarifas de seguridad (499 € evaluación, 1.499 € auditoría avanzada, 3.999 €/mes gestión continua), licencia única de Saba Agent OS en 189 €, ahorros recalculados y redacción sin anglicismos ni erratas.
- **Internacionalización**: conmutador ES/EN bidireccional en `src/layouts/Layout.astro` con `<html lang>` sincronizado; `/jose`, `/privacy`, `/terms` y `/cookies` servidos por defecto en español; cadenas de accesibilidad y mensajes del servidor localizados.
- **SEO y datos estructurados**: nodo único `Organization` con `@id`, `contactPoint` y `sameAs`; descripciones meta únicas; `<lastmod>` para los posts en el sitemap; canonical y `robots.txt` con `www`; borradores excluidos del blog y del feed; `llms.txt` corregido.
- **Cabeceras y rendimiento**: `public/_headers` con caché inmutable para assets con hash y fuentes autoalojadas, caché para imágenes, CSS/JS y HTML, y cabeceras de seguridad; precarga no bloqueante de fuentes y `preload-src` en la CSP.
- **Documentación**: `README.md` a versión 0.1.0 con la tabla real de jobs de CI y enlaces a la documentación vigente; `CHANGELOG.md` con una sola sección `Unreleased`.

### Fixed

- Entrega del formulario de contacto (antes simulaba éxito sin enviar nada) y protección contra abuso con límite por IP también en el código de la función.
- Cierre del riesgo de inyección por escape de `<` en datos estructurados y de HTML crudo en el contenido del blog mediante `rehype-sanitize`.
- Coherencia de la CSP de la etiqueta `meta` con la cabecera, evitando errores de consola por `frame-ancestors`.
- Corrección de erratas, tipografía numérica española, títulos y formatos de ediciones del radar sin pérdida de URLs ni cifras; aviso «not a legal entity» retirado del pie y trasladado a Términos.
- Corrección del campo `head.ref` en `automerge-radar` y del literal de la URL del RSS en `llms.txt`.

### Removed

- Carga de Google Fonts y dependencia de orígenes externos para tipografía.
- Banner «Founding Partners Program», ficha de «Coder», nombre del modelo en `/team`, «Public GA» y «Managed Security €497/dev/año».
- Código muerto: módulos `src/i18n/*.ts`, `src/components/Hero.astro`, `src/components/PricingCard.astro`, `pnpm-lock.yaml` y `pnpm-workspace.yaml`; las secciones correspondientes se retiraron de `docs/design-system.md`.

## [0.0.1] - 2026-05-07

### Initial Release

- Sitio Astro + Tailwind CSS v4
- 14 páginas: home, about, security, qa-framework, saba-agent-os, pricing, team, blog, contact
- Páginas legales: privacy, terms, cookies
- i18n client-side (EN/ES)
- Portfolio page para Jose (/jose)
- Saba-LLM-Auto-Train benchmark page
- API endpoint para contacto (/api/contact)
