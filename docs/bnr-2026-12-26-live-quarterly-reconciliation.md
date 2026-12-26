# BNR live quarterly reconciliation — 2026-12-26

## Result

The GitHub Actions job `reconcile-official-quarterly-series` completed successfully against branch `stress-v4-validation` at commit `8d530bb49a67abc4670ac0ca39c5084e42e75478`.

- Workflow run: https://github.com/atelierolah-droid/economic-radar/actions/runs/51971782993
- Job ID: `160688144927`
- Checkout SHA recorded in the job log: `8d530bb49a67abc4670ac0ca39c5084e42e75478`
- Live fetch and reconciliation completed at 2026-12-26 15:59:16 UTC.
- Official BNR endpoint: https://www.bnr.ro/report?i=eNrzdPR0DokPcvbzc3Ry1QEAHoQD7w
- Series code: `IAICT_RCNNABE`
- Definition: ABE non-performing-loan ratio
- Unit: percent
- Frequency: quarterly

## Reconciled cells

| Result | Count |
|---|---:|
| Numeric observations matching the repository archive | 49 |
| Explicitly unavailable cells in the published table | 27 |
| Total quarterly cells checked | 76 |
| First numeric observation | 2014-Q3 |
| Last numeric observation | 2026-Q3 |

The live job emitted `status: verified`, `monthlyCoverageEligible: false`, and `pointInTimeEligible: false`.

## Interpretation and limits

1. The endpoint exposes 49 numeric quarterly observations from 2014-Q3 through 2026-Q3 and 27 earlier cells without numeric values. The unavailable cells are not zeroes and are not interpolated.
2. This quarterly series does not fill the separate monthly historical NPL series.
3. The BNR endpoint marks the observations provisional/revisable but does not supply release-vintage timestamps. Therefore the series is not point-in-time eligible.
4. The live reconciliation verifies that the repository's 49 archived values match the current published table. It does not establish historical vintage accuracy or 75% fixed-basket coverage.
5. The series must not be silently mixed with pre-ABE accounting impairment ratios or with corporate/household/sector-specific snapshots.

## Reproduction

Run:

```sh
node stress_v55_bnr_live_source_check.js
```

The check is read-only. It rejects duplicate periods, changed numeric values, unexpected numeric values in previously unavailable cells, and a changed cell count. It does not write downloaded data into the economic-stress engine.

## Publication status

No score recalculation, weight change, threshold relaxation, merge to `main`, or GitHub Pages publication is authorized by this reconciliation alone. V3.2 and the fixed 75% nominal-coverage requirement remain unchanged.
