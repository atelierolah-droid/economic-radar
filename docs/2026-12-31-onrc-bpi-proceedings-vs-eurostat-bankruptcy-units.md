# ONRC/BPI 2024–September 2026: official-statement lead, not yet an ingestible series

Checked: 2026-12-31
Branch: stress-v4-validation
Code baseline: 0e7d73e7ccee0df0857843841606b324357f98d3

## Newly located public statement

AGERPRES, 27 October 2026, reporting remarks by Valentina Burdescu, director of ONRC's Insolvency Proceedings Bulletin Directorate:
https://agerpres.ro/2026/10/27/burdescu-onrc-in-doi-ani-si-noua-luni-20-567-de-proceduri-de-insolventa-au-fost-deschise-majoritatea--1607391

The reported counts are:
- 2024: 7,417 opened insolvency procedures;
- 2025: 7,786 opened insolvency procedures;
- January–September 2026: 5,364 opened insolvency procedures;
- combined 2024–September 2026: 20,567 procedures, of which 18,739 are described as bankruptcy procedures.

The speaker also distinguishes approved reorganisation plans (374 in 2024, 380 in 2025, 351 in the first nine months of 2026), ongoing proceedings, closures with deregistration, and closures with return to the prior operating state.

## Statistical boundary — do not ingest these totals as bankrupt legal-unit observations

These figures are counts of proceedings opened, not a verified quarterly series of unique legal units starting the bankruptcy procedure. The aggregate 20,567 mixes insolvency procedures opened under general or simplified proceedings and direct bankruptcy procedures. The 18,739 figure is a subset described as bankruptcy proceedings, but the article does not provide the quarter-by-quarter, deduplicated legal-unit extract or the full event-date/revision metadata needed for the project's adapter.

This differs from Romania's Eurostat QBD definition: legal units that started the procedure of being declared bankrupt by issuing a court declaration, quarterly, with absolute values transmitted from the Trade Register. Official metadata says the series starts in 2015, uses legal units as statistical units, and is transmitted within 40 days after the reference quarter:
https://ec.europa.eu/eurostat/cache/metadata/en/sts_tot_rb_esms_ro.htm

Eurostat's annual absolute file sums the four quarterly absolute values and publishes country totals without NACE breakdown:
https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Quarterly_registrations_of_new_businesses_and_declarations_of_bankruptcies_-_statistics

## Integration decision

1. Preserve the AGERPRES/ONRC statement as a discovery lead and cross-check only.
2. Do not append 7,417, 7,786, 5,364, 20,567 or 18,739 to the quarterly legal-unit adapter.
3. Do not infer quarterly values from annual totals or distribute nine-month totals across quarters.
4. Request/obtain the official ONRC/INS quarterly absolute legal-unit table or Eurostat annual absolute file with the Romania row and metadata before numerical ingestion.
5. Keep insolvency-proceeding counts, bankruptcy-proceeding counts, and Eurostat bankruptcy legal-unit counts as separate concepts.

## Current release boundary

This document does not change code, the V4.2 baseline, V3.2, fixed-basket membership, nominal weights, either 75% gate, score, main, or GitHub Pages. It does not certify V5.6 data coverage.
