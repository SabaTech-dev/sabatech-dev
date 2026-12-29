import { test, expect } from '@playwright/test';

test('pricing calculator uses locale-aware savings for 5 devs on Starter', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('sabatech-lang', 'en');
  });
  await page.goto('/pricing');

  const team = page.getByRole('spinbutton', { name: 'Team Size (developers)' });
  const plan = page.getByRole('combobox', { name: 'Plan' });
  // The amount spans have no accessible name, so id selectors stay.
  const monthly = page.locator('#calc-monthly');
  const annual = page.locator('#calc-annual');
  const savings = page.locator('#calc-savings');

  await expect(team).toHaveValue('5');
  await expect(plan).toHaveValue('29');
  await expect(monthly).toHaveText('€145');
  await expect(annual).toHaveText('€1,380');
  await expect(savings).toHaveText('€360');

  await page.locator('#lang-toggle').click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await expect(annual).toHaveText('€1.380');
  await expect(savings).toHaveText('€360');

  await page.locator('#lang-toggle').click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(annual).toHaveText('€1,380');
  await expect(savings).toHaveText('€360');
});
