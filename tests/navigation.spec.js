import { test, expect } from '@playwright/test';

test('menu pg loads from homepg', async ({ page }) => {
  await page.goto('https://brandi-jeff.github.io/Software-Testing-Capstone-Defects/');
  await page.getByRole('banner').getByRole('link', { exact: true, name: 'Menu' }).click();
  await expect(page).toHaveURL(/menu/);
  await expect(page).toHaveTitle(/Menu/);
});