# V5.6–V5.7 official source qualification — 2026-12-27

Review date: 2026-12-27 (Europe/Bucharest)
Branch: stress-v4-validation
Reviewed branch HEAD: ee3c8c7a468527a4174cf207280b4edd46a9c17c
Base requested by project owner: 7f825396388c86e5d45b9d6322c17b208f3ad4e7 (historical anchor; do not reset branch to it)

## V5.5 BNR decision

The BNR route is not wholly unavailable. The aggregate ABE NPL statistical series IAICT_RCNNABE is accessible through the official interactive report and has 49 exact quarterly observations from 2014-Q3 to 2026-Q3. It is quarterly, in percent, provisional/revisable, and has no release-vintage or download timestamp in the exposed report. It must remain separate from the monthly ABE series and from corporate-only NPL.

The monthly bulletin provides an exact aggregate ABE table through October 2026. The code records a 37-month recent monthly window, but historical rows outside the directly verified row-level citations remain archival-only. The corporate NPL file is a separate BNR public-interest item whose inventory entry has no downloadable URL. Do not claim that corporate monthly raw data have been recovered.

Methodology remains split into: pre-2012 national overdue/doubtful measures; post-2012 IFRS impairment ratios; ABE/FINREP gross NPL under CRR Article 47a(3). The 2014, 2018, 2021 and 2025 reporting/accounting transitions remain explicit metadata, not proof that the formula changed in each case.

## V5.6 ONRC — national insolvencies

The current adapter `stress_v56_onrc_history.js` validates 12 monthly national observations for 2010 and an annual total of 21,692. The source is an ONRC PDF communiqué:
https://www.onrc.ro/documente/presa/comunicat_12_01_2011/5-L85-1.pdf

Limits:
- This is a historical one-year national series, not a current 2026 series.
- Unit: firms/proceedings as tabulated by ONRC; retain the source's exact definition and do not relabel it as bankruptcies.
- Publication date per observation is not available in the adapter.
- The adapter deliberately returns no point-in-time rows because publication vintages are missing.
- The related 2025–2026 ONRC portal exposes online Statistics RC and BPI statistical services, but the public landing page does not expose a machine-readable national monthly download or an open API endpoint.
- ONRC's BPI is a publication/procedure register; counts of publications must not be equated automatically with unique firms entering insolvency.
- Bankruptcy/faliment counts are not present in the recovered 2010 series and must not be inferred from insolvency counts.
- Do not use developer-only insolvency data as a national proxy.

Official access points checked:
https://myportal.onrc.ro/?page_id=56
https://myportal.onrc.ro/?page_id=567
https://www.onrc.ro/documente/Flyer_online.pdf#page=3

Next data required for a national current adapter: official monthly national series with a stable definition (unique firms entering insolvency vs case/procedure events), monthly reference period, exact values, release date per vintage, revision policy, and a distinct bankruptcy/faliment series if that concept is to be measured.

## V5.7 ANCPI — transaction and mortgage qualification

The official ANCPI homepage currently exposes cadastral registration statistics. The retrieved page reports 1,260,762 properties registered by county during 2026, status date 2026-12-03:
https://ancpi.ro/

This is a cadastral registration/recording count, not the number of property sale transactions and not the number/value of mortgages. It is excluded from transaction and mortgage indicators. The page also reports cumulative registered properties (11,409,038), which is a stock and not a transaction flow.

ANCPI search pages also describe a backlog in e-Terra processing during August 2026; this is a potential operational distortion for registration/processing counts, not a direct measurement of sales or mortgage originations:
https://www.ancpi.ro/?s=tranzactii+

Do not substitute:
- cadastral registrations for sale transactions;
- property registrations for mortgage contracts;
- cadastral stock for monthly market flow;
- counts of applications processed for completed transfers.

Required V5.7 source: official monthly national transactions/transfer counts and mortgage registrations or mortgage amounts, with units, reference periods, geography, definition, publication dates, release vintages, revisions, and any seasonal adjustment clearly recorded.

## Repository and release controls

At review:
- `stress-v4-validation` HEAD: `ee3c8c7a468527a4174cf207280b4edd46a9c17c`.
- `main` HEAD: `ab2c896a5b630547c4bd2c58a647cd69ca3b11ae`.
- The branches share merge base `c4aae9b0f74e52769020f8f3fb53483874e30e76`; GitHub compare reports divergence (354 commits on main not on this branch; 314 commits on this branch not on main).
- Do not merge, reset, force-push, or publish from this branch until a reviewed integration plan resolves this divergence.
- Latest branch-specific ONRC archive run before this note: https://github.com/atelierolah-droid/economic-radar/actions/runs/52030690770. Its assertions passed: 12 months, annual total 21,692, historical cutoff import length 6, point-in-time import length 0, engineEligible false. This proves adapter invariants only; it does not prove a current national time series or score eligibility.
- Main's latest Pages deployment is not evidence that the research branch is validated or integrated.

The nominal fixed-basket coverage threshold remains 75% for both current and historical periods. No weights, score inputs, historical observations, V3.2 behaviour, main, or Pages are changed by this source qualification. No score is certified by this document.
