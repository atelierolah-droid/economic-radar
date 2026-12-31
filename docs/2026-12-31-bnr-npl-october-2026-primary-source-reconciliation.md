# BNR NPL October 2026: primary-source reconciliation

Checked: 2026-12-31
Branch: stress-v4-validation
Scope: V5.5 source and methodology evidence only; no score or basket change.

## Primary source

BNR, Buletin lunar — Octombrie 2026, statistical section.
Publication/data cutoff stated by BNR: data available on 8 December 2026; some observations are provisional and may be revised.
PDF:
https://www.bnr.ro/uploads/2026-12-08buletinlunarnr.102026_documentpdf_545_1796733546.pdf

Table 11.1, printed pages 55–56, gives the ABE NPL ratio:
- 2025 Oct 2.90%; Nov 2.72%; Dec 2.71%.
- 2026 Jan 2.72%; Feb 2.74%; Mar 2.83%; Apr 2.84%; May 2.92%; Jun 2.89%; Jul 2.92%; Aug 2.89%; Sep 2.95%; Oct 2.91%.

The table says the prudential indicators cover Romanian legal-entity banks only. The table unit is percent. BNR's symbols distinguish missing data (...) from zero (—) and values below 0.5 (0).

## Exact definition

The methodological notes on printed page 87 state that the ABE NPL ratio is:
gross carrying amount of non-performing loans and advances (FINREP F18.00, lines 005, 070, 191, 221, column 60)
divided by
total gross carrying amount of loans and advances (same lines, column 10).

The non-performing exposure definition references CRR Article 47a(3), including defaulted exposures, accounting-impaired exposures, specified probation/restructuring cases, and relevant off-balance-sheet commitments/financial guarantees.

## Methodological boundary

BNR states that from January 2012, the move to IFRS and aligned reporting meant some former asset-quality indicators based on financial statements and the "overdue and doubtful claims" numerator could no longer be calculated; they were replaced by net impaired-asset ratios. Do not splice those ratios into the ABE NPL series.

The current ABE NPL series is documented as based on supervisory reporting from June 2014. BNR also notes successive EU supervisory reporting regulations: 680/2014, replaced in June 2021 by 451/2021, and from 1 January 2025 by 3117/2024. The regulatory reporting change is a provenance/version boundary to document, not evidence by itself of a discontinuity in the NPL definition. Keep the ratio definition and reporting-template vintage explicit.

## Existing adapter reconciliation

The repository's monthly ABE adapter is reported by the existing live reconciliation workflow as 37 consecutive observations, October 2023–October 2026. The October 2026 value should reconcile to 2.91%. Do not add a duplicate observation if already present. Do not extend the series with quarterly or annual observations, and do not infer missing vintage values.

## Release boundary

This source reconciliation does not change V3.2, fixed-basket membership, nominal weights, either 75% gate, score, main, or GitHub Pages. It does not certify V5.8 coverage or V6.0 readiness. Download/access date is not the publication date; preserve BNR's stated 8 December 2026 data cutoff separately from the bulletin's issue/publication date.
