# BNR CRC dataset qualification — not a historical aggregate NPL series

Review date: 2026-12-29
Branch: `stress-v4-validation`
Verified parent HEAD: `8450f8508423bd74718beccc3b4fbfd19370b63e`

## Newly retrieved official BNR source

BNR, *Centrala Riscului de Credit (CRC) — Indicatori agregați privind informațiile de risc de credit raportate de persoanele declarante*, official metadata PDF:

https://www.bnr.ro/uploads/editor/1625934175.pdf

The document identifies the compiling unit as BNR, Direcția Statistică / Serviciul statistică riscului de credit. The PDF carries a metadata update date of 11 February 2025.

## What this source actually measures

The CRC aggregates concern reported credit-risk information for a debtor and operations in RON and foreign currency. The reporting threshold is an exposure of at least RON 20,000 per reporting person and debtor (PDF pp. 1–2).

The published indicator families include:
- reporting-person type (credit institutions; IFN + e-money/payment institutions; total reporting persons);
- exposure type and amount (granted, owed, overdue);
- overdue buckets A–H and off-balance-sheet loans;
- debtors in reorganisation, liquidation, insolvency and bankruptcy;
- activity sectors and currency.

The metadata describes arrears buckets: type E 91–180 days, F 181 days–1 year, G 1–5 years, H over 5 years, plus separate off-balance-sheet items. The definitions and reporter population are documented in the PDF, including the Regulation BNR no. 2/2012 framework.

## Why this is not the missing NPL ratio

This CRC publication is not a time series of the system-wide prudential NPL ratio:
- it is an exposure/debtor risk-information aggregate, not a FINREP F18.00 numerator divided by a matching total-loans denominator;
- its reporting threshold is RON 20,000, so it is not the same population as the aggregate banking prudential ratio;
- arrears buckets E–H do not capture all unlikely-to-pay exposures before 90 days;
- special debtor states (insolvency/bankruptcy) are not equivalent to the CRR Article 47a(3) NPL classification;
- it includes reporting-person categories beyond Romanian legal-person banks, including IFNs and foreign branches in the CRC framework.

Therefore CRC overdue amounts, debtor counts, insolvency and bankruptcy categories must not be used as a proxy for the missing aggregate NPL ratio or spliced into the BNR ABE series.

## Use allowed in Economic Radar

Keep this source as a separate contextual/diagnostic data family only if exact dated observations are separately retrieved and their population, thresholds, units and release dates are preserved. It receives no NPL basket coverage credit and no NPL score input.

The current BNR ABE aggregate remains separate: quarterly code `IAICT_RCNNABE`, 49 numeric observations from 2014-Q3 to 2026-Q3, with 27 explicit unavailable earlier cells; the BNR endpoint does not supply release vintages. The monthly ABE series remains separately sourced from BNR Monthly Bulletin table 11.1 and is not made point-in-time by this CRC document.

## Provenance and dates

- Source institution: BNR.
- Document type: official statistical metadata for CRC aggregate indicators.
- Metadata update shown in PDF: 2025-02-11.
- Download/retrieval date: 2026-12-29 (this review); this is not a publication vintage for any underlying observation.
- Unit families: RON amounts, counts of debtors/queries and overdue-duration categories, depending on indicator; no single NPL percentage unit is supplied by this metadata.
- Frequency and historical availability: this PDF does not establish a complete historical numeric release series or vintage archive. Do not infer either from the existence of the metadata.

## Release gate

No numeric rows are added. No BNR adapter, nominal weight, 75% current/historical coverage gate, calibration, point-in-time status, V3.2 behaviour, `main`, or GitHub Pages is changed.
