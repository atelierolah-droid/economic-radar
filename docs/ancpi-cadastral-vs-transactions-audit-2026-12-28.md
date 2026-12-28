# ANCPI 2026 cadastral snapshot is not the transaction/mortgage series

Audit date: 2026-12-28
Branch: stress-v4-validation
Scope: prevent cadastral registration activity from being substituted for property sales or mortgage registrations in V5.7.

## Newly checked official ANCPI pages

Two official ANCPI page snapshots were discoverable on 2026-12-28:

- Page/search snapshot labelled "Situație la data de 26.11.2026": 1,221,510 properties registered by systematic cadastre during 2026, across 41 counties.
  Source: https://www.ancpi.ro/?s=ancpi+cont+utilizator+online
- Download/statistics page labelled "Situație la data de 03.12.2026": 1,260,762 properties registered by systematic cadastre during 2026, across 41 counties; the same page also reports 11,409,038 total properties registered by systematic cadastre.
  Source: https://www.ancpi.ro/?page=download

The displayed 2026 year-to-date count differs by 39,252 between these snapshots. These are page-state observations, not a verified revision ledger: ANCPI does not expose in these page extracts the underlying monthly source file, first-publication date, revision timestamp, or row-level change log. Record the page's stated "situation as of" date separately from the date retrieved by the collector (2026-12-28). Do not infer publication date from retrieval date.

## Indicator classification

These values describe properties registered through systematic cadastral works. They are NOT:
- property sale transactions;
- mortgage registrations or cancellations;
- deeds/land-book operations counted in the monthly real-estate transaction releases.

Consequently, neither 1,221,510 nor 1,260,762 is eligible for the V5.7 transaction or mortgage series, and the 39,252 difference must not be interpreted as sales, mortgage activity, or a monthly increment. No monthly values can be derived from these two page snapshots.

## V5.7 ingestion requirements

For each transaction and mortgage series, retain independently:
- reference month;
- exact operation definition (sale/purchase transaction versus mortgage registration, modification, cancellation, etc.);
- national perimeter and any exclusions;
- unit (number of operations, not properties under systematic cadastral registration);
- original official release URL/document and page/table;
- stated data-as-of date;
- first publication date, only when explicitly evidenced;
- retrieval/download timestamp;
- later revision date/value and prior vintage, if available;
- seasonal-adjustment status (do not assume adjustment).

Do not combine transactions, mortgages, cadastral registrations, future-property registrations, or other land-book operations. Do not substitute developer-only counts.

## Decision

This lookup adds no eligible V5.7 transaction/mortgage observations and zero nominal coverage. It is a source-classification guard only. Keep V5.7 monthly transaction/mortgage eligibility false until the corresponding official monthly releases are recovered and row-verified. Keep the 75% fixed nominal coverage requirement unchanged; do not alter V3.2, weights, main, Pages, or engine eligibility.
