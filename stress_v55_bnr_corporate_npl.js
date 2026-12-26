'use strict';

// Separate BNR corporate-credit NPL subseries from the system-wide ABE ratio.
// Source: Financial Stability Report, December 2026, published 2026-12-15,
// section 2.1.2, printed p.53 (PDF page 53 / #page=53).
// Reference dates are September snapshots; no monthly interpolation.
// All values are percentages. These are non-financial-corporation bank loans,
// split by currency. They are NOT the aggregate bank NPL series.
const source='https://www.bnr.ro/uploads/2026-12-15raportasuprastabilitatiiifinanciare-decembrie2026_documentpdf_545_1797332307.pdf#page=53';
const observations=Object.freeze([
  Object.freeze({period:'2025-09-30',scope:'non-financial-corporations',currency:'foreign-currency',value:3.7,unit:'percent',frequency:'annual-snapshot',published:'2026-12-15',source,engineEligible:false}),
  Object.freeze({period:'2025-09-30',scope:'non-financial-corporations',currency:'RON',value:6.5,unit:'percent',frequency:'annual-snapshot',published:'2026-12-15',source,engineEligible:false}),
  Object.freeze({period:'2026-09-30',scope:'non-financial-corporations',currency:'foreign-currency',value:4.8,unit:'percent',frequency:'annual-snapshot',published:'2026-12-15',source,engineEligible:false}),
  Object.freeze({period:'2026-09-30',scope:'non-financial-corporations',currency:'RON',value:6.9,unit:'percent',frequency:'annual-snapshot',published:'2026-12-15',source,engineEligible:false})
]);
function validate(){
  const keys=new Set();
  for(const o of observations){
    if(!/^\\d{4}-\\d{2}-\\d{2}$/.test(o.period)||!Number.isFinite(o.value)||o.value<0||o.value>100)throw new Error('Invalid BNR corporate NPL observation');
    if(o.scope!=='non-financial-corporations'||o.unit!=='percent'||o.frequency!=='annual-snapshot'||o.engineEligible!==false)throw new Error('Corporate NPL scope/frequency/eligibility mismatch');
    if(o.published!=='2026-12-15'||o.source!==source)throw new Error('BNR publication provenance mismatch');
    const key=[o.period,o.currency].join('|'); if(keys.has(key))throw new Error('Duplicate corporate NPL observation'); keys.add(key);
  }
  return {observations:observations.length,periods:2,currencies:2,engineEligible:false};
}
function importHistory({asOf=null,pointInTime=false}={}){
  return observations.filter(o=>(!asOf||o.period<=asOf)&&(!pointInTime||(asOf&&o.published&&o.published<=asOf))).map(o=>({...o}));
}
module.exports={source,observations,validate,importHistory,engineEligible:false};
