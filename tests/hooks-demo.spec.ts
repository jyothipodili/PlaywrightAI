import { test, expect } from '@playwright/test';

test.describe('Hooks Demo', () => {

  test.beforeAll(async () => {
    console.log("✅ beforeAll: Runs once before all tests");
  });

  test.afterAll(async () => {
    console.log("✅ afterAll: Runs once after all tests");
  });

  test.beforeEach(async ({ page }) => {
    console.log("🔹 beforeEach: Runs before every test");
    await page.goto('https://www.saucedemo.com');
  });

  test.afterEach(async ({ page }, testInfo) => {
    console.log(`🔸 afterEach: Runs after every test -> ${testInfo.title}`);
  });

  test('Test 1 - Verify Login Page Title', async ({ page }) => {
    await expect(page).toHaveTitle('Swag Labs');
  });

  test('Test 2 - Verify Username Field Visible', async ({ page }) => {
    await expect(page.locator('[data-test="username"]')).toBeVisible();
  });

});