# SCRUM-5 Test Plan

## Application Overview

This test plan covers the five selected Playwright automation candidates for the SauceDemo checkout workflow at https://www.saucedemo.com. The plan maps each selected SCRUM-5 candidate to the observed UI flow across login, inventory, cart, checkout information, checkout overview, and order completion pages.

## Common Test Data

- Base URL: https://www.saucedemo.com
- Username: standard_user
- Password: secret_sauce

## Test Scenarios

### TC-001 - Complete checkout with a single item

- Type: Functional
- Test data requirements:
  - Username: standard_user
  - Password: secret_sauce
  - Product: Sauce Labs Backpack
  - First Name: John
  - Last Name: Doe
  - Zip/Postal Code: 12345

**Steps:**
1. Navigate to https://www.saucedemo.com.
   - Expected result: The login page is displayed with Username, Password, and Login controls visible.
2. Enter username standard_user and password secret_sauce, then click Login.
   - Expected result: The user is redirected to /inventory.html and the page header shows Products.
3. On the Products page, click Add to cart for Sauce Labs Backpack.
   - Expected result: The button for Sauce Labs Backpack changes to Remove and the cart badge shows 1.
4. Click the shopping cart icon in the top-right corner.
   - Expected result: The user is redirected to /cart.html and the cart lists Sauce Labs Backpack with quantity 1 and price $29.99.
5. Click Checkout.
   - Expected result: The user is redirected to /checkout-step-one.html and the page header shows Checkout: Your Information.
6. Enter First Name John, Last Name Doe, and Zip/Postal Code 12345, then click Continue.
   - Expected result: The user is redirected to /checkout-step-two.html and the overview shows Sauce Labs Backpack, payment information, shipping information, item total, tax, and total.
7. Click Finish.
   - Expected result: The user is redirected to /checkout-complete.html and the page shows Thank you for your order! with Back Home visible.
8. Click Back Home.
   - Expected result: The user is redirected to /inventory.html and the cart badge is no longer visible.

### TC-011 - All checkout fields empty shows required field validation

- Type: Negative
- Test data requirements:
  - Username: standard_user
  - Password: secret_sauce
  - Product: Sauce Labs Backpack
  - Checkout fields: First Name empty, Last Name empty, Zip/Postal Code empty

**Steps:**
1. Navigate to https://www.saucedemo.com.
   - Expected result: The login page is displayed.
2. Log in with username standard_user and password secret_sauce.
   - Expected result: The user is redirected to /inventory.html and the Products page is visible.
3. Click Add to cart for Sauce Labs Backpack.
   - Expected result: The Sauce Labs Backpack button changes to Remove and the cart badge shows 1.
4. Click the shopping cart icon, then click Checkout.
   - Expected result: The user first reaches /cart.html with Sauce Labs Backpack visible, then reaches /checkout-step-one.html with Checkout: Your Information displayed.
5. Leave First Name, Last Name, and Zip/Postal Code empty, then click Continue.
   - Expected result: The user remains on /checkout-step-one.html and an error banner is shown with the message Error: First Name is required.
6. Review the form state after the validation is shown.
   - Expected result: The checkout page remains interactive, the user does not advance to Checkout: Overview, and the form is ready for correction.

### TC-016 - Invalid postal code format triggers validation

- Type: Negative
- Test data requirements:
  - Username: standard_user
  - Password: secret_sauce
  - Product: Sauce Labs Backpack
  - First Name: John
  - Last Name: Doe
  - Invalid Zip/Postal Code candidate: ABCDE or !@#$%

**Steps:**
1. Navigate to https://www.saucedemo.com and log in with username standard_user and password secret_sauce.
   - Expected result: The user is redirected to /inventory.html and the Products page is visible.
2. Click Add to cart for Sauce Labs Backpack, open the cart, and click Checkout.
   - Expected result: The cart badge shows 1, the cart page shows Sauce Labs Backpack, and Checkout: Your Information is displayed after clicking Checkout.
3. Enter First Name John and Last Name Doe.
   - Expected result: The entered values remain visible in the corresponding fields.
4. Enter an invalid Zip/Postal Code value such as ABCDE or !@#$%, then click Continue.
   - Expected result: If format validation is implemented, the user remains on /checkout-step-one.html and a validation message is shown for the postal code field.
5. Observe the resulting application behavior if no validation message is shown.
   - Expected result: If SauceDemo allows the invalid postal code and proceeds to /checkout-step-two.html, that outcome is recorded as the currently observed UI behavior and treated as a product gap against the candidate expectation.

### TC-008 - Cancel from checkout information returns to cart without losing items

- Type: Functional
- Test data requirements:
  - Username: standard_user
  - Password: secret_sauce
  - Product: Sauce Labs Backpack

**Steps:**
1. Navigate to https://www.saucedemo.com and log in with username standard_user and password secret_sauce.
   - Expected result: The user is redirected to /inventory.html and the Products page is displayed.
2. Click Add to cart for Sauce Labs Backpack.
   - Expected result: The Sauce Labs Backpack button changes to Remove and the cart badge shows 1.
3. Click the shopping cart icon.
   - Expected result: The user is redirected to /cart.html and the cart shows Sauce Labs Backpack with quantity 1.
4. Click Checkout.
   - Expected result: The user is redirected to /checkout-step-one.html and Checkout: Your Information is displayed.
5. Click Cancel without entering checkout information.
   - Expected result: The user is redirected back to /cart.html.
6. Review the cart contents after returning.
   - Expected result: Sauce Labs Backpack is still present in the cart with quantity 1 and no cart data has been lost.

### TC-022 - Checkout works with all available items in the cart

- Type: Edge
- Test data requirements:
  - Username: standard_user
  - Password: secret_sauce
  - Products:
    - Sauce Labs Backpack
    - Sauce Labs Bike Light
    - Sauce Labs Bolt T-Shirt
    - Sauce Labs Fleece Jacket
    - Sauce Labs Onesie
    - Test.allTheThings() T-Shirt (Red)
  - First Name: Jane
  - Last Name: Smith
  - Zip/Postal Code: 90210

**Steps:**
1. Navigate to https://www.saucedemo.com.
   - Expected result: The login page is displayed.
2. Log in with username standard_user and password secret_sauce.
   - Expected result: The user is redirected to /inventory.html and the Products page shows the full inventory list.
3. Add all available products to the cart: Sauce Labs Backpack, Sauce Labs Bike Light, Sauce Labs Bolt T-Shirt, Sauce Labs Fleece Jacket, Sauce Labs Onesie, and Test.allTheThings() T-Shirt (Red).
   - Expected result: Each selected product button changes to Remove and the cart badge increments until it shows 6.
4. Click the shopping cart icon.
   - Expected result: The user is redirected to /cart.html and all six products are listed in the cart.
5. Review the cart contents.
   - Expected result: Each line item shows the correct product name and quantity 1 with no missing or duplicated items.
6. Click Checkout.
   - Expected result: The user is redirected to /checkout-step-one.html.
7. Enter First Name Jane, Last Name Smith, and Zip/Postal Code 90210, then click Continue.
   - Expected result: The user is redirected to /checkout-step-two.html and all six products appear on the overview page.
8. Review the summary panel.
   - Expected result: Payment Information shows SauceCard #31337, Shipping Information shows Free Pony Express Delivery!, Item total shows $129.94, and Tax and Total are displayed.
9. Click Finish.
   - Expected result: The user is redirected to /checkout-complete.html and Thank you for your order! is displayed.
10. Click Back Home.
   - Expected result: The user is redirected to /inventory.html and the cart badge is no longer visible, confirming the cart is cleared.