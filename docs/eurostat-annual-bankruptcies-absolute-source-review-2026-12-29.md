# Eurostat annual bankruptcies in absolute figures — source review

Audit date: 2026-12-29
Repository branch: `stress-v4-validation`
Verified parent HEAD: `d2fa7778af6cbd3d048f633a0fbe29a4c2cbda8e`
Scope: Romania national bankruptcies comparator for V5.6. This is not a replacement for ONRC monthly insolvency openings.

## New source route identified

Eurostat's Statistics Explained article, released 2026-08-17, explicitly documents an annual bankruptcies-in-absolute-figures file covering 2015–2024. Eurostat states that annual values are calculated as the sum of the four quarterly absolute values transmitted by participating countries; only the national total is published, without NACE breakdown. The same file includes country-specific methodological notes, legal forms included, and source information.

Article:
https://ec.europa.eu/eurostat/statistics-explained/index.php?stable=1&title=Quarterly_registrations_of_new_businesses_and_declarations_of_bankruptcies_-_statistics

PDF snapshot:
https://ec.europa.eu/eurostat/statistics-explained/SEPDF/cache/90576.pdf

The article identifies the source file as “Annual bankruptcies 2015-2024” and says these annual absolute figures were updated in February 2026. This is a materially different source route from the `sts_rb_q` and `sts_rb_m` disseminated index datasets.

## Definition and comparability

- Unit: legal units that started a bankruptcy procedure following a court declaration during the reference quarter; annual absolute total is the sum of four quarterly absolute values.
- Frequency: annual in the separate absolute-value file; underlying source observations are quarterly.
- Geography: national totals for countries agreeing to publication.
- Sector: no NACE breakdown in the annual absolute file.
- Population: legal units; not necessarily unique natural persons or unique enterprise groups.
- Event: start of a bankruptcy procedure, not necessarily cessation or enterprise death.
- Legal forms included and country-specific definition must be read from the file's methodological notes before Romania can be qualified.
- The annual bankruptcy series is not the same as all insolvency procedure openings reported by ONRC. It must not be added to ONRC insolvency totals or treated as a direct replacement without a documented legal/event bridge.
- Quarterly bankruptcy declarations and annual enterprise deaths are conceptually different; Eurostat explicitly warns against direct comparison.

## Transmission and seasonal treatment

Eurostat states that quarterly absolute values are transmitted by countries. For Romania, the national metadata says the source is the Trade Register and Statistical Business Register, full coverage of market legal units in NACE B–S excluding O and division S94, including sole proprietors, and transmission within T+40 calendar days. The published short-term datasets are indices, not absolute levels.

Romania national metadata:
https://ec.europa.eu/eurostat/cache/metadata/en/sts_tot_rb_esms_ro.htm

The index dataset `sts_rb_q` is quarterly and offers seasonal/calendar-adjusted indices (base 2015=100 or 2021=100 depending on selection). It must not be confused with the annual absolute-value file. No seasonal adjustment should be applied to the annual absolute sums.

## Release and vintage limits

- Article release date: 2026-08-17.
- Annual absolute file coverage: 2015–2024.
- File update stated by Eurostat: February 2026.
- Quarterly bankruptcies became mandatory under the EBS Regulation from Q1 2021; earlier quarterly data were voluntary.
- Monthly bankruptcy data have been collected/transmitted voluntarily since February 2023.
- Eurostat's Statistics Explained service returned a temporary-unavailability notice during this audit, stating it would be unavailable from 2026-12-23 through 2027-01-04.
- The article search index exposed the existence and methodology of the annual file, but the file's direct download URL and Romania's exact row were not retrievable in this run. No annual Romanian value is transcribed or inferred here.
- The annual file's publication/update date is distinct from any future download timestamp. Do not invent a download date or historical per-quarter vintage.

## Ingestion decision

This is a new, qualified retrieval path for national annual bankruptcies, not yet a numeric observation. Keep it outside the monthly fixed-basket numerator and outside point-in-time backtests. Do not combine with the ONRC 2010–2011 Law 85/2006 monthly table or the 2024–September 2026 attributed ONRC director statement.

Before any adapter ingestion, retrieve the actual annual file, confirm that Romania is included, inspect its country-specific legal-form and definition notes, capture exact 2015–2024 values and flags, and compare the four-quarter sums with the underlying Eurostat absolute quarterly records if available. Preserve the Eurostat release/update date and the actual retrieval timestamp separately.

No score, weight, domain, V3.2 behaviour, 75% threshold, main branch, or Pages deployment is changed by this source review.
