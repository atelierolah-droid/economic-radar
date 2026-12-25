# Eurostat / INS quarterly bankruptcy source qualification for V5.6

Review date: 2026-12-25
Branch: `stress-v4-validation`

## Primary metadata discovered

Eurostat national reference metadata for Romania identifies the compiling agency as the National Institute of Statistics (INS), Department of Business Register, for dataset family `sts_tot_rb` (Business registration and bankruptcy index).

Official metadata:
https://ec.europa.eu/eurostat/cache/metadata/EN/sts_tot_rb_esms_ro.htm

Metadata last certified, posted and updated: 8 June 2026.

The metadata states:

- Quarterly business demography (QBD) covers registrations and bankruptcies of legal units.
- Source data are the Trade Register and the Statistical Business Register (SBR).
- Bankruptcy means a legal unit that has started the procedure of being declared bankrupt by issuance of a court declaration.
- Statistical unit: legal unit, not necessarily an enterprise or unique economic group.
- Coverage: all market legal units in the listed NACE Rev. 2 sections B-S, excluding public administration/defence/social security and NACE division 94.
- Reference territory: units registered in Romania.
- Reference period: calendar quarter.
- Unit collected: absolute number of registrations and bankruptcies.
- Time coverage: from 2015 Q3.
- Transmission: absolute values sent quarterly to Eurostat within 40 calendar days after quarter end.
- Dissemination: metadata says key disseminated datasets are indices, so an index must not be mistaken for an absolute count.
- Revision policy: usually not revised; revisions may occur for major methodological changes.
- Metadata reports 100% coverage based on Trade Register administrative data.

## Important scope distinction

This is a defensible national legal-unit bankruptcy-procedure indicator sourced from the Trade Register/INS statistical system. It is **not automatically equivalent** to:
- all ONRC BPI insolvency proceedings;
- all firms in insolvency;
- final bankruptcies/liquidations;
- annual enterprise deaths;
- a count of unique debtors after deduplication.

Eurostat's methodological explanation explicitly warns that quarterly bankruptcy procedures and annual enterprise deaths differ in statistical unit and concept. A bankruptcy procedure may not lead to enterprise cessation.

Official Eurostat explanation:
https://ec.europa.eu/eurostat/statistics-explained/index.php?stable=1&title=Quarterly_registrations_of_new_businesses_and_declarations_of_bankruptcies_-_statistics

## Integration decision for V5.6

Treat this as a separate candidate series named, for example, `trade_register_legal_units_starting_bankruptcy_procedure_q`, not as a replacement for the ONRC BPI insolvency/failure series.

Do not ingest until a machine-readable absolute-count endpoint or authorised INS/Eurostat export is retrieved and checked for:
- Romania and bankruptcy variable selection;
- quarter, NACE aggregate and unit dimensions;
- absolute counts versus index values;
- exact values and missing/suppressed cells;
- publication/release timestamp per vintage, distinct from download time;
- revision history and the dataset's current update timestamp.

Do not infer absolute counts from index values. Do not mix quarterly legal-unit procedures with monthly BPI publications or annual enterprise deaths. Do not disaggregate to developers or infer unique debtor counts.

## Coverage and scoring

The metadata's 100% administrative-source coverage describes the QBD population, not Economic Radar's fixed nominal indicator coverage. It grants no automatic coverage credit. Keep current and historical 75% thresholds unchanged until the exact series is retrieved, validated and mapped to the fixed nominal basket.

No score, weights, V3.2 behaviour, `main`, or Pages deployment is changed by this source qualification.


## Access-channel clarification (verified 2026-12-26)

A fresh review of the Romania national reference metadata (metadata updated 8 June 2026) resolves an important ambiguity:

- Section 3.1 says the INS collects quarterly QBD data as absolute values from the Trade Register and Statistical Business Register.
- Section 8.3 says INS transmits those absolute values to Eurostat through e-DAMIS/SDMX within 40 calendar days after quarter-end, with no external pre-release access.
- Sections 10.2–10.4 explicitly report no national news release, publication, online database, or microdata access for this QBD series.
- Section 10.5 says the data are sent to Eurostat for European aggregates and national-data dissemination. The public Eurostat dissemination product is the index series, not the underlying INS absolute-count submission.

Official source reviewed on 2026-12-26:
https://ec.europa.eu/eurostat/cache/metadata/en/sts_tot_rb_esms_ro.htm

Operational consequence: the public Eurostat API endpoint `sts_rb_q` cannot be treated as a route to the INS absolute-count payload. The current public endpoint returns an index (2015=100), with observation flags and missing periods. The prior probe found 36 numeric observations, all flagged `i`, and 11 unavailable quarters through 2026-Q3. These remain diagnostic-only and contribute zero to nominal coverage.

The remaining acquisition route for absolute counts is an authorised INS/ONRC administrative export or a separately published official INS table/file. No such publicly downloadable QBD absolute-count resource was verified in this run. Do not retry the same public index endpoint expecting counts; do not reverse-engineer counts from the index.

This access clarification does not change the separate ONRC BPI insolvency series, the fixed nominal basket, the 75% current/historical coverage gates, any score, V3.2, main, or Pages.
