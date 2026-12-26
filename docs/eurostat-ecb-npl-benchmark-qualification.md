# Eurostat/ECB NPL benchmark qualification — 2026-12-26

## Purpose
A read-only annual comparator for V5.11. This series is not interchangeable with, and must not be concatenated into, the BNR `IAICT_RCNNABE` series.

## Official dataset
- Eurostat online code: `tipsbd10`
- DOI: `10.2908/tipsbd10`
- Data provider: European Central Bank (ECB), consolidated banking data.
- Query dimensions: `freq=A`, `geo=RO`, `unit=PC`.
- Unit: percent of gross loans.
- Frequency/reference period: annual/calendar year.
- Published coverage shown by Eurostat on 2026-12-26: 2014–2025.
- Last data update shown by Eurostat: 2026-09-30 21:00.
- Retrieval time in this run: 2026-12-26; it is not a publication vintage.

Official dataset page: https://ec.europa.eu/eurostat/databrowser/view/tipsbd10/default/table
Official API query: https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/tipsbd10?freq=A&geo=RO&unit=PC
Metadata: https://ec.europa.eu/eurostat/cache/metadata/en/tipsbd_esms.htm

## Definition and perimeter
Eurostat describes NPLs as loans (other than held for trading) that are materially more than 90 days past due, or where the debtor is assessed unlikely to pay in full without realisation of collateral, irrespective of past-due amount/days. The harmonised EBA supervisory definition applies since end-2014.

The reporting sector includes domestic banking groups and stand-alone banks, foreign-controlled subsidiaries and foreign-controlled branches, all institutions. Domestically controlled banks are consolidated across borders/sectors at the prudential consolidation perimeter.

This differs from the BNR monthly/quarterly series documented in this repository, whose stated scope is banks that are Romanian legal entities. A level difference is therefore not automatically a data error and must not be interpreted as a pure methodological break without a population bridge.

## Seasonality, revisions and point-in-time
- Annual observations: no seasonal adjustment is applicable to the annual series.
- Eurostat metadata states data may be affected by sample/perimeter changes and that introduction of EBA ITS in 2014 can affect comparability.
- Dataset page reports a latest data update, but does not provide a complete per-observation first-release vintage in the retrieved metadata.
- No point-in-time eligibility is asserted.
- No publication timestamp is inferred from the data-update timestamp.
- Missing cells must remain missing; they are never converted to zero or interpolated.

## Implementation boundary
`stress_v511_eurostat_npl_benchmark.js` fetches the official JSON-stat endpoint and extracts only Romania/annual/percent observations. The live workflow validates the current published series. Parser tests use a small synthetic JSON-stat fixture solely to test dimension indexing; fixture values are not archived or used as economic observations.

The adapter reports `comparisonEligible:false` and `engineEligible:false` pending a verified live run, an explicit perimeter bridge, and the project's no-look-ahead validation. It does not change V3.2, the fixed basket, weights, score, or either 75% coverage gate.

## Source evidence
- Eurostat dataset page and definition: https://ec.europa.eu/eurostat/databrowser/view/tipsbd10/default/table
- Eurostat consolidated banking data metadata: https://ec.europa.eu/eurostat/cache/metadata/en/tipsbd_esms.htm
- BNR source used for the Romanian legal-entity comparison: https://www.bnr.ro/report?i=eNrzdPR0DokPcvbzc3Ry1QEAHoQD7w