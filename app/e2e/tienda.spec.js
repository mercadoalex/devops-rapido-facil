import { test, expect } from '@playwright/test';

test('agregar un producto actualiza el total del carrito', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Tienda' })).toBeVisible();

  await page.getByRole('button', { name: 'Agregar' }).first().click();

  await expect(page.getByTestId('cart-total')).toHaveText('$250.00');
});
