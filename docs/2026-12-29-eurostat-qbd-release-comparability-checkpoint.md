# Eurostat QBD release and historical-comparability checkpoint — 2026-12-29

Branch: `stress-v4-validation`

## Newly verified publication evidence

The Eurostat Statistics Explained release page was checked on 2026-12-29.

- Release date: **2026-08-17**.
- Reference period covered in that release: **2026-Q2**.
- Planned next update shown by Eurostat: **2027-02-17**.
- Quarterly index dataset `sts_rb_q` currently covers 2015-Q1 to 2026-Q3 and was last updated **2026-12-11 10:00**.
- The separate annual absolute bankruptcies file covers **2015–2024** and Eurostat says it was updated in **February 2026**.
- The annual absolute file is the sum of four quarterly absolute values and publishes only national totals, without NACE breakdown. Its country-specific methodological notes, legal forms and source must be inspected before any Romanian values are admitted.

Official references:
- https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Quarterly_registrations_of_new_businesses_and_declarations_of_bankruptcies_-_statistics
- https://ec.europa.eu/eurostat/databrowser/view/sts_rb_q/default/table?lang=en
- https://ec.europa.eu/eurostat/cache/metadata/EN/sts_tot_rb_esms_ro.htm

## Definition and comparability controls

For Romania, INS national metadata identifies the National Trade Register as source, quarterly collection, absolute values transmitted to Eurostat by e-DAMIS/SDMX within 40 calendar days, and a legal unit as the statistical unit. A bankruptcy is a legal unit that has started the procedure of being declared bankrupt by a court declaration; this is not equivalent to every insolvency filing, enterprise death, dissolution or cessation.

Historical transmission status matters:
- Before 2021, quarterly country data were transmitted on a voluntary basis.
- From 2021-Q1, quarterly data transmission is mandatory under the European Business Statistics Regulation, subject to stated derogations.
- Eurostat cautions that the voluntary pre-2021 history and short series limit full seasonal adjustment; further adjustment may occur as longer series become available.
- Since February 2023, monthly registrations/bankruptcy declarations are also released, but monthly collection is voluntary. Do not silently splice monthly and quarterly data.

## Ingestion decision

1. Do not ingest quarterly indices as absolute counts.
2. Do not infer the Romanian absolute count from index 2015=100.
3. Do not treat the metadata's 100% coverage of the defined statistical population as coverage of Economic Radar's fixed nominal basket.
4. Do not treat quarterly bankruptcies as all insolvencies or developer insolvencies.
5. The annual 2015–2024 absolute file is a candidate for annual-only descriptive validation after direct inspection of Romania's row and country note; it cannot satisfy a monthly/quarterly absolute history gate.
6. Record reference period, publication date, dataset update date, retrieval timestamp, unit, adjustment and flags independently.
7. No historical point-in-time vintage can be reconstructed from today's latest-version API response alone.

## Gate result

No numeric row was ingested in this checkpoint. No missing quarter was filled. No coverage numerator, score, weight or eligibility flag was increased. The nominal fixed-basket coverage threshold remains **75%**, for current and historical calculations. V3.2 and public site behavior remain untouched.

The next concrete source operation is to retrieve the actual annual absolute workbook/file linked by Eurostat, inspect the Romania row and its methodological note, checksum the downloaded original, and reconcile annual totals against any accessible quarterly absolute observations. If that linked file cannot be fetched, retain the blocker and do not substitute the index series.
