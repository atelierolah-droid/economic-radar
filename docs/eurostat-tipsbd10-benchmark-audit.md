# Eurostat ECB NPL benchmark audit

Audit date: 2026-12-28
Branch: stress-v4-validation
Purpose: document the official European comparator for the BNR ABE NPL series without treating it as a substitute for Romanian source history.

## Official dataset

- Dataset code: `tipsbd10`
- Title: Gross non-performing loans, domestic and foreign entities - % of gross loans
- Data provider: European Central Bank (ECB), distributed by Eurostat
- Unit: percent of gross loans
- Frequency in the published dataset: annual
- Coverage shown by Eurostat on 2026-12-28: 2014–2025
- Last data update shown by Eurostat: 2026-09-30 21:00
- Last structure update shown by Eurostat: 2026-06-29 21:00
- Official dataset URL: https://ec.europa.eu/eurostat/databrowser/view/TIPSBD10/default/table
- Observation publication/vintage dates: not established by the dataset landing-page metadata reviewed in this audit.
- Local download timestamp: not recorded; do not infer it from the dataset's update timestamp.

## Definition and perimeter

Eurostat describes an NPL as a loan, other than held for trading, that is either:
1. material and more than 90 days past due; or
2. assessed as unlikely to be paid in full without realisation of collateral, irrespective of past-due status.

The dataset's MIP indicator is gross non-performing loans and advances as a percentage of total gross loans and advances. It follows the harmonised EBA supervisory definition. Its reporting sector includes domestic banking groups and stand-alone banks, foreign-controlled subsidiaries and foreign-controlled branches, with the prudential consolidation perimeter specified by Eurostat.

This definition is conceptually aligned with the BNR ABE/CRR NPL ratio, but the reporting perimeter must still be checked before interpreting level differences as national credit-quality differences.

## Comparison rules

- Do not splice the annual Eurostat series into BNR's monthly or quarterly observations.
- Do not interpolate annual observations to monthly frequency.
- Do not use the Eurostat annual series as a substitute for missing BNR monthly observations.
- Compare only common reference years after confirming country and reporting-sector dimensions.
- Preserve the source frequency and the original percentage unit.
- Cross-correlation must use an explicitly documented frequency conversion and lag convention; no forward fill from future annual values and no look-ahead.
- The Eurostat dataset's last data-update timestamp is not an observation-level publication vintage.
- No Eurostat values are copied into the BNR adapter or counted toward monthly fixed-basket coverage by this audit.

## Relationship to the BNR archive

The BNR monthly bulletin archive currently provides 37 consecutive exact month-end ABE NPL observations from 2023-10 through 2026-10, but does not provide complete per-observation first-publication vintages. BNR's interactive database provides 49 exact quarterly observations for series `IAICT_RCNNABE`, from 2014-Q3 through 2026-Q3, and explicitly marks the series provisional/revisable; it does not expose a vintage history.

These are separate BNR frequency extracts. Neither is silently converted into the other, and neither is promoted to point-in-time eligibility by this Eurostat comparator.

## Validation and eligibility

This is a documentary source audit only. It adds no numeric observation and changes no engine input.

- `monthlyCoverageEligible=false` remains unchanged for the BNR NPL monthly adapter.
- `pointInTimeEligible=false` remains unchanged.
- `engineEligible=false` remains unchanged.
- The nominal fixed-basket coverage threshold remains 75% for both current and historical coverage.
- No weights, scores, V3.2 functions, main branch, or GitHub Pages deployment are changed.

## Source evidence

Eurostat dataset metadata and definition, checked 2026-12-28:
https://ec.europa.eu/eurostat/databrowser/view/TIPSBD10/default/table

BNR monthly bulletin October 2026, Table 11.1, published 2026-12-08:
https://www.bnr.ro/uploads/2026-12-08buletinlunarnr.102026_documentpdf_545_1796733546.pdf#page=46

BNR interactive quarterly report, series IAICT_RCNNABE:
https://www.bnr.ro/report?i=eNrzdPR0DokPcvbzc3Ry1QEAHoQD7w

## 2026-12-28 — Romania 2025 value and provisional flag cross-check

A separate European Commission/Council statistical-annex table reproducing the MIP auxiliary indicators lists Romania's 2025 gross NPL ratio at **2.8% (p)**, unit `% of gross loans`. The table gives Romania's preceding annual values as 9.7e (2016), 6.6e (2017), 5.0e (2018), 4.3e (2019), 3.9p (2020), 3.4p (2021), 2.8p (2022), 2.5e (2023), and 2.6e (2024). Source: Council document ST-16391-2026-ADD-2, Table 5.25 (continued), Romania, PDF page 170:

https://data.consilium.europa.eu/doc/document/ST-16391-2026-ADD-2/en/pdf#page=170

The table marks the 2025 value provisional (p); e denotes estimated values in the source table. This is a useful exact, rounded annual comparator, but it is not an observation-level first-release vintage and does not replace the Eurostat dataset metadata or the BNR monthly series.

The 2025 MIP table value of 2.8% must not be forced to equal the BNR December 2025 monthly-bulletin value of 2.71% (or the rounded 2.7% in other BNR publications). Before treating the difference as a revision or a methodological break, the exact reference-period aggregation, institutional reporting perimeter, consolidation basis, source vintage and later revisions must be reconciled. The annex itself is a later published snapshot and does not establish when the underlying 2025 observation first became public.

Eligibility consequence: keep this as a separately sourced annual comparator only. Do not copy it into the BNR adapter, monthly series, monthly coverage numerator, or point-in-time backtest. The fixed-basket threshold and all engine weights remain unchanged.
