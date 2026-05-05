// spec: specs/saucedemo-checkout-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Order Completion', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
  });

  test('Order confirmation page displays success elements', async ({ page }) => {
    // Complete checkout
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="shopping-cart-link"]').click();
    await page.locator('[data-test="checkout"]').click();
    await page.locator('[data-test="firstName"]').fill('John');
    await page.locator('[data-test="lastName"]').fill('Doe');
    await page.locator('[data-test="postalCode"]').fill('12345');
    await page.locator('[data-test="continue"]').click();
    await page.locator('[data-test="finish"]').click();

    // Verify: "Checkout: Complete!" header
    await expect(page.locator('[data-test="title"]')).toHaveText('Checkout: Complete!');

    // Verify: "Thank you for your order!" message
    await expect(page.locator('[data-test="complete-header"]')).toHaveText('Thank you for your order!');

    // Verify: dispatch text
    await expect(page.locator('[data-test="complete-text"]')).toHaveText(
      'Your order has been dispatched, and will arrive just as fast as the pony can get there!'
    );

    // Verify: Back Home button
    await expect(page.locator('[data-test="back-to-products"]')).toBeVisible();
  });

  test('Back Home clears cart', async ({ page }) => {
    // Complete checkout
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="shopping-cart-link"]').click();
    await page.locator('[data-test="checkout"]').click();
    await page.locator('[data-test="firstName"]').fill('John');
    await page.locator('[data-test="lastName"]').fill('Doe');
    await page.locator('[data-test="postalCode"]').fill('12345');
    await page.locator('[data-test="continue"]').click();
    await page.locator('[data-test="finish"]').click();

    // Click Back Home
    await page.locator('[data-test="back-to-products"]').click();

    // Verify no cart badge
    await expect(page.locator('[data-test="shopping-cart-badge"]')).not.toBeVisible();

    // Verify all buttons show "Add to cart"
    const addToCartButtons = page.locator('button[data-test^="add-to-cart"]');
    await expect(addToCartButtons).toHaveCount(6);
  });

  test('Cart badge disappears after order completion', async ({ page }) => {
    // Add 3 items
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
    await page.locator('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]').click();
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('3');

    // Complete checkout
    await page.locator('[data-test="shopping-cart-link"]').click();
    await page.locator('[data-test="checkout"]').click();
    await page.locator('[data-test="firstName"]').fill('John');
    await page.locator('[data-test="lastName"]').fill('Doe');
    await page.locator('[data-test="postalCode"]').fill('12345');
    await page.locator('[data-test="continue"]').click();
    await page.locator('[data-test="finish"]').click();

    // Verify badge gone on completion page
    await expect(page.locator('[data-test="shopping-cart-badge"]')).not.toBeVisible();

    // Verify badge still gone after Back Home
    await page.locator('[data-test="back-to-products"]').click();
    await expect(page.locator('[data-test="shopping-cart-badge"]')).not.toBeVisible();
  });
});
