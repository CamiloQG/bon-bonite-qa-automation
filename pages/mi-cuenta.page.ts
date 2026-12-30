import { expect, Locator, Page } from '@playwright/test';

export class MiCuentaPage {
  readonly page: Page;
  readonly acceptCookiesButton: Locator;
  readonly registrationLink: Locator;
  readonly registrationHeading: Locator;
  readonly documentNumberInput: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly confirmPasswordInput: Locator;
  readonly personalDataCheckbox: Locator;
  readonly registerButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.acceptCookiesButton = page.getByRole('button', { name: /aceptar todo/i });
    this.registrationLink = page.getByText(/regístrate/i).first();
    this.registrationHeading = page.getByRole('heading', { name: /crea tu cuenta/i });
    this.documentNumberInput = page.locator('#reg_username');
    this.firstNameInput = page.locator('#first_name');
    this.lastNameInput = page.locator('#last_name');
    this.emailInput = page.locator('#reg_email');
    this.passwordInput = page.locator('#reg_password');
    this.confirmPasswordInput = page.locator('#reg_password2');
    this.personalDataCheckbox = page.locator('#privacy_policy_reg');
    this.registerButton = page.getByRole('button', { name: /registrarme/i });
  }

  async goto(): Promise<void> {
    await this.page.goto('/mi-cuenta/', { waitUntil: 'domcontentloaded' });

    await this.acceptCookiesButton.click({ timeout: 5_000 }).catch(() => undefined);

    if (!(await this.registrationHeading.isVisible().catch(() => false))) {
      await this.registrationLink.click();
    }
  }

  async expectRegistrationForm(): Promise<void> {
    await expect(this.registrationHeading).toBeVisible();
    await expect(this.registerButton).toBeVisible();
  }

  async fillRegistration(data: {
    cedula: string;
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    acceptPersonalDataTreatment: boolean;
  }): Promise<void> {
    await this.documentNumberInput.fill(data.cedula);
    await this.firstNameInput.fill(data.firstName);
    await this.lastNameInput.fill(data.lastName);
    await this.emailInput.fill(data.email);
    await this.passwordInput.fill(data.password);
    await this.confirmPasswordInput.fill(data.password);

    if (data.acceptPersonalDataTreatment) {
      await this.personalDataCheckbox.check();
    }
  }

  async submitRegistration(): Promise<void> {
    await this.registerButton.click();
  }
}
