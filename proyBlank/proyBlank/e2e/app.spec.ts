import { expect, test } from '@playwright/test';

test('muestra la pantalla de login', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('h2')).toContainText('Conexión al sistema');
});
