# Eurostat API inventory route verification — 2026-12-29

Branch: stress-v4-validation
Verified HEAD before this commit: 1ebb40c07938fa914723d842aea0da36226323f6
Required lineage root: V4.2 7f825396388c86e5d45b9d6322c17b208f3ad4e7
Inspection date: 2026-12-29

## Material new finding

The currently documented machine-readable inventory endpoint is the Eurostat Dissemination API catalogue/files inventory, not the old Data Browser bulk-download UI route:

- Official inventory endpoint (data files): https://ec.europa.eu/eurostat/api/dissemination/files/inventory?type=data&lang=en
- Official migration guide: https://ec.europa.eu/eurostat/web/user-guides/data-browser/api-data-access/api-migrating/bulkdownload
- Official TOC/API guide: https://ec.europa.eu/eurostat/web/user-guides/data-browser/api-data-access/api-detailed-guidelines/catalogue-api/toc

Eurostat's migration guide states that the API files endpoint replaced the legacy BulkDownloadListing route from the October 2023 transition. It documents the inventory query parameter `type=data`, and the file download pattern `https://ec.europa.eu/eurostat/api/dissemination/files?file=<relative-path>`.

The old Data Browser bulk-download UI link was separately tested on 2026-12-29 and returned an application configuration error. That UI failure does not establish that the API inventory is unavailable.

## Retrieval status and strict limitation

The inventory endpoint was identified from Eurostat's current official migration documentation. The web retrieval client could not fetch the inventory response body in this run (endpoint marked inaccessible by the client). Therefore no inventory rows, attachment path, annual numeric file, or Romanian observations are claimed as retrieved.

Next exact operation in a GitHub Actions runner: request the official inventory endpoint; preserve HTTP status, response headers, retrieval timestamp, and raw response; search the inventory for the annual bankruptcies absolute file identified by Eurostat's Annual bankruptcies 2015–2024 documentation; download only the exact listed file path; compute SHA-256; parse the Romania total and country methodology note. Do not guess filenames or dataflow identifiers.

## Official statistical definition retained

Romania's INS national reference metadata:
https://ec.europa.eu/eurostat/cache/metadata/en/sts_tot_rb_esms_ro.htm

- Source: National Trade Register; compiling agency: INS.
- Statistical unit: market legal unit, including sole proprietors, within the stated NACE B–S scope and exclusions.
- Event: legal unit started the procedure of being declared bankrupt by court declaration.
- Unit: absolute number of legal units; quarterly reference period.
- Available national series starts in 2015-Q3.
- INS sends absolute quarterly values to Eurostat through e-DAMIS/SDMX within 40 calendar days after quarter end.
- No national online dissemination database/publication is declared by INS for this QBD series.
- Revisions are generally absent but may occur after major methodological changes.

Eurostat annual absolute bankruptcies 2015–2024 are sums of the four transmitted quarters and are country totals without NACE breakdown:
https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Quarterly_registrations_of_new_businesses_and_declarations_of_bankruptcies_-_statistics

Do not conflate these counts with sts_rb_q indices/percentage changes, enterprise deaths, insolvency snapshots, or developer-only data.

## Release gate

No numeric observations were added. No BNR or ONRC engine eligibility changed. No changes to V3.2, weights, fixed nominal basket, or 75% threshold. No main merge or Pages deployment. CI success is software validation only, not evidence of real nominal coverage.
