# Eurostat QBD release boundary — 2026-12-31

Branch: `stress-v4-validation`
HEAD inspected: `06e92441b0614a07c8ee4029e709aaa59d29c56e`
Baseline lineage: V4.2 `7f825396388c86e5d45b9d6322c17b208f3ad4e7`

## Fresh source check

Checked 2026-12-31 against the official Eurostat dataset page and the current Statistics Explained PDF.

- Dataset `sts_rb_q`: last data update shown as 2026-12-11 10:00; coverage 2015-Q1 to 2026-Q3. Its disseminated measures are indices and percentage changes, with dimensions for indicator, adjustment and unit. This is not a quarterly absolute-count table.
- Statistics Explained publication: released 2026-08-17; it explicitly says its quarterly comparison runs through Q2 2026 and the planned article update is February 2027.
- The annual absolute bankruptcy product is a separate file for 2015-2024. Eurostat says annual values are sums of four quarterly absolute submissions, country totals only, with national definition/legal-form/source notes. The numeric Romania row has not been retrieved and checked in this execution.

Sources:
- Dataset page: https://ec.europa.eu/eurostat/databrowser/view/sts_rb_q/default/table
- Article/PDF: https://ec.europa.eu/eurostat/statistics-explained/SEPDF/cache/90576.pdf
- Romania national metadata: https://ec.europa.eu/eurostat/cache/metadata/en/sts_tot_rb_esms_ro.htm
- API vintage policy: https://ec.europa.eu/eurostat/web/user-guides/data-browser/api-data-access/api-introduction

## Interpretation and release controls

The fact that the dataset page includes observations through 2026-Q3 does not mean the August 2026 explanatory publication covers Q3. The dataset update date and article publication date are separate release metadata and must not be conflated.

The dataset's latest-vintage API does not provide historical versioning. A retrieval timestamp records when this project downloaded a payload; it is not the official publication timestamp and does not establish a historical point-in-time vintage.

Do not reverse an index into an absolute count, infer quarterly counts from annual totals, or use approximate chart readings as Romanian observations. Keep legal-unit bankruptcy declarations distinct from all insolvency proceedings and from enterprise deaths. Do not substitute developer-only data.

## Actions evidence on inspected HEAD

The latest Actions run returned for this HEAD is coverage recovery run 411:
https://github.com/atelierolah-droid/economic-radar/actions/runs/52890242532

The run checked out exact SHA `06e92441b0614a07c8ee4029e709aaa59d29c56e` and ran only:
`node --test stress_v58.test.js stress_v58_fixed_basket_manifest.test.js`.

Job result: success. This is a software-test result only; it is not a numeric coverage report and does not validate the Eurostat absolute series. The existing `stress-v5180-eurostat-qbd.yml` workflow is an index diagnostic (unit I15, seasonal/calendar adjusted), writes a diagnostic artifact, and explicitly sets `engineEligible=false` and `coverageAdded=0`. It must not be cited as absolute bankruptcy recovery.

## Decision

No numeric series, score, basket numerator, point-in-time eligibility, weights, V3.2 behaviour, `main`, or Pages deployment is changed by this note. Keep the 75% nominal current-and-historical gate unchanged. Next acceptable V5.6 step is retrieval of the exact annual absolute file's Romania row or INS quarterly absolute SDMX observations, with payload hash, flags and reconciliation.
