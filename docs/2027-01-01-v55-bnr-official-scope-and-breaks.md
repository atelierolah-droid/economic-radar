# V5.5 BNR NPL source reconciliation — 2027-01-01

## Primary source and information cut-off

Primary source: Banca Națională a României, *Buletin lunar — octombrie 2026*, statistical section, table 11.1, pp. 55–56 and methodological notes p. 87.

- URL: https://www.bnr.ro/uploads/2026-12-08buletinlunarnr.102026_documentpdf_545_1796733546.pdf
- Publication: 2026-12-08 (publication month and issue stated by BNR).
- Statistical information cut-off: 2026-12-08 (explicit note at the front of the bulletin).
- Observation end: 2026-10-31 for the latest monthly NPL row.
- Download date: not recorded by the repository; do not infer it from publication date.
- Frequency: monthly for the recent table; the table also includes annual rows.
- Unit: percent.
- Scope: banks that are Romanian legal persons only (table 11.1 note 2). Do not silently extend the population to branches of foreign banks or non-bank lenders.

## Exact recent ABE NPL observations

Table 11.1 publishes the following monthly observations:

| Reference month | ABE NPL rate (%) |
|---|---:|
| 2025-10 | 2.90 |
| 2025-11 | 2.72 |
| 2025-12 | 2.71 |
| 2026-01 | 2.72 |
| 2026-02 | 2.74 |
| 2026-03 | 2.83 |
| 2026-04 | 2.84 |
| 2026-05 | 2.92 |
| 2026-06 | 2.89 |
| 2026-07 | 2.92 |
| 2026-08 | 2.89 |
| 2026-09 | 2.95 |
| 2026-10 | 2.91 |

These values are a primary-source snapshot as available on 2026-12-08. They are not a complete vintage history. The BNR bulletin explicitly warns that some statistical data are provisional and may be revised in later publications.

## Definition and calculation

BNR states that non-performing exposures follow Article 47a(3) of the Capital Requirements Regulation (CRR), including:
- exposures in default under Article 178;
- exposures considered impaired under the applicable accounting framework;
- specified probationary/restructured exposures;
- qualifying undrawn commitments and financial guarantees.

BNR gives the calculation as the gross carrying amount of non-performing loans and advances divided by the total gross carrying amount of loans and advances, using FINREP F18.00 lines 005, 070, 191 and 221, respectively columns 60 and 10. The national implementation is referenced to BNR Order 9/2017 and the applicable EU supervisory reporting framework.

## Methodological transitions — do not splice automatically

The adapter's source metadata records the following distinct transitions. They must not be collapsed into one generic “2014 break”:

1. **January 2012 — IFRS/accounting transition.** BNR states that alignment of the chart of accounts and financial/prudential reporting with IFRS meant that some earlier portfolio-quality indicators based on “overdue and doubtful claims” could no longer be calculated. They were replaced by impaired-asset ratios. Do not backcast the ABE NPL definition through this transition.
2. **March 2014 — reporting-population expansion.** BNR's 2014 Financial Stability Report describes inclusion of banks using internal-ratings models alongside banks using the standardised approach. This is a population/perimeter change; do not splice without a common-perimeter overlap.
3. **May 2014 — national NPL calculation source change.** BNR's July 2018 methodological note says the national NPL indicator ceased to be calculated from the BNR 16/2012 classification/provisioning reports after April 2014. Keep this separate from the March reporting-population change.
4. **September 2014 — ABE/EBA NPE definition.** BNR's 2015 Financial Stability Report documents the applicable EBA technical standard for forborne and non-performing exposures and publishes national-definition and ABE-definition aggregates separately. These are not interchangeable series.
5. **June 2015 — individual FINREP form/perimeter change.** BNR documents the inclusion of cash balances at central banks and other demand deposits in the relevant individual FINREP reporting form. Preserve the transition; do not infer a numeric discontinuity without overlap evidence.
6. **January 2018 — IFRS 9 accounting classification.** Record the accounting-context transition, but do not claim it independently changes the published ABE ratio formula absent evidence.
7. **28 June 2021 — Regulation (EU) 2021/451 application.** It replaced Regulation (EU) 680/2014. This is a reporting-framework transition, not proof by itself of a numerical break.
8. **1 January 2025 and 28 June 2025 — Regulation (EU) 2024/3117 transition.** Article 25 of Regulation 2024/3117 provides for the cessation of Regulation 2021/451 from 1 January 2025 subject to specified exceptions; Article 26 sets application of 2024/3117 from 28 June 2025. Do not describe 1 January as the full application date.
9. **Revisions and vintage.** BNR says some data are provisional. A current bulletin snapshot is not a complete archived vintage. Use a point-in-time value only when contemporaneous dated evidence establishes when that exact value became public.

The adapter metadata is the more granular machine-readable record. This document is a source/methodology guide, not a substitute for its row-level provenance.

## Important scope separation

The 5.8% NPL rate for non-financial corporations in the December 2026 Financial Stability Report is a corporate portfolio statistic, not the aggregate banking-system NPL rate in table 11.1. Do not mix it with the 2.95% aggregate value for September 2026.

The December 2026 Financial Stability Report says its analyses use information available up to 2026-12-02 and was approved on 2026-12-14. This information cut-off is distinct from the report's approval/publication date and from the bulletin's 2026-12-08 statistical cut-off.

## Eligibility

This source snapshot improves source traceability but does not by itself establish the full historical release-vintage panel, a homogeneous pre-2012 history, or eligibility for the production stress score. Keep `engineEligible=false` until the fixed-basket coverage, calibration, and point-in-time gates are independently met.

## Sources

- BNR, *Buletin lunar — octombrie 2026*, table 11.1 and methodological notes: https://www.bnr.ro/uploads/2026-12-08buletinlunarnr.102026_documentpdf_545_1796733546.pdf
- BNR, *Raport asupra stabilității financiare — decembrie 2026*: https://www.bnr.ro/uploads/2026-12-15raportasuprastabilit%C4%83%C8%9Biifinanciare-decembrie2026_documentpdf_545_1797332307.pdf
- Regulation (EU) 2021/451: https://eur-lex.europa.eu/eli/reg_impl/2021/451/oj
- Regulation (EU) 2024/3117: https://eur-lex.europa.eu/eli/reg_impl/2024/3117/oj
