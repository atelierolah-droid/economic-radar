# V5.6 — Eurostat publication-vintage cross-check (2027-01-01)

Target branch: `stress-v4-validation`
Baseline checked before this change: `1ad3ea8f5c00b4d58c3590bcf963fc851d9d8644`

## New release-boundary finding

The Eurostat Statistics Explained article "Quarterly registrations of new businesses and declarations of bankruptcies" states:
- article release date: 2026-08-17;
- planned next update: 2027-02-17;
- article narrative and charts cover through 2026 Q2;
- annual absolute bankruptcies file covers 2015–2024 and was updated in February 2026.

The Eurostat reference-database view for `sts_rb_q` separately reports a dataset update on 2026-12-11 and coverage through 2026 Q3. Therefore, the article's Q2 narrative endpoint must not be mistaken for the database's latest reference quarter. Neither endpoint proves that quarterly absolute counts have been downloaded into this repository.

## Metric and adjustment boundary

The `sts_rb_q` dissemination product contains indices (base 2015=100 in the cited view) and percentage changes, including seasonally/calendar-adjusted variants. It is not an absolute count series. Do not invert the index or reconstruct counts from it.

The Eurostat article says annual absolute bankruptcies are the sum of four quarterly absolute observations transmitted by countries; only national totals are published, without NACE breakdowns. The annual file's country notes carry definition, legal-form and source information. Annual absolute totals cannot reconstruct quarter-level counts.

The article also distinguishes quarterly bankruptcy declarations (legal units entering a court-declared bankruptcy procedure, often provisional) from annual enterprise deaths. They are not interchangeable. No developer-only, construction-only, general insolvency filing, liquidation or deregistration series may substitute for this population.

## Provenance and retrieval status

- Romanian national metadata: last updated 2026-06-08; INS; quarterly absolute values; number of legal units; source Trade Register; e-DAMIS/SDMX transmission within 40 calendar days; stated national coverage begins 2015 Q3.
- Eurostat article: released 2026-08-17; planned update 2027-02-17.
- Eurostat database view: update timestamp 2026-12-11; coverage through 2026 Q3.
- Annual absolute file: update stated as February 2026; years 2015–2024.
- This audit: 2027-01-01.
- Actual annual file bytes, Romania row, country note, checksum and download timestamp: not retrieved/verified in this run.

Eurostat Statistics Explained currently displays a service-unavailability notice for 2026-12-23 through 2027-01-04. Search-indexed article content was available, but direct page retrieval was unavailable on 2027-01-01. This is a temporary access limitation, not evidence that the underlying dataset is unavailable.

## Eligibility

No numeric observation is added. Do not treat metadata's 100% population coverage as local time-series coverage. Keep the indicator outside the score until the Romanian annual absolute value and country note are extracted and the quarterly absolute series is obtained and reconciled, with missing periods and revision/vintage status recorded.

The fixed nominal coverage threshold remains 75%; no threshold, weights, V3.2 behaviour or production publication is changed.
