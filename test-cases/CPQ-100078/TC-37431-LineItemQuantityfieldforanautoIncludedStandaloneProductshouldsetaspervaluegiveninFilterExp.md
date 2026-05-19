# TC-37431 - LineItem Quantity field for an auto Included Standalone Product should set as per value given in Filter Expression Field of Constraint Rule Action.

## Metadata
- Type: Automation
- Priority: High
- Status: New

## Description
LineItem Quantity field for an auto Included Standalone Product should set as per value given in Filter Expression Field of Constraint Rule Action.

## Preconditions / Data Setup
Create 2 Standalone Products - Standalone A, Standalone BKeep has Attributes = True.Create a Constraint Rule with details given below.Condition -> Standalone A, Match in Primary LinesAction -> Standalone B, Inclusion , Auto Include, Error, Match in Primary LinesField update : QuantityFilter Expression : 10Save.Feature Flag -> CPQ-100082-enable-constraint-rule-action-expressions

## Test Steps

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | N/A | No explicit step list returned by qTest API for this test case. |

## Automation Content
com.apttus.sfdc.config.lightning.constraintRuleActionExpressions.VerifyConstraintRuleActionExpressions.verifyQtyFieldSetForAutoIncludedSP
