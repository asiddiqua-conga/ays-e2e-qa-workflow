# TC-37542 - Product Attribute rules should apply on lineitem Multipicklist field on mass update screen too when EnableAttributeRuleOnMassUpdate is TRUE in Config System Properties.

## Metadata
- Type: Manual
- Priority: High
- Status: New

## Description
Product Attribute rules should apply on lineitem Multipicklist field on mass update screen too when EnableAttributeRuleOnMassUpdate is TRUE in Config System Properties.

## Preconditions / Data Setup
Create 2 Standalone Products - Standalone A, Standalone B.

Create 1 Bundle Product - Bundle A.
Create 3 Options - Option A, Option B, Option C.
Associate all 3 Options with Bundle A.

Create a MultiPicklist Field on LineItem object.
Pick_Color, Values -> Red, Green, Blue, Black, White.

Create a Product Attribute Rule.
Scope - Standalone A, Bundle A, Option A, Option B
Field - LineItem.Pick_Color
Operator - Allow
Values - Black;White

Go to Flow Settings -> System (Your flow) -> Column Settings -> Mass Update.
Add Pick_Color in it and make it editable.

## Test Steps

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | Create all prerequisite products, options, field, and Product Attribute Rule. Enable Pick_Color as editable in Mass Update column settings. | Test data and PAR setup are available for verification. |
| 2 | Search and add Standalone A and Standalone B in cart. Search and configure Bundle A. Select all options. Go to Pricing. Select Standalone B and click Mass Update. Check values in Pick_Color. | Pick_Color shows all values. |
| 3 | Select Standalone A and Standalone B and click Mass Update. Check values in Pick_Color. | Pick_Color shows only Black and White. |
| 4 | Select Standalone A and click Mass Update. Check values in Pick_Color. | Pick_Color shows only Black and White. |
| 5 | Select Option A and Option B and click Mass Update. Check values in Pick_Color. | Pick_Color shows only Black and White. |
| 6 | Select Option C and click Mass Update. Check values in Pick_Color. | Pick_Color shows all values. |
| 7 | Select Bundle A and Option C and click Mass Update. Check values in Pick_Color. Select Black in Pick_Color and close popup. | Pick_Color shows only Black and White. Black gets selected in Pick_Color for Bundle A and Option C. |

## Automation Content
N/A
