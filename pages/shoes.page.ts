import { expect, Locator, Page } from '@playwright/test';

export class ShoesPage {
  readonly productTitles: Locator;
  readonly productPrices: Locator;

  constructor(private readonly page: Page) {
    this.productTitles = page.locator('.product-title');
    this.productPrices = page.locator('.product-price');
  }

  async goto(): Promise<void> {
    await this.page.goto('/categoria-producto/zapatos-mujer/', {
      waitUntil: 'domcontentloaded',
    });
    await this.page
      .getByRole('button', { name: /aceptar todo/i })
      .click({ timeout: 5_000 })
      .catch(() => undefined);
  }

  async openFilters(): Promise<void> {
    const filtersButton = this.page.locator('#toggle-filters');
    await expect(filtersButton).toBeVisible();
    await filtersButton.click();
  }

  async sortByLowestPrice(): Promise<void> {
    const option = this.page
      .locator('label')
      .filter({ hasText: /precio:\s*más bajo primero/i })
      .first();

    await expect(option).toBeVisible();
    await option.click();
  }

  async applyFilters(): Promise<void> {
    const applyButton = this.page
      .locator('a[href*="orderby=price"]')
      .filter({ hasText: /filtrar/i })
      .last();

    await expect(applyButton).toBeVisible();
    await applyButton.click();
    await this.page.waitForLoadState('domcontentloaded').catch(() => undefined);
    await expect(this.productPrices.first()).toBeVisible();
  }

  async getFirstProductNamesAndPrices(): Promise<Array<{ name: string; price: number }>> {
    const products = await this.page
      .locator('.group')
      .filter({ has: this.page.locator('.product-title') })
      .evaluateAll((cards) =>
        cards.slice(0, 2).map((card) => {
          const name = card.querySelector('.product-title')?.textContent?.trim() ?? '';
          const priceText = card.querySelector('.product-price')?.textContent ?? '';
          const normalizedPrice = priceText.replace(/[^0-9]/g, '');
          return { name, price: Number(normalizedPrice) };
        }),
      );

    return products;
  }
}
