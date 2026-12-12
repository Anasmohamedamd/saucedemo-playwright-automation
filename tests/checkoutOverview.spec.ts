import { test, expect } from '../fixtures/base';
import products from '../test-data/products.json';
import { ROUTES } from '../test-data/routes';
import { OVERVIEW, notLoggedInError } from '../test-data/messages';
import { parsePrice } from '../utils/price';

const { backpack, onesie } = products;

test.describe('Checkout Overview', () => {
  test('TC039 - Verify Checkout Overview page layout', async ({
    page, reachOverview, checkoutOverviewPage: overview,
  }) => {
    await reachOverview([backpack.name]);
    await expect(page).toHaveURL(ROUTES.checkoutStepTwo);
    await expect(overview.heading).toHaveText(OVERVIEW.heading);
    await expect(overview.quantityLabel).toBeVisible();
    await expect(overview.descriptionLabel).toBeVisible();
    await expect(overview.productQuantities).toHaveText(['1']);
    await expect(overview.cancelButton).toBeVisible();
    await expect(overview.finishButton).toBeVisible();
    await expect(overview.cancelButton).toBeEnabled();
    await expect(overview.finishButton).toBeEnabled();
  });

  test('TC040 - Verify payment and shipping information', async ({
    reachOverview, checkoutOverviewPage: overview,
  }) => {
    await reachOverview([backpack.name]);
    await expect(overview.paymentInformation).toHaveText(OVERVIEW.payment);
    await expect(overview.shippingInformation).toHaveText(OVERVIEW.shipping);
    await expect(overview.itemTotal).toBeVisible();
    await expect(overview.tax).toBeVisible();
    await expect(overview.total).toBeVisible();
  });

  test('TC041 - Verify price calculation with multiple products', async ({
    reachOverview, checkoutOverviewPage: overview,
  }) => {
    await reachOverview([backpack.name, onesie.name]);
    await expect(overview.productNames).toHaveText([backpack.name, onesie.name]);
    await expect(overview.productPrices).toHaveText([backpack.price, onesie.price]);

    const expectedItemTotal = parsePrice(backpack.price) + parsePrice(onesie.price);
    const expectedTax = Math.round(expectedItemTotal * OVERVIEW.taxRate * 100) / 100;

    expect(await overview.getItemTotal()).toBeCloseTo(expectedItemTotal, 2);
    expect(await overview.getTax()).toBeCloseTo(expectedTax, 2);
    expect(await overview.getTotal()).toBeCloseTo(expectedItemTotal + expectedTax, 2);
  });

  test('TC042 - Verify cart badge on Checkout Overview page', async ({
    reachOverview, checkoutOverviewPage: overview,
  }) => {
    await reachOverview([backpack.name, onesie.name]);
    await expect(overview.cartBadge).toHaveText('2');
  });

  test('TC043 - Verify Cancel button navigation', async ({
    page, reachOverview, checkoutOverviewPage: overview, productsPage,
  }) => {
    await reachOverview([backpack.name]);
    await overview.cancelButton.click();
    await expect(page).toHaveURL(ROUTES.products);
    await expect(productsPage.productHeading).toHaveText('Products');
  });

  test('TC044 - Verify cart items are retained after cancelling checkout', async ({
    reachOverview, checkoutOverviewPage: overview, productsPage, cartPage,
  }) => {
    await reachOverview([backpack.name]);
    await overview.cancelButton.click();
    await expect(productsPage.cartBadge).toHaveText('1');
    await productsPage.cartLink.click();
    await expect(cartPage.productNames).toHaveText([backpack.name]);
  });
});

test.describe('Checkout Overview - not logged in', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test('TC045 - Verify Checkout Overview cannot be accessed without login', async ({
    page, loginPage,
  }) => {
    await page.goto(ROUTES.checkoutStepTwo);
    await expect(page).toHaveURL(ROUTES.login);
    await expect(loginPage.errorMessage).toHaveText(notLoggedInError(ROUTES.checkoutStepTwo));
  });
});