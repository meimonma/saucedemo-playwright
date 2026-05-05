import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test('Fluxo completo de compra com sucesso', async ({ page }) => {
  const login = new LoginPage(page);
  const inventory = new InventoryPage(page);
  const cart = new CartPage(page);
  const checkout = new CheckoutPage(page);

  // LOGIN
  await login.goTo();
  await login.login('standard_user', 'secret_sauce');

  // ADD PRODUCT
  await inventory.addProductToCart('Sauce Labs Backpack');
  await inventory.openCart();

  // CHECKOUT START
  await checkout.goToCheckout();

  // CUSTOMER DATA
  await checkout.fillCustomerInfo('Maria', 'Silva', '12345');

  // FINALIZE
  await checkout.finishOrder();

  // ASSERT FINAL
  const message = await checkout.getSuccessMessage();
  expect(message).toContain('Thank you for your order');
});