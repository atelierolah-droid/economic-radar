# Live official-source evidence checkpoint — 2026-12-27

Branch: `stress-v4-validation`
HEAD inspected before this commit: `8ce011b6b1e96ee873b554a3a278d420a10f9d54`
Base lineage retained: V4.2 `7f825396388c86e5d45b9d6322c17b208f3ad4e7`
Research/retrieval date: 2026-12-27 (UTC date)
Purpose: record newly rechecked public-source facts; this is evidence documentation, not a score input.

## BNR — corporate credit quality

Official Financial Stability Report, December 2026, published 2026-12-15:
https://www.bnr.ro/uploads/2026-12-15raportasuprastabilit%C4%83%C8%9Biifinanciare-decembrie2026_documentpdf_545_1797332307.pdf

For September 2026 the report states:
- bank credit to non-financial corporations: RON 224.9 billion;
- annual growth: 6.0%;
- foreign-currency corporate credit stock annual change: +17.2%;
- RON corporate credit stock annual change: -4.9%;
- foreign-currency share of corporate portfolio: 54.3%, versus 49.1% in September 2025;
- corporate NPL ratio: 5.8%, up 0.6 percentage points year-on-year.

These are corporate-sector measures. They must not be substituted for the aggregate banking-system NPL series, household NPL, mortgage NPL, consumer-credit NPL, or IFN NPL. The same report gives household bank NPL 2.87%, mortgage NPL 1.58%, and bank consumer NPL 5.02% for September 2026; these populations remain separate.

BNR also reports aggregate banking-system NPL around 2.9% in September 2026 and a European gap that has been widening. The exact ABE aggregate quarterly endpoint reconciliation in the current branch remains:
- series: `IAICT_RCNNABE`;
- numeric quarterly observations: 49;
- explicit unavailable cells: 27;
- first numeric quarter: 2014-Q3;
- last numeric quarter: 2026-Q3;
- monthly eligibility: false;
- point-in-time eligibility: false;
- reason: quarterly frequency, unavailable cells, and no release-vintage timestamp on the endpoint.

Live Actions evidence at inspected HEAD:
https://github.com/atelierolah-droid/economic-radar/actions/runs/52053797931
The job log reports `status=verified`, 49 numeric quarterly observations and 27 unavailable cells. This is source reconciliation, not engine eligibility.

## ANCPI — November 2026

ANCPI press release reproduced by AGERPRES, published 2026-12-03:
https://agerpres.ro/comunicate/2026/12/03/comunicat-de-presa---agentia-nationala-de-cadastru-si-publicitate-imobiliara--1618788

National counts for November 2026:
- sold properties: 45,268 units;
- mortgages: 27,790 operations;
- future-goods registration/acceptance operations: 635.

The 635 future-goods operations are a separate administrative category under Law 207/2025 and are not completed sales. Mortgage operations are counts of registrations/operations, not mortgage loan amounts or new credit volumes. The sold-property count is a count of properties, not transaction value or prices.

Publication date is 2026-12-03. Retrieval/recheck date for this checkpoint is 2026-12-27. No release-vintage archive is established by this single release.

## Eurostat / INS business bankruptcies

Romania national metadata for `sts_tot_rb`, last metadata update 2026-06-08:
https://ec.europa.eu/eurostat/cache/metadata/EN/sts_tot_rb_esms_ro.htm

The national metadata describes quarterly absolute legal-unit bankruptcy-procedure counts collected from Trade Register/SBR and transmitted by INS, while the public dissemination dataset `sts_rb_q` is an index (2015=100), not the absolute count payload. Bankruptcy here means a legal unit starting the procedure of being declared bankrupt by court declaration. It is not identical to all insolvency proceedings, final firm deaths, or monthly BPI publications.

Existing branch qualification correctly records that the public index endpoint cannot be reverse-engineered into absolute counts. The index is not eligible for the fixed nominal basket and contributes zero coverage. An authorised INS/ONRC absolute-count export or another official published absolute-count table is still missing.

## Coverage, vintage and release controls

- No newly observed source item in this checkpoint is inserted into the fixed nominal basket.
- Do not infer publication dates from retrieval timestamps.
- No monthly values are interpolated from quarterly BNR observations.
- Do not splice ANCPI pre-2017 broad registration concepts into post-2017 sales-only data without a documented definition bridge.
- Do not treat Eurostat index values as absolute bankruptcies.
- Do not treat ONRC developer counts as national insolvency/failure counts.
- Current and historical nominal coverage gates remain fixed at 75%; no threshold or weight change is authorised.
- This document does not establish V5.8 real-data coverage, V5.9 calibration, V5.10 vintage reconstruction, V5.11 no-look-ahead validation, or V6.0 release readiness.
- No main or GitHub Pages deployment is authorised by this evidence checkpoint.
