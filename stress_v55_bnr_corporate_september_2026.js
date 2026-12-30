'use strict';

// BNR Financial Stability Report, December 2026, published 2026-12-15.
// Reference date: 2026-09-30. Corporate borrower-size split.
// Percentages are portfolio NPL ratios, not counts or the ABE system aggregate.
const source='https://www.bnr.ro/uploads/2026-12-15raportasuprastabilit%C4%83%C8%9Biifinanciare-decembrie2026_documentpdf_545_1797332307.pdf#page=54';
const published='2026-12-15';
const period='2026-09-30';
const rows=[
  ['corporations',4.6],
  ['SME',6.3]
];
const observations=Object.freeze(rows.map(([portfolio,value])=>Object.freeze({
  period,scope:'non-financial-corporations-size',portfolio,value,
  unit:'percent',frequency:'reference-date-snapshot',
  published,source,engineEligible:false,pointInTimeEligible:false
})));
function validate(){
  if(observations.length!==2)throw Error('BNR September 2026 size split must contain two observations');
  const expected={corporations:4.6,SME:6.3};
  for(const o of observations){
    if(expected[o.portfolio]!==o.value||o.period!==period||o.unit!=='percent')throw Error('BNR September 2026 NPL value/scope mismatch');
    if(o.scope!=='non-financial-corporations-size'||o.frequency!=='reference-date-snapshot')throw Error('BNR September snapshot scope/frequency mismatch');
    if(o.published!==published||o.source!==source||o.engineEligible!==false||o.pointInTimeEligible!==false)throw Error('BNR September snapshot provenance/eligibility mismatch');
  }
  return {observations:2,period,published,engineEligible:false,pointInTimeEligible:false};
}
function importHistory({asOf=null,pointInTime=false}={}){
 return observations.filter(o=>(!asOf||o.period<=asOf)&&(!pointInTime||(asOf&&published<=asOf))).map(o=>({...o}));
}
module.exports={source,published,period,observations,validate,importHistory,engineEligible:false};
