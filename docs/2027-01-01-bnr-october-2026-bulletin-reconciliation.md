# BNR monthly bulletin reconciliation — 2027-01-01

Branch: `stress-v4-validation`
Inspected branch head: `c79d4829fcfc8fa84efefff657e3b081430ba7ce`

## Fresh official publication checked

BNR, *Buletin lunar — octombrie 2026*, published 2026-12-08, Table 11.1, reports the aggregate ABE non-performing-loan ratio:

| Observation period | Exact published value | Unit |
|---|---:|---|
| 2026-09 | 2.95 | percent |
| 2026-10 | 2.91 | percent |

Source: https://www.bnr.ro/uploads/2026-12-08buletinlunarnr.102026_documentpdf_545_1796733546.pdf#page=46

BNR's *Financial Stability Report — December 2026*, published 2026-12-15, displays September 2026 as 2.9% in chart 3.8:
https://www.bnr.ro/uploads/2026-12-15raportasuprastabilit%C4%83%C8%9Biifinanciare-decembrie2026_documentpdf_545_1797332307.pdf#page=87

The 2.95% table value conventionally rounds to 3.0% at one decimal, not 2.9%. The publications do not establish whether the chart uses truncation, a different snapshot, or another display convention. Keep the table observation as the exact statistical value and the chart value as a separate published display. Do not silently overwrite or merge them.

## Series boundary and eligibility

The live BNR quarterly source check at this branch head verified 49 numeric quarterly observations from 2014-Q3 through 2026-Q3 and 27 explicit unavailable pre-series cells. It explicitly reports:
- monthly coverage eligible: false;
- point-in-time eligible: false;
- BNR source marks the table provisional/revisable;
- release vintage is not supplied by the endpoint.

The monthly bulletin provides the later October 2026 observation, but it does not supply a historical vintage archive. Monthly and quarterly frequencies remain separate; no monthly series is inferred from quarterly observations.

## Actions evidence at inspected head

- Stress V4 validation run 489: 49 tests passed, 0 failed. The command includes `stress_v57_ancpi_monthly_official_release_2026.test.js`.
- BNR live source reconciliation run 262: source check reports 49 quarterly numeric observations, 27 explicit unavailable cells, first period 2014-Q3, last period 2026-Q3; monthly and point-in-time eligibility false.
- BNR archive integrity run 465: history, quarterly history, corporate NPL and sector/CRE snapshot test commands passed.
- ONRC historical archive run 463: validates 12 monthly values and annual total 21,692, but keeps point-in-time and engine eligibility false.
- ANCPI historical archive run 458: validates the separate 18-observation, 9-year annual archive; monthly and point-in-time imports are empty and engine eligibility false.
- Coverage recovery run 453: the coverage test command passed. This does not certify that the production nominal fixed basket meets the 75% threshold.

All run IDs above are attached to commit `c79d4829fcfc8fa84efefff657e3b081430ba7ce`. Workflow success is software evidence only, not a production data-coverage certification.

## Release decision

No score, nominal weight, 75% threshold, V3.2 behaviour, main branch or GitHub Pages deployment is changed. V6.0 remains blocked until current and historical nominal coverage, source definitions, vintage/calibration and integration gates are independently certified.
