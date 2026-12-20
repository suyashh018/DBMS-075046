# Assignment 2 – Loan Review and Closure Analytics

## Objective

1. Identify branches with a disproportionate share of loans under review and prioritize examination.
2. Compare closure by origination year and assess whether closure is linked to interest rate.

## Dataset and method

The supplied cleaned Loans collection contains 300 loan records. Branches supplies branch names through branch_id. Each loan counts once. Status is the current recorded label. The snapshot contains 207 active, 68 closed and 25 under_review loans.

For each branch, review rate = reviews / branch loans. Review share = reviews / 25. Portfolio share = branch loans / 300. Lift = branch review rate / overall review rate (8.33%). Lift above 1 indicates overrepresentation. Counts and rates are considered together.

## Problem 1

| Branch | Loans | Under review | Review rate | Share of reviews | Lift |
|---|---:|---:|---:|---:|---:|
| Pune Camp | 28 | 7 | 25.00% | 28% | 3.00 |
| Chennai T Nagar | 24 | 4 | 16.67% | 16% | 2.00 |
| Connaught Place | 24 | 3 | 12.50% | 12% | 1.50 |
| Bengaluru MG Road | 40 | 4 | 10.00% | 16% | 1.20 |

Pune Camp is first for examination. It holds 28% of reviews with 9.33% of loans. Chennai T Nagar is second and Connaught Place third on relative concentration. Bengaluru MG Road merits a follow-up because it has four cases, although its rate is closer to the portfolio average. Review case age, missing documents and workflow handoffs before attributing delays to branch performance. The file has no review-entry dates, so time stuck cannot be measured.

## Problem 2

| Origination year | Loans | Closed | Closure rate |
|---|---:|---:|---:|
| 2020 | 42 | 5 | 11.90% |
| 2021 | 57 | 10 | 17.54% |
| 2022 | 50 | 11 | 22.00% |
| 2023 | 40 | 13 | 32.50% |
| 2024 | 61 | 22 | 36.07% |
| 2025 | 50 | 7 | 14.00% |

The 2024 cohort has the highest observed closure rate, followed by 2023. The portfolio closure rate is 68 / 300 = 22.67%. These are descriptive differences. Cohorts have different time to maturity and the data lacks closure dates and loan terms. Examine repayment schedules and closure reasons before interpreting the difference as unusual performance.

The supplied file has no interest_rate field. A rate–closure association cannot be estimated. Obtain the contractual rate at origination, loan term, loan type and closure date. Compare closure by rate bands within origination year and loan type, and account for time at risk. Avoid treating an association as causation.

## Reproduction

See README.md for import and execution commands. CSV files in output/ contain independently calculated snapshot summaries. MongoDB scripts implement the same calculations. The scripts have not been executed against a MongoDB instance in this environment.
