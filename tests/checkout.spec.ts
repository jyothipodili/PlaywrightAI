import { loggedInTest as test, expect } from '../fixtures/base';

test.describe('Checkout', () => {
  test.beforeEach(async ({ inventoryPage, cartPage }) => {
    await inventoryPage.addItemToCartByName('Sauce Labs Backpack');
    await inventoryPage.goToCart();
    await cartPage.proceedToCheckout();
  });

  test('should show error when first name is missing', async ({ checkoutPage }) => {
    await checkoutPage.fillShippingInfo('', 'Doe', '12345');
    await checkoutPage.continue();
    const error = await checkoutPage.getErrorMessage();
    expect(error).toContain('First Name is required');
  });

  test('should show error when last name is missing', async ({ checkoutPage }) => {
    await checkoutPage.fillShippingInfo('John', '', '12345');
    await checkoutPage.continue();
    const error = await checkoutPage.getErrorMessage();
    expect(error).toContain('Last Name is required');
  });

  test('should show error when postal code is missing', async ({ checkoutPage }) => {
    await checkoutPage.fillShippingInfo('John', 'Doe', '');
    await checkoutPage.continue();
    const error = await checkoutPage.getErrorMessage();
    expect(error).toContain('Postal Code is required');
  });

  test('should proceed to order summary with valid info', async ({ checkoutPage, page }) => {
    await checkoutPage.fillShippingInfo('John', 'Doe', '12345');
    await checkoutPage.continue();
    await expect(page).toHaveURL('/checkout-step-two.html');
  });

  test('should complete order successfully', async ({ checkoutPage, page }) => {
    await checkoutPage.fillShippingInfo('John', 'Doe', '12345');
    await checkoutPage.continue();
    await checkoutPage.finish();
    const confirmation = await checkoutPage.getOrderConfirmationText();
    expect(confirmation).toContain('Thank you for your order!');
  });

  test('should verify order total equals item total plus tax', async ({ checkoutPage }) => {
    await checkoutPage.fillShippingInfo('John', 'Doe', '12345');
    await checkoutPage.continue();
    const itemTotal = await checkoutPage.getItemTotal();
    const tax = await checkoutPage.getTax();
    const orderTotal = await checkoutPage.getOrderTotal();
    expect(orderTotal).toBeCloseTo(itemTotal + tax, 2);
  });
});
