# V5.6 — Romania quarterly bankruptcies: official metadata boundary

Audit date: 2026-12-30. This note records metadata only; it does not add numeric observations.

## Official national metadata

Source: Eurostat national reference metadata compiled by INS Romania, dataset family `sts_tot_rb`.
Metadata certified, posted and updated: 2026-06-08.
Reference: https://ec.europa.eu/eurostat/cache/metadata/en/sts_tot_rb_esms_ro.htm

- Statistical unit: legal unit registered for predominantly market activity in Romania.
- Event: a legal unit that has started the procedure of being declared bankrupt by a court declaration.
- Reference period and dissemination frequency: quarter; coverage begins 2015-Q3.
- Measure for absolute national data: number of registrations/bankruptcies, not an index.
- Source: National Trade Register; quarterly absolute values are transmitted to Eurostat through e-DAMIS/SDMX within 40 calendar days after quarter-end.
- NACE coverage: market activities in B–S, excluding O and division 94; the metadata also specifies disseminated aggregates B–S, B–E, F, G, H, I, J, K–N and P–S.
- INS metadata states full coverage (100%) of the defined market-legal-unit population and says no major methodological changes were made over the series available from 2015.

## Critical interpretation

The 100% figure describes coverage of the defined statistical population, not the completeness of Economic Radar's local archive, not the fraction of the fixed indicator basket, and not the proportion of quarters successfully retrieved.

A bankruptcy declaration is the start of a court-declared bankruptcy procedure. It must not be relabelled as all insolvencies, liquidations, deregistrations, business failures, or developer insolvencies.

Eurostat dataset `sts_rb_q` is disseminated as indices (including base 2015=100 or 2021=100) and percentage changes, with seasonal/calendar adjustment variants. Those values must not be inserted into an absolute-count series. Absolute national values are the underlying quarterly input described by INS metadata, but the numeric Romania observations must be fetched and verified separately.

Dataset page: https://ec.europa.eu/eurostat/databrowser/view/sts_rb_q/default/table
Metadata: https://ec.europa.eu/eurostat/cache/metadata/en/sts_tot_rb_esms_ro.htm

## Vintage and release timing

The metadata specifies transmission within 40 calendar days after quarter-end, but this is not a per-observation publication timestamp or revision history. Until an actual release/vintage record is available, do not manufacture `published_at`, first-seen dates, or point-in-time eligibility. Preserve download time separately when a numeric payload is actually retrieved.

## Integration decision

No numeric values are added by this note. Do not change the V5.8 fixed nominal basket, domain weights, the 75% nominal/current-and-historical threshold, V3.2, or production scoring. Keep this source out of the score until the absolute Romania quarterly series, its observation flags, retrieval provenance and vintage/revision treatment are verified.


## Additional dissemination and vintage findings — 2026-12-30

A fresh check of Eurostat's Statistics Explained publication confirms an annual absolute-bankruptcy file for 2015–2024. Eurostat states that annual totals are calculated as the sum of the four quarterly absolute values transmitted by countries; only the national total is published, without NACE breakdowns. The article says the annual absolute file was updated in February 2026. This is a separate dissemination product from `sts_rb_q` indices.

The Statistics Explained service returned a temporary-unavailability notice during this run (23 December–4 January), so the linked annual file itself could not be downloaded and inspected in this execution. No Romanian annual values have therefore been copied into the project.

Eurostat's API documentation also states that the database exposes the latest dataset version and does not provide versioning or documentation of past dataset versions. Consequently, a current API response alone cannot establish first-publication vintage or reconstruct historical revisions. Do not mark the Eurostat series point-in-time eligible from current API data alone. Preserve retrieval timestamps when a payload is actually downloaded, but keep them distinct from official publication timestamps.

The quarterly absolute transmissions were voluntary through 2020-Q4 and mandatory from 2021-Q1 under the European Business Statistics Regulation. This transmission-status change is not, by itself, evidence of a Romanian definition break; the Romania national metadata says no major methodological changes were made for the series available from 2015. Keep the distinction between EU reporting obligation and Romania's national methodological continuity.

Sources checked on 2026-12-30:
- Eurostat Statistics Explained, annual bankruptcies in absolute figures: https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Quarterly_registrations_of_new_businesses_and_declarations_of_bankruptcies_-_statistics
- Eurostat API introduction, latest-version/no historical versioning statement: https://ec.europa.eu/eurostat/web/user-guides/data-browser/api-data-access/api-introduction
- Eurostat dataset `sts_rb_q`, last update 2026-12-11: https://ec.europa.eu/eurostat/databrowser/view/sts_rb_q/default/table

Decision unchanged: no numeric data added; do not infer annual totals from indices or assign vintage dates without an archived release.
