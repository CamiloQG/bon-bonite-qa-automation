import { expect, Locator, Page } from '@playwright/test';

type CheckoutData = {
  email: string;
  firstName: string;
  lastName: string;
  documentNumber: string;
  country: string;
  state: string;
  city: string;
  address: string;
  phone: string;
  postalCode: string;
  gender: string;
};

export class CheckoutPage {
  readonly emailInput: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly documentInput: Locator;
  readonly countrySelect: Locator;
  readonly stateSelect: Locator;
  readonly citySelect: Locator;
  readonly addressInput: Locator;
  readonly phoneInput: Locator;
  readonly postalCodeInput: Locator;
  readonly genderSelect: Locator;
  readonly personalDataCheckbox: Locator;
  readonly payNowButton: Locator;

  constructor(private readonly page: Page) {
    this.emailInput = page.locator('#billing_correo');
    this.firstNameInput = page.locator('#billing_first_name');
    this.lastNameInput = page.locator('#billing_last_name');
    this.documentInput = page.locator('#billing_user_login');
    this.countrySelect = page.locator('#billing_country');
    this.stateSelect = page.locator('#billing_state');
    this.citySelect = page.locator('#billing_city');
    this.addressInput = page.locator('#billing_address_1');
    this.phoneInput = page.locator('#billing_phone');
    this.postalCodeInput = page.locator('#billing_postcode');
    this.genderSelect = page.locator('#billing_gender');
    this.personalDataCheckbox = page.locator('#privacy_policy_reg');
    this.payNowButton = page.getByRole('button', { name: /pagar ahora/i });
  }

  async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/finalizar-compra\//i);
    await expect(this.emailInput).toBeVisible();
    await expect(this.payNowButton).toBeVisible();
  }

  async fillContactAndAddress(data: CheckoutData): Promise<void> {
    await this.emailInput.fill(data.email);
    await this.firstNameInput.fill(data.firstName);
    await this.lastNameInput.fill(data.lastName);
    if (await this.documentInput.isEditable()) {
      await this.documentInput.fill(data.documentNumber);
    } else {
      await expect(this.documentInput).not.toHaveValue('');
    }
    await this.countrySelect.selectOption(data.country);
    await this.addressInput.fill(data.address);
    await this.phoneInput.fill(data.phone);
    await this.postalCodeInput.fill(data.postalCode);
    await this.genderSelect.selectOption({ label: data.gender });
    await this.stateSelect.selectOption({ label: data.state });

    await expect(this.citySelect.locator('option', { hasText: data.city })).toHaveCount(1);
    await this.citySelect.selectOption({ label: data.city });
    await this.personalDataCheckbox.check();
  }

  async payNowAndGetPaymentPage(): Promise<Page> {
    const popupPromise = this.page.waitForEvent('popup', { timeout: 5_000 }).catch(() => null);
    await this.payNowButton.click();
    const paymentPage = (await popupPromise) ?? this.page;
    await paymentPage.waitForLoadState('domcontentloaded').catch(() => undefined);
    await expect
      .poll(() => paymentPage.url(), { timeout: 30_000 })
      .toMatch(/wompi/i);
    return paymentPage;
  }
}
