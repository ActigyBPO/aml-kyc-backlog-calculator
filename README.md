# AML and KYC backlog calculator

**Actigy BPO found that 10 of 13 historical backlog figures in nine US and UK public records were lower bounds or approximations.** Eight figures used a lower bound and two were estimates. Three gave an unqualified count. The records cover eight institutions and were published from 2011 to 2026.

Use this calculator to reconcile two queues and plan the daily output needed to meet a deadline. Use the dataset to check what a published count actually measures.

[Open the Actigy BPO backlog tracker](https://actigy.com/resources/aml-alert-backlog-tracker/) · [View the CSV](backlog-observations.csv) · [Download ZIP](https://github.com/ActigyBPO/aml-kyc-backlog-calculator/archive/refs/heads/main.zip)

**Run offline.** Open [calculator.html](calculator.html) from the extracted folder in a browser. The offline tool adds a daily clearance target to the two-queue example. Inputs stay on your device. Use aggregate counts only.

## How many reviews will clear the backlog?

Take the example in the [Actigy BPO backlog study](https://actigy.com/resources/aml-alert-backlog-tracker/). Two teams start with 400 open alerts. Fifty alerts change hands during the period.

| Movement | Queue A | Queue B | Combined |
| --- | ---: | ---: | ---: |
| Opening balance | 300 | 100 | 400 |
| New alerts | 45 | 15 | 60 |
| Reopened | 8 | 4 | 12 |
| Net internal transfers | −50 | +50 | 0 |
| Accepted closures | 60 | 25 | 85 |
| **Closing balance** | **243** | **144** | **387** |

For each queue, start with open items, add arrivals, reopens and transfers in, then subtract transfers out and accepted closures. Count a rejected review as open. Enter an internal transfer once. The calculator records both sides.

**Planning example.** With 387 items left, 72 new or reopened items each day and a 20-workday deadline, the team needs **92 accepted closures per day**. At 85 per day, 127 items remain at the deadline.

```text
required daily closures = daily inflow + ceil(closing balance / workdays)
projected backlog = max(0, closing balance + (daily inflow − daily closures) × workdays)
```

These are illustrative inputs. The projection assumes steady daily demand and interchangeable capacity across both queues. Split the plan if only certain reviewers can handle a case type. The calculator does not assess risk or determine filing decisions.

## Reading the 13 observations

The [historical CSV](backlog-observations.csv) covers ten alert or alert-event counts, two case counts and one customer count. Each row links to the originating agency. The publication year can differ from the observation period.

| Field | How to use it |
| --- | --- |
| `unit` and `scope` | Check what the source counted and which work it included. |
| `qualifier` | `gt` means strictly above the reference count. `approx` means about that count. `reported` preserves an unqualified figure. |
| `reference_count` | Keep this integer with its qualifier whenever you quote or filter it. |

For example, the [New York regulator’s Coinbase order](https://www.dfs.ny.gov/system/files/documents/2023/01/ea20230104_coinbase.pdf#page=5) separately describes over 100,000 alerts and over 14,000 customers at the end of 2021. Adding them would mix units. These historical snapshots cannot establish current backlogs, a trend or an industry average.

## Applying the model

For [AML alert review](https://actigy.com/services/aml-outsourcing/), measure accepted analyst work separately from the compliance team’s final decisions. For a [KYC onboarding backlog](https://actigy.com/services/kyc-outsourcing/), choose one unit, such as a customer file. Keep a historical [AML lookback review](https://actigy.com/services/aml-lookback-review/) separate from incoming alerts when deadlines differ.

## Reproduce and cite

With Node.js 20 or later, run `node --test calculator.test.mjs` from the extracted folder. The [tests](calculator.test.mjs) run the calculation code embedded in the HTML and check the CSV. No packages are required.

Actigy BPO (2026). *AML and KYC backlog calculator*, version 1.0.0, December 25. [Citation metadata](CITATION.cff) · [Permanent link to this dataset](https://github.com/ActigyBPO/aml-kyc-backlog-calculator/blob/28d1f9c4e06dc5a2deeab237c9b0bf8f27fc336f/backlog-observations.csv)

When quoting a historical count, include the institution, period, unit, qualifier and the source URL in its row.
