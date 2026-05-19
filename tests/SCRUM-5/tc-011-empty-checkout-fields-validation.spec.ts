import { test, expect } from '@playwright/test';
import {
  addItemToCart,
  cleanupSession,
  goToCart,
  loginAsStandardUser,
  startCheckout,
} from './scrum5.helpers';

test.describe('SCRUM-5 - TC-011', () => {
  test.beforeEach(async ({ page }) => {
    await loginAsStandardUser(page);
    await addItemToCart(page, 'sauce-labs-backpack');
    await goToCart(page);
    await startCheckout(page);
  });

  test.afterEach(async ({ page }) => {
    await cleanupSession(page);
  });

  test('TC-011 - empty checkout fields validation', async ({ page }) => {
    await page.locator('[data-test="continue"]').click();

    await expect(page).toHaveURL(/.*checkout-step-one.html/);
    await expect(page.locator('[data-test="error"]')).toHaveText('Error: First Name is required');
    await expect(page.locator('[data-test="firstName"]')).toBeEditable();
    await expect(page.locator('[data-test="lastName"]')).toBeEditable();
    await expect(page.locator('[data-test="postalCode"]')).toBeEditable();
    await expect(page.locator('[data-test="title"]')).toHaveText('Checkout: Your Information');
  });
});
