# Test Case: TC-14406 — Checkout Flow

## Metadata

| Field | Value |
|---|---|
| **PID** | TC-14406 |
| **Internal ID** | 140340584 |
| **Name** | Checkout flow |
| **Status** | New |
| **Priority** | Medium |
| **Type** | Manual |
| **Category** | Smoke Test |
| **Sub Category** | Functional Test |
| **Automation** | No |
| **Version** | 0.4 |
| **Execution Duration** | 2 mins |
| **Created** | 2026-05-19 |
| **Last Modified** | 2026-05-19 |
| **qTest URL** | https://apttus.qtestnet.com/p/5932/portal/project#tab=testdesign&object=1&id=140340584 |

## Description

Checkout flow — verify a user can log in to the Partner Commerce application, create a new cart, search for a product, and add it to the cart.

## Application Under Test

| Field | Value |
|---|---|
| **URL** | https://rls-qa.congacloud.io/pcom/Partner%20Commerce_b8d31351-22c5-477f-9e3c-f69ef1745680 |
| **Email** | nbodepudi+64@conga.com |
| **Identity Type** | Conga |

## Test Steps

| # | Action | Expected Result |
|---|---|---|
| 1 | Access the URL in browser: `https://rls-qa.congacloud.io/pcom/Partner Commerce_b8d31351-22c5-477f-9e3c-f69ef1745680` | Conga login Identity type selection page should be displayed |
| 2 | Click on **Conga** as Identity type; enter Email and Password; click **Log In** | Partner Commerce Home page should be displayed |
| 3 | Click on **My Carts** from the sidebar panel; click **New Cart** button; click **Save** | New cart is created and saved |
| 4 | Click on the **Search** icon; enter product name `1-wire Modem` in the Product Search text box; click **Submit** | Search results for `1-wire Modem` are displayed |
| 5 | Click on **Add to Cart** | Product should be added successfully |
