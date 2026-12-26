import { test, expect } from '@playwright/test';

const startPg = [
  { pageName: 'Home', url: 'index.html', knownBug: ['nav-About'] }, //knownBug #4
  { pageName: 'Menu', url: 'menu.html', knownBug: [] },
  { pageName: 'Order', url: 'order.html', knownBug: [] },
  { pageName: 'About',  url: 'about.html', knownBug: [] },
  { pageName: 'Contact', url: 'contact.html', knownBug: ['footer-Order'] } //knownBug #7
];

const pgLinks = [
  { label: 'nav', role: 'banner', links: 
    [
        { linkText: 'Home', url: /index/, title: /^Honey/ },
        { linkText: 'Menu', url: /menu/, title: /Menu/ },
        { linkText: 'Order', url: /order/, title: /Order/ },
        { linkText: 'About', url: /about/, title: /About/},
        { linkText: 'Contact', url: /contact/, title: /Contact/ }
    ] 
},
  { label: 'footer', role: 'contentinfo', links: 
    [
        { linkText: 'Menu', url: /menu/, title: /Menu/, knownBug: [] },
        { linkText: 'Order', url: /order/, title: /Order/, knownBug:[] },
        { linkText: 'About', url: /about/, title: /About/, knownBug: [] },
        { linkText: 'Contact', url: /contact/, title: /Contact/ } 
    ]
 },
];

for (const start of startPg) {
    for (const area of pgLinks) {
        for (const link of area.links) {
            test(`${start.pageName} - ${area.label}: Check ${link.linkText} link works.`, async ({ page }) => {
                test.fail(start.knownBug.includes(`${area.label}-${link.linkText}`));
                await page.goto(`https://brandi-jeff.github.io/Software-Testing-Capstone-Defects/${start.url}`);
                await page.getByRole(area.role).getByRole('link', { exact: true, name: link.linkText }).click();
                await expect(page).toHaveURL(link.url);
                await expect(page).toHaveTitle(link.title);
            });
        }
    }
}