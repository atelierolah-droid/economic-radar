# Economic Radar run 12 — fresh BNR and GitHub validation evidence

Audit date: 2026-12-30
Branch: `stress-v4-validation`
Inspected HEAD: `e115cc5ea64d4f44f15aab31ce6aa9603ec8cf79`
Baseline retained in branch history: V4.2 `7f825396388c86e5d45b9d6322c17b208f3ad4e7`.

## Fresh primary-source check: BNR NPL

BNR Monthly Bulletin October 2026, published 2026-12-08, table 11.1 (printed page 56 / PDF page 46), is the latest exact monthly prudential table located in this run:
https://www.bnr.ro/uploads/2026-12-08buletinlunarnr.102026_documentpdf_545_1796733546.pdf#page=46

The table gives the ABE NPL ratio (percent) for Romanian legal-person banks:
- 2025-10: 2.90
- 2025-11: 2.72
- 2025-12: 2.71
- 2026-01: 2.72
- 2026-02: 2.74
- 2026-03: 2.83
- 2026-04: 2.84
- 2026-05: 2.92
- 2026-06: 2.89
- 2026-07: 2.92
- 2026-08: 2.89
- 2026-09: 2.95
- 2026-10: 2.91

The existing BNR adapter and test file already contain these 13 exact rows and assert them against the bulletin. The complete monthly adapter currently covers 37 consecutive month-ends from 2023-10-31 through 2026-10-31. The latest 13 rows have the bulletin publication date 2026-12-08. Earlier rows retain null publication dates where the source does not establish a date; source availability dates are not relabelled as publication dates.

The BNR Financial Stability Report of 2026-12-15 rounds the September 2026 banking-system NPL ratio to 2.9%. This is consistent with the exact 2.95% in the monthly table at one decimal place; it is not a revision. The same report's 5.8% corporate NPL rate has a different population and must not be substituted for the banking-system aggregate:
https://www.bnr.ro/uploads/2026-12-15raportasuprastabilit%C4%83%C8%9Biifinanciare-decembrie2026_documentpdf_545_1797332307.pdf#page=87
https://www.bnr.ro/uploads/2026-12-15raportasuprastabilit%C4%83%C8%9Biifinanciare-decembrie2026_documentpdf_545_1797332307.pdf#page=53

Method: ABE NPL ratio, gross carrying amount of non-performing loans and advances (FINREP F18.00 lines 005, 070, 191, 221, column 60) divided by gross carrying amount of total loans and advances (same lines, column 10), percent, month-end, not seasonally adjusted. Scope: Romanian legal-person banks. Keep distinct from corporate CRC/financial-stability sector snapshots and from pre-2012 accounting impairment ratios.

No November 2026 NPL value is inferred from November credit-stock totals or from the December financial-stability narrative. The latest exact monthly NPL row remains October 2026.

## Fresh Eurostat/INS gate

Eurostat's annual absolute bankruptcies product covers 2015–2024 and is calculated as the sum of four quarterly absolute values transmitted by each country. Only national totals are published in that file; no NACE breakdown is supplied. The article identifies the file and says it was updated in February 2026:
https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Quarterly_registrations_of_new_businesses_and_declarations_of_bankruptcies_-_statistics

The article service itself returned the official temporary-unavailability notice (23 December 2026 to 4 January 2027) during this run:
https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Quarterly_registrations_of_new_businesses_and_declarations_of_bankruptcies_-_statistics

Eurostat's bulk-download and API documentation confirms that the latest database versions are downloadable, but does not provide historical versioning:
https://ec.europa.eu/eurostat/data/bulkdownload
https://ec.europa.eu/eurostat/data/web-services

Romania's INS metadata says quarterly absolute legal-unit bankruptcy counts are compiled from the National Trade Register and transmitted by SDMX within 40 days after the reference quarter. The event is the start of a court-declared bankruptcy procedure, not all insolvencies, liquidations, deregistrations or business failures:
https://ec.europa.eu/eurostat/cache/metadata/en/sts_tot_rb_esms_ro.htm

The absolute Romania rows from the annual file were not retrieved in this run. No counts are added. The index dataset `sts_rb_a` and quarterly index series are not substituted for absolute counts. The local ONRC archive remains separate and incomplete; developer-only observations remain excluded.

## Actions verified on this exact HEAD

GitHub's workflow-run lookup for commit `e115cc5ea64d4f44f15aab31ce6aa9603ec8cf79` returned six completed successful runs:

- Stress V4 validation: run 52807951577, job 163462058103. The log reports 42 tests, 42 passed, 0 failed, 0 skipped.
- Stress BNR live source reconciliation: run 52807951568, job 163462058077. The exact quarterly source reconciliation step completed successfully.
- Stress BNR archive integrity: run 52807951476.
- Stress ONRC historical archive: run 52807951584, job 163462058180. Log confirms 12 monthly observations and annual total 21,692 for 2010; 23 monthly observations for 2010–2011, with 2011-12 missing; point-in-time imports empty and engine eligibility false.
- Stress ANCPI historical archive: run 52807951466.
- Stress coverage recovery: run 52807951434, job 163462057836. The log reports 9 tests passed, 0 failed.

These green runs are software and source-reconciliation evidence, not proof that the fixed nominal basket has 75% coverage. The coverage workflow runs tests only and emits no numeric current-and-historical coverage report artifact. Both nominal and eligible 75% gates remain unchanged. No V6.0 score is certified.

## Release hold

No score, weights, fixed-basket membership, V3.2 behaviour, `main`, or Pages deployment is changed by this note. Do not publish until the official absolute bankruptcy file is retrieved and reconciled, current and historical fixed-basket coverage is calculated and meets both unchanged 75% gates, calibration/robustness and point-in-time gates are satisfied, and integration tests pass.
