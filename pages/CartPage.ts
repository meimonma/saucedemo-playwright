import { Page } from '@playwright/test';

export class CartPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async getProductNames() {
    return await this.page.locator('.inventory_item_name').allTextContents();
  }

  async removeProduct(productName: string) {
    await this.page
      .locator(`.cart_item:has-text("${productName}")`)
      .locator('button')
      .click();
  }
}