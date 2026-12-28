# ANCPI November 2026 sales and mortgage observations — source audit

Audit/retrieval date: 2026-12-28
Branch: stress-v4-validation
Reference period: 2026-11
Publication date: 2026-12-03 (as shown by the ANCPI-issued press release carried by AGERPRES)
Retrieval date is distinct from publication date.

## Exact national observations

The ANCPI press release for November 2026 reports:
- 45,268 real-estate properties sold nationally.
- 10,419 fewer sales than October 2026 (the release's comparison implies 55,687 in October; retain this as a reported comparison, not an independently re-extracted row in this audit).
- 4,791 fewer sales than November 2025, when 50,059 properties were sold.
- 27,790 mortgage operations nationally.
- 6,043 fewer mortgage operations than November 2025.
- 635 operations for registration and reception of future properties under Law 207/2025.

Primary institutional communication carried by AGERPRES:
https://agerpres.ro/comunicate/2026/12/03/comunicat-de-presa---agentia-nationala-de-cadastru-si-publicitate-imobiliara--1618788

## Classification and eligibility

The 45,268 figure is the national count of properties sold in the month. The 27,790 figure is the national count of mortgage operations. The release does not provide in this text a more granular decomposition of mortgage operations into new registrations, modifications, or cancellations; preserve the source label "mortgage operations" and do not relabel it as new mortgage loans or unique properties mortgaged.

The 635 future-property operations are a separate category under Law 207/2025 and must not be added to sales or mortgage totals.

These are not systematic-cadastre registration counts. Do not mix them with the annual cadastral snapshots previously excluded from V5.7.

The release states counts, not seasonally adjusted values. No seasonal adjustment is claimed. Preserve the monthly raw count and use an explicitly seasonal/calendar-adjusted transformation only if an independently documented method and complete history are available.

## Provenance fields

- Reference month: 2026-11
- Publication date: 2026-12-03
- Retrieval date: 2026-12-28
- Sales unit: properties sold (count)
- Mortgage unit: mortgage operations (count)
- Geography: Romania, national total
- Source: ANCPI communication carried by AGERPRES
- Vintage: first publication evidenced for this observation; later revision history not supplied in the release
- Seasonal adjustment: not stated; treat as raw/unadjusted
- Source precision: integer counts

## Integration decision

This is one newly verified monthly source observation for each of the sales and mortgage series. It is not a historical archive and does not by itself establish V5.7 monthly history, vintage completeness, calibration eligibility, or fixed-basket nominal coverage. Do not infer missing months or backfill historical observations.

Before engine eligibility, reconcile the official monthly release archive for all available months, confirm consistent definitions/perimeter, record each publication and retrieval date independently, and test revisions/duplicate months. Keep V5.7 engine eligibility false until those checks pass. This audit does not alter V3.2, weights, the 75% nominal/eligible threshold, the V5.8 fixed basket, main, or Pages.

## Related CI evidence

At audit time the latest branch validation runs included:
- Stress V4 validation run 364: Node tests for V4, BNR monthly/quarterly history and sector snapshots, and V5.8.
- Stress coverage recovery run 328: V5.8 unit tests only.

Those successful test runs do not validate this new source row, do not prove complete ANCPI history, and do not certify 75% coverage. A fresh workflow run against this commit is required for software validation; source eligibility remains false pending archive reconciliation.
