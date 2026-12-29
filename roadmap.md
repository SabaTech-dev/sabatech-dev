# Hoja de ruta de sabatech.dev

La versión **0.1.0** cierra la renovación de diciembre de 2026: identidad visual, blog con plantilla y validación, CI completo, formulario real con Resend y correcciones de contenido e idioma. Esta hoja de ruta recoge lo ya entregado y los pendientes ordenados por tema y estado, a partir de [`openspec/changes/web-refresh-2026-12/decisions.md`](openspec/changes/web-refresh-2026-12/decisions.md), [`openspec/changes/sabatech-unification/`](openspec/changes/sabatech-unification/proposal.md) y la auditoría de contenido de 2026-12-29.

## Ruta rápida

1. Consulta **Entregado en 0.1.0** para ver el alcance cerrado.
2. Revisa **Pendientes por tema** para identificar qué depende del dueño y qué es técnico.
3. Registra cualquier decisión nueva en `openspec/changes/` antes de ejecutarla.

## Entregado en 0.1.0

| Tema | Alcance | Estado |
|------|---------|--------|
| Identidad | Paleta P1 Deep Tech Cyan+, tipografía T1 autoalojada, logotipo L1 Escudo-circuito, guías de marca y sistema de diseño | Hecho (aprobado el 2026-12-18) |
| Unificación | Sitio único bajo `www.sabatech.dev`, integración de contenido, precios y equipo; portfolio en `jose.sabatech.dev` | Hecho |
| Blog | Plantilla editorial, validador `--new`/`--archive`, transformación del archivo con custodia de URLs y cifras, paginación de 12 entradas por página, filtro de borradores, RSS en español con todos los posts | Hecho |
| Publicación | `publish-daily-radar.sh` en modo pull request por defecto, `automerge-radar` y protección de `main` con seis checks | Hecho |
| Formulario y seguridad | `/api/contact` con Resend, límite por IP, HSTS, CSP por cabecera, cabeceras de caché, reglas de borde en Cloudflare | Hecho |
| Calidad | CI con `quality`, `unit`, `integration` (incluidos `test:blog-archive` y `test:blog-custody`), `e2e` con axe, `sast`, `codeql` y `automerge-radar` | Hecho |
| Contenido y accesibilidad | Datos de negocio actualizados, redacción y tipografía españolas, WCAG 2.2 AA, página 404 y gate de `404.html` | Hecho |
| SEO y navegación | Nodo único `Organization`, `<lastmod>` en el sitemap, redirección 301 de `/orquestacion`, conmutador ES/EN bidireccional | Hecho |

Detalle de la configuración vigente en [`DEPLOY.md`](DEPLOY.md), [`arquitectura.md`](arquitectura.md) y [`manual_usuario.md`](manual_usuario.md); registro de cambios en [`CHANGELOG.md`](CHANGELOG.md).

## Pendientes por tema

### Contenido y blog

| Elemento | Estado | Nota |
|----------|--------|------|
| Imágenes OG por entrada y descripciones específicas por edición | Pendiente | Hoy la descripción del frontmatter del radar es una plantilla común. |
| Taxonomía de etiquetas | Pendiente | Unificar el vocabulario de `tags` de las ediciones del radar. |
| Regla del validador para metadatos internos | Pendiente | Ampliar `scripts/blog/validate-post.mjs` para cubrir formas adicionales de metadatos internos. |
| Formato de las ediciones antiguas (por ejemplo, 2026-11-04: tabla de TL;DR y secciones de cierre) | Pendiente | Homogeneizar sin perder URLs ni cifras (custodia del blog). |
| Taxonomía de CTA | Pendiente | Consistencia de llamadas a la acción entre páginas e idiomas. |
| Estados reales de las cuatro fases de QA-FRAMEWORK | Pendiente del dueño | El dueño eligió fases sin fechas; se muestran sin etiqueta de cumplimiento hasta que indique el estado de cada una. |

### Internacionalización y SEO

| Elemento | Estado | Nota |
|----------|--------|------|
| Rutas con prefijo de idioma y `hreflang` | Pendiente | El i18n actual es client-side con `localStorage`, sin URL localizada ni alternancias para buscadores. |
| Manifiesto web | Pendiente | Sin `manifest.webmanifest` ni metadatos de instalación. |

### Seguridad e infraestructura

| Elemento | Estado | Nota |
|----------|--------|------|
| Aislar `huawei-api.sabatech.dev` tras Tailscale | Pendiente del dueño | Decisión aparte; hoy solo están bloqueadas sus rutas de documentación en el borde. |
| CSP efectiva en `qa.sabatech.dev` | Pendiente | Requiere probar antes la aplicación de una sola página de QA-FRAMEWORK. |
| Ocultar la versión de la API en `api-qa.sabatech.dev` | Pendiente | Cambio en el repositorio de la API de QA. |
| Identidad visual de `qa.sabatech.dev` | Pendiente | Otro repositorio. |
| DMARC `p=reject` y registros CAA | Por decidir | Método de aplicación (panel de Cloudflare o token) pendiente de confirmación. |

### Mantenimiento

| Elemento | Estado | Nota |
|----------|--------|------|
| Configuración de Dependabot | Pendiente | Sin `dependabot.yml` activo en `main`. |
| CSP con `script-src 'unsafe-inline'` | En seguimiento | Residuo conocido para endurecer sin romper los scripts del layout. |
| Vulnerabilidades moderadas en dependencias de desarrollo vía Astro | En seguimiento | Revisar al actualizar dependencias, con `npm audit` en verde. |
| Datos del titular en páginas legales (NIF y dirección, si se desean publicar) | Pendiente del dueño | Hoy figuran nombre y correo de contacto, sin NIF ni dirección. |

## Checklist para proponer un cambio

- [ ] El pendiente está asociado a un tema y a una decisión registrada en `openspec/changes/`.
- [ ] Se ha comprobado el impacto en los gates del CI y en la custodia del blog.
- [ ] Los cambios de infraestructura o de producción siguen el orden de [`DEPLOY.md`](DEPLOY.md).

## Siguiente paso

Para el estado operativo y los comandos de verificación, consulta [`manual_usuario.md`](manual_usuario.md).
