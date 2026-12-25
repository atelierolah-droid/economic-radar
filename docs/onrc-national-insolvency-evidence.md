# ONRC national insolvency evidence — 2026-12-25

Branch: stress-v4-validation
Scope: national insolvency / bankruptcy evidence only. No developer-only proxy is used.

## Evidence discovered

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

## Provenance and timing

- Statement date: 2026-10-27.
- Reference periods: calendar 2024, calendar 2025, January–September 2026, and cumulative 2024–September 2026.
- Publication date of AGERPRES report: 2026-10-27.
- Download/retrieval timestamp: not supplied by the source; do not infer one.
- Statistical unit: procedures, not necessarily unique debtors.
- Frequency: annual and nine-month cumulative; no monthly series recovered here.
- Revision/vintage history: not supplied.
- Primary ONRC machine-readable source: still required.

## Distinct official-source access attempts

1. ONRC's official portal lists the BPI statistical service ("Statistici BPI") and free "Persoane publicate în BPI" lookup. The BPI service description says statistics can be consulted by bulletin, debtor, tax identifier, registration number, court file and publication interval. This confirms that a structured official statistics service exists, but does not itself provide a public bulk time-series export.
   - Official portal/service description: https://myportal.onrc.ro/?page_id=567
   - ONRC BPI service information: https://www.onrc.ro/documente/Flyer_online.pdf
2. ONRC's legacy statistics endpoints were separately attempted through search/open for the statistics index and direct XLS/PDF paths. The returned pages were "Request Rejected" (support IDs surfaced by the web gateway), so the underlying files could not be retrieved in this run.
3. The public BERC portal was checked separately and returned "Serviciul este indisponibil" at the time of retrieval: https://portal.berc.onrc.ro/
4. AGERPRES's 2026-10-27 report was used only as attributed discovery evidence from the ONRC director, not as a substitute for the unavailable primary workbook.

Exact missing access/data:
- A downloadable ONRC BPI statistics export or authorised API/endpoint;
- the underlying monthly/quarterly national table, with separate procedure-opening and bankruptcy-status counts;
- publication dates and any revisions/vintage metadata;
- clear deduplication rules (procedures versus unique debtors) and compatible population denominator.

## Ingestion decision

Do not ingest these values into the monthly stress score, fixed-basket nominal coverage numerator, historical monthly coverage, or point-in-time backtest. The evidence is suitable only for a clearly labelled national context panel after source-class labelling, and even that should wait for the primary ONRC source or an explicitly approved secondary-evidence policy.

Required next retrieval:
- Official ONRC annual statistical releases / BPI statistical exports with period, procedure type, unit, publication date and revision metadata.
- A machine-readable monthly or quarterly national series, if maintained.
- A documented unique-debtor versus procedure-count definition.
- Compatible denominator series before calculating rates.

The fixed 75% nominal coverage threshold is unchanged. This document adds no eligible observation and changes no score, weight, domain, V3.2 behaviour, main branch or Pages deployment.
