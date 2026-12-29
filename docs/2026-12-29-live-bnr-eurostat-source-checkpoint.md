# Live source checkpoint — BNR October 2026 and Eurostat QBD release boundary

Date inspected: 2026-12-29
Branch: `stress-v4-validation`
Parent HEAD: `b1c508ada044e93b62421a7c4be2119782d9df03`
Lineage root retained: V4.2 `7f825396388c86e5d45b9d6322c17b208f3ad4e7`

## BNR: latest primary monthly table

BNR Monthly Bulletin, October 2026, table 11.1, PDF page 46 / printed page 56:
- publication date: 2026-12-08;
- reference period: 2026-10;
- ABE NPL ratio: 2.91 percent;
- series is a month-end prudential ratio for Romanian legal-person banks;
- footnote 4 defines non-performing exposures by CRR Article 47a(3), as implemented in the cited FINREP reporting framework;
- data publication date and reference date are separate fields.

Primary URL:
https://www.bnr.ro/uploads/2026-12-08buletinlunarnr.102026_documentpdf_545_1796733546.pdf#page=46

BNR Financial Stability Report, published 2026-12-15, reports:
- household bank NPL 2.87 percent at 2026-09;
- mortgage NPL 1.58 percent;
- consumer bank NPL 5.02 percent;
- non-financial corporation NPL 5.8 percent at 2026-09;
- IFN consumer NPL 10.12 percent.

The corporate 5.8 percent is not the banking-system aggregate. The rounded 2.9 percent in the Financial Stability Report for 2026-09 is consistent with the exact 2.95 percent in the October bulletin table; it is a precision difference, not a revision. The corporate rate and household/loan-type rates must remain separate from aggregate bank NPL.

Primary URLs:
https://www.bnr.ro/uploads/2026-12-15raportasuprastabilit%C4%83%C8%9Biifinanciare-decembrie2026_documentpdf_545_1797332307.pdf#page=53
https://www.bnr.ro/uploads/2026-12-15raportasuprastabilit%C4%83%C8%9Biifinanciare-decembrie2026_documentpdf_545_1797332307.pdf#page=62

No new BNR observation was appended in this checkpoint: the existing 37-month ABE adapter already ends at October 2026. Existing tests remain the authority for row-level reconciliation. Do not infer publication vintages for earlier periods from the current bulletin.

## Eurostat / INS: absolute bankruptcy file and release boundary

Eurostat Statistics Explained article was released 2026-08-17 and states that the separate annual absolute bankruptcies file covers 2015–2024, is computed as the sum of four quarterly absolute country transmissions, and was updated in February 2026. It publishes only country totals, with no NACE breakdown, and includes national methodological notes, legal forms and sources.

The same article says quarterly data before 2021 were voluntary; from Q1 2021 collection is mandatory under the EBS Regulation (subject to stated derogations). Monthly data since February 2023 are voluntary. Quarterly bankruptcies count legal units entering a bankruptcy procedure through a court declaration; this is not equivalent to annual enterprise deaths.

The article's service currently reports temporary unavailability from 2026-12-23 through 2027-01-04. The accessible PDF confirms the article's release date, planned next update (February 2027), and the annual-file description, but the annual absolute file itself and Romania's rows were not downloaded or inspected during this checkpoint. Therefore no Romanian annual values are added.

Primary sources:
https://ec.europa.eu/eurostat/statistics-explained/index.php?stable=1&title=Quarterly_registrations_of_new_businesses_and_declarations_of_bankruptcies_-_statistics
https://ec.europa.eu/eurostat/statistics-explained/SEPDF/cache/90576.pdf#page=7
https://ec.europa.eu/eurostat/cache/metadata/en/sts_tot_rb_esms_ro.htm
https://ec.europa.eu/eurostat/databrowser/view/sts_rb_q__custom_12685134/default/table?lang=en

The quarterly dataset `sts_rb_q` is an index / percentage-change dissemination dataset, not a substitute for the absolute annual file. Do not reverse-engineer counts from indices.

## GitHub Actions evidence inspected before this commit

Current HEAD `b1c508ad` had a successful BNR archive workflow:
https://github.com/atelierolah-droid/economic-radar/actions/runs/52525650821

Its job `archive-tests` checked out exactly `b1c508ada044e93b62421a7c4be2119782d9df03`. The decoded job log showed:
- `stress_v55_bnr_history.test.js`: 15/15 passed;
- `stress_v55_bnr_quarterly_history.test.js`: 5/5 passed;
- `stress_v55_bnr_corporate_npl.test.js`: 2/2 passed;
- `stress_v55_bnr_sector_snapshots.test.js`: 3/3 passed;
- `stress_v55_bnr_cre_npl_snapshots.test.js`: 2/2 passed.

These are software and archive-integrity tests. They do not prove full pre-2014 BNR aggregate history or point-in-time vintage completeness.

## V5.8 and release decision

The existing `docs/2026-12-27-v58-real-data-executable-gate.md` correctly records that the candidate 20-indicator basket has not been reconciled to an immutable V4.2 production manifest, and that V5.8 tests use synthetic fixtures rather than production archives. The production calculation must remain fail-closed.

Do not:
- treat the Eurostat quarterly index as absolute bankruptcy counts;
- substitute developer-only insolvency data for national ONRC/INS totals;
- mix NPL corporate/household/IFN segments with aggregate bank NPL;
- infer vintage from download date;
- relax the 75% current or historical nominal coverage gate.

No V3.2 changes, weight changes, score certification, main merge, or Pages deployment are authorised by this checkpoint.
