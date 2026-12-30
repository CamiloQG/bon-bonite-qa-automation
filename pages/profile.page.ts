import { expect, Locator, Page } from '@playwright/test';

export class ProfilePage {
  readonly accountMenu: Locator;
  readonly accountMenuPanel: Locator;
  readonly dataLink: Locator;
  readonly updateInformationButton: Locator;
  readonly phoneInput: Locator;
  readonly saveButton: Locator;

  constructor(private readonly page: Page) {
    this.accountMenu = page.locator('#toggle-account-menu');
    this.accountMenuPanel = page.locator('#header-account-menu');
    this.dataLink = this.accountMenuPanel.getByRole('link', { name: 'Datos', exact: true });
    this.updateInformationButton = page.getByRole('button', {
      name: /actualizar\s*información/i,
    });
    this.phoneInput = page.locator('input[name="billing_phone"]');
    this.saveButton = page.getByRole('button', { name: 'Guardar', exact: true });
  }

  async openDataFromProfileMenu(): Promise<void> {
    await this.accountMenu.hover();
    await expect(this.accountMenuPanel).toBeVisible();
    await this.dataLink.click();
    await expect(this.page).toHaveURL(/\/mi-cuenta\/edit-account\//i);
  }

  async openUpdateInformation(): Promise<void> {
    await this.updateInformationButton.click();
    await expect(this.phoneInput).toBeVisible();
    await expect(this.saveButton).toBeVisible();
  }

  async updatePhone(phone: string): Promise<void> {
    await this.phoneInput.fill(phone);
    await this.saveButton.click();
  }

  async expectPhoneSaved(phone: string): Promise<void> {
    await expect(this.page.getByText(phone, { exact: true })).toBeVisible();
  }
}
