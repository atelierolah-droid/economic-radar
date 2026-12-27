# V5.8 real-data gate — executable-source inspection (2026-12-27)

Branch: `stress-v4-validation`
Inspected checkpoint: `f33059838cb217295a925015c23c535b74a603b8`
Requested lineage root retained: V4.2 `7f825396388c86e5d45b9d6322c17b208f3ad4e7`

This is a code-and-archive inspection, not a score calculation or release approval.

## What the executable V5.8 test actually proves

`stress_v58.test.js` constructs its own basket:
- six domains from `stress_v4.js`;
- four synthetic series per domain (24 total);
- 40 generated monthly observations per series, from 2020-01 through 2023-04;
- source label is the literal `test fixture`.

The tests establish behavior for omitted synthetic series, nominal-weight loss, domain gates, and sensitivity. They do **not** load the production archives and do not establish current or historical nominal coverage of the production basket.

`stress_v58.js` computes a per-domain equal-share missing weight as `domains[domain] / number_of_basket_series_in_domain`. The current test fixture has equal counts within each domain. Before using this evaluator for the production basket, the production basket definition and its immutable per-series weights must be supplied and validated; equal within-domain allocation must not be assumed if the actual basket differs.

## Actual archive facts observed in the branch

### BNR
- `stress_v55_bnr_history.js`: monthly source archive is method-separated; current monthly ABE segment has 37 observations in methodology metadata, but score eligibility remains false.
- `stress_v55_bnr_quarterly_history.js`: `IAICT_RCNNABE`, quarterly percent, 49 numeric observations from 2014-Q3 to 2026-Q3; missing published cells are not interpolated; publication vintages are null; point-in-time import deliberately returns no rows.
- Monthly and quarterly frequencies are not interchangeable. The quarterly series cannot fill monthly basket periods.

### ONRC
- `insolvencies.json` is exactly an empty array.
- `onrc_monthly_v90.json` contains registration and identified-developer fields; these are not national insolvency or bankruptcy counts.
- `stress_v56_onrc_history.js` has 12 monthly national observations for 2010 and reconciles to 21,692. It explicitly has no verified publication date, and its point-in-time import is empty.
- `onrc_history.json` is a sparse snapshot series with changing snapshot dates and fields. Snapshot counts are not a monthly flow series and must not be converted into one.

### ANCPI
- `stress_v57_ancpi_history.js` has 18 annual observations (2010–2018), two indicators, with the source definition recorded as unverified.
- It is explicitly ineligible for engine use. It supplies neither a continuous monthly series nor release vintages.
- The November 2026 ANCPI release is a separate recent monthly data point; it does not fill the missing historical monthly sequence.

## Actions evidence on the inspected checkpoint

The six push workflows associated with the evidence checkpoint completed successfully:
- BNR live reconciliation: passed;
- BNR archive integrity: passed;
- ONRC archive: passed;
- ANCPI archive: passed;
- V5.8 coverage tests: passed;
- V4 tests: passed.

The coverage job ran only `node --test stress_v58.test.js`. A successful test of synthetic fixtures is not evidence of production-data coverage. The archive jobs also preserve `engineEligible=false` for the incomplete series.

## Exact blockers before a real V5.8 calculation

1. A versioned production basket manifest with immutable series IDs, domain assignments, exact nominal weights, units, direction, frequency, seasonal treatment, freshness limits, and historical start/end requirements is needed.
2. Each manifest ID must map to a real archive adapter and an explicit observation/release-vintage record. No proxy series, developer subset, interpolation, or index-to-count conversion is allowed.
3. The evaluator must calculate coverage twice against the same manifest: at the latest valid as-of date and at every historical evaluation date, with publication-vintage filtering where available.
4. Both nominal coverage gates remain at least 75%. Missing vintage must not be treated as known-at-the-time.
5. The evaluator must emit per-series exclusions and evidence, and must fail closed if the basket manifest or source mapping is incomplete.

No real coverage percentage or official score is asserted in this checkpoint. The experimental score remains non-publishable. No main merge or Pages deployment is authorised. Preserve V3.2 and all existing site functions.
