# Economic Radar run 11 — source gate and next admissible recovery
Audit date: 2026-12-30
Branch: `stress-v4-validation`
HEAD inspected before this note: `bfab85fa04c9309fe0d20f4a8d0a6d54931f77a4`
Baseline retained in branch history: V4.2 `7f825396388c86e5d45b9d6322c17b208f3ad4e7`.

## Fresh BNR evidence and V5.5 decision

The BNR archive and live-source workflows completed on the inspected HEAD. The live reconciliation job runs the exact quarterly source reconciliation for `IAICT_RCNNABE`; the archive job runs the separate historical, quarterly, corporate, sector and snapshot test suites.

Current quarterly ABE aggregate:
- 49 numeric quarter-end observations, 2014-Q3 through 2026-Q3;
- 27 earlier quarterly cells are unavailable in the BNR interactive series and are not zeros;
- percent, quarterly, aggregate credit-institution perimeter;
- source marks values provisional/revisable;
- the endpoint does not supply per-observation publication vintage or download timestamp;
- it is not eligible as monthly data or point-in-time data.

Current monthly ABE archive:
- 37 consecutive month-end observations, 2023-10-31 through 2026-10-31;
- latest 13 rows match BNR Monthly Bulletin October 2026, table 11.1, published 2026-12-08;
- earlier rows retain source-specific data-availability evidence and known revisions where available;
- missing official publication dates remain null; retrieval/availability dates are not relabelled as publication dates;
- the monthly series remains outside score eligibility until the methodology, vintage and calibration gates are met.

Definition and comparability boundaries retained:
- January 2012: IFRS/reporting transition replaced earlier accounting-based portfolio-quality ratios with different net impaired-asset ratios. These are not the ABE NPL ratio.
- April 2015: BNR states the EBA NPL definition is used: more than 90 days past due and/or unlikely to repay in full without collateral enforcement, regardless of arrears or days past due.
- Current ABE/FINREP measure: gross carrying amount of non-performing loans and advances (F18.00, specified lines, column 60) divided by gross carrying amount of total loans and advances (same lines, column 10).
- The BNR 2013 report contains a 2008-03 to 2013-06 chart, but not a machine-readable exact numeric table. Chart pixels are not accepted as numeric observations.
- BNR CRC corporate NPL and household vintage/default measures have different populations/definitions and cannot fill the aggregate banking-system history.

Decision: V5.5 has the exact modern BNR quarterly and monthly series described above, but a continuous, comparable, exact pre-2014 aggregate history is not available from the retrieved primary sources. Keep the 27 missing cells missing and proceed to V5.6; do not interpolate or splice incompatible legacy ratios.

## Fresh Eurostat/INS evidence for V5.6

Two distinct Eurostat products must not be conflated:

1. Annual absolute bankruptcies 2015–2024, described by Eurostat as the sum of the four quarterly absolute values transmitted by each country. Only national totals are published in that file, without NACE breakdowns. Eurostat says that file was updated in February 2026. The Statistics Explained service returned its temporary-unavailability notice during this run (23 December–4 January), so the file itself and Romania's numeric rows could not be inspected.
2. Dataset `sts_rb_a`, last updated 2026-11-16 10:00, coverage 2015–2025, is an annual **index** dataset (2021=100 variants) with NACE breakdowns. It is not the annual absolute-count file and cannot be substituted for absolute Romanian bankruptcy counts.

Romania national metadata (INS, Eurostat ESMS, updated 2026-06-08) states:
- unit: legal unit;
- event: a legal unit that has started the procedure of being declared bankrupt by court declaration;
- reference period/frequency: quarter; series available from 2015-Q3;
- source: National Trade Register;
- absolute numbers transmitted through SDMX within 40 days after quarter-end;
- full coverage refers to the defined market-legal-unit population, not Economic Radar's local archive or fixed-basket coverage;
- no major methodological changes are reported for the Romanian series available from 2015.

The EU-wide change from voluntary reporting through 2020-Q4 to mandatory reporting from 2021-Q1 is a reporting-obligation change, not by itself evidence of a Romanian definition break.

Do not relabel bankruptcies as all insolvencies, liquidations, deregistrations or business failures. Do not use developer-only data. Do not infer absolute counts from indices or charts.

## Validation evidence on inspected HEAD

The following six GitHub Actions runs were triggered on HEAD `bfab85fa04c9309fe0d20f4a8d0a6d54931f77a4` and completed successfully:
- Stress V4 validation: run 52797169100. Its `test` job ran the listed Node test files, including BNR monthly/quarterly history, corporate snapshots, scope reconciliation, BCE/UE comparator and V5.8 fixed-basket tests.
- Stress BNR archive integrity: run 52797169205. All listed BNR archive test steps completed successfully.
- Stress BNR live source reconciliation: run 52797169087. The live quarterly reconciliation step completed successfully.
- Stress ONRC historical archive: run 52797169123. The archive test step completed successfully.
- Stress ANCPI historical archive: run 52797169405. The archive test step completed successfully.
- Stress coverage recovery: run 52797169137. It ran `stress_v58.test.js` and `stress_v58_fixed_basket_manifest.test.js`.

The coverage workflow currently runs tests only; it does not emit a numeric current-and-historical coverage report artifact. Therefore no 75% coverage attainment is certified by these green runs. The fixed nominal basket and both 75% gates remain unchanged.

## Release hold

No score, indicator weights, fixed-basket membership, V3.2 behaviour, `main`, or GitHub Pages deployment is changed by this note. Do not publish until actual data, current and historical fixed-basket coverage, calibration/robustness, vintage treatment and integration tests are all independently certified.
