# BNR live ABE NPL quarterly source reconciliation — 2026-12-29

Branch: `stress-v4-validation`
Lineage root requested by project: V4.2 `7f825396388c86e5d45b9d6322c17b208f3ad4e7`
Inspected prior documented checkpoint: `dafd0130180e644f8ff401bf73adc3c1e0b38331`

## Live source check

On 2026-12-29 the BNR interactive report endpoint was opened directly:

`https://www.bnr.ro/report?i=eNrzdPR0DokPcvbzc3Ry1QEAHoQD7w`

The page title is “Statistică monetară şi financiară - Indicatori agregaţi privind instituţiile de credit”. It identifies series `IAICT_RCNNABE`, “Rata creditelor neperformante potrivit definiției ABE”, unit percent. BNR explicitly warns that observations are provisional and may be subject to periodic revisions.

The live table lists quarter-ends from 2007-Q4 through 2026-Q3. Numeric values begin at 2014-Q3 (21.47%) and continue quarterly through 2026-Q3 (2.95%): 49 numeric observations. The cells 2007-Q4 through 2014-Q2 are dashes, not zeros. They must remain missing and must not be interpolated or backfilled from a different NPL definition.

The current repository adapter `stress_v55_bnr_quarterly_history.js` contains those 49 numeric values and preserves quarterly frequency. The exact live table values were reconciled against the adapter on this date; no new observation was added and no value was altered.

## Definition and comparability

- Indicator: NPL ratio according to the EBA definition.
- Unit: percent.
- Frequency: quarterly, quarter-end observation.
- Statistical scope: aggregate credit institutions, as named by the BNR report.
- Seasonal treatment: not seasonally adjusted; this is a prudential stock ratio.
- Source status: provisional / subject to periodic revisions.
- Publication vintage: not exposed by the interactive report.
- Download timestamp in the source: not exposed; this audit date is recorded separately as an inspection date, not as the source publication date.

The series is not interchangeable with:
- older national accounting-based NPL ratios;
- the BNR annual-report values under earlier national definitions;
- monthly FINREP/ABE observations;
- NPL ratios for non-financial corporations, CRE, households, or IFNs.

The BNR monthly bulletin table 11.1 uses FINREP F18.00 gross carrying amounts (NPL numerator, total loans denominator). The current interactive quarterly series is a distinct source endpoint and must retain its own series code and frequency. No monthly conversion is allowed.

## Historical gap and gate

The live source itself confirms that 2007-Q4 through 2014-Q2 are unavailable in this ABE series. This is a genuine source gap, not an adapter failure. Earlier national observations can be retained as separate historical methods only where each period/value is independently evidenced; they cannot be spliced into the ABE series without an overlap study and documented bridge.

Because publication vintages are absent, point-in-time import remains empty. Because the fixed production basket, historical coverage, calibration and source-vintage gates are not all satisfied, this series remains `engineEligible=false`. Its 49 observations do not independently certify the 75% current or historical basket coverage threshold.

## Validation evidence

The GitHub Actions push run for the preceding source/documentation checkpoint `dafd0130180e644f8ff401bf73adc3c1e0b38331` completed successfully:
- Stress V4 validation: run 386, success;
- BNR live source reconciliation: run 159, success;
- BNR archive integrity: run 362, success;
- ONRC historical archive: run 360, success;
- ANCPI historical archive: run 355, success;
- coverage recovery: run 350, success.

The Stress V4 test command included `stress_v55_bnr_history.test.js`, `stress_v55_bnr_sector_snapshots.test.js`, `stress_v58.test.js`, and `stress_v58_fixed_basket_manifest.test.js`. This is software validation, not proof of historical source completeness or V6.0 eligibility.

## Decision

Keep the BNR quarterly ABE adapter as a separate, provisional, non-point-in-time historical series. Do not synthesize 2007-Q4–2014-Q2, do not mix it with annual or monthly series, and do not include it in the production score until the remaining basket, vintage and calibration gates pass. No change to V3.2, nominal weights, the 75% threshold, main, or GitHub Pages is authorised.

## Primary evidence

- Live BNR series: https://www.bnr.ro/report?i=eNrzdPR0DokPcvbzc3Ry1QEAHoQD7w
- BNR Monthly Bulletin October 2026, Table 11.1: https://www.bnr.ro/uploads/2026-12-08buletinlunarnr.102026_documentpdf_545_1796733546.pdf#page=46
- CRR Article 47a(3): https://eur-lex.europa.eu/eli/reg/2013/575/oj
- Current adapter: https://github.com/atelierolah-droid/economic-radar/blob/stress-v4-validation/stress_v55_bnr_quarterly_history.js
- Current tests: https://github.com/atelierolah-droid/economic-radar/blob/stress-v4-validation/stress_v55_bnr_history.test.js
