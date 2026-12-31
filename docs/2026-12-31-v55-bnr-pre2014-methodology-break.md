# V5.5 BNR — pre-2014 definition and population break (2026-12-31)

## Finding from official BNR publications

The current quarterly adapter `stress_v55_bnr_quarterly_history.js` starts at 2014-Q3 and uses series `IAICT_RCNNABE`. It must not be extended backwards by copying older headline NPL ratios without a bridge.

### 1. BNR historical comparison, December 2014

BNR's *Analysis of CHF-denominated loans* (published February 2015), chart 8, shows two non-comparable reporting populations:

- December 2008–April 2014*: banks reporting under the standard approach for minimum credit-risk capital requirements only.
- March 2014–November 2014: all banks, including standard-approach and IRB banks.

The chart reports (percent of total loan portfolio) 2.8, 7.9, 11.9, 14.3, 18.2, 21.9 and 22.2 for Dec-2008, Dec-2009, Dec-2010, Dec-2011, Dec-2012, Dec-2013 and Apr-2014* in the first population; and 20.4, 19.2, 15.3 and 14.9 for Mar-2014, Jun-2014, Sep-2014 and Nov-2014 in the all-bank population. These are source-chart observations, not values for the current ABE series.

The same publication defines NPL as gross exposure of loans and related interest overdue more than 90 days and/or subject to legal proceedings. It notes Romanian credit institutions applied IFRS from January 2012.

### 2. EBA definition boundary

BNR's December 2016 Financial Stability Report footnote 43 states that from April 2015 the EBA definition was used: loans overdue more than 90 days and/or loans for which it is unlikely the borrower will meet payment obligations in full without collateral enforcement.

BNR's 2021 Annual Report states that following IFRS 9 implementation on 1 January 2018 and BNR Order 9/2017, the EBA NPL ratio is gross carrying amount of non-performing loans and advances divided by total gross carrying amount of loans and advances.

### 3. Implementation consequence

- Do not splice the 2008–2014 headline ratios into `IAICT_RCNNABE` history.
- Keep the old standard-approach-only population separate from the all-bank population.
- Keep the April 2015 EBA-definition boundary explicit.
- Keep the 1 January 2018 IFRS 9 / BNR Order 9/2017 accounting-definition note explicit.
- Do not infer missing 2014-Q1/Q2 or earlier quarterly values from chart labels.
- Do not activate any legacy values in the stress score without a row-level official series and a documented population/definition bridge.
- The current adapter remains 2014-Q3–2026-Q3 (49 numeric quarters); this document does not add observations or change eligibility.

## Sources and dates

1. BNR, *Analysis of CHF-denominated loans*, 10 February 2015, chart 8, p. 62. Source URL: https://www.bnr.ro/uploads/publicatii/E20150210Guv.pdf
2. BNR, *Financial Stability Report*, December 2016, p. 47, footnote 43. Source URL: https://bnr.ro/files/d/Pubs_ro/RSF/RSF2016dec.pdf
3. BNR, *Annual Report 2021*, p. 151, Table 6.4 and footnote 1. Source URL: https://www.bnr.ro/uploads/2021-7-annualreport_documentpdf_545_1733481473.pdf

Publication dates are those of the cited BNR publications. Retrieval date: 2026-12-31. The sources do not provide observation-level release vintages for the historical chart values; point-in-time eligibility remains false.
