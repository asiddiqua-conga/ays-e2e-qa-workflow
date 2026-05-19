# TC-37517 - LineItem Custom picklist field for an auto Included Bundle Product should get set as per value given in Filter Expression Field of Constraint Rule Action.

## Metadata
- Type: Automation
- Priority: High
- Status: New

## Description
LineItem Custom picklist field for an auto Included Bundle Product should get set as per value given in Filter Expression Field of Constraint Rule Action.

## Preconditions / Data Setup
Create 3 Bundle Products - Bundle A, Bundle B, Bundle C
Create a picklist on LineItem object - Pick_Color
Values -> Red, Green, Blue. Green, Black, White
Create a Constraint Rules with details given below.
CR01
Condition -> Bundle A, Match in Primary Lines
Action -> Bundle B, Inclusion , Auto Include, Error, Match in Primary Lines
Field update : Pick_Color
Filter Expression : 'Red'
Save.
CR02
Condition -> Bundle A, Match in Primary Lines, Condition Criteria : Quantity Greater than 1
Action -> Bundle C, Inclusion , Auto Include, Error, Match in Primary Lines
Field update : LineItem.Quantity
Filter Expression : 10
Save.
Feature Flag -> CPQ-100082-enable-constraint-rule-action-expressions

## Test Steps

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | N/A | No explicit step list returned by qTest API for this test case. |

## Automation Content
com.apttus.sfdc.config.lightning.constraintRuleActionExpressions.VerifyConstraintRuleActionExpressions.verifyCustomAndQuantityFieldSetForBundles
