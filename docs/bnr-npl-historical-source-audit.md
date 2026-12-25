# BNR NPL historical source audit

Audit date: 2026-12-25
Branch: stress-v4-validation
Scope: official BNR historical evidence for the banking-system non-performing-loan ratio.

## Newly verified official source

BNR, *Financial Stability Report*, June 2022, printed page 64 / PDF page 65, Graph 3.10:
https://www.bnr.ro/uploads/publicatii/RSF_062022.pdf#page=65

The graph covers annual observations from 2014 through 2021 and March 2022. The indexed textual extraction describes the plotted NPL-rate labels as values read approximately from the chart:

- 2014: approximately 20.7%
- 2015: approximately 13.5%
- 2016: approximately 9.6%
- 2017: approximately 6.4%
- 2018: approximately 5.0%
- 2019: approximately 4.1%
- 2020: approximately 3.8%
- 2021: approximately 3.4%
- March 2022: approximately 3.3%

BNR, *Financial Stability Report*, June 2021, printed page 53 / PDF page 74, Graph 3.11, independently shows a quarterly/monthly path from December 2014 to March 2021, but its values are graphical rather than a machine-readable table:
https://www.bnr.ro/uploads/publicatii/RSF_2021.pdf#page=74

## Ingestion decision

These chart readings are discovery evidence only. They are **not added as exact observations** to `stress_v55_bnr_history.js`, because digitising chart pixels or rounded labels would introduce unverified precision and would not recover the complete monthly history.

They are not eligible for the monthly fixed-basket score, 36-observation history gate, point-in-time reconstruction, or nominal coverage numerator. Do not interpolate between chart points.

## Current exact statistical series

The latest directly tabulated BNR ABE NPL series remains the October 2026 Monthly Bulletin, table 11.1, pp. 55–56:
https://www.bnr.ro/uploads/2026-12-08buletinlunarnr.102026_documentpdf_545_1796733546.pdf#page=56

- Observation period ends: 2026-10-31
- Value: 2.91 percent
- Bulletin publication date: 2026-12-08
- Download date: not recorded; do not infer it from the publication date.
- Definition: ABE non-performing exposures under CRR Article 47a(3), with FINREP F18.00 gross carrying amounts; keep separate from accounting impairment ratios and sector-specific corporate NPL rates.

The BNR monthly bulletin archive currently lists October 2026 as its latest issue:
https://www.bnr.ro/12058-buletine-lunare

## Methodological and coverage constraints

1. Preserve the existing separate methodology regimes in the adapter; do not splice national, pre-2015 FINREP, later FINREP, and current ABE series.
2. A publication date is not a download timestamp.
3. Historical chart values are not point-in-time vintages unless the original release date is evidenced.
4. Annual or chart-derived observations do not satisfy a monthly-history gate.
5. Keep `monthlyCoverageEligible=false` until the official monthly archive is sufficiently complete, methodologically compatible, and vintage-dated.
6. Keep the 75% nominal fixed-basket coverage threshold unchanged for both current and historical calculations.
7. Do not enable this series in the engine based on this source audit alone.

## Result

This audit adds one official historical source and a documented reason not to ingest its chart-derived values. It does not claim increased numeric coverage or eligibility for the stress score.
