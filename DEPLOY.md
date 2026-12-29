# Despliegue de sabatech.dev

La producción se sirve desde **Cloudflare Pages** a partir de la rama `main` (`sabatech-dev.pages.dev`, dominio canónico `www.sabatech.dev`). El sitio es estático (**Astro 7** + Tailwind CSS 4, salida `dist/`) con una única Pages Function para el formulario de contacto. GitHub Actions ejecuta el CI, pero **no tiene job de despliegue**: Pages compila y publica directamente al llegar a `main` o a un pull request.

## Ruta rápida

1. Comprueba en local con `npm ci`, `npm run check`, `npm test` y `npm run build`.
2. Abre un pull request: el CI valida y Pages publica una vista previa.
3. Fusiona en `main` con el CI en verde: Pages publica en producción. Para volver atrás, revierte el commit de fusión y haz push a `main`.

## Configuración de Cloudflare Pages

| Parámetro | Valor |
|-----------|-------|
| Repositorio conectado | `SabaTech-dev/sabatech-dev` (integración de GitHub) |
| Rama de producción | `main` |
| Framework preset | Astro (o None con los valores siguientes) |
| Comando de build | `npm run build` |
| Directorio de salida | `dist` |
| Versión de Node | 22 (`package.json` exige `>= 22.12.0`) |
| Gestor de dependencias | npm (`package-lock.json`); instalar con `npm ci` |
| URL de Pages | `sabatech-dev.pages.dev` |
| Dominio canónico | `www.sabatech.dev` |

Cada push a `main` genera un despliegue de producción; cada pull request genera una vista previa. Regla operativa: ninguna rama se fusiona sin que su vista previa en Pages haya terminado con éxito y sin el CI en verde.

## Funciones y variables de entorno

`functions/api/contact.ts` expone `POST` y `OPTIONS` en `/api/contact` y delega en [`src/lib/contact.ts`](src/lib/contact.ts): valida el JSON, aplica honeypot, limita a 5 envíos por IP y hora con la Cache API de Cloudflare y envía el correo mediante la API de Resend al correo corporativo. Si falta la clave, responde `503 email_not_configured` y nunca simula una entrega. Las respuestas de Pages Function no pasan por `public/_headers`, por lo que el handler fija explícitamente sus cabeceras de seguridad y CORS de mismo origen.

Variables de entorno en Cloudflare Pages (*Settings* → *Environment Variables*), sin valores en el repositorio:

| Variable | Uso |
|----------|-----|
| `RESEND_API_KEY` | Clave de solo envío de Resend; obligatoria para entregar mensajes. |
| `CONTACT_FROM` | Remitente verificado (por defecto, sandbox de Resend). |
| `CONTACT_TO` | Destinatario corporativo (por defecto, `jmsabaris@sabatech.dev`). |
| `CONTACT_SUBJECT` | Asunto del mensaje. |

Además, la zona `sabatech.dev` de Cloudflare tiene reglas de borde (WAF, cabeceras de respuesta y límite de tasa en `POST /api/contact`) gestionadas fuera de este repositorio.

## Cabeceras, redirecciones y DNS

- [`public/_headers`](public/_headers): caché inmutable de un año para `/_astro/*` y `/fonts/*`, caché para imágenes, CSS/JS y HTML, y cabeceras de seguridad para todas las rutas (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security` y CSP con `font-src 'self'`).
- `public/_redirects`: redirección 301 de `/orquestacion` a `/asistente-conversacional`.
- [`public/robots.txt`](public/robots.txt): declara `https://www.sabatech.dev/sitemap-index.xml`.
- Fuentes autoalojadas con `@fontsource-variable/*` en [`src/styles/global.css`](src/styles/global.css): no se cargan desde terceros y la CSP no permite orígenes externos de fuentes.

**DNS en Cloudflare:** nameservers `marjory.ns.cloudflare.com` y `ganz.ns.cloudflare.com`, SSL/TLS *Full (Strict)* y proxy activado (nube naranja). `www.sabatech.dev` apunta mediante CNAME a `sabatech-dev.pages.dev` y es el dominio canónico de `astro.config.mjs`, el sitemap y los datos estructurados; `sabatech.dev` redirige 301 a `www`. Los demás subdominios (`qa`, `api-qa`, `huawei-api`, `jose`) apuntan a sus propios servicios y se gestionan por separado.

## Integración continua

[`.github/workflows/ci.yml`](.github/workflows/ci.yml) se ejecuta en push a `main` y ramas `web-refresh/**`, en pull requests, semanalmente para SAST y CodeQL, y bajo demanda. No contiene ningún job de despliegue.

| Job | Comprobación |
|-----|--------------|
| `quality` | `npm run check` (`astro check`) |
| `unit` | `npm test` |
| `integration` | `npm run build`, `node scripts/ci/check-dist.mjs dist`, `npm run test:blog-archive` y `npm run test:blog-custody` |
| `e2e` | Build y `npx playwright test` (Playwright + axe sobre `dist/`) |
| `sast` | gitleaks, semgrep y `npm audit --audit-level=high` (también semanal) |
| `codeql` | CodeQL `javascript-typescript` (también semanal) |
| `automerge-radar` | Tras los seis anteriores, activa `gh pr merge --auto --merge` solo para PR de `radar/*`, autor `SabaTech-dev` y archivos exclusivamente `src/content/blog/radar-tecnologico-*.md` |

`main` está protegido con un ruleset que exige como checks obligatorios `codeql`, `e2e`, `integration`, `quality`, `sast` y `unit`.

## Verificación local antes de publicar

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

`check-dist.mjs` verifica enlaces internos, sitemap, `robots.txt`, JSON-LD válido, un solo `h1` por página, presencia de `dist/_headers` y `dist/404.html`, y que el sitio sea servible. `test:blog-custody` comprueba sobre `dist/` que todas las URLs de `origin/main` siguen presentes en el HTML renderizado y que no hay enlaces anidados rotos ni payloads de script en el cuerpo de los artículos.

## Ruta heredada de autoalojamiento

El script `npm run deploy` definido en [`package.json`](package.json) ejecuta `npm run build`, sincroniza `dist/` con `rsync -a --delete` hacia `/srv/sabatech.dev/www/` y recarga nginx con `sudo systemctl reload nginx`. Es la vía antigua de servidor propio y **no interviene en la producción actual**. Del mismo modo, `vercel.json` permanece en el repositorio como resto histórico y no se usa en producción.

## Reversión

1. Localiza el commit de fusión en `main` (`git log --oneline --first-parent main`).
2. Revierte la fusión con `git revert -m 1 <hash>` y haz push a `main`: Pages compila de nuevo el estado anterior.
3. Como alternativa puntual, en Cloudflare Pages → *Deployments* puedes usar *Rollback to this deployment* sobre el último despliegue bueno; asegúrate después de que `main` coincide con ese estado para que el siguiente push no reintroduzca la versión revertida.

## Resolución de incidencias

| Síntesis | Comprobación |
|----------|--------------|
| Fallo de build en Pages | Revisar los logs de *Builds*; reproducir con `npm ci && npm run build` y comprobar la versión de Node (≥ 22.12.0). |
| La web no se actualiza | Verificar que el build de `main` terminó en éxito, que el dominio sigue asociado al proyecto correcto y purgar la caché de Cloudflare si procede. |
| Fuentes sin cargar | Son locales (`/fonts/*` y `/_astro/*`); comprobar `_headers`, la CSP `font-src 'self'` y que el build incluya los `.woff2` de `@fontsource-variable`. |
| Formulario sin entrega | Comprobar `RESEND_API_KEY` y el dominio verificado en Resend; sin clave, `/api/contact` responde `503` de forma explícita. |

Consulta [`arquitectura.md`](arquitectura.md) para los diagramas de flujo y [`manual_usuario.md`](manual_usuario.md) para el flujo diario del equipo.
