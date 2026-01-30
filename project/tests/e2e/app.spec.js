import { test, expect } from "@playwright/test";

const APP_URL = "http://localhost:3000";

test("Load correct site", async ({ page }) => {
  await page.goto(APP_URL);

  await expect(page).toHaveTitle(/PackSmart/);
});

test("Generates a packing list", async ({ page }) => {
  await page.goto(APP_URL);

  await page.fill("#city", "Berlin");
  await page.fill("#date", "2026-05-20");
  await page.fill("#days", "5");

  await page.click("#makeListBtn");

  const result = page.locator("#result-container");
  await expect(result).not.toBeEmpty();
});

test("Saved packing list is persistent and shown on the Lists page", async ({
  page,
}) => {
  await page.goto(APP_URL);

  await page.fill("#city", "Berlin");
  await page.fill("#date", "2026-05-20");
  await page.fill("#days", "5");

  await page.click("#makeListBtn");
  await page.click("#saveListBtn");
  await page.click("text=Lists");

  await expect(page).toHaveURL(/saved_lists.html/);

  await expect(page.locator("body")).toContainText("Berlin");
});

test("Unchecked items are not saved and do not appear in the saved list", async ({
  page,
}) => {
  await page.goto(APP_URL);

  await page.fill("#city", "Berlin");
  await page.fill("#date", "2026-05-20");
  await page.fill("#days", "5");
  await page.click("#makeListBtn");

  const listItems = page.locator("#result-container li");
  await expect(listItems.first()).toBeVisible();

  const firstCheckbox = page
    .locator('#result-container li input[type="checkbox"]')
    .first();
  await firstCheckbox.uncheck();

  const checkedCount = await page
    .locator('#result-container li input[type="checkbox"]:checked')
    .count();

  await page.click("#saveListBtn");
  await page.click("text=Lists");

  await expect(page).toHaveURL(/saved_lists.html/);
  const savedCount = await page.locator("#saved-lists-container li").count();

  expect(savedCount).toBe(checkedCount);
});
