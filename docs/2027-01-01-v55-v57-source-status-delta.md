# V5.5–V5.7 source-status delta — 2027-01-01

Branch: `stress-v4-validation`
Inspected HEAD before this commit: `6347d612ca1748e9c0f2c43556eb00ab906dbe1a`
Lineage root retained: V4.2 `7f825396388c86e5d45b9d6322c17b208f3ad4e7`

## BNR: unresolved publication-display discrepancy

BNR Monthly Bulletin October 2026, Table 11.1, published 2026-12-08, reports the aggregate ABE NPL ratio for 2026-09 as **2.95%** and for 2026-10 as **2.91%**:
- https://www.bnr.ro/uploads/2026-12-08buletinlunarnr.102026_documentpdf_545_1796733546.pdf#page=46

BNR Financial Stability Report December 2026, published 2026-12-15, gives the Romania series in chart 3.8 to one decimal, with September 2026 displayed as **2.9%**:
- https://www.bnr.ro/uploads/2026-12-15raportasuprastabilit%C4%83%C8%9Biifinanciare-decembrie2026_documentpdf_545_1797332307.pdf#page=87

A value of 2.95 rounded conventionally to one decimal would be 3.0, not 2.9. The chart may use truncation, a different snapshot, or another display convention; the available publications do not establish which. Therefore:
- retain the exact 2.95% in the monthly statistical table as the primary exact observation;
- retain 2.9% as a separately published chart display;
- mark the reconciliation as unresolved, not as a proven rounding equivalence or a confirmed revision;
- do not create a second observation for the same period;
- do not use the chart display to overwrite the exact table value.

This is a publication-reconciliation issue, not evidence that the underlying BNR series is invalid.

## ANCPI: 2026 data interruption and cautious resumption

A report distributed by AGERPRES on 2026-12-31 quotes ANCPI-supplied data for individual-unit transactions in 2026-Q3 and states that official transaction data had not been available after June because of the July cyber incident affecting ANCPI systems; e-Terra became available again in mid-August. The same report says October data were the first more representative monthly data after June:
- https://agerpres.ro/ots/x--662452
- https://agerpres.ro/ots/x--662193

These are secondary reports quoting data supplied by ANCPI, not a directly retrieved ANCPI statistical release or raw downloadable series. They establish a source-availability warning, not a complete national transaction/mortgage dataset. No numeric values are imported by this note.

Required handling:
- preserve the existing 2010–2018 annual archive as a separate, non-engine-eligible source;
- do not infer missing July–September monthly totals from the reported Q3 year-on-year percentage;
- do not infer mortgage counts from property transaction counts;
- require direct ANCPI monthly tables or a dated official response, with definitions, national coverage, publication dates and revision history, before adding observations;
- retain the Q3 2026 interruption as a provenance/availability caveat in V5.7.

## INS / Eurostat bankruptcy boundary

Romania's Eurostat national reference metadata, last updated 2026-06-08, describes quarterly absolute counts of legal units that started bankruptcy declaration procedures by court declaration. It identifies the National Trade Register as the source, quarterly transmission within 40 calendar days, and usually no revisions except major methodological changes:
- https://ec.europa.eu/eurostat/cache/metadata/EN/sts_tot_rb_esms_ro.htm

The quarterly absolute transmissions must not be confused with the disseminated index series or with ONRC insolvency proceedings under a different legal definition. The annual absolute file 2015–2024 is calculated as the sum of four quarters and does not provide an NACE breakdown:
- https://ec.europa.eu/eurostat/statistics-explained/index.php?stable=1&title=Quarterly_registrations_of_new_businesses_and_declarations_of_bankruptcies_-_statistics

The numeric Romania row and national legal-form note have not yet been extracted and reconciled in this branch. No new ONRC/Eurostat observations are added here.

## Validation state at inspected HEAD

The following Actions runs are attached to the inspected HEAD `6347d612ca1748e9c0f2c43556eb00ab906dbe1a`:

- Stress V4 validation, run 485: success; `node --test` included BNR history/scope tests, BCE comparator and V5.8 fixed-basket tests.
  https://github.com/atelierolah-droid/economic-radar/actions/runs/53122524393
- Stress V4.1 real data validation, run 291: success; included all `stress_v*.test.js`, Python sales-history tests, `stress_v41.js`, browser integration via Playwright and dashboard browser script.
  https://github.com/atelierolah-droid/economic-radar/actions/runs/53122524432
- BNR archive integrity, run 461: success; monthly, quarterly, corporate and sector snapshot tests.
  https://github.com/atelierolah-droid/economic-radar/actions/runs/53122524392
- BNR live source reconciliation, run 258: success.
  https://github.com/atelierolah-droid/economic-radar/actions/runs/53122524428
- Coverage recovery, run 449: success; this proves the coverage test command completed, not that the 75% production gate is satisfied.
  https://github.com/atelierolah-droid/economic-radar/actions/runs/53122524433

These are software/integration checks only. The fixed nominal basket's production eligibility, historical coverage at or above 75%, source-vintage completeness, and calibration are not certified by green workflows.

## Decision

No BNR observations are altered. No ANCPI or ONRC numeric observations are added. No nominal weight, 75% threshold, V3.2 behaviour, main branch or GitHub Pages deployment is changed. V6.0 remains blocked pending verified source data, fixed-basket coverage, vintage/calibration and publication gates.
