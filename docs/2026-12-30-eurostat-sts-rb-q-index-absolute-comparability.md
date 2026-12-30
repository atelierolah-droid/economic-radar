# Eurostat quarterly bankruptcy index — dataset-state and comparability note

Inspection date: 2026-12-30
Target branch: `stress-v4-validation`
Branch HEAD before this documentation commit: `44f418356a71a03df6763660ea40075cfeab69ad`

## Current dataset state

Eurostat dataset `sts_rb_q` was last updated on 2026-12-11 10:00 and reports coverage from 2015-Q1 through 2026-Q3. Its dimensions include quarterly frequency, bankruptcy declarations, NACE Rev. 2 activity, seasonal/calendar adjustment and index units (including 2015=100 or 2021=100 depending on the selected series). The selected Eurostat Data Browser view is an index, not a national absolute count.

Dataset view:
https://ec.europa.eu/eurostat/databrowser/view/STS_RB_Q__custom_9267851/default/line?lang=en

## Mandatory-transmission break

Eurostat's 17 August 2026 Statistics Explained publication states that quarterly absolute bankruptcy declarations were transmitted voluntarily through 2020 and became mandatory from 2021-Q1 under Regulation (EU) 2019/2152. The annual absolute file covers 2015–2024 and sums the four quarterly absolute values transmitted by each country; it was updated in February 2026. Only national totals are published in that annual file, with country-specific definitions, legal forms and source notes.

Publication:
https://ec.europa.eu/eurostat/statistics-explained/index.php?stable=1&title=Quarterly_registrations_of_new_businesses_and_declarations_of_bankruptcies_-_statistics

## Romania-specific metadata

INS Romania's metadata states that absolute counts are transmitted quarterly through e-DAMIS/SDMX within 40 calendar days after quarter-end. The statistical unit is a legal unit; the event is the start of bankruptcy declaration procedure by court declaration. Its stated 100% coverage refers to the defined population of market legal units, not complete time coverage of every year in this repository. Available series begin in 2015-Q3.

https://ec.europa.eu/eurostat/cache/metadata/en/sts_tot_rb_esms_ro.htm

## Implications for V5.6

- Do not convert an index (2015=100 or 2021=100) into an absolute number of bankruptcies.
- Do not treat the EU or euro-area chart as Romania observations.
- Preserve the voluntary/mandatory transmission boundary at 2021-Q1 in provenance and quality flags.
- Preserve quarterly reference periods and seasonal/calendar-adjustment flags; do not merge adjusted indices with raw absolute counts.
- The annual absolute file ends in 2024 in the identified publication. It does not, by itself, supply 2025 or 2026 annual counts.
- The current Eurostat database is updated twice daily and does not provide a historical version archive. Point-in-time vintages require locally preserved retrievals with timestamp and content hash.
- A court-declared bankruptcy procedure is not interchangeable with every Romanian insolvency proceeding or with enterprise death.

## Retrieval outcome

The Eurostat publication page was temporarily unavailable in the browser during this inspection, but its indexed official publication and official PDF remained discoverable. No Romania absolute observations were retrieved from the annual file or SDMX in this run. No values were added to the engine or coverage numerator.

## Release gate

This note changes no V5.6 observations, V5.8 nominal coverage, calibration, point-in-time eligibility or stress score. Keep the 75% current and historical fixed nominal-basket gate unchanged. Do not publish main or GitHub Pages based on this documentation.
