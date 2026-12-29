# ONRC national insolvency archive — 2010 and partial 2011 reconciliation (2026-12-29)

Branch: `stress-v4-validation`
Lineage root requested by project: V4.2 `7f825396388c86e5d45b9d6322c17b208f3ad4e7`
Current BNR source reconciliation: `b9a0cf39cfceb28ca7a611992654c8ea0dc483fa`

## Archived national observations

The branch contains two ONRC historical tables, both explicitly national and labelled as firms entering the scope of Law 85/2006:

1. Calendar 2010: 12 monthly values, summing to 21,692.
2. Calendar 2011: January–November only, 11 monthly values, summing to 17,829; December 2011 is missing.

The 2010 source recorded by the adapter is:
`https://www.onrc.ro/documente/presa/comunicat_12_01_2011/5-L85-1.pdf`

The 2011 source recorded by the adapter is:
`https://www.onrc.ro/documente/presa/comunicat_23_12_2011/5-L85-1.pdf`

The 2011 monthly values in the archived adapter are 1,243; 1,650; 2,189; 2,110; 1,985; 1,802; 1,724; 562; 719; 1,783; and 2,062 (January–November). Do not annualise this partial total or infer December.

## Live source availability on 2026-12-29

Both official ONRC PDF URLs returned the ONRC maintenance response rather than PDF bytes when opened during this run. Therefore the stored archive values and their automated arithmetic checks were inspected, but the original PDF contents could not be freshly re-read in this run. This is a source-access limitation, not evidence that the stored figures are false or newly verified.

The adapter does not provide verified publication dates for these historical PDFs. Keep `published:null`; the current retrieval/inspection date must not be substituted for an unknown original release date.

## Definition and comparability

- Unit: firms / legal entities counted in the ONRC table.
- Frequency: monthly.
- Scope: national.
- Legal reference in the adapter: firms entering scope of Law 85/2006.
- Publication date: unknown for both archived PDFs.
- Download/retrieval date: original archival download date not available in the adapter; live recheck on 2026-12-29 returned maintenance HTML.
- Seasonal adjustment: none documented; raw monthly counts.
- Vintage: unavailable; point-in-time imports correctly return no rows.
- Comparability: the historical legal-entry count must not be assumed identical to current insolvency-opening counts without a legal-definition and process-stage bridge.

The 2010 and partial-2011 series do not fill the later national bankruptcy/insolvency gap. They must not be extended by developer-only insolvency data, snapshot stocks, or Eurostat indices.

## Actions evidence inspected

On checkpoint `dafd0130180e644f8ff401bf73adc3c1e0b38331`, ONRC archive run 360 completed successfully. Its actual job output reported:
- 2010 adapter: 12 months; annual arithmetic total 21,692; point-in-time output empty; engine eligibility false.
- 2011 adapter: 23 combined months including the 2010 base; partial-2011 total 17,829; missing month explicitly `2011-12`; point-in-time output empty; engine eligibility false.

The successful run validates the repository archive's structure and arithmetic, not fresh retrieval of the ONRC PDFs and not completeness of a national series after 2011.

## V5.6 decision

Retain the archived observations for research only and keep `engineEligible=false`. A future import requires renewed access to the primary PDFs or equivalent signed/official ONRC data, verified original publication dates, explicit definition continuity, and a complete later national series. Do not claim the 2011 partial total as an annual value.

No change to the fixed nominal basket, 75% current/historical gates, V3.2, production weights, main, or GitHub Pages is authorised.

## Evidence

- ONRC 2010 PDF: https://www.onrc.ro/documente/presa/comunicat_12_01_2011/5-L85-1.pdf
- ONRC 2011 PDF: https://www.onrc.ro/documente/presa/comunicat_23_12_2011/5-L85-1.pdf
- 2010 adapter: https://github.com/atelierolah-droid/economic-radar/blob/stress-v4-validation/stress_v56_onrc_history.js
- 2011 adapter: https://github.com/atelierolah-droid/economic-radar/blob/stress-v4-validation/stress_v561_onrc_history.js
