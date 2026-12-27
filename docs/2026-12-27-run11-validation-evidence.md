# Validation evidence — 2026-12-27 run 11

Branch: `stress-v4-validation`
Verified checkout HEAD: `9bdc9053670e3c4d544af32cf20c53085a615f9f`
Lineage root retained: V4.2 `7f825396388c86e5d45b9d6322c17b208f3ad4e7`

This record was prepared from the completed GitHub Actions runs and the downloaded `stress-v41-report.json` artifact (artifact ID `17980336515`, run `52119275951`). It is a validation record, not a score promotion.

## Verified CI evidence on HEAD 9bdc905

All seven runs below completed with conclusion `success`:

- BNR archive integrity: run 52119275945. Tests: monthly history, quarterly history, corporate NPL snapshots, sector snapshots. The quarterly test explicitly keeps unresolved legacy 2016 values out of the current same-regime series.
- V5.8 coverage recovery: run 52119275994. Six tests passed, including rejection of inferred equal weights.
- BNR live source reconciliation: run 52119275970. The live endpoint reports series `IAICT_RCNNABE`, 49 numeric quarterly observations from 2014-Q3 through 2026-Q3, and 27 explicit unavailable cells. The endpoint does not supply release vintages; monthly and point-in-time eligibility remain false for this endpoint.
- ONRC historical archive: run 52119275982. The archived 2010 table reconciles to 12 monthly observations and annual total 21,692. The 2011 archive has 11 monthly observations, partial sum 17,829, and missing 2011-12. Neither archive is engine eligible; original publication vintages are absent.
- ANCPI historical archive: run 52119276401. The archive has 18 annual observations for 2010–2018. It is not monthly eligible, not point-in-time eligible, and not engine eligible because exact counting scope and reconciliation to published sale counts are unresolved.
- V4 validation: run 52119276007.
- V4.1 real-data validation: run 52119275951. The job completed Node tests, Python sales-history tests, `stress_v41.js`, integration checks, Chromium dashboard validation, and uploaded artifact 17980336515.

Run links:
- https://github.com/atelierolah-droid/economic-radar/actions/runs/52119275945
- https://github.com/atelierolah-droid/economic-radar/actions/runs/52119275994
- https://github.com/atelierolah-droid/economic-radar/actions/runs/52119275970
- https://github.com/atelierolah-droid/economic-radar/actions/runs/52119275982
- https://github.com/atelierolah-droid/economic-radar/actions/runs/52119276401
- https://github.com/atelierolah-droid/economic-radar/actions/runs/52119276007
- https://github.com/atelierolah-droid/economic-radar/actions/runs/52119275951

## Actual report findings

The artifact identifies itself as version 5.14 and reports:

- Current experimental-engine eligible coverage: 0.7375 (73.75%), below the fixed 75% threshold.
- Raw coverage before eligibility exclusions: 0.8708333333 (87.0833%).
- Current score: null; status `insufficient_data`.
- V5.8 recovery: `fixed_basket_manifest_missing`; nominal coverage and eligible coverage are null, and both gates fail closed.
- Historical episode coverage: 0 eligible months for the financial, pandemic, and energy validation windows. No historical crisis peak or threshold exceedance is certified.
- Calibration: 0 eligible training months in 180 training months; thresholds null.
- Point-in-time: not validated; original release vintage archive not established.
- Publication audit: not ready. Blockers include current coverage, historical coverage, calibration, point-in-time, provenance, browser/public integration evidence.

The artifact's provisional comparison reports 80.8333% coverage and score 68.2377, but it includes provisional/estimated or secondary observations. It is not the certified score and does not satisfy the release gate.

The artifact also confirms that the current NPL scoring input remains the ECB CBD2 feed. The separate official BNR monthly archive (37 rows from 2023-10 to 2026-10) and quarterly archive (49 numeric observations) are not engine eligible. The BNR monthly rows lack per-row original publication dates/vintages and are therefore not a valid point-in-time history.

## Official BNR scope and current publication

- BNR Monthly Bulletin October 2026, published 2026-12-08, table 11.1: ABE NPL ratio in percent; latest row in that bulletin is 2.91% for October 2026. Source: https://www.bnr.ro/uploads/2026-12-08buletinlunarnr.102026_documentpdf_545_1796733546.pdf#page=46
- BNR Financial Stability Report, published 2026-12-15: rounded banking aggregate 2.9% for September 2026; separate non-financial-corporation NPL ratio 5.8% for September 2026; IFN portfolio NPL 10.12% in the report's December 2026 discussion. These are different scopes/precision and must not overwrite the exact monthly table. Source: https://www.bnr.ro/uploads/2026-12-15raportasuprastabilitatiiifinanciare-decembrie2026_documentpdf_545_1797332307.pdf

## Release decision

- Do not infer the missing V5.8 manifest or assign equal weights merely to make the gate computable.
- Keep the 75% nominal and eligible thresholds unchanged.
- Do not promote the BNR NPL archive until its historical vintages and calibration/eligibility requirements are met.
- Do not treat ONRC BPI publication counts as unique insolvency entries or bankruptcy events.
- Do not treat ANCPI cadastral-registration counts as sales or mortgages.
- Keep V3.2 and existing public Pages unchanged. No `main` or Pages publication is authorized by this evidence.

The immediate missing inputs are: (1) the original immutable V5.8 series-weight manifest; (2) BNR per-observation publication vintages or archived releases sufficient to reconstruct them; (3) ONRC national monthly unique-debtor/event extracts with opening and bankruptcy events separated and release vintages; and (4) ANCPI monthly national sales/mortgage definitions and a reconciled historical archive.
