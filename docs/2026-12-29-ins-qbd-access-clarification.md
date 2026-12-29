# INS quarterly business demography — dissemination and revision clarification

Audit date: 2026-12-29
Repository branch: stress-v4-validation
Verified branch HEAD before this commit: af93165cf86095242688745a50a472f86c5142fc

## New direct metadata finding

The current Eurostat national reference metadata for Romania (compiled by INS; last certified, posted and updated 2026-06-08) explicitly states:

- QBD source data are collected as absolute quarterly values from the National Trade Register and Statistical Business Register.
- Absolute values are transmitted to Eurostat through e-DAMIS in SDMX within 40 calendar days after quarter-end.
- Unit: number of legal units / registrations / bankruptcies.
- Bankruptcy event: a legal unit that has started the procedure of being declared bankrupt by issuance of a court declaration. This is not equivalent to every insolvency filing, company dissolution, liquidation or enterprise death.
- Statistical population: market legal units (including sole proprietors) in the stated NACE Rev. 2 coverage, excluding public administration and division 94; the metadata gives a 100% coverage rate for this defined population.
- First available reference period: 2015-Q3.
- Quarterly frequency; no seasonal adjustment is specified for the absolute transmitted values.
- INS metadata says there is no national news release, publication, online database or microdata access format for this QBD series (sections 10.1–10.4). The national source data are supplied to Eurostat for dissemination.
- Revisions are usually not made; they may occur after major methodological changes. The national revision policy applies.
- INS reports no major methodological changes over the series available from 2015.

Official source: https://ec.europa.eu/eurostat/cache/metadata/EN/sts_tot_rb_esms_ro.htm

## Why this matters for V5.6

This confirms the absolute quarterly values originate in the Trade Register, but it does not make the public Eurostat index dataset an absolute-count series. Dataset sts_rb_q is published as indices and percentage changes. It must not be inverted or rescaled to manufacture national counts.

Eurostat's separate annual absolute bankruptcies file (2015–2024) is described as the sum of four quarterly absolute values, national total only, without NACE breakdown, and accompanied by country-specific methodological notes. The Statistics Explained service is currently unavailable from 2026-12-23 through 2027-01-04, so the file itself and Romania row could not be inspected in this run.

Annual file description: https://ec.europa.eu/eurostat/statistics-explained/index.php?stable=1&title=Quarterly_registrations_of_new_businesses_and_declarations_of_bankruptcies_-_statistics

Temporary service notice: https://ec.europa.eu/eurostat/statistics-explained/index.php?stable=1&title=Quarterly_registrations_of_new_businesses_and_declarations_of_bankruptcies_-_statistics

Index dataset: https://ec.europa.eu/eurostat/databrowser/view/sts_rb_q/default/table?lang=en

## Ingestion and scoring decision

No numeric value is added by this note. No absolute count is inferred from an index. No annual total is copied without the underlying file and Romania-specific legal-form notes. Keep the Eurostat QBD series as a qualified source route, not yet an ingested numeric series.

Do not equate bankruptcy declarations with all ONRC insolvency proceedings. Do not substitute developer-only insolvencies. Keep the Eurostat annual comparator separate from ONRC monthly counts until event definitions, population, legal forms and reference periods are reconciled.

No change to the nominal fixed basket, weights, V3.2 behaviour, score, history gate, point-in-time eligibility, or 75% current and historical coverage threshold. No promotion to main and no Pages deployment.

Publication date of metadata: 2026-06-08. This is not a data download timestamp; no download timestamp is claimed.
