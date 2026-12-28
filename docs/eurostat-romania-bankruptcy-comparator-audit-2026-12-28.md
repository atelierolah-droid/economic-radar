# Eurostat Romania bankruptcies — usable comparator, not ONRC raw-count replacement

Audit date: 2026-12-28
Branch: stress-v4-validation
Priority: V5.6 source recovery and V5.11 cross-check.

## Romania national metadata: quarterly absolute counts

Eurostat's Romania national reference metadata for `sts_tot_rb` states:
- compiling agency: National Institute of Statistics (INS/NIS Romania);
- source data: National Trade Register and Statistical Business Register;
- frequency: quarterly;
- reference period: quarter;
- unit: number of registrations and bankruptcies (absolute counts);
- time coverage: from 2015-Q3;
- bankruptcies: legal units that have started the procedure of being declared bankrupt by issuing a court declaration;
- population: market legal units, including sole proprietors, in NACE Rev. 2 sections B-S, excluding section O and division 94;
- transmission: within 40 calendar days after quarter end;
- metadata last update: 2026-06-08.

Official metadata:
https://ec.europa.eu/eurostat/cache/metadata/EN/sts_tot_rb_esms_ro.htm

This is a potentially useful national quarterly comparator sourced from the Trade Register and SBR. It is not the same as a monthly count of newly opened insolvency proceedings unless the event definition and national reporting are proven equivalent. It must not be used to fill monthly ONRC gaps or be summed into a different series without validating overlap, revisions and perimeter.

## Eurostat monthly dataset: latest update and important unit restriction

Dataset `sts_rb_m` was checked on 2026-12-28:
- latest dataset update displayed: 2026-12-23 10:00;
- reference coverage: 2015-01 to 2026-11;
- 202,763 cells;
- monthly transmissions are voluntary;
- bankruptcy declarations are expressed as indices and percentage changes, not necessarily absolute national counts;
- the data browser view uses unit Index, 2021=100, frequency Monthly, NACE Rev. 2 aggregate B-S_X_O_S94 and seasonal/calendar adjustment SCA.

Official dataset:
https://ec.europa.eu/eurostat/databrowser/view/sts_rb_m/default/table

The index must not be mistaken for a count. It cannot be directly added to ONRC counts or substituted into a fixed basket defined in absolute event counts. Any seasonal/calendar-adjusted index must remain separate from unadjusted counts.

## Quarterly Eurostat series

Dataset `sts_rb_q` was checked on 2026-12-28:
- latest update displayed: 2026-12-11 10:00;
- coverage: 2015-Q1 to 2026-Q3;
- the displayed custom view uses bankruptcy declarations, seasonal/calendar adjustment, and index 2015=100.

Official dataset:
https://ec.europa.eu/eurostat/databrowser/view/sts_rb_q/default/table

Eurostat's explanatory methodology says quarterly bankruptcy declarations count legal units entering a court-declared bankruptcy procedure; this may be provisional and does not necessarily mean cessation. This differs from annual enterprise deaths and from generic dissolution, deregistration, liquidation or ONRC insolvency case counts.

Methodology:
https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Quarterly_registrations_of_new_businesses_and_declarations_of_bankruptcies_-_statistics

## Revision, seasonality and point-in-time rules

- Keep raw national quarterly absolute values distinct from monthly and quarterly indices.
- Preserve Eurostat observation flags (provisional, estimated, imputed, low reliability) and dataset extraction timestamp.
- Preserve reference quarter separately from release/transmission date; T+40 is a stated transmission deadline, not proof of the actual first-publication date.
- Monthly transmissions are voluntary and may be revised; do not assume complete coverage or stable vintage.
- Do not infer a seasonal adjustment for absolute quarterly national counts; record the exact Eurostat `s_adj` dimension for index observations.
- Do not compare Eurostat index levels directly with ONRC raw monthly counts or the ONRC revision-sensitive 2011 annual totals.
- Do not substitute this broad NACE B-S legal-unit perimeter for developer-only series or narrow firm subsets.

## Decision for Economic Radar

This discovery provides a credible path for a separate V5.6/V5.11 quarterly cross-check from 2015-Q3 onward, subject to retrieving Romania's actual absolute quarterly observations, flags and vintages from Eurostat's API. It does not repair the missing ONRC December 2011 primary vintage, does not create monthly raw counts, and adds zero eligible monthly observations to the existing ONRC fixed-basket series.

Keep the ONRC monthly archive gap explicit. Keep engine eligibility false until source-level reconciliation and fixed nominal coverage are independently demonstrated. The 75% current and historical nominal coverage threshold is unchanged. No V3.2 behavior, weights, main or Pages are changed.

## Point-in-time limitation confirmed from Eurostat API policy

Eurostat's official API documentation states that the database exposes the latest dataset version and does not provide versioning or documentation of past dataset versions. The statistics API is suitable for current automated retrieval, but a current API response cannot reconstruct the first-published value for each historical quarter.

Official API documentation checked on 2026-12-28:
https://ec.europa.eu/eurostat/en/web/user-guides/data-browser/api-data-access/api-introduction
https://ec.europa.eu/eurostat/data/web-services

Consequences:
- Store the exact retrieval timestamp and response metadata for every future extraction.
- Do not label the current latest-value series as point-in-time or vintage-complete.
- Do not backfill historical release dates from the T+40 transmission deadline; it is a deadline, not an observed publication timestamp.
- A valid point-in-time backtest requires archived releases, INS release records, or another independently timestamped first-publication source. Until obtained, set point-in-time eligibility to false for this comparator.
- The monthly and quarterly index datasets remain indices (not absolute counts). The national quarterly absolute-value transmission described in INS metadata is a distinct statistical product and must be retrieved and validated separately before use.

No observation values were added in this amendment. No ONRC monthly gaps were filled, no fixed-basket weights changed, and the 75% current and historical nominal coverage gates remain unchanged.
