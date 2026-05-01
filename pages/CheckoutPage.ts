import { Page, Locator } from '@playwright/test';

export class CheckoutPage {
  readonly page: Page;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly cancelButton: Locator;
  readonly errorMessage: Locator;
  readonly finishButton: Locator;
  readonly orderConfirmationHeader: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstNameInput = page.locator('[data-test="firstName"]');
    this.lastNameInput = page.locator('[data-test="lastName"]');
    this.postalCodeInput = page.locator('[data-test="postalCode"]');
    this.continueButton = page.locator('[data-test="continue"]');
    this.cancelButton = page.locator('[data-test="cancel"]');
    this.errorMessage = page.locator('[data-test="error"]');
    this.finishButton = page.locator('[data-test="finish"]');
    this.orderConfirmationHeader = page.locator('.complete-header');
  }

  async fillShippingInfo(firstName: string, lastName: string, postalCode: string) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
  }

  async continue() {
    await this.continueButton.click();
  }

  async finish() {
    await this.finishButton.click();
  }

  async getErrorMessage(): Promise<string> {
    return (await this.errorMessage.textContent()) ?? '';
  }

  async getOrderConfirmationText(): Promise<string> {
    return (await this.orderConfirmationHeader.textContent()) ?? '';
  }

  async getItemTotal(): Promise<number> {
    const text = await this.page.locator('.summary_subtotal_label').textContent();
    return parseFloat((text ?? '').replace('Item total: $', ''));
  }

  async getTax(): Promise<number> {
    const text = await this.page.locator('.summary_tax_label').textContent();
    return parseFloat((text ?? '').replace('Tax: $', ''));
  }

  async getOrderTotal(): Promise<number> {
    const text = await this.page.locator('.summary_total_label').textContent();
    return parseFloat((text ?? '').replace('Total: $', ''));
  }
}
