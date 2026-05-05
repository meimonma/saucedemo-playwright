import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

test('Adicionar produto ao carrinho com sucesso', async ({ page }) => {
  const login = new LoginPage(page);
  const inventory = new InventoryPage(page);

  await login.goTo();
  await login.login('standard_user', 'secret_sauce');

  await inventory.addProductToCart('Sauce Labs Backpack');

  const badge = await inventory.getCartBadgeCount();
  expect(badge).toBe('1');
});