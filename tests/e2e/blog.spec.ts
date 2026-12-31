import { test, expect } from '@playwright/test';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const PAGE_SIZE = 12;
const POST_LINK = 'a[href^="/blog/"]:not([href="/blog/rss.xml"])';
// Post-card hrefs: blog links except pagination URLs (/blog/2, /blog/3, ...).
const cardHrefs = (page: import('@playwright/test').Page) =>
  page.locator(POST_LINK).evaluateAll((els) =>
    els.map((el) => el.getAttribute('href')).filter((h) => h && !/^\/blog\/\d+\/?$/.test(h)));
const isDraft = (path: string) => /^draft:\s*true\s*$/m.test(readFileSync(path, 'utf8'));
// The archive grows daily: derive the page count from the source posts instead of pinning it.
const publishedPosts = readdirSync(join(process.cwd(), 'src/content/blog'))
  .filter((f) => f.endsWith('.md'))
  .filter((f) => !isDraft(join(process.cwd(), 'src/content/blog', f))).length;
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

test('language toggle navigates to the English counterpart and back', async ({ page, baseURL }) => {
  await page.goto('/blog');
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await page.locator('#lang-toggle').click();
  await expect(page).toHaveURL(`${baseURL}/en/blog/`);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('h1')).toHaveText('Blog');
  await page.locator('#lang-toggle').click();
  await expect(page).toHaveURL(`${baseURL}/blog/`);
});

test('language toggle navigates between translated post editions', async ({ page, baseURL }) => {
  const enDir = join(process.cwd(), 'src/content/blog/en');
  const withEn = existsSync(enDir)
    ? readdirSync(enDir)
        .filter((f) => f.endsWith('.md'))
        .filter((f) => !isDraft(join(enDir, f)))
        .map((f) => f.replace(/\.md$/, ''))
        .find((slug) => {
          const esFile = join(process.cwd(), 'src/content/blog', `${slug}.md`);
          return existsSync(esFile) && !isDraft(esFile);
        })
    : undefined;
  test.skip(!withEn, 'no translated post counterpart exists yet');

  await page.goto(`/blog/${withEn}`);
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await page.locator('#lang-toggle').click();
  await expect(page).toHaveURL(new RegExp(`/en/blog/${withEn}/?$`));
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('h1')).not.toHaveText('');
  await page.locator('#lang-toggle').click();
  await expect(page).toHaveURL(`${baseURL}/blog/${withEn}/`);
});

test('language toggle switches interface only when a post has no English counterpart', async ({ page }) => {
  const esSlugs = readdirSync(join(process.cwd(), 'src/content/blog'))
    .filter((f) => f.endsWith('.md'))
    .map((f) => f.replace(/\.md$/, ''));
  const enDir = join(process.cwd(), 'src/content/blog/en');
  const enSlugs = existsSync(enDir) ? readdirSync(enDir).map((f) => f.replace(/\.md$/, '')) : [];
  const withoutEn = esSlugs.find((s) => !enSlugs.includes(s));
  test.skip(!withoutEn, 'all posts have an English counterpart');

  await page.goto(`/blog/${withoutEn}`);
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await page.locator('#lang-toggle').click();
  await expect(page).toHaveURL(new RegExp(`/blog/${withoutEn}/?$`));
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});
