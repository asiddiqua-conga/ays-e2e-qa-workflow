import { test, expect } from '@playwright/test';
import {
  addItemToCart,
  assertCartItemsByName,
  cleanupSession,
  goToCart,
  loginAsStandardUser,
  startCheckout,
} from './scrum5.helpers';

test.describe('SCRUM-5 - TC-008', () => {
  test.beforeEach(async ({ page }) => {
    await loginAsStandardUser(page);
    await addItemToCart(page, 'sauce-labs-backpack');
    await goToCart(page);
    await startCheckout(page);
  });

  test.afterEach(async ({ page }) => {
    await cleanupSession(page);
  });

  test('TC-008 - cancel from checkout info returns to cart', async ({ page }) => {
    await page.locator('[data-test="cancel"]').click();

    await expect(page).toHaveURL(/.*cart.html/);
    await expect(page.locator('[data-test="title"]')).toHaveText('Your Cart');
    await assertCartItemsByName(page, ['Sauce Labs Backpack']);
    await expect(page.locator('[data-test="item-quantity"]')).toHaveText('1');
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');
  });
});
