import { test, expect } from '../fixtures/base';
import products from '../test-data/products.json';
import { ROUTES } from '../test-data/routes';

const { backpack, onesie } = products;

test.describe('Cart', () => {
  test('TC028 - Add one product to the cart from Products page', async ({
    page, productsPage, cartPage,
  }) => {
    await productsPage.addToCart(backpack.name);
    await expect(productsPage.cartBadge).toHaveText('1');
    await productsPage.cartLink.click();
    await expect(page).toHaveURL(ROUTES.cart);
    await expect(cartPage.productNames).toHaveText([backpack.name]);
  });

  test('TC029 - Verify cart badge count after adding products', async ({ productsPage }) => {
    await productsPage.addToCart(backpack.name);
    await expect(productsPage.cartBadge).toHaveText('1');
    await productsPage.addToCart(onesie.name);
    await expect(productsPage.cartBadge).toHaveText('2');
  });

  test('TC030 - Verify product details in cart', async ({ productsPage, cartPage }) => {
    await productsPage.addToCart(backpack.name);
    await productsPage.cartLink.click();
    await expect(cartPage.productNames).toHaveText([backpack.name]);
    await expect(cartPage.productDescriptions).not.toBeEmpty();
    await expect(cartPage.productPrices).toHaveText([backpack.price]);
    await expect(cartPage.productQuantities).toHaveText(['1']);
  });

  test('TC031 - Remove a product from the cart', async ({ productsPage, cartPage }) => {
    await productsPage.addToCart(backpack.name);
    await productsPage.cartLink.click();
    await cartPage.removeProduct(backpack.name);
    await expect(cartPage.cartItems).toHaveCount(0);
    await expect(cartPage.cartBadge).toHaveCount(0);
  });

  test('TC032 - Add multiple products to the cart', async ({ productsPage, cartPage }) => {
    await productsPage.addToCart(backpack.name);
    await productsPage.addToCart(onesie.name);
    await productsPage.cartLink.click();
    await expect(cartPage.productNames).toHaveText([backpack.name, onesie.name]);
    await expect(cartPage.productPrices).toHaveText([backpack.price, onesie.price]);
  });

  test('TC033 - Remove multiple products from the cart', async ({ productsPage, cartPage }) => {
    await productsPage.addToCart(backpack.name);
    await productsPage.addToCart(onesie.name);
    await productsPage.cartLink.click();
    await cartPage.removeProduct(backpack.name);
    await cartPage.removeProduct(onesie.name);
    await expect(cartPage.cartItems).toHaveCount(0);
    await expect(cartPage.cartBadge).toHaveCount(0);
  });
});