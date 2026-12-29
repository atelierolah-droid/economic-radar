# BNR NPL historical source audit

Audit date: 2026-12-27
Branch: stress-v4-validation
Scope: official BNR historical evidence for the banking-system non-performing-loan ratio.

## Newly documented structural break: January 2012 IFRS transition

The BNR Monthly Bulletin explicitly states that, starting in January 2012, alignment of the chart of accounts and financial/prudential reporting with IFRS meant that some earlier loan-quality ratios based on financial statements and the numerator “overdue and doubtful claims” could no longer be calculated. BNR replaced them with three different ratios:
1. net impaired assets of non-bank customers / net loan portfolio of non-bank customers;
2. net impaired assets of non-bank customers / total net assets;
3. net impaired assets of non-bank customers / total liabilities.

These are not the same numerator/denominator as the later ABE NPL ratio. They must be represented as distinct indicator definitions and must not be spliced into a single continuous NPL series.

The current ABE NPL ratio is defined using gross carrying amounts in FINREP F18.00: the gross carrying amount of non-performing loans and advances (lines 005, 070, 191 and 221, column 60) divided by the total gross carrying amount of loans and advances (same lines, column 10). Under the ABE/CRR definition, non-performing exposures include defaulted exposures under CRR Article 178, accounting-impaired exposures, specified probation/restructured exposures and certain off-balance-sheet commitments and financial guarantees under Article 47a(3).

Official source documenting the break and formula:
https://www.bnr.ro/uploads/2026-09buletinlunar-iulie_documentpdf_545_1788780813.pdf#page=77

The retrieved Monthly Bulletin is the July 2026 issue (published in the September 2026 upload path). The page is an explanatory methodological note, not a historical raw data table. Its upload/download timestamp is not inferred from the URL.

Implementation consequence:
- keep pre-2012 “overdue and doubtful claims” based ratios in a separate legacy regime;
- keep the three post-IFRS impairment ratios separate from ABE NPL;
- keep ABE NPL as its own FINREP/CRR regime;
- do not use a change in the label “NPL” as evidence of methodological continuity;
- no observations or score weights are changed by this note.

## Newly verified official source

BNR, *Financial Stability Report*, June 2022, printed page 64 / PDF page 65, Graph 3.10:

https://www.bnr.ro/uploads/publicatii/RSF_062022.pdf#page=65

The graph covers annual observations from 2014 through 2021 and March 2022. The indexed textual extraction describes the plotted NPL-rate labels as values read approximately from the chart:

- 2014: approximately 20.7%
- 2015: approximately 13.5%
- 2016: approximately 9.6%
- 2017: approximately 6.4%
- 2018: approximately 5.0%
- 2019: approximately 4.1%
- 2020: approximately 3.8%
- 2021: approximately 3.4%
- March 2022: approximately 3.3%

BNR, *Financial Stability Report*, June 2021, printed page 53 / PDF page 74, Graph 3.11, independently shows a quarterly/monthly path from December 2014 to March 2021, but its values are graphical rather than a machine-readable table:

https://www.bnr.ro/uploads/publicatii/RSF_2021.pdf#page=74

## Ingestion decision

These chart readings are discovery evidence only. They are **not added as exact observations** to `stress_v55_bnr_history.js`, because digitising chart pixels or rounded labels would introduce unverified precision and would not recover the complete monthly history.

They are not eligible for the monthly fixed-basket score, 36-observation history gate, point-in-time reconstruction, or nominal coverage numerator. Do not interpolate between chart points.

## Current exact statistical series

The latest directly tabulated BNR ABE NPL series remains the October 2026 Monthly Bulletin, table 11.1, printed pages 55–56. The relevant continuation containing the latest observations is printed page 56, which is PDF page 46 (PDF page numbering, not the printed page number):

https://www.bnr.ro/uploads/2026-12-08buletinlunarnr.102026_documentpdf_545_1796733546.pdf#page=46

- Observation period ends: 2026-10-31
- Value: 2.91 percent
- Bulletin publication date: 2026-12-08
- Download date: not recorded; do not infer it from the publication date.
- Definition: ABE non-performing exposures under CRR Article 47a(3), with FINREP F18.00 gross carrying amounts; keep separate from accounting impairment ratios and sector-specific corporate NPL rates.

The BNR monthly bulletin archive currently lists October 2026 as its latest issue:

https://www.bnr.ro/12058-buletine-lunare

## Methodological and coverage constraints

1. Preserve the existing separate methodology regimes in the adapter; do not splice national, pre-2012 legacy ratios, post-2012 IFRS impairment ratios, and ABE NPL.
2. A publication date is not a download timestamp.
3. Historical chart values are not point-in-time vintages unless the original release date is evidenced.
4. Annual or chart-derived observations do not satisfy a monthly-history gate.
5. Keep `monthlyCoverageEligible=false` until the official monthly archive is sufficiently complete, methodologically compatible, and vintage-dated.
6. Keep the 75% nominal fixed-basket coverage threshold unchanged for both current and historical calculations.
7. Do not enable this series in the engine based on this source audit alone.

## Result

This audit adds an official methodological break date and explicit definitions. It adds no numeric observation and does not increase monthly coverage.

## New December 2026 publication check

The BNR *Financial Stability Report*, December 2026, was approved by the BNR Board on 2026-12-14 and states that its analysis uses information available through 2026-12-02. This is the report's information cut-off, not a download timestamp and not a substitute for each underlying observation's release vintage.

Official source:
https://www.bnr.ro/uploads/2026-12-15raportasuprastabilit%C4%83%C8%9Biifinanciare-decembrie2026_documentpdf_545_1797332307.pdf

The report distinguishes three NPL concepts that must remain separate:
- Banking-system aggregate NPL: 2.9% in September 2026 (rounded narrative figure; the monthly statistical bulletin's 2.95% is the more precise publication for the same reference period).
- Non-financial corporations' bank-loan NPL: 5.8% in September 2026, versus 5.1% in September 2025.
- Within non-financial corporations, the report gives 4.6% for corporations and 6.3% for SMEs in September 2026.

The corporate figure is not the banking-system aggregate and must never be substituted into the aggregate series or the fixed-basket score. The report's sectoral charts contain additional breakdowns; values read approximately from charts remain discovery evidence unless an exact table or machine-readable official series is found.

The report also states that the banking-system aggregate NPL ratio was 2.9% in September 2026 and above the EU average. This is not numerically reconciled with the 2.95% exact value in the December 8 monthly bulletin: conventional rounding to one decimal percentage point would produce 3.0%. The available publications do not establish whether truncation, different underlying inputs, perimeter, or calculation convention explains the difference. Preserve both source values and mark the discrepancy unresolved; do not describe them as consistent after rounding.

Provenance distinctions:
- Report publication/document date: 2026-12-15 (report approved 2026-12-14).
- Information cut-off: 2026-12-02.
- Observation date for the quoted NPL rates: 2026-09-30 (corporate sector rates are reported for September 2026).
- Download timestamp: unavailable; do not invent one.

Source navigation: https://www.bnr.ro/1877-sondaje-date-statistice lists the BNR statistical item “Volumul creditelor și a ratei creditelor neperformante pentru companiile nefinanciare” as updated in September 2026. The page identifies the series but the public HTML extraction in this run did not expose a direct downloadable data file or API endpoint. Continue only through a documented, distinct attempt to obtain the underlying data; do not claim that the series was downloaded.

This update is documentary only. It adds no numeric observation, does not increase monthly-history coverage, does not change `monthlyCoverageEligible=false`, does not change the 75% threshold, and does not enable the NPL series in the engine.

## Newly recovered exact quarterly BNR series — interactive database

Distinct retrieval attempt completed on 2026-12-25: the BNR interactive-database report endpoint exposes the exact series **IAICT_RCNNABE**, “Rata creditelor neperformante potrivit definiției ABE”, in percent. The report explicitly warns that observations are provisional and may be revised periodically.

Official report URL:
https://www.bnr.ro/report?i=eNrzdPR0DokPcvbzc3Ry1QEAHoQD7w

The report currently returns 49 consecutive quarterly observations from 2014-Q3 through 2026-Q3. 2014-Q1 and Q2, and all earlier quarters displayed by the report, are missing (“-”); they are not imputed. The exact quarterly values are preserved in `stress_v55_bnr_quarterly_history.js`, series code IAICT_RCNNABE, with one row per quarter. Latest observation: 2026-Q3 = 2.95%.

Metadata and limitations:
- Frequency: quarterly; unit: percent.
- Scope: aggregate indicators for credit institutions, not the corporate-only NPL series and not the IFN portfolio.
- Definition: ABE NPL ratio (the report's explicit label).
- Provisional/revision status: explicitly stated by BNR.
- Report publication date: not exposed on the report page.
- Download/retrieval timestamp: not exposed by the source; do not infer it from this audit date.
- Vintage history: not supplied. The adapter therefore returns no observations for point-in-time requests.
- Eligibility: quarterly archive only; never count these observations as monthly coverage and never feed them into the monthly fixed-basket score.

The quarterly series is a materially better official historical path than chart digitisation. It supplies 49 exact quarterly observations, but it does not meet the monthly-frequency gate or establish historical publication vintages. Keep `monthlyCoverageEligible=false`, `engineEligible=false`, and the 75% fixed-basket threshold unchanged.

The official report is accessible as HTML and was independently opened during this audit; its displayed rows include 2026-Q3 2.95, 2026-Q2 2.89, 2025-Q4 2.71, 2014-Q4 20.71 and 2014-Q3 21.47. The absence of values before 2014-Q3 is explicit in the report, not a local extraction failure.


## Additional accounting-classification transition: IFRS 9 from 1 January 2018

BNR's *Annual Report 2025*, printed page 146, footnote 1, states that the ABE non-performing loans and advances ratio is calculated under BNR Order 9/2017 and that the new IFRS 9 accounting standard was implemented from 1 January 2018. Official source: https://www.bnr.ro/uploads/2025-6raportanual_documentpdf_545_1782459656.pdf#page=147.

This is recorded separately from the January 2012 legacy accounting/reporting discontinuity. IFRS 9 changes the accounting impairment-classification context relevant to the Article 47a(3) NPE definition, but the reviewed source does not establish a numeric discontinuity in the ABE ratio itself on that date. Therefore it is a classification-transition marker and a reason to preserve source vintage and reporting metadata, not permission to splice legacy impairment ratios into ABE NPL or to mechanically adjust the series.


## Update 2026-12-27 — exact monthly archive recovered from BNR bulletins

A distinct bulletin-by-bulletin retrieval pass recovered **37 consecutive month-end ABE NPL observations from 2023-10-31 through 2026-10-31**. These are exact table values, not chart digitisation, interpolation, or developer-specific observations. The rows are preserved in `stress_v55_bnr_history.js` and exposed separately by `importMonthlyHistory()`.

Recovered source segments and BNR-stated data-availability cut-offs:

| Observation segment | Official BNR bulletin | Data available at | PDF table page |
|---|---|---:|---:|
| 2023-10 | October 2024 | 2024-12-27 | 61 |
| 2023-11 to 2023-12; 2024-06 to 2024-11 | November 2024 | 2025-01-27 | 59 |
| 2024-01 to 2024-05 | January 2025 | 2025-03-25 | 46 |
| 2024-12 and 2025-01 | July 2025 | 2025-09-23 | 59 |
| 2025-02 to 2025-04 | February 2026 | 2026-04-27 | 57 |
| 2025-05 | May 2026 | 2026-07-23 | 57 |
| 2025-06 | June 2026 | 2026-08-06 | 46 |
| 2025-07 to 2025-09 | July 2026 | 2026-09-07 | 46 |
| 2025-10 to 2026-10 | October 2026 | 2026-12-08 | 46 |

Official bulletin URLs:
- https://www.bnr.ro/uploads/2024-10buletinlunar_documentpdf_545_1735563881.pdf#page=61
- https://www.bnr.ro/uploads/2024-11buletinlunar_documentpdf_545_1738241598.pdf#page=59
- https://www.bnr.ro/uploads/2025-03-07buletinlunarnr.012025_documentpdf_545_1741348451.pdf#page=46
- https://www.bnr.ro/uploads/2025-09-08buletinlunarnr.72025_documentpdf_545_1759227020.pdf#page=59
- https://www.bnr.ro/uploads/2026-04-08buletinullunarnr.22026_documentpdf_545_1777461859.pdf#page=57
- https://www.bnr.ro/uploads/2026-07-07buletinlunarmai2026_documentpdf_545_1785403308.pdf#page=57
- https://www.bnr.ro/uploads/2026-08buletinlunar-iunie_documentpdf_545_1786017884.pdf#page=46
- https://www.bnr.ro/uploads/2026-09buletinlunar-iulie_documentpdf_545_1788780813.pdf#page=46
- https://www.bnr.ro/uploads/2026-12-08buletinlunarnr.102026_documentpdf_545_1796733546.pdf#page=46

The table values are month-end stock ratios in percent. They are not seasonally adjusted. The 2025-01 reporting-framework transition is retained as a distinct method regime (`EBA-FINREP-2025-3117`); the underlying ABE NPL definition continues to reference CRR Article 47a(3). The series is kept out of the score pending calibration and vintage controls.

### Revisions preserved rather than overwritten silently

The current snapshot records five explicit changes between BNR bulletin vintages:

- 2024-12: 2.46 → 2.48.
- 2025-01: 2.50 → 2.52.
- 2025-12: 2.69 → 2.71.
- 2026-01: 2.71 → 2.72.
- 2026-02: 2.73 → 2.74.

For the first nine recovered 2025 observations, the adapter records the bulletin's stated `dataAvailableAt` cut-off separately from `publicationDate`, `published`, and `downloadDate`. Those publication/download fields remain null where an exact date is not evidenced. The latest October 2026 bulletin has a verified document publication date of 2026-12-08; this is not represented as the original first-release date for every observation in that bulletin.

### Eligibility decision after recovery

- Monthly continuity: **37 consecutive observations**, enough for the 36-observation monthly history window.
- Monthly continuity is 37 consecutive observations, but `monthlyCoverageEligible=false` remains the explicit scoring/coverage gate until the vintage and calibration checks are complete.
- `pointInTimeEligible=false`: historical bulletins do not provide a complete per-observation first-publication vintage archive. BNR-stated data-availability cut-offs are not silently promoted to release dates.
- `engineEligible=false`: calibration, revision-aware point-in-time treatment and V5.8 nominal-coverage review remain pending.
- The fixed-basket scoring registry is unchanged; the existing ECB NPL feed remains the scoring input for now.
- The 75% nominal fixed-basket threshold is unchanged. No score, weight or threshold is relaxed.

The exact quarterly BNR interactive-database archive remains a separate 49-observation series from 2014-Q3 to 2026-Q3. It is not merged into the monthly archive and does not count as monthly coverage.

This update supersedes the earlier statement in this audit that monthly coverage remained incomplete. It does **not** make the BNR series eligible for the score or a point-in-time backtest.


### Automated PDF extraction limitation recorded

A read-only CI experiment attempted to reconcile the 37 monthly rows directly from nine official BNR PDFs with `pdftotext`. The PDFs are reachable, but the same `11.1` heading is repeated in the statistical tables and the methodological appendix, and the extracted multi-page layout does not preserve the NPL table consistently enough for a safe automated row parser. This is a PDF-layout/parser limitation, **not** an unavailable BNR source. The experimental parser was removed rather than weakening checks or accepting unverified rows. The monthly values remain linked to the exact official bulletin pages and covered by deterministic archive/provenance/revision tests; the independent quarterly interactive-database reconciliation remains live-validated by GitHub Actions. No monthly row is described as having passed an automated PDF reconciliation.


## Supervisory-reporting timeline corrected — 2026-12-27

The adapter previously represented the 2021/451 and 2024/3117 transition with imprecise dates. The official EUR-Lex acts distinguish the dates as follows:

- **2021-06-28:** Regulation (EU) 2021/451 applies from 28 June 2021 and repeals Regulation (EU) 680/2014. EUR-Lex: https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32021R0451
- **2025-01-01:** Article 25 of Regulation (EU) 2024/3117 provides that 2021/451 ceases to apply from 1 January 2025 subject to specified transitional exceptions. This is not the full application date of 2024/3117. EUR-Lex: https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=OJ:L_202403117
- **2025-06-28:** Article 26 of Regulation (EU) 2024/3117 states that it applies from 28 June 2025. This is distinct from the partial cessation date above.

The 2025 amendment Regulation (EU) 2025/2475 further changes transitional wording for a limited reporting provision. EUR-Lex: https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32025R2475

These are supervisory-reporting framework dates, not proof of a numerical discontinuity in the BNR NPL time series. The adapter therefore records them as separate metadata events and does not splice, shift, or adjust observations on the basis of regulation dates alone. A numerical break requires overlapping source observations or an explicit BNR methodological reconciliation.

The dates of adoption, publication, entry into force, application, reporting reference period, first public release, and local download are separate concepts. The adapter must not populate a publication vintage from a PDF URL or file timestamp.


## 2026-12-27 — corporate NPL size-segment reconciliation

The BNR Financial Stability Report, December 2026, separates three corporate-population rates for 2026-09-30:
- 5.8% for the aggregate non-financial-corporations bank-loan portfolio;
- 4.6% for corporations;
- 6.3% for small and medium-sized enterprises (SMEs).

The aggregate corporate rate and the two size-segment rates are different population cuts. They are not substitutes for the banking-system-wide aggregate ABE NPL ratio. For the same September 2026 reference date, the December 15 report states 2.9%, while the December 8 monthly bulletin reports 2.95%. Under conventional rounding to one decimal percentage point, 2.95% would round to 3.0%, not 2.9%. The publications do not establish whether the difference is due to truncation, a different unrounded input, perimeter, or calculation convention. Treat the cross-publication discrepancy as unresolved; retain both source observations with their own precision and do not mark them as numerically reconciled. The adapter stores the three corporate snapshots separately, with one-decimal precision and the report publication date 2026-12-15. They are descriptive cross-checks only and are not added as observations to the fixed-basket NPL series.

Official source: https://www.bnr.ro/uploads/2026-12-15raportasuprastabilit%C4%83%C8%9Biifinanciare-decembrie2026_documentpdf_545_1797332307.pdf#page=54 (corporate size split); page 53 (aggregate non-financial corporations).

No monthly history coverage, score, nominal weight, point-in-time eligibility, or 75% threshold is changed by this addition.


## 2026-12-29 — archival access route and pre-2014 exact-data boundary

A fresh search of official BNR material found historical NPL discussion and chart-only observations, but did not recover an exact machine-readable monthly series before the already archived 2023-10 to 2026-10 window or an exact full pre-2014 monthly ABE-compatible series. For example, the December 2023 Financial Stability Report contains a chart on zombie-firm NPLs with approximate values read from the graphic; those values are a different restricted population and are not an aggregate banking-system NPL series. They are not imported.

Official BNR archive access route identified: https://www.bnr.ro/1669-formular-de-acces-arhiva-bnr. BNR states that archival fonds are consulted in person in its study room, by prior application and appointment, subject to availability. The published schedule is Tuesday and Thursday 10:00–14:00; the study room is closed in August and December. The application requires applicant identity, profession/institution, home address, identity-document details, research purpose, email and telephone. No application was submitted by this automated repository task, and no access or appointment is claimed.

This creates a specific external dependency for older primary records: an authorised researcher must submit the BNR archive application and obtain access to the relevant historical statistical bulletins/underlying series. The repository automation cannot supply the applicant's identity details or attend the physical archive. Until primary exact observations and their publication dates are obtained, pre-2012 legacy indicators, chart readings and approximate graph labels remain separate and ineligible.

The BNR Monthly Bulletin October 2026, published 2026-12-08, explicitly notes that statistical data are those available on 2026-12-08 and that some observations are provisional and may be revised in later publications. This is a bulletin-level data-availability statement, not an individual first-release vintage for every row. The exact ABE ratio formula remains gross NPL loans and advances / gross total loans and advances, FINREP F18.00 lines 005, 070, 191 and 221, columns 60 / 10 respectively. The latest exact monthly observation remains 2026-10 = 2.91%.

Sources checked in this pass:
- BNR archive access and appointment form: https://www.bnr.ro/1669-formular-de-acces-arhiva-bnr
- BNR Monthly Bulletin October 2026, notes and table 11.1: https://www.bnr.ro/uploads/2026-12-08buletinlunarnr.102026_documentpdf_545_1796733546.pdf#page=46
- BNR Financial Stability Report December 2023, chart on zombie-firm NPL (discovery only, not aggregate exact series): https://www.bnr.ro/uploads/publicatii/RSF2023_2.pdf#page=112

No observation is added, no score or weight changes, no nominal coverage is increased, and monthly/point-in-time/engine eligibility remain false. The 75% nominal fixed-basket gate is unchanged.
