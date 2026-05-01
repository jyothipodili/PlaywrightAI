import { loggedInTest as test, expect } from '../fixtures/base';

test.describe.only('Shopping Cart', () => {
  test.describe.configure({ mode: 'parallel', retries: 1 });
  test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.addItemToCartByName('Sauce Labs Backpack');
    await inventoryPage.goToCart();
  });

  test('should display added item in cart', async ({ cartPage }) => {
    const names = await cartPage.getCartItemNames();
    expect(names).toContain('Sauce Labs Backpack');
  });

  test('should show correct item count in cart', async ({ cartPage }) => {
    const count = await cartPage.getCartItemCount();
    expect(count).toBe(1);
  });

  test('should remove item from cart', async ({ cartPage }) => {
    await cartPage.removeItemByName('Sauce Labs Backpack');
    const count = await cartPage.getCartItemCount();
    expect(count).toBe(0);
  });

  test('should navigate to checkout from cart', async ({ cartPage, page }) => {
    await cartPage.proceedToCheckout();
    await expect(page).toHaveURL('/checkout-step-one.html');
  });

  test('should navigate back to inventory via continue shopping', async ({ cartPage, page }) => {
    await cartPage.continueShopping();
    await expect(page).toHaveURL('/inventory.html');
  });
});
