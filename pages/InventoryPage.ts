import { Page } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async addProductToCart(productName: string) {
    await this.page
      .locator(`.inventory_item:has-text("${productName}")`)
      .locator('button')
      .click();
  }

  async openCart() {
    await this.page.click('.shopping_cart_link');
  }

  async getCartBadgeCount() {
    const badge = this.page.locator('.shopping_cart_badge');
    return await badge.textContent();
  }
}