# V5.8 baseline reconciliation correction — 2026-12-31

## Finding

The immutable V4.2 baseline commit `7f825396388c86e5d45b9d6322c17b208f3ad4e7` was fetched directly from GitHub for both `stress_v4.js` and `stress_v41.js`.

The V5.8 candidate manifest was then compared against those exact files:

- all 20 indicator IDs match the V4.2 `stress_v41.js` registry;
- all 20 indicator-to-domain assignments match;
- all six domain weights match the `domains` object in V4.2 `stress_v4.js`;
- the individual indicator weights are **not** defined in the V4.2 baseline. Their source remains the later V5.14 production audit recorded in the manifest.

## Decision

This resolves the registry/domain identity portion of the V4.2 reconciliation, but does **not** certify the individual nominal weights as V4.2-origin weights. The manifest therefore remains a candidate and `engineEligible=false`. The 75% current and historical nominal-coverage gate is unchanged.

No score, indicator value, domain weight, V3.2 behaviour, main branch or Pages deployment was changed.

## Reproducible evidence

- Baseline commit: https://github.com/atelierolah-droid/economic-radar/commit/7f825396388c86e5d45b9d6322c17b208f3ad4e7
- Candidate manifest: https://github.com/atelierolah-droid/economic-radar/blob/stress-v4-validation/stress_v58_fixed_basket_manifest.candidate.json
- Test: https://github.com/atelierolah-droid/economic-radar/blob/stress-v4-validation/stress_v58_fixed_basket_manifest.test.js
- Baseline domain weights: `financial=.25, companies=.20, property=.20, real=.15, households=.10, fiscalExternal=.10`.
