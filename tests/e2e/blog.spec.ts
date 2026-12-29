import { test, expect } from '@playwright/test';

const POST_LINK = 'a[href^="/blog/"]:not([href="/blog/rss.xml"])';
// Exclude pagination URLs (/blog/2, /blog/3, /blog/4) from post-card links.
const POST_CARD = `${POST_LINK}:not([href="/blog/2"]):not([href="/blog/3"]):not([href="/blog/4"])`;

test('blog index paginates 12 posts per page with accessible navigation', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(e.message));

  await page.goto('/blog');
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('h2.blog-month__title').first()).toBeVisible();
  const firstPageLinks = await page.locator(POST_CARD).evaluateAll((els) => els.map((el) => el.getAttribute('href')));
  expect(firstPageLinks.length).toBe(12);
  expect(new Set(firstPageLinks).size).toBe(12);

  const next = page.getByRole('link', { name: /Página siguiente/i });
  await expect(next).toHaveAttribute('href', '/blog/2');
  await next.click();
  await expect(page).toHaveURL(/\/blog\/2\/?$/);
  expect(await page.locator(POST_CARD).count()).toBe(12);

  const secondPageLinks = await page.locator(POST_CARD).evaluateAll((els) => els.map((el) => el.getAttribute('href')));
  expect(secondPageLinks.some((href) => firstPageLinks.includes(href))).toBe(false);
  await expect(page.getByRole('link', { name: /Página anterior/i })).toHaveAttribute('href', '/blog');

  await page.goto('/blog/4');
  expect(await page.locator(POST_CARD).count()).toBe(11);
  await expect(page.getByRole('link', { name: /Página siguiente/i })).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('trailing slash /blog/ keeps working and points to the first page', async ({ page }) => {
  await page.goto('/blog/');
  await expect(page.locator('h1')).toHaveText('Blog');
  await expect(page.getByRole('link', { name: /Página siguiente/i })).toHaveAttribute('href', '/blog/2');
  await expect(page.locator(POST_LINK).first()).toHaveAttribute('href', /^\/blog\/radar-/);
});
