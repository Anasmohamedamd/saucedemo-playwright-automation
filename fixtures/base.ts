import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/productsPage';
import { ProductDetailsPage } from '../pages/productDetailsPage';
import { CartPage } from '../pages/cartPage';
import { CheckoutInformationPage } from '../pages/checkoutInformationPage';
import { CheckoutOverviewPage } from '../pages/checkoutOverviewPage';
import { OrderConfirmationPage } from '../pages/orderConfirmationPage';
import { ROUTES } from '../test-data/routes';
import customer from '../test-data/customer.json';


type Fixtures = { 
    loginPage: LoginPage;
    productsPage: ProductsPage; 
    productDetailsPage : ProductDetailsPage;
    cartPage : CartPage; 
    checkoutInformationPage : CheckoutInformationPage;
    checkoutOverviewPage : CheckoutOverviewPage;
    reachOverview: (productNames: string[]) => Promise<void>;
    orderConfirmationPage : OrderConfirmationPage;
    completeOrder: (productNames: string[]) => Promise<void>;
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await use(loginPage);
  },

  productsPage: async ({ page }, use) => {
  await page.goto(ROUTES.products);
  const productsPage = new ProductsPage(page);
  await expect(productsPage.productHeading).toBeVisible();
  await use(productsPage);
  },

  productDetailsPage: async ({ page }, use) => {
  await use(new ProductDetailsPage(page));
  },

  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },

  checkoutInformationPage: async ({ page }, use) => {
    await use(new CheckoutInformationPage(page));
  },

   checkoutOverviewPage: async ({ page }, use) => {
    await use(new CheckoutOverviewPage(page));
  },
  
  reachOverview: async (
  { page, productsPage, cartPage, checkoutInformationPage },
  use,
) => {
  await use(async (productNames: string[]) => {
    for (const name of productNames) {
      await productsPage.addToCart(name);
    }
    await productsPage.cartLink.click();
    await cartPage.checkoutButton.click();
    await checkoutInformationPage.fillInformation(customer.valid);
    await checkoutInformationPage.continue();
    await expect(page).toHaveURL(ROUTES.checkoutStepTwo);
});
},

orderConfirmationPage: async ({ page }, use) => {
  await use(new OrderConfirmationPage(page));
  },

completeOrder: async ({ page, reachOverview, checkoutOverviewPage }, use) => {
  await use(async (productNames: string[]) => {
    await reachOverview(productNames);
    await checkoutOverviewPage.finishButton.click();
    await page.waitForURL(ROUTES.checkoutComplete);
  });
},

});

export { expect };