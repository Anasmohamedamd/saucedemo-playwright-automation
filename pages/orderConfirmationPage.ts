import { Page, Locator } from '@playwright/test';

export class OrderConfirmationPage {
  readonly heading: Locator;
  readonly confirmationMessage: Locator;
  readonly confirmationImage: Locator;
  readonly backHomeButton: Locator;
  readonly cartBadge: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.locator('[data-test="title"]');
    this.confirmationMessage = page.locator('[data-test="complete-header"]');
    this.confirmationImage = page.locator('[data-test="pony-express"]');
    this.backHomeButton = page.locator('#back-to-products');
    this.cartBadge = page.locator('.shopping_cart_badge');
  }

  async isConfirmationImageLoaded(): Promise<boolean> {
    return this.confirmationImage.evaluate(
      (img: HTMLImageElement) => img.complete && img.naturalWidth > 0,
    );
  }
}