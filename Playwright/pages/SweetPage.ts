import { Page, Locator } from '@playwright/test';

export class SweetsPage {
  readonly page: Page;
  readonly addToBasketButtons: Locator;
  readonly productNames: Locator;
  readonly productPrices: Locator;
  readonly firstProduct: Locator;

  constructor(page: Page) {
    this.page = page;
    this.addToBasketButtons = page.locator('button:has-text("Add to Basket")');
    this.productNames = page.locator('.product-name');
    this.productPrices = page.locator('.product-price');
    this.firstProduct = page.locator('.product-item').first();
  }

  async goto() {
    await this.page.goto('/sweets');
  }

  async addFirstProductToBasket() {
    await this.addToBasketButtons.first().click();
  }

  async getFirstProductName(): Promise<string> {
    return await this.productNames.first().textContent() || '';
  }

  async getFirstProductPrice(): Promise<string> {
    return await this.productPrices.first().textContent() || '';
  }

  async clickFirstProduct() {
    await this.firstProduct.click();
  }
}