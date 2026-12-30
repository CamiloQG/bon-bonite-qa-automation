import { test, expect } from '@playwright/test';
import { createRegistrationData } from '../../data/registration-data.factory';
import { MiCuentaPage } from '../../pages/mi-cuenta.page';

test('REG-001 - registro exitoso de un nuevo usuario', async ({ page }) => {
  const miCuenta = new MiCuentaPage(page);
  const registrationData = createRegistrationData();

  await miCuenta.goto();
  await miCuenta.expectRegistrationForm();
  await miCuenta.fillRegistration(registrationData);

  await expect(miCuenta.personalDataCheckbox).toBeChecked();
  await expect(miCuenta.registerButton).toBeEnabled();

  // El envío definitivo de una cuenta se ejecutará de forma controlada.
  await miCuenta.submitRegistration();

  await expect(page).toHaveURL(/\/mi-cuenta\/orders\//i);
  await expect(page.getByText(/hola,\s*camilo/i)).toBeVisible();
});
