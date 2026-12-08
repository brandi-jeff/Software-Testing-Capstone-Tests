const { test, expect } = require('@playwright/test');

test('homepage loads', async ({ page }) => {
  await page.goto('https://brandi-jeff.github.io/Software-Testing-Capstone-Defects/');
  await expect(page).toHaveTitle(/Honey/);
});