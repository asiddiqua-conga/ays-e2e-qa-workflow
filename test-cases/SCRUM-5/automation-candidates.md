# SCRUM-5 Playwright Automation Candidates

## Selected Test Cases

### TC-001
- Title: Complete checkout with a single item
- Type: Functional
- Why it was selected: This is the primary happy path for the story and verifies the full checkout workflow end to end, including cart review, checkout information entry, order overview, order completion, and success confirmation.

### TC-011
- Title: All checkout fields empty shows required field validation
- Type: Negative
- Why it was selected: This is the most important empty-field validation scenario because it confirms required-field enforcement at the first decision point in checkout and provides strong regression coverage for form validation.

### TC-016
- Title: Invalid postal code format triggers validation
- Type: Negative
- Why it was selected: This is the strongest invalid-data candidate because it exercises business validation beyond simple emptiness checks and demonstrates whether checkout rejects malformed customer input before order submission.

### TC-008
- Title: Cancel from checkout information returns to cart without losing items
- Type: Functional
- Why it was selected: This is a high-value navigation flow because it verifies that users can safely back out of checkout without losing cart state, which is a common real-world user path and a strong workflow stability check.

### TC-022
- Title: Checkout works with all available items in the cart
- Type: Edge
- Why it was selected: This is the most impactful edge case because it validates the checkout flow under the largest practical cart size in SauceDemo, covering item persistence, totals, and completion behavior under maximum in-scope load.