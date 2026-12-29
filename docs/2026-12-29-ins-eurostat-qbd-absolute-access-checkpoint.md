# INS / Eurostat QBD Romania — absolute bankruptcy series access and comparability checkpoint

Inspection date: 2026-12-29
Branch: stress-v4-validation
Inspected HEAD before change: 39bf2b2d591ba9a88907139c5ca7bbcea5e0b24f
Lineage root retained: V4.2 7f825396388c86e5d45b9d6322c17b208f3ad4e7

## New primary-source confirmation

Eurostat Romania National Reference Metadata for sts_tot_rb:
https://ec.europa.eu/eurostat/cache/metadata/en/sts_tot_rb_esms_ro.htm

Metadata posted/certified/updated: 2026-06-08.
Compiling agency: INS, Department of Business Register.
Source: National Trade Register.
Statistical unit: legal unit registered for predominantly market activity in Romania.
Coverage: full market legal-unit population in NACE B-S, excluding public administration (O) and division 94; includes sole proprietors.
Reference period/frequency: quarterly.
Unit: number of registrations and bankruptcies (absolute values transmitted to Eurostat).
Coverage begins: 2015-Q3.
Declared coverage rate: 100%.
Bankruptcy event: legal unit starts the procedure of being declared bankrupt by court declaration; this is not enterprise death and may not imply cessation.
Transmission: absolute values sent quarterly via e-DAMIS/SDMX within 40 calendar days after quarter end.
Revisions: usually not revised; may be revised after major methodological changes.
Seasonal adjustment: do not infer seasonal adjustment of Romanian absolute values from the index dataset. The Eurostat explanatory article warns that pre-2021 data were voluntary and the short series limits full seasonal adjustment.

## Access distinction that must remain explicit

The same INS national metadata states that no INS online database/publication/microdata dissemination is available for this QBD series (sections 10.1–10.4), while confirming that absolute quarterly data are transmitted to Eurostat and are used for national and EU dissemination (section 10.5). This is not evidence that the underlying national data do not exist. It means the public INS portal is not the retrieval route; the Eurostat absolute annual file and the Eurostat quarterly reference data are the public retrieval routes to inspect.

Eurostat Statistics Explained, released 2026-08-17:
https://ec.europa.eu/eurostat/statistics-explained/index.php?stable=1&title=Quarterly_registrations_of_new_businesses_and_declarations_of_bankruptcies_-_statistics
The page is temporarily unavailable 2026-12-23 through 2027-01-04. Its accessible PDF:
https://ec.europa.eu/eurostat/statistics-explained/SEPDF/cache/90576.pdf#page=7
states annual absolute bankruptcies 2015-2024 are sums of the four transmitted quarterly absolute values, with country totals only and accompanying national methodological notes/legal forms/source. The actual annual file and Romania's numerical rows were NOT downloaded or inspected in this checkpoint.

Quarterly dataset:
https://ec.europa.eu/eurostat/databrowser/view/sts_rb_q__custom_12685134/default/table?lang=en
Last update observed 2026-12-11; coverage through 2026-Q3. This dissemination dataset contains indices/percentage changes, not a license to reverse-engineer counts. Do not use it as absolute counts.

## Comparability and eligibility controls

- Do not equate quarterly legal-unit bankruptcy declarations with annual enterprise deaths.
- Do not equate insolvency filings with court declarations starting bankruptcy procedure without a legal/methodological bridge.
- Do not substitute developer-only insolvency data for national all-sector legal-unit totals.
- Do not use quarterly indices as absolute counts or reconstruct counts from a base index.
- Preserve the 2015-Q3 start and mark earlier periods unavailable for this source.
- Keep publication/release date separate from reference period and download/inspection date.
- No point-in-time eligibility unless archived release vintages are available.
- Do not assert Romanian seasonally adjusted absolute values without an explicit official adjustment flag/series.
- No new numeric values are added by this checkpoint.

## GitHub Actions evidence at inspected HEAD

Push-triggered workflows for HEAD 39bf2b2d were inspected via GitHub API. Runs:
- BNR live reconciliation #168, run 52536002984;
- BNR archive integrity #371, run 52536002881;
- ANCPI historical archive #364, run 52536002963;
- V4 validation #395, run 52536002889;
- ONRC historical archive #369, run 52536002928;
- coverage recovery #359, run 52536002894.

All concluded success. Their actual job logs confirmed:
- BNR series IAICT_RCNNABE: 49 quarterly numeric observations, 27 explicitly unavailable cells, first numeric 2014-Q3, last 2026-Q3; endpoint states provisional/revisable and supplies no release vintage.
- BNR archive test job: sector and CRE snapshots are barred from aggregate monthly ABE history and from pre-publication point-in-time history.
- ANCPI archive: 18 observations over 9 years; monthly and point-in-time imports are empty; engineEligible=false.
- ONRC archive: 2010 monthly history has 12 months and total 21,692; 2011 has 11 months and partial total 17,829, with 2011-12 missing; engineEligible=false and no point-in-time import.
- V4 validation: 33/33 tests passed, including fail-closed missing coverage, no invented critical IDs, exact candidate 20-indicator registry check, exact domain-weight reconciliation, and release hold.
- Coverage recovery: 9/9 tests passed, including fixed nominal basket and fail-closed behavior.

These successes are software/archive checks only. They do not prove 75% real current and historical nominal coverage or V6 readiness.

## Release gate

No score certification, V3.2 changes, weight changes, threshold relaxation, main merge, or Pages deployment. Keep the 75% nominal coverage gate unchanged. Next actionable retrieval is the actual Eurostat annual absolute file (2015-2024) and its Romania methodological-note row; if inaccessible, request INS/Eurostat statistical access rather than synthesizing values.
