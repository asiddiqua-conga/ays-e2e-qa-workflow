// spec: specs/saucedemo-checkout-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Order Overview', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
  });

  test('Verify payment and shipping information', async ({ page }) => {
    // Add item and proceed to overview
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="shopping-cart-link"]').click();
    await page.locator('[data-test="checkout"]').click();
    await page.locator('[data-test="firstName"]').fill('John');
    await page.locator('[data-test="lastName"]').fill('Doe');
    await page.locator('[data-test="postalCode"]').fill('12345');
    await page.locator('[data-test="continue"]').click();

    // Verify payment information shows "SauceCard #31337"
    await expect(page.locator('[data-test="payment-info-value"]')).toHaveText('SauceCard #31337');

    // Verify shipping information shows "Free Pony Express Delivery!"
    await expect(page.locator('[data-test="shipping-info-value"]')).toHaveText('Free Pony Express Delivery!');
  });

  test('Verify price calculations', async ({ page }) => {
    // Add Backpack ($29.99) and Bike Light ($9.99)
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();

    // Proceed to overview
    await page.locator('[data-test="shopping-cart-link"]').click();
    await page.locator('[data-test="checkout"]').click();
    await page.locator('[data-test="firstName"]').fill('John');
    await page.locator('[data-test="lastName"]').fill('Doe');
    await page.locator('[data-test="postalCode"]').fill('12345');
    await page.locator('[data-test="continue"]').click();

    // Verify Item total: $39.98, Tax: $3.20, Total: $43.18
    await expect(page.locator('[data-test="subtotal-label"]')).toContainText('$39.98');
    await expect(page.locator('[data-test="tax-label"]')).toContainText('$3.20');
    await expect(page.locator('[data-test="total-label"]')).toContainText('$43.18');
  });

  test('Cancel from overview returns to products page', async ({ page }) => {
    // Add item and proceed to overview
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="shopping-cart-link"]').click();
    await page.locator('[data-test="checkout"]').click();
    await page.locator('[data-test="firstName"]').fill('John');
    await page.locator('[data-test="lastName"]').fill('Doe');
    await page.locator('[data-test="postalCode"]').fill('12345');
    await page.locator('[data-test="continue"]').click();

    // Click Cancel
    await page.locator('[data-test="cancel"]').click();

    // Verify navigation to inventory.html, cart preserved
    await expect(page).toHaveURL(/.*inventory.html/);
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');
  });
});
