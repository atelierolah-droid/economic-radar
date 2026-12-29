# Eurostat / INS Romania QBD — absolute bankruptcy series qualification

Inspection date: 2026-12-29
Branch: stress-v4-validation
Verified branch HEAD before this commit: c06a75beac14ee11a64e00141d7044ff14fb5a73
Lineage root retained: V4.2 7f825396388c86e5d45b9d6322c17b208f3ad4e7

## Primary national metadata

Eurostat National Reference Metadata for Romania:
https://ec.europa.eu/eurostat/cache/metadata/en/sts_tot_rb_esms_ro.htm

Metadata last certified, posted and updated: 2026-06-08.

Compiling agency: INS Romania, Department of Business Register.
Administrative source: National Trade Register (ONRC), with the Statistical Business Register context.
Collection and transmission frequency: quarterly.
Reference unit: legal unit registered for predominantly market activity in Romania.
Unit: absolute number of legal units.
First available period: 2015-Q3.
Population: market legal units in NACE Rev. 2 sections B-S, excluding section O and division 94; includes sole proprietors.
INS states 100% coverage of this defined statistical population. This is not a claim of 100% temporal coverage before 2015-Q3, nor a statement that every historical quarter has been downloaded and reconciled in this repository.
Timeliness: INS transmits absolute values to Eurostat by e-DAMIS/SDMX within 40 calendar days after quarter-end.
Revision practice: usually not revised; revisions may occur after major methodological changes. The national revision policy applies to national data and Eurostat transmission.
Adjustment: metadata says not applicable. Do not seasonally adjust or transform absolute bankruptcy counts unless a separate official adjusted series and documented method is supplied.
Dissemination: INS metadata says there is no national online database/publication for these QBD values; the data are transmitted to Eurostat for national and European release.

## Definition and distinction

A bankruptcy is a legal unit that has started the procedure of being declared bankrupt by issuing a court declaration. It is not interchangeable with:
- an insolvency case or an insolvency filing under a differently defined national legal series;
- a company dissolution or liquidation;
- annual enterprise deaths;
- a count of real-estate developers;
- an index of bankruptcies.

The quarterly absolute values are the appropriate source family for a national count series. Eurostat's annual absolute file 2015-2024 is described as the sum of the four transmitted quarters and publishes only national totals, without NACE breakdowns:
https://ec.europa.eu/eurostat/statistics-explained/index.php?stable=1&title=Quarterly_registrations_of_new_businesses_and_declarations_of_bankruptcies_-_statistics

## Data file recovery status

The official Eurostat bulk-download service documents TSV and SDMX datasets and text/XML inventories, refreshed twice daily:
https://ec.europa.eu/eurostat/data/bulkdownload

The annual absolute 2015-2024 file is identified in Eurostat's publication, but its Romania numeric row has not yet been downloaded, hashed and reconciled against the quarterly absolute series in this repository. Do not treat identification of the file family or metadata as successful data recovery.

## Eligibility gate

Until the actual quarterly absolute values and annual reconciliation are stored with source file checksum, dataset code, extraction timestamp, observation period and release vintage where available:
- keep the national bankruptcy adapter ineligible for the fixed-basket score;
- do not use the 100% population coverage statement as a substitute for repository archive completeness;
- do not infer missing quarters from annual totals;
- do not convert the quarterly bankruptcy index into absolute counts;
- do not substitute developer insolvencies;
- preserve missingness and do not seasonally adjust without official evidence.

No new numeric observations are asserted by this document. It does not certify V5.6, V5.8 coverage, calibration, point-in-time eligibility or V6.0 release readiness. Preserve V3.2 and all existing site functions, and retain the 75% current and historical nominal coverage gates unchanged.
