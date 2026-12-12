import { Page, Locator } from '@playwright/test';
import { ROUTES } from '../test-data/routes';
import { parsePrice } from '../utils/price';

export class CheckoutOverviewPage {
  readonly heading: Locator;
  readonly quantityLabel: Locator;
  readonly descriptionLabel: Locator;
  readonly cartItems: Locator;
  readonly productNames: Locator;
  readonly productPrices: Locator;
  readonly productQuantities: Locator;
  readonly paymentInformation: Locator;
  readonly shippingInformation: Locator;
  readonly itemTotal: Locator;
  readonly tax: Locator;
  readonly total: Locator;
  readonly cartBadge: Locator;
  readonly cancelButton: Locator;
  readonly finishButton: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.locator('[data-test="title"]');
    this.quantityLabel = page.locator('.cart_quantity_label');
    this.descriptionLabel = page.locator('.cart_desc_label');
    this.cartItems = page.locator('.cart_item');
    this.productNames = page.locator('.inventory_item_name');
    this.productPrices = page.locator('.inventory_item_price');
    this.productQuantities = page.locator('.cart_quantity');
    this.paymentInformation = page.locator('[data-test="payment-info-value"]');
    this.shippingInformation = page.locator('[data-test="shipping-info-value"]');
    this.itemTotal = page.locator('[data-test="subtotal-label"]');
    this.tax = page.locator('[data-test="tax-label"]');
    this.total = page.locator('[data-test="total-label"]');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cancelButton = page.locator('#cancel');
    this.finishButton = page.locator('#finish');
  }

  async goto(): Promise<void> {
    await this.page.goto(ROUTES.checkoutStepTwo);
  }

  async getItemTotal(): Promise<number> {
    return parsePrice(await this.itemTotal.innerText());
  }

  async getTax(): Promise<number> {
    return parsePrice(await this.tax.innerText());
  }

  async getTotal(): Promise<number> {
    return parsePrice(await this.total.innerText());
  }
}