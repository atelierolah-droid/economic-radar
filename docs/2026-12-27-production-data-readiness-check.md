# Production-data readiness check — 2026-12-27

## Branch and immutable starting point
- Branch: `stress-v4-validation`
- HEAD read from GitHub branch API: `09ebe7708c9d5580471a591fdc0b74b83bbbc874`
- Parent: `eb38a220a49ba35bb6a0a388c03df92cdd1e95bf`
- Requested V4.2 ancestor remains `7f825396388c86e5d45b9d6322c17b208f3ad4e7`; no reset, merge, or force-push was performed.

## Actions verified against this exact HEAD
All six branch workflows completed successfully for `09ebe7708c9d5580471a591fdc0b74b83bbbc874`:
- Stress BNR archive integrity — run 52047555330
- Stress ONRC historical archive — run 52047555315
- Stress coverage recovery — run 52047555308
- Stress ANCPI historical archive — run 52047555295
- Stress V4 validation — run 52047555291
- Stress BNR live source reconciliation — run 52047555287

The coverage job ran only `node --test stress_v58.test.js`. Inspection of that test shows its 24-series basket and 40 monthly observations are generated fixtures. It verifies the coverage arithmetic and removal sensitivity, but does not calculate coverage from the production archives. Therefore it is not evidence that the actual fixed nominal basket meets 75%.

## Actual production/archive files inspected on this branch
- `onrc_monthly_v90.json`: metadata `updated=2026-12-03`, `registration_snapshot=2026-11-04`. This is a registrations/developer-identification archive, not a national insolvency/failure series.
- `insolvencies.json`: empty array (`[]`).
- `onrc_history.json`: 16 dated snapshots from 2025-06-02 through 2026-11-04. The latest snapshot reports 336 insolvency and 742 bankruptcy records in its source fields, but these are snapshot counts, not a validated complete monthly national flow series.
- The branch tree does not contain `stress-current.js`, `stress-archive.json`, or `systemic.json`; these files cannot be treated as branch-local current report evidence.
- `data.json` contains source update timestamps of 2026-12-13 for several feeds; the insolvencies data field is empty. This is not a current, fully refreshed production input bundle.

## BNR source status
The live official endpoint reconciliation remains valid for the quarterly ABE series `IAICT_RCNNABE`: 49 numeric observations, 2014-Q3 through 2026-Q3, plus 27 explicitly unavailable earlier cells (76 cells checked). The archive is not monthly-equivalent and has no release-vintage timestamps; it remains ineligible for point-in-time scoring and cannot by itself prove fixed-basket coverage.

The BNR December 2026 Financial Stability Report distinguishes household, corporate, and aggregate bank NPL definitions. For September 2026 it reports household NPL 2.87%; the corporate section reports corporate NPL 5.8%. These populations must not be mixed with the aggregate ABE series. Official report: https://www.bnr.ro/uploads/2026-12-15raportasuprastabilit%C4%83%C8%9Biifinanciare-decembrie2026_documentpdf_545_1797332307.pdf

## New deployment-order defect confirmed on main
Main workflow run 52033417713:
- recalculation step completed, but retained an older report;
- Pages artifact was uploaded and deployed successfully;
- the final freshness gate then failed with `asOf=2026-12-21`, `age=6`, `stale=true`.

Thus the workflow can deploy Pages before the freshness gate rejects the report. The fix must move the freshness gate ahead of artifact upload/deployment and must fail closed; this branch-only note does not change `main` or Pages.

Run log: https://github.com/atelierolah-droid/economic-radar/actions/runs/52033417713

## Decision
- Keep the 75% nominal fixed-basket threshold unchanged.
- Do not infer a production score from synthetic V5.8 tests.
- Do not count developer registrations, cadastral registrations, or BPI publication counts as national insolvency flows.
- Do not merge to main or publish Pages.
- Next implementation blocker: build a reproducible fixed-basket evaluator that reads the actual eligible series archives and emits current and historical nominal coverage with missing IDs and reasons; then run the same evaluator on a common historical window. Until that exists, V5.8 is arithmetic-tested only, not data-validated.
