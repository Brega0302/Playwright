import { Page, Locator } from '@playwright/test';

export class CheckoutPage {
  readonly page: Page;
  readonly nameInput: Locator;
  readonly addressInput: Locator;
  readonly zipCodeInput: Locator;
  readonly continueButton: Locator;
  readonly nameErrorMessage: Locator;
  readonly addressErrorMessage: Locator;
  readonly zipCodeErrorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.nameInput = page.locator('input[name="name"]');
    this.addressInput = page.locator('input[name="address"]');
    this.zipCodeInput = page.locator('input[name="zipCode"]');
    this.continueButton = page.locator('button:has-text("Continue")');
    this.nameErrorMessage = page.locator('text=Name is required');
    this.addressErrorMessage = page.locator('text=Address is required');
    this.zipCodeErrorMessage = page.locator('text=Zip Code is required');
  }

  async goto() {
    await this.page.goto('/checkout');
  }

  async fillCheckoutForm(name: string, address: string, zipCode: string) {
    await this.nameInput.fill(name);
    await this.addressInput.fill(address);
    await this.zipCodeInput.fill(zipCode);
  }

  async clickContinue() {
    await this.continueButton.click();
  }

  async submitEmptyForm() {
    await this.clickContinue();
  }

  async enterZipCode(zipCode: string) {
    await this.zipCodeInput.fill(zipCode);
  }
}