import { test, expect } from '@playwright/test';

test.describe('Assertion Demo', () => {
  test('should demonstrate various assertions', async ({ page }) => {
    await page.goto('https://www.saucedemo.com');

    // Assert page title
    await expect(page).toHaveTitle('Swag Labs');

    // Assert URL contains 'saucedemo'
    await expect(page).toHaveURL(/saucedemo/);

    // Assert username textbox placeholder
    const usernameInput = page.locator('[data-test="username"]');
    await expect(usernameInput).toHaveAttribute('placeholder', 'Username');

    // Assert login button is visible
    const loginButton = page.locator('[data-test="login-button"]');
    await expect(loginButton).toBeVisible();

    // Assert login button is enabled
    await expect(loginButton).toBeEnabled();

    // Assert login button has correct text
    await expect(loginButton).toHaveText('Login');

    // Assert login button has correct attribute
    await expect(loginButton).toHaveAttribute('data-test', 'login-button');
  });
});