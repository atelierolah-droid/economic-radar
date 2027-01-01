# V5.6 — Romania ONRC/INS bankruptcy-series source boundary (2027-01-01)

## Official national metadata

Primary metadata source: Eurostat National Reference Metadata (ESMS), Romania, dataset family `sts_tot_rb`, compiled by INS (National Institute of Statistics).

- Metadata last certified/posted/updated: 2026-06-08.
- Source data: National Trade Register (Registrul Comerțului).
- Statistical unit: legal unit registered for predominantly market activity in Romania.
- Population: all market legal units, including sole proprietors, in NACE Rev. 2 sections B–S, excluding section O and division 94.
- Bankruptcy concept: legal units that started the procedure of being declared bankrupt by issuance of a court declaration.
- Unit: number of legal units; reference period: quarter.
- Dissemination frequency: quarterly; national preparation/transmission target: within 40 days after quarter end.
- Metadata states 100% coverage for the defined population because the Trade Register is used.
- Metadata states data series are available from 2015 and no major methodological changes were made.

Official source: https://ec.europa.eu/eurostat/cache/metadata/EN/sts_tot_rb_esms_ro.htm

## Critical distinction: absolute counts versus disseminated indices

The national metadata describes absolute numbers collected from the Trade Register and transmitted to Eurostat through SDMX. The principal Eurostat dissemination datasets include indices of registrations and bankruptcy declarations. Do not treat an index as an absolute national count, do not invert an index into a count without a documented base and source count, and do not infer missing ONRC monthly counts from the index.

The Eurostat quarterly dataset `sts_rb_q` displays quarterly registrations and bankruptcy-declaration index series. The current browser view includes Romania through 2026-Q3, but the displayed index is not an absolute count.

Dataset: https://ec.europa.eu/eurostat/databrowser/view/sts_rb_q/default/table?lang=en

## Definition boundary

A quarterly bankruptcy declaration is not equivalent to an annual enterprise death:
- quarterly bankruptcies count legal units beginning a court-declared bankruptcy procedure;
- annual business-demography deaths count enterprises whose production factors have been dissolved;
- a bankruptcy procedure does not necessarily mean immediate cessation or eventual enterprise death;
- legal units and enterprises are different statistical units.

Eurostat explicitly warns against direct comparison of quarterly bankruptcies with annual enterprise deaths.

Methodological explanation: https://ec.europa.eu/eurostat/statistics-explained/index.php?stable=1&title=Quarterly_registrations_of_new_businesses_and_declarations_of_bankruptcies_-_statistics

## Time coverage and revisions

Eurostat's explanatory material states:
- quarterly data before 2021 were based on voluntary transmissions;
- from Q1 2021, collection is mandatory under European Business Statistics legislation (with stated country/indicator derogations);
- annual absolute bankruptcy data are sums of the four transmitted quarters and are published only for countries agreeing to dissemination;
- monthly registrations/bankruptcy declarations have been voluntary since February 2023.

These are collection/transmission regime distinctions. Do not assume they imply a Romanian numerical break without country-specific evidence. Preserve observation flags (provisional, estimated, imputed, low reliability) where supplied. The quarterly reference period is distinct from the date data were published or downloaded.

## Implementation and eligibility decision

This source confirms the national statistical definition and the existence of an absolute-count collection at INS/Trade Register level. It does **not** provide a verified, complete Romanian monthly absolute-count file for ONRC insolvencies/failures, nor a row-level publication-vintage archive for such a series.

Therefore:
- do not populate missing monthly ONRC counts from Eurostat indices;
- do not substitute developer insolvencies or developer registrations for national all-sector bankruptcies;
- do not merge quarterly legal-unit bankruptcies with annual enterprise deaths;
- do not mark point-in-time eligibility without dated release evidence;
- keep the ONRC series outside the production score until national absolute observations, exact definitions, coverage, and vintage evidence are reconciled.

## Provenance fields required for future observations

Each imported row must retain: source institution, source URL or file identifier, indicator definition, legal/statistical unit, NACE population, value, unit, reference quarter, frequency, seasonal-adjustment status, publication date, download date (only when actually captured), revision/vintage identifier, observation flag, and any methodological regime identifier.

No numeric observations are added by this document.

## Coverage interpretation guardrail (verified 2027-01-01)

The metadata statement that coverage is 100% refers only to the defined Romanian quarterly QBD population (market legal units in NACE Rev. 2 B-S with the stated exclusions) and to the national Trade Register collection. It is not evidence that the Economic Radar's separate fixed 20-indicator basket has 100% current or historical availability. It must not be used as numerator or denominator for the Radar's 75% nominal-basket gate.

The quarterly absolute-count collection, the Eurostat disseminated index series, annual enterprise-demography deaths, and any developer-only insolvency series remain four distinct statistical objects. They cannot be substituted for one another. The Radar's 75% gate must be calculated from its own fixed manifest, with indicator-level eligible observations, reference periods, release dates, and historical windows.

The metadata was last updated 2026-06-08. That is a metadata publication/update date, not the observation download date and not the release date of every quarterly value. No download timestamp is asserted here.


## Additional classification boundary: annual business demography from reference year 2025

Eurostat's current business-demography information states that data from reference year 2025 are collected under NACE Rev. 2.1. This applies to the annual business-demography collection (enterprise births, deaths, survivals and related rates). It must not be silently treated as a continuation of the quarterly Trade Register bankruptcy-declaration series documented above, which has its own legal-unit definition and NACE Rev. 2 population description.

For any future annual enterprise-death comparator, retain the classification version per reference year and record any official correspondence/bridge used between NACE Rev. 2 and NACE Rev. 2.1. Do not recode historical observations without a documented official bridge and do not use annual enterprise deaths to fill quarterly bankruptcy-declaration gaps.

The Eurostat information page was checked on 2027-01-01; it states the NACE Rev. 2.1 collection from reference year 2025. This is a classification regime fact, not a publication or download date for individual observations:
https://ec.europa.eu/eurostat/web/business-demography/information-data

No numeric observations or coverage claims are added by this section.
