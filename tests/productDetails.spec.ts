import { test, expect } from '../fixtures/base';
import products from "../test-data/products.json"
import { ROUTES } from '../test-data/routes';

const { backpack } = products;


test.describe('Product Details', () => {
  test('TC023 - Verify navigation to Product Details page', async ({
    page, productsPage, productDetailsPage,
  }) => {
    await productsPage.productNames.filter({ hasText: backpack.name }).click();
    await expect(page).toHaveURL(ROUTES.productDetails(backpack.id));
    await expect(productDetailsPage.productName).toHaveText(backpack.name);
  });

  test('TC024 - Verify product details on Product Details page', async ({ productDetailsPage }) => {
    await productDetailsPage.goto(backpack.id);
    await expect(productDetailsPage.productName).toHaveText(backpack.name);
    await expect(productDetailsPage.productDesc).not.toBeEmpty();
    await expect(productDetailsPage.productPrice).toHaveText(backpack.price);
    await expect(productDetailsPage.productImage).toBeVisible();
    await expect
      .poll(() =>
        productDetailsPage.productImage.evaluate(
          (img: HTMLImageElement) => img.complete && img.naturalWidth > 0,
        ),
      )
      .toBe(true);
    await expect(productDetailsPage.addToCart).toBeVisible();
    await expect(productDetailsPage.addToCart).toBeEnabled();
  });

  test('TC025 - Add product to cart from Product Details page', async ({ productDetailsPage }) => {
    await productDetailsPage.goto(backpack.id);
    await productDetailsPage.addToCart.click();
    await expect(productDetailsPage.removeButton).toHaveText('Remove');
    await expect(productDetailsPage.cartBadge).toHaveText('1');
  });

  test('TC026 - Verify Back to Products navigation', async ({
    page, productsPage, productDetailsPage,
  }) => {
    await productDetailsPage.goto(backpack.id);
    await productDetailsPage.backToProducts.click();
    await expect(page).toHaveURL(ROUTES.products);
    await expect(productsPage.productHeading).toHaveText('Products');
  });

  test('TC027 - Verify Shopping Cart navigation from Product Details page', async ({
    page, productDetailsPage,
  }) => {
    await productDetailsPage.goto(backpack.id);
    await productDetailsPage.cartIcon.click();
    await expect(page).toHaveURL('/cart.html');
    await expect(page.locator('[data-test="title"]')).toHaveText('Your Cart');
  });
});