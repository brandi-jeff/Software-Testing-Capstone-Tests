import { test, expect } from '@playwright/test';

const navLinks = [
  { name: 'Home', url: /index/, title: /^Honey/ },
  { name: 'Menu', url: /menu/, title: /Menu/ },
  { name: 'Order Online', url: /order/, title: /Order Online/ },
  { name: 'About', url: /about/, title: /About Us/ },
  { name: 'Contact', url: /contact/, title: /Contact/ }
];

for (const link of navLinks) {
    test(`${link.name} link works from homepg`, async ({ page }) => {
        await page.goto('https://brandi-jeff.github.io/Software-Testing-Capstone-Defects/');
        await page.getByRole('banner').getByRole('link', { exact: true, name: link.name }).click();
        await expect(page).toHaveURL(link.url);
        await expect(page).toHaveTitle(link.title);
    });
}