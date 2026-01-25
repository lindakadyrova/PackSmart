import { test, expect } from '@playwright/test';

const APP_URL = 'http://localhost:3000';

test.describe('PackSmart E2E Tests', () => {

  test('should generate a packing list for a valid input', async ({ page }) => {
    await page.goto(APP_URL);

    await page.fill('#city', 'Berlin');
    await page.fill('#date', '2026-05-20');
    await page.fill('#days', '5');

    await page.click('#makeListBtn');

    const result = page.locator('#result-container');
    await expect(result).not.toBeEmpty(); 
    
    await expect(page.locator('body')).toContainText('Berlin');
  });

    test('should persist packing list in localStorage and display it on the Lists page', async ({ page }) => {

         await page.goto(APP_URL);

    await page.fill('#city', 'Berlin');
    await page.fill('#date', '2026-05-20');
    await page.fill('#days', '5');

    await page.click('#makeListBtn');
    await page.click('#saveListBtn');
    await page.click('text=Lists');

    await expect(page).toHaveURL(/saved_lists.html/);


    await expect(page.locator('body')).toContainText('Berlin');
  });

});