# V5.6 — Eurostat annual absolute bankruptcies: access and definition boundary

**Audit date:** 2027-01-01  
**Branch:** `stress-v4-validation`  
**Audited HEAD before this document:** `e569436fcc1fed6edf120a14860fb1a1b4f4d82f`

## Finding

The Romanian national metadata confirms that quarterly business-demography source observations are collected as **absolute numbers** from the Trade Register and Statistical Business Register, with quarterly transmission to Eurostat through e-DAMIS/SDMX within 40 calendar days after the reference quarter. The unit is a market legal unit registered in Romania; bankruptcy means a legal unit that has started the procedure of being declared bankrupt by court declaration. Coverage is stated as 100% of the defined market-legal-unit population. The metadata page was last updated 8 June 2026.

Official national metadata:  
https://ec.europa.eu/eurostat/cache/metadata/EN/sts_tot_rb_esms_ro.htm

The public quarterly dataset `sts_rb_q` is **not an absolute-count series**. It disseminates indices and percentage changes. The currently published series includes Romania and is dimensioned by indicator, NACE, seasonal adjustment and index unit. The V5.18.0 workflow intentionally queries `BKRT`, `SCA`, `I15` (2015=100) and labels the result diagnostic-only, with `engineEligible=false` and `coverageAdded=0`. It must not be converted to counts.

Official dataset:  
https://ec.europa.eu/eurostat/databrowser/view/sts_rb_q/default/table

A separate Eurostat annual absolute-bankruptcies product is explicitly described in the Statistics Explained publication released **17 August 2026**, with data updated in February 2026. Annual values are the sum of the four quarterly absolute submissions, one total per country and no NACE breakdown. The publication says the downloadable file also contains country-specific definitions, included legal forms and national source information. The article page is temporarily unavailable from 23 December through 4 January; its cached official PDF is accessible and confirms the existence and methodology of this annual product, but the retrieved PDF text does not expose the Romania row or the linked data-file URL.

Official publication and cached PDF:  
https://ec.europa.eu/eurostat/statistics-explained/index.php?stable=1&title=Quarterly_registrations_of_new_businesses_and_declarations_of_bankruptcies_-_statistics  
https://ec.europa.eu/eurostat/statistics-explained/SEPDF/cache/90576.pdf

## Important comparability boundary

- Quarterly bankruptcy declarations count **legal units** beginning a court-declared bankruptcy procedure; the declaration may be provisional and does not necessarily mean activity has ceased.
- Annual enterprise deaths are a different statistical concept, based on the enterprise unit and dissolution of production factors. They must not be substituted for bankruptcies.
- National absolute counts are not directly aggregated by Eurostat because national legal systems, administrative practices and economic structures differ.
- The annual absolute product is national total only; it has no NACE breakdown.
- Quarterly indices use a base-year average and are intended to improve comparability; they cannot be reverse-engineered into national counts from the index alone.
- Quarterly data before 2021 were voluntary transmissions; from Q1 2021 they became mandatory under the EBS Regulation (subject to the stated Ireland derogation). This is a transmission-regime boundary, not evidence by itself of a Romanian definition break.

## Retrieval status

| Item | Status |
|---|---|
| Romanian official metadata | Retrieved; metadata last updated 2026-06-08 |
| Quarterly public index `sts_rb_q` | Retrieved; index only |
| Separate annual absolute product 2015–2024 | Existence and methodology confirmed |
| Romania annual absolute numeric row and legal-form notes | Not yet retrieved in this run |
| Annual file URL / direct attachment | Not exposed by the accessible cached PDF text; article page temporarily unavailable |
| Point-in-time vintages | Not established |
| Engine eligibility / coverage contribution | **False / 0** |

Do not populate the production insolvency/failure series from the index, EU aggregates, chart approximations, developers, or enterprise-death data. Resume only by retrieving the exact annual absolute file or an official INS/ONRC numeric extract, then verify Romania's row and the accompanying legal-form/source notes.

## GitHub Actions evidence inspected

At the audited HEAD, six push workflows completed successfully:
- BNR live reconciliation: 7/7 tests, then live API check reporting 49 quarterly numeric observations, 27 explicit unavailable cells, 2014-Q3–2026-Q3, no monthly or point-in-time eligibility.
- Stress V4: 46/46 tests.
- Coverage: 9/9 tests. These validate the manifest and fixed-weight protections; they do **not** certify the 75% real-data coverage gate.
- ONRC archive: 2010 has 12 monthly observations totaling 21,692; 2011 has 23 observations with December missing and partial-year total 17,829; point-in-time remains ineligible.
- ANCPI archive: 18 observations across nine years; monthly and point-in-time imports remain empty; engine eligibility false.
- BNR archive integrity: legacy, quarterly, corporate and report-snapshot tests passed.

The six workflow results are software/source checks only. They do not establish V6.0 readiness or permit publication to main/Pages.

## Release hold

Keep the nominal fixed basket and 75% current-and-historical coverage threshold unchanged. Keep this Eurostat index diagnostic-only. Do not merge to `main`, publish Pages, or alter V3.2 based on this evidence.


## Additional metadata verification — 2027-01-01

The Romanian Eurostat reference metadata was reopened and checked at section level on 2027-01-01. It confirms the distinction more precisely:

- Sections 3.1, 3.9, 4 and 18.5: national source observations are collected as absolute values; the unit is a count of registrations/bankruptcies; reference period is quarterly; no base period applies to the absolute transmission; absolute values are sent through e-DAMIS/SDMX using ESTAT+BCS+1.0.
- Sections 10.1–10.6: no national news release, publication, online database, microdata access or methodology documentation is listed in this metadata. Dissemination is described as transmission to Eurostat for European aggregates and national release.
- Sections 17.1–17.2: revisions follow the INS revision policy; routine QBD data are usually not revised, with revisions possible after major methodological changes. The same policy applies nationally and to Eurostat transmissions.
- Sections 15.1–15.2: metadata states geographical comparability under the EBS requirements and availability from 2015, with no major methodological changes reported.
- Sections 3.5–3.6: the unit is a market legal unit, including sole proprietors, in NACE B–S excluding O and division 94; this is not equivalent to the company-only ONRC insolvency headline series.

This confirms that the absolute quarterly values exist in the national-to-Eurostat transmission, but does not establish that the exact Romanian quarterly count file is publicly retrievable from the currently accessible sts_rb_q dataset. The latter remains index/percentage-change dissemination. The annual absolute product remains the next public retrieval target; until the Romania row and its country notes are downloaded, V5.6 engine eligibility and coverage contribution remain false/zero.

The metadata page's publication/last-update date is 2026-06-08. This is distinct from the 2027-01-01 access/retrieval date in this audit. No observation-level release vintage has been established.
