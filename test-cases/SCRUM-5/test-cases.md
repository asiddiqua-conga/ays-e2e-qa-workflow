# SCRUM-5 Checkout Test Cases

## Scope

These test cases cover the SauceDemo checkout story for cart review, checkout information entry, order overview, order completion, validation handling, navigation, UI validation, exploratory behavior, and security-focused input handling.

## Functional Positive Scenarios

### TC-001 - Complete checkout with a single item
- Type: Functional
- Preconditions:
  - User can access https://www.saucedemo.com.
  - User logs in with valid credentials: standard_user / secret_sauce.
  - Cart is empty before test execution.
- Step by step actions:
  1. Add Sauce Labs Backpack to the cart.
  2. Open the cart page.
  3. Verify the item is listed and click Checkout.
  4. Enter First Name as John, Last Name as Doe, and Zip/Postal Code as 12345.
  5. Click Continue.
  6. Review the order overview and click Finish.
- Expected result:
  - User reaches the order confirmation page.
  - A success confirmation message is displayed.
  - Back Home button is visible.

### TC-002 - Complete checkout with multiple items
- Type: Functional
- Preconditions:
  - User is logged in with valid credentials.
  - Cart is empty before test execution.
- Step by step actions:
  1. Add Sauce Labs Backpack, Sauce Labs Bike Light, and Sauce Labs Bolt T-Shirt to the cart.
  2. Open the cart page.
  3. Verify all selected items are shown with correct names, descriptions, prices, and quantity values.
  4. Click Checkout.
  5. Enter valid checkout information.
  6. Click Continue.
  7. Verify the overview page and click Finish.
- Expected result:
  - All selected items remain present through cart and overview.
  - Subtotal, tax, and total are displayed.
  - Order completes successfully.

### TC-003 - Cart review displays all item details correctly
- Type: Functional
- Preconditions:
  - User is logged in.
  - At least one product is added to the cart.
- Step by step actions:
  1. Open the cart page.
  2. Review the cart item section.
  3. Check the product name, description, price, and quantity for each listed item.
- Expected result:
  - Every cart item shows name, description, price, and quantity.
  - Continue Shopping and Checkout actions are available.

### TC-004 - Continue Shopping from cart returns user to inventory
- Type: Functional
- Preconditions:
  - User is logged in.
  - At least one product is already in the cart.
- Step by step actions:
  1. Open the cart page.
  2. Click Continue Shopping.
  3. Observe the landing page.
- Expected result:
  - User is returned to the inventory page.
  - Existing cart contents are preserved.
  - Cart badge count remains accurate.

### TC-005 - Valid checkout information allows progression to overview
- Type: Functional
- Preconditions:
  - User is logged in.
  - At least one item is present in the cart.
  - User is on the checkout information page.
- Step by step actions:
  1. Enter a valid first name.
  2. Enter a valid last name.
  3. Enter a valid zip or postal code.
  4. Click Continue.
- Expected result:
  - User is redirected to the checkout overview page.
  - No validation errors are shown.

### TC-006 - Overview page shows payment, shipping, and price summary
- Type: Functional
- Preconditions:
  - User has completed checkout information with valid data.
  - User is on the checkout overview page.
- Step by step actions:
  1. Review the Payment Information section.
  2. Review the Shipping Information section.
  3. Review Item total, Tax, and Total.
  4. Compare the displayed item list with the cart selection.
- Expected result:
  - Payment information is shown.
  - Shipping information is shown.
  - Item total, tax, and final total are displayed.
  - Overview item list matches the cart.

### TC-007 - Back Home returns user to products after order completion
- Type: Functional
- Preconditions:
  - User has completed an order and is on the confirmation page.
- Step by step actions:
  1. Click Back Home.
  2. Observe the destination page.
- Expected result:
  - User returns to the inventory page.
  - Cart is cleared after successful order completion.

### TC-008 - Cancel from checkout information returns to cart without losing items
- Type: Functional
- Preconditions:
  - User is logged in.
  - Cart contains one or more items.
  - User is on checkout information page.
- Step by step actions:
  1. Click Cancel on the checkout information page.
  2. Observe the destination page.
  3. Verify previously added cart items.
- Expected result:
  - User is returned to the cart page.
  - Cart contents remain unchanged.

### TC-009 - Cancel from checkout overview exits the flow safely
- Type: Functional
- Preconditions:
  - User is logged in.
  - User has entered valid checkout information.
  - User is on the checkout overview page.
- Step by step actions:
  1. Click Cancel on the overview page.
  2. Observe the destination page.
  3. Verify application remains usable.
- Expected result:
  - User is redirected out of the overview page to the expected application page.
  - No error page or broken state is shown.
  - Cart state remains consistent for the chosen flow.

### TC-010 - Cart is cleared after successful order submission
- Type: Functional
- Preconditions:
  - User is logged in.
  - Cart contains one or more items.
- Step by step actions:
  1. Complete the checkout flow successfully.
  2. Click Back Home after confirmation.
  3. Inspect the cart badge and product action buttons.
- Expected result:
  - Shopping cart badge is removed or reset to empty.
  - Previously purchased items are no longer present in cart.
  - Product cards return to Add to cart state.

## Negative Scenarios

### TC-011 - All checkout fields empty shows required field validation
- Type: Negative
- Preconditions:
  - User is logged in.
  - At least one item is present in cart.
  - User is on checkout information page.
- Step by step actions:
  1. Leave First Name, Last Name, and Zip/Postal Code empty.
  2. Click Continue.
- Expected result:
  - User remains on checkout information page.
  - A required field validation message is displayed.
  - User cannot continue to overview.

### TC-012 - Missing last name shows field-specific validation
- Type: Negative
- Preconditions:
  - User is on checkout information page with at least one cart item.
- Step by step actions:
  1. Enter a valid First Name.
  2. Leave Last Name empty.
  3. Enter a valid Zip/Postal Code.
  4. Click Continue.
- Expected result:
  - A validation message identifies Last Name as required.
  - User remains on the same page.

### TC-013 - Missing zip or postal code shows field-specific validation
- Type: Negative
- Preconditions:
  - User is on checkout information page with at least one cart item.
- Step by step actions:
  1. Enter valid First Name and Last Name values.
  2. Leave Zip/Postal Code empty.
  3. Click Continue.
- Expected result:
  - A validation message identifies Postal Code as required.
  - User cannot proceed to overview.

### TC-014 - Whitespace-only values are rejected as invalid input
- Type: Negative
- Preconditions:
  - User is on checkout information page.
- Step by step actions:
  1. Enter spaces only in First Name.
  2. Enter spaces only in Last Name.
  3. Enter spaces only in Zip/Postal Code.
  4. Click Continue.
- Expected result:
  - Application treats whitespace-only entries as invalid.
  - Validation feedback is displayed.
  - User remains blocked from continuing.

### TC-015 - Invalid character input in name fields triggers validation
- Type: Negative
- Preconditions:
  - User is on checkout information page.
- Step by step actions:
  1. Enter invalid data such as @@## in First Name.
  2. Enter invalid data such as 12345 in Last Name if names are expected to be alphabetic.
  3. Enter a valid Zip/Postal Code.
  4. Click Continue.
- Expected result:
  - Invalid name inputs are rejected or clearly handled.
  - User sees an appropriate validation message.
  - User does not proceed until data is acceptable.

### TC-016 - Invalid postal code format triggers validation
- Type: Negative
- Preconditions:
  - User is on checkout information page.
- Step by step actions:
  1. Enter valid First Name and Last Name values.
  2. Enter an obviously invalid postal code such as ABCDE or !@#$%.
  3. Click Continue.
- Expected result:
  - Invalid postal code input is rejected or safely handled.
  - Validation feedback is displayed.
  - User remains on checkout information page.

### TC-017 - Dismissing a validation message removes visible error state only
- Type: Negative
- Preconditions:
  - A validation error is currently displayed on checkout information page.
- Step by step actions:
  1. Click the error close or dismiss icon.
  2. Observe the message area and field visuals.
  3. Attempt to continue again without fixing invalid input.
- Expected result:
  - Error banner can be dismissed from view.
  - Invalid data is still prevented from advancing.
  - Validation reappears when user retries without correction.

### TC-018 - Attempt to access checkout with no items is prevented
- Type: Negative
- Preconditions:
  - User is logged in.
  - Cart is empty.
- Step by step actions:
  1. Navigate to the cart page with no items.
  2. Attempt to start checkout through available UI or direct page navigation.
- Expected result:
  - User is prevented from completing checkout with an empty cart.
  - Application either blocks access, redirects safely, or shows a clear message.

## Edge Cases And Boundary Conditions

### TC-019 - Single-character names are accepted if within allowed rules
- Type: Edge
- Preconditions:
  - User is on checkout information page with at least one cart item.
- Step by step actions:
  1. Enter A as First Name.
  2. Enter B as Last Name.
  3. Enter 1 as Zip/Postal Code if single-character input is permitted, otherwise use the minimum valid value.
  4. Click Continue.
- Expected result:
  - Minimum-length valid inputs are handled correctly according to field rules.
  - User proceeds if values satisfy validation constraints.

### TC-020 - Maximum supported input lengths do not break the checkout form
- Type: Edge
- Preconditions:
  - User is on checkout information page.
- Step by step actions:
  1. Enter a very long but syntactically valid First Name up to the field limit.
  2. Enter a very long but syntactically valid Last Name up to the field limit.
  3. Enter a long but valid Zip/Postal Code up to the field limit.
  4. Click Continue.
- Expected result:
  - Application handles maximum-length values without truncation bugs, crashes, or layout breakage.
  - User either proceeds successfully or gets a clear validation rule if limits are exceeded.

### TC-021 - Postal code with leading zeros is preserved correctly
- Type: Edge
- Preconditions:
  - User is on checkout information page.
- Step by step actions:
  1. Enter valid First Name and Last Name values.
  2. Enter a postal code with leading zeros such as 00123.
  3. Click Continue.
  4. Continue to the next page and review whether the flow is accepted.
- Expected result:
  - Leading zeros are accepted for valid postal code scenarios.
  - Value is not mishandled as an invalid number format.

### TC-022 - Checkout works with all available items in the cart
- Type: Edge
- Preconditions:
  - User is logged in.
- Step by step actions:
  1. Add all available products to the cart.
  2. Open cart and verify every item is listed.
  3. Complete checkout with valid user information.
  4. Review overview totals and finish the order.
- Expected result:
  - Application supports checkout with the largest practical cart for this app.
  - Totals are calculated correctly.
  - Order completes without UI or performance issues.

### TC-023 - Browser refresh on checkout pages preserves or safely resets flow
- Type: Edge
- Preconditions:
  - User is logged in.
  - User is on either checkout information or overview page.
- Step by step actions:
  1. Refresh the browser page.
  2. Observe the resulting page state.
  3. Attempt to continue the checkout flow.
- Expected result:
  - Application either preserves the valid flow state or resets it safely.
  - User is not placed into an inconsistent or broken checkout state.

### TC-024 - Browser Back navigation behaves predictably through checkout steps
- Type: Edge
- Preconditions:
  - User is on checkout overview page after entering valid information.
- Step by step actions:
  1. Use the browser Back action.
  2. Observe whether the user returns to the prior checkout step.
  3. Use browser Forward if available.
  4. Check whether data and cart state remain coherent.
- Expected result:
  - Back and Forward navigation do not corrupt the session.
  - User sees either preserved data or a safe reset with clear behavior.

## Exploratory Scenarios

### TC-025 - Interrupt checkout and resume using cart navigation
- Type: Exploratory
- Preconditions:
  - User is logged in.
  - Cart contains at least one item.
- Step by step actions:
  1. Start the checkout flow and reach checkout information page.
  2. Cancel back to cart.
  3. Return to inventory and browse additional products.
  4. Reopen cart and restart checkout.
- Expected result:
  - Application remains stable across interrupted checkout sessions.
  - Cart contents remain accurate.
  - Restarting checkout works without stale errors.

### TC-026 - Modify cart contents after backing out of checkout
- Type: Exploratory
- Preconditions:
  - User is logged in.
  - User has reached at least the checkout information page.
- Step by step actions:
  1. Cancel out of checkout to cart or inventory.
  2. Remove one existing item.
  3. Add a different item.
  4. Start checkout again.
  5. Compare cart and overview details.
- Expected result:
  - Latest cart state is reflected consistently.
  - Removed items no longer appear.
  - Newly added items appear everywhere expected.

### TC-027 - Mobile or narrow viewport checkout usability exploration
- Type: Exploratory
- Preconditions:
  - User is logged in.
  - Test is executed in a narrow or mobile-sized viewport.
- Step by step actions:
  1. Add one or more items to cart.
  2. Move through cart, checkout information, overview, and completion pages.
  3. Observe field visibility, button placement, text readability, and scroll behavior.
- Expected result:
  - Checkout remains usable in a narrow viewport.
  - Critical controls are visible and operable.
  - No severe overlapping, clipping, or hidden mandatory actions occur.

### TC-028 - Rapid repeated clicks on Continue or Finish do not create duplicate actions
- Type: Exploratory
- Preconditions:
  - User is on checkout information page or overview page with valid data entered.
- Step by step actions:
  1. Rapidly click Continue multiple times on the information page, or Finish multiple times on the overview page.
  2. Observe the resulting page and application behavior.
- Expected result:
  - Application handles repeated clicks gracefully.
  - No duplicate orders, duplicate submissions, or broken navigation occur.

## Security Scenarios

### TC-029 - SQL injection string in First Name is safely handled
- Type: Security
- Preconditions:
  - User is on checkout information page.
- Step by step actions:
  1. Enter ' OR '1'='1 in First Name.
  2. Enter a valid Last Name.
  3. Enter a valid Zip/Postal Code.
  4. Click Continue.
- Expected result:
  - Application treats the input as plain text or rejects it safely.
  - No backend error, unexpected navigation, or data leakage occurs.
  - User does not bypass validation or authentication logic.

### TC-030 - SQL injection string in postal code is safely handled
- Type: Security
- Preconditions:
  - User is on checkout information page.
- Step by step actions:
  1. Enter valid First Name and Last Name values.
  2. Enter an input such as 1050; DROP TABLE orders; in Zip/Postal Code.
  3. Click Continue.
- Expected result:
  - Malicious-looking input is rejected or neutralized safely.
  - No system crash, stack trace, or internal error is exposed.

### TC-031 - Script injection payload is not executed in checkout fields
- Type: Security
- Preconditions:
  - User is on checkout information page.
- Step by step actions:
  1. Enter <script>alert(1)</script> in First Name or Last Name.
  2. Enter a valid value in remaining fields.
  3. Attempt to continue.
- Expected result:
  - Script content is not executed.
  - No popup or injected behavior occurs.
  - Application validates, escapes, or safely rejects the payload.

### TC-032 - Extremely long malicious input does not expose technical errors
- Type: Security
- Preconditions:
  - User is on checkout information page.
- Step by step actions:
  1. Paste a very long string containing mixed symbols, quotes, tags, and escape characters into each field.
  2. Click Continue.
  3. Observe client and server responses.
- Expected result:
  - Application remains stable.
  - No raw exception, stack trace, or sensitive technical details are exposed.
  - Input is rejected or constrained safely.

## Navigation Flow Tests

### TC-033 - Header cart icon navigation preserves checkout prerequisites
- Type: Functional
- Preconditions:
  - User is logged in.
  - User has items in cart.
- Step by step actions:
  1. Navigate from inventory page to cart using the cart icon.
  2. Start checkout.
  3. Use available page navigation controls to move between steps.
- Expected result:
  - Cart icon leads to the correct cart page.
  - Checkout steps flow in the expected order.
  - User cannot skip required data entry and still complete checkout.

### TC-034 - Direct URL access to overview without checkout information is handled safely
- Type: Functional
- Preconditions:
  - User is logged in.
  - Cart contains at least one item.
- Step by step actions:
  1. Attempt to open the checkout overview URL directly without submitting checkout information.
  2. Observe the application response.
- Expected result:
  - Application prevents invalid step skipping or redirects user safely.
  - Checkout flow integrity is maintained.

### TC-035 - Order confirmation page is not accessible as a valid completed order without finishing checkout
- Type: Functional
- Preconditions:
  - User is logged in.
  - User has not yet completed a valid order in the current session.
- Step by step actions:
  1. Attempt to navigate directly to the checkout completion page.
  2. Observe the application response.
- Expected result:
  - Application does not treat the order as completed unless Finish was actually submitted.
  - User is redirected or shown a safe fallback state.

## UI Element Validation

### TC-036 - Cart page UI elements are visible and correctly labeled
- Type: Functional
- Preconditions:
  - User is logged in.
  - Cart contains at least one item.
- Step by step actions:
  1. Open the cart page.
  2. Inspect page title, cart headers, item rows, Continue Shopping button, and Checkout button.
- Expected result:
  - Core cart UI elements are visible, readable, and correctly labeled.
  - Buttons are enabled when the flow permits action.

### TC-037 - Checkout information page shows all mandatory form controls
- Type: Functional
- Preconditions:
  - User is on checkout information page.
- Step by step actions:
  1. Inspect the page header.
  2. Verify presence of First Name, Last Name, and Zip/Postal Code fields.
  3. Verify presence of Cancel and Continue buttons.
  4. Trigger a validation error and review its visual presentation.
- Expected result:
  - All mandatory controls are present.
  - Validation messaging is visible and understandable.
  - Error styling clearly identifies invalid fields.

### TC-038 - Checkout overview page shows all summary controls and labels
- Type: Functional
- Preconditions:
  - User is on checkout overview page.
- Step by step actions:
  1. Inspect the item summary section.
  2. Verify payment and shipping labels.
  3. Verify subtotal, tax, total, Cancel, and Finish controls.
- Expected result:
  - Overview UI is complete and readable.
  - Totals and action buttons are visible.
  - Page content supports order review before submission.

### TC-039 - Order confirmation page clearly communicates success state
- Type: Functional
- Preconditions:
  - User has completed checkout successfully.
- Step by step actions:
  1. Inspect the order confirmation page.
  2. Verify success heading, confirmation text, and Back Home button.
  3. Confirm no checkout error state is present.
- Expected result:
  - Page clearly communicates successful order completion.
  - Success text is prominent and actionable next step is available.
