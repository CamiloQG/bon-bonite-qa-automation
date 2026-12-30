import { expect, Page } from '@playwright/test';

export class HomePage {
  constructor(private readonly page: Page) {}

  async goto(): Promise<void> {
    await this.page.goto('/', { waitUntil: 'domcontentloaded' });
    await this.page
      .getByRole('button', { name: /aceptar todo/i })
      .click({ timeout: 5_000 })
      .catch(() => undefined);
  }

  async openFirstProductDetails(): Promise<void> {
    const firstDetails = this.page.getByText(/mostrar detalles/i).first();
    await expect(firstDetails).toBeVisible();
    await firstDetails.click();
    await expect(this.page).toHaveURL(/\/producto\//i);
  }
}
