# BNR sector NPL snapshots — 2026-12-26 verification

Review date: 2026-12-26. Branch: stress-v4-validation.

## Newly represented observations

The BNR Financial Stability Report, December 2026, was published on 2026-12-15 and reports September 2026 credit-quality snapshots. The values were transcribed from the report's text as reported by AGERPRES on the same publication date. The original BNR PDF is retained as the primary source URL; AGERPRES is explicitly retained as the accessible transcription/corroboration source.

| Reference period | Population / portfolio | NPL rate |
|---|---|---:|
| 2025-09-30 | Non-financial corporations, all | 5.1% |
| 2026-09-30 | Non-financial corporations, all | 5.8% |
| 2026-09-30 | Households, all bank loans | 2.87% |
| 2026-09-30 | Households, mortgage bank loans | 1.58% |
| 2026-09-30 | Households, consumer bank loans | 5.02% |
| 2026-09-30 | Households, consumer non-bank loans | 10.12% |

Primary source: BNR, Financial Stability Report, December 2026, published 2026-12-15:
https://www.bnr.ro/uploads/2026-12-15raportasuprastabilit%C4%83%C8%9Biifinanciare-decembrie2026_documentpdf_545_1797332307.pdf

Accessible text transcription/corroboration: AGERPRES, 2026-12-15:
https://agerpres.ro/economic/2026/12/15/bnr-prognoza-pe-2027-indica-o-majorare-usoara-a-riscului-de-credit-in-cazul-companiilor-nefinanciare--1622654

The report's corporate aggregate 5.8% and currency splits, household bank-loan ratios, and non-bank consumer ratio refer to different borrower/lender/portfolio populations. They are not additive and must not be averaged. The 5.1% and 5.8% corporate points are annual comparison snapshots, not a continuous monthly series. The published material does not supply their underlying numerator/denominator values or a complete vintage history.

## Ingestion and eligibility

Added as a separate source-qualified adapter, `stress_v55_bnr_sector_snapshots.js`. All six points carry reference date, publication date, percent unit, annual-snapshot frequency, primary BNR URL, accessible transcription URL, and `engineEligible: false`.

They are not substituted for the monthly system-wide ABE/FINREP NPL ratio, do not increase the fixed nominal coverage basket, and do not alter the stress score. No interpolation, chart digitisation, or point-in-time backdating is performed. The earliest defensible availability date for this report snapshot is 2026-12-15.

## Freshness boundary

The BNR homepage checked on 2026-12-26 lists the next Monthly Bulletin 10/2026 for 2026-12-30. It also lists Monetary Indicators for November 2026 for 2026-12-28. Neither publication was yet available at the time of this review:
https://www.bnr.ro/

This is a publication-calendar check, not an observation. No November 2026 NPL value is inferred.

## Remaining V5.5 blocker

The exact monthly aggregate NPL history remains incomplete. The December 2026 report's corporate monthly graph (December 2020–September 2026) is not machine-readable exact tabular data in the reviewed source; graph estimates are deliberately not ingested. The historical aggregate series still needs original row-level BNR tables / data exports with exact definitions, publication dates and revision vintages.

## Decision

The six snapshots are archival context only. They do not satisfy monthly coverage, do not count toward the fixed 75% threshold, and do not change V3.2, weights, `main`, Pages, or the score.
