# 2026-12-28 BNR release boundary and coverage gate

Branch: `stress-v4-validation`
Parent HEAD verified before this commit: `a8bb81b56b5e55c3ebfbe04cf4fc541a363a1079`
Review date: 2026-12-28

## New official-source check

The BNR Financial Stability Report published 2026-12-15 reports the banking-system ABE NPL ratio as **2.9% for 2026-09** (rounded narrative value), and the non-financial-corporation NPL ratio as **5.8% for 2026-09**. These are different scopes and precision. The exact monthly statistical table in BNR Monthly Bulletin October 2026, published 2026-12-08, reports **2.91% for 2026-10**.

Sources:
- BNR Financial Stability Report, 2026-12-15, section 3.1.2: https://www.bnr.ro/uploads/2026-12-15raportastabilitatiiifinanciare-decembrie2026_documentpdf_545_1797332307.pdf
- BNR Monthly Bulletin October 2026, published 2026-12-08, table 11.1: https://www.bnr.ro/uploads/2026-12-08buletinlunarnr.102026_documentpdf_545_1796733546.pdf#page=46

BNR's 2026-12-28 monetary release concerns November 2026 credit and money aggregates (including private-sector credit stock), not an ABE NPL observation. It must not be used to extend the NPL series:
- BNR release as reported on 2026-12-28: https://agerpres.ro/economic/2026/12/28/bnr-soldul-creditului-neguvernamental-acordat-de-institutiile-de-credit-s-a-majorat-in-noiembrie-202--1625796

Therefore, no November 2026 NPL value is added by this check. Do not infer NPL from total credit, credit growth, arrears, or a differently scoped corporate/IFN rate.

## Eurostat comparator freshness

Eurostat dataset `sts_rb_m` was updated 2026-12-23 10:00 and covers 2015-01 through 2026-11. It is an index/percentage-change dataset and monthly collection is voluntary; it is not an absolute ONRC count series and does not provide release-vintage history in the current downloadable snapshot:
- https://ec.europa.eu/eurostat/databrowser/view/sts_rb_m/default/table

Romania's quarterly business-demography metadata describes absolute legal-unit bankruptcy declarations compiled from Trade Register data and transmitted within T+40 days. A transmission target is not an observed first-publication timestamp:
- https://ec.europa.eu/eurostat/cache/metadata/EN/sts_tot_rb_esms_ro.htm

## Coverage and release gate

The latest available detailed validation record in this branch reports current experimental-engine eligible coverage **73.75%**, below the fixed **75%** gate; certified score is null. The raw 87.0833% figure includes observations excluded from eligibility and is not a pass. The report also says the original fixed-basket manifest is missing, so nominal coverage is null and the gate fails closed.

Evidence record:
- `docs/2026-12-27-run11-validation-evidence.md`

This source check does not alter weights, the V5.8 manifest, engine eligibility, V3.2, main, or Pages. It does not certify V5.5 vintage completeness or authorize V6.0 publication.

## Required next inputs

1. Recover the immutable original V5.8 fixed-basket series-weight manifest.
2. Recover BNR original publication vintages or archived releases for each observation.
3. Obtain ONRC national unique-debtor/event extracts with insolvency opening and bankruptcy events separated and release vintages.
4. Obtain ANCPI monthly national sales and mortgage series with definitions and a reconciled historical archive.

Until these inputs are available and real-data validation passes, keep the 75% threshold unchanged and the certified score unavailable.
