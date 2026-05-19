# TC-37490 - LineItem Custom picklist field for an auto Included Option Product should NOT set as per value given in Filter Expression Field of Constraint Rule Action IF that value is not allowed via product Attribute Rule.

## Metadata
- Type: Automation
- Priority: High
- Status: New

## Description
LineItem Custom picklist field for an auto Included Option Product should NOT set as per value given in Filter Expression Field of Constraint Rule Action IF that value is not allowed via product Attribute Rule.

## Preconditions / Data Setup
Create 1 Bundle Product - Bundle A
Create 3 options - Option A, Option B, Option C
Associate all 3 Options with Bundle A.
Create a picklist on LineItem object - Pick_Color
Values -> Red, Green, Blue. Green, Black, White
Create a Constraint Rules with details given below.
CR01
Condition -> Bundle A, Match in Primary Lines
Action -> Option A, Inclusion , Auto Include, Error, Match in Options
Field update : Pick_Color
Filter Expression : 'Red'
Save.
CR02
Condition -> Option A, Match in Options
Action  01 -> Option B, Inclusion , Auto Include, Error, Match in Options
Field update : Pick_Color
Filter Expression : 'Green'
Save.
Action  02 -> Option C, Inclusion , Auto Include, Warning, Match in Options
Field update : Pick_Color
Filter Expression : 'Black'
Create a Product Attribute Rule
Scope - Bundle A, Option A, Option B, Option C
Object - LineItem
Target Field - Color_pick
Action Type : Allow
Value Expr : 'Black;White'
Feature Flag -> CPQ-100082-enable-constraint-rule-action-expressions

## Test Steps

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | N/A | No explicit step list returned by qTest API for this test case. |

## Automation Content
com.apttus.sfdc.config.lightning.constraintRuleActionExpressions.VerifyConstraintRuleActionExpressions.verifyCustomFieldNotSetIfPARDisallows
