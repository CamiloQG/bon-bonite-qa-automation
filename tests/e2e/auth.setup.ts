import { expect, test as setup } from '@playwright/test';
import path from 'node:path';
import { createRegistrationData } from '../../data/registration-data.factory';
import { MiCuentaPage } from '../../pages/mi-cuenta.page';

const authFile = path.join('playwright', '.auth', 'user.json');

setup('crear sesión autenticada reutilizable', async ({ page, context }) => {
  const accountData = createRegistrationData();
  const miCuenta = new MiCuentaPage(page);

  await miCuenta.goto();
  await miCuenta.expectRegistrationForm();
  await miCuenta.fillRegistration(accountData);
  await expect(miCuenta.personalDataCheckbox).toBeChecked();
  await miCuenta.submitRegistration();

  await expect(page).toHaveURL(/\/mi-cuenta\/orders\//i);
  await expect(page.getByText(/hola,\s*camilo/i)).toBeVisible();
  await context.storageState({ path: authFile });
});
