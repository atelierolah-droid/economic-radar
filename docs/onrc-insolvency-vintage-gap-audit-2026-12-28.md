# ONRC national insolvency series — vintage and primary-source gap

Audit date: 2026-12-28
Branch: stress-v4-validation
Scope: national insolvency/failure counts for all eligible firms; excludes developer-only subsets.

## New evidence: historical counts are revision-sensitive

A publicly accessible 2012 study titled *Studiul Falimentelor 2011* reproduces ONRC-derived figures and explicitly warns that delays can occur between the court opening an insolvency procedure and publication by ONRC. It also states that late transmissions and subsequent corrections/adjustments explain a difference between the previously reported 2011 total of 19,651 and a later current total of 22,650.

Source (secondary reproduction of ONRC data, not an ONRC primary release):
https://media.hotnews.ro/assets/document/2012/03/1/11638065-0.pdf#page=2

This is material evidence that a reference-period count and its first-publication vintage are different facts. It is not permission to ingest either annual total as a monthly official series. The study is retained as a revision-risk lead only; it is not an eligible source for the fixed-basket score.

## December 2011 candidate remains unverified

A contemporaneous secondary report states 1,822 insolvencies in December 2011 and 19,651 for the year:
https://www.bursa.ro/fata-de-2010-cu-68-procente-mai-putine-companii-si-au-suspendat-activitatea-anul-trecut-09645510

The same 19,651 total is contradicted by the later 22,650 total described in the 2012 study above. No primary ONRC December 2011 monthly bulletin, dated release, machine-readable file, or archived official snapshot was recovered in this search. Therefore:
- do not ingest 1,822 as an official validated monthly observation;
- do not treat 19,651 as a final annual total;
- do not backfill the difference into any month;
- preserve December 2011 as missing until a primary ONRC vintage is recovered.

## Search result that must not be misused

The public catalogue description for ONRC's *Operațiuni în Registrul Central al Comerțului* says it contains monthly registration, amendment and deregistration operations from December 1990. It does not describe a national monthly insolvency series. It is therefore not a substitute for insolvency/failure counts:
https://legis.medleg.ro/legislatie/2023-program-0222

ONRC/UNPIR service information also describes historical company-level registry records and certified documents, not a free, complete, national monthly aggregate export:
https://www.unpir.ro/acces-gratuit-la-informatii-onrc-pentru-membrii-unpir

## Provenance and eligibility rules

Keep separate fields for:
- reference period (month/quarter/year);
- count definition (newly opened insolvency proceedings vs bankruptcies/liquidations vs other registry events);
- geographic and entity perimeter (national, all firms; legal form exclusions if any);
- original publication date;
- download/retrieval date;
- later revision date and revised value;
- source document and page;
- seasonal adjustment (not assumed; count series may have calendar/holiday effects);
- vintage status.

Do not infer publication dates from file names or download dates. Do not mix newly opened proceedings with ongoing cases, bankruptcies, voluntary dissolutions, suspensions, deregistrations, or developer-only counts.

## Decision

V5.6 remains blocked for historical monthly score use pending primary ONRC national releases and vintages. The new evidence strengthens the need for vintage-aware storage but adds zero eligible observations and zero nominal coverage. Keep the 75% fixed nominal coverage threshold unchanged; keep V5.8 and engine eligibility false until source reconciliation and real-data coverage are demonstrated. No score weights or V3.2 behavior are changed by this audit.
