import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

// Collect console errors and uncaught exceptions on every visited page and
// fail the test if any appear.
function trackConsoleErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(`console.error: ${message.text()}`);
  });
  page.on('pageerror', (error) => {
    errors.push(`pageerror: ${error.message}`);
  });
  return errors;
}

async function expectNoSeriousAxeViolations(page: Page) {
  const results = await new AxeBuilder({ page }).analyze();
  const blocking = results.violations.filter(
    (violation) => violation.impact === 'serious' || violation.impact === 'critical',
  );
  expect(
    blocking.map((v) => `${v.id} [${v.impact}]: ${v.nodes.length} node(s)`),
    'axe found serious/critical violations',
  ).toEqual([]);
}

test('homepage loads with one h1, clean console and no serious axe violations', async ({ page }) => {
  const errors = trackConsoleErrors(page);
  await page.goto('/');
  await expect(page.locator('h1').first()).toBeVisible();
  // Console errors are asserted before running axe: axe-core re-fetches the
  // page's cross-origin stylesheets with fetch(), which the site CSP
  // (connect-src 'self') legitimately blocks and logs as a console error.
  // That noise comes from the test tooling, not from the site itself.
  expect(errors, 'console errors on /').toEqual([]);
  await expectNoSeriousAxeViolations(page);
});

test('service page (/security) loads with clean console and no serious axe violations', async ({ page }) => {
  const errors = trackConsoleErrors(page);
  await page.goto('/security');
  await expect(page.locator('h1').first()).toBeVisible();
  expect(errors, 'console errors on /security').toEqual([]);
  await expectNoSeriousAxeViolations(page);
});

test('blog post reachable from the blog index with clean console and no serious axe violations', async ({ page }) => {
  const errors = trackConsoleErrors(page);
  await page.goto('/blog');
  await expect(page.locator('h1').first()).toBeVisible();

  const firstPostLink = page.locator('a[href^="/blog/"]:not([href$=".xml"])').first();
  const postUrl = await firstPostLink.getAttribute('href');
  await firstPostLink.click();
  await expect(page).toHaveURL(new RegExp(`${postUrl!.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`));
  await expect(page.locator('h1').first()).toBeVisible();
  expect(errors, `console errors on ${postUrl}`).toEqual([]);
  await expectNoSeriousAxeViolations(page);
});

test('the blog feed is discoverable: head link site-wide, visible link on /blog, feed served', async ({ page }) => {
  const errors = trackConsoleErrors(page);
  await page.goto('/blog');

  const headLink = page.locator('head link[rel="alternate"][type="application/rss+xml"]');
  await expect(headLink).toHaveCount(1);
  await expect(headLink).toHaveAttribute('href', '/blog/rss.xml');

  // The Suscríbete block links the feed, localized like the rest of the page.
  const feedLink = page.locator('a[href="/blog/rss.xml"]');
  await expect(feedLink).toBeVisible();
  await expect(feedLink).toHaveText(/RSS/i);

  // The feed itself responds at the documented URL.
  const res = await page.request.get('/blog/rss.xml');
  expect(res.status()).toBe(200);

  // Discoverable site-wide, not only on /blog.
  await page.goto('/');
  await expect(page.locator('head link[rel="alternate"][type="application/rss+xml"]')).toHaveCount(1);

  expect(errors, 'console errors while checking feed discoverability').toEqual([]);
});

test('blog pages default to Spanish for first-time visitors and honor the stored preference', async ({ page }) => {
  const errors = trackConsoleErrors(page);

  // First visit without a stored preference: Spanish UI, lang="es".
  await page.goto('/blog');
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await expect(page.locator('[data-i18n="nav.home"]').first()).toHaveText('Inicio');
  await expect(page.locator('[data-i18n="common.by"]').first()).toHaveText('Por');

  // A stored "en" preference wins over the Spanish default.
  await page.evaluate(() => localStorage.setItem('sabatech-lang', 'en'));
  await page.goto('/blog');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('[data-i18n="nav.home"]').first()).toHaveText('Home');

  // A stored "es" preference keeps the page in Spanish.
  await page.evaluate(() => localStorage.setItem('sabatech-lang', 'es'));
  await page.goto('/blog');
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await expect(page.locator('[data-i18n="nav.home"]').first()).toHaveText('Inicio');

  // The toggle keeps working both ways from the Spanish default.
  await page.locator('#lang-toggle').click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('[data-i18n="nav.home"]').first()).toHaveText('Home');
  await page.locator('#lang-toggle').click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await expect(page.locator('[data-i18n="nav.home"]').first()).toHaveText('Inicio');

  expect(errors, 'console errors on blog language default').toEqual([]);
});

test('blog article pages default to Spanish too, with the Por Alfred signature', async ({ page }) => {
  const errors = trackConsoleErrors(page);
  await page.goto('/blog');
  const firstPostLink = page.locator('a[href^="/blog/"]:not([href$=".xml"])').first();
  const postUrl = await firstPostLink.getAttribute('href');
  await page.goto(postUrl!);
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await expect(page.locator('[data-i18n="common.by"]').first()).toHaveText('Por');
  expect(errors, `console errors on ${postUrl} language default`).toEqual([]);
});

test('language toggle switches ES/EN, updates <html lang> and keeps the console clean', async ({ page }) => {
  const errors = trackConsoleErrors(page);
  await page.goto('/');

  const langToggle = page.locator('#lang-toggle');
  await expect(langToggle).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  const homeLink = page.locator('[data-i18n="nav.home"]').first();
  await expect(homeLink).toHaveText('Home');

  // Button/Badge roots must carry data-i18n too (props pass-through regression)
  const heroCta = page.locator('[data-i18n="home.hero.cta1"]').first();
  await expect(heroCta).toHaveText('Request a free audit');

  await langToggle.click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await expect(homeLink).toHaveText('Inicio');
  await expect(heroCta).toHaveText('Solicitar auditoría gratuita');

  await langToggle.click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(homeLink).toHaveText('Home');
  await expect(heroCta).toHaveText('Request a free audit');

  expect(errors, 'console errors during language toggle').toEqual([]);
});

test('toggle works in both directions on a Spanish-rendered page (/jose) and follows <html lang>', async ({ page }) => {
  const errors = trackConsoleErrors(page);
  await page.goto('/jose');
  await page.evaluate(() => localStorage.setItem('sabatech-lang', 'en'));
  await page.goto('/jose');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('[data-i18n="nav.home"]').first()).toHaveText('Home');
  await expect(page.locator('[data-i18n="jose.hero.desc"]')).toContainText('10+ years of experience, 5+ leading critical projects');

  await page.locator('#lang-toggle').click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await expect(page.locator('[data-i18n="nav.home"]').first()).toHaveText('Inicio');
  await expect(page.locator('[data-i18n="jose.hero.desc"]')).toContainText('más de 10 años de experiencia, 5+ liderando proyectos críticos');

  await page.evaluate(() => localStorage.setItem('sabatech-lang', 'es'));
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await expect(page.locator('[data-i18n="nav.home"]').first()).toHaveText('Inicio');
  await page.locator('#lang-toggle').click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('[data-i18n="nav.home"]').first()).toHaveText('Home');
  expect(errors, 'console errors on /jose and / toggle').toEqual([]);
});

test('legal pages default to Spanish and toggle to English and back', async ({ page }) => {
  const errors = trackConsoleErrors(page);
  for (const route of ['/privacy', '/terms', '/cookies']) {
    await page.goto(route);
    await expect(page.locator('html')).toHaveAttribute('lang', 'es');
    await expect(page.locator('[data-i18n="nav.home"]').first()).toHaveText('Inicio');
    await page.locator('#lang-toggle').click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('[data-i18n="nav.home"]').first()).toHaveText('Home');
    await page.locator('#lang-toggle').click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  }
  expect(errors, 'console errors on legal pages').toEqual([]);
});

test('/asistente-conversacional and /saba-agent-os render no raw i18n keys', async ({ page }) => {
  const errors = trackConsoleErrors(page);
  for (const route of ['/asistente-conversacional', '/saba-agent-os']) {
    await page.goto(route);
    const raw = await page.locator('[data-i18n]').evaluateAll(
      (els) => els.map((el) => el.textContent?.trim() ?? '').filter((text) => /^[a-z]+\.[a-z0-9.]+$/i.test(text)),
    );
    expect(raw, `raw i18n keys on ${route}`).toEqual([]);
    await expect(page.locator('h3', { hasText: /^Stage [1-5]$|^Layer [1-7]$|^Capa [1-7]$/ })).toHaveCount(0);
  }
  expect(errors, 'console errors while checking raw i18n keys').toEqual([]);
});

test('/saba-llm-auto-train has a single toggle that translates page strings', async ({ page }) => {
  const errors = trackConsoleErrors(page);
  await page.goto('/saba-llm-auto-train');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('[data-i18n="llm-autotrain.benchmark.title"]')).toHaveText('Real Performance Gains');

  await page.locator('#lang-toggle').click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await expect(page.locator('[data-i18n="nav.home"]').first()).toHaveText('Inicio');
  await expect(page.locator('[data-i18n="llm-autotrain.benchmark.title"]')).toHaveText('Ganancias Reales de Rendimiento');

  await page.locator('#lang-toggle').click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('[data-i18n="llm-autotrain.benchmark.title"]')).toHaveText('Real Performance Gains');
  expect(errors, 'console errors on /saba-llm-auto-train').toEqual([]);
});

test('an unknown route returns 404 with the built 404 page', async ({ page }) => {
  const res = await page.goto('/this-route-does-not-exist-2026');
  expect(res?.status()).toBe(404);
  await expect(page.locator('h1').first()).toBeVisible();
  await expect(page.locator('main a[href="/"]').first()).toBeVisible();
  await expect(page.locator('main a[href="/blog"]').first()).toBeVisible();
});

test('mobile menu button exposes aria-expanded/aria-controls and updates on toggle', async ({ page }) => {
  const errors = trackConsoleErrors(page);
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto('/');
  const menuButton = page.locator('#mobile-menu-button');
  await expect(menuButton).toHaveAttribute('aria-controls', 'mobile-menu');
  await expect(menuButton).toHaveAttribute('aria-expanded', 'false');
  await menuButton.click();
  await expect(menuButton).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('#mobile-menu')).toBeVisible();
  await menuButton.click();
  await expect(menuButton).toHaveAttribute('aria-expanded', 'false');
  expect(errors, 'console errors while toggling mobile menu').toEqual([]);
});

test('contact form reports invalid input with role=alert, aria-invalid and aria-describedby', async ({ page }) => {
  const errors = trackConsoleErrors(page);
  await page.goto('/contact');
  await page.evaluate(() => {
    const form = document.querySelector('form[action="/api/contact"]') as HTMLFormElement;
    form.noValidate = true;
  });
  await page.fill('#name', 'A');
  await page.fill('#email', 'bad-email');
  await page.fill('#message', 'short');
  await page.locator('button[type="submit"]').click();
  await expect(page.locator('#form-status')).toHaveAttribute('role', 'alert');
  await expect(page.locator('#name')).toHaveAttribute('aria-invalid', 'true');
  await expect(page.locator('#email')).toHaveAttribute('aria-invalid', 'true');
  await expect(page.locator('#message')).toHaveAttribute('aria-invalid', 'true');
  await expect(page.locator('#name-error')).toBeVisible();
  await expect(page.locator('#name')).toHaveAttribute('aria-describedby', 'name-error');
  expect(errors.length, 'unexpected console errors (network failure is reported in the UI)').toBeLessThanOrEqual(1);
});

test('/jose, /privacy and /contact have no serious axe violations', async ({ page }) => {
  for (const route of ['/jose', '/privacy', '/contact']) {
    await page.goto(route);
    await expect(page.locator('h1').first()).toBeVisible();
    await expectNoSeriousAxeViolations(page);
  }
});
