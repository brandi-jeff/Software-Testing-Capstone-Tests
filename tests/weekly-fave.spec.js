import { test, expect } from '@playwright/test';

const wklyFave = [
  { cardName: 'Country Sourdough', url: /menu\.html#sourdough/},
  { cardName: 'Honey Tart', url: /menu\.html#honey-tart/ },
  { cardName: 'Almond Croissant', url: /menu\.html#almond-croissant/, knownBug: true} //knownBug #9
];

for (const fave of wklyFave) {
    test(`Check ${fave.cardName}'s "See Menu" link points to correct item section on the Menu page`, async ({ page }) => {
      test.fail(fave.knownBug);
      await page.goto('https://brandi-jeff.github.io/Software-Testing-Capstone-Defects/index.html');
      const cardLink = page.locator('.item-card').filter({ hasText: fave.cardName }).getByRole('link');
      await expect.soft(cardLink).toHaveAttribute('href', fave.url);
      await cardLink.click();
      await expect(page).toHaveURL(fave.url);
        });    
}