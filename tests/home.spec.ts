import { test, expect } from '@playwright/test';
test('GAP2IT homepage displays hero and starter link', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#hero-heading')).toContainText('The jobs exist.');
  await expect(page.getByRole('link', { name: 'Start free — no login needed' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Start free — no login needed' })).toHaveAttribute('href', '/free.html');
});
