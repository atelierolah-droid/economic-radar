# BNR monthly NPL recovery — November 2024 bulletin

Audit/retrieval date: 2026-12-26  
Branch: `stress-v4-validation`  
Priority: V5.5

## Official source and exact recovery

BNR, *Buletin lunar — Noiembrie 2024*, statistical section, table 11.1, printed pages 55–56:

https://www.bnr.ro/uploads/2024-11buletinlunar_documentpdf_545_1736513112.pdf#page=46

The PDF front matter states that statistical data used were those available on 10 January 2025 and warns that some data are provisional and may be revised in later publications. That date is recorded as the information cut-off, **not** asserted to be the publication date. A precise first-publication timestamp and a download timestamp are not independently exposed by the retrieved document; both remain null.

The exact ABE NPL percentages recovered from table 11.1 are:

| Observation period | NPL (%) |
|---|---:|
| 2024-06-30 | 2.49 |
| 2024-07-31 | 2.55 |
| 2024-08-31 | 2.56 |
| 2024-09-30 | 2.54 |
| 2024-10-31 | 2.45 |
| 2024-11-30 | 2.41 |

The table also reproduces 2023-11 (2.42), 2023-12 (2.37), and 2024-01 through 2024-05, already represented in the adapter from the March 2025 bulletin. These overlapping values are not duplicated.

## Definition and comparability

The bulletin identifies the ABE NPL ratio under CRR Article 47a(3). The detailed BNR methodology note defines it as gross carrying amount of non-performing loans and advances (FINREP F18.00 lines 005, 070, 191 and 221, column 60) divided by gross carrying amount of total loans and advances (same lines, column 10).

The source's table heading in the November 2024 PDF is extracted as “ABR” in one text rendering, while the footnote explicitly describes ABE/CRR Article 47a(3). The adapter retains the standardized ABE method identifier and the exact source URL; it does not treat the OCR/text-rendering typo as a separate methodology.

## Provenance and limitations

- Frequency: monthly.
- Unit: percent.
- Scope: prudential indicators for Romanian legal-person banks, as stated in table footnote 2.
- Observation dates: month-end.
- Source: BNR November 2024 Monthly Bulletin, table 11.1.
- Information available to bulletin: 2025-01-10.
- Publication date: unknown from this retrieved source; do not infer from upload path or file identifier.
- Download date: unknown; do not infer from document metadata or retrieval date.
- Revision status: bulletin-wide warning says some data are provisional; the NPL rows are not individually marked. No per-row provisional flag is assigned.
- Seasonal adjustment: not specified for this ratio; do not seasonally adjust or label it seasonally adjusted.
- Point-in-time: not eligible because first-publication vintage is not established.
- Engine eligibility: false. This recovery extends exact historical evidence but does not by itself establish the full monthly archive, fixed-basket coverage, or the 75% threshold.

## Implementation

Six exact monthly observations were appended to the existing `EBA-FINREP-2024-bulletin` regime in `stress_v55_bnr_history.js`. They remain separated from legacy BNR-standard and post-2012 impairment ratios. The test suite checks the exact six values, source identity, unknown publication vintage and continued ineligibility.

No interpolation, chart digitisation, or fabricated vintage was used. No score, weights, V3.2 behaviour, 75% threshold, main branch or GitHub Pages deployment was changed.
