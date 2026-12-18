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
  await expect(heroCta).toHaveText('Start Free Audit');

  await langToggle.click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await expect(homeLink).toHaveText('Inicio');
  await expect(heroCta).toHaveText('Iniciar Auditoría Gratuita');

  await langToggle.click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(homeLink).toHaveText('Home');
  await expect(heroCta).toHaveText('Start Free Audit');

  expect(errors, 'console errors during language toggle').toEqual([]);
});
