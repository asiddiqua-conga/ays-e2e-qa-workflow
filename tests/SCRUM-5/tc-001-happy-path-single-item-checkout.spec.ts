import { test, expect } from '@playwright/test';
import {
  addItemToCart,
  assertCartItemsByName,
  cleanupSession,
  fillCheckoutInfo,
  goToCart,
  loginAsStandardUser,
  startCheckout,
} from './scrum5.helpers';

test.describe('SCRUM-5 - TC-001', () => {
  test.beforeEach(async ({ page }) => {
    await loginAsStandardUser(page);
  });

  test.afterEach(async ({ page }) => {
    await cleanupSession(page);
  });

  test('TC-001 - happy path single-item checkout', async ({ page }) => {
    await addItemToCart(page, 'sauce-labs-backpack');
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');

    await goToCart(page);
    await assertCartItemsByName(page, ['Sauce Labs Backpack']);
    await expect(page.locator('[data-test="item-quantity"]')).toHaveText('1');
    await expect(page.locator('[data-test="inventory-item-price"]')).toHaveText('$29.99');

    await startCheckout(page);
    await fillCheckoutInfo(page, 'John', 'Doe', '12345');
    await page.locator('[data-test="continue"]').click();

    await expect(page).toHaveURL(/.*checkout-step-two.html/);
    await expect(page.locator('[data-test="title"]')).toHaveText('Checkout: Overview');
    await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText('Sauce Labs Backpack');
    await expect(page.locator('[data-test="payment-info-value"]')).toHaveText('SauceCard #31337');
    await expect(page.locator('[data-test="shipping-info-value"]')).toHaveText('Free Pony Express Delivery!');
    await expect(page.locator('[data-test="subtotal-label"]')).toContainText('$29.99');
    await expect(page.locator('[data-test="tax-label"]')).toBeVisible();
    await expect(page.locator('[data-test="total-label"]')).toBeVisible();

    await page.locator('[data-test="finish"]').click();
    await expect(page).toHaveURL(/.*checkout-complete.html/);
    await expect(page.locator('[data-test="complete-header"]')).toHaveText('Thank you for your order!');
    await expect(page.locator('[data-test="back-to-products"]')).toBeVisible();

    await page.locator('[data-test="back-to-products"]').click();
    await expect(page).toHaveURL(/.*inventory.html/);
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveCount(0);
  });
});
