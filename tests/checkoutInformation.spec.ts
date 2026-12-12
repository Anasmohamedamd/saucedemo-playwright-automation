import { test, expect } from '../fixtures/base';
import products from '../test-data/products.json';
import customer from '../test-data/customer.json';
import { ROUTES } from '../test-data/routes';
import { CHECKOUT_ERRORS } from '../test-data/messages';

const { backpack } = products;

test.describe('Checkout Information', () => {
  test.beforeEach(async ({ page, productsPage, cartPage }) => {
    await productsPage.addToCart(backpack.name);
    await productsPage.cartLink.click();
    await cartPage.checkoutButton.click();
    await expect(page).toHaveURL(ROUTES.checkoutStepOne);
  });

  test('TC034 - Verify Checkout Information page is displayed', async ({
    checkoutInformationPage,
  }) => {
    await expect(checkoutInformationPage.heading).toHaveText('Checkout: Your Information');
    await expect(checkoutInformationPage.firstName).toBeVisible();
    await expect(checkoutInformationPage.lastName).toBeVisible();
    await expect(checkoutInformationPage.postalCode).toBeVisible();
    await expect(checkoutInformationPage.continueButton).toBeVisible();
  });

  test('TC035 - Continue checkout with valid customer details', async ({
    page, checkoutInformationPage,
  }) => {
    await checkoutInformationPage.fillInformation(customer.valid);
    await checkoutInformationPage.continue();
    await expect(page).toHaveURL(ROUTES.checkoutStepTwo);
  });

    test('TC036 - Submit checkout information with all fields empty', async ({
    page, checkoutInformationPage,
  }) => {
    await checkoutInformationPage.fillInformation(customer.empty);
    await checkoutInformationPage.continue();
    await expect(checkoutInformationPage.errorMessage).toHaveText(CHECKOUT_ERRORS.firstNameRequired);
    await expect(page).toHaveURL(ROUTES.checkoutStepOne);
  });

  test('TC037 - Submit checkout information without last name', async ({
    page, checkoutInformationPage,
  }) => {
    await checkoutInformationPage.fillInformation({ ...customer.valid, lastName: '' });
    await checkoutInformationPage.continue();
    await expect(checkoutInformationPage.errorMessage).toHaveText(CHECKOUT_ERRORS.lastNameRequired);
    await expect(page).toHaveURL(ROUTES.checkoutStepOne);
  });

  test('TC038 - Submit checkout information without postal code', async ({
    page, checkoutInformationPage,
  }) => {
    await checkoutInformationPage.fillInformation({ ...customer.valid, postalCode: '' });
    await checkoutInformationPage.continue();
    await expect(checkoutInformationPage.errorMessage).toHaveText(CHECKOUT_ERRORS.postalCodeRequired);
    await expect(page).toHaveURL(ROUTES.checkoutStepOne);
  });
  
});