# V5.6 ONRC: semantic boundary and historical-source reconciliation (2026-12-31)

## Purpose

This note records a material definition boundary found while inspecting the existing ONRC historical adapters on `stress-v4-validation`. It does not promote either adapter into the Economic Radar score and does not change the fixed 75% coverage gate.

## Official ONRC records inspected

1. **2010 monthly table**: [ONRC PDF, communicated 12 January 2011](https://www.onrc.ro/documente/presa/comunicat_12_01_2011/5-L85-1.pdf).
   - The table body labels the measure as firms entering under Law 85/2006.
   - It supplies 12 monthly national totals; the adapter's sum is 21,692.
   - The document title contains a conflicting “Law 85/2009” label, while the table body repeatedly says Law 85/2006. Preserve this source-label inconsistency; do not silently normalize it.
   - The table includes CAEN Rev.1 and CAEN Rev.2 subtotals. Use the single “Total general” monthly series only; never add the two classification subtotals together.

2. **2011 monthly table**: [ONRC PDF, communicated 23 December 2011](https://www.onrc.ro/documente/presa/comunicat_23_12_2011/5-L85-1.pdf).
   - The table body again says firms entering under Law 85/2006.
   - It supplies January–November only. December is absent, not zero.
   - The existing adapter correctly exposes 11 observations and a missing December; do not annualize or impute the missing month.

## Definition boundary: ONRC insolvency-entry series is not Eurostat bankruptcy declarations

The ONRC table measures firms entering the scope of Law 85/2006, as stated in the table body. It is an administrative monthly count, in firms, and is not documented in these PDFs as a count of court declarations starting bankruptcy proceedings.

INS Romania's Eurostat metadata defines quarterly bankruptcies as legal units that have started the procedure of being declared bankrupt by issuing a court declaration. It describes a quarterly absolute-value transmission to Eurostat, sourced from the Trade Register and SBR, within 40 calendar days after quarter-end. Eurostat's annual absolute file sums the four quarterly observations and publishes only the national total.

Therefore:
- Keep the ONRC Law 85/2006 entry series separate from Eurostat/INS bankruptcy declarations.
- Do not map the ONRC series to `bankruptcies`, or use it as a numerical substitute for the Eurostat bankruptcy series.
- Do not combine monthly ONRC insolvency-entry counts and quarterly Eurostat bankruptcy declarations into one history without a documented legal-definition bridge.
- Do not infer enterprise deaths from either measure.

## Seasonal adjustment, dates and provenance

- ONRC PDFs provide monthly administrative counts; the inspected tables do not state a seasonal-adjustment procedure. Treat them as raw counts, not seasonally adjusted.
- Reference month is distinct from document publication/communication date.
- The 2010 file's communication date is 12 January 2011; the 2011 file's is 23 December 2011. These are document dates, not proof of the exact date the data were downloaded.
- The PDFs do not provide observation-level release vintages. The current adapter's `published:null` is therefore appropriate for point-in-time eligibility.
- Keep point-in-time eligibility false until a dated publication vintage can be evidenced for each observation.

## Existing implementation and validation observed

At inspected branch head `36bd8284923bf8daf33456ff264630d815d3eb78`:
- `stress_v56_onrc_history.js` contains 12 monthly observations for 2010, annual total 21,692, and marks `engineEligible:false`.
- `stress_v561_onrc_history.js` extends this by 11 observations for January–November 2011 and explicitly reports December as missing.
- The ONRC archive workflow ran assertions for 12 months / 21,692 and 23 total months / missing December 2011. These are adapter integrity checks, not proof that the ONRC series equals the Eurostat bankruptcy series.
- Both adapters currently label the indicator `insolvencies`; this generic label must not be interpreted as Eurostat bankruptcies.

## Remaining data needed

1. A machine-readable national monthly/quarterly ONRC series with stable definition and complete source metadata.
2. A documented legal/statistical bridge, if one exists, between Law 85/2006 entry counts and court-declared bankruptcy starts.
3. Dated publication vintages for point-in-time use.
4. Eurostat's absolute national bankruptcy file / API values for Romania, separately from the index dataset `sts_rb_q`.

Until these are supplied and reconciled, neither ONRC adapter is score-eligible. Do not relax the nominal 75% coverage threshold and do not substitute developer counts.


## Eurostat release and comparability boundary verified on 2026-12-31

The Eurostat Statistics Explained PDF for the Q2 2026 release states that the article data were released on 17 August 2026 and that the annual absolute bankruptcies file covers 2015–2024. The article says annual absolute totals are calculated as the sum of the four quarterly absolute observations transmitted by each country; only national totals are published, without NACE breakdowns. The file also carries country-level methodological notes, legal forms included and source definitions.

The same article states that quarterly absolute bankruptcy declarations were transmitted voluntarily before 2021 and became mandatory from Q1 2021 under the EBS Regulation (EU) 2019/2152. This is a reporting-regime boundary that must be recorded in metadata and investigated in any longitudinal robustness analysis; it is not, by itself, proof of a Romanian definition break. The Romania national metadata last updated 8 June 2026 states that no major methodological changes were made and defines the measure as legal units starting bankruptcy-declaration procedures by court declaration.

The public quarterly dataset sts_rb_q is an index/percentage-change product, not an absolute-count series. Its Data Browser page reports last update 11 December 2026 and coverage 2015-Q1 to 2026-Q3. Do not ingest its index values as counts. The Eurostat API documentation also states that the database serves the latest dataset version and does not provide versioning/history of past data vintages; therefore the current API cannot by itself establish observation-level point-in-time vintages.

The Eurostat PDF's plotted values and EU-level charts are not Romania's absolute quarterly counts and must not be reverse-engineered into national counts. The annual 2015–2024 file itself remains the required numeric artifact to retrieve and reconcile for Romania. No values were added to the adapter in this update.

Sources checked:
- Eurostat Q2 2026 release PDF, released 17 August 2026: https://ec.europa.eu/eurostat/statistics-explained/SEPDF/cache/90576.pdf
- Eurostat sts_rb_q Data Browser, last update 11 December 2026: https://ec.europa.eu/eurostat/databrowser/view/sts_rb_q/default/table?lang=en
- Romania national QBD metadata, last updated 8 June 2026: https://ec.europa.eu/eurostat/cache/metadata/en/sts_tot_rb_esms_ro.htm
- Eurostat API documentation (latest-version database; no past-vintage versioning): https://ec.europa.eu/eurostat/web/user-guides/data-browser/api-data-access/api-introduction

Retrieval date: 2026-12-31. Retrieval date is not treated as the source publication date.


## Additional Eurostat release details checked on 2026-12-31

The Q2 2026 Statistics Explained release (publication date 17 August 2026) states that the separate annual absolute bankruptcies file for 2015–2024 was updated in February 2026. This is the file update date, not the article publication date and not the retrieval date. The article also states that monthly registrations/bankruptcy declarations have been released since February 2023 on a voluntary basis. Monthly frequency must therefore not be treated as equivalent to the mandatory quarterly EBS transmission.

The article cautions that the voluntary pre-2021 quarterly collection and the short length of the time series do not permit full-scale seasonal adjustment; further adjustments may occur as the series lengthens. Consequently, any future Romanian absolute-count ingestion must retain the raw quarterly counts as transmitted, preserve seasonal-adjustment status separately, and must not apply EU-level seasonal adjustment to Romanian counts. The annual absolute file is a sum of the four quarterly country counts and is not an independent fifth observation.

Source: Eurostat Q2 2026 release PDF, pages 7–8, published 17 August 2026; annual file updated February 2026. Retrieved 31 December 2026.


## GitHub Actions evidence on the current branch head (2026-12-31)

The branch head at this check is `d9c30b5a84fd1442f6c567ac12711bbe6f2c6afe`. Six push-triggered workflows completed successfully on this exact SHA:

- BNR live reconciliation: run [53021221624](https://github.com/atelierolah-droid/economic-radar/actions/runs/53021221624). The job checked out the exact SHA, ran `node --test stress_v55_bnr_quarterly_history.test.js` (7 passed, 0 failed), then ran `node stress_v55_bnr_live_source_check.js`. The live result reports 49 numeric quarterly observations, 27 explicitly unavailable cells, first period 2014-Q3, last period 2026-Q3, and both monthly-coverage and point-in-time eligibility false. The endpoint does not supply release vintages; BNR marks the series provisional/revisable.
- Stress V4 integration: run [53021221532](https://github.com/atelierolah-droid/economic-radar/actions/runs/53021221532), 46 tests passed, 0 failed. This includes fixed-basket nominal-weight checks; it does not certify the 75% real-data coverage gate.
- Coverage tests: run [53021221522](https://github.com/atelierolah-droid/economic-radar/actions/runs/53021221522), the V5.8 and fixed-basket manifest test command completed successfully. These are software/manifest tests, not a measured current-and-historical coverage result.
- BNR archive: run [53021221562](https://github.com/atelierolah-droid/economic-radar/actions/runs/53021221562), all six archive test commands completed successfully.
- ONRC archive: run [53021221628](https://github.com/atelierolah-droid/economic-radar/actions/runs/53021221628), including assertions for 12 monthly observations and total 21,692 for 2010, and 23 monthly observations through November 2011. This validates adapter integrity, not equivalence with court-declared bankruptcies.
- ANCPI archive: run [53021221559](https://github.com/atelierolah-droid/economic-radar/actions/runs/53021221559), 18 observations across nine years; monthly and point-in-time imports remain empty and the adapter remains score-ineligible.

The BNR live log records the exact checked-out SHA and the full JSON verification result. No Actions artifact was attached to the Stress V4 run. These workflow successes establish software and source-reconciliation checks only; they do not establish the fixed nominal basket's 75% actual-data coverage, complete historical coverage, or V6.0 release readiness.

The new workflow step on this SHA is therefore genuinely validated: the seven BNR quarterly-history/methodology tests ran before the live source reconciliation and all passed. This supersedes the earlier uncertainty about whether the new workflow step had executed.
