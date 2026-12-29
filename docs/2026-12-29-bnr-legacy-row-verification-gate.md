# BNR legacy row-verification gate — 2026-12-29

Branch: `stress-v4-validation`
Parent checkpoint: `6469967c0f8dbcc07228721678ece2de774cc922`

## Evidence from the latest GitHub Actions run

The push workflows triggered by the parent checkpoint completed successfully on 2026-12-29. The relevant job logs were inspected, not inferred from the green run summary.

### Monthly ABE evidence

The Stress V4 validation log reports:
- 13 monthly ABE observations match the official October 2026 BNR Monthly Bulletin, table 11.1.
- Six missing monthly ABE observations were recovered from the official November 2024 bulletin.
- 37 consecutive monthly ABE observations are present in the current archive.
- Legacy BNR observations carrying inherited series URLs are explicitly marked as not row-verified.

The BNR archive-integrity job independently repeats the same three monthly checks and passes the quarterly-series tests.

### Quarterly ABE evidence

The live source reconciliation job checked the official BNR interactive report:
- series code: `IAICT_RCNNABE`;
- 76 quarterly cells parsed, covering 2007-Q4 through 2026-Q3;
- 49 numeric observations;
- 27 explicit unavailable cells;
- first numeric observation: 2014-Q3;
- last numeric observation: 2026-Q3;
- the endpoint does not supply a release vintage;
- the source is provisional/revisable.

The 27 unavailable cells are missing observations, not zero NPL rates. The quarterly series cannot be used as monthly data.

## Required interpretation

1. A successful archive test does not make every inherited historical row source-verified.
2. Rows with an inherited URL but no exact source-row reconciliation must remain flagged as unverified and must not silently become evidence for full historical coverage.
3. Monthly ABE observations matched against a dated bulletin are stronger evidence for those exact periods, but the bulletin's publication date and the observation's reference month must remain separate fields.
4. The quarterly ABE endpoint's retrieval timestamp is not a historical release vintage.
5. Keep national pre-ABE definitions separate unless a documented overlap permits a quantitative bridge.
6. Do not extrapolate the 2014-Q3 start backwards, interpolate unavailable cells, or merge monthly and quarterly observations as if they were one frequency.
7. Do not award nominal fixed-basket coverage from the number of passing tests.

## Gate decision

No values, weights, coverage numerator, score, or engine eligibility are changed by this note. The fixed nominal coverage threshold remains 75% for both current and historical calculations. V3.2 and public site behavior remain unchanged.

## Next admissible source work

For V5.5, search only for an official BNR national-definition historical series and a documented overlap with the ABE series. If no such official row-level source can be obtained, keep the pre-2014 history unavailable and proceed to V5.6 without treating third-party reproductions as primary data.
