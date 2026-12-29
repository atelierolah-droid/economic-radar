# Eurostat QBD API vintage and release-control note — 2026-12-29

Branch: `stress-v4-validation`
Verified branch HEAD before this commit: `363c62cbf46f54cc81bf44b44ecdc6ae2dcfbdd7` (confirmed by the GitHub Actions checkout log for run 162).

## New source check

On 2026-12-29 the public Eurostat API documentation was checked directly.

- Eurostat's statistics API provides free programmatic access to datasets and metadata.
- Eurostat states that the database contains the latest dataset version only; it does not provide versioning or documentation of past dataset versions.
- The API/database is refreshed twice daily when newer data or structural changes are available.
- Dataset `sts_rb_q` is published as indices and percentage changes, not the absolute quarterly count series transmitted by INS.
- Romania's national metadata says INS collects absolute quarterly QBD values from the National Trade Register and sends them to Eurostat by SDMX/e-DAMIS within 40 calendar days. That transmission fact does not make the public `sts_rb_q` index values invertible into absolute counts.
- Eurostat's separate annual absolute bankruptcies file is described as annual sums of four quarterly absolute values for 2015–2024, without NACE breakdown, with country-specific methodological notes. The annual file's actual Romania row and legal-form notes must be inspected before ingestion.

Official references:
- Eurostat API introduction: https://ec.europa.eu/eurostat/web/user-guides/data-browser/api-data-access/api-introduction
- Eurostat API services: https://ec.europa.eu/eurostat/data/web-services
- Eurostat Romania metadata: https://ec.europa.eu/eurostat/cache/metadata/EN/sts_tot_rb_esms_ro.htm
- Quarterly index dataset: https://ec.europa.eu/eurostat/databrowser/view/sts_rb_q/default/table?lang=en
- Eurostat quarterly/annual bankruptcy explanation: https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Quarterly_registrations_of_new_businesses_and_declarations_of_bankruptcies_-_statistics

## Implications for V5.6, V5.8 and V5.10

1. Do not infer absolute counts from `sts_rb_q` indices, including by multiplying by a guessed base-year level.
2. Do not label an API download date as a publication vintage. The API exposes latest values and has no historical version archive; a current retrieval timestamp only records when this copy was downloaded.
3. For any newly captured snapshot, store separately: reference period, source release/publication date when explicitly available, retrieval timestamp, dataset update timestamp, unit, adjustment status, flags, and raw-file checksum.
4. Such a newly captured snapshot is not a historical point-in-time vintage unless a contemporaneous published release/file with a verifiable release date is preserved.
5. The annual absolute file can support only an annual national series for 2015–2024 after direct inspection and reconciliation. It cannot provide quarterly values or NACE breakdowns.
6. Keep bankruptcy declarations distinct from all insolvency proceedings, enterprise deaths, and developer-only insolvencies.

## Gate decision

No numerical observation was added in this commit. No index was converted into a count. No missing quarter was filled. No coverage credit is added to the fixed nominal basket.

V5.10 remains blocked for this Eurostat source until a dated historical release/file is available. V5.6 remains blocked for absolute quarterly integration until the actual national quarterly counts or the annual absolute file are retrieved and inspected. The 75% current and historical coverage threshold is unchanged.
