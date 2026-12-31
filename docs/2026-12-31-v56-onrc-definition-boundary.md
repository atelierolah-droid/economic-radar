# V5.6 ONRC: semantic boundary and historical-source reconciliation (2026-12-31)

## Purpose

This note records a material definition boundary found while inspecting the existing ONRC historical adapters on `stress-v4-validation`. It does not promote either adapter into the Economic Radar score and does not change the fixed 75% coverage gate.

## Official ONRC records inspected

1. **2010 monthly table**: [ONRC PDF, communicated 12 January 2011](https://www.onrc.ro/documente/presa/comunicat_12_01_2011/5-L85-1.pdf).
   - The table body labels the measure as firms entering under Law 85/2006.
   - It supplies 12 monthly national totals; the adapter's sum is 21,692.
   - The document title contains a conflicting “Law 85/2009” label, while the table body repeatedly says Law 85/2006. Preserve this source-label inconsistency; do not silently normalize it.
   - The table includes CAEN Rev.1 and CAEN Rev.2 subtotals. Use the single “Total general” monthly series only; never add the two classification subtotals together.

2. **2011 monthly table**: [ONRC PDF, communicated 23 December 2011](https://www.onrc.ro/documente/presa/comunicat_23_12_2011/5-L85-1.pdf).
   - The table body again says firms entering under Law 85/2006.
   - It supplies January–November only. December is absent, not zero.
   - The existing adapter correctly exposes 11 observations and a missing December; do not annualize or impute the missing month.

## Definition boundary: ONRC insolvency-entry series is not Eurostat bankruptcy declarations

The ONRC table measures firms entering the scope of Law 85/2006, as stated in the table body. It is an administrative monthly count, in firms, and is not documented in these PDFs as a count of court declarations starting bankruptcy proceedings.

INS Romania's Eurostat metadata defines quarterly bankruptcies as legal units that have started the procedure of being declared bankrupt by issuing a court declaration. It describes a quarterly absolute-value transmission to Eurostat, sourced from the Trade Register and SBR, within 40 calendar days after quarter-end. Eurostat's annual absolute file sums the four quarterly observations and publishes only the national total.

Therefore:
- Keep the ONRC Law 85/2006 entry series separate from Eurostat/INS bankruptcy declarations.
- Do not map the ONRC series to `bankruptcies`, or use it as a numerical substitute for the Eurostat bankruptcy series.
- Do not combine monthly ONRC insolvency-entry counts and quarterly Eurostat bankruptcy declarations into one history without a documented legal-definition bridge.
- Do not infer enterprise deaths from either measure.

## Seasonal adjustment, dates and provenance

- ONRC PDFs provide monthly administrative counts; the inspected tables do not state a seasonal-adjustment procedure. Treat them as raw counts, not seasonally adjusted.
- Reference month is distinct from document publication/communication date.
- The 2010 file's communication date is 12 January 2011; the 2011 file's is 23 December 2011. These are document dates, not proof of the exact date the data were downloaded.
- The PDFs do not provide observation-level release vintages. The current adapter's `published:null` is therefore appropriate for point-in-time eligibility.
- Keep point-in-time eligibility false until a dated publication vintage can be evidenced for each observation.

## Existing implementation and validation observed

At inspected branch head `36bd8284923bf8daf33456ff264630d815d3eb78`:
- `stress_v56_onrc_history.js` contains 12 monthly observations for 2010, annual total 21,692, and marks `engineEligible:false`.
- `stress_v561_onrc_history.js` extends this by 11 observations for January–November 2011 and explicitly reports December as missing.
- The ONRC archive workflow ran assertions for 12 months / 21,692 and 23 total months / missing December 2011. These are adapter integrity checks, not proof that the ONRC series equals the Eurostat bankruptcy series.
- Both adapters currently label the indicator `insolvencies`; this generic label must not be interpreted as Eurostat bankruptcies.

## Remaining data needed

1. A machine-readable national monthly/quarterly ONRC series with stable definition and complete source metadata.
2. A documented legal/statistical bridge, if one exists, between Law 85/2006 entry counts and court-declared bankruptcy starts.
3. Dated publication vintages for point-in-time use.
4. Eurostat's absolute national bankruptcy file / API values for Romania, separately from the index dataset `sts_rb_q`.

Until these are supplied and reconciled, neither ONRC adapter is score-eligible. Do not relax the nominal 75% coverage threshold and do not substitute developer counts.
