# BNR December 2026 NPL release audit

Audit date: 2026-12-28
Target branch: stress-v4-validation
Scope: source reconciliation only; no engine or scoring changes.

## Primary monthly bulletin

BNR, *Buletin lunar — Octombrie 2026*, statistical section. The bulletin states that the statistical information was available as of 8 December 2026 and warns that some observations are provisional and may be revised in later publications.

Official PDF:
https://www.bnr.ro/uploads/2026-12-08buletinlunarnr.102026_documentpdf_545_1796733546.pdf

Table 11.1, printed pages 55–56, reports the prudential NPL ratio according to the EBA definition, in percent:

| Reference month | NPL ratio (%) |
|---|---:|
| 2025 Oct | 2.90 |
| 2025 Nov | 2.72 |
| 2025 Dec | 2.71 |
| 2026 Jan | 2.72 |
| 2026 Feb | 2.74 |
| 2026 Mar | 2.83 |
| 2026 Apr | 2.84 |
| 2026 May | 2.92 |
| 2026 Jun | 2.89 |
| 2026 Jul | 2.92 |
| 2026 Aug | 2.89 |
| 2026 Sep | 2.95 |
| 2026 Oct | 2.91 |

The bulletin defines the indicator under BNR Order 9/2017 as gross carrying amount of non-performing loans and advances (FINREP F18.00, specified rows, column 60) divided by gross carrying amount of total loans and advances (same rows, column 10). The non-performing exposures are those listed in CRR Article 47a(3). This is an EBA/FINREP prudential ratio, not the net impaired-assets ratios shown in adjacent columns.

The bulletin's Table 11.1 notes that the indicators cover only banks that are Romanian legal entities. Do not silently generalize that perimeter to all credit institutions or to the wider CRC reporting population.

## Publication and vintage

- Reference period: each month shown in Table 11.1.
- Publication/data-availability date of this bulletin: 2026-12-08.
- Download date: not recorded as a publication date; ingestion timestamp must be stored separately by the pipeline.
- Revision policy: BNR explicitly says some statistical data are provisional and may be revised.
- First-release vintage for each historical month: not supplied by this bulletin. Do not infer it from the reference month or current download.

## Separate BNR Financial Stability Report evidence

BNR, *Raport asupra stabilității financiare — decembrie 2026*, approved 2026-12-14, says its analysis uses information available through 2026-12-02. It reports an aggregate banking NPL ratio of 2.9% in September 2026 and a corporate non-financial NPL ratio of 5.8% in September 2026. These are separately scoped indicators; the corporate ratio must not replace the aggregate banking ratio.

Official PDF:
https://www.bnr.ro/uploads/2026-12-15raportasuprastabilit%C4%83%C8%9Biifinanciare-decembrie2026_documentpdf_545_1797332307.pdf

The report also gives September 2026 population NPL of 2.87%, mortgage NPL of 1.58%, and consumer-credit NPL of 5.02%. These segment values are not interchangeable with the aggregate Table 11.1 series.

## Potential break and scope controls

1. BNR Table 11.1 is explicitly limited to Romanian legal-entity banks. Keep this perimeter in the series metadata.
2. The CRC reporting framework changed from 2025-12-01 under BNR Regulation 4/2025. The bulletin's note is attached to Table 11.2 credit-risk information. Treat this as a possible break for CRC debtor/count/arrears series, not as evidence of a break in the Table 11.1 EBA NPL ratio.
3. The 2025 annual value, the 2025-12 monthly value, the September 2026 stability-report value, and corporate/household segment ratios must remain separate observations with their original definitions and reference periods.
4. Rounded chart values are not exact monthly observations. Only transcribe values from tabular official releases into the numeric adapter.
5. No interpolation, backcasting, or fabricated vintage dates.

## Adapter eligibility

This audit adds source documentation only. It does not certify a complete historical monthly series, establish first-release vintages, change the adapter's eligibility, or add observations to the fixed-basket coverage numerator. Keep the existing 75% current and historical nominal-coverage threshold and all engine weights unchanged.

## Eurostat comparison

Eurostat dataset TIPSBD10 is annual, expressed as gross NPL as a percentage of gross loans, sourced from ECB consolidated banking data. Its harmonised EBA definition and prudential consolidation perimeter differ from the BNR Table 11.1 perimeter above. Keep it as a separate annual comparator; do not convert it to monthly data.

Dataset:
https://ec.europa.eu/eurostat/databrowser/view/TIPSBD10/default/table

Metadata:
https://ec.europa.eu/eurostat/cache/metadata/en/tipsbd_esms.htm
