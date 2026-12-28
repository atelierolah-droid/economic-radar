# ONRC national insolvency history — source and access audit

Audit date: 2026-12-28
Branch: stress-v4-validation
Scope: national legal-person insolvencies/bankruptcies; explicitly not real-estate developers.

## Existing numeric archive in this repository

The current adapter `stress_v56_onrc_history.js` contains 12 monthly counts for 2010, totaling 21,692. It cites the ONRC statistical PDF:
https://www.onrc.ro/documente/presa/comunicat_12_01_2011/5-L85-1.pdf

The adapter deliberately has:
- `engineEligible=false`;
- `published=null` for all monthly rows;
- `pointInTime` import returning no rows;
- a blocker stating that the legal-entry definition is not reconciled to later snapshot series, bankruptcy counts are absent, and the original release date is unverified.

These 12 values are an historical ONRC statistical series, but they are not yet a complete national monthly series for the fixed-basket indicator. The annual sum is a reconciliation of those 12 rows, not evidence of full historical continuity.

## Distinct official access paths checked

1. **ONRC public portal — 2026-12-28.** The current portal exposes separate online services for Commercial Register statistics and BPI services, including BPI online, debtor/person search, BPI summary, and BPI statistics:
   https://myportal.onrc.ro/?page_id=56
   The public portal landing page does not itself expose a downloadable national monthly time series of unique debtors entering insolvency and bankruptcy, with a stable machine-readable endpoint and publication vintages.

2. **BPI public-service description.** ONRC describes searches by bulletin number, debtor name, tax identifier, registration number, court case and publication interval. Returned records include debtor identity, procedural act, act date, court case, bulletin number/date and procedure type:
   https://www.onrc.ro/documente/Flyer_online.pdf
   This is an act/publication search, not automatically a count of unique debtors entering a procedure. Counting BPI acts as insolvency cases would overcount repeat publications and procedural stages.

3. **ONRC system migration — official procurement specification, 2024.** ONRC states that the new integrated system migrated Commercial Register, BPI, Beneficial Ownership and Litigation data from the previous structures, for records registered since 1990; it also states that activity moved exclusively to the new portal from 2024-07-26 after a 2024-07-19 to 2024-07-25 technical transition:
   https://www.onrc.ro/documente/achizitii/2024/25.09.2024/14942091202410_CAIET%20DE%20SARCINI-signed.pdf
   This is an important source-system break for reproducibility and extraction, but it does not prove a statistical-definition break. Any pre/post-2024 series needs a reconciliation on stable debtor IDs, procedure-entry dates and procedure categories.

4. **Historical ONRC statistical publication.** A 2016 ONRC administrative document explicitly lists “societăți intrate în insolvență” among statistical series:
   https://www.onrc.ro/statistici/2016/aprilie/image2016-05-27-125140.pdf
   This confirms the historical publication category, but does not supply a complete 1990–present monthly archive.

5. **BPI publication workflow.** ONRC's instructions state that insolvency procedural acts are transmitted electronically for BPI publication:
   https://www.onrc.ro/documente/Instructiune.pdf
   A BPI publication date is not necessarily the court's procedure-entry date. The two dates must remain distinct.

## Required statistical definition before a national adapter can be eligible

The target series must count unique legal-person debtors entering a defined insolvency/bankruptcy procedure during the reference month, nationally. It must not count:
- BPI publications or procedural acts;
- repeat notices for an existing debtor/procedure;
- dissolved/struck-off firms unless separately defined;
- developer-only populations;
- court filings that did not result in an opened procedure.

Required row-level fields for a defensible reconstruction:
- stable debtor identifier (CUI or a privacy-safe stable key);
- procedure/case identifier;
- procedure type and legal basis;
- court decision/order date and effective procedure-entry date;
- BPI publication date and bulletin number;
- source-system provenance and extraction date;
- original publication/release date for each aggregate vintage, where available.

Monthly aggregation must count each debtor once under a declared rule (first entry into the relevant procedure), with bankruptcy/faliment separated from general insolvency unless the historical ONRC table explicitly combines them. No monthly values may be inferred from bulletin-act counts.

## Eligibility and next gate

- Existing 2010 monthly archive: retain as source-verified historical snapshot, but keep out of score.
- Complete national monthly continuity: not established.
- Unique-debtor reconciliation: not established.
- Bankruptcy/faliment series: not separately recovered.
- Observation-level publication vintages: not established.
- `engineEligible=false` remains mandatory.
- The nominal fixed-basket threshold remains 75% for current and historical coverage.
- No weights, scores, BNR series, V3.2 functions, `main`, or GitHub Pages deployment are changed by this audit.

## Conclusion

The public source is not wholly inaccessible: ONRC exposes historical statistical PDFs and BPI search/statistics services. The missing item is a reproducible national monthly export or authorized data extract that permits unique-debtor and procedure-entry reconciliation across the 2024 system migration, with bankruptcy categories and publication vintages. Until ONRC provides that extract or an equivalent official machine-readable series, do not extend the 2010 monthly counts, count BPI acts as debtors, or enable this indicator.
