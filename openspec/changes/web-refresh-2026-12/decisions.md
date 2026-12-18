# Decisiones — Puesta al día de sabatech.dev (seguridad, contenido, diseño y blog)

- Fecha: 2026-12-18
- Objetivo: cerrar los hallazgos de seguridad, corregir el contenido obsoleto, renovar imagen (paleta, tipografía, logo) y dejar el blog con una plantilla profesional que se aplique siempre, con cada decisión tomada por el dueño antes de ejecutar.
- Registro: `openspec/changes/web-refresh-2026-12/decisions.md` (este archivo)
- Origen: consolidado de auditoría `reports/audit/web-sabatech-audit-2026-12-18.md` (Alfred) más verificación propia en código y con peticiones públicas de solo lectura.

## Hechos verificados

Cada uno con su evidencia, comprobado el 2026-12-18 salvo indicación contraria.

1. `www.sabatech.dev` lo sirve Cloudflare Pages; `sabatech.dev` redirige 301 a `www`. Evidencia: `curl -sI`, cabeceras `server: cloudflare` y `location`.
2. A `www` le faltan HSTS y CSP por cabecera; solo tiene un CSP débil por etiqueta meta. Evidencia: `curl -sI https://www.sabatech.dev/`; `public/_headers` (bloque `/*` con cuatro cabeceras); `src/layouts/Layout.astro:90`.
3. El formulario de contacto no entrega mensajes. Evidencia: `functions/api/contact.ts` («Simulamos envío exitoso», solo `console.log`); `src/pages/api/contact/index.ts:70` deja el envío como TODO.
4. `huawei-api.sabatech.dev` publica la documentación de la API: `/docs` 200, `/redoc` 200, `/openapi.json` 200 (21 KB); los datos exigen OAuth (`/api/v1/heart-rate` → 401). Evidencia: `curl` directo. El informe solo mencionaba `/docs`.
5. El repositorio `huawei-health-mcp` está en la rama `feat/mcp-v04-streamable-http`, no en `main`. Evidencia: `git -C /srv/repos/huawei-health-mcp status -sb`.
6. `qa.sabatech.dev` no envía ninguna cabecera de seguridad y responde 200 a cualquier ruta, incluidas `/.env` y `/.git/HEAD`. `api-qa.sabatech.dev` sí envía cabeceras completas. Evidencia: `curl -sI` y `curl` de rutas inexistentes.
7. Los tres subdominios pasan por Cloudflare y redirigen HTTP → HTTPS con 301, así que HSTS no les rompe nada. Evidencia: `curl -sI http://<host>/`.
8. El blog tiene 42 ediciones del radar (2026-11-04 → 2026-12-17), 66.635 palabras, hasta 2.267 por post. `scripts/publish-daily-radar.sh` vuelca el informe crudo (solo quita el H1 y el pie) con un frontmatter fijo y sin comprobar el formato. Evidencia: el script; `wc -w src/content/blog/*.md`.
9. Las ediciones publicadas hasta el 17-dic llevan URLs crudas, emojis en títulos de sección y bloques de 5 o más viñetas. Evidencia: `src/content/blog/radar-tecnologico-2026-12-17.md`.
10. El informe del radar del 18-dic ya sigue la plantilla editorial (entrada, TL;DR, títulos-frase, «Por qué importa»). Evidencia: `reports/cron/tech-radar/2026-12-18.md` (09:34). La skill `blog-radar-post` v1 vive en `~/.openclaw/workspace/skills/`, fuera del alcance de OpenCode.
11. El artículo se renderiza con estilos `prose` genéricos, sin elementos editoriales. Evidencia: `src/pages/blog/[slug].astro`.
12. Identidad actual en `src/styles/tokens.css` y `tailwind.config.mjs`; además hay unos 75 colores hex codificados directamente en `src` (30 de `#06b6d4`, 16 de `#0f172a`). Evidencia: `grep -rhoiE "#(...)"` sobre `.astro` y `.css`.
13. Las fuentes se cargan desde Google Fonts. Evidencia: `src/layouts/Layout.astro:81` y `:86`.
14. El pie enlaza `https://twitter.com/LJokerL_TTV` con la etiqueta «SabaTech on X/Twitter». Evidencia: `src/layouts/Layout.astro:217`.
15. El aviso «This website is a personal portfolio… SabaTech is a brand name, not a legal entity» es un banner fijo en todas las páginas, solo en inglés. Evidencia: `src/layouts/Layout.astro:103-108`.
16. Las páginas legales muestran «Plantilla legal estándar en español» y «Última actualización: Mayo 2026». Evidencia: `src/pages/privacy.astro`, `terms.astro`, `cookies.astro` (claves `*.intro` y `*.updated`).
17. `/qa-framework` muestra hitos fechados en Q2 2026, Q3 2026, Q4 2026 y Q1 2027. Evidencia: `src/pages/qa-framework/index.astro:44-50` y `:250-268`.
18. El portfolio tiene tres direcciones públicas, con contenido distinto (comprobado con `curl -sL` y `grep` sobre el HTML el 2026-12-18):
    - `jose-sabaris-portfolio.vercel.app`: desactualizada. Título antiguo, sin «EPAM», marca «Actual» en Indra/Minsait y un gmail (8 apariciones).
    - `jose.sabatech.dev`: actualizada (EPAM NEORIS como actual, sin gmail). La sirve el nginx del servidor desde `/var/www/jose-sabaris-portfolio` (`/etc/nginx/sites-available/jose-sabatech.conf`), a través del túnel de Cloudflare (`~/.cloudflared/config.yml`, hostname → `http://127.0.0.1:80`).
    - `jose-sabaris-portfolio.pages.dev`: actualizada. Proyecto `jose-sabaris-portfolio` de Cloudflare Pages sin conexión Git (despliegues `ad_hoc`, último 2026-10-26, commit 902da774).
    El repositorio `jose-sabaris-portfolio` en `main` (6cebdd5) tiene EPAM NEORIS como actual desde el commit 581a768 (2026-09-09). Evidencia: API de Cloudflare Pages; `src/components/Projects.tsx:7-16`.
    Corrección: la primera versión de este hecho solo conocía Vercel y dio lugar a una pregunta incompleta (D4, reabierta).
19. La web principal no enlaza al portfolio de Vercel. Evidencia: `grep -rn "vercel.app" src` sin resultados.
20. `robots.txt` y `astro.config.mjs` (`site`) apuntan a `https://sabatech.dev` sin `www`, mientras el sitio canónico es `www`. Evidencia: `public/robots.txt`, `astro.config.mjs:10`.
21. Los precios usan dos monedas (euros y dólares, por ejemplo `$199` en `/saba-agent-os`). Evidencia: `grep -rhoE "[€\$][0-9]+" src/pages`.
22. `docs/brand-guidelines.md` describe la identidad anterior (negro y rojo). Evidencia: líneas 1-60 del archivo.
23. Resend, plan gratuito: 3.000 correos al mes, 100 al día, 3 dominios. Evidencia: resend.com (comprobación 2026-12-18).
24. Esta máquina tiene token de Cloudflare en el entorno y configuración de wrangler; no tiene CLI ni credenciales de Vercel. Evidencia: `env | grep -i cloudflare`, `ls ~/.config/.wrangler`, `ls ~/.vercel`.

Correcciones a lo afirmado por terceros:

- ~~«Veredicto de formato del blog resuelto hoy con skill blog-radar-post»~~ → la skill existe y el informe del 18-dic la sigue, pero el script de publicación no la aplica ni la comprueba, y las 42 ediciones publicadas siguen crudas (hechos 8 a 11).
- ~~«Portfolio: corregir Minsait → EPAM NEORIS con un commit directo»~~ → el repositorio ya está corregido; lo desactualizado es el despliegue de Vercel (hecho 18).
- ~~«Formularios correctos»~~ → el de contacto no entrega nada (hecho 3).

## Árbol de decisiones

Ronda 1, urgente y seguridad: D1 formulario, D2 documentación de huawei-api, D3 lote de seguridad y reparto, D4 portfolio, D5 forma de publicar.
Ronda 2, marca: D6 pie y red social, D7 aviso de marca, D8 paleta, D9 tipografía, D10 logo (las tres últimas necesitan la muestra visual).
Ronda 3, contenido: D11 legales (depende de D7), D12 plantilla del blog, D13 ediciones ya publicadas, D14 hoja de ruta de QA-FRAMEWORK.

## Decisiones

| # | Fecha | Pregunta | Respuesta (literal) | Criterio |
| --- | --- | --- | --- | --- |
| D1 | 2026-12-18 | ¿Por dónde debe entregarse el formulario de contacto? | «Resend a tu correo (Recommended)» | Coste cero, mantenimiento bajo, entrega al correo corporativo; hasta que exista la API key, el botón abre el correo |
| D2 | 2026-12-18 | ¿Cuánto acceso público debe conservar huawei-api.sabatech.dev? | «Bloquear docs en el borde (Recommended)» | Cierra hoy el único hallazgo ALTO, reversible, sin tocar el repositorio ni romper el uso actual de la API; aislarlo del todo queda como decisión aparte |
| D3 | 2026-12-18 | ¿Se arranca el lote de seguridad restante y quién lo hace? | «GO, lo hago yo (Recommended)» | El acceso ya está disponible; cambios de minutos, reversibles con copia previa y comprobados con curl |
| D4 | 2026-12-18 | ¿Qué hacer con el portfolio público de Vercel, que sirve una versión anterior a main? | ~~«Pasar a Cloudflare Pages»~~ Reabierta: la pregunta se planteó con un hecho incompleto (se desconocía que jose.sabatech.dev y jose-sabaris-portfolio.pages.dev ya publicaban el portfolio actualizado) | Ver D15 |
| D15 | 2026-12-18 | ¿Qué dirección es la del portfolio y qué pasa con Vercel? (reposición de D4 con los hechos completos) | «jose.sabatech.dev como única (Recommended)» | Ya funciona, es propio y retira el contenido duplicado: Vercel se da de baja o se redirige, y Pages del portfolio se conecta a GitHub |
| D5 | 2026-12-18 | ¿Cómo llegan los cambios a producción? | «la opción 1 pero tiene que pasar el CI, así que revisalo primero y metele todos lso test que falten de calidad y seguridad, es decir unitarios, integración, e2e, sast etc» | Rama y vista previa, con main protegido por el CI; el CI actual se revisa y se amplía con las pruebas que falten (unitarias, integración, e2e, SAST) antes de publicar nada |
| D6 | 2026-12-18 | ¿Qué red social lleva el pie corporativo? | «Sustituir por LinkedIn (Recommended)» | Cambio mínimo que deja el pie coherente con un sitio B2B; la cuenta de gaming queda fuera de la marca |
| D7 | 2026-12-18 | ¿Qué estatus de SabaTech muestra la web (aviso «not a legal entity»)? | «Retirar el banner (Recommended)» | Mantiene la transparencia trasladando la nota a Términos y elimina el único elemento que contradice al resto del sitio |
| D11 | 2026-12-18 | ¿Con qué alcance se redactan las páginas legales? | «Redacción real, tú validas (Recommended)» | El sitio vende a empresas y anuncia ser una plantilla; los datos personales del titular quedan como marcadores para que los rellene el dueño |
| D12 | 2026-12-18 | ¿Dónde vive la plantilla del blog para que se aplique siempre? | «Las 3 capas y quiero que lo apliques a todas las entradas del blog que ya están subidas» | Plantilla en el repositorio, validador que bloquea la publicación y plantilla visual; alcance ampliado por el dueño a las 42 ediciones ya publicadas |
| D13 | 2026-12-18 | ¿Cómo se aplica la plantilla a las 42 ediciones ya publicadas? | «Solo reglas fijas (Recommended)» | Sin modelo que reescriba noticias: cero riesgo de alterar cifras o inventar fuentes; repetible y auditable en diff |
| D14 | 2026-12-18 | ¿Qué muestra la hoja de ruta de /qa-framework? | «Fases sin fechas (Recommended)» | Una fecha caduca y un estado no; el estado real de cada fase lo indicará el dueño por escrito |
| D8 | 2026-12-18 | ¿Qué paleta lleva la web? | «P1 Deep Tech Cyan+ (Recommended)» | Conserva el cian de marca, añade violeta para IA, mejor contraste de las tres y el menor cambio respecto a lo existente |
| D9 | 2026-12-18 | ¿Qué tipografía lleva la web? | «T1 Space Grotesk + Inter (Recommended)» | Personalidad técnica en titulares sin tocar la legibilidad del cuerpo; presentado junto al supuesto de alojar las fuentes en el propio servidor |
| D10 | 2026-12-18 | ¿Qué dirección de logotipo sigue la marca? | «L1 Escudo-circuito» | Elección del dueño frente a la recomendada (L2); transmite seguridad y parte del monograma actual. El refinado debe resolver la legibilidad a 16 píxeles |
| D16 | 2026-12-18 | ¿Cómo se identifica al responsable en las páginas legales? | «Jose Manuel Sabarís García» (respuesta libre) | Nombre facilitado por el dueño; no dio NIF ni dirección, así que se publica sin ellos y el contacto es el correo jmsabaris@sabatech.dev |
| D17 | 2026-12-18 | ¿Se publica la identidad en producción? (visto bueno sobre la vista previa integrada) | «Fusionar en producción (Recommended)» | Es lo elegido con las muestras, revisado por calidad y seguridad y con el CI en verde |
| D18 | 2026-12-18 | ¿Se publica el blog en producción? (visto bueno sobre la vista previa) | «Fusionar en producción (Recommended)» | Transforma las 41 ediciones con reglas fijas y cierra un riesgo de seguridad que estaba en producción |
| D19 | 2026-12-18 | ¿Cómo seguir con el servidor de correo en vnic-alfred? | «Stalwart en Coolify y Resend (Recommended)» | Ya corría un Stalwart lanzado a mano y el VPS tiene el puerto 25 de salida bloqueado por Oracle: se gestiona en Coolify sin cambiar nada y el formulario envía con Resend |
| D20 | 2026-12-18 | ¿Qué hacer con la URL vieja de Vercel? | «Redirigir al dominio nuevo (Recommended)» | Retira el CV desactualizado sin romper enlaces antiguos |
| D21 | 2026-12-18 | Pasos que requirieron al dueño en el navegador | Confirmación de identidad en GitHub para autorizar `jose-sabaris-portfolio` en la GitHub App de Cloudflare; inicio de sesión en Resend y Vercel | Desbloquean la publicación del portfolio desde GitHub y el envío del formulario |

## Supuestos asumidos

Reversibles e internos; se listan también en el cierre para que el dueño los revise.

- Canonical con `www` en `astro.config.mjs` y `robots.txt`: el dominio raíz ya redirige 301, así que solo alinea el sitemap y los datos estructurados con la URL real.
- Commit y nombres de código en inglés y convencionales, como el resto del repositorio.
- `docs/brand-guidelines.md` y `docs/design-system.md` se actualizan a la identidad elegida (P1, T1, L1).
- Nada sale a producción sin build local en verde.
- Fuentes autoalojadas en el propio sitio (presentado junto a D9, sin objeción del dueño).
- Título de cada edición del radar: «Radar Tecnológico: <titular del día>», sin emojis y con longitud de titular.
- Se retiran del blog los metadatos internos («Host: jokerserver», «autocli adapters verificados», «Relevancia local»).
- CI en GitHub Actions: unitarias con el ejecutor de tests de Node, integración sobre el build, e2e con Playwright y axe, SAST con gitleaks (binario oficial), semgrep, `npm audit` y CodeQL (el repositorio es público), y calidad con `astro check`. Solo dependencias de desarrollo.
- `main` protegido con un ruleset: cambios por pull request y CI en verde. `scripts/publish-daily-radar.sh` pasa a abrir un pull request que se fusiona solo cuando el CI pasa.
- Cambios en Cloudflare con copia previa de la configuración y comprobación con curl después de cada uno.
- Al cerrar: parar el servidor HTTP temporal de las muestras y valorar retirar las dos reglas de ufw.

## Delegadas

- (ninguna)

## Fuera de alcance o pendiente del dueño

- API key de Resend y verificación del dominio: acción del dueño; hasta entonces el botón abre el correo.
- Datos del titular en las páginas legales: quedan como marcadores para que los rellene el dueño.
- Estado real de las cuatro fases de QA-FRAMEWORK: el dueño eligió fases sin fechas; hasta que indique el estado de cada una, se muestran sin etiqueta de cumplimiento.
- Vercel: dar de baja o redirigir jose-sabaris-portfolio.vercel.app; requiere acceso del dueño.
- Aislar huawei-api por completo tras Tailscale: decisión aparte.
- Precios en dos monedas: decisión de negocio.
- Identidad visual de qa.sabatech.dev: otro repositorio.
- En qa.sabatech.dev solo se bloquean los archivos ocultos; el resto del comportamiento de una aplicación de una sola página se mantiene.

## Orden de ejecución

Confirmado por el dueño el 2026-12-18 en la pregunta de cierre: «Confirmar y ejecutar (Recommended)», con el resumen de decisiones, supuestos, orden y exclusiones que se le presentó.

1. Rama de trabajo y CI completo sobre lo que ya existe; `main` protegido.
2. Urgente: bloqueo de la documentación de huawei-api en el borde; HSTS y CSP en `www`; cabeceras y bloqueo de archivos ocultos en qa.sabatech.dev; formulario con Resend y respaldo por correo mientras no exista la clave.
3. Contenido: pie con LinkedIn, banner retirado y cláusula en Términos, legales reescritas con marcadores, hoja de ruta sin fechas, canonical con `www`.
4. Blog: plantilla en el repositorio y skill para OpenCode y OpenClaw; validador en el script de publicación y en el CI; transformación de las 42 ediciones con reglas fijas; plantilla visual del artículo.
5. Identidad: tokens P1, tipografía T1 con fuentes autoalojadas, logotipo L1 refinado con sus variantes, regeneración de favicon, iconos e imagen para compartir, documentación de marca.
6. Portfolio: proyecto de Pages conectado a GitHub y jose.sabatech.dev apuntando a Pages.
7. Verificación en la vista previa, fusión por lotes, informe y cierre.

## Cambios aplicados durante la entrevista

Pedidos por el dueño sobre la marcha, todos limitados a la red Tailscale:

- 2026-12-18, relay de `browse` arrancado en el servidor (`browse serve`, escucha en 0.0.0.0:19988) para que el dueño conecte el navegador de su portátil.
- 2026-12-18, firewall (ufw): dos reglas nuevas solo en la interfaz `tailscale0`, `19988/tcp` (relay de browse) y `8765/tcp` (muestras de diseño). Reversible con `sudo ufw delete allow in on tailscale0 to any port <puerto> proto tcp`.
- 2026-12-18, servidor HTTP temporal `python3 -m http.server 8765 --bind 100.80.144.13` sirviendo `~/.openclaw/workspace/output/design/sabatech-redesign-2026-12-18/`. Parar al terminar.

## Ejecución

### 2026-12-18, parte de Cloudflare (fase 2, hechos por el orquestador)

Zona `sabatech.dev` (`ae405b8c54fd24ef31b3def8ac392238`), plan Free. No existía ninguna regla propia en la zona.

- Ruleset `http_request_firewall_custom` id `992a106968b94a519ca7c97ead8c1265`, versión 1, dos reglas:
  - `sabatech_hide_huawei_api_docs`: bloquea `/docs`, `/docs/*`, `/redoc`, `/openapi.json` en huawei-api.sabatech.dev (H-01). El plan Free no permite respuesta personalizada, así que devuelve el 403 estándar de Cloudflare.
  - `sabatech_block_dotfiles_qa`: bloquea rutas que empiezan por `/.` en qa.sabatech.dev y api-qa.sabatech.dev, salvo `/.well-known/acme-challenge/` (H-03).
- Ruleset `http_response_headers_transform` id `0d89c1b7b0254a1d996b5bf38f7dc87a`, versión 1, una regla:
  - `sabatech_security_headers_qa_huawei`: HSTS, X-Content-Type-Options, X-Frame-Options, Referrer-Policy y Permissions-Policy en qa.sabatech.dev y huawei-api.sabatech.dev (H-06).
- Verificado con curl tras aplicar: las cuatro rutas de documentación 403; `/api/v1/health` 200 y `/api/v1/heart-rate` 401 (la API sigue viva); `/.env` y `/.git/HEAD` 403 en qa y api-qa; rutas normales de qa 200; cabeceras presentes; www, api-qa y jose.sabatech.dev sin cambios.
- Copia y cuerpos aplicados: `~/backups/2026-12-18-cloudflare-rulesets-sabatech-dev/`.
- Reversión: `DELETE https://api.cloudflare.com/client/v4/zones/<zona>/rulesets/<id-del-ruleset>` para cada ruleset.
- No hecho a propósito: una CSP efectiva en qa.sabatech.dev exige probar antes la aplicación de una sola página de QA-FRAMEWORK (otro repositorio); una CSP en modo informe sin destino de informes no aporta nada. Pendiente.
- Pendiente de otro repositorio: H-02 (api-qa muestra su versión en `/`).
- Ruleset `http_ratelimit` id `f284942cd775428eb10c94a20d7fb5a0`, versión 1: regla `sabatech_contact_form_ratelimit`, 3 envíos en 10 segundos por IP en `POST /api/contact` de www.sabatech.dev, bloqueo de 10 segundos (límites del plan Free: periodo y bloqueo de 10 s, sin expresión de recuento). Es una capa mínima; el límite que protege de verdad la cuota de Resend debe ir en el código de la función.
- Hallazgo del 18-dic a las 15:05: el despliegue de vista previa de la rama `web-refresh/02-urgent` en Cloudflare Pages falló (`build failure`, commit a80133f2) por un import con ruta relativa errónea en `functions/api/contact.ts`. Devuelto para corrección. Regla adoptada: ninguna rama se fusiona sin que su despliegue de vista previa en Pages haya terminado con éxito.
- Portfolio (fase 6) bloqueado por un permiso: Cloudflare no permite convertir por API el proyecto `jose-sabaris-portfolio` (subida directa) en conectado a Git (error 8000069) y, al crear uno nuevo conectado, responde 8000012 (la GitHub App de Cloudflare Pages no ve el repositorio privado `jose-sabaris-portfolio`). Requiere una acción del dueño en GitHub.

### 2026-12-18, integración en `main` (pull requests fusionados con el CI en verde)

| PR | Contenido | Resultado en producción |
| --- | --- | --- |
| 7 | CI desde cero (calidad de tipos, unitarios, integración, e2e con axe, SAST, CodeQL) | Sin cambio visible; corrigió nueve errores de tipos, un artículo con dos `h1` y dos precargas bloqueadas por la CSP |
| 8 | Lote urgente: formulario real, HSTS y CSP por cabecera, canonical con `www`, LinkedIn en el pie, banner fuera | Verificado con curl: cabeceras, sin banner, `/api/contact` responde 503 honesto sin clave, cláusula de Términos sin corchetes |
| 9 | Identidad: paleta P1, tipografía T1 autoalojada, logotipo L1 | Verificado: cero referencias a Google Fonts, CSP sin orígenes de Google, favicon e imagen para compartir nuevos |
| 10 | Arreglo de seguridad: escape de `<` en los datos estructurados | Cierra una inyección que ya estaba en producción |
| 11 | Lote de contenido: legales reales en español e inglés, hoja de ruta sin fechas, titular identificado | Verificado: sin «Plantilla legal», sin «Mayo 2026», sin marcadores |
| 12 | Arreglo de idioma: botones e insignias traducidos, sufijos de precios | Verificado en los diccionarios |

Hallazgos que sacó el pipeline y cómo se cerraron:

- Import con ruta relativa errónea en una Pages Function: la verificación local del trabajador pasó y el despliegue de vista previa falló. Regla adoptada: ninguna rama se fusiona sin vista previa en éxito y CI en verde.
- La recomendación literal de dejar la CSP de la etiqueta `meta` idéntica a la cabecera producía un error de consola en todas las páginas (`frame-ancestors` no es válido en `meta`). Corregido y protegido con un test.
- Error de tipos en el limitador de envíos que solo detectó `astro check` una vez que existió el CI.
- Dos críticos del lote del blog, uno de ellos ya en producción (inyección en los datos estructurados): cerrado por el PR 10; el otro (HTML crudo en los artículos) se cierra en la rama del blog.

Pendiente al cierre de esta integración: lote del blog (rama `web-refresh/04-blog`, en corrección); protección de `main` con ruleset y publicación del radar por pull request; portfolio (bloqueado por la GitHub App de Cloudflare Pages).

### 2026-12-18, cierre de la integración

| PR | Contenido | Resultado en producción |
| --- | --- | --- |
| 13 | Lote del blog: plantilla, validador, transformación de las 41 ediciones, plantilla visual, publicación por pull request | Verificado: resumen en caja, destacados, índice, sin «[VERIFICADA]», sin notas internas, 41 ediciones en el listado, tabla de tendencias del 16-dic recuperada |

Decisiones tomadas durante la ejecución, dentro de las acordadas:

- Las notas internas sobre la infraestructura del dueño (nombre del servidor, puertos, identificador del proceso, versión del kernel, referencias al dueño) se retiraron de las ediciones publicadas. No son noticias de terceros y exponían detalles de seguridad; la única tabla retirada por error (tendencias del 16-dic) se recuperó sin su columna de implicaciones internas.
- Se permitieron atributos `style` solo en `span`, `code` y `pre` del contenido para conservar el resaltado de código; el artículo hostil de prueba sigue neutralizado en todo lo demás.
- El publicador del radar usa por defecto el modo pull request; `PUBLISH_MODE=direct` conserva el comportamiento anterior.
- Reglas de protección de `main` (ruleset id 29923109, activo): seis checks obligatorios (`codeql`, `e2e`, `integration`, `quality`, `sast`, `unit`) con política estricta, pull request obligatorio sin aprobaciones, sin reescritura ni borrado. El check «CodeQL» del análisis de código no es obligatorio a propósito: no se genera en pull requests que solo tocan artículos y bloquearía la fusión automática del radar.

Hallazgos durante la integración del blog:

- CodeQL señaló cinco alertas en herramientas y tests (tres altas); se corrigieron en origen antes de fusionar.
- El trabajo `automerge-radar` solo actúa en pull request de la rama `radar/*` que toquen exclusivamente ediciones del radar.

Pendiente tras la integración:

- Del dueño: API key de Resend en Cloudflare Pages; autorizar `jose-sabaris-portfolio` en la GitHub App de Cloudflare Pages; baja o redirección de la URL de Vercel; estados reales de las cuatro fases de QA-FRAMEWORK; NIF y dirección si quiere completar la política de privacidad.
- Fuera de alcance acordado: aislar huawei-api por completo, precios en dos monedas, identidad visual de qa.sabatech.dev, CSP efectiva en qa.sabatech.dev, versión de la API en api-qa.
- Deuda de mantenimiento: seis vulnerabilidades moderadas en dependencias de desarrollo vía Astro; CSP con `script-src 'unsafe-inline'`; un `git stash` antiguo («WIP on main: b4444e7») que no es de este trabajo.

### 2026-12-18, 19:40 UTC: primera edición publicada por pull request

- El cron de las 19:15 usó el flujo nuevo por primera vez: rama `radar/2026-12-18`, pull request 15 con un solo archivo y las nueve comprobaciones en verde.
- Defecto encontrado: el trabajo `automerge-radar` recibía el nombre de la rama vacío (`github.event.pull_request.head_ref` no existe en ese evento; es `head.ref`), así que nunca habría activado la fusión; y el repositorio no tenía permitida la fusión automática. Por eso la edición se quedó parada hasta que se corrigió a mano a las 19:33.
- Corregido: campo `head.ref` en el workflow; `Allow auto-merge` activado en el repositorio; el publicador pide la fusión automática al abrir el pull request; y «Automatically delete head branches» para no dejar ramas `radar/*` sueltas.
- Lección: un automatismo no probado de extremo a extremo no cuenta como terminado; el primer pull request real era la prueba y falló.

### 2026-12-18, tarde-noche: ejecución de D15 y de D19 a D21

- **Portfolio (D15)**: proyecto `jose-portfolio` de Cloudflare Pages conectado a GitHub, se publica solo con cada push a `main`; `jose.sabatech.dev` pasa del túnel con copia manual a Pages (corte de uno o dos minutos). `jose-sabaris-portfolio.vercel.app` redirige con 301 a `jose.sabatech.dev` (D20). El proyecto Pages antiguo, de subida directa, queda sin dominio.
- **Stalwart (D19)**: el servidor que ya corría en vnic-alfred pasa a un stack de Coolify idéntico (misma imagen, puertos y datos), corte de unos 30 segundos, con contenedor anterior y copia guardados.
- **Formulario**: dominio de envío `notify.sabatech.dev` verificado en Resend, clave de solo envío en Cloudflare Pages y prueba real en producción con 200.
- **Blog**: pull requests 16 y 17. Fusión automática del radar corregida (leía un campo inexistente); título de la edición del 18 con el titular del día; publicador alineado con la plantilla; feed RSS anunciado; blog en español por defecto; validador más estricto y CI sobre las 42 ediciones.
- Hallazgos del camino: la API de Pages usa `destination_dir` (con otro nombre el despliegue acaba en éxito sin publicar nada); un dominio solo puede vivir en un proyecto de Pages a la vez; Coolify ignora `container_name`; un rollback automático basado en un nombre supuesto disparó en falso; una clave DKIM copiada a mano salió con seis caracteres menos.
