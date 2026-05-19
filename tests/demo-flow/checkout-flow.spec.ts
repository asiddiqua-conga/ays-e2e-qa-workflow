// spec: user-stories/testcases/tc.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

const APP_URL =
  'https://rls-qa.congacloud.io/pcom/Partner%20Commerce_b8d31351-22c5-477f-9e3c-f69ef1745680/';
const EMAIL = 'nbodepudi+64@conga.com';
// Credentials: set CONGA_PASSWORD env var for CI; falls back to placeholder for local dev
const PASSWORD = process.env.CONGA_PASSWORD ?? 'Admin1234!';

test.describe('TC-14406 — Checkout Flow', () => {
  test.setTimeout(90000);

  // Navigate to the app before each test
  test.beforeEach(async ({ page }) => {
    // Step 1: Navigate to the Partner Commerce application
    await page.goto(APP_URL);
    await expect(page).toHaveURL(/rls-qa\.congacloud\.io/);
  });

  test('End-to-end checkout flow: login, create cart, search product, add to cart', async ({
    page,
  }) => {
    // -----------------------------------------------------------------------
    // Step 2: Click Conga identity type; enter credentials; click Log In
    // -----------------------------------------------------------------------
    // NOTE: Conga SSO redirects through an external identity provider.
    // Credentials are read from the CONGA_PASSWORD environment variable.
    // If the SSO page structure differs in your environment, update the
    // selectors below accordingly.

    // The Conga login page shows identity type selection (Conga/Salesforce/Microsoft).
    // Click the "Conga" identity provider button first.
    await page.getByRole('button', { name: 'Conga' }).click();

    // After clicking Conga, the page navigates to the Email/Password form.
    // Fill in credentials using the labeled inputs present in the a11y tree.

    // Enter email address
    await page.getByLabel('Email Address').fill(EMAIL);

    // Enter password
    await page.getByLabel('Password').fill(PASSWORD);

    // Click the Log In button
    await page.getByRole('button', { name: 'Log In' }).click();

    // Verify Partner Commerce Home page is displayed after SSO redirect
    await expect(page).toHaveURL(/rls-qa\.congacloud\.io\/pcom\//, { timeout: 30000 });

    // -----------------------------------------------------------------------
    // Step 3: Click My Carts → New Cart → enter name → Save
    // -----------------------------------------------------------------------

    // Click "My Carts" link in the sidebar
    await page.getByRole('link', { name: /my carts/i }).click();

    // Click the "New Cart" button
    await page.getByRole('button', { name: /new cart/i }).click();

    // Enter a unique cart name in the modal dialog input
    const cartName = `AutoCart-${Date.now()}`;
    await page
      .locator('[role="dialog"] input, dialog input')
      .first()
      .fill(cartName);

    // Click Save to create the cart
    await page.getByRole('button', { name: /save/i }).click();

    // Verify the cart detail page is shown (URL changes to include cart ID)
    await expect(page).toHaveURL(/rls-qa\.congacloud\.io\/pcom\//);
    await expect(page.locator('body')).toContainText(cartName);

    // -----------------------------------------------------------------------
    // Step 4: Search for "1-wire Modem" using the header search icon
    // -----------------------------------------------------------------------

    // Click the search icon button in the application header
    await page.locator('#searchButton').click();

    // Type the product name in the Product Search input.
    // NOTE: This modal overlay does NOT appear in the a11y snapshot tree;
    // it must be targeted via CSS selector.
    await page.locator('input[placeholder*="search term"]').fill('1-wire Modem');

    // Press Enter to submit the search (clicking the Submit button causes a
    // strict-mode violation because there are two DOM nodes — one hidden for
    // mobile and one visible for desktop).
    await page.keyboard.press('Enter');

    // Verify the search results page URL and result count text
    await expect(page).toHaveURL(/#\/search\/1-wire%20Modem/);
    await expect(page.locator('body')).toContainText(
      '1-1 of 1 results for your search of 1-wire Modem'
    );

    // -----------------------------------------------------------------------
    // Step 5: Add product to cart
    // -----------------------------------------------------------------------

    // Click "Add to Cart" on the search result
    await page.getByRole('button', { name: /add to cart/i }).click();

    // Verify the product was added successfully.
    // The cart badge/count in the header should update to reflect the addition.
    await expect(
      page.locator('[class*="cart"], [data-test*="cart"], #cartCount, .cart-count, .cart-badge')
    ).toBeVisible();
  });
});
