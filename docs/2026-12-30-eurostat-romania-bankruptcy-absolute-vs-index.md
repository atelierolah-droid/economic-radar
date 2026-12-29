# V5.6 — Eurostat/INS absolute bankruptcy series: dissemination qualification

Inspection date: 2026-12-30
Target branch: stress-v4-validation
Scope: Romanian national legal-unit bankruptcies; no developer-only substitution.

## Current official evidence

### Romanian national metadata

Eurostat national reference metadata for Romania identifies INS as compiling agency and the National Trade Register as the administrative source. Quarterly Business Demography observations are collected as absolute numbers of legal units. A bankruptcy is a legal unit that has started the procedure of being declared bankrupt by a court declaration. The population covers market legal units in NACE Rev. 2 sections B–N and P–R and divisions S95/S96, subject to the stated exclusions. INS reports full population coverage for that defined population, quarterly transmission to Eurostat within 40 calendar days, and data availability from 2015. Metadata last updated 2026-06-08.

Official metadata:
https://ec.europa.eu/eurostat/cache/metadata/EN/sts_tot_rb_esms_ro.htm

The metadata's 100% population coverage is not proof that this repository has recovered every quarter, nor does it extend the series before 2015.

### Public quarterly Eurostat dataset is an index, not an absolute count

The currently disseminated quarterly dataset is `sts_rb_q`:
https://ec.europa.eu/eurostat/databrowser/view/sts_rb_q/default/table

Last data update observed: 2026-12-11 10:00.
Coverage shown by Eurostat: 2015-Q1 to 2026-Q3.
The dataset's published measures are indices and percentage changes. Its dimensions include bankruptcy declarations, NACE Rev. 2, seasonal/calendar adjustment and unit/base-year choices (including index bases 2015=100 and 2021=100). These are not raw absolute counts and must not be reverse-engineered into counts.

Dataset information:
https://ec.europa.eu/eurostat/databrowser/view/sts_rb_q/default/table

### Annual absolute bankruptcy file

Eurostat Statistics Explained states that annual absolute bankruptcies are calculated by summing the four quarterly absolute values transmitted by countries. Only country totals are published, without NACE breakdowns; the accompanying file includes national definition, legal forms and source notes. The annual file covers 2015–2024 and was updated in February 2026.

Official explanatory publication:
https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Quarterly_registrations_of_new_businesses_and_declarations_of_bankruptcies_-_statistics

A cached official PDF of the publication is available:
https://ec.europa.eu/eurostat/statistics-explained/SEPDF/cache/90576.pdf

The HTML Statistics Explained service returned a temporary-unavailability notice on 2026-12-30 (service notice says 23 December to 4 January). The PDF remains discoverable. This is a page-service outage, not proof that the underlying data file is unavailable.

## Retrieval result and blocker

This run confirmed the metadata, the public index dataset, and the annual absolute-data publication. It did **not** recover the actual Romania annual absolute numeric row or a complete quarterly absolute file. The public dataset `sts_rb_q` cannot be used as a substitute because it contains indices/percentage changes.

The annual absolute file's numeric payload still needs extraction from the official linked file or a separate official INS/ONRC delivery. Do not copy EU aggregates, infer Romania counts from indices, or infer missing quarters from annual totals.

## Method and eligibility rules

- Statistical unit: legal unit, not enterprise death.
- Event: start of bankruptcy declaration procedure by court declaration; not synonymous with all insolvency proceedings, liquidation, dissolution, or cessation of activity.
- Unit: number of legal units for absolute observations.
- Frequency: quarterly; annual values are sums of four quarters.
- Seasonal adjustment: do not apply seasonal adjustment to absolute counts unless the exact official series metadata identifies a corresponding adjusted measure. Do not mix adjusted indices with counts.
- Population: Romanian market legal units in the NACE scope above, including the national metadata's stated exclusions.
- First reference period: 2015-Q1.
- Revisions: Romanian metadata says data are usually not revised; methodological changes can trigger revisions. Preserve retrieval snapshots and source dates.
- Provenance: source institution INS; administrative source National Trade Register; Eurostat dissemination.
- Publication date, reference period and retrieval/download timestamp must be stored separately. No download timestamp is asserted in this checkpoint.
- No values are admitted to the fixed basket until the official absolute row is recovered, parsed, independently reconciled and tested.

## Next action

Retrieve the official annual absolute file linked by the Eurostat publication and extract the Romania row together with its national methodological note. Then reconcile annual sums against four quarterly absolute observations where those are available. If the file itself cannot be fetched from the official source, document the exact HTTP/access failure and request the national INS/ONRC aggregate delivery. Do not substitute developers or the `sts_rb_q` index.

## Scoring and release guardrails

No observation is added by this checkpoint. No coverage numerator changes. Keep the 75% nominal fixed-basket threshold unchanged for current and historical coverage. Keep V3.2 and existing site behaviour unchanged. No promotion to main or Pages is authorized by this source-discovery note.
