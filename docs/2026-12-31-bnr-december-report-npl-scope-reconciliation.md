# BNR December 2026 report — scope reconciliation for NPL series

Audit/publication checked: 2026-12-31.
Branch: `stress-v4-validation`.
Code baseline at start of this run: `c1df63005a795ea3ddade508bd18ed10a1e5d8e2`.

## Newly verified official publication

BNR, *Financial Stability Report — December 2026*, published 15 December 2026:
https://www.bnr.ro/uploads/2026-12-15raportasuprastabilit%C4%83%C8%9Biifinanciare-decembrie2026_documentpdf_545_1797332307.pdf

The report states for September 2026:
- total banking-sector NPL ratio: 2.9% (rounded in the report's narrative);
- non-financial corporations' banking NPL ratio: 5.8%, versus 5.1% in September 2025;
- household banking NPL ratio: 2.87%;
- household mortgage NPL ratio: 1.58%;
- household consumer-credit NPL ratio: 5.02%.

The report explicitly attributes the consumer-credit stability in part to sales/assignments of NPL exposures. These are not interchangeable populations or numerators. The total-system rate must not be reconstructed by averaging the corporate and household rates.

The BNR October 2026 Monthly Bulletin separately reports the total ABE-defined NPL ratio as 2.91% for October 2026, with a table that also contains 2022–2026 observations:
https://www.bnr.ro/uploads/2026-12-08buletinlunarnr.102026_documentpdf_545_1796733546.pdf

## Integration decision

1. Keep the 2014–2022 chart-transcribed legacy observations separate from the monthly ABE series.
2. Keep total banking, NFC, household, mortgage and consumer segments as distinct series with their own denominators and scope.
3. Do not insert the rounded September 2026 narrative value 2.9% as a replacement for the exact October bulletin observation 2.91%.
4. Do not use the report's graph as a source of exact monthly observations unless labels or a source table provide exact values.
5. The December report publication date (15 December 2026) is distinct from its reference period (September 2026). The October bulletin publication date (8 December 2026) is distinct from its October reference month.
6. No seasonally adjusted transformation is documented for these NPL ratios; do not apply seasonal adjustment.
7. These publications do not supply a full historical vintage archive. Point-in-time eligibility must remain limited to observations with defensible publication/availability dates.

## Validation boundary

The GitHub Actions run on the preceding code HEAD `c1df63005a795ea3ddade508bd18ed10a1e5d8e2` completed the main Node test command including `stress_v55_bnr_legacy_2014_2022.test.js`. This is software validation only; it does not make the legacy chart series engine-eligible or certify V5.8 coverage.

No basket membership, nominal weights, 75% gates, score, V3.2 behaviour, `main`, or Pages deployment is changed by this note.
