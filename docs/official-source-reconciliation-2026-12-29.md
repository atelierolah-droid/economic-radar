# Official-source reconciliation update — 2026-12-29

Branch: `stress-v4-validation`

## BNR corporate NPL internal discrepancy

The BNR Financial Stability Report, December 2026, published 15 December 2026, contains two different descriptions of the September 2025–September 2026 corporate NPL movement:

- Executive summary and section 2.1.2 state 5.1% in September 2025 and 5.8% in September 2026.
- A detailed sentence in section 2.1.2 states that the rate rose by 0.6 percentage points to 5.8%.

The text-stated endpoints differ by 0.7 percentage points. The report does not explain the discrepancy. Rounded underlying values could explain the different displayed changes, but that is not proven. The previous adapter's derived 5.2% (5.8 minus 0.6) was not justified and has been removed. The adapter now preserves the two text-stated endpoints, marks neither as derived, and exposes the internal discrepancy. Both observations remain non-engine-eligible.

Official BNR PDF, approved 14 December 2026; publication 15 December 2026; report information cut-off 2 December 2026:
https://www.bnr.ro/uploads/2026-12-15raportasuprastabilit%C4%83%C8%9Biifinanciare-decembrie2026_documentpdf_545_1797332307.pdf

Evidence locations in the official PDF text extraction:
- Executive summary: 5.8% in September 2026 from 5.1% in September 2025.
- Section 2.1.2: 5.8% in September 2026, up 0.6 percentage points year-on-year.

This cross-sectional corporate NPL indicator is not the aggregate banking-system ABE NPL series. It must not be used to fill the aggregate monthly history or count toward nominal fixed-basket coverage.

## Eurostat national quarterly business-demography metadata

The current Eurostat country metadata for Romania describes Quarterly Business Demography (QBD):
https://ec.europa.eu/eurostat/cache/metadata/EN/sts_tot_rb_esms_ro.htm

Verified metadata:
- Unit: number of legal units (absolute values).
- Frequency/reference period: quarterly.
- Source data: National Trade Register and Statistical Business Register.
- Bankruptcy definition: a legal unit that has started the procedure of being declared bankrupt by issuance of a court declaration.
- Population: market legal units in NACE Rev. 2 sections B–S, excluding section O and division 94.
- Stated coverage: 100% of that defined statistical population.
- Series availability: from 2015.
- Transmission: within 40 days after the reference quarter.
- Metadata last updated: 8 June 2026.
- No major methodological changes reported over the available series.

This is a valuable national absolute-count comparator, but it is not automatically equivalent to every ONRC insolvency opening, liquidation, dissolution, or company-failure category. Keep legal-unit bankruptcy declarations separate from broader insolvency proceedings and developer-only series. Do not infer the annual or quarterly values from indices.

Eurostat monthly dataset `sts_rb_m` was updated 16 December 2026 and covers 2015-01 through 2026-11. It publishes indices and percentage changes; monthly collection is voluntary. It is not an absolute national bankruptcy count:
https://ec.europa.eu/eurostat/databrowser/product/view/STS_RB_M

## ANCPI latest publication checked

The official ANCPI November 2026 release was published 3 December 2026:
https://agerpres.ro/comunicate/2026/12/03/comunicat-de-presa---agentia-nationala-de-cadastru-si-publicitate-imobiliara--1618788

It reports 45,268 property sales and 27,790 mortgage-registration operations nationally. These are separate counts, not a transaction-to-mortgage matched series. The 635 registrations/acceptances of future properties under Law 207/2025 are a distinct new category and must not be added to completed sales. No later official December release was identified in this check.

## Eligibility and publication gate

- BNR corporate snapshots remain descriptive and non-engine-eligible.
- Quarterly BNR ABE history remains separate from monthly BNR history.
- Eurostat QBD absolute counts are eligible for a separately labelled national comparator only after the actual Romania values are extracted and reconciled; no values are added by this note.
- Eurostat monthly indices are not substituted for ONRC absolute counts.
- ANCPI sales and mortgage operations remain separate series.
- No score, weights, V3.2 behaviour, fixed-basket membership, or coverage credit is changed.
- The 75% nominal fixed-basket threshold remains unchanged for current and historical coverage.
- No V6.0 or Pages publication is authorized by this source review.

Retrieval/download timestamps are not inferred from publication dates or dataset update dates.
