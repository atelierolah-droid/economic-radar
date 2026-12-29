# BNR NPL annual official cross-check — 2014–2022

Inspection date: 2026-12-29
Branch: stress-v4-validation
Verified HEAD before this commit: 3c631e7f70868b18e264360070d89d10b8457170
Lineage root retained: V4.2 7f825396388c86e5d45b9d6322c17b208f3ad4e7

## Newly recovered official historical checkpoints

BNR, Financial Stability Report, June 2022, section 3.2.4, Graph 3.10:
https://www.bnr.ro/uploads/publicatii/RSF_062022.pdf#page=65

The graph's NPL-rate line gives the following annual / year-end checkpoints, in percent:

| Reference period | NPL rate (%) |
|---|---:|
| 2014 | 20.7 |
| 2015 | 13.5 |
| 2016 | 9.6 |
| 2017 | 6.4 |
| 2018 | 5.0 |
| 2019 | 4.1 |
| 2020 | 3.8 |
| 2021 | 3.4 |
| 2022-03 | 3.3 |

BNR's accompanying text says the decline was most pronounced in 2014–2019, then moderated; the NPL balance increased by an average of about 2% annually after the pandemic, while growth in lending affected the ratio. This matters because a falling ratio is not equivalent to a falling NPL balance.

## Eligibility and precision

These are annual/selected-period chart checkpoints, not a continuous monthly series. They do not fill the 2014-Q4 to 2026 quarterly archive, and must not be expanded, interpolated, or carried forward to monthly periods.

The source graph is reported to one decimal percentage point. Preserve that displayed precision and source locator. Do not silently treat the points as higher-precision observations from the monthly BNR bulletin table.

The graph is an official BNR historical cross-check and supports a broad trend sanity check. Before using it as a bridge to the current ABE series, the adapter must establish that the NPL numerator/denominator and applicable national/ABE definition are consistent for each reference point. Until that is proven, retain it as a separately tagged annual chart series, excluded from the fixed-basket score.

## Methodology break and interpretation

The current ABE definition includes both exposures more than 90 days past due and exposures unlikely to pay in full without collateral realisation. A delinquency-only series or CRC overdue bucket series is not interchangeable with that definition. The 2014–2019 cleanup of bank balance sheets and portfolio sales also affects comparability of the numerator over time.

No monthly values were generated. No quarterly values were inferred. No CRC or developer subset was substituted.

## Provenance and release metadata

- Source institution: Banca Națională a României.
- Publication: Raport asupra stabilității financiare, iunie 2022.
- Section: 3.2.4, graph 3.10, printed page 65.
- Reference periods: annual 2014–2021 and March 2022.
- Unit: percent.
- Display precision: one decimal.
- Publication date: June 2022 (report edition); the PDF page does not provide a separate exact day in the cited chart excerpt.
- Retrieval/inspection date: 2026-12-29.
- Vintage/revision history: not supplied for these chart checkpoints; point-in-time eligibility is therefore not established.

## Release gate

This is an official historical cross-check, not a replacement for the monthly/quarterly ABE adapter. Keep V3.2, all existing functions, fixed nominal basket and the 75% current and historical coverage threshold unchanged. No main merge or Pages deployment is authorised by this document.
