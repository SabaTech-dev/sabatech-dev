/** @type {import('tailwindcss').Config} */
// Legacy config kept for reference. Tailwind v4 (via @tailwindcss/vite) does
// NOT read this file — the live theme lives in src/styles/global.css (@theme)
// and the canonical values in src/styles/tokens.css (both test-enforced).
// Palette: P1 Deep Tech Cyan+ (owner-approved 2026-12-18).
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        primary: {
          black: 'var(--color-midnight)',
          red: 'var(--color-saba-teal)',
          'red-hover': 'var(--color-saba-teal-hover)',
          'red-light': 'var(--color-saba-teal-light)',
        },
        midnight: {
          DEFAULT: '#0a1220',
          deep: '#112640',
        },
        teal: {
          brand: '#00d4ff',
          hover: '#00b4dd',
          light: 'rgba(0, 212, 255, 0.1)',
          muted: 'rgba(0, 212, 255, 0.2)',
          glow: 'rgba(0, 212, 255, 0.25)',
        },
        ai: {
          violet: '#7c3aed',
          'violet-text': '#a78bfa',
        },
        lime: {
          ai: '#34d399',
          light: 'rgba(52, 211, 153, 0.1)',
        },
        slate: {
          850: '#0d1828',
        },
      },
      fontFamily: {
        sans: ['Inter Variable', 'Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['Space Grotesk Variable', 'Space Grotesk', 'Inter Variable', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono Variable', 'JetBrains Mono', 'Fira Code', 'Consolas', 'monospace'],
      },
      backgroundImage: {
        'saba-gradient': 'linear-gradient(135deg, #00d4ff, #2b93dd)',
        'dark-depth': 'linear-gradient(180deg, #0a1220, #112640)',
        'ai-glow': 'radial-gradient(circle, rgba(0, 212, 255, 0.25), transparent)',
      },
      boxShadow: {
        teal: '0 4px 20px rgba(0, 212, 255, 0.3)',
        'teal-lg': '0 8px 40px rgba(0, 212, 255, 0.2)',
      },
    },
  },
  plugins: [],
}
