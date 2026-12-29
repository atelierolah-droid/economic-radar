# BNR legacy NPL source qualification — 2026-12-29

Branch: `stress-v4-validation`
Parent HEAD verified before this commit: `e08fcf166374cd227d1e04d705e594b0ada20172`
Scope: new primary-source findings for the pre-ABE period; no numeric ingestion.

## Newly opened official BNR material

### Financial Stability Report 2013

Official PDF:
https://www.bnro.ro/files/d/Pubs_ro/RSF/RSF2013.pdf

The report states that its analysis uses information available through 10 October 2013 and that the final form was approved by the BNR Board on 17 October 2013 (PDF front matter, printed pages 3–4).

The report contains a banking-institution NPL-rate chart with quarter-end labels from March 2008 through June 2013 (printed page 78 / PDF page 56). The chart is sourced to BNR and distinguishes credit institutions from IFNs. This is primary-source evidence that an earlier aggregate banking NPL path was published, but the chart extraction does not expose a machine-readable exact numeric table. Do not digitise pixels or approximate labels into observations.

The same report defines a separate corporate CRC-based NPL measure as the share of loans to companies with arrears greater than 90 days and/or judicial proceedings, with borrower-level contagion, divided by total loans to companies. It excludes overdue interest because CRC does not report it (printed note 37, PDF text around printed page 117). This corporate measure is not the aggregate banking-system ratio and must not be substituted for it.

### BNR Occasional Papers No. 15, June 2015

Official PDF:
https://bnr.ro/files/d/Pubs_en/OP/Op_15_2015.pdf

Annex 4, Table A4.1 (printed page 37 / PDF page 38 onward) provides exact quarterly NPL ratios for the household portfolio by mortgage, mortgage-backed consumer, non-mortgage consumer, local-currency and FX categories. The first listed observation is September 2008; the table continues through June 2014. These are household-segment ratios, not the aggregate banking-system NPL series.

Annex 4, Chart A4.2 provides total-loan and mortgage vintage charts from 2003-Q1, with a three-year default observation window and a stated change in the analysis interval from June 2011. This is a cohort/vintage risk measure, not a contemporaneous system-wide NPL stock ratio. It cannot fill the missing quarters of the aggregate ABE series.

The paper is authored by BNR Financial Stability Department staff, but its disclaimer states that the views are those of the authors and do not necessarily represent BNR. Treat the tables as an official BNR publication, while preserving this publication-status qualification.

## Methodological break confirmed

The BNR Financial Stability Report 2016 explicitly states that from April 2015 the NPL-rate definition used is the EBA definition: loans more than 90 days past due and/or loans for which the debtor is unlikely to repay in full without collateral enforcement, regardless of arrears or days past due.

Official source:
https://bnr.ro/files/d/Pubs_ro/RSF/RSF2016dec.pdf#page=48

This is not identical to the earlier national CRC-based corporate definition (greater than 90 days and/or judicial proceedings, borrower-level contagion, excluding overdue interest), nor to the household vintage definition in Occasional Paper 15. The change must remain an explicit regime boundary. Do not splice these series by label alone.

## Data and vintage decisions

- No new numeric observations are added to the aggregate BNR adapter.
- Chart-derived system aggregate values remain discovery-only.
- Household Table A4.1 values remain a separate segment and cannot satisfy aggregate basket coverage.
- Corporate CRC observations remain a separate population/definition.
- Loan-vintage charts remain cohort metrics, not period-end system NPL.
- Reference periods, report approval/publication dates, information cut-offs and download dates must remain distinct.
- The 2013 report information cut-off (2013-10-10) and Board approval date (2013-10-17) are documented; no file download timestamp is inferred.
- The June 2015 Occasional Paper's publication month is known; no row-level public release vintage is claimed.
- The 2016 report documents the April 2015 EBA-definition transition; it does not provide a complete vintage archive.

## Integration gate

The exact BNR ABE quarterly adapter remains separate, provisional/revisable, and non-point-in-time. Its 49 numeric observations from 2014-Q3 to 2026-Q3 remain quarterly only. The 27 earlier cells remain missing.

Do not change:
- V3.2 behaviour or public-site functions;
- nominal weights or the 75% current-and-historical fixed-basket threshold;
- score, engine eligibility, calibration, or point-in-time eligibility;
- main or GitHub Pages.

## Next admissible work

The newly located primary sources improve definition history but do not supply a machine-readable aggregate pre-2014 time series. Continue V5.5 only if BNR supplies exact aggregate rows or a downloadable official series with adequate metadata. Otherwise keep the pre-ABE aggregate history unavailable and proceed to V5.6 national ONRC/INS absolute bankruptcy series, without using developer-only proxies.
