# SauceDemo E-Commerce Checkout Test Plan

## Application Overview

Comprehensive test plan for the SauceDemo (https://www.saucedemo.com) e-commerce checkout workflow covering the complete purchase flow from adding items to cart through order confirmation. Tests cover login, cart management, checkout information entry, order overview, order completion, error handling, edge cases, and navigation flows. Test credentials: standard_user / secret_sauce.

## Test Scenarios

### 1. Happy Path - Complete Checkout Flow

**Seed:** `tests/seed.spec.ts`

#### 1.1. Complete checkout with single item

**File:** `tests/happy-path/single-item-checkout.spec.ts`

**Steps:**
  1. Navigate to https://www.saucedemo.com and log in with username 'standard_user' and password 'secret_sauce'
    - expect: User is redirected to inventory page at /inventory.html
    - expect: Page title shows 'Swag Labs'
    - expect: Products page header shows 'Products'
  2. Click 'Add to cart' button on 'Sauce Labs Backpack' ($29.99)
    - expect: Button changes to 'Remove'
    - expect: Shopping cart badge shows '1'
  3. Click the shopping cart icon in the top-right corner
    - expect: User is navigated to /cart.html
    - expect: Page header shows 'Your Cart'
    - expect: Cart shows 'Sauce Labs Backpack' with quantity '1', description, and price '$29.99'
  4. Click the 'Checkout' button
    - expect: User is navigated to /checkout-step-one.html
    - expect: Page header shows 'Checkout: Your Information'
    - expect: Form displays First Name, Last Name, and Zip/Postal Code text fields
    - expect: Cancel and Continue buttons are visible
  5. Fill in First Name: 'John', Last Name: 'Doe', Zip/Postal Code: '12345' and click 'Continue'
    - expect: User is navigated to /checkout-step-two.html
    - expect: Page header shows 'Checkout: Overview'
    - expect: Order summary shows 'Sauce Labs Backpack' with quantity '1' and price '$29.99'
    - expect: Payment Information shows 'SauceCard #31337'
    - expect: Shipping Information shows 'Free Pony Express Delivery!'
    - expect: Item total shows '$29.99'
    - expect: Tax is displayed
    - expect: Total amount is displayed (item total + tax)
  6. Click the 'Finish' button
    - expect: User is navigated to /checkout-complete.html
    - expect: Page header shows 'Checkout: Complete!'
    - expect: Success message 'Thank you for your order!' is displayed
    - expect: Dispatch confirmation text is shown
    - expect: 'Back Home' button is visible
  7. Click the 'Back Home' button
    - expect: User is navigated back to /inventory.html
    - expect: Shopping cart badge is no longer visible (cart is empty)
    - expect: All products show 'Add to cart' buttons

#### 1.2. Complete checkout with multiple items

**File:** `tests/happy-path/multiple-items-checkout.spec.ts`

**Steps:**
  1. Navigate to https://www.saucedemo.com and log in with username 'standard_user' and password 'secret_sauce'
    - expect: User is redirected to inventory page
  2. Add 'Sauce Labs Backpack' ($29.99), 'Sauce Labs Bike Light' ($9.99), and 'Sauce Labs Bolt T-Shirt' ($15.99) to cart
    - expect: Shopping cart badge shows '3'
    - expect: All three items show 'Remove' buttons
  3. Click the shopping cart icon
    - expect: Cart shows all 3 items with correct names, descriptions, quantities (1 each), and prices
  4. Click 'Checkout', fill First Name: 'Jane', Last Name: 'Smith', Zip: '90210', click 'Continue'
    - expect: Checkout overview shows all 3 items
    - expect: Item total shows '$55.97'
    - expect: Tax is calculated and displayed
    - expect: Total equals item total plus tax
  5. Click 'Finish'
    - expect: Order confirmation page displays with success message
    - expect: 'Thank you for your order!' heading is shown
  6. Click 'Back Home'
    - expect: Returns to products page with empty cart

#### 1.3. Complete checkout with all available items

**File:** `tests/happy-path/all-items-checkout.spec.ts`

**Steps:**
  1. Navigate to https://www.saucedemo.com and log in with standard_user credentials
    - expect: Products page is displayed with 6 items
  2. Add all 6 products to cart: Sauce Labs Backpack ($29.99), Sauce Labs Bike Light ($9.99), Sauce Labs Bolt T-Shirt ($15.99), Sauce Labs Fleece Jacket ($49.99), Sauce Labs Onesie ($7.99), Test.allTheThings() T-Shirt (Red) ($15.99)
    - expect: Shopping cart badge shows '6'
    - expect: All items show 'Remove' buttons
  3. Navigate to cart and verify all items are listed
    - expect: All 6 items are displayed with correct details
  4. Proceed through checkout with valid information and complete order
    - expect: Item total shows '$129.94'
    - expect: Order completes successfully with confirmation message

### 2. Cart Review (AC1)

**Seed:** `tests/seed.spec.ts`

#### 2.1. Verify cart displays item details correctly

**File:** `tests/cart-review/cart-item-details.spec.ts`

**Steps:**
  1. Log in and add 'Sauce Labs Backpack' to cart, then navigate to cart page
    - expect: Cart item shows name 'Sauce Labs Backpack'
    - expect: Cart item shows product description
    - expect: Cart item shows price '$29.99'
    - expect: Cart item shows quantity '1'
    - expect: QTY and Description column headers are visible
  2. Verify the 'Continue Shopping' button is present
    - expect: 'Continue Shopping' button with back arrow is visible at the bottom of the cart
  3. Verify the 'Checkout' button is present
    - expect: 'Checkout' button is visible at the bottom of the cart

#### 2.2. Continue Shopping button returns to products

**File:** `tests/cart-review/continue-shopping.spec.ts`

**Steps:**
  1. Log in, add item to cart, navigate to cart page
    - expect: Cart page is displayed with the added item
  2. Click 'Continue Shopping' button
    - expect: User is navigated back to /inventory.html
    - expect: Previously added items remain in cart (cart badge still shows count)
    - expect: Products page is displayed

#### 2.3. Remove item from cart

**File:** `tests/cart-review/remove-item-from-cart.spec.ts`

**Steps:**
  1. Log in, add 'Sauce Labs Backpack' and 'Sauce Labs Bike Light' to cart, navigate to cart
    - expect: Cart shows 2 items
    - expect: Cart badge shows '2'
  2. Click 'Remove' button next to 'Sauce Labs Backpack'
    - expect: 'Sauce Labs Backpack' is no longer visible in cart
    - expect: 'Sauce Labs Bike Light' remains in cart
    - expect: Cart badge updates to '1'

#### 2.4. Cart persists items after navigation

**File:** `tests/cart-review/cart-persistence.spec.ts`

**Steps:**
  1. Log in, add 'Sauce Labs Onesie' to cart
    - expect: Cart badge shows '1'
  2. Navigate to cart page, then click 'Continue Shopping'
    - expect: Returns to products page
    - expect: Cart badge still shows '1'
  3. Add another item 'Sauce Labs Fleece Jacket', then navigate to cart
    - expect: Cart shows both items: 'Sauce Labs Onesie' and 'Sauce Labs Fleece Jacket'
    - expect: Cart badge shows '2'

### 3. Checkout Information Entry (AC2)

**Seed:** `tests/seed.spec.ts`

#### 3.1. All fields empty - shows First Name required error

**File:** `tests/checkout-info/all-fields-empty.spec.ts`

**Steps:**
  1. Log in, add item to cart, navigate to cart, click 'Checkout'
    - expect: Checkout information page is displayed at /checkout-step-one.html
    - expect: First Name, Last Name, and Zip/Postal Code fields are empty
  2. Click 'Continue' without entering any data
    - expect: Error message displays: 'Error: First Name is required'
    - expect: Error icon (X) appears on all input fields
    - expect: User remains on checkout information page

#### 3.2. Only First Name filled - shows Last Name required error

**File:** `tests/checkout-info/last-name-required.spec.ts`

**Steps:**
  1. Log in, add item to cart, navigate to checkout information page
    - expect: Checkout information form is displayed
  2. Enter 'John' in First Name field, leave Last Name and Zip empty, click 'Continue'
    - expect: Error message displays: 'Error: Last Name is required'
    - expect: User remains on checkout information page

#### 3.3. First and Last Name filled - shows Postal Code required error

**File:** `tests/checkout-info/postal-code-required.spec.ts`

**Steps:**
  1. Log in, add item to cart, navigate to checkout information page
    - expect: Checkout information form is displayed
  2. Enter 'John' in First Name, 'Doe' in Last Name, leave Zip empty, click 'Continue'
    - expect: Error message displays: 'Error: Postal Code is required'
    - expect: User remains on checkout information page

#### 3.4. Error message can be dismissed

**File:** `tests/checkout-info/dismiss-error.spec.ts`

**Steps:**
  1. Log in, add item to cart, navigate to checkout info page, click 'Continue' with empty fields
    - expect: Error message 'Error: First Name is required' is displayed with close (X) button
  2. Click the X button on the error message
    - expect: Error message is dismissed/hidden
    - expect: Error icons on input fields are removed

#### 3.5. Cancel button returns to cart from checkout info

**File:** `tests/checkout-info/cancel-returns-to-cart.spec.ts`

**Steps:**
  1. Log in, add item to cart, navigate to cart, click 'Checkout'
    - expect: Checkout information page is displayed
  2. Click 'Cancel' button
    - expect: User is navigated back to /cart.html
    - expect: Cart still contains the previously added items

#### 3.6. Valid information allows proceeding to overview

**File:** `tests/checkout-info/valid-info-proceeds.spec.ts`

**Steps:**
  1. Log in, add item to cart, navigate to checkout information page
    - expect: Form fields are displayed
  2. Enter First Name: 'Alice', Last Name: 'Johnson', Zip/Postal Code: '54321', click 'Continue'
    - expect: User is navigated to /checkout-step-two.html
    - expect: Checkout Overview page is displayed

### 4. Order Overview (AC3)

**Seed:** `tests/seed.spec.ts`

#### 4.1. Verify order summary displays all items

**File:** `tests/order-overview/order-summary-items.spec.ts`

**Steps:**
  1. Log in, add 'Sauce Labs Backpack' ($29.99) and 'Sauce Labs Bike Light' ($9.99) to cart
    - expect: Cart badge shows '2'
  2. Navigate through checkout info with valid data to reach checkout overview
    - expect: Checkout Overview page shows both items
    - expect: Each item displays: quantity '1', name, description, and price
    - expect: 'Sauce Labs Backpack' shows $29.99
    - expect: 'Sauce Labs Bike Light' shows $9.99

#### 4.2. Verify payment and shipping information

**File:** `tests/order-overview/payment-shipping-info.spec.ts`

**Steps:**
  1. Log in, add item to cart, complete checkout info, reach checkout overview
    - expect: 'Payment Information:' label is displayed
    - expect: Payment method shows 'SauceCard #31337'
    - expect: 'Shipping Information:' label is displayed
    - expect: Shipping method shows 'Free Pony Express Delivery!'
  2. Verify the information section layout
    - expect: Payment and shipping sections are clearly separated
    - expect: Information is displayed below the item list

#### 4.3. Verify price calculations (subtotal, tax, total)

**File:** `tests/order-overview/price-calculations.spec.ts`

**Steps:**
  1. Log in, add 'Sauce Labs Backpack' ($29.99) and 'Sauce Labs Bike Light' ($9.99) to cart, proceed to checkout overview
    - expect: 'Price Total' section header is visible
    - expect: 'Item total: $39.98' is displayed
    - expect: 'Tax: $3.20' is displayed (8% tax rate)
    - expect: 'Total: $43.18' is displayed
    - expect: Total equals Item total + Tax
  2. Verify the math: $29.99 + $9.99 = $39.98 subtotal, tax = $3.20, total = $43.18
    - expect: All calculations are mathematically correct

#### 4.4. Cancel button on overview returns to products page

**File:** `tests/order-overview/cancel-from-overview.spec.ts`

**Steps:**
  1. Log in, add item to cart, proceed through checkout to overview page
    - expect: Checkout Overview page is displayed with Cancel and Finish buttons
  2. Click 'Cancel' button
    - expect: User is navigated back to /inventory.html
    - expect: Cart items are preserved (cart badge still shows count)

#### 4.5. Finish button completes the order

**File:** `tests/order-overview/finish-order.spec.ts`

**Steps:**
  1. Log in, add item to cart, proceed through full checkout flow to overview page
    - expect: 'Finish' button is visible
  2. Click 'Finish' button
    - expect: User is navigated to /checkout-complete.html
    - expect: Order confirmation page is displayed

### 5. Order Completion (AC4)

**Seed:** `tests/seed.spec.ts`

#### 5.1. Order confirmation page displays success elements

**File:** `tests/order-completion/confirmation-page.spec.ts`

**Steps:**
  1. Log in, add item to cart, complete full checkout flow, click 'Finish'
    - expect: Page URL is /checkout-complete.html
    - expect: Page header shows 'Checkout: Complete!'
    - expect: Heading 'Thank you for your order!' is displayed
    - expect: Confirmation text 'Your order has been dispatched, and will arrive just as fast as the pony can get there!' is shown
    - expect: Pony Express image is displayed
    - expect: 'Back Home' button is visible

#### 5.2. Back Home button returns to products and clears cart

**File:** `tests/order-completion/back-home-clears-cart.spec.ts`

**Steps:**
  1. Complete a full checkout flow (login, add items, checkout, finish)
    - expect: Order confirmation page is displayed
  2. Click 'Back Home' button
    - expect: User is navigated to /inventory.html
    - expect: Shopping cart badge is not visible (cart is empty)
    - expect: All products show 'Add to cart' buttons (none show 'Remove')
  3. Navigate to cart page directly
    - expect: Cart page shows no items

#### 5.3. Cart badge disappears after order completion

**File:** `tests/order-completion/cart-cleared-after-order.spec.ts`

**Steps:**
  1. Log in, add 3 items to cart (verify badge shows '3')
    - expect: Cart badge displays '3'
  2. Complete full checkout flow
    - expect: On confirmation page, cart badge is no longer visible or shows no count
  3. Click 'Back Home' and verify products page
    - expect: No cart badge number is displayed
    - expect: All items show 'Add to cart' (not 'Remove')

### 6. Error Handling and Validation (AC5)

**Seed:** `tests/seed.spec.ts`

#### 6.1. Special characters in First Name field

**File:** `tests/error-handling/special-chars-first-name.spec.ts`

**Steps:**
  1. Log in, add item to cart, navigate to checkout information page
    - expect: Checkout form is displayed
  2. Enter '!@#$%^&*()' in First Name, 'Doe' in Last Name, '12345' in Zip, click 'Continue'
    - expect: Application either accepts the input (since SauceDemo doesn't validate special chars) or shows a validation error
    - expect: Document actual behavior for regression testing

#### 6.2. Special characters in Last Name field

**File:** `tests/error-handling/special-chars-last-name.spec.ts`

**Steps:**
  1. Log in, add item to cart, navigate to checkout information page
    - expect: Checkout form is displayed
  2. Enter 'John' in First Name, '<script>alert(1)</script>' in Last Name, '12345' in Zip, click 'Continue'
    - expect: Application handles the input safely without executing scripts
    - expect: No XSS vulnerability - page proceeds to overview or shows safe error

#### 6.3. Very long input in form fields

**File:** `tests/error-handling/long-input-fields.spec.ts`

**Steps:**
  1. Log in, add item to cart, navigate to checkout information page
    - expect: Checkout form is displayed
  2. Enter a 256-character string in First Name, Last Name, and Zip/Postal Code fields, click 'Continue'
    - expect: Application handles long input gracefully
    - expect: Either truncates, shows validation error, or proceeds without crashing

#### 6.4. Whitespace-only input in fields

**File:** `tests/error-handling/whitespace-only-input.spec.ts`

**Steps:**
  1. Log in, add item to cart, navigate to checkout information page
    - expect: Checkout form is displayed
  2. Enter only spaces '   ' in First Name field, 'Doe' in Last Name, '12345' in Zip, click 'Continue'
    - expect: Document actual behavior - application may accept spaces or show validation error

#### 6.5. Numeric input in name fields

**File:** `tests/error-handling/numeric-name-fields.spec.ts`

**Steps:**
  1. Log in, add item to cart, navigate to checkout information page
    - expect: Checkout form is displayed
  2. Enter '12345' in First Name, '67890' in Last Name, 'ABCDE' in Zip, click 'Continue'
    - expect: Document actual behavior - application may accept numeric names and alphabetic zip codes

### 7. Edge Cases

**Seed:** `tests/seed.spec.ts`

#### 7.1. Attempt checkout with empty cart

**File:** `tests/edge-cases/empty-cart-checkout.spec.ts`

**Steps:**
  1. Log in with standard_user, navigate directly to cart page without adding items
    - expect: Cart page shows 'Your Cart' header
    - expect: No items are listed
    - expect: 'Continue Shopping' and 'Checkout' buttons are still visible
  2. Click 'Checkout' button with empty cart
    - expect: Document actual behavior - user may proceed to checkout info page even with empty cart

#### 7.2. Remove all items from cart then attempt checkout

**File:** `tests/edge-cases/remove-all-then-checkout.spec.ts`

**Steps:**
  1. Log in, add 'Sauce Labs Backpack' to cart, navigate to cart
    - expect: Cart shows 1 item
  2. Click 'Remove' button to remove the item
    - expect: Cart is now empty
    - expect: Cart badge disappears
  3. Click 'Checkout' button
    - expect: Document behavior - verify if checkout proceeds or blocks with empty cart

#### 7.3. Browser back button from checkout info to cart

**File:** `tests/edge-cases/browser-back-from-checkout.spec.ts`

**Steps:**
  1. Log in, add item to cart, navigate to cart, click 'Checkout'
    - expect: Checkout information page is displayed
  2. Use browser back button to return to cart page
    - expect: Cart page is displayed
    - expect: Cart items are still present
    - expect: User can proceed to checkout again

#### 7.4. Browser back button from checkout overview

**File:** `tests/edge-cases/browser-back-from-overview.spec.ts`

**Steps:**
  1. Log in, add item to cart, proceed through checkout info to overview page
    - expect: Checkout overview page is displayed
  2. Use browser back button
    - expect: Returns to checkout information page
    - expect: Previously entered form data may or may not be preserved
    - expect: Document actual behavior

#### 7.5. Browser back button after order completion

**File:** `tests/edge-cases/browser-back-after-completion.spec.ts`

**Steps:**
  1. Complete full checkout flow until order confirmation page
    - expect: Confirmation page is displayed
  2. Use browser back button
    - expect: Document behavior - may show overview page or redirect
    - expect: Cart should still be empty regardless of navigation

#### 7.6. Add and remove item from product page then checkout

**File:** `tests/edge-cases/add-remove-add-checkout.spec.ts`

**Steps:**
  1. Log in, add 'Sauce Labs Backpack' to cart
    - expect: Cart badge shows '1'
    - expect: Button changes to 'Remove'
  2. Click 'Remove' on 'Sauce Labs Backpack' from products page
    - expect: Cart badge disappears
    - expect: Button changes back to 'Add to cart'
  3. Add 'Sauce Labs Bike Light' to cart and complete full checkout
    - expect: Checkout only contains 'Sauce Labs Bike Light' ($9.99)
    - expect: Order completes successfully

#### 7.7. Direct URL navigation to checkout pages without login

**File:** `tests/edge-cases/direct-url-without-login.spec.ts`

**Steps:**
  1. Without logging in, navigate directly to https://www.saucedemo.com/cart.html
    - expect: User is redirected to login page or shown error
  2. Navigate directly to https://www.saucedemo.com/checkout-step-one.html
    - expect: User is redirected to login page or shown error
  3. Navigate directly to https://www.saucedemo.com/checkout-step-two.html
    - expect: User is redirected to login page or shown error
  4. Navigate directly to https://www.saucedemo.com/checkout-complete.html
    - expect: User is redirected to login page or shown error

### 8. Navigation Flow Tests

**Seed:** `tests/seed.spec.ts`

#### 8.1. Forward navigation through entire checkout flow

**File:** `tests/navigation/forward-flow.spec.ts`

**Steps:**
  1. Log in, verify URL is /inventory.html
    - expect: URL is https://www.saucedemo.com/inventory.html
  2. Add item to cart and click cart icon
    - expect: URL changes to /cart.html
  3. Click 'Checkout'
    - expect: URL changes to /checkout-step-one.html
  4. Fill form and click 'Continue'
    - expect: URL changes to /checkout-step-two.html
  5. Click 'Finish'
    - expect: URL changes to /checkout-complete.html
  6. Click 'Back Home'
    - expect: URL changes back to /inventory.html

#### 8.2. Cancel from checkout info returns to cart

**File:** `tests/navigation/cancel-checkout-info.spec.ts`

**Steps:**
  1. Log in, add item, go to cart, click Checkout
    - expect: On checkout information page
  2. Enter partial info in First Name field only
    - expect: First Name field contains entered text
  3. Click 'Cancel'
    - expect: Returns to /cart.html
    - expect: Cart items are preserved
  4. Click 'Checkout' again
    - expect: Returns to checkout info page
    - expect: Form fields are empty (not preserved from previous attempt)

#### 8.3. Cancel from checkout overview returns to products

**File:** `tests/navigation/cancel-checkout-overview.spec.ts`

**Steps:**
  1. Log in, add 2 items, proceed through checkout to overview page
    - expect: Checkout overview displays with items, totals, Cancel and Finish buttons
  2. Click 'Cancel'
    - expect: User is navigated to /inventory.html
    - expect: Cart badge still shows '2' (items preserved)
    - expect: Items still show 'Remove' buttons on products page

#### 8.4. Cart icon navigation from checkout pages

**File:** `tests/navigation/cart-from-checkout.spec.ts`

**Steps:**
  1. Log in, add item to cart, navigate to checkout information page
    - expect: Cart badge shows '1' on checkout info page
  2. Click the cart icon from checkout info page
    - expect: User is navigated to /cart.html
    - expect: Cart shows the item

#### 8.5. Menu navigation during checkout flow

**File:** `tests/navigation/menu-during-checkout.spec.ts`

**Steps:**
  1. Log in, add item, navigate to checkout information page
    - expect: Checkout info page displayed
  2. Click hamburger menu (Open Menu button)
    - expect: Side menu slides open with options: All Items, About, Logout, Reset App State
  3. Click 'All Items'
    - expect: User is navigated to /inventory.html
    - expect: Cart items are preserved

### 9. UI Element Validation

**Seed:** `tests/seed.spec.ts`

#### 9.1. Products page UI elements

**File:** `tests/ui-validation/products-page-elements.spec.ts`

**Steps:**
  1. Log in to the application
    - expect: 'Swag Labs' header logo is displayed
    - expect: Hamburger menu button is present
    - expect: Shopping cart icon is present in top-right
    - expect: 'Products' page title is displayed
    - expect: Sort dropdown shows 'Name (A to Z)' by default
    - expect: 6 product cards are displayed
    - expect: Each product card shows: image, name (as link), description, price, and 'Add to cart' button
    - expect: Footer contains Twitter, Facebook, LinkedIn social links
    - expect: Copyright text is displayed

#### 9.2. Cart page UI elements

**File:** `tests/ui-validation/cart-page-elements.spec.ts`

**Steps:**
  1. Log in, add 2 items to cart, navigate to cart page
    - expect: 'Your Cart' page title is displayed
    - expect: 'QTY' column header is present
    - expect: 'Description' column header is present
    - expect: Each cart item shows: quantity number, item name (as clickable link), description, price, and 'Remove' button
    - expect: 'Continue Shopping' button with back arrow icon is present
    - expect: 'Checkout' button is present
    - expect: Header still shows Swag Labs logo, menu, and cart icon

#### 9.3. Checkout information page UI elements

**File:** `tests/ui-validation/checkout-info-elements.spec.ts`

**Steps:**
  1. Log in, add item to cart, navigate to checkout information page
    - expect: 'Checkout: Your Information' page title is displayed
    - expect: 'First Name' text input field with placeholder is present
    - expect: 'Last Name' text input field with placeholder is present
    - expect: 'Zip/Postal Code' text input field with placeholder is present
    - expect: 'Cancel' button with back arrow is present
    - expect: 'Continue' button is present
    - expect: Cart badge still shows item count

#### 9.4. Checkout overview page UI elements

**File:** `tests/ui-validation/checkout-overview-elements.spec.ts`

**Steps:**
  1. Log in, add items, proceed to checkout overview page
    - expect: 'Checkout: Overview' page title is displayed
    - expect: 'QTY' and 'Description' column headers are present
    - expect: Items listed with quantity, name, description, and price
    - expect: 'Payment Information:' section with card info
    - expect: 'Shipping Information:' section with delivery method
    - expect: 'Price Total' label
    - expect: 'Item total:' with dollar amount
    - expect: 'Tax:' with dollar amount
    - expect: 'Total:' with dollar amount
    - expect: 'Cancel' button with back arrow
    - expect: 'Finish' button

#### 9.5. Order confirmation page UI elements

**File:** `tests/ui-validation/order-confirmation-elements.spec.ts`

**Steps:**
  1. Complete full checkout flow to confirmation page
    - expect: 'Checkout: Complete!' page title is displayed
    - expect: Pony Express image is displayed
    - expect: 'Thank you for your order!' heading (h2) is present
    - expect: Dispatch confirmation text is displayed
    - expect: 'Back Home' button is present
    - expect: Cart badge is no longer visible (empty cart)
    - expect: Header still shows Swag Labs logo and menu button
