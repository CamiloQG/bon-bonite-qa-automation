import { expect, test } from '@playwright/test';
import { ShoesPage } from '../../pages/shoes.page';

test('FIL-001 - ordenar zapatos por precio más bajo primero', async ({ page }) => {
  const shoes = new ShoesPage(page);

  await shoes.goto();
  await shoes.openFilters();
  await shoes.sortByLowestPrice();
  await shoes.applyFilters();

  const products = await shoes.getFirstProductNamesAndPrices();

  expect(products).toHaveLength(2);
  expect(products[0].name).toBeTruthy();
  expect(products[1].name).toBeTruthy();
  expect(products[0].price).toBeGreaterThan(0);
  expect(products[1].price).toBeGreaterThan(0);
  expect(products[0].price).toBeLessThanOrEqual(products[1].price);
});
