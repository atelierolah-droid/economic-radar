# BNR September 2026 cross-publication NPL reconciliation

Audit date: 2026-12-28
Target branch: stress-v4-validation
Scope: cross-publication validation of already published NPL observations; no new adapter observations and no scoring changes.

## Sources and publication timing

1. BNR, *Buletin lunar — Octombrie 2026*, published/data available 2026-12-08, Table 11.1, printed pages 55–56.
   Official PDF: https://www.bnr.ro/uploads/2026-12-08buletinlunarnr.102026_documentpdf_545_1796733546.pdf
2. BNR, *Raport asupra stabilității financiare — decembrie 2026*, approved 2026-12-14; the report states that the analysis uses information available through 2026-12-02.
   Official PDF: https://www.bnr.ro/uploads/2026-12-15raportasuprastabilit%C4%83%C8%9Biifinanciare-decembrie2026_documentpdf_545_1797332307.pdf

Download time must be recorded separately by an ingestion process; neither PDF publication date is a substitute for an ingestion timestamp.

## Reconciliation

The October 2026 Monthly Bulletin Table 11.1 reports the EBA-defined prudential NPL ratio for Romanian legal-entity banks:
- 2026-09: 2.95%
- 2026-10: 2.91%

The December 2026 Financial Stability Report describes the aggregate banking NPL ratio for September 2026 as 2.9%. This does not reconcile transparently with 2.95% under conventional rounding to one decimal percentage point (which would produce 3.0%). The report may use a different underlying precision, calculation perimeter, or rounding convention; the published sources cited here do not establish which. Treat this as an unresolved cross-publication discrepancy, not as a successful rounding check and not as an independent new observation. Keep 2.95% as the exact Table 11.1 observation and 2.9% as the separately reported rounded figure.

The same Financial Stability Report reports September 2026:
- non-financial corporations: 5.8%;
- households: 2.87%;
- mortgage loans: 1.58%;
- consumer loans: 5.02%.

These are separate populations/segments. In particular, 5.8% must not replace the 2.95% aggregate banking-system ratio. The report further discusses IFN NPL separately; IFN values must not be spliced into the Table 11.1 bank-only series.

## Definition and perimeter

The Monthly Bulletin describes the aggregate prudential ratio under BNR Order 9/2017 and FINREP F18.00: gross non-performing loans and advances divided by gross total loans and advances, with non-performing exposures defined by CRR Article 47a(3). Table 11.1 notes that the indicators cover banks that are Romanian legal entities.

The Financial Stability Report's corporate and household ratios are segment measures and are not interchangeable with the bank-only aggregate ratio. A valid comparison requires aligned population, instrument perimeter, denominator, consolidation basis, reference date and vintage.

## Adapter and coverage decision

- Do not add September 2026 a second time: it already exists in the monthly Table 11.1 series.
- Do not append the rounded 2.9% report figure as a separate observation.
- Keep the 5.8%, 2.87%, 1.58% and 5.02% segment values outside the aggregate adapter.
- No seasonal adjustment is asserted for this prudential ratio; no transformation is applied.
- The publications do not provide first-release vintage history for each historical month. Point-in-time eligibility remains false.
- No interpolation, backcasting, or fabricated vintage dates.
- No observation is added to the fixed-basket monthly nominal-coverage numerator.
- No change to V3.2, weights, engine eligibility, or the 75% current and historical nominal-coverage threshold.

## Current source boundary

As of this audit, the newest exact monthly aggregate NPL observation verified in the cited Table 11.1 is October 2026 (2.91%), published in the 8 December 2026 bulletin. The December Financial Stability Report provides September 2026 analysis and does not extend the aggregate monthly series beyond October.

This reconciliation improves definition/perimeter control but does not close the historical monthly BNR gap or certify V5.5.
