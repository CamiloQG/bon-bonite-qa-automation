import { test } from '@playwright/test';
import { createUpdatedPhone } from '../../data/profile-data.factory';
import { ProfilePage } from '../../pages/profile.page';

test('UPD-001 - actualizar teléfono en Datos', async ({ page }) => {
  const profile = new ProfilePage(page);
  const updatedPhone = createUpdatedPhone();

  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await profile.openDataFromProfileMenu();
  await profile.openUpdateInformation();
  await profile.updatePhone(updatedPhone);
  await profile.expectPhoneSaved(updatedPhone);
});
