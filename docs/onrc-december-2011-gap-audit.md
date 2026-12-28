# ONRC historical insolvency archive: December 2011 gap

Audit date: 2026-12-28

## Scope and official observations

The current historical adapter contains:
- 2010-01 through 2010-12: 12 monthly national observations, reconciled to the ONRC annual total of 21,692 firms.
- 2011-01 through 2011-11: 11 monthly national observations from the ONRC statistical PDF at `https://www.onrc.ro/documente/presa/comunicat_23_12_2011/5-L85-1.pdf`.
- 2011-12 is absent from that source snapshot. The 2011 partial sum in the adapter is 17,829; it must not be presented as a full-year total.

The 2010 source is `https://www.onrc.ro/documente/presa/comunicat_12_01_2011/5-L85-1.pdf`. Its twelve monthly values sum exactly to 21,692.

## December 2011: corroborating lead, not imported data

Contemporaneous secondary reporting on 24 January 2012 attributes to ONRC a 2011 annual total of 19,651 and a December monthly value of 1,822:
- Adevărul, 24 January 2012: `https://adevarul.ro/economie/numarul-firmelor-intrate-in-insolventa-anul-trecut-1270266.html`
- Bursa, 25 January 2012: `https://www.bursa.ro/fata-de-2010-cu-68-procente-mai-putine-companii-si-au-suspendat-activitatea-anul-trecut-09645510`

These are secondary publications, not the underlying ONRC release. They are retained only as discovery/corroboration leads. The value 1,822 is **not** added to the official adapter, and 19,651 is **not** used as a certified ONRC annual reconciliation until the original ONRC release or a directly attributable official table is recovered.

## Methodological limits

- Indicator: firms entering insolvency proceedings under the historical Law 85/2006 statistical table; do not relabel as bankruptcies, closures, failures, or unique debtors without a documented definition.
- Unit: firms; frequency: monthly; scope: national.
- The source PDF path contains a date-like release slug, but the actual publication timestamp has not been independently verified. Keep `published: null`; do not infer vintage dates from the URL alone.
- No point-in-time eligibility is granted while observation-level release dates are unverified.
- No deduplication by firm identifier is possible from aggregate monthly counts.
- No developer-only subset may substitute for national insolvencies.
- The 2011 December gap must remain explicit in validation and coverage calculations.

## Required next evidence

Recover the original ONRC publication containing the December 2011 monthly value and annual reconciliation, including a verifiable publication date. Until then, preserve the 23-month official partial archive (2010 full year plus 2011 January-November) and keep it outside the production stress engine.


## Additional official-archive search — 2026-12-28

A distinct search of the ONRC statistical archive located `https://www.onrc.ro/statistici/is_decembrie_2011.pdf`. The PDF is an official ONRC publication dated “la 31 Decembrie 2011”, but its title and contents identify it as the statistical synthesis for companies with foreign capital (publication no. 164), not the national monthly insolvency series. Its contents list foreign-capital registrations, capital and deregistrations; it does not supply the missing national December 2011 insolvency observation. It is therefore a documented false-positive source lead and is not imported into `stress_v561_onrc_history.js`.

A separate targeted search for an ONRC December 2011 insolvency PDF did not return a directly attributable official release. The missing national observation remains unresolved. The contemporaneous secondary value of 1,822 remains excluded. Do not treat the existence of an ONRC December 2011 statistical PDF as evidence that the insolvency table was recovered.

Source inspection: ONRC, `is_decembrie_2011.pdf`, title page and contents, especially printed pages 2–5. The PDF states that its data are provisional and describes a different population (companies with foreign participation in capital).
