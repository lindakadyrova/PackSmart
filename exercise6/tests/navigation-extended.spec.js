// tests/navigation-extended.spec.js
const { test, expect } = require('@playwright/test');

test.describe('Navigation und Basis-Interaktionen (extended)', () => {

  test('Login-Hinweis und Navigation zu Seite B', async ({ page }) => {
    await page.goto('/extended/index.html');

    await expect(page.getByRole('heading', { level: 1 }))
      .toHaveText('Testseite A (extended)');

    await page.fill('#username', 'Testuser');
    await page.click('#login-button');

    await expect(page.locator('#login-status'))
      .toHaveText('Willkommen, Testuser!');

    await page.click('#link-to-b');

    await expect(page).toHaveURL(/extended\/seite-b\.html/);
    await expect(page.getByRole('heading', { level: 1 }))
      .toHaveText('Testseite B (extended)');

    await page.click('#add-item');

    const items = page.locator('#todo-list li');
    await expect(items).toHaveCount(4);
    await expect(items.nth(3)).toHaveText('Dynamisch hinzugefügter Testpunkt');
  });

});
