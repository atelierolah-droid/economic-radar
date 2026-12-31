'use strict';

// BNR Financial Stability Report, December 2026, published 2026-12-15.
// Reference date: 2026-09-30. Aggregate corporate portfolio and borrower-size split.
// The report names 4.6% as large corporations and 6.3% as SMEs; these are not
// interchangeable with the 5.8% aggregate non-financial-corporations NPL rate.
const source='https://www.bnr.ro/uploads/2026-12-15raportasuprastabilit%C4%83%C8%9Biifinanciare-decembrie2026_documentpdf_545_1797332307.pdf#page=54';
const published='2026-12-15';
const period='2026-09-30';
const rows=[
  {portfolio:'total',scope:'non-financial-corporations-total',value:5.8},
  {portfolio:'large-corporations',scope:'non-financial-corporations-size-large',value:4.6},
  {portfolio:'SME',scope:'non-financial-corporations-size-sme',value:6.3}
];
const observations=Object.freeze(rows.map(row=>Object.freeze({
  period, ...row, unit:'percent',frequency:'reference-date-snapshot',
  published,source,engineEligible:false,pointInTimeEligible:false
})));
function validate(){
  if(observations.length!==3)throw Error('BNR September 2026 corporate snapshot must contain aggregate, large-corporation and SME observations');
  const expected={total:5.8,'large-corporations':4.6,SME:6.3};
  for(const o of observations){
    if(expected[o.portfolio]!==o.value||o.period!==period||o.unit!=='percent')throw Error('BNR September 2026 NPL value/period mismatch');
    const expectedScope={
      total:'non-financial-corporations-total',
      'large-corporations':'non-financial-corporations-size-large',
      SME:'non-financial-corporations-size-sme'
    }[o.portfolio];
    if(o.scope!==expectedScope||o.frequency!=='reference-date-snapshot')throw Error('BNR September snapshot scope/frequency mismatch');
    if(o.published!==published||o.source!==source||o.engineEligible!==false||o.pointInTimeEligible!==false)throw Error('BNR September snapshot provenance/eligibility mismatch');
  }
  return {observations:3,period,published,total:5.8,engineEligible:false,pointInTimeEligible:false};
}
function importHistory({asOf=null,pointInTime=false}={}){
 return observations.filter(o=>(!asOf||o.period<=asOf)&&(!pointInTime||(asOf&&published<=asOf))).map(o=>({...o}));
}
module.exports={source,published,period,observations,validate,importHistory,engineEligible:false};
