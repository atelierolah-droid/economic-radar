# BNR NPL historical comparability break — IFRS transition in January 2012

Inspection date: 2026-12-29
Target branch: stress-v4-validation
Scope: V5.5 historical recovery and methodology qualification

## Newly confirmed official source evidence

BNR Monthly Bulletin, July 2026, printed page 87 (PDF page 77):
https://www.bnr.ro/uploads/2026-09buletinlunar-iulie_documentpdf_545_1788780813.pdf#page=77

The bulletin states that, starting in January 2012, alignment of the chart of accounts and prudential/financial reporting with IFRS meant that certain portfolio-quality indicators based on financial statements and using the accounting item "overdue and doubtful claims" in the numerator could no longer be calculated.

BNR says those indicators were replaced by three different ratios:
1. net impaired assets of non-bank customers / net total loan portfolio of non-bank customers;
2. net impaired assets of non-bank customers / net total assets;
3. net impaired assets of non-bank customers / net total liabilities.

These are not the same numerator/denominator as the later ABE NPL ratio. They must not be concatenated into a continuous NPL-rate series, used as proxy values, or converted into the ABE definition.

## Current ABE definition

The same BNR bulletin describes non-performing exposures by reference to CRR Article 47a(3), including:
- default under Article 178;
- accounting-impairment status;
- probation exposures with specified restructuring or arrears conditions;
- undrawn commitments unlikely to be repaid in full without collateral realisation;
- financial guarantees likely to be called.

BNR Order 9/2017 implements the FINREP reporting methodology nationally. The ABE NPL ratio is calculated as gross carrying amount of non-performing loans and advances (F18.00, specified lines, column 60) divided by gross carrying amount of total loans and advances (same lines, column 10).

This confirms a substantive definition and reporting-framework distinction between legacy accounting-quality ratios and the later ABE NPL measure. It is not evidence that every post-2012 historical observation is automatically homogeneous: the series-specific metadata and each source table still govern eligibility.

## Adapter treatment

- Preserve the existing quarterly ABE series `IAICT_RCNNABE` as its own method-tagged series.
- Preserve the historical annual chart checkpoints as a separate chart-derived series.
- Preserve legacy pre-2012 accounting-quality ratios only under their original names, units, numerators and denominators if/when exact official observations are recovered.
- Do not map the three replacement IFRS ratios into ABE NPL.
- Do not interpolate quarterly/monthly observations from annual chart points.
- Keep point-in-time eligibility false where publication vintages are absent.
- Keep `engineEligible=false` until the fixed-basket coverage and method-compatibility gates are independently satisfied.

## Publication and retrieval provenance

- Source institution: Banca Națională a României.
- Source publication: Buletin lunar, iulie 2026.
- Source page: printed page 87 / PDF page 77.
- Publication edition: July 2026; the PDF URL contains a September upload timestamp. These dates are not interchangeable.
- Retrieval/inspection date: 2026-12-29.
- Vintage/revision history: not supplied by this bulletin excerpt.
- Seasonal adjustment: not specified for these legacy ratios in the cited note; do not assume seasonal adjustment.
- Units: ratios; exact legacy time-series units and values must be recovered from their original BNR tables before ingestion.

## Decision

The pre-January-2012 legacy indicators cannot be used to extend the ABE NPL series. The 2012 IFRS transition is a hard methodological break, not a missing-data gap.

The current quarterly ABE series remains the only series in this adapter tagged as `EBA-ABE-aggregate-credit-institutions`. No historical legacy observations are added by this checkpoint.

No weights, fixed nominal basket, 75% current or historical coverage threshold, V3.2 behaviour, main branch or Pages deployment are changed.
