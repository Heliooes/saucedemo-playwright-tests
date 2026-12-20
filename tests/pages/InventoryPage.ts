import { Locator, Page } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  readonly title: Locator;
  readonly productsSort: Locator;
  readonly inventoryItems: Locator;
  readonly cartLinkButton: Locator;
  readonly shoppingCartBadge: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.locator('[data-test="title"]');
    this.productsSort = page.getByRole('combobox', { name: 'Sort products' });
    this.inventoryItems = page.locator('[data-test="inventory-item"]');
    this.cartLinkButton = page.locator('[data-test="shopping-cart-link"]');
    this.shoppingCartBadge = page.locator('[data-test="shopping-cart-badge"]');
  }

  async addToCartByIndex(index: number) {
    await this.inventoryItems
      .nth(index)
      .getByRole('button', { name: /add to cart/i })
      .click();
  }
}
