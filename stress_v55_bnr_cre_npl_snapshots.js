'use strict';

// BNR December 2026 Financial Stability Report: commercial real-estate (CRE)
// and collateral/sector cuts. Text-stated values only; no chart digitisation.
// Reference period September 2025/2026. Published 2026-12-15.
// These are distinct risk populations, not the aggregate banking-system ABE NPL.
const source='https://www.bnr.ro/uploads/2026-12-15raportasuprastabilit%C4%83%C8%9Biifinanciare-decembrie2026_documentpdf_545_1797332307.pdf';
const published='2026-12-15';
const rows=[
 ['2025-09-30','CRE','all',5.8],
 ['2026-09-30','CRE','all',6.7],
 ['2025-09-30','CRE','indirect-exposures',6.6],
 ['2026-09-30','CRE','indirect-exposures',8.4],
 ['2025-09-30','CRE','LTV-over-100',7.3],
 ['2026-09-30','CRE','LTV-over-100',9.1],
 ['2025-09-30','CRE','foreign-currency',4.3],
 ['2026-09-30','CRE','foreign-currency',5.5],
 ['2026-09-30','commercial-real-estate-sector','foreign-currency',0.4],
 ['2026-09-30','commercial-real-estate-sector','all',2.2],
 ['2025-09-30','construction-sector','foreign-currency',2.8],
 ['2026-09-30','construction-sector','foreign-currency',4.6],
 ['2026-09-30','commercial-real-estate-buildings','all',4.5]
];
const observations=Object.freeze(rows.map(([period,population,segment,value])=>Object.freeze({
 period,population,segment,value,derived:(period==='2025-09-30'&&population==='CRE'&&segment==='all'),unit:'percent',frequency:'annual-snapshot',
 published,source,engineEligible:false
})));
function validate(){
 const keys=new Set();
 for(const o of observations){
  if(!/^\d{4}-\d{2}-\d{2}$/.test(o.period)||!Number.isFinite(o.value)||o.value<0||o.value>100)throw Error('Invalid BNR CRE NPL snapshot');
  if(o.unit!=='percent'||o.frequency!=='annual-snapshot'||o.engineEligible!==false)throw Error('CRE snapshot eligibility/frequency violation');
  if(o.published!==published||o.source!==source)throw Error('CRE source provenance mismatch');
  const k=[o.period,o.population,o.segment].join('|');if(keys.has(k))throw Error('Duplicate CRE snapshot '+k);keys.add(k);
 }
 const by=(population,segment,period)=>observations.find(o=>o.population===population&&o.segment===segment&&o.period===period)?.value;
 if(Math.abs(by('CRE','all','2026-09-30')-by('CRE','all','2025-09-30')-0.9)>1e-9)throw Error('CRE aggregate annual change does not reconcile');
 if(by('CRE','indirect-exposures','2026-09-30')!==8.4)throw Error('CRE indirect exposure snapshot mismatch');
 if(by('CRE','LTV-over-100','2026-09-30')!==9.1)throw Error('CRE LTV>100 snapshot mismatch');
 return {observations:observations.length,periods:2,published,engineEligible:false};
}
function importHistory({asOf=null,pointInTime=false}={}){
 return observations.filter(o=>(!asOf||o.period<=asOf)&&(!pointInTime||(asOf&&o.published<=asOf))).map(o=>({...o}));
}
module.exports={source,published,observations,validate,importHistory,engineEligible:false};
