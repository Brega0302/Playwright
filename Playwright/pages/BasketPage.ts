import { Page, Locator } from '@playwright/test';

export class BasketPage {
readonly page: Page;
readonly basketCountBadge: Locator;
readonly basketIcon: Locator;
readonly removeButtons: Locator;
readonly totalPrice: Locator;
readonly aboutLink: Locator;
readonly basketItems: Locator;

constructor(page: Page) {
    this.page = page;
    this.basketCountBadge = page.locator('[data-testid="basket-count"]');
    this.basketIcon = page.locator('[data-testid="basket-icon"]');
    this.removeButtons = page.locator('button:has-text("Remove")');
    this.totalPrice = page.locator('[data-testid="total-price"]');
    this.aboutLink = page.locator('a[href="/about"]');
    this.basketItems = page.locator('.basket-item');
}

async goto() {
    await this.page.goto('/basket');
}

async getBasketCount(): Promise<string> {
    return await this.basketCountBadge.textContent() || '0';
}

async removeFirstItem() {
    await this.removeButtons.first().click();
}

async getTotalPrice(): Promise<string> {
    return await this.totalPrice.textContent() || '';
}
async navigateToAboutPage() {
    await this.aboutLink.click();
}

async getItemCount(): Promise<number> {
    return await this.basketItems.count();
}
}