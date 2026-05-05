import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test('Erro ao tentar continuar sem preencher dados', async ({ page }) => {
  const login = new LoginPage(page);
  const inventory = new InventoryPage(page);
  const checkout = new CheckoutPage(page);

  await login.goTo();
  await login.login('standard_user', 'secret_sauce');

  await inventory.addProductToCart('Sauce Labs Backpack');
  await inventory.openCart();

  await checkout.goToCheckout();

  // NÃO preencher nada
  await page.click('[data-test="continue"]');

  const error = await page.textContent('[data-test="error"]');
  expect(error).toContain('Error');
});
