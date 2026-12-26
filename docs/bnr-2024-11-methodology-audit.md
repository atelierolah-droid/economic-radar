# BNR November 2024 NPL table — methodology and vintage audit

Audit date: 2026-12-26  
Target branch: `stress-v4-validation`  
Audited branch HEAD before this documentation commit: `edbbd2c366e80d5fdb4006c16352f9febd04a0df`

## Primary source and exact observations

BNR, *Buletin lunar — Noiembrie 2024*, statistical section, table 11.1 continuation, printed page 56 (PDF page 46):
https://www.bnr.ro/uploads/2024-11buletinlunar_documentpdf_545_1736513112.pdf#page=46

The table publishes the following monthly observations:

| Reference month | Published value | Unit |
|---|---:|---|
| 2024-06 | 2.49 | percent |
| 2024-07 | 2.55 | percent |
| 2024-08 | 2.56 | percent |
| 2024-09 | 2.54 | percent |
| 2024-10 | 2.45 | percent |
| 2024-11 | 2.41 | percent |

These are values printed in the source table, not graph estimates. The table also includes annual values for 2020–2023 and monthly values from November 2023 onward.

## Definition discrepancy requiring preservation

The extracted table header labels the column “Rata creditelor neperformante potrivit definiției ABR” (table 11.1, printed p. 56). However, the methodological explanation later in the same bulletin states that the NPL ratio according to the ABE definition is calculated as:

- numerator: gross carrying amount of non-performing loans and advances, FINREP F18.00 lines 005, 070, 191 and 221, column 60;
- denominator: gross carrying amount of total loans and advances, same lines, column 10;

and defines non-performing exposures by reference to CRR Article 47a(3) (methodological notes, printed p. 87).

The table label and methodological explanation therefore need source-image/manual verification before the 2024 observations are asserted to be exactly the same named ABE series as the 2025–2026 table 11.1 observations. Do not silently normalize “ABR” to “ABE”, and do not splice these rows into the later ABE series until the original PDF rendering and BNR clarification establish whether this is a typographical/OCR issue or a genuinely different label/definition.

## Reporting-framework context and known breaks

- From June 2014, the bulletin states that prudential indicators are based on bank submissions under Commission Regulation (EU) No 680/2014.
- From June 2021, Regulation (EU) No 451/2021 replaced Regulation 680/2014.
- The bulletin's methodological notes state that, from January 2012, the transition to IFRS and the aligned financial/prudential reporting system meant some former accounting-based portfolio-quality ratios (whose numerator was “overdue and doubtful receivables”) could no longer be calculated and were replaced by three net impaired-assets ratios. Those replacement ratios are not the same measure as the NPL ratio.
- The same notes define the ABE NPL ratio using FINREP F18.00 gross amounts and CRR Article 47a(3). This definition must not be retroactively assigned to pre-2012 accounting ratios.
- The 2024 table's ABR/ABE label discrepancy remains unresolved by this text extraction alone.

## Publication vintage versus reference period

The PDF front matter states that statistical data used were those available on 2025-01-10 and that some data were provisional and subject to later revision. This establishes a data-availability cut-off, not by itself a verified public release timestamp for every row.

The PDF URL contains a numeric upload identifier, but that identifier is not treated as an authoritative publication date. Keep `published: null` / point-in-time ineligible for these rows until an official BNR publication-calendar or dated release notice confirms the public release date. Do not substitute the reference month, file timestamp, crawler timestamp or download date for publication vintage.

## Ingestion decision

- Retain the six exact numeric rows in the archive with their existing source and method metadata.
- Keep them engine-ineligible and point-in-time-ineligible pending resolution of the ABR/ABE label and publication vintage.
- Do not add them to nominal monthly coverage or the fixed 75% coverage numerator while definition identity and vintage remain unresolved.
- Do not interpolate, infer a continuous series, or merge the 2024 observations with 2025–2026 ABE observations based solely on similar numeric values.

## Evidence locations

- Table 11.1 continuation and its footnotes: printed pp. 55–56, PDF page 46.
- Methodological explanation of the IFRS transition and ABE NPL formula: printed p. 87.
- Bulletin front matter: statistical data available as of 2025-01-10; provisional-data warning.
