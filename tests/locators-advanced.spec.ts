import { test, expect } from "@playwright/test";

test.describe("Locators Advanced Demo", () => {

  test("getByRole + getByLabel + getByText demo", async ({ page }) => {
    await page.goto("https://www.saucedemo.com/");

    // getByPlaceholder (works because input has placeholder text)
    await page.getByPlaceholder("Username").fill("standard_user");

    // getByPlaceholder
    await page.getByPlaceholder("Password").fill("secret_sauce");

    // getByRole (button)
    await page.getByRole("button", { name: "Login" }).click();

    await expect(page).toHaveURL(/inventory/);

    // getByText (verify Products heading)
    await expect(page.getByText("Products")).toBeVisible();
  });


  test("getByTestId alternative using attribute locator", async ({ page }) => {
    await page.goto("https://www.saucedemo.com/");

    // Saucedemo uses data-test attribute, so we can use CSS selector
    await page.locator('[data-test="username"]').fill("standard_user");
    await page.locator('[data-test="password"]').fill("secret_sauce");
    await page.locator('[data-test="login-button"]').click();

    await expect(page).toHaveURL(/inventory/);
  });


  test("Chaining locators example", async ({ page }) => {
    await page.goto("https://www.saucedemo.com/");
    await page.locator('[data-test="username"]').fill("standard_user");
    await page.locator('[data-test="password"]').fill("secret_sauce");
    await page.locator('[data-test="login-button"]').click();

    await expect(page).toHaveURL(/inventory/);

    // Chaining: first locate product container, then locate button inside it
    const productCard = page.locator(".inventory_item").first();
    await expect(productCard).toBeVisible();

    await productCard.locator("button").click();

    // verify cart badge updated
    await expect(page.locator(".shopping_cart_badge")).toHaveText("1");
  });


  test("locator.filter() example (best real-world locator)", async ({ page }) => {
    await page.goto("https://www.saucedemo.com/");
    await page.locator('[data-test="username"]').fill("standard_user");
    await page.locator('[data-test="password"]').fill("secret_sauce");
    await page.locator('[data-test="login-button"]').click();

    await expect(page).toHaveURL(/inventory/);

    // Find product item by name using filter
    const product = page.locator(".inventory_item").filter({
      hasText: "Sauce Labs Backpack",
    });

    await product.locator("button").click();

    await expect(page.locator(".shopping_cart_badge")).toHaveText("1");
  });


  test("Strict mode demo (avoid multiple matching locators)", async ({ page }) => {
    await page.goto("https://www.saucedemo.com/");
    await page.locator('[data-test="username"]').fill("standard_user");
    await page.locator('[data-test="password"]').fill("secret_sauce");
    await page.locator('[data-test="login-button"]').click();

    await expect(page).toHaveURL(/inventory/);

    // This locator matches multiple buttons (Add to cart buttons for many products)
    const addToCartButtons = page.locator("button:has-text('Add to cart')");

    // count() is safe
    const count = await addToCartButtons.count();
    console.log("Total Add to cart buttons:", count);

    // To avoid strict mode issue, use first() or nth()
    await addToCartButtons.first().click();

    await expect(page.locator(".shopping_cart_badge")).toHaveText("1");
  });


  test("nth() example (select specific element)", async ({ page }) => {
    await page.goto("https://www.saucedemo.com/");
    await page.locator('[data-test="username"]').fill("standard_user");
    await page.locator('[data-test="password"]').fill("secret_sauce");
    await page.locator('[data-test="login-button"]').click();

    await expect(page).toHaveURL(/inventory/);

    // click 3rd add to cart button
    const addButtons = page.locator("button:has-text('Add to cart')");
    await addButtons.nth(2).click();

    await expect(page.locator(".shopping_cart_badge")).toHaveText("1");
  });

});