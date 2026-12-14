import { test, expect } from '@playwright/test';

const pgLinks = [
  { label: 'nav', role: 'banner', links: 
    [
        { name: 'Home', url: /index/, title: /^Honey/ },
        { name: 'Menu', url: /menu/, title: /Menu/ },
        { name: 'Order', url: /order/, title: /Order/ },
        { name: 'About', url: /about/, title: /About/, knownBug: true }, // Known bug: #4
        { name: 'Contact', url: /contact/, title: /Contact/ }
    ] 
},
  { label: 'footer', role: 'contentinfo', links: 
    [
        { name: 'Menu', url: /menu/, title: /Menu/ },
        { name: 'Order', url: /order/, title: /Order/ },
        { name: 'About', url: /about/, title: /About/ },
        { name: 'Contact', url: /contact/, title: /Contact/ }
    ]
 },
];

for (const area of pgLinks) {
    for (const link of area.links) {
        test(`${area.label}: Check ${link.name} link works from homepg`, async ({ page }) => {
            test.fail(link.knownBug);
            await page.goto('https://brandi-jeff.github.io/Software-Testing-Capstone-Defects/');
            await page.getByRole(area.role).getByRole('link', { exact: true, name: link.name }).click();
            await expect(page).toHaveURL(link.url);
            await expect(page).toHaveTitle(link.title);
        });
    }
}