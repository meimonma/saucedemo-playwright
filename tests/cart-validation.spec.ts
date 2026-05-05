import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';

test('Validar produto no carrinho', async ({ page }) => {
  const login = new LoginPage(page);
  const inventory = new InventoryPage(page);
  const cart = new CartPage(page);

  await login.goTo();
  await login.login('standard_user', 'secret_sauce');

  await inventory.addProductToCart('Sauce Labs Backpack');
  await inventory.openCart();

  const items = await cart.getProductNames();

  expect(items).toContain('Sauce Labs Backpack');
});