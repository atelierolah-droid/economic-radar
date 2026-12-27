# ANCPI November 2026 live source recheck

Review/retrieval date: 2026-12-27 (Europe/Bucharest)
Branch HEAD at review: eb38a220a49ba35bb6a0a388c03df92cdd1e95bf

## Freshly verified release

ANCPI's November 2026 communiqué was published on 2026-12-03. The communiqué is reproduced by AGERPRES at:
https://agerpres.ro/comunicate/2026/12/03/comunicat-de-presa---agentia-nationala-de-cadastru-si-publicitate-imobiliara--1618788

For national territory and reference month 2026-11:

| Indicator | Value | Unit / interpretation |
|---|---:|---|
| Properties sold | 45,268 | Count of properties (houses, land, apartments) subject to recorded sales |
| Mortgage operations | 27,790 | Count of mortgage registration operations; not loan value or unique credit contracts |
| Future-goods registration and reception operations | 635 | Separate administrative operation under Law 207/2025 |

Comparisons stated in the release:
- Sales: 10,419 fewer than October 2026; 4,791 fewer than November 2025.
- Mortgage operations: 6,043 fewer than November 2025.
- Sales are registrations of property transfers, not transaction values or prices.

The release does not state seasonal adjustment. The observations must be labelled not_stated, not seasonally adjusted by assumption. A single November observation does not permit seasonal estimation or a robust monthly trend.

## Provenance distinctions

- Reference period: 2026-11.
- Communiqué publication date: 2026-12-03.
- Independent recheck/retrieval date: 2026-12-27.
- Original file download timestamp: not exposed by the reproduced communiqué; not invented.
- Source channel: AGERPRES republication of an ANCPI press communiqué, not a direct machine-readable ANCPI API response.
- Geography: national, with county breakdown in the communiqué.
- Frequency: monthly.
- Revision/vintage history: not supplied by this release.

## Integration decision

stress_v57_ancpi_current.js already stores these three values as separate observations and keeps engineEligible=false. This recheck confirms the values and publication date; it does not add another observation or increase historical coverage.

Do not merge the 635 future-goods operations into completed sales; treat mortgage registration operations as mortgage credit amounts; interpret the counts as seasonally adjusted; extrapolate this one monthly point into a full monthly series; or use it to satisfy the fixed-basket historical gate.

The existing ANCPI archive has separate historical-definition problems: older intabulare drepturi reale principale counts are not automatically equivalent to the modern monthly property-sales series, and older mortgage totals have unresolved scope. Preserve the definition break and keep the adapter outside the score until the official monthly series is reconciled.

## Release gate

No score input, weight, basket, coverage numerator, 75% threshold, V3.2 behaviour, main, or Pages is changed by this recheck. The fixed nominal basket must still pass both current and historical 75% gates before any release.
