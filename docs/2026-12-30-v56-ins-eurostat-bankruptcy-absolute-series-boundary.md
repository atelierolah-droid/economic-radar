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
