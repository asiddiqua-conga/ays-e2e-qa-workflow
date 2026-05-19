# TC-37433 - Constraint rule on options should trigger if lineitem field given in constraint rule criteria is set by another auto Included constraint rule.

## Metadata
- Type: Automation
- Priority: High
- Status: New

## Description
Constraint rule on options should trigger if lineitem field given in constraint rule criteria is set by another auto Included constraint rule.

## Preconditions / Data Setup
Create 1 Bundle Product - Bundle A
Create 3 options - Option A, Option B, Option C
Associate all 3 Options with Bundle A.
Create a Constraint Rules with details given below.
CR01
Condition -> Bundle A, Match in Primary Lines
Action -> Option A, Inclusion , Auto Include, Error, Match in Options
Field update : Quantity
Filter Expression : 5
Save.
CR02
Condition -> Option A, Match in Primary Lines , Condition Criteria : Line Item : Quantity - Equal to  - 5
Action  01 -> Option B, Inclusion , Auto Include, Error, Match in Options
Field update : Quantity
Filter Expression : 5
Save.
CR02
Condition -> Option B, Match in Primary Lines , Condition Criteria : Line Item : Quantity - Greater than  - 4
Action  02 -> Option C, Inclusion , Auto Include, Warning, Match in Options
Field update : Quantity
Filter Expression : 5
Save.
Feature Flag -> CPQ-100082-enable-constraint-rule-action-expressions

## Test Steps

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | N/A | No explicit step list returned by qTest API for this test case. |

## Automation Content
com.apttus.sfdc.config.lightning.constraintRuleActionExpressions.VerifyConstraintRuleActionExpressions.verifyCRTriggersWhenFieldSetByAnotherCR
