'use strict';

// Official BNR NPL benchmark, deliberately separate from the ECB quarterly
// scoring feed until frequency, scope and historical continuity are reconciled.
const sources={
  early:'https://www.bnr.ro/uploads/2025-12-09raportasuprastabilit%C4%83%C8%9Biifinanciare-decembrie2025_documentpdf_545_1765290572.pdf',
  bulletin:'https://www.bnr.ro/uploads/2026-12-08buletinlunarnr.102026_documentpdf_545_1796733546.pdf'
};
const annual=[
  {period:'2018-12-31',value:5.0,precision:1,source:'early',originalReleaseDate:null,documentReleaseDate:'2025-12-09'},
  {period:'2019-12-31',value:4.1,precision:1,source:'early',documentReleaseDate:'2025-12-09'},
  {period:'2020-12-31',value:3.8,precision:1,source:'early',documentReleaseDate:'2025-12-09'},
  {period:'2021-12-31',value:3.4,precision:1,source:'early',documentReleaseDate:'2025-12-09'},
  {period:'2022-12-31',value:2.65,precision:2,source:'bulletin',originalReleaseDate:null,documentReleaseDate:'2026-12-08'},
  {period:'2023-12-31',value:2.37,precision:2,source:'bulletin',originalReleaseDate:null,documentReleaseDate:'2026-12-08'},
  {period:'2024-12-31',value:2.48,precision:2,source:'bulletin',originalReleaseDate:null,documentReleaseDate:'2026-12-08'},
  {period:'2025-12-31',value:2.71,precision:2,source:'bulletin',originalReleaseDate:null,documentReleaseDate:'2026-12-08'}
];
const monthly=[
  ['2025-10-31',2.90],['2025-11-30',2.72],['2025-12-31',2.71],
  ['2026-01-31',2.72],['2026-02-28',2.74],['2026-03-31',2.83],
  ['2026-04-30',2.84],['2026-05-31',2.92],['2026-06-30',2.89],
  ['2026-07-31',2.92],['2026-08-31',2.89],['2026-09-30',2.95],
  ['2026-10-31',2.91]
].map(([period,value])=>({period,value,precision:2,source:'bulletin',originalReleaseDate:null,documentReleaseDate:'2026-12-08'}));
function validate(rows,label){
 if(!Array.isArray(rows)||!rows.length)throw Error('Empty BNR '+label);
 const seen=new Set();
 for(const r of rows){
  if(!/^\d{4}-\d{2}-\d{2}$/.test(r.period)||!Number.isFinite(Date.parse(r.period))||
     new Date(r.period).toISOString().slice(0,10)!==r.period)throw Error('Invalid BNR period');
  if(seen.has(r.period))throw Error('Duplicate BNR period '+r.period);
  seen.add(r.period);
  if(!Number.isFinite(r.value)||r.value<0||r.value>100)throw Error('Invalid BNR NPL percentage');
  if(![1,2].includes(r.precision)||r.source!=='early'&&r.source!=='bulletin'||
     !/^\d{4}-\d{2}-\d{2}$/.test(r.documentReleaseDate))throw Error('Invalid BNR provenance');
 }
 return true;
}
function benchmark(){
 validate(annual,'annual series');validate(monthly,'monthly series');
 if(annual.some(r=>!r.period.endsWith('-12-31')))throw Error('Annual BNR observations must be year-end stocks');
 for(let i=1;i<monthly.length;i++){
  const prev=new Date(monthly[i-1].period),next=new Date(Date.UTC(prev.getUTCFullYear(),prev.getUTCMonth()+2,0));
  if(next.toISOString().slice(0,10)!==monthly[i].period)throw Error('Gap in BNR monthly benchmark');
 }
 return {
  source:'Banca Națională a României',
  retrievedAt:'2026-12-27',
  indicator:'Rata creditelor neperformante potrivit definiției ABE',
  unit:'percent of gross carrying amount',
  scope:'Banks that are Romanian legal persons; not the entire financial sector and not IFNs',
  annual,monthly,
  methodology:{
   numerator:'Gross carrying amount of non-performing loans and advances (FINREP F18.00 lines 005, 070, 191, 221, column 60)',
   denominator:'Total gross carrying amount of loans and advances (FINREP F18.00 lines 005, 070, 191, 221, column 10)',
   definition:'CRR Article 47a(3), including defaulted, impaired and specified forborne exposures; not merely loans overdue by 90 days',
   reportingBreaks:[
    'From January 2012, IFRS alignment made prior accounting-based impaired-claims ratios unavailable; BNR replaced them with net impaired-asset ratios. Do not splice those ratios into this ABE NPL series.',
    'From June 2014, prudential indicators use bank reporting under EU Regulation 680/2014; it was replaced by 451/2021 in June 2021 and by 3117/2024 from 1 January 2025.',
    'The BNR ABE NPL definition is anchored in CRR Article 47a(3); the reporting framework changed, so retain source vintage and do not assume unchanged collection templates.'
   ],
   frequency:'Annual year-end points through 2025; a distinct contiguous monthly segment from October 2025 through October 2026. No interpolation for missing monthly periods.',
   seasonalAdjustment:'Not seasonally adjusted; end-period stock ratio.',
   vintage:'Current published snapshots only; original monthly release/vintage history not supplied by these PDFs.',
   revision:'BNR states that some statistical data are provisional and may be revised in later publications.'
  },
  limitations:[
   'This official BNR extract is a benchmark, not yet substituted into the fixed scoring basket.',
   'Monthly observations before October 2025 are not supplied in the cited October 2026 bulletin table.',
   'Pre-2012 accounting-based impaired-asset ratios are methodologically non-comparable and excluded.',
   'Annual points and monthly points are separate frequency series; do not merge them as a continuous monthly panel.'
  ],
  sources:[
   {id:'early',url:sources.early,title:'BNR Financial Stability Report, December 2025',documentReleaseDate:'2025-12-09'},
   {id:'bulletin',url:sources.bulletin,title:'BNR Monthly Bulletin, October 2026',documentReleaseDate:'2026-12-08',statisticsAvailableAt:'2026-12-08'}
  ]
 };
}
module.exports={sources,annual,monthly,validate,benchmark};
