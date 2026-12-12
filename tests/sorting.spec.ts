import { test, expect } from '../fixtures/base';

const byName = (a: string, b: string) => a.localeCompare(b);
const toPrice = (text: string) => Number(text.replace('$', ''));

test.describe('Sorting', () => {
  test('TC018 - Verify default product sorting', async ({ productsPage }) => {
    await expect(productsPage.sortDropdown).toHaveValue('az');
    const names = await productsPage.getProductNames();
    expect(names).toHaveLength(6);
    expect(names).toEqual([...names].sort(byName));
  });

  test('TC019 - Sort products by name (A to Z)', async ({ productsPage }) => {
    const original = await productsPage.getProductNames();
    const ascending = [...original].sort(byName);

    await productsPage.sortDropdown.selectOption('za');
    await expect(productsPage.productNames).toHaveText([...ascending].reverse());

    await productsPage.sortDropdown.selectOption('az');
    await expect(productsPage.productNames).toHaveText(ascending);
  });

  test('TC020 - Sort products by name (Z to A)', async ({ productsPage }) => {
    const original = await productsPage.getProductNames();

    await productsPage.sortDropdown.selectOption('za');
    await expect(productsPage.productNames).toHaveText([...original].sort(byName).reverse());
  });

  test('TC021 - Sort products by price (low to high)', async ({ productsPage }) => {
    const original = (await productsPage.getProductPrices()).map(toPrice);

    await productsPage.sortDropdown.selectOption('lohi');
    await expect
      .poll(async () => (await productsPage.getProductPrices()).map(toPrice))
      .toEqual([...original].sort((a, b) => a - b));
  });

  test('TC022 - Sort products by price (high to low)', async ({ productsPage }) => {
    const original = (await productsPage.getProductPrices()).map(toPrice);

    await productsPage.sortDropdown.selectOption('hilo');
    await expect
      .poll(async () => (await productsPage.getProductPrices()).map(toPrice))
      .toEqual([...original].sort((a, b) => b - a));
  });
});