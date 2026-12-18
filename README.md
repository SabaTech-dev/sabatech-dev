# SabaTech.dev - Sitio Oficial

Agencia de tecnología especializada en desarrollo de software, seguridad informática y orquestación de agentes de IA.

## 🚀 Stack Tecnológico

- **Framework:** [Astro](https://astro.build/) (Static Site Generator)
- **Hosting:** [Cloudflare Pages](https://pages.cloudflare.com/)
- **DNS:** Cloudflare
- **Versión:** 0.0.1 (MVP)

## 📂 Estructura del Sitio

```
/                   - Homepage
/about             - Sobre Nosotros
/security          - Servicios de Seguridad
/orquestacion      - Orquestación de Agentes IA
/qa-framework      - QA-FRAMEWORK (Plataforma SaaS)
/team              - Nuestro Equipo
/contact           - Contacto
/blog              - Blog de Tecnología
```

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
| `npm install` | Instala dependencias |
| `npm run dev` | Servidor local en `localhost:4321` |
| `npm run build` | Build para producción |
| `npm run preview` | Previsualizar build localmente |

## 🔧 Integración continua (CI)

El workflow `.github/workflows/ci.yml` ejecuta estos jobs en cada push a `main` y en cada pull request (SAST y CodeQL también cada semana):

| Job | Qué comprueba |
|-----|---------------|
| `quality` | Chequeo de tipos con `astro check` |
| `unit` | Tests unitarios con `npm test` (`tests/unit/**/*.test.ts`, `node --test`) |
| `integration` | Build de producción y verificación de `dist/` con `scripts/ci/check-dist.mjs`: enlaces internos, sitemap, robots.txt, JSON-LD válido, un solo `h1` por página, `_headers` presente y sitio servible |
| `e2e` | Recorrido con Playwright + axe (Chromium): inicio, página de servicio, post del blog, cambio de idioma ES/EN, cero errores de consola y sin violaciones axe `serious`/`critical` |
| `sast` | Secretos con gitleaks, análisis estático con semgrep (`p/javascript`, `p/typescript`, `p/owasp-top-ten`) y `npm audit --audit-level=high` |
| `codeql` | Análisis de seguridad CodeQL (`javascript-typescript`) con subida a Code Scanning |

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

Cuando `main` esté protegido mediante ruleset, el radar diario (`scripts/publish-daily-radar.sh`) no debe hacer push directo a `main`. El flujo será:

1. Crear una rama desde `main` (p. ej. `blog/radar-<fecha>`).
2. Generar el post del día y hacer commit del nuevo `.md`.
3. Subir la rama y abrir un pull request; el CI ejecuta los seis jobs sobre ella.
4. Fusionar solo con el run en verde; Cloudflare Pages despliega al llegar a `main`.

Los checks obligatorios del ruleset de `main` deben ser los nombres exactos de los jobs: `codeql`, `e2e`, `integration`, `quality`, `sast`, `unit`.

## 📦 Deployment

### Automático
Cada push a la rama `main` en GitHub desencadena un deploy automático en Cloudflare Pages.

### Manual
Ver documentación en `CLOUDFLARE_PAGES_SETUP.md` para configuración inicial.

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

© 2026 SabaTech. Todos los derechos reservados.

---

**Mantenido por:** DevOps Agent
**Última actualización:** 2026-12-18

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
- Primarios estáticos: el sitio es 100% estático tras el build

Ver `AUDIT-REPORT.md` para el reporte completo de Unlighthouse.
