# Eurostat live validation failure — 2026-12-26

## Repository state

- Branch: `stress-v4-validation`
- Required merge base: `7f825396388c86e5d45b9d6322c17b208f3ad4e7`
- Branch comparison at review: 240 commits ahead, 0 behind before the two parser follow-up commits.
- Failing live run: https://github.com/atelierolah-droid/economic-radar/actions/runs/51993608507
- Run checked out: `8f9a250428fec418c4a91b839ef9b1c6359ebb6e`

## Observed evidence

The Eurostat workflow's four parser unit tests passed. The subsequent live-fetch step failed at `extractSeries` with:

```
Error: Unexpected Eurostat JSON-stat structure
    at extractSeries (.../stress_v511_eurostat_npl_benchmark.js:16:11)
    at main (.../stress_v511_eurostat_npl_benchmark.js:55:16)
```

The previous guard accepted only an array-valued `value` member. The log did not print the response body or top-level keys, so the precise response variant is not established by this run. No Eurostat observations were accepted, archived, or counted toward coverage.

## Follow-up code change

Two commits on this branch:
- `9f53a8b5352b892f9cdfe14f74928708ccf36c79`: accept JSON-stat dense arrays or sparse objects; include top-level keys in unexpected-structure diagnostics.
- `f8ced92c5cba849a46c6aeca7e45cf1057ad417c`: add a sparse-object fixture test proving absent cells remain missing, not zero.

These changes are a parser compatibility hypothesis and a diagnostic improvement, **not a live-source validation**. No Actions run was returned for either follow-up commit at the time of this report.

## Other verified workflows on the failed-run HEAD

- BNR live reconciliation: https://github.com/atelierolah-droid/economic-radar/actions/runs/51993608517 — success; 49 numeric quarterly observations, 27 explicit unavailable cells, 2014-Q3 to 2026-Q3; monthly and point-in-time eligibility false.
- ONRC archive: https://github.com/atelierolah-droid/economic-radar/actions/runs/51993608537 — success; 2010 has 12 months and annual total 21,692; 2011 has 11 months and missing 2011-12; engine and point-in-time eligibility false.
- Fixed-basket coverage tests: https://github.com/atelierolah-droid/economic-radar/actions/runs/51993608479 — five software tests passed. This does not demonstrate 75% real nominal coverage.
- ANCPI historical archive: https://github.com/atelierolah-droid/economic-radar/actions/runs/51993608491 — success; this is archive integrity, not proof of complete national monthly transactions/mortgages.

## Decision

Keep Eurostat comparator read-only and `engineEligible=false`. Do not merge it with the BNR national-legal-person-bank series: Eurostat `tipsbd10` is annual consolidated banking data covering domestic groups/stand-alone banks and foreign-controlled subsidiaries/branches, with EBA-harmonised NPL definitions since end-2014. See https://ec.europa.eu/eurostat/cache/metadata/en/tipsbd_esms.htm.

No interpolation, fabricated vintage, score update, weight change, fixed-basket change, threshold relaxation, main merge, or Pages deployment is authorised by these results.
