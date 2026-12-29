# Eurostat QBD absolute-file retrieval route — 2026-12-29

Branch: stress-v4-validation
Verified branch checkout in GitHub Actions: d7710e06f0f8f5c3e17dfd05265b4d1dbdf1a7d4
Lineage root required by project: V4.2 7f825396388c86e5d45b9d6322c17b208f3ad4e7
Inspection date: 2026-12-29

## New retrieval route identified

Eurostat's official Bulk download service documents machine-readable TSV and SDMX distribution, a twice-daily-updated inventory/table of contents (plain text and XML), code lists, and reference metadata:
https://ec.europa.eu/eurostat/data/bulkdownload

This is a distinct retrieval route from the temporarily unavailable Statistics Explained HTML page. The inventory should be inspected to identify the exact annual absolute-bankruptcy attachment/file and any corresponding SDMX dataflow before attempting ingestion. Do not guess a filename or dataflow.

## Current official Romanian definition remains

Romania National Reference Metadata, sts_tot_rb:
https://ec.europa.eu/eurostat/cache/metadata/en/sts_tot_rb_esms_ro.htm

- Compiling agency: INS.
- Source: National Trade Register.
- Unit: legal unit; pure number of registrations/bankruptcy declarations.
- Frequency: quarterly.
- Available series begins 2015-Q3.
- Coverage: all market legal units in NACE B-S within the stated exclusions; includes sole proprietors.
- Bankruptcy event: start of the procedure to be declared bankrupt by court declaration; not enterprise death and not necessarily cessation.
- INS sends absolute quarterly values to Eurostat through e-DAMIS/SDMX within 40 calendar days after quarter end.
- INS metadata says no national online dissemination database/publication for this QBD series, while confirming transmission to Eurostat.
- Revisions are usually absent but may occur after major methodological changes.
- Do not infer seasonal adjustment for absolute values; the published sts_rb_q dissemination dataset is an index / percentage-change product.

Metadata last updated: 2026-06-08.

## Separate public products — do not conflate

1. Eurostat sts_rb_q:
https://ec.europa.eu/eurostat/databrowser/view/sts_rb_q/default/table
Last data update observed: 2026-12-11. Coverage through 2026-Q3. Published values are indices and percentage changes, not absolute counts. Do not reverse-engineer counts from the index.
2. Annual bankruptcies absolute figures 2015-2024:
https://ec.europa.eu/eurostat/statistics-explained/SEPDF/cache/90576.pdf#page=7
Eurostat states annual values are sums of the four transmitted quarters, country totals only, with national methodological notes, legal forms, and source. The explanatory page identifies the data file but the Romania numeric rows and the actual attached data file have not yet been downloaded or reconciled in this checkpoint.
3. Annual enterprise deaths are a different statistical unit and event; they are not a substitute for legal-unit quarterly bankruptcy declarations.

## Current retrieval blocker and next exact operation

The Statistics Explained HTML endpoint reports temporary service unavailability from 2026-12-23 through 2027-01-04. The accessible explanatory PDF confirms the annual file exists, but does not itself expose the Romania numeric table.

Next operation: inspect the official bulk-download inventory (plain text and XML) and follow only the exact file/dataflow entry corresponding to the annual absolute bankruptcies 2015-2024. Then:
- preserve the downloaded file bytes and SHA-256;
- record file release/update timestamp separately from retrieval timestamp;
- parse the Romania row and national methodology note;
- reconcile each annual value to the four quarterly absolute values only if those absolute values are actually present and published;
- otherwise retain annual-only coverage and do not synthesize quarters;
- compare against ONRC records only after matching legal event, population, and legal forms.

No numeric observations were added by this checkpoint. No developer-only insolvency data, quarterly indices, or enterprise-death counts were substituted.

## BNR priority status

The current official BNR October 2026 Monthly Bulletin table 11.1 reports aggregate ABE NPL at 2.91% for 2026-10, published 2026-12-08:
https://www.bnr.ro/uploads/2026-12-08buletinlunarnr.102026_documentpdf_545_1796733546.pdf#page=46

The existing archive already contains this row and keeps the monthly series outside engine eligibility pending calibration/vintage gates. The quarterly live reconciliation at the inspected branch checkout returned 49 numeric observations, 27 explicit unavailable cells, first numeric 2014-Q3, last 2026-Q3, and no publication vintages. This checkpoint does not duplicate that row or claim recovery of pre-2014 aggregate history.

## Release gate

No changes to V3.2, weights, fixed nominal basket, or 75% threshold. No main merge or Pages deployment. A successful CI run is software validation only; it is not proof of 75% real current and historical nominal coverage.