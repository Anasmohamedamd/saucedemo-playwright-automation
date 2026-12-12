import { test, expect } from '../fixtures/base';

test.describe('Products List', () => {
  test('TC011 - Verify Products page after login', async ({ page, productsPage }) => {
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(productsPage.productHeading).toHaveText('Products');
    await expect(productsPage.productItems.first()).toBeVisible();
  });

  test('TC012 - Verify product cards are displayed', async ({ productsPage }) => {
    await expect(productsPage.productItems).toHaveCount(6);
  });

  test('TC013 - Verify product names are displayed', async ({ productsPage }) => {
    await expect(productsPage.productNames).toHaveCount(6);
    for (const name of await productsPage.getProductNames()) {
      expect(name.trim()).not.toBe('');
    }
  });

  test('TC014 - Verify product prices are displayed', async ({ productsPage }) => {
    await expect(productsPage.productPrices).toHaveCount(6);
    for (const price of await productsPage.getProductPrices()) {
      expect(price).toMatch(/^\$\d+\.\d{2}$/);
    }
  });

  test('TC015 - Verify Add to Cart buttons are available', async ({ productsPage }) => {
    await expect(productsPage.addToCartButtons).toHaveCount(6);
    for (const button of await productsPage.addToCartButtons.all()) {
      await expect(button).toBeVisible();
      await expect(button).toBeEnabled();
    }
  });

  test('TC016 - Verify product count', async ({ productsPage }) => {
    await expect(productsPage.productItems).toHaveCount(6);
  });

  test('TC017 - Verify product images load successfully', async ({ productsPage }) => {
    await expect(productsPage.productImages).toHaveCount(6);
    for (const img of await productsPage.productImages.all()) {
      await expect
        .poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0))
        .toBe(true);
    }
  });
});