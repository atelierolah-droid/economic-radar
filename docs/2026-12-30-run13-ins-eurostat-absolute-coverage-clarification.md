# V5.6 — clarification of Romania's absolute bankruptcy series and coverage

Audit date: 2026-12-30
Branch: `stress-v4-validation`
Parent HEAD verified by GitHub Actions checkout: `0aa280b1e34aa2ff1960f5dafa87d1a27b1d54eb`
Baseline retained: V4.2 `7f825396388c86e5d45b9d6322c17b208f3ad4e7`.

## New primary-metadata finding

INS Romania's Eurostat national reference metadata for `sts_tot_rb`, last certified/posted/updated 8 June 2026, explicitly states:

- Quarterly business-demography source observations are collected as absolute values.
- The statistical unit is a Romanian legal unit performing predominantly market activities.
- Bankruptcy means a legal unit started the procedure of being declared bankrupt by a court declaration.
- Population coverage is all market legal units in the specified NACE Rev. 2 scope (including sole proprietors), excluding public administration/defence/social security and NACE division 94.
- The coverage of the statistical population is stated as 100% because the Trade Register is the administrative source.
- Reference frequency is quarterly; time coverage begins 2015-Q3.
- Absolute values are transmitted to Eurostat by SDMX within 40 calendar days after quarter-end.
- Revisions are usually not made, but may occur for major methodological changes; routine changes follow the INS revision policy.

Official metadata:
https://ec.europa.eu/eurostat/cache/metadata/en/sts_tot_rb_esms_ro.htm

Important distinction: INS's 100% refers to coverage of the defined statistical population by the administrative source. It is not the Economic Radar fixed-basket nominal coverage and must never be copied into V5.8 as project coverage.

## Dissemination distinction

The same metadata says absolute values are collected and transmitted, while the key quarterly dissemination products are indices. Eurostat's `sts_rb_q` is an index/percentage-change dataset (seasonal-adjustment and unit dimensions apply); it is not an absolute count series.

Eurostat's separate annual absolute bankruptcies file covers 2015–2024 and sums the four quarterly absolute observations, with national totals only and no NACE breakdown:
https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Quarterly_registrations_of_new_businesses_and_declarations_of_bankruptcies_-_statistics

The Statistics Explained page currently displays an official temporary-unavailability notice (23 December 2026–4 January 2027). The annual file's Romania rows have therefore not been independently retrieved in this run. Do not populate numeric observations from chart indices, third-party reporting, or inferred sums.

Eurostat bulk download supports TSV and SDMX and updates twice daily:
https://ec.europa.eu/eurostat/data/bulkdownload
The database/API contains latest versions only and does not provide a history of past data vintages:
https://ec.europa.eu/eurostat/data/web-services

## Current ONRC adapter boundary

The existing local ONRC administrative archive remains separate from the Eurostat national quarterly bankruptcy series:
- 2010: 12 monthly observations, annual total 21,692.
- 2011: 11 monthly observations, partial total 17,829; 2011-12 missing.
- Publication vintages are not established for these rows.
- Point-in-time imports remain empty.
- Engine eligibility remains false.

These figures must not be relabelled as Eurostat bankruptcy declarations, total insolvencies, or business failures. Developer-only observations remain excluded.

## Actions evidence on parent HEAD

GitHub Actions checked out exact SHA `0aa280b1e34aa2ff1960f5dafa87d1a27b1d54eb` for the six workflow runs:
- Stress V4 validation: run 52818392183; 42 tests passed, 0 failed, 0 skipped.
- BNR live reconciliation: run 52818392176; official quarterly reconciliation step passed.
- BNR archive integrity: run 52818392165; success.
- ONRC historical archive: run 52818392263; both archive validators passed (2010 and 2010–2011).
- ANCPI historical archive: run 52818392171; success.
- Coverage recovery: run 52818392194; 9 tests passed, 0 failed, 0 skipped.

The coverage workflow only runs tests. It does not emit a numeric current-and-historical fixed-basket coverage report. Therefore these results do not certify the unchanged 75% nominal and eligible gates.

## Release hold

No counts, score, weights, fixed-basket membership, V3.2 behaviour, `main`, or Pages deployment are changed. Do not release until the official absolute Romania rows are retrieved and reconciled, numeric fixed-basket current and historical coverage is emitted and meets both unchanged 75% gates, and calibration, vintage, cross-correlation, and integration gates are satisfied.
