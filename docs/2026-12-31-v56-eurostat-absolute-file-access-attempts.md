# V5.6 — Eurostat absolute bankruptcy file: retrieval boundary (2026-12-31)

## Scope

This record documents a fresh retrieval attempt for the Eurostat annual absolute bankruptcies file covering 2015–2024. It does not add observations to the ONRC/INS adapter and does not change score eligibility.

## What was confirmed from official sources

1. Eurostat's Q2 2026 Statistics Explained release was published on 17 August 2026. It states that the separate annual absolute bankruptcies file covers 2015–2024 and was updated in February 2026.
2. Eurostat calculates each annual absolute total as the sum of the four quarterly absolute country observations. The annual file contains only national totals, no NACE breakdown, and includes country-specific methodological notes, legal forms and source definitions.
3. Romania's national metadata, last updated 8 June 2026, says quarterly QBD data are collected as absolute values from the Trade Register and Statistical Business Register, with legal units as the statistical unit, quarterly frequency, number-of-units measurement, T+40 transmission and full stated market-unit coverage. It defines bankruptcy as a legal unit starting the procedure of being declared bankrupt by a court declaration. It reports no major methodological changes in the available series from 2015.
4. The public dataset `sts_rb_q` is disseminated as indices and percentage changes (for example index 2015=100 or 2021=100), not as the national absolute-count file. Its Data Browser metadata reports last update 11 December 2026 and coverage 2015-Q1 to 2026-Q3. Its indices must not be ingested as bankruptcy counts.
5. The Q2 2026 release says quarterly absolute transmissions were voluntary through Q4 2020 and mandatory from Q1 2021 under EBS Regulation (EU) 2019/2152, except the specified Ireland derogation. Monthly transmissions since February 2023 are voluntary. This reporting-status distinction is not, by itself, evidence of a Romanian definition break.
6. Eurostat's API documentation states that the database serves the latest dataset version and does not provide version history. The current API therefore cannot by itself establish observation-level historical release vintages.

## Distinct retrieval attempts and outcomes

- **Attempt A — Statistics Explained HTML page:** the official service returned a temporary-unavailability notice stating that Statistics Explained would be unavailable from 23 December 2026 through 4 January 2027. The page itself could not be used to follow its source-data download link on this retrieval date.
- **Attempt B — official Q2 2026 PDF:** the cached PDF was accessible and its methodological text was readable. It confirmed the annual file's existence, coverage, construction and update month, but the PDF did not contain Romania's annual absolute numeric observations or a direct machine-readable file URL.
- **Attempt C — Eurostat Data Browser:** the public `sts_rb_q` view was accessible. Its dimensions and metadata identify indices and percentage changes, not absolute counts. It is not a valid numerical substitute.
- **Attempt D — Romania national metadata:** accessible and confirms that absolute quarterly values are collected and transmitted, but the metadata page contains definitions and process information, not the numerical series.
- **Attempt E — Eurostat API documentation:** accessible and confirms API access to the latest dataset state but no historical versioning. The API documentation alone does not identify a separate annual-file download endpoint or provide a past vintage.

No annual absolute values for Romania were recovered in these attempts. No values were reverse-engineered from EU aggregates, charts, index values or percentage changes.

## Adapter and score decision

- Keep the existing ONRC Law 85/2006 monthly historical adapter separate from Eurostat/INS court-declared bankruptcy starts.
- Do not use developer-only counts.
- Do not convert `sts_rb_q` indices or percentage changes into counts.
- Do not derive Romania's absolute values from EU aggregates.
- Do not create annual values by summing incomplete ONRC monthly data.
- Keep the Eurostat absolute-count adapter unimplemented until the actual national numeric file or a direct official API response is obtained and reconciled.
- Keep all related series score-ineligible and point-in-time-ineligible until provenance, reference periods, release dates and vintage availability are established.
- Preserve the fixed nominal basket and the 75% current-and-historical coverage gate.

## Official sources

- Eurostat Q2 2026 release PDF, published 17 August 2026: https://ec.europa.eu/eurostat/statistics-explained/SEPDF/cache/90576.pdf
- Eurostat annual bankruptcies file is identified in that release as “Annual bankruptcies 2015–2024”, updated February 2026.
- Eurostat `sts_rb_q` Data Browser: https://ec.europa.eu/eurostat/databrowser/view/sts_rb_q/default/table?lang=en
- Romania national QBD metadata, last updated 8 June 2026: https://ec.europa.eu/eurostat/cache/metadata/en/sts_tot_rb_esms_ro.htm
- Eurostat API documentation: https://ec.europa.eu/eurostat/en/web/user-guides/data-browser/api-data-access/api-introduction

Retrieval date: 31 December 2026. Retrieval date is not a source publication date or data reference period.
