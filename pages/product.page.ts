import { expect, Locator, Page } from '@playwright/test';

export class ProductPage {
  readonly availableSizes: Locator;
  readonly buyNowLink: Locator;

  constructor(private readonly page: Page) {
    this.availableSizes = page.locator('button.variation-button:not(.disabled)');
    this.buyNowLink = page.getByRole('link', { name: /comprar ahora/i });
  }

  async selectFirstAvailableSize(): Promise<string> {
    await expect(this.availableSizes.first()).toBeVisible();
    const size = (await this.availableSizes.first().innerText()).trim();
    await this.availableSizes.first().click();
    return size;
  }

  async buyNow(): Promise<void> {
    await this.buyNowLink.click();
    await expect(this.page).toHaveURL(/\/finalizar-compra\//i);
  }
}
