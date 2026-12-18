# SabaTech — Manual de identidad visual

> Identidad vigente: **P1 Deep Tech Cyan+** y **T1 Space Grotesk + Inter**, con el logotipo **L1 Escudo-circuito**. Aprobadas por el dueño el 18-dic-2026. Este documento sustituye a la identidad anterior (negro y rojo).

## 1. Logotipo — «L1 Escudo-circuito»

Una **S trazada como pista de circuito impreso** (segmentos ortogonales con pads circulares en sus extremos) dentro de un **escudo de contorno sutil**. Representa protección (escudo) e ingeniería (pista de circuito).

### Versiones

| Archivo | Variante | Uso |
|---------|----------|-----|
| `public/brand/logo.svg` | Horizontal (icono + «SabaTech») | Cabecera web, marketing |
| `public/brand/logo-icon.svg` | Solo icono | Avatares, iconos de app, espacios reducidos |
| `public/brand/logo-wordmark.svg` | Solo texto «SabaTech» | Contextos mínimos, firmas |
| `public/brand/logo-mono-light.svg` | Monocromo claro (`#e6edf7`) | Sobre fondos oscuros |
| `public/brand/logo-mono-dark.svg` | Monocromo oscuro (`#0a1220`) | Sobre fondos claros |
| `public/favicon.svg` | Favicon simplificado | Pestañas, marcadores (legible desde 16 px) |
| `public/favicon.ico` | Favicon multi-tamaño (16/32/48) | Navegadores clásicos |
| `public/og-image.png` / `.jpg` | Imagen para compartir (1200×630) | Open Graph / Twitter Cards |

### Reglas de uso

- **Tamaño mínimo:** 16 px de altura para el icono y el favicon; 24 px para el logotipo horizontal.
- **Respiro:** dejar como mínimo el altura del icono libre alrededor.
- **Prohibido:** deformar, rotar, recolorar fuera de las variantes aprobadas, añadir sombras o elementos, separar los pads de la pista.
- El componente `src/components/Logo.astro` es la forma canónica de usarlo en el sitio (variantes `icon-only`, `horizontal`, `stacked`).
- La palabra «SabaTech» de los SVG independientes usa la pila `Space Grotesk Variable → Space Grotesk → Inter → sans-serif`; en el sitio siempre se renderiza con la fuente de marca.

### Regeneración

Todo el material de marca se regenera desde el repositorio:

```bash
node scripts/brand/generate-brand.mjs            # SVGs + favicon.ico + og-image
node scripts/brand/generate-brand.mjs --skip-og  # sin og-image (no requiere Chromium)
```

El script usa `sharp` (ICO/PNG/JPEG) y un Chromium headless (PNG de la og-image, con las fuentes reales). Con `CHROME_BIN` se puede indicar otro binario. La geometría del icono está duplicada a propósito en `Logo.astro` y en el script; mantener ambas sincronizadas.

## 2. Color — paleta «P1 Deep Tech Cyan+»

### Valores oficiales (fuente canónica: `src/styles/tokens.css`)

| Token | Hex | Uso | Contraste sobre fondo |
|-------|-----|-----|-----------------------|
| `--color-bg` | `#0a1220` | Fondo de página | — |
| `--color-surface` | `#101c2e` | Superficies, tarjetas | texto 14,5:1 |
| `--color-surface-2` | `#16273d` | Superficies elevadas/hover | — |
| `--color-border` | `#263450` | Bordes y líneas | — |
| `--color-text` | `#e6edf7` | Texto principal | **15,9:1** |
| `--color-text-secondary` | `#9ba3ae` | Texto secundario | **7,36:1** |
| `--color-primary` | `#00d4ff` | Primario: CTA, enlaces, iconos | 10,6:1 |
| `--color-primary-hover` | `#00b4dd` | Hover del primario | 7,7:1 |
| `--color-text-on-primary` | `#0a1220` | Texto sobre rellenos primarios | **10,6:1** |
| `--color-ai` | `#7c3aed` | Violeta de IA: rellenos, badges, bordes | — |
| `--color-ai-text` | `#a78bfa` | Violeta legible como texto | **6,9:1** |
| `--color-success` | `#34d399` | Éxito | 9,8:1 |
| `--color-warning` | `#f59e0b` | Aviso | — |
| `--color-danger` | `#ef4444` | Error/seguridad | — |

### Reglas

- El **violeta está reservado a la parte de IA** (productos y secciones de agentes). Nunca como color dominante ni como texto en su valor `#7c3aed` (3,3:1); para texto usar siempre `--color-ai-text`.
- El primario `#00d4ff` es el color de acción. El texto sobre rellenos primarios es siempre el fondo `#0a1220`.
- Los alias históricos se mantienen como nombres (`midnight` = fondo, `saba-teal` = primario, `white` = texto, `ai-lime`/`lime-ai` = ahora el verde de éxito) para no romper las utilidades existentes.
- La rampa por defecto de Tailwind (slate, cyan, blue, …) está **repintada con valores P1** en `src/styles/global.css`; `text-slate-400`, `bg-slate-800`, `text-cyan-400`, etc. ya pintan con la nueva paleta. No introducir hex a mano en `src/`: los tests (`tests/unit/brand-no-legacy-colors.test.ts`) lo impiden.

### Contraste verificado por test

`tests/unit/brand-contrast.test.ts` lee los valores reales de los tokens y exige ≥ 4,5:1 para: texto sobre fondo, texto secundario sobre fondo, texto de botón sobre primario y texto sobre superficie, además del violeta como texto y la coherencia entre `tokens.css` y `global.css`.

## 3. Tipografía — «T1 Space Grotesk + Inter»

| Rol | Familia | Token |
|-----|---------|-------|
| Titulares (display) | Space Grotesk Variable (300–700) | `--font-display` |
| Texto (body) | Inter Variable (100–900) | `--font-sans` |
| Código | JetBrains Mono Variable (100–800) | `--font-mono` |

- **Autoalojadas** con los paquetes `@fontsource-variable/*` (devDependencies). Solo se declaran los subconjuntos **latin y latin-ext** con `unicode-range`, y `font-display: swap`. No hay ninguna petición a Google Fonts; la CSP del sitio sirve las fuentes desde `'self'`.
- Los titulares aplican Space Grotesk de forma global (regla base en `global.css` para `h1`–`h6`); los componentes pueden forzarla con `font-display`.
- Licencias: las tres familias son SIL OFL; la licencia viaja dentro de cada paquete `@fontsource-variable`.
- Verificación: `tests/unit/brand-fonts.test.ts` y `grep -ri "fonts.googleapis" dist/` tras el build (debe dar cero resultados).

## 4. Aplicaciones

- **Web:** fondo `#0a1220`, superficies `#101c2e`, bordes `#263450`; CTA primarios en cian con texto oscuro; violeta solo en secciones de IA.
- **Imagen para compartir:** regenerar con el script (usa el logotipo, el titular real de la home y la paleta P1).
- **Documentos y slides:** usar las variantes monocromas cuando el fondo no sea el de marca.

---

*Mantenido por: Coder Agent · Última actualización: 2026-12-18*
