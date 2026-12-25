# BNR official public-records inventory — corporate NPL file access gap

Review date: 2026-12-25
Branch: `stress-v4-validation`
Reviewed HEAD before this change: `129435089a2ad4eda6ad69e46f9f83ec58cbfb49`

## New primary-source discovery

BNR's official list of documents of public interest explicitly lists, as item 14:

> Fișierul privind volumul creditelor și a ratei creditelor neperformante pentru companiile nefinanciare

The same inventory lists item 15 as the interactive statistical database. Item 14 has an empty link cell in the published inventory; item 15 links to the interactive database.

Official inventory PDF:
https://www.bnr.ro/uploads/editor/1181640403.pdf#page=2

Official statistical landing page:
https://www.bnr.ro/1877-sondaje-date-statistice

The inventory is evidence that BNR formally identifies a dedicated file for corporate loan volumes and NPL rates. It is **not** evidence that the file itself is currently downloadable from the public page: the inventory supplies no URL, filename, format, endpoint, publication cadence, or historical vintage.

## Separate public-source checks in this run

1. Opened the BNR statistical landing page. It exposes the page navigation and statistical categories, but the rendered page does not expose a link to item 14's file.
2. Opened the official BNR public-interest inventory PDF. Item 14's link field is blank; item 15's interactive-database link is present.
3. Rechecked the December 2026 Financial Stability Report. It reports corporate NPL of 5.8% in September 2026 and shows a monthly chart from December 2020 to September 2026, but the reviewed publication does not provide the underlying exact monthly table.
4. Rechecked the October 2026 Monthly Bulletin table 11.1. It provides exact aggregate ABE NPL values through October 2026, but it is not the corporate-only series.

## Exact missing material

To implement a defensible corporate NPL historical adapter, BNR must expose or provide:
- the item-14 file itself (or its current official URL/API endpoint);
- machine-readable monthly reference periods and exact values;
- exact indicator definition, numerator, denominator and population/scope;
- release/publication date per vintage, distinct from download time;
- revision history or an explicit statement that vintages are unavailable;
- currency and sector breakdown metadata, where applicable.

The September 2026 corporate value of 5.8% remains a published point observation only. The chart is discovery evidence; no chart digitisation, interpolation or invented monthly values are permitted.

## Integration decision

- Do not substitute corporate NPL for aggregate banking-system ABE NPL.
- Do not infer exact monthly observations from chart pixels.
- Do not count this file as monthly coverage until the primary file and metadata are retrieved and validated.
- Keep BNR quarterly ABE observations separate from monthly observations.
- Keep point-in-time queries empty wherever release vintage is unavailable.
- Keep the fixed nominal coverage threshold at 75% for current and historical periods.
- No score, weights, V3.2 behaviour, `main`, or Pages deployment is changed by this source-access record.

## Next permitted action

Do not repeat the same page-open/search sequence. The next meaningful retrieval requires the actual item-14 file URL/attachment from BNR or an authorised machine-readable export/API. If that cannot be obtained, continue with the already documented national ONRC and ANCPI source gaps; do not use developer-only proxies.
