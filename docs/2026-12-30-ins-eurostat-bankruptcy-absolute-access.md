# Eurostat/INS Romania bankruptcy series — absolute-value access reconciliation

Inspection date: 2026-12-30
Branch: `stress-v4-validation`
HEAD inspected before this change: `60205a38ada276d55e774617fa9af805d45274bf`

## Official source findings

INS Romania's Eurostat national reference metadata for `sts_tot_rb` states:

- Statistical source: National Trade Register (Registrul Comerțului), collected quarterly by INS under an agreement.
- Statistical unit: legal unit registered for predominantly market activity in Romania.
- Event: a legal unit that has started the procedure of being declared bankrupt by issuing a court declaration.
- Unit of measure: number of registrations and bankruptcies (absolute counts).
- Reference period/frequency: quarter; data transmitted to Eurostat as absolute values in SDMX within 40 calendar days after quarter end.
- Population: market legal units in NACE Rev. 2 sections B–S, excluding section O and division 94; includes sole proprietors.
- Metadata coverage: 100% of the defined statistical population, not 100% temporal coverage of this repository.
- Series availability: from 2015; metadata says no major methodological changes.
- Revision policy: usually not revised; revisions may occur for major methodological changes.
- Metadata last updated: 2026-06-08.

Official metadata:
https://ec.europa.eu/eurostat/cache/metadata/en/sts_tot_rb_esms_ro.htm

## Dissemination distinction

Eurostat's Statistics Explained article says the annual absolute bankruptcy file covers 2015–2024 and sums the four quarterly absolute values transmitted by countries. It publishes only country totals, with methodological notes, legal forms included and national source. It is not the same object as the quarterly index dataset `sts_rb_q`.

Official article:
https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Quarterly_registrations_of_new_businesses_and_declarations_of_bankruptcies_-_statistics

Eurostat bulk download and API documentation:
https://ec.europa.eu/eurostat/data/bulkdownload
https://ec.europa.eu/eurostat/data/web-services

Eurostat states that the database is refreshed twice daily and contains the latest dataset version, without a historical version archive. Consequently, a current API response cannot by itself establish historical point-in-time vintages. The project must preserve each retrieval with retrieval timestamp, source publication/reference period and content hash.

## Retrieval outcome in this run

The public metadata and the Statistics Explained annual-file description were accessible and independently inspected. A direct attempt to open the Eurostat dissemination API endpoint for `sts_rb_q?geo=RO` through the available web retrieval path returned an access error. This is a retrieval-path failure, not evidence that the official data do not exist.

No Romanian absolute bankruptcy observations were added in this change. No values were reconstructed from indices, EU aggregates, ratios or developer-only data. The existing ONRC 2010 monthly insolvency counts remain a separate legal indicator and must not be relabelled as bankruptcy declarations.

## Required next data gate

Before V5.6 can ingest a national bankruptcy series, obtain and archive either:
1. the Eurostat annual absolute file's Romania row (2015–2024) plus its country-specific definition/legal-form notes, and/or
2. the quarterly absolute SDMX observations transmitted by INS for Romania.

Then reconcile annual totals to quarterly sums, document missing quarters and revisions, and keep the bankruptcy declaration event separate from insolvency proceedings under other national legal definitions.

## Release constraints

No V5.6 values, coverage numerator, stress score or point-in-time vintage is changed by this note. Do not relax the fixed nominal-basket 75% current and historical coverage gate. Do not publish main or GitHub Pages based on this documentation alone.
