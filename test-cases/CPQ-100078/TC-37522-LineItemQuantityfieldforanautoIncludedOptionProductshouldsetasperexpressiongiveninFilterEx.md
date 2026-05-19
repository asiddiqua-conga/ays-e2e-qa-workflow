# TC-37522 - LineItem Quantity field for an auto Included Option Product should set as per expression given in Filter Expression Field of Constraint Rule Action.

## Metadata
- Type: Automation
- Priority: High
- Status: New

## Description
LineItem Quantity field for an auto Included Option Product should set as per expression given in Filter Expression Field of Constraint Rule Action.

## Preconditions / Data Setup
Create 1 Bundle Product - Bundle A
Create 3 options - Option A, Option B, Option C
Associate all 3 Options with Bundle A.
Create a Constraint Rules with details given below.
CR01
Condition -> Bundle A, Match in Primary Lines
Action -> Option A, Inclusion , Auto Include, Error, Match in Options
Field update : Quantity
Filter Expression : 10
Save.
CR02
Condition -> Option B, Match in Primary Lines
Action  -> Option C, Inclusion , Auto Include, Warning, Match in Options
Field update : Quantity
Filter Expression : $.$ParentBundle.$Options['Option.ProductCode','Option A'].Quantity*2
Feature Flag -> CPQ-100082-enable-constraint-rule-action-expressions

## Test Steps

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | N/A | No explicit step list returned by qTest API for this test case. |

## Automation Content
com.apttus.sfdc.config.lightning.constraintRuleActionExpressions.VerifyConstraintRuleActionExpressions.verifyQtySetByExpressionForAIOption
