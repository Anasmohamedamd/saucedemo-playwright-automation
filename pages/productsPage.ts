import { Page, Locator } from '@playwright/test';

export class ProductsPage {
  readonly productHeading: Locator;
  readonly productItems: Locator;
  readonly productNames: Locator;
  readonly productPrices: Locator;
  readonly addToCartButtons: Locator;
  readonly productImages: Locator;
  readonly sortDropdown: Locator;
  readonly cartLink: Locator;
  readonly cartBadge: Locator;

  constructor(private readonly page: Page) {
    this.productHeading = page.locator('[data-test="title"]');
    this.productItems = page.locator('.inventory_item');
    this.productNames = page.locator('.inventory_item_name');
    this.productPrices = page.locator('.inventory_item_price');
    this.addToCartButtons = page.locator('.btn_inventory');
    this.productImages = page.locator('.inventory_item_img img');
    this.sortDropdown = page.locator('.product_sort_container');
    this.cartLink = page.locator('.shopping_cart_link');
    this.cartBadge = page.locator('.shopping_cart_badge');

  }

  async getProductNames(): Promise<string[]> {
    await this.productItems.first().waitFor();
    return this.productNames.allTextContents();
  }

  async getProductPrices(): Promise<string[]> {
    await this.productItems.first().waitFor();
    return this.productPrices.allTextContents();
  }

  async getPriceValues(): Promise<number[]> {
    const prices = await this.getProductPrices();
    return prices.map((p) => parseFloat(p.replace('$', '')));
  }

  async sortBy(option: 'az' | 'za' | 'lohi' | 'hilo'): Promise<void> {
    await this.sortDropdown.selectOption(option);
  }

  async addToCart(name: string): Promise<void> {
  await this.productItems
    .filter({ hasText: name })
    .getByRole('button', { name: 'Add to cart' })
    .click();
}
}