import { test, expect } from '@playwright/test';
import {
  ALL_ITEMS,
  addAllItemsToCart,
  assertCartItemsByName,
  cleanupSession,
  fillCheckoutInfo,
  goToCart,
  loginAsStandardUser,
  startCheckout,
} from './scrum5.helpers';

test.describe('SCRUM-5 - TC-022', () => {
  test.beforeEach(async ({ page }) => {
    await loginAsStandardUser(page);
  });

  test.afterEach(async ({ page }) => {
    await cleanupSession(page);
  });

  test('TC-022 - all items checkout edge case', async ({ page }) => {
    await addAllItemsToCart(page);

    await goToCart(page);
    await assertCartItemsByName(
      page,
      ALL_ITEMS.map((item) => item.name)
    );

    // Validate each item appears exactly once with quantity 1.
    await expect(page.locator('[data-test="item-quantity"]')).toHaveCount(ALL_ITEMS.length);
    for (let i = 0; i < ALL_ITEMS.length; i += 1) {
      await expect(page.locator('[data-test="item-quantity"]').nth(i)).toHaveText('1');
    }

    await startCheckout(page);
    await fillCheckoutInfo(page, 'Jane', 'Smith', '90210');
    await page.locator('[data-test="continue"]').click();

    await expect(page).toHaveURL(/.*checkout-step-two.html/);
    await expect(page.locator('[data-test="inventory-item-name"]')).toHaveCount(ALL_ITEMS.length);

    await expect(page.locator('[data-test="payment-info-value"]')).toHaveText('SauceCard #31337');
    await expect(page.locator('[data-test="shipping-info-value"]')).toHaveText('Free Pony Express Delivery!');
    await expect(page.locator('[data-test="subtotal-label"]')).toContainText('$129.94');
    await expect(page.locator('[data-test="tax-label"]')).toBeVisible();
    await expect(page.locator('[data-test="total-label"]')).toBeVisible();

    await page.locator('[data-test="finish"]').click();
    await expect(page).toHaveURL(/.*checkout-complete.html/);
    await expect(page.locator('[data-test="complete-header"]')).toHaveText('Thank you for your order!');

    await page.locator('[data-test="back-to-products"]').click();
    await expect(page).toHaveURL(/.*inventory.html/);
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveCount(0);
  });
});
