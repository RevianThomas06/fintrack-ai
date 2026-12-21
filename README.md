# <picture><source media="(prefers-color-scheme: dark)" srcset="docs/fintrack.svg"><img width="40" height="40" alt="" align="absmiddle" src="docs/fintrack-on-light.svg"></picture> FinTrack AI

Review December expenses, correct a suggested category and see how each change affects a monthly plan. The exercise starts with 12 transactions in Indian rupees.

[![FinTrack AI running in a browser](docs/preview.jpg)](docs/preview.jpg)

## Run the demo

Download and extract the project. Open [index.html](index.html) in a modern browser. The default demo works offline without a build or sign-in. **Reset demo** restores the fictional data and clears edits in this tab.

1. Open **Transactions** and choose Market. Move it from Food to Other and verify that total spending stays at ₹30,000.
2. Add a sample Cab ride and choose **Suggest category**. Review the suggestion before saving.
3. Change the Travel budget under **Budget**. Compare individual differences, the overall gap and possible recurring payments.

## How it works

The initial plan is ₹28,000. Food exceeds its limit by ₹1,500 and Travel by ₹1,000, while Other offsets ₹500. The ledger feeds the chart and variance table. Suggestions use editable keyword rules. A recurring candidate requires both a matching merchant and the same amount in the previous sample month.

Amounts use positive whole rupees. The sample has no bank connection, automated financial advice or external model. A merchant match can be coincidental, so the repeat list is a review queue.

## Source and tests

[engine.js](engine.js) contains the domain logic and fixtures. [app.js](app.js) handles the workflow. [view.js](view.js) contains the interface helpers, and [styles.css](styles.css) controls the responsive layout.

Run `node --test` from this directory using Node.js 18 or newer. The [tests](test/workflow.test.cjs) use the built-in runner and need no package install.

## Portfolio gallery

The preview above is captured from this implementation. The three original design examples below are described in the [full portfolio case study](docs/case-study.md).

| Spending overview | Transaction review | Budget comparison |
| --- | --- | --- |
| [![Spending overview](docs/fintrack.jpg)](docs/fintrack.jpg) | [![Transaction review](docs/fintrack-transaction-review.jpg)](docs/fintrack-transaction-review.jpg) | [![Budget comparison](docs/fintrack-budget-comparison.jpg)](docs/fintrack-budget-comparison.jpg) |
