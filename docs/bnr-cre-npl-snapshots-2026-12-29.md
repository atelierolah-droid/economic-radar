# BNR commercial real-estate credit NPL snapshots — 2026-12-29

Branch: `stress-v4-validation`
Scope: source-qualified snapshots only; not a monthly aggregate ABE NPL series and not score eligible.

## Primary source and timing

BNR, *Raport asupra stabilității financiare — decembrie 2026*, published 15 December 2026, approved 14 December 2026, information available to the report through 2 December 2026. Reference period for the CRE credit-quality observations below: September 2025 and September 2026.

Official PDF:
https://www.bnr.ro/uploads/2026-12-15raportasuprastabilit%C4%83%C8%9Biifinanciare-decembrie2026_documentpdf_545_1797332307.pdf

Relevant printed pages: 74–75 (PDF pages 75–76), section on commercial real-estate exposures. The report states the overall CRE NPL ratio, indirect-exposure ratio, LTV-over-100 ratio, currency-specific ratios, commercial-real-estate-sector ratios, construction-sector FX ratios and commercial-real-estate-building credit NPL ratio.

## Captured observations

All values are percentages and annual snapshots, not monthly observations.

| Reference period | Population | Segment | NPL ratio |
|---|---|---|---:|
| 2025-09-30 | CRE | all | 5.8* |
| 2026-09-30 | CRE | all | 6.7 |
| 2025-09-30 | CRE | indirect exposures | 6.6 |
| 2026-09-30 | CRE | indirect exposures | 8.4 |
| 2025-09-30 | CRE | LTV above 100% | 7.3 |
| 2026-09-30 | CRE | LTV above 100% | 9.1 |
| 2025-09-30 | CRE | foreign currency | 4.3 |
| 2026-09-30 | CRE | foreign currency | 5.5 |
| 2026-09-30 | Commercial-real-estate sector | foreign currency | 0.4 |
| 2026-09-30 | Commercial-real-estate sector | all | 2.2 |
| 2025-09-30 | Construction sector | foreign currency | 2.8 |
| 2026-09-30 | Construction sector | foreign currency | 4.6 |
| 2026-09-30 | Commercial-real-estate buildings | all | 4.5 |

* The September 2025 aggregate CRE ratio of 5.8% is derived from the report's explicit September 2026 value of 6.7% and stated year-on-year increase of 0.9 percentage points. It is marked as a derived comparison, not a separately printed exact level. Do not use it as an exact raw observation in calibration.

The 2025–2026 indirect, LTV and CRE FX values are stated in the report. The 0.4%, 2.2%, 4.5% and construction FX values refer to distinct sector/population definitions and must not be averaged or merged with aggregate CRE.

## Definitions and exclusions

- CRE is the report's commercial real-estate exposure category. It is not identical to all real-estate-sector credit.
- Indirect exposures are loans secured by real estate but granted to companies in other activity sectors.
- LTV-over-100 is a collateral-coverage segment, not a separate borrower population.
- Commercial-real-estate buildings (BIC) is a separately reported property class.
- All rows are kept outside the system-wide ABE aggregate and outside the monthly V5.8 basket.
- No seasonal adjustment applies to these September stock snapshots.
- No monthly interpolation is permitted.
- No historical publication vintages for earlier September values were established. The report's publication date is 15 December 2026; this does not prove that the 2025 reference value was available on that date in 2025.

## Adapter and validation

- Adapter: `stress_v55_bnr_cre_npl_snapshots.js`
- Test: `stress_v55_bnr_cre_npl_snapshots.test.js`
- All 13 records carry source URL, publication date, reference period, unit and frequency.
- `engineEligible=false` for every record.
- Point-in-time queries return no rows before 15 December 2026.
- These records add no fixed-basket nominal coverage and no score input.

The aggregate monthly ABE series remains in `stress_v55_bnr_history.js`; these CRE snapshots are separate risk-segment context only.
