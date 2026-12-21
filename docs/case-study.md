# FinTrack AI

[Open the runnable demo guide](../README.md)

> This case study describes the original portfolio work. The accompanying code is a new implementation with fictional data. The images below are the original illustrative designs.

**Explain a budget overrun with the transactions behind it**

I developed a prototype that groups expenses by category, compares spending with budget targets and summarizes recurring spending patterns.

Expense classification · Budgeting · Variance analysis

## Which spending categories explain a budget overrun?

Grouping expenses to show where spending departs from a budget.

## Project tour

Illustrative screens with sample data.

### Spending overview

The fictional account shows ₹30,000 in expenses against a monthly plan of ₹28,000. The category chart explains the composition of the spending.

[![Spending overview](fintrack.jpg)](fintrack.jpg)

### Transaction review

The selected market expense shows the date, amount and assigned category. The example displays seven records from the larger sample.

[![Transaction review](fintrack-transaction-review.jpg)](fintrack-transaction-review.jpg)

### Budget comparison

Food is ₹1,500 above plan and travel is ₹1,000 above. Other spending is ₹500 below plan, leaving a net difference of ₹2,000.

[![Budget comparison](fintrack-budget-comparison.jpg)](fintrack-budget-comparison.jpg)

## The problem behind a monthly total

I built a budgeting prototype that groups expenses and compares them with planned amounts. A single over-budget warning tells a person that spending changed but gives little indication of where to start investigating. The project connects the overall result to the categories and transactions that produced it.

## Keeping categorization visible

The transaction view exposes the description, amount and assigned category together. If a market expense lands in the wrong category, the category chart may change even though the total spent stays the same. Reviewing the underlying rows helps separate a classification issue from a genuine change in behavior.

## Reading a variance

The worked example compares each category with its own budget. Housing matches the plan. Two categories exceed it, while another offsets part of the increase. Summing those signed differences produces the same ₹2,000 gap shown on the overview, giving the reader a simple reconciliation check.

## What to investigate next

I would compare recurring payments with one-off purchases over several months before calling a change persistent. Refunds, transfers and duplicate transactions also deserve explicit treatment. All amounts in the gallery are fictional and illustrate the analysis without exposing a real bank statement.
