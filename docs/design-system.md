# SabaTech Design System

## Componentes Base

### Hero
**Path:** `src/components/Hero.astro`
**Props:**
- `badge?: string` — Badge opcional
- `headline: string` — Título principal (obligatorio)
- `subheadline?: string` — Subtítulo opcional
- `ctaText: string` — Texto del botón principal (obligatorio)
- `ctaHref: string` — Enlace del botón principal (obligatorio)
- `secondaryCtaText?: string` — Texto del botón secundario
- `secondaryCtaHref?: string` — Enlace del botón secundario
- `variant?: "default" | "gradient" | "dark"` — Variante visual

**Usage:**
```astro
<Hero
  badge="AI Security"
  headline="SabaTech"
  subheadline="Consultoría QA & Security para Agentes IA"
  ctaText="Contactar"
  ctaHref="/contact"
  variant="gradient"
/>
```

### PricingCard
**Path:** `src/components/PricingCard.astro`
**Props:**
- `title: string` — Título del plan
- `price: string` — Precio (ej: "€5,000")
- `period?: string` — Período (ej: "/mes", "/one-time")
- `description: string` — Descripción del plan
- `features: string[]` — Lista de features
- `ctaText: string` — Texto del botón
- `ctaHref: string` — Enlace del botón
- `variant?: "default" | "featured" | "secondary"` — Variante visual

**Usage:**
```astro
<PricingCard
  title="Quick Assessment"
  price="€5,000"
  period="/one-time"
  description="Auditoría rápida de seguridad para agentes IA"
  features={["OWASP ASI", "EU AI Act", "2-3 semanas"]}
  ctaText="Empezar"
  ctaHref="/contact"
  variant="default"
/>
```

### ContactForm
**Path:** `src/components/ContactForm.astro`
**Props:**
- `action?: string` — URL del endpoint (default: "/api/contact")
- `method?: "POST" | "GET"` — Método del formulario (default: "POST")

**Usage:**
```astro
<ContactForm action="/api/contact" method="POST" />
```

## Componentes Existentes

### Badge
**Path:** `src/components/Badge.astro`
**Props:**
- `variant?: "primary" | "secondary" | "outline" | "ghost"`
- `class?: string`

### Button
**Path:** `src/components/Button.astro`
**Props:**
- `variant?: "primary" | "secondary" | "outline" | "ghost"`
- `size?: "sm" | "md" | "lg" | "xl"`
- `href?: string`
- `type?: "button" | "submit" | "reset"`
- `disabled?: boolean`
- `class?: string`

### Card
**Path:** `src/components/Card.astro`
**Props:**
- `variant?: "default" | "elevated" | "flat"`
- `hover?: boolean`
- `class?: string`

### Section
**Path:** `src/components/Section.astro`
**Props:**
- `variant?: "default" | "light" | "dark" | "gradient"`
- `padding?: "none" | "sm" | "md" | "lg" | "xl"`
- `class?: string`
- `id?: string`

### Container
**Path:** `src/components/Container.astro`
Wrapper para contenido con max-width y padding.

## Tokens CSS

**Fuente canónica:** `src/styles/tokens.css` (paleta P1 Deep Tech Cyan+, aprobada el 18-dic-2026). Verificado por `tests/unit/brand-contrast.test.ts`.

### Colores core

- `--color-bg: #0a1220` — fondo de página
- `--color-surface: #101c2e` — superficies/tarjetas
- `--color-surface-2: #16273d` — superficies elevadas
- `--color-border: #263450` — bordes
- `--color-text: #e6edf7` — texto principal
- `--color-text-secondary: #9ba3ae` — texto secundario
- `--color-primary: #00d4ff` / `--color-primary-hover: #00b4dd` — primario
- `--color-text-on-primary: #0a1220` — texto sobre rellenos primarios
- `--color-ai: #7c3aed` / `--color-ai-text: #a78bfa` — violeta de IA (rellenos / texto)
- `--color-success: #34d399`, `--color-warning: #f59e0b`, `--color-danger: #ef4444`

### Alias de marca (nombres estables, valores P1)

- `--color-midnight` = fondo, `--color-midnight-deep: #112640`
- `--color-saba-teal` = primario (+ `-hover`, `-light`, `-muted`, `-glow`)
- `--color-white` = texto principal
- `--color-lime-ai` / `--color-ai-lime` = verde de éxito (nombre heredado)
- `--color-code-green`, `--color-alert-amber`, `--color-sec-red`

### Typography

- `--font-display: 'Space Grotesk Variable', ...` — titulares (aplicada globalmente a h1–h6)
- `--font-sans: 'Inter Variable', ...` — texto
- `--font-mono: 'JetBrains Mono Variable', ...` — código
- Autoalojadas vía `@fontsource-variable/*` (devDependencies); subconjuntos latin/latin-ext con `unicode-range` y `font-display: swap`. Sin Google Fonts.

### Spacing
- Base: 4px scale
- `--space-1` (4px) to `--space-32` (128px)

### Border Radius
- `--radius-sm` (4px) to `--radius-full` (9999px)

## Tailwind Integration

Tailwind v4 (plugin `@tailwindcss/vite`) **no lee `tailwind.config.mjs`** (que se conserva solo como referencia). El tema vivo está en el bloque `@theme` de `src/styles/global.css`:

- Alias de marca: `--color-midnight`, `--color-teal-brand`, `--color-lime-ai`, etc.
- Tokens core: `--color-bg`, `--color-surface`, `--color-primary`, …
- **Rampa por defecto repintada**: las variables `--color-slate-*`, `--color-gray-*`, `--color-cyan-*`, `--color-blue-*`, `--color-teal-*`, `--color-purple-*`, `--color-indigo-*` y `--color-green-*` anulan la escala de Tailwind, de modo que clases existentes como `text-slate-400`, `bg-slate-800`, `border-slate-700`, `text-cyan-400` o `from-blue-400 to-cyan-500` pintan con la paleta P1 sin tocar el markup.
- Utilidades personalizadas: `bg-saba-gradient`, `bg-dark-depth`, `bg-ai-glow` (bloques `@utility`).
- Sombras de marca: `shadow-teal`, `shadow-teal-lg`.

**Usage in Tailwind:**
```astro
<div class="bg-midnight text-slate-50 font-sans">
  Contenido con branding aplicado
</div>
```

Prohibido escribir hex de la identidad antigua (o cualquier hex de marca) a mano en `src/`: usar tokens o utilidades; `tests/unit/brand-no-legacy-colors.test.ts` lo vigila.

## Logo Assets

**Path:** `public/brand/` — regenerables con `node scripts/brand/generate-brand.mjs`.

- `logo.svg` — Logo horizontal (icono + wordmark)
- `logo-icon.svg` — Solo icono (escudo-circuito)
- `logo-wordmark.svg` — Solo texto «SabaTech»
- `logo-mono-light.svg` / `logo-mono-dark.svg` — Monocromos para fondo oscuro/claro
- `public/favicon.svg` (+ `favicon.ico`) — Versión simplificada, legible a 16 px
- `public/og-image.png` / `.jpg` — Imagen para compartir 1200×630

**Usage:**
```astro
<img src="/brand/logo.svg" alt="SabaTech" class="h-10" />
<img src="/brand/logo-icon.svg" alt="SabaTech" class="h-8" />
```

## Responsive Breakpoints

| Breakpoint | Size | Usage |
|------------|-------|-------|
| `sm` | 640px | Small mobile |
| `md` | 768px | Tablet |
| `lg` | 1024px | Desktop |
| `xl` | 1280px | Large desktop |
| `2xl` | 1536px | Extra large |

## Best Practices

### 1. Use Component Props Always
```astro
<!-- ✅ GOOD -->
<Button variant="primary" size="lg" href="/contact">
  Contactar
</Button>

<!-- ❌ BAD -->
<a href="/contact" class="px-5 py-2.5 bg-primary-red text-white">
  Contactar
</a>
```

### 2. Semantic HTML
```astro
<!-- ✅ GOOD -->
<section class="py-16">
  <h2>Nuestros Servicios</h2>
</section>

<!-- ❌ BAD -->
<div class="py-16">
  <div class="text-2xl">Nuestros Servicios</div>
</div>
```

### 3. Accessibility
```astro
<!-- ✅ GOOD -->
<button
  type="submit"
  disabled={isSubmitting}
  aria-disabled={isSubmitting}
  class="..."
>
  {isSubmitting ? "Enviando..." : "Enviar"}
</button>

<!-- ❌ BAD -->
<div onclick="submitForm()" class="...">
  Enviar
</div>
```

### 4. Color Contrast
La paleta P1 está verificada por test (`tests/unit/brand-contrast.test.ts`, mínimo WCAG AA 4,5:1):
- Texto `#e6edf7` sobre fondo `#0a1220`: 15,9:1 (PASS)
- Texto secundario `#9ba3ae` sobre fondo: 7,36:1 (PASS)
- Texto de botón `#0a1220` sobre primario `#00d4ff`: 10,6:1 (PASS)
- Texto sobre superficie `#101c2e`: 14,5:1 (PASS)
- Violeta como texto: usar `#a78bfa` (6,9:1); `#7c3aed` solo para rellenos

---

*Last Updated: 2026-12-18*
