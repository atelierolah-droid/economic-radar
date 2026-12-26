# BNR NPL historical source audit

Audit date: 2026-12-26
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

The report also states that the banking-system aggregate NPL ratio was 2.9% in September 2026 and above the EU average. This is consistent with the 2.95% exact value in the December 8 monthly bulletin after rounding, not evidence of a revision.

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
