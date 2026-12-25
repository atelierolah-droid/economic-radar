# ONRC national insolvency evidence — 2026-12-25

Branch: stress-v4-validation
Scope: national insolvency / bankruptcy evidence only. No developer-only proxy is used.

## Newly verified exact historical ONRC monthly tables (2010–2011)

Two primary ONRC PDF tables are publicly readable and provide national monthly counts of firms entering the scope of Law 85/2006:

- 2010 table: https://www.onrc.ro/documente/presa/comunicat_12_01_2011/5-L85-1.pdf
  - January–December 2010: 12 exact monthly observations.
  - National monthly values: 2,031; 1,976; 2,130; 1,571; 1,512; 1,878; 1,941; 900; 1,406; 2,095; 2,082; 2,170.
  - Reconciled annual total: 21,692.
- 2011 table: https://www.onrc.ro/documente/presa/comunicat_23_12_2011/5-L85-1.pdf
  - January–November 2011: 11 exact monthly observations.
  - National monthly values: 1,243; 1,650; 2,189; 2,110; 1,985; 1,802; 1,724; 562; 719; 1,783; 2,062.
  - Reconciled January–November subtotal: 17,829.
  - December 2011 is not present in the source and remains missing; do not infer it.

Both documents' cover/title line says “Legea 85/2009”, while the table heading says “Legea 85/2006”. The governing Romanian insolvency law referenced in the table body is Law 85/2006; preserve this source-label inconsistency in provenance rather than silently normalising the PDF title. The unit is firms entering the scope of the law, not unique-debtor counts proven by a deduplication specification and not a count of bankruptcies alone.

The 2010 second-page CAEN classification subtotals do not reconcile to the all-firm national monthly totals (the page-2 total is 19,558 versus 21,692 on page 1). Do not use the CAEN breakdown as if it were a complete partition of the national total. The first-page national total row is the source for the aggregate adapter.

The 2011 PDF is dated in its URL path 23_12_2011 and contains January–November only. This path is not by itself a verified publication timestamp; adapter publication dates remain null. Download/retrieval timestamps are not supplied by the PDF and must not be inferred.

The existing adapters `stress_v56_onrc_history.js` and `stress_v561_onrc_history.js` preserve the 12 + 11 observations separately by period and source. Their CI validation confirms:
- 2010: 12 months and annual total 21,692;
- 2011: 11 months, subtotal 17,829, missing month December;
- point-in-time queries return no observations because per-release publication vintage metadata is unavailable;
- `engineEligible=false`.

These 23 observations are a real historical extension, but they do not form a continuous modern time series and do not establish current 2024–2026 coverage. They must not be spliced into the 2024–2026 attributed ONRC totals without a definition bridge, nor used to claim a complete monthly backtest or the 75% fixed-basket coverage threshold.

## Evidence discovered for 2024–September 2026

ONRC Director Valentina Burdescu's statements at a specialist event on 2026-10-27 were reported by AGERPRES. This is an attributed official statement relayed by a news agency, **not a downloaded ONRC statistical workbook or raw BPI extract**. It is retained as discovery evidence and is not yet score-eligible.

Source: https://agerpres.ro/economic/2026/10/27/burdescu-onrc-in-doi-ani-si-noua-luni-20-567-de-proceduri-de-insolventa-au-fost-deschise-majoritatea--1607391

Reported national counts:
- 2024: 7,417 opened insolvency procedures.
- 2025: 7,786 opened insolvency procedures.
- January–September 2026: 5,364 opened insolvency procedures.
- Cumulative 2024–September 2026: 20,567 opened procedures.
- Of the cumulative procedures, 18,739 were bankruptcy procedures (including simplified bankruptcy and procedures transitioned to bankruptcy); this is a procedural status/count, not an additional disjoint cohort to add to 20,567.
- 2025: 380 approved reorganisation plans.
- January–September 2026: 351 approved reorganisation plans.
- 15,111 procedures were still pending before courts at the time of the statement.
- 18,395 procedures were closed with deregistration during 2024–September 2026.
- 671 procedures closed with return to the prior situation during the same period.

The statement also mentions approximately 1.5–1.6 million active juridical/economic registrations, explicitly including PFA, individual enterprises and family enterprises. This is an estimate and a mixed population; it must not be used as a denominator for a corporate-only insolvency rate.

## Definitions and anti-double-counting rules

1. An opened insolvency procedure is a flow of court procedure openings, not a count of unique firms unless the source explicitly deduplicates legal entities.
2. Bankruptcy procedures are a subset/status within opened insolvency procedures. Never add 18,739 to 20,567.
3. Reorganisation plans are events within the insolvency process, not additional insolvency openings.
4. Pending and closed procedures are stocks/outcomes for the stated cumulative period; do not sum them with openings.
5. The 2026 figure covers January–September only. Do not annualise it.
6. Do not infer monthly seasonality or monthly observations from annual/cumulative totals.
7. Do not substitute developer insolvencies or construction-sector counts for national all-sector ONRC data.
8. The active-registration estimate includes multiple legal forms and is not a compatible denominator for a corporate-only rate.
9. Keep the 2010–2011 Law 85/2006 statistical tables separate from later BPI procedure/status counts until an explicit legal and definitional bridge is evidenced.

## Provenance and timing

- 2010 source: ONRC PDF at the URL above; reference period January–December 2010; frequency monthly; unit firms; exact national total 21,692.
- 2011 source: ONRC PDF at the URL above; reference period January–November 2011; frequency monthly; unit firms; subtotal 17,829; December missing.
- PDF URL path labels: 2011-01-12 and 2011-12-23 respectively; these are URL-path clues, not verified document publication timestamps.
- PDF download timestamps: unavailable.
- Revision/vintage history for the historical tables: not supplied.
- 2024–September 2026 statement date and AGERPRES publication date: 2026-10-27.
- Statistical unit for the recent statement: procedures, not necessarily unique debtors.
- Revision/vintage history for the recent statement: not supplied.
- Primary ONRC machine-readable 2024–2026 workbook/API: still required.

## Distinct official-source access attempts for current BPI statistics

1. ONRC's official portal lists the BPI statistical service ("Statistici BPI") and free "Persoane publicate în BPI" lookup. The BPI service description says statistics can be consulted by bulletin, debtor, tax identifier, registration number, court file and publication interval. This confirms that a structured official statistics service exists, but does not itself provide a public bulk time-series export.
   - Official portal/service description: https://myportal.onrc.ro/?page_id=567
   - ONRC BPI service information: https://www.onrc.ro/documente/Flyer_online.pdf
2. ONRC's legacy statistics endpoints were separately attempted through search/open for the statistics index and direct XLS/PDF paths. The returned pages were "Request Rejected", so the underlying current files could not be retrieved in that attempt.
3. The public BERC portal was checked separately and returned "Serviciul este indisponibil" at the time of retrieval: https://portal.berc.onrc.ro/
4. AGERPRES's 2026-10-27 report was used only as attributed discovery evidence from the ONRC director, not as a substitute for the unavailable primary 2024–2026 workbook.

Exact missing access/data for the current period:
- A downloadable ONRC BPI statistics export or authorised API/endpoint;
- the underlying monthly/quarterly national table, with separate procedure-opening and bankruptcy-status counts;
- publication dates and any revisions/vintage metadata;
- clear deduplication rules (procedures versus unique debtors) and compatible population denominator.

## Ingestion decision

The 2010–2011 observations are retained as a separate historical archive and are not eligible for the monthly stress score, fixed-basket nominal coverage numerator, or point-in-time backtest. The 2024–2026 attributed statement is not a primary machine-readable series and is also not score-eligible. Do not splice these regimes or infer the missing months.

Required next retrieval:
- Official ONRC annual statistical releases / BPI statistical exports with period, procedure type, unit, publication date and revision metadata.
- A machine-readable monthly or quarterly national series for 2024–2026, if maintained.
- A documented unique-debtor versus procedure-count definition.
- Compatible denominator series before calculating rates.

The fixed 75% nominal coverage threshold is unchanged. This documentation adds no eligible observation to the monthly score and changes no score, weight, domain, V3.2 behaviour, main branch or Pages deployment.
