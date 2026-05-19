import { expect, type Page } from '@playwright/test';

export const BASE_URL = 'https://www.saucedemo.com';

export const STANDARD_USER = {
  username: 'standard_user',
  password: 'secret_sauce',
};

export const ALL_ITEMS = [
  { slug: 'sauce-labs-backpack', name: 'Sauce Labs Backpack', price: '$29.99' },
  { slug: 'sauce-labs-bike-light', name: 'Sauce Labs Bike Light', price: '$9.99' },
  { slug: 'sauce-labs-bolt-t-shirt', name: 'Sauce Labs Bolt T-Shirt', price: '$15.99' },
  { slug: 'sauce-labs-fleece-jacket', name: 'Sauce Labs Fleece Jacket', price: '$49.99' },
  { slug: 'sauce-labs-onesie', name: 'Sauce Labs Onesie', price: '$7.99' },
  { slug: 'test.allthethings()-t-shirt-(red)', name: 'Test.allTheThings() T-Shirt (Red)', price: '$15.99' },
] as const;

export async function loginAsStandardUser(page: Page): Promise<void> {
  await page.goto(BASE_URL);
  await expect(page.locator('[data-test="login-button"]')).toBeVisible();

  await page.locator('[data-test="username"]').fill(STANDARD_USER.username);
  await page.locator('[data-test="password"]').fill(STANDARD_USER.password);
  await page.locator('[data-test="login-button"]').click();

  await expect(page).toHaveURL(/.*inventory.html/);
  await expect(page.locator('[data-test="title"]')).toHaveText('Products');
}

export async function addItemToCart(page: Page, itemSlug: string): Promise<void> {
  await page.locator('[data-test="add-to-cart-' + itemSlug + '"]').click();
  await expect(page.locator('[data-test="remove-' + itemSlug + '"]')).toBeVisible();
}

export async function addAllItemsToCart(page: Page): Promise<void> {
  for (const item of ALL_ITEMS) {
    await addItemToCart(page, item.slug);
  }
  await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText(String(ALL_ITEMS.length));
}

export async function goToCart(page: Page): Promise<void> {
  await page.locator('[data-test="shopping-cart-link"]').click();
  await expect(page).toHaveURL(/.*cart.html/);
  await expect(page.locator('[data-test="title"]')).toHaveText('Your Cart');
}

export async function startCheckout(page: Page): Promise<void> {
  await page.locator('[data-test="checkout"]').click();
  await expect(page).toHaveURL(/.*checkout-step-one.html/);
  await expect(page.locator('[data-test="title"]')).toHaveText('Checkout: Your Information');
}

export async function fillCheckoutInfo(
  page: Page,
  firstName: string,
  lastName: string,
  postalCode: string
): Promise<void> {
  await page.locator('[data-test="firstName"]').fill(firstName);
  await page.locator('[data-test="lastName"]').fill(lastName);
  await page.locator('[data-test="postalCode"]').fill(postalCode);
}

export async function assertCartItemsByName(page: Page, names: readonly string[]): Promise<void> {
  await expect(page.locator('.cart_item')).toHaveCount(names.length);

  const cartNames = page.locator('[data-test="inventory-item-name"]');
  await expect(cartNames).toHaveCount(names.length);

  for (const name of names) {
    await expect(cartNames.filter({ hasText: name })).toHaveCount(1);
  }
}

export async function cleanupSession(page: Page): Promise<void> {
  await page.context().clearCookies();
  await page.evaluate(() => {
    window.localStorage.clear();
    window.sessionStorage.clear();
  });
}
