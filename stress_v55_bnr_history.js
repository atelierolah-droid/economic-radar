'use strict';
const source='https://www.bnr.ro/uploads/2026-12-08buletinlunarnr.102026_documentpdf_545_1796733546.pdf#page=46';
// BNR methodological metadata verified against Monthly Bulletin 10/2026, published 2026-12-08.
// Table 11.1 covers Romanian legal-person banks only. The ABE NPL ratio is gross
// carrying amount of non-performing loans and advances (F18.00 lines 005, 070,
// 191, 221; column 60) divided by gross carrying amount of total loans and
// advances (same lines; column 10). Do not splice with accounting impairment ratios.
const methodology=Object.freeze({
  scope:'Romanian legal-person banks',
  indicator:'ABE non-performing loans and advances ratio',
  unit:'percent',
  definitionReference:'CRR Article 47a(3), as cited in BNR Monthly Bulletin October 2026, table 11.1 footnote 4',
  legalBasis:Object.freeze(['BNR Order 9/2017','BNR Order 10/2017','CRR Article 47a(3)']),
  seasonalAdjustment:'not-seasonally-adjusted; month-end prudential stock ratio',
  referenceTable:'BNR Monthly Bulletin October 2026, table 11.1, printed page 56 / PDF page 46',
  numerator:'FINREP F18.00 lines 005,070,191,221 column 60; gross carrying amount of non-performing loans and advances',
  denominator:'FINREP F18.00 lines 005,070,191,221 column 10; gross carrying amount of total loans and advances',
  breaks:Object.freeze([
    Object.freeze({effective:'2012-01',kind:'accounting/reporting',detail:'IFRS transition; earlier accounting-based portfolio-quality ratios replaced and are not directly spliceable.'}),
    Object.freeze({effective:'2014-06',kind:'supervisory reporting',detail:'Commission Regulation (EU) 680/2014 supervisory reporting framework.'}),
    Object.freeze({effective:'2018-01',kind:'accounting classification',detail:'IFRS 9 became applicable from 2018-01-01. This changes the accounting impairment classification context used by the CRR/FINREP framework; it is recorded as a classification transition, not asserted to be a standalone break in the published ABE ratio formula.'}),
    Object.freeze({effective:'2021-06-28',kind:'supervisory reporting application',detail:'Commission Implementing Regulation (EU) 2021/451 applies from 28 June 2021 and repeals Implementing Regulation (EU) 680/2014; this is a reporting-framework transition, not proof by itself of a numerical break in the BNR published ratio. Official EUR-Lex: https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32021R0451'}),
    Object.freeze({effective:'2025-01-01',kind:'partial cessation / transitional carve-outs',detail:'Under Article 25 of Regulation (EU) 2024/3117, Regulation (EU) 2021/451 ceased to apply from 1 January 2025 except specified templates and provisions. Do not label this date as the full application date of 2024/3117. Official EUR-Lex: https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=OJ:L_202403117'}),
    Object.freeze({effective:'2025-06-28',kind:'supervisory reporting application',detail:'Commission Implementing Regulation (EU) 2024/3117 applies from 28 June 2025 under Article 26. The transition date is distinct from the 1 January 2025 partial cessation above; no numerical discontinuity is inferred without overlapping observations. Official EUR-Lex: https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=OJ:L_202403117'})
  ]),
  source:'https://www.bnr.ro/uploads/2026-12-08buletinlunarnr.102026_documentpdf_545_1796733546.pdf#page=46',
  published:'2026-12-08',
  dataAsOf:'2026-10-31',
  publicationDate:'2026-12-08',
  downloadDate:null,
  monthlySeries:Object.freeze({first:'2023-10-31',last:'2026-10-31',observations:37,consecutiveMonths:37,monthlyCoverageEligible:false,pointInTimeEligible:false,engineEligible:false,reason:'Monthly source coverage is complete for the 36-observation window, but earlier bulletin rows do not expose per-observation publication vintages; keep outside the score until the calibration and point-in-time gates are resolved.'}),
  revisionHistory:Object.freeze([
   Object.freeze({period:'2024-12-31',from:2.46,to:2.48,earlierDataAvailableAt:'2025-03-25',laterDataAvailableAt:'2025-09-23',unit:'percentage points',reason:'later BNR monthly bulletin snapshot'}),
   Object.freeze({period:'2025-01-31',from:2.50,to:2.52,earlierDataAvailableAt:'2025-03-25',laterDataAvailableAt:'2025-09-23',unit:'percentage points',reason:'later BNR monthly bulletin snapshot'}),
   Object.freeze({period:'2025-12-31',from:2.69,to:2.71,earlierDataAvailableAt:'2026-04-27',laterDataAvailableAt:'2026-07-23',unit:'percentage points',reason:'pre-audit value later revised in subsequent bulletin'}),
   Object.freeze({period:'2026-01-31',from:2.71,to:2.72,earlierDataAvailableAt:'2026-04-27',laterDataAvailableAt:'2026-07-23',unit:'percentage points',reason:'pre-audit value later revised in subsequent bulletin'}),
   Object.freeze({period:'2026-02-28',from:2.73,to:2.74,earlierDataAvailableAt:'2026-04-27',laterDataAvailableAt:'2026-07-23',unit:'percentage points',reason:'pre-audit value later revised in subsequent bulletin'})
  ]),
  publicationComparisons:Object.freeze([
    Object.freeze({published:'2026-12-08',dataAsOf:'2026-09-30',value:2.95,unit:'percent',precision:'two decimals',source:'https://www.bnr.ro/uploads/2026-12-08buletinlunarnr.102026_documentpdf_545_1796733546.pdf#page=46',role:'monthly statistical table; exact published value'}),
    Object.freeze({published:'2026-12-15',dataAsOf:'2026-09-30',value:2.9,unit:'percent',precision:'one decimal',source:'https://www.bnr.ro/uploads/2026-12-15raportasuprastabilitatiiifinanciare-decembrie2026_documentpdf_545_1797332307.pdf#page=87',role:'financial stability narrative; rounded summary, not a revision'}),
    Object.freeze({published:'2026-12-15',dataAsOf:'2026-09-30',value:5.8,unit:'percent',precision:'one decimal',scope:'non-financial corporations, aggregate',source:'https://www.bnr.ro/uploads/2026-12-15raportasuprastabilit%C4%83%C8%9Biifinanciare-decembrie2026_documentpdf_545_1797332307.pdf#page=53',role:'aggregate NPL for non-financial corporations; distinct from banking-system aggregate and from size segments'}),
    Object.freeze({published:'2026-12-15',dataAsOf:'2026-09-30',value:4.6,unit:'percent',precision:'one decimal',scope:'large corporations',source:'https://www.bnr.ro/uploads/2026-12-15raportasuprastabilit%C4%83%C8%9Biifinanciare-decembrie2026_documentpdf_545_1797332307.pdf#page=54',role:'size-segment NPL for corporations; not the all-corporate or banking-system aggregate'}),
    Object.freeze({published:'2026-12-15',dataAsOf:'2026-09-30',value:6.3,unit:'percent',precision:'one decimal',scope:'small and medium-sized enterprises',source:'https://www.bnr.ro/uploads/2026-12-15raportasuprastabilit%C4%83%C8%9Biifinanciare-decembrie2026_documentpdf_545_1797332307.pdf#page=54',role:'size-segment NPL for SMEs; not the all-corporate or banking-system aggregate'})
  ])
});
const observations=Object.freeze([
 // BNR Annual Report 2011, printed p.80: national banking sector, classified gross loans and interest; exact publication day unverified.
 Object.freeze({period:'2010-12-31',value:11.9,method:'BNR-standard',unit:'percent',published:null,engineEligible:false,source:'https://www.bnr.ro/uploads/2011-6-annualreport_documentpdf_545_1733482882.pdf#page=81'}),
 // BNR Annual Report 2011, printed p.52, footnote 7. IFRS transition in 2012.
 ...[['2011-12-31',14.3,'BNR-standard'],['2012-03-31',15.9,'BNR-IFRS-transition']].map(([period,value,method])=>Object.freeze({period,value,method,unit:'percent',published:null,engineEligible:false,source:'https://www.bnr.ro/uploads/2011-6-annualreport_documentpdf_545_1733482882.pdf#page=53'})),
 // These historical values currently inherit a series-level URL, not a row-level citation.
 // Keep the numeric observations archival-only and explicitly flag the unresolved row provenance.
 ...[["2013-12-31",21.87,"BNR-standard"],["2014-12-31",13.94,"BNR-national"],["2014-12-31",20.71,"EBA-FINREP-pre-2015-06"]].map(([period,value,method])=>Object.freeze({period,value,method,unit:'percent',published:null,source,sourceStatus:'series-level-reference-not-row-verified',engineEligible:false})),
 // The inherited URL below is a methodological/series reference only; the original row-level bulletin citation and first-publication vintage have not been verified.
 ...[["2015-12-31",13.51],["2016-02-29",13.56],["2016-03-31",13.52],["2016-04-30",13.11],["2016-05-31",12.4],["2016-06-30",11.3],["2016-07-31",11.02],["2016-08-31",10.56],["2016-09-30",10],["2016-10-31",10.02],["2016-11-30",9.9],["2016-12-31",9.46],["2017-01-31",9.75],["2017-02-28",9.58]].map(([period,value])=>Object.freeze({period,value,method:'EBA-FINREP',unit:'percent',published:null,source,sourceStatus:'series-level-reference-not-row-verified',engineEligible:false})),
 ...[["2020-12-31",3.83],["2021-12-31",3.35],["2022-12-31",2.65],["2023-12-31",2.37],["2023-10-31",2.47],["2023-11-30",2.42],["2024-01-31",2.39],["2024-02-29",2.39],["2024-03-31",2.41],["2024-04-30",2.41],["2024-05-31",2.48],["2024-06-30",2.49],["2024-07-31",2.55],["2024-08-31",2.56],["2024-09-30",2.54],["2024-10-31",2.45],["2024-11-30",2.41],["2024-12-31",2.48]].map(([period,value])=>{
  const rowSource=period==='2023-10-31'
   ?'https://www.bnr.ro/uploads/2024-10buletinlunar_documentpdf_545_1735563881.pdf#page=61'
   :period==='2023-11-30'||period==='2023-12-31'||period>='2024-06-30'&&period<='2024-11-30'
    ?'https://www.bnr.ro/uploads/2024-11buletinlunar_documentpdf_545_1738241598.pdf#page=59'
    :period==='2024-12-31'
     ?'https://www.bnr.ro/uploads/2025-09-08buletinlunarnr.72025_documentpdf_545_1759227020.pdf#page=59'
     :period<='2024-05-31'
      ?'https://www.bnr.ro/uploads/2025-03-07buletinlunarnr.012025_documentpdf_545_1741348451.pdf#page=46'
      :'https://www.bnr.ro/uploads/2026-12-08buletinlunarnr.102026_documentpdf_545_1796733546.pdf#page=46';
  const dataAvailableAt=period==='2023-10-31'?'2024-12-27'
   :period==='2023-11-30'||period==='2023-12-31'||period>='2024-06-30'&&period<='2024-11-30'?'2025-01-27'
   :period<='2024-05-31'?'2025-03-25'
   :period==='2024-12-31'?'2025-09-23':null;
  return Object.freeze({period,value,method:'EBA-FINREP-2024-bulletin',unit:'percent',frequency:period<'2023-10-01'?'annual':'monthly',published:null,publicationDate:null,downloadDate:null,dataAvailableAt,provisionalStatus:'not_individually_identified_in_bulletin',source:rowSource,sourceStatus:'row-verified-official-bulletin',engineEligible:false});
}),
 // Recovered exact monthly ABE observations from official BNR bulletins. Publication
 // date is not inferred from the URL; dataAvailableAt is the bulletin's stated cutoff.
 ...[['2025-01-31',2.52,'https://www.bnr.ro/uploads/2025-09-08buletinlunarnr.72025_documentpdf_545_1759227020.pdf#page=59','2025-09-23'],
 ['2025-02-28',2.50,'https://www.bnr.ro/uploads/2026-04-08buletinullunarnr.22026_documentpdf_545_1777461859.pdf#page=57','2026-04-27'],
 ['2025-03-31',2.53,'https://www.bnr.ro/uploads/2026-04-08buletinullunarnr.22026_documentpdf_545_1777461859.pdf#page=57','2026-04-27'],
 ['2025-04-30',2.62,'https://www.bnr.ro/uploads/2026-04-08buletinullunarnr.22026_documentpdf_545_1777461859.pdf#page=57','2026-04-27'],
 ['2025-05-31',2.66,'https://www.bnr.ro/uploads/2026-07-07buletinlunarmai2026_documentpdf_545_1785403308.pdf#page=57','2026-07-23'],
 ['2025-06-30',2.81,'https://www.bnr.ro/uploads/2026-08buletinlunar-iunie_documentpdf_545_1786017884.pdf#page=46','2026-08-06'],
 ['2025-07-31',2.84,'https://www.bnr.ro/uploads/2026-09buletinlunar-iulie_documentpdf_545_1788780813.pdf#page=46','2026-09-07'],
 ['2025-08-31',2.82,'https://www.bnr.ro/uploads/2026-09buletinlunar-iulie_documentpdf_545_1788780813.pdf#page=46','2026-09-07'],
 ['2025-09-30',2.87,'https://www.bnr.ro/uploads/2026-09buletinlunar-iulie_documentpdf_545_1788780813.pdf#page=46','2026-09-07']].map(([period,value,source,dataAvailableAt])=>Object.freeze({period,value,method:'EBA-FINREP-2025-3117',unit:'percent',frequency:'monthly',published:null,publicationDate:null,downloadDate:null,dataAvailableAt,provisionalStatus:'not_individually_identified_in_bulletin',engineEligible:false,source,sourceStatus:'row-verified-official-bulletin'})),
 // BNR Monthly Bulletin October 2026, table 11.1, pp. 55–56; published 2026-12-08.
 // Exact monthly ABE observations from Oct 2025 through Oct 2026; same reporting scope and regime.
// Bulletin-wide note says some data are provisional, but table 11.1 does not flag these rows individually;
// preserve that status as unspecified rather than assigning provisional=true to every observation.
 // ABE NPL ratio; reporting framework cites Commission Implementing Regulation (EU) 2024/3117 from 2025-01-01.
 ...[['2025-10-31',2.90],['2025-11-30',2.72],['2025-12-31',2.71],['2026-01-31',2.72],['2026-02-28',2.74],['2026-03-31',2.83],['2026-04-30',2.84],['2026-05-31',2.92],['2026-06-30',2.89],['2026-07-31',2.92],['2026-08-31',2.89],['2026-09-30',2.95],['2026-10-31',2.91]].map(([period,value])=>Object.freeze({period,value,method:'EBA-FINREP-2025-3117',unit:'percent',frequency:'monthly',dataAvailableAt:'2026-12-08',published:'2026-12-08',publicationDate:'2026-12-08',downloadDate:null,provisionalStatus:'not_individually_identified_in_bulletin',engineEligible:false,source:'https://www.bnr.ro/uploads/2026-12-08buletinlunarnr.102026_documentpdf_545_1796733546.pdf#page=46'}))
]);
function importHistory(method,{pointInTime=false,asOf=null}={}){
 if(!['BNR-standard','BNR-IFRS-transition','BNR-national','EBA-FINREP-pre-2015-06','EBA-FINREP','EBA-FINREP-2024-bulletin','EBA-FINREP-2025-3117'].includes(method))throw new Error('Explicit NPL methodology required');
 return observations.filter(o=>o.method===method&&(!asOf||o.period<=asOf)&&(!pointInTime||(o.published&&asOf&&o.published<=asOf))).map(o=>({...o})).sort((a,b)=>Date.parse(a.period)-Date.parse(b.period));
}
function importMonthlyHistory({pointInTime=false,asOf=null}={}){
 const methods=new Set(['EBA-FINREP-2024-bulletin','EBA-FINREP-2025-3117']);
 return observations.filter(o=>methods.has(o.method)&&o.frequency==='monthly'&&(!asOf||o.period<=asOf)&&(!pointInTime||(o.published&&asOf&&o.published<=asOf))).map(o=>({...o})).sort((a,b)=>Date.parse(a.period)-Date.parse(b.period));
}
// Table 11.1, footnotes 4–6: May 2014 standard approach series discontinued;
// June 2015 FINREP denominator/reporting change. No interpolation or vintage inference.
module.exports={observations,methodology,importHistory,importMonthlyHistory,monthlyCoverageEligible:false,pointInTimeEligible:false,engineEligible:false,blocker:'Current monthly history is complete for 36 observations, but historical release vintages and calibration are incomplete',methodologySource:'https://www.bnr.ro/uploads/2026-12-08buletinlunarnr.102026_documentpdf_545_1796733546.pdf#page=46'};
