# V5.5 / V5.6 — current series inventory and secure INS retrieval result

**Audit date:** 2027-01-01  
**Branch:** `stress-v4-validation`  
**Code commit audited:** `be3cab096c69501229fbf7d654d76e60630ba00d`

## V5.5 BNR — current code inventory

The current `stress_v55_bnr_history.js` contains more than the quarterly source previously highlighted in summaries:

- A quarterly ABE NPL series with 49 numeric observations from 2014-Q3 through 2026-Q3, plus 27 explicitly unavailable cells. The live reconciliation run confirms this endpoint inventory; the series remains quarterly and does not provide endpoint vintages.
- A separately row-verified monthly ABE series of 37 consecutive month-end observations from 2023-10-31 through 2026-10-31. These values are sourced from BNR monthly bulletin table 11.1. The source code records five explicit later-bulletin revisions for 2024-12, 2025-01, 2025-12, 2026-01 and 2026-02.
- The monthly observations remain `engineEligible:false` and `pointInTimeEligible:false` at series level because earlier bulletin rows do not expose a complete, consistently verified publication-vintage history. The presence of 37 consecutive observations is not proof of a complete historical point-in-time panel.
- Older annual/quarterly legacy observations are separately tagged by methodology and provenance. Unverified series-level references are not treated as row-verified observations or silently spliced into the current ABE history.

Methodology in the adapter: Romanian legal-person banks; ABE NPL ratio; percent; month-end, not seasonally adjusted. Numerator: gross carrying amount of non-performing loans and advances (FINREP F18.00 lines 005, 070, 191, 221, column 60). Denominator: gross carrying amount of total loans and advances (same lines, column 10). The adapter records reporting/accounting transitions at 2012-01, 2014-06, 2018-01, 2021-06-28, 2025-01-01 and 2025-06-28 without asserting a numerical break where overlapping evidence is absent.

Primary source: BNR Monthly Bulletin October 2026, published 2026-12-08, data through 2026-10-31:  
https://www.bnr.ro/uploads/2026-12-08buletinlunarnr.102026_documentpdf_545_1796733546.pdf#page=46

## V5.6 INS TEMPO — HTTPS attempt

The numeric probe was changed to require HTTPS with certificate validation. It queried the existing INS TEMPO matrices LOC108A and LOC108B using their live dimension IDs.

GitHub Actions run:  
https://github.com/atelierolah-droid/economic-radar/actions/runs/53058808315

The job completed with failure. The exact errors for both matrix requests were:

`<urlopen error [SSL: RECORD_LAYER_FAILURE] record layer failure (_ssl.c:1081)>`

The artifact `ins-tempo-numeric-probe` was uploaded (artifact ID 18369045186; 363 bytes). It contains a failure report, not numeric observations. No data were imported. This is a confirmed TLS transport incompatibility for the INS TEMPO host/port from the GitHub runner, not evidence that the underlying data do not exist.

Do not silently downgrade this probe to plain HTTP and treat the result as authenticated official data. A separately authenticated HTTPS endpoint, a checksum/signature-backed official export, or an official downloadable Eurostat annual absolute file is still required.

## Eurostat/INS metadata boundary

Romania's Eurostat reference metadata, last updated 2026-06-08, says quarterly national observations are collected as absolute values from the Trade Register and Statistical Business Register and transmitted to Eurostat through e-DAMIS/SDMX within 40 days. The unit is a market legal unit; bankruptcy is the start of a court-declared bankruptcy procedure. It also says routine QBD data are usually not revised, with revisions possible after major methodological changes.

The public `sts_rb_q` product remains an index/percentage-change product, not an absolute count series. Eurostat's separate annual absolute bankruptcies product covers 2015–2024 and sums the four quarterly absolute submissions, but the Romania row and country legal-form/source note have not yet been recovered.

Metadata: https://ec.europa.eu/eurostat/cache/metadata/EN/sts_tot_rb_esms_ro.htm  
Public index: https://ec.europa.eu/eurostat/databrowser/view/sts_rb_q/default/table  
Annual-product explanation, released 2026-08-17: https://ec.europa.eu/eurostat/statistics-explained/SEPDF/cache/90576.pdf

## Actions evidence on the code commit

On `be3cab096c69501229fbf7d654d76e60630ba00d`:

- V4 integration tests: 46/46 passed.
- BNR quarterly history tests: 7/7 passed, then live endpoint reconciliation succeeded (49 numeric observations, 27 explicit unavailable cells).
- Coverage tests: passed; these verify the fixed-basket safeguards and do not certify the 75% real-data coverage gate.
- ONRC archive checks: 2010 has 12 monthly observations totaling 21,692; 2011 has 23 observations, with 2011-12 missing and a partial-year total of 17,829.
- ANCPI archive checks: 18 observations across nine years; monthly and point-in-time imports remain empty.
- INS TEMPO numeric probe: failed as documented above.

## Eligibility and release

BNR monthly and quarterly data remain outside the production score pending vintage/calibration gates. INS/Eurostat bankruptcy counts add zero coverage until official absolute values are retrieved and reconciled. The 75% nominal fixed-basket threshold is unchanged. No merge to `main`, Pages publication, V3.2 change, or score certification is authorized by these results.
