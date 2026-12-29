import { test, expect } from '@playwright/test';

test('pricing calculator uses locale-aware savings for 5 devs on Starter', async ({ page }) => {
  await page.goto('/pricing');

  await expect(page.locator('#calc-team')).toHaveValue('5');
  await expect(page.locator('#calc-plan')).toHaveValue('29');
  await expect(page.locator('#calc-monthly')).toHaveText('€145');
  await expect(page.locator('#calc-annual')).toHaveText('€1,380');
  await expect(page.locator('#calc-savings')).toHaveText('€360');

  await page.locator('#lang-toggle').click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await expect(page.locator('#calc-annual')).toHaveText('€1.380');
  await expect(page.locator('#calc-savings')).toHaveText('€360');

  await page.locator('#lang-toggle').click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('#calc-annual')).toHaveText('€1,380');
  await expect(page.locator('#calc-savings')).toHaveText('€360');
});
