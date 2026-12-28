# BNR annual NPL series — privately owned non-financial corporations

Audit date: 2026-12-28
Target branch: stress-v4-validation
Scope: auxiliary annual corporate-credit quality series; **not** the banking-system aggregate NPL series.

## Official source

BNR, *Economic@BNR — Sustenabilitatea financiară: De la deficite la convergență nominală*, București, June 2026. The publication states on its front matter that the statistical information used, including provisional data, was available as of 22 April 2026.

Official PDF:
https://www.bnr.ro/uploads/2026-06-25sustenabilitateafinanciar%C4%83%2Caldoileastudiudinproiectuleconomic%40bnr_documentpdf_545_1782365821.pdf#page=170

Chapter VI, printed page 168 / PDF page 170, table “Rata creditelor neperformante ale companiilor nefinanciare cu capital privat”, gives the following exact annual values in percent:

| Reference year | NPL (%) |
|---|---:|
| 2015 | 26.4 |
| 2016 | 19.4 |
| 2017 | 12.3 |
| 2018 | 8.5 |
| 2019 | 7.2 |
| 2020 | 6.7 |
| 2021 | 5.7 |
| 2022 | 4.3 |
| 2023 | 3.7 |
| 2024 | 4.1 |
| 2025 | 5.7 |

The table is machine-readable in the official PDF extraction and reports values to one decimal percentage point. Do not digitise adjacent charts as if they were exact table observations.

## Definition and scope controls

- Population: bank loans to privately owned non-financial corporations.
- Frequency: annual.
- Unit: percent.
- Source attribution in the publication: BNR and Ministry of Finance (MF); CRC is cited for adjacent credit-dynamics data.
- Reference period: calendar year; the publication does not provide a monthly observation date or per-year first-release vintage in this table.
- Information cut-off: 2026-04-22, as stated in the publication.
- Publication date: June 2026 (month-level document dating); no exact day is inferred from the PDF URL.
- Download timestamp: not supplied by the document and must be recorded separately by an ingestion process.
- Seasonal adjustment: not applicable to annual observations; do not convert to monthly values.
- Revision/vintage status: the publication warns that some statistics may be provisional; row-specific vintage history is not supplied in this table.

This series is not the aggregate banking-system ABE NPL ratio in BNR Monthly Bulletin table 11.1. It is not the same population as the total non-financial-corporations NPL rate (5.8% in September 2026), nor the large-corporation (4.6%) or SME (6.3%) rates in the December 2026 Financial Stability Report. Keep all populations and frequencies separate.

## Ingestion decision

This is a distinct, exact annual auxiliary series. It may be used for descriptive corporate-credit context and future robustness research only after its population and vintage limitations are respected.

It must not:
- be spliced into the aggregate banking-system NPL series;
- be converted or interpolated to monthly observations;
- satisfy the monthly-history gate;
- count toward the fixed-basket monthly nominal-coverage numerator;
- be treated as point-in-time historical data;
- be substituted for national ONRC insolvencies/failures or developer insolvencies;
- enter the Economic Radar score without a separately approved indicator definition, calibration, coverage and integration validation.

No scoring weights, V3.2 functions, engine eligibility, coverage numerator or 75% current/historical nominal-coverage threshold are changed by this audit.

## Reconciliation use

The 2025 value (5.7%) is for privately owned non-financial corporations on an annual basis. It must not be compared as if identical to:
- BNR aggregate banking-system ABE NPL at 2025-12-31 (monthly month-end observation);
- BNR aggregate non-financial-corporation NPL at 2026-09-30 (5.8%);
- the size-segment NPL rates for corporations and SMEs;
- IFN portfolio NPL rates based on >90-day arrears.

A valid comparison requires aligned population, instrument coverage, denominator, consolidation basis, reference date and vintage. Those equivalences are not established by this table alone.
