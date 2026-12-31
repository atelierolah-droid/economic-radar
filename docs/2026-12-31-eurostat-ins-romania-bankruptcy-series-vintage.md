# Eurostat / INS Romania bankruptcy series — 2026-12-31 source reconciliation

Checked: 2026-12-31
Branch: stress-v4-validation
Scope: V5.6 source boundary; no values imported and no score/basket change.

## Newly verified Eurostat dataset vintage

Eurostat dataset `sts_rb_q` (Business registration and bankruptcy index by NACE Rev. 2 activity — quarterly data) reports:
- last data update: 11 December 2026 10:00;
- reference coverage: 2015-Q1 to 2026-Q3;
- quarterly frequency;
- index and percentage-change measures, with seasonal/calendar adjustment variants;
- latest Q3 2026 coverage in the dataset browser.

Dataset: https://ec.europa.eu/eurostat/databrowser/view/sts_rb_q/default/table

This dataset is not itself a quarterly absolute-count table. Do not copy its index values into an absolute-proceedings or legal-unit-count series. Keep the unit code and seasonal-adjustment dimension explicit in any future API extraction.

## Romanian national metadata

Eurostat national reference metadata for Romania (INS), last updated 8 June 2026, states:
- underlying quarterly business-demography source values are absolute counts;
- source: National Trade Register and Statistical Business Register;
- statistical unit: legal unit registered for predominantly market activity in Romania;
- reference period: quarter;
- measure: number of registrations / legal units beginning bankruptcy-declaration procedures by court declaration;
- national population coverage: all market legal units in NACE B-S, excluding section O and division S94, including sole proprietors;
- absolute values are transmitted to Eurostat by SDMX within 40 calendar days after quarter-end;
- the published index series and national absolute source observations are distinct products.

Metadata: https://ec.europa.eu/eurostat/cache/metadata/en/sts_tot_rb_esms_ro.htm

The metadata's stated 100% population coverage is a property of the national register-based statistical population. It is not Economic Radar's fixed-basket nominal coverage and must never be reported as satisfying the project's 75% gate.

## Annual absolute bankruptcy file

Eurostat's annual absolute bankruptcy file covers 2015–2024 and is calculated as the sum of the four transmitted quarterly absolute values. It provides national totals without NACE breakdowns. It must not be mixed with the quarterly index series or annual business-demography enterprise deaths.

Methodology: https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Quarterly_registrations_of_new_businesses_and_declarations_of_bankruptcies_-_statistics

## Definition and comparability

Quarterly bankruptcies count legal units that started the procedure of being declared bankrupt by court declaration during the reference quarter. This is not equivalent to:
- all ONRC insolvency proceedings opened;
- all proceedings labelled as bankruptcy by ONRC;
- enterprise deaths in annual business demography;
- developer-only insolvencies.

Quarterly data before 2021 were voluntary transmissions; from Q1 2021 the EBS collection is mandatory. The annual absolute file starts in 2015. The Eurostat explanatory article says monthly registrations/bankruptcy declarations have been voluntary since February 2023; do not treat these as a mandatory complete monthly national series.

## Release / vintage controls

Dataset last-update timestamp (11 December 2026 10:00), reference quarter (up to 2026-Q3), national metadata certification/update date (8 June 2026), and any future download timestamp must be stored separately. Observation flags (provisional, estimated, imputed, low reliability) and special missing values must be preserved, not converted to zero.

## Integration decision

No new numeric observations were added in this documentation commit. Before V5.6 can be admitted to the stress engine, retrieve the Romanian quarterly absolute SDMX source values (not only the published index), preserve flags and revisions, reconcile their sum to the annual absolute file for 2015–2024, and test the quarterly definition and release vintage. ONRC proceedings remain a separate administrative series and must not substitute for the Eurostat/INS legal-unit bankruptcy measure.

No change to V3.2, nominal weights, fixed-basket membership, 75% current/historical gates, score, main, or GitHub Pages.
