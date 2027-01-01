# V5.5 — BNR NPL perimeter and December 2026 release reconciliation

Audit date: 2027-01-01  
Target branch: `stress-v4-validation`  
Audited HEAD before this document: `c6d24b1acb3f0f33ff2f99b3a49003c42360f290`

## Official source and information dates

The BNR Monthly Bulletin no. 10/2026 was published on 8 December 2026. Its table 11.1 reports the banking-system ABE NPL ratio at 2.95% for 30 September 2026 and 2.91% for 31 October 2026. The latter is the latest monthly aggregate found in this audit. Reference period and publication date are distinct; 8 December is not the observation date.

Source: https://www.bnr.ro/uploads/2026-12-08buletinlunarnr.102026_documentpdf_545_1796733546.pdf#page=46

The BNR Financial Stability Report dated 15 December 2026 describes the September 2026 system ratio as 2.9%. Although it refers to the same September reference period, conventional rounding of 2.95% to one decimal percentage point would produce 3.0%, not 2.9%. The publications therefore contain an unresolved numerical discrepancy. Do not call this a simple rounding reconciliation, infer a revision, or choose one value as a replacement without an authoritative explanation. Preserve both source values with their publication and reference dates; the monthly bulletin's 2.95% remains the exact tabulated value in that bulletin.

Source: https://www.bnr.ro/uploads/2026-12-15raportasuprastabilit%C4%83%C8%9Biifinanciare-decembrie2026_documentpdf_545_1797332307.pdf#page=87

## Scope distinctions — do not splice

The same 15 December report states a 5.8% NPL ratio for non-financial corporations in September 2026, up 0.6 percentage points year-on-year. This is a corporate borrower segment, not the aggregate banking-system NPL ratio. It must remain a separately scoped snapshot.

The report also discusses household and product-specific NPL ratios: household bank lending 2.87%, mortgage loans 1.58%, and consumer loans 5.02%. The consumer figure is affected principally by sales/assignments of non-performing loans. The 10.12% consumer NPL ratio for non-bank financial institutions has a different institutional perimeter and must not be joined to the bank-system series.

Secondary release carrying these exact sector/product figures: https://agerpres.ro/economic/2026/12/15/bnr-prognoza-pe-2027-indica-o-majorare-usoara-a-riscului-de-credit-in-cazul-companiilor-nefinanciare--1622654

## Methodological controls

- Keep the ABE/FINREP gross NPL ratio distinct from net impaired assets and accounting impairment ratios.
- Keep bank-system, non-financial-corporation, household, mortgage, consumer-bank and IFN scopes separate.
- Keep monthly reference date separate from bulletin publication date and retrieval/download timestamp.
- Preserve the unresolved 2.95% versus 2.9% September 2026 cross-publication discrepancy; do not treat 2.9% as conventional rounding of 2.95%.
- Do not infer a methodological break from a change of reporting regulation without overlap/reconciliation evidence.
- The 75% nominal fixed-basket coverage threshold remains unchanged. This source reconciliation does not itself increase eligible coverage.
- No score eligibility is granted by this document.

## Repository validation observed before this document

A subsequent historical-source audit also records this discrepancy as unresolved; the claim of simple rounding in the initial version of this document was incorrect and is corrected here.

At HEAD `c6d24b1acb3f0f33ff2f99b3a49003c42360f290`:
- Stress V4 workflow run 53072572104 completed successfully; its explicit test command passed 46/46 tests, including BNR historical, publication-cutoff, scope and fixed-basket controls.
- Stress coverage recovery run 53072572190 completed successfully; its explicit test command was `node --test stress_v58.test.js stress_v58_fixed_basket_manifest.test.js`.
- These runs validate software assertions only. They do not certify 75% actual and historical coverage or release readiness.

## Release status

No merge to `main`, no Pages publication, and no new V6.0 score is authorized by this source reconciliation.
