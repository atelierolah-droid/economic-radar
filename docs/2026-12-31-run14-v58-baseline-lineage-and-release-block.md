# V5.8 baseline lineage and release block — 2026-12-31

Branch: `stress-v4-validation`
Inspected branch HEAD: `eb3ee8a72d7968e421bea8311205e0f8496b0f2a`
Requested immutable V4.2 anchor: `7f825396388c86e5d45b9d6322c17b208f3ad4e7`
Main HEAD at inspection: `8d3a0021202095b432dad84e6ce595d83119e017`

## New V5.8 finding: candidate basket lineage is not yet reconciled to V4.2

The current `stress_v58_fixed_basket_manifest.candidate.json` declares:

- status: `recovered_candidate_pending_v42_baseline_reconciliation`
- `engineEligible: false`
- source evidence report version: `5.14`
- source artifact: workflow run `52119275951`, artifact `17980336515`
- inspected source HEAD: `9bdc9053670e3c4d544af32cf20c53085a615f9f`

The manifest has 20 indicators and domain weights that reconcile to the current `stress_v4.js` domains. The existing manifest test compares the 20 indicator IDs/domains to the V5.41 `registry`, and verifies arithmetic sums. It does **not** prove that the weights and indicator definitions are identical to the immutable V4.2 baseline. Therefore, the manifest must remain a candidate and must not be used to certify nominal coverage or a production score.

The `stress_v58.js` recovery function preserves missing nominal weight and computes nominal and eligible coverage, but returns `publicationReady:false`. The current coverage workflow runs only `stress_v58.test.js` and `stress_v58_fixed_basket_manifest.test.js`; these are synthetic/unit fixtures, not a production calculation against the recovered official source panel. The latest run has no uploaded artifacts. A green run is not a numeric coverage report.

## Exact Actions evidence on inspected HEAD

All six branch workflows below checked out exactly `eb3ee8a72d7968e421bea8311205e0f8496b0f2a` and completed successfully on 2026-12-31:

- Stress V4 validation run 448: `https://github.com/atelierolah-droid/economic-radar/actions/runs/52897695062`
  - Job ran Node tests for BNR legacy 2014–2022, V4, BNR history/sector/corporate snapshots, BNR scope reconciliation, BCE/Eurostat NPL comparator and V5.8.
- Coverage recovery run 412: `https://github.com/atelierolah-droid/economic-radar/actions/runs/52897695090`
  - Job ran only `node --test stress_v58.test.js stress_v58_fixed_basket_manifest.test.js`.
  - Artifact list returned zero artifacts.
- BNR live reconciliation run 221: `https://github.com/atelierolah-droid/economic-radar/actions/runs/52897695155`
  - Reconciliation step completed successfully; this does not create monthly vintage history.
- BNR archive integrity run 424: `https://github.com/atelierolah-droid/economic-radar/actions/runs/52897695067`
- ONRC historical archive run 422: `https://github.com/atelierolah-droid/economic-radar/actions/runs/52897695068`
- ANCPI historical archive run 417: `https://github.com/atelierolah-droid/economic-radar/actions/runs/52897695091`
  - Its assertions confirm 18 annual observations across nine years, no monthly or point-in-time import, and `engineEligible:false`.

These outcomes establish software invariants only. They do not establish complete official source histories, the fixed-basket nominal coverage numerator, or score eligibility.

## Branch integration boundary

GitHub compare `main...stress-v4-validation` reports:

- status: `diverged`
- branch ahead of main: 460 commits
- branch behind main: 372 commits
- merge base: `c4aae9b0f74e52769020f8f3fb53483874e30e76`

The current main HEAD is `8d3a0021202095b432dad84e6ce595d83119e017`. Do not merge, reset, force-push, or publish Pages from the research branch without an explicit conflict-aware integration and regression plan. The V4.2 anchor remains an ancestor of the research branch; it is not the current branch HEAD.

## Source and eligibility boundary

Fresh official Eurostat metadata (last updated 2026-06-08) says Romania's quarterly business demography source collects absolute legal-unit bankruptcy counts from the Trade Register/SBR and transmits them through SDMX. The public `sts_rb_q` dissemination product is an index/percentage-change series, not the underlying absolute count. The current public dataset page includes 2026-Q3 but this does not expose the INS absolute submission.

Official sources:
- Romania QBD metadata: `https://ec.europa.eu/eurostat/cache/metadata/en/sts_tot_rb_esms_ro.htm`
- Public QBD index: `https://ec.europa.eu/eurostat/databrowser/view/sts_rb_q/default/table`
- Eurostat explanation of annual absolute bankruptcies: `https://ec.europa.eu/eurostat/statistics-explained/index.php?stable=1&title=Quarterly_registrations_of_new_businesses_and_declarations_of_bankruptcies_-_statistics`

ANCPI's current public homepage search result reports cadastral systematic registrations (a stock/recording statistic), not property sales or mortgage operations. Keep those excluded. The November 2026 monthly sales/mortgage observation already in the branch remains a single month and does not provide a continuous monthly vintage history.

## Decision

- Keep V5.5 NPL series regimes separate: pre-2012 legacy overdue/doubtful measures, post-2012 IFRS impairment ratios, and ABE/FINREP gross NPL.
- Keep V5.6 public absolute-count acquisition blocked until an authorised INS/ONRC absolute export or a separately published official numeric table is obtained.
- Keep V5.7 ANCPI current observations separate from the annual chart archive; do not infer missing months.
- Keep the 75% nominal fixed-basket gate unchanged for current and historical periods.
- Do not claim a certified coverage percentage or V6.0 score.
- Do not change V3.2, weights, main, or Pages in this commit.
