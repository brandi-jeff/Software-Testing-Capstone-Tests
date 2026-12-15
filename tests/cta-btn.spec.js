import { test, expect } from '@playwright/test';

const ctaBtn = [
  { pageName: 'About', start: 'about.html', area: 'main', name: 'Get in Touch', url: /contact/, title: /Contact/ },
  { pageName: 'Home', start: 'index.html', area: 'main', name: 'View Our Menu', url: /menu/, title: /Menu/ },
  { pageName: 'Home', start: 'index.html', area: 'main', name: 'Order Online', url: /order/, title: /Order/ },
  { pageName: 'Contact', start: 'contact.html', area: 'main', name: 'Learn About Us', url: /about/, title: /About/ },
  { pageName: 'Home', start: 'index.html', area: 'main', name: 'Order Now', url: /order/, title: /Order/, knownBug: true }, // Known Bug: #6
  { pageName: 'Menu', start: 'menu.html', area: 'main', name: 'Order Online', url: /order/, title: /Order/ },
];

for (const btn of ctaBtn) {
    test(`Check ${btn.name} button works from ${btn.pageName} page`, async ({ page }) => {
        test.fail(btn.knownBug);
        await page.goto(`https://brandi-jeff.github.io/Software-Testing-Capstone-Defects/${btn.start}`);
        await page.getByRole(btn.area).getByRole('link', { exact: true, name: btn.name }).click();
        await expect(page).toHaveURL(btn.url);
        await expect(page).toHaveTitle(btn.title);
    });
}