import { expect, test } from '@playwright/test';
import { purchaseData } from '../../data/purchase-data';
import { CheckoutPage } from '../../pages/checkout.page';
import { HomePage } from '../../pages/home.page';
import { ProductPage } from '../../pages/product.page';

test('PUR-001 - llegar a Wompi sin completar el pago', async ({ page }) => {
  const home = new HomePage(page);
  const product = new ProductPage(page);
  const checkout = new CheckoutPage(page);

  await home.goto();
  await home.openFirstProductDetails();
  const selectedSize = await product.selectFirstAvailableSize();
  expect(selectedSize).toBeTruthy();
  await product.buyNow();

  await checkout.expectLoaded();
  await checkout.fillContactAndAddress(purchaseData);
  await expect(checkout.personalDataCheckbox).toBeChecked();
  const paymentPage = await checkout.payNowAndGetPaymentPage();

  await expect(paymentPage).toHaveURL(/wompi/i);
});
