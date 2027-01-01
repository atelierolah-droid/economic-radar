# V5.6 — Eurostat/INS bankruptcy series: release and population boundary

Audit date: 2027-01-01
Target branch: stress-v4-validation
Baseline: 7f825396388c86e5d45b9d6322c17b208f3ad4e7

## Verified national metadata

Eurostat's Romanian national reference metadata for `sts_tot_rb` (compiled by INS; metadata last updated 2026-06-08) states:

- Quarterly business demography covers registrations and bankruptcies of legal units.
- The national source is the National Trade Register; INS collects quarterly data under an agreement with the Trade Register.
- Absolute values are transmitted to Eurostat by e-DAMIS/SDMX within 40 calendar days after quarter-end.
- Unit: number of registrations and bankruptcies; reference period: quarter.
- Bankruptcies mean legal units that have started the procedure of being declared bankrupt by a court declaration. This is not a synonym for all insolvency proceedings, liquidation, deregistration, or business deaths.
- Romanian population coverage includes market legal units (including sole proprietors) in NACE Rev. 2 sections B–S, excluding O and division 94; the metadata also specifies S95 and S96 coverage.
- Coverage begins in 2015 Q3. The metadata states no major methodological changes and that QBD data are usually not revised; major methodological changes can lead to revisions.

Official source: https://ec.europa.eu/eurostat/cache/metadata/en/sts_tot_rb_esms_ro.htm

## Dissemination products are not interchangeable

1. `sts_rb_q` is an index dataset (and percentage changes), not a direct count series. Do not convert an index to an absolute number.
2. Eurostat's annual absolute bankruptcies file covers 2015–2024 and sums the four quarterly absolute observations transmitted by countries. It publishes only the national total per country, without NACE breakdowns; the accompanying table includes country definitions, legal forms, and source notes. Eurostat says these figures were updated in February 2026.
3. Eurostat's quarterly article describes mandatory quarterly transmissions from 2021 Q1 onward; pre-2021 observations were voluntary. This matters for cross-country completeness, but does not negate INS's national metadata that Romania has transmitted absolute values since its national series begins in 2015 Q3.

Official sources:
- https://ec.europa.eu/eurostat/statistics-explained/index.php?stable=1&title=Quarterly_registrations_of_new_businesses_and_declarations_of_bankruptcies_-_statistics
- https://ec.europa.eu/eurostat/statistics-explained/SEPDF/cache/90576.pdf

## Eligibility decision

No new numeric observation is added by this documentation change. Do not substitute developers, construction companies, insolvency proceedings, or business deaths for the legal-unit bankruptcy declaration series. Do not infer quarterly counts from indices or annual totals. Do not claim a complete quarterly numeric history until the Romanian absolute values and annual country notes are actually retrieved and reconciled.

The 75% fixed nominal coverage threshold remains unchanged. This source is not score-eligible merely because the metadata reports 100% population coverage: population coverage and locally retrieved time-series coverage are different measures.

## Publication and download provenance

- Metadata last updated: 2026-06-08.
- Annual absolute file update stated by Eurostat: February 2026.
- Statistics Explained article date: 2026-08-17.
- Repository audit date: 2027-01-01.
- Actual file download timestamp and file checksum: not established in this audit; do not populate either field.

## Next admissible retrieval

Retrieve the Eurostat annual absolute file and the country-methodology sheet, extract Romania's row and exact definition/legal forms, record the downloaded file's checksum and retrieval timestamp separately from the publication/update date, then reconcile annual sums against quarterly absolute observations if accessible. Keep all values outside the engine until the quarterly sequence, missing periods, revision status, and vintage policy are verified.
