# TC-14406 — Checkout Flow Test Plan

## Application Overview

Test plan for the Partner Commerce / Conga DC UI application
(`https://rls-qa.congacloud.io/pcom/Partner%20Commerce_b8d31351-22c5-477f-9e3c-f69ef1745680/`).

Covers the end-to-end checkout flow: SSO login via Conga identity provider,
cart creation, product search, and adding a product to the cart.

**Auth:** Conga Identity SSO — `nbodepudi+64@conga.com` / `$CONGA_PASSWORD`  
**Automation file:** `tests/demo-flow/checkout-flow.spec.ts`

---

## Test Scenarios

### 1. TC-14406 — Checkout Flow

**Seed:** `tests/seed.spec.ts`

#### 1.1 End-to-end checkout flow: login, create cart, search product, add to cart

**File:** `tests/demo-flow/checkout-flow.spec.ts`

**Steps:**

1. Navigate to the app URL
   - expect: Conga login Identity type selection page is displayed
   - expect: URL matches `rls-qa.congacloud.io`

2. Click **Conga** as identity type; enter email and password; click **Log In**
   - expect: SSO redirect completes and Partner Commerce Home page is displayed
   - expect: URL matches `rls-qa.congacloud.io/pcom/`

3. Click **My Carts** → **New Cart** → enter cart name → **Save**
   - expect: Cart detail page is displayed with the new cart name visible

4. Click **Search** icon; type `1-wire Modem`; press **Enter**
   - expect: URL fragment changes to `#/search/1-wire%20Modem`
   - expect: Page shows "1-1 of 1 results for your search of 1-wire Modem"

5. Click **Add to Cart**
   - expect: Cart badge updates, product added successfully

---

## Selector Notes

| Element | Selector / Strategy |
|---------|---------------------|
| Conga identity button | `getByRole('button', { name: 'Conga' })` |
| Email input | `getByLabel('Email Address')` |
| Password input | `getByLabel('Password')` |
| Log In button | `getByRole('button', { name: 'Log In' })` |
| My Carts sidebar link | `getByRole('link', { name: /my carts/i })` |
| New Cart button | `getByRole('button', { name: /new cart/i })` |
| Cart name input (modal) | `[role="dialog"] input` (first) |
| Save button | `getByRole('button', { name: /save/i })` |
| Search icon | `#searchButton` |
| Product search input | `input[placeholder*="search term"]` (CSS only — not in a11y tree) |
| Add to Cart button | `getByRole('button', { name: /add to cart/i })` |

---

## Known UI Behaviors

- **Search modal overlay**: Input is not in the Playwright a11y tree. Must use CSS selector.
- **Submit button**: Two DOM nodes (mobile hidden + desktop). Use `page.keyboard.press('Enter')` to avoid strict-mode violation.
- **SSO redirect**: Login flow goes through external Conga IdP before returning to the app.

---

## Environment Variables

| Variable | Purpose |
|----------|---------|
| `CONGA_PASSWORD` | Password for `nbodepudi+64@conga.com`. Fallback: `Admin1234!` |
