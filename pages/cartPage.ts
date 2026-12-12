import { Page, Locator } from '@playwright/test';
import { ROUTES } from '../test-data/routes';

export class CartPage {
  readonly heading: Locator;
  readonly cartItems: Locator;
  readonly productNames: Locator;
  readonly productDescriptions: Locator;
  readonly productPrices: Locator;
  readonly productQuantities: Locator;
  readonly removeButtons: Locator;
  readonly cartBadge: Locator;
  readonly continueShopping: Locator;
  readonly checkoutButton: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.locator('[data-test="title"]');
    this.cartItems = page.locator('.cart_item');
    this.productNames = page.locator('.inventory_item_name');
    this.productDescriptions = page.locator('.inventory_item_desc');
    this.productPrices = page.locator('.inventory_item_price');
    this.productQuantities = page.locator('.cart_quantity');
    this.removeButtons = page.locator('.cart_button');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.continueShopping = page.locator('#continue-shopping');
    this.checkoutButton = page.locator('#checkout');
  }

  async goto(): Promise<void> {
    await this.page.goto(ROUTES.cart);
  }

  async removeProduct(name: string): Promise<void> {
    await this.cartItems
      .filter({ hasText: name })
      .getByRole('button', { name: 'Remove' })
      .click();
  }
}