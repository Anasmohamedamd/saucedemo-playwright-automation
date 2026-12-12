import { Page, Locator } from '@playwright/test';
import { ROUTES } from '../test-data/routes';

export class ProductDetailsPage {
  readonly productName: Locator;
  readonly productDesc: Locator;
  readonly productPrice: Locator;
  readonly productImage: Locator;
  readonly addToCart: Locator;
  readonly removeButton: Locator;
  readonly backToProducts: Locator;
  readonly cartIcon: Locator;
  readonly cartBadge: Locator;

  constructor(private readonly page: Page) {
    this.productName = page.locator('[data-test="inventory-item-name"]');
    this.productDesc = page.locator('[data-test="inventory-item-desc"]');
    this.productPrice = page.locator('[data-test="inventory-item-price"]');
    this.productImage = page.locator('.inventory_details_img');
    this.addToCart = page.locator('#add-to-cart');
    this.removeButton = page.locator('#remove');
    this.backToProducts = page.locator('#back-to-products');
    this.cartIcon = page.locator('.shopping_cart_link');
    this.cartBadge = page.locator('.shopping_cart_badge');
  }

  async goto(id: number): Promise<void> {
  await this.page.goto(ROUTES.productDetails(id));
}

}