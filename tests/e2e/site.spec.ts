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
  await expectNoSeriousAxeViolations(page);
  expect(errors, 'console errors on /').toEqual([]);
});

test('service page (/security) loads with clean console and no serious axe violations', async ({ page }) => {
  const errors = trackConsoleErrors(page);
  await page.goto('/security');
  await expect(page.locator('h1').first()).toBeVisible();
  await expectNoSeriousAxeViolations(page);
  expect(errors, 'console errors on /security').toEqual([]);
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
  await expectNoSeriousAxeViolations(page);
  expect(errors, `console errors on ${postUrl}`).toEqual([]);
});

test('language toggle switches ES/EN, updates <html lang> and keeps the console clean', async ({ page }) => {
  const errors = trackConsoleErrors(page);
  await page.goto('/');

  const langToggle = page.locator('#lang-toggle');
  await expect(langToggle).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  const homeLink = page.locator('[data-i18n="nav.home"]').first();
  await expect(homeLink).toHaveText('Home');

  await langToggle.click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await expect(homeLink).toHaveText('Inicio');

  await langToggle.click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(homeLink).toHaveText('Home');

  expect(errors, 'console errors during language toggle').toEqual([]);
});
