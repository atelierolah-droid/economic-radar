'use strict';

// BNR Financial Stability Report, December 2026, published 2026-12-15.
// Reference date: 2026-09-30. Total corporate portfolio and borrower-size split.
// Total 5.8% is distinct from corporations 4.6% and SME 6.3%; do not average the split.
const source='https://www.bnr.ro/uploads/2026-12-15raportasuprastabilit%C4%83%C8%9Biifinanciare-decembrie2026_documentpdf_545_1797332307.pdf#page=54';
const published='2026-12-15';
const period='2026-09-30';
const rows=[
  {portfolio:'total',scope:'non-financial-corporations-total',value:5.8},
  {portfolio:'corporations',scope:'non-financial-corporations-size',value:4.6},
  {portfolio:'SME',scope:'non-financial-corporations-size',value:6.3}
];
const observations=Object.freeze(rows.map(row=>Object.freeze({
  period, ...row, unit:'percent',frequency:'reference-date-snapshot',
  published,source,engineEligible:false,pointInTimeEligible:false
})));
function validate(){
  if(observations.length!==3)throw Error('BNR September 2026 corporate snapshot must contain total and two size groups');
  const expected={total:5.8,corporations:4.6,SME:6.3};
  for(const o of observations){
    if(expected[o.portfolio]!==o.value||o.period!==period||o.unit!=='percent')throw Error('BNR September 2026 NPL value/period mismatch');
    const expectedScope=o.portfolio==='total'?'non-financial-corporations-total':'non-financial-corporations-size';
    if(o.scope!==expectedScope||o.frequency!=='reference-date-snapshot')throw Error('BNR September snapshot scope/frequency mismatch');
    if(o.published!==published||o.source!==source||o.engineEligible!==false||o.pointInTimeEligible!==false)throw Error('BNR September snapshot provenance/eligibility mismatch');
  }
  return {observations:3,period,published,total:5.8,engineEligible:false,pointInTimeEligible:false};
}
function importHistory({asOf=null,pointInTime=false}={}){
 return observations.filter(o=>(!asOf||o.period<=asOf)&&(!pointInTime||(asOf&&published<=asOf))).map(o=>({...o}));
}
module.exports={source,published,period,observations,validate,importHistory,engineEligible:false};
