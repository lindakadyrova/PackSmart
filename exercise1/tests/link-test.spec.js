import { test, expect } from '@playwright/test';

test('Raster-vs-Vector page loads correctly', async ({ page }) => {
  // Seite öffnen
  await page.goto('http://localhost:3000/index.html'); 
  // URL anpassen!

  // Titel prüfen
  await expect(page.locator('h1')).toHaveText('Raster vs Vector');

  // Rasterbild prüfen
  const rasterImg = page.locator('img[alt="Two girls sitting on a couch at FH Campus Kapfenberg"]');
  await expect(rasterImg).toBeVisible();

  // Vektorbild prüfen
  const vectorImg = page.locator('img[alt="A black star without a background"]');
  await expect(vectorImg).toBeVisible();

  // Eingebettetes SVG prüfen
  const rect = page.locator('svg rect');
  await expect(rect).toHaveAttribute('fill', '#2196F3');
});
