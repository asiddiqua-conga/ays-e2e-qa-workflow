// spec: specs/saucedemo-checkout-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Checkout Validation', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="shopping-cart-link"]').click();
    await page.locator('[data-test="checkout"]').click();
  });

  test('All fields empty shows First Name required error', async ({ page }) => {
    // Click Continue without filling any fields
    await page.locator('[data-test="continue"]').click();

    // Expect error "Error: First Name is required"
    await expect(page.locator('[data-test="error"]')).toHaveText('Error: First Name is required');
  });

  test('Only First Name filled shows Last Name required error', async ({ page }) => {
    // Fill First Name 'John', click Continue
    await page.locator('[data-test="firstName"]').fill('John');
    await page.locator('[data-test="continue"]').click();

    // Expect error "Error: Last Name is required"
    await expect(page.locator('[data-test="error"]')).toHaveText('Error: Last Name is required');
  });

  test('First and Last Name filled shows Postal Code required error', async ({ page }) => {
    // Fill First Name 'John', Last Name 'Doe', click Continue
    await page.locator('[data-test="firstName"]').fill('John');
    await page.locator('[data-test="lastName"]').fill('Doe');
    await page.locator('[data-test="continue"]').click();

    // Expect error "Error: Postal Code is required"
    await expect(page.locator('[data-test="error"]')).toHaveText('Error: Postal Code is required');
  });

  test('Valid information allows proceeding to overview', async ({ page }) => {
    // Fill all fields, click Continue
    await page.locator('[data-test="firstName"]').fill('John');
    await page.locator('[data-test="lastName"]').fill('Doe');
    await page.locator('[data-test="postalCode"]').fill('12345');
    await page.locator('[data-test="continue"]').click();

    // Expect navigation to checkout-step-two.html
    await expect(page).toHaveURL(/.*checkout-step-two.html/);
  });

  test('Error message can be dismissed', async ({ page }) => {
    // Trigger error
    await page.locator('[data-test="continue"]').click();
    await expect(page.locator('[data-test="error"]')).toBeVisible();

    // Click X button on error, verify error disappears
    await page.locator('[data-test="error-button"]').click();
    await expect(page.locator('[data-test="error"]')).not.toBeVisible();
  });
});
