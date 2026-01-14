// tests/navigation-basic.spec.js
const { test, expect } = require('@playwright/test');

test.describe('Navigation zwischen einfachen HTML-Seiten (basic)', () => {

  test('von Seite A zu Seite B und zurück', async ({ page }) => {
    await page.goto('/basic/index.html');

    await expect(page.getByRole('heading', { level: 1 }))
      .toHaveText('Testseite A (basic)');

    await page.click('#link-to-b');

    await expect(page).toHaveURL(/.*seite-b\.html/);
    await expect(page.getByRole('heading', { level: 1 }))
      .toHaveText('Testseite B (basic)');

    await page.click('#link-to-a');

    await expect(page).toHaveURL(/.*index\.html/);
    await expect(page.getByRole('heading', { level: 1 }))
      .toHaveText('Testseite A (basic)');
  });

});
