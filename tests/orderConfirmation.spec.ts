import { test, expect } from '../fixtures/base';
import products from '../test-data/products.json';
import { ROUTES } from '../test-data/routes';
import { ORDER_CONFIRMATION } from '../test-data/messages';

const { backpack } = products;

test.describe('Order Confirmation', () => {
  test('TC046 - Verify order confirmation page URL', async ({ page, completeOrder }) => {
    await completeOrder([backpack.name]);
    await expect(page).toHaveURL(ROUTES.checkoutComplete);
  });

  test('TC047 - Verify order confirmation message', async ({
    completeOrder, orderConfirmationPage: confirmation,
  }) => {
    await completeOrder([backpack.name]);
    await expect(confirmation.heading).toHaveText(ORDER_CONFIRMATION.heading);
    await expect(confirmation.confirmationMessage).toHaveText(ORDER_CONFIRMATION.message);
  });

  test('TC048 - Verify order confirmation image loads', async ({
    completeOrder, orderConfirmationPage: confirmation,
  }) => {
    await completeOrder([backpack.name]);
    await expect(confirmation.confirmationImage).toBeVisible();
    await expect
      .poll(() => confirmation.isConfirmationImageLoaded())
      .toBe(true);
  });

  test('TC049 - Verify Back Home navigation', async ({
    page, completeOrder, orderConfirmationPage: confirmation, productsPage,
  }) => {
    await completeOrder([backpack.name]);
    await confirmation.backHomeButton.click();
    await expect(page).toHaveURL(ROUTES.products);
    await expect(productsPage.productHeading).toHaveText('Products');
  });

  test('TC050 - Verify cart badge after order completion', async ({
    completeOrder, orderConfirmationPage: confirmation, productsPage,
  }) => {
    await completeOrder([backpack.name]);
    await expect(confirmation.cartBadge).toHaveCount(0);

    await confirmation.backHomeButton.click();
    await expect(productsPage.cartBadge).toHaveCount(0);
  });
});