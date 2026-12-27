# Official-source access qualification — 2026-12-27

Branch: `stress-v4-validation`
Inspected HEAD before this change: `e98d7936ea930b8b5006bdc15fbad3ee3d2a8844`
Lineage root retained: V4.2 `7f825396388c86e5d45b9d6322c17b208f3ad4e7`

This note records only newly checked source-access evidence. It does not add observations to an engine archive and does not change score eligibility.

## BNR: latest primary monthly bulletin

The BNR Monthly Bulletin for October 2026 was published on 2026-12-08. Table 11.1 reports the ABE non-performing loans ratio for Romanian legal-person banks, in percent. The observation period ends 2026-10-31.

Official source: https://www.bnr.ro/uploads/2026-12-08buletinlunarnr.102026_documentpdf_545_1796733546.pdf#page=46

Exact reported values include:
- 2025 annual: 2.71
- 2025 Oct: 2.90
- 2025 Nov: 2.72
- 2025 Dec: 2.71
- 2026 Jan–Oct: 2.72, 2.74, 2.83, 2.84, 2.92, 2.89, 2.92, 2.89, 2.95, 2.91.

The note to table 11.1 identifies ABE non-performing exposures by reference to CRR Article 47a(3) and FINREP reporting under BNR Order 9/2017. The existing adapter separately records the numerator and denominator at gross carrying amount. The October bulletin is a latest observation source, not a full historical vintage archive. Its table-wide provisional/revisable caveat is not assigned to every row as an individual provisional flag.

A separate BNR Financial Stability Report dated 2026-12-15 reports a rounded 2.9% banking aggregate and a 5.8% NPL ratio for non-financial corporations in September 2026. These are different precision/scope statements and must not overwrite one another:
https://www.bnr.ro/uploads/2026-12-15raportasuprastabilit%C4%83%9Biifinanciare-decembrie2026_documentpdf_545_1797332307.pdf#page=62

## ONRC: national insolvency source boundary

The official ONRC portal currently exposes distinct online services for:
- Statistici RC;
- Buletinul Procedurilor de Insolvență (BPI) online;
- Persoane publicate în BPI;
- Sumar BPI;
- Statistici BPI.

Official portal: https://myportal.onrc.ro/?page_id=56

The ONRC service description distinguishes public BPI publications and debtor-level procedure records from aggregate professional statistics. A BPI publication count is not automatically a count of unique firms entering insolvency: one debtor can generate multiple procedural acts, and bankruptcy may be a phase within an insolvency case.

An ONRC procurement specification also confirms that ONRC provides statistics about professionals and BPI publication services:
https://www.onrc.ro/documente/achizitii/2025/15.12.2025/14942091202505__CAIET%20DE%20SARCINI.pdf#page=11

The current public portal landing page does not itself expose a downloadable, complete national monthly time series with stable unique-debtor identifiers, event definitions, revisions, and first-publication vintages. The underlying statistical/BPI services are visible, but access to the required export or query result has not been demonstrated by this repository inspection.

Historical public ONRC statistics exist (example: April 2016 official statistical release):
https://www.onrc.ro/statistici/2016/aprilie/image2016-05-27-125140.pdf#page=1
This confirms a historical category “societăți intrate în insolvență” existed, but it does not fill the 2026 monthly series or prove a continuous harmonized series.

## ANCPI: do not confuse cadastral registration with market flow

The current ANCPI public homepage reports 1,260,762 properties registered through systematic cadastral registration in 2026, status 2026-12-03. This is a cadastral registration stock/work-program measure, not completed property sales or mortgage transactions:
https://ancpi.ro/

It remains excluded from the transaction and mortgage series.

## V5.8 / release gate

No production basket manifest with immutable indicator IDs and exact nominal weights was recovered by this check. Therefore:
- no real current or historical nominal coverage percentage is asserted;
- the fixed 75% current and historical gates are unchanged;
- no BNR, ONRC, or ANCPI observations are promoted to engine eligibility by this note;
- no proxy, interpolation, developer subset, BPI publication count, or cadastral-registration count is substituted;
- no score is certified and no main/Pages publication is authorized.

The next ONRC requirement is an official aggregate export or authorized query response defining the unit as unique professionals/debtors, event date, opening-vs-bankruptcy event, national coverage, monthly period, revision policy, and release/publication vintage. Until that is available, the ONRC national series remains blocked for score use.
