import { test, expect } from '@playwright/test';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const PAGE_SIZE = 12;
const POST_LINK = 'a[href^="/blog/"]:not([href="/blog/rss.xml"])';
// Post-card hrefs: blog links except pagination URLs (/blog/2, /blog/3, ...).
const cardHrefs = (page: import('@playwright/test').Page) =>
  page.locator(POST_LINK).evaluateAll((els) =>
    els.map((el) => el.getAttribute('href')).filter((h) => h && !/^\/blog\/\d+\/?$/.test(h)));
// The archive grows daily: derive the page count from the source posts instead of pinning it.
const publishedPosts = readdirSync(join(process.cwd(), 'src/content/blog'))
  .filter((f) => f.endsWith('.md'))
  .filter((f) => !/^draft:\s*true\s*$/m.test(readFileSync(join(process.cwd(), 'src/content/blog', f), 'utf8'))).length;
const pages = Math.max(1, Math.ceil(publishedPosts / PAGE_SIZE));
const lastPageCount = publishedPosts - PAGE_SIZE * (pages - 1);

test('blog index paginates 12 posts per page with accessible navigation', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(e.message));

  await page.goto('/blog');
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('h2.blog-month__title').first()).toBeVisible();
  const firstPageLinks = await cardHrefs(page);
  expect(firstPageLinks.length).toBe(Math.min(PAGE_SIZE, publishedPosts));
  expect(new Set(firstPageLinks).size).toBe(firstPageLinks.length);

  if (pages < 2) {
    await expect(page.getByRole('link', { name: /Página siguiente/i })).toHaveCount(0);
    expect(errors).toEqual([]);
    return;
  }

  const next = page.getByRole('link', { name: /Página siguiente/i });
  await expect(next).toHaveAttribute('href', '/blog/2');
  await next.click();
  await expect(page).toHaveURL(/\/blog\/2\/?$/);
  expect((await cardHrefs(page)).length).toBe(PAGE_SIZE);

  const secondPageLinks = await cardHrefs(page);
  expect(secondPageLinks.some((href) => firstPageLinks.includes(href))).toBe(false);
  await expect(page.getByRole('link', { name: /Página anterior/i })).toHaveAttribute('href', '/blog');

  await page.goto(`/blog/${pages}`);
  expect((await cardHrefs(page)).length).toBe(lastPageCount);
  await expect(page.getByRole('link', { name: /Página siguiente/i })).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('trailing slash /blog/ keeps working and points to the first page', async ({ page }) => {
  await page.goto('/blog/');
  await expect(page.locator('h1')).toHaveText('Blog');
  await expect(page.getByRole('link', { name: /Página siguiente/i })).toHaveAttribute('href', '/blog/2');
  await expect(page.locator(POST_LINK).first()).toHaveAttribute('href', /^\/blog\/radar-/);
});
