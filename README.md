# SabaTech.dev - Sitio Oficial

Agencia de tecnología especializada en desarrollo de software, seguridad informática y orquestación de agentes de IA.

## 🚀 Stack Tecnológico

- **Framework:** [Astro](https://astro.build/) (Static Site Generator)
- **Hosting:** [Cloudflare Pages](https://pages.cloudflare.com/)
- **DNS:** Cloudflare
- **Versión:** 0.1.0

La documentación operativa está en [`DEPLOY.md`](DEPLOY.md), [`arquitectura.md`](arquitectura.md), [`manual_usuario.md`](manual_usuario.md) y [`roadmap.md`](roadmap.md).

## 📂 Estructura del Sitio

```
/                        - Homepage
/about                   - Sobre Nosotros
/security                - Servicios de Seguridad
/asistente-conversacional - Asistente conversacional de voz
/qa-framework            - QA-FRAMEWORK (Plataforma SaaS)
/team                    - Nuestro Equipo
/contact                 - Contacto
/blog                    - Blog de Tecnología (12 entradas por página)
/blog/rss.xml            - Feed RSS del blog (español)
/api/contact             - Pages Function de contacto (Resend)
```

`/orquestacion` redirige con 301 a `/asistente-conversacional`.

## 🎨 Branding

Identidad **P1 Deep Tech Cyan+** (aprobada el 18-dic-2026). Detalle completo en [`docs/brand-guidelines.md`](docs/brand-guidelines.md).

- **Color de fondo:** `#0a1220` (deep tech navy) · **Superficie:** `#101c2e`
- **Color primario:** `#00d4ff` (deep tech cyan) · **Hover:** `#00b4dd`
- **Acento IA:** `#7c3aed` (violeta, reservado a secciones de IA; texto `#a78bfa`)
- **Texto:** `#e6edf7` / secundario `#9ba3ae` · **Éxito:** `#34d399`
- **Tipografía:** Space Grotesk (titulares), Inter (texto), JetBrains Mono (código) — autoalojadas vía `@fontsource-variable`, subconjuntos latin/latin-ext
- **Logotipo:** «L1 Escudo-circuito» — S como pista de PCB con pads dentro de un escudo (`public/brand/`, regenerable con `node scripts/brand/generate-brand.mjs`)
- **Nombre profesional:** SabaTech
- **Gaming/Personal:** Joker

## 🛠️ Comandos de Desarrollo

| Comando | Acción |
|---------|--------|
| `npm ci` | Instala dependencias desde `package-lock.json` |
| `npm run dev` | Servidor local en `localhost:4321` |
| `npm run build` | Build para producción en `dist/` |
| `npm run preview` | Previsualizar build localmente |
| `npm run check` | Chequeo de tipos (`astro check`) |
| `npm test` | Tests unitarios (`node --test`) |
| `npm run test:e2e` | Tests de navegador con Playwright y axe |
| `npm run test:blog-archive` | Validación de formato de todas las ediciones del radar |
| `npm run test:blog-custody` | Custodia de URLs del blog sobre `dist/` |

## 🔧 Integración continua (CI)

El workflow `.github/workflows/ci.yml` ejecuta estos jobs en cada push a `main` y en cada pull request (SAST y CodeQL también cada semana). No hay job de despliegue: Cloudflare Pages publica al llegar a `main`.

| Job | Qué comprueba |
|-----|---------------|
| `quality` | Chequeo de tipos con `astro check` |
| `unit` | Tests unitarios con `npm test` (`tests/unit/**/*.test.ts`, `node --test`) |
| `integration` | Build de producción, verificación de `dist/` con `scripts/ci/check-dist.mjs` (enlaces internos, sitemap, robots.txt, JSON-LD válido, un solo `h1` por página, `_headers` y `404.html` presentes, sitio servible) y los gates del blog: `npm run test:blog-archive` y `npm run test:blog-custody` |
| `e2e` | Recorrido con Playwright + axe (Chromium): inicio, página de servicio, post del blog, cambio de idioma ES/EN, cero errores de consola y sin violaciones axe `serious`/`critical` |
| `sast` | Secretos con gitleaks, análisis estático con semgrep (`p/javascript`, `p/typescript`, `p/owasp-top-ten`) y `npm audit --audit-level=high` |
| `codeql` | Análisis de seguridad CodeQL (`javascript-typescript`) con subida a Code Scanning |
| `automerge-radar` | Tras los seis jobs anteriores, activa `gh pr merge --auto --merge` solo para PR de ramas `radar/*`, autor `SabaTech-dev` y archivos exclusivamente `src/content/blog/radar-tecnologico-*.md` |

### Ejecutar en local

```bash
npm ci                          # dependencias
npm run check                   # astro check
npm test                        # tests unitarios
npm run build                   # build de producción
node scripts/ci/check-dist.mjs dist   # verificación de dist/
npx playwright install chromium       # solo la primera vez
npx playwright test             # tests e2e
```

### Publicación del radar diario por pull request

El comportamiento por defecto de `scripts/publish-daily-radar.sh` es el flujo por pull request (`PUBLISH_MODE=pr`): genera y valida el post, crea la rama `radar/<fecha>` en un worktree efímero, la sube y abre un pull request con `gh`. El checkout principal nunca cambia de rama. Con `PUBLISH_MODE=direct` se conserva el comportamiento anterior (commit y push directos a `main`) para quien lo pida expresamente.

Automatización (`job automerge-radar` en `.github/workflows/ci.yml`): cuando el pull request procede de una rama `radar/*`, su autor es `SabaTech-dev` y los archivos cambiados son exclusivamente `src/content/blog/radar-tecnologico-*.md`, el job activa `gh pr merge --auto --merge`, que fusiona en cuanto el CI esté en verde; en cualquier otro caso no hace nada y registra en el log qué condición falló.

Qué necesita el repositorio para que la fusión automática espere al CI: un ruleset de rama sobre `main` que exija como checks obligatorios los seis nombres exactos de los jobs — `codeql`, `e2e`, `integration`, `quality`, `sast`, `unit` — y que bloquee la fusión mientras no estén en verde. Con `--auto`, GitHub confirma el pull request y lo fusiona automáticamente cuando esos checks pasan.

Además tiene que estar activado «Allow auto-merge» en los ajustes del repositorio (ya lo está desde el 18-dic-2026) y, para no dejar ramas sueltas, «Automatically delete head branches». El publicador pide la fusión automática al abrir el pull request, y el job `automerge-radar` repite la petición como respaldo.

Flujo detallado:

1. El script genera el post del día en un temporal, lo valida en modo estricto y crea la rama `radar/<fecha>` desde `origin/main` en un worktree efímero.
2. Hace commit del nuevo `.md` en esa rama y la sube.
3. Abre el pull request (o enlaza el existente); el CI ejecuta los seis jobs sobre ella (incluidos `test:blog-archive` y `test:blog-custody` en `integration`) y `automerge-radar` la fusiona si cumple las condiciones.
4. Cloudflare Pages despliega al llegar a `main`.

Consulta [`manual_usuario.md`](manual_usuario.md) para la redacción, validación y resolución de fallos (código 3).

## 📦 Deployment

### Automático
Cada push a la rama `main` en GitHub desencadena un despliegue automático en Cloudflare Pages (`sabatech-dev.pages.dev`, dominio canónico `www.sabatech.dev`), con `functions/api/contact.ts` para el formulario y `public/_headers` y `public/_redirects` en el borde. Para revertir, revierte el commit de fusión en `main`.

### Documentación
Configuración vigente, DNS, variables de entorno y ruta heredada de autoalojamiento en [`DEPLOY.md`](DEPLOY.md); diagramas y decisiones en [`arquitectura.md`](arquitectura.md); pendientes en [`roadmap.md`](roadmap.md).

## 🔧 Configuración

### DNS Records (Cloudflare)
- **Nameservers:** `marjory.ns.cloudflare.com`, `ganz.ns.cloudflare.com`
- **SSL:** Full (Strict)
- **Proxy:** ☑️ Proxied (orange cloud icon)

### Build Settings (Cloudflare Pages)
- **Framework preset:** Astro
- **Build command:** `npm run build`
- **Build output directory:** `dist`

## 📄 Licencia

Este repositorio se publica bajo la [PolyForm Noncommercial License 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0) (texto completo en `LICENSE`).

Se permite el uso personal, educativo, de investigación y sin ánimo de lucro, incluida la modificación y distribución no comerciales con la advertencia de licencia y copyright. Cualquier uso con propósito comercial requiere una licencia comercial aparte; escríbenos a `jmsabaris@sabatech.dev`. Las marcas, logotipos y el nombre SabaTech no se conceden bajo esta licencia.

© 2026 SabaTech.

---

**Mantenido por:** DevOps Agent
**Última actualización:** 2026-12-29

## ♿ Accesibilidad (WCAG AA)

El sitio cumple con WCAG 2.2 AA en todas las rutas:

- Contraste mínimo 4.5:1 en todo texto sobre fondos oscuros
- aria-label en todos los links/botones con solo iconos
- aria-hidden en todos los SVGs decorativos (114+ elementos)
- Orden de headings secuencial (h1→h2→h3, sin saltos)
- Skip-to-content link para navegación por teclado
- focus-visible en todos los elementos interactivos
- role="img" + aria-label en SVGs informativos (charts, diagramas)

## ⚡ Rendimiento

- Fuentes autoalojadas vía `@fontsource-variable` (solo latin/latin-ext, `font-display: swap`); sin peticiones a Google Fonts
- Cache-Control headers inmutables para assets con hash (1 año), incluidas `/fonts/*` si se sirven con ese prefijo
- CSP con `font-src 'self'` (sin orígenes de terceros para fuentes)
- Sitio estático tras el build, con una única Pages Function para `/api/contact`

Ver [`arquitectura.md`](arquitectura.md) y [`DEPLOY.md`](DEPLOY.md) para el detalle del build, las cabeceras y el despliegue.
