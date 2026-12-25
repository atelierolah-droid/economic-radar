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
