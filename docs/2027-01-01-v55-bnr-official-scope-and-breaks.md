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

1. **January 2012 — IFRS/accounting transition.** BNR's methodological notes state that alignment of the chart of accounts and financial/prudential reporting with IFRS meant that some earlier portfolio-quality indicators based on financial statements and the item “overdue and doubtful claims” could no longer be calculated. They were replaced by three impaired-asset ratios. This is a genuine definition break for those legacy indicators, not a licence to backcast the ABE NPL rate.
2. **June 2014 — supervisory reporting basis.** BNR notes that the relevant prudential indicators have been based on information submitted under Commission Implementing Regulation (EU) 680/2014 since June 2014.
3. **28 June 2021 — reporting framework transition.** Regulation (EU) 451/2021 replaced 680/2014. Preserve the transition in metadata; do not assert a numerical break without overlapping evidence.
4. **1 January 2025 — replacement of 451/2021.** BNR states that Regulation (EU) 3117/2024 replaced 451/2021 from this date. Keep the regulatory date separate from the reference month and publication date.
5. **Revisions and vintage.** BNR says some data are provisional. A current bulletin snapshot is not an archived vintage. Use a point-in-time value only when a contemporaneous publication or other dated evidence establishes when that exact value became public.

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
