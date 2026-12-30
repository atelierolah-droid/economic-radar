'use strict';

// BNR Financial Stability Report, June 2026, published 2026-07-06.
// Reference date: 2026-03-31. Text-stated corporate NPL rates only.
// This is a corporate bank-loan portfolio snapshot, not the ABE system-wide
// aggregate series and not the annual private-company series.
const source='https://www.bnr.ro/uploads/2026-07-06raportasuprastabilitatiifinanciare-iunie2026_documentpdf_545_1783339608.pdf';
const published='2026-07-06';
const period='2026-03-31';
const rows=[
  ['non-financial-corporations','all',5.6],
  ['non-financial-corporations-sector','agriculture',9.8],
  ['non-financial-corporations-sector','construction',9.0],
  ['non-financial-corporations-sector','industry',6.4],
  ['non-financial-corporations-sector','real-estate',1.1],
  ['non-financial-corporations-size','micro-enterprises',7.2],
  ['non-financial-corporations-size','corporations',4.7],
  ['state-guaranteed-corporate-loans','all',11.3]
];
const observations=Object.freeze(rows.map(([scope,portfolio,value])=>Object.freeze({
  period,scope,portfolio,value,unit:'percent',frequency:'reference-date-snapshot',
  published,source,engineEligible:false,pointInTimeEligible:false
})));
function validate(){
  const keys=new Set();
  for(const o of observations){
    if(o.period!==period||!Number.isFinite(o.value)||o.value<0||o.value>100)throw Error('Invalid BNR March 2026 corporate NPL snapshot');
    if(o.unit!=='percent'||o.frequency!=='reference-date-snapshot'||o.engineEligible!==false||o.pointInTimeEligible!==false)throw Error('BNR March snapshot eligibility/frequency violation');
    if(o.published!==published||o.source!==source)throw Error('BNR March snapshot provenance mismatch');
    const k=o.scope+'|'+o.portfolio;if(keys.has(k))throw Error('Duplicate BNR March snapshot');keys.add(k);
  }
  const get=(scope,portfolio)=>observations.find(o=>o.scope===scope&&o.portfolio===portfolio)?.value;
  if(get('non-financial-corporations','all')!==5.6||get('non-financial-corporations-sector','agriculture')!==9.8||get('state-guaranteed-corporate-loans','all')!==11.3)throw Error('BNR March 2026 headline values mismatch');
  return {observations:observations.length,period,published,engineEligible:false,pointInTimeEligible:false};
}
function importHistory({asOf=null,pointInTime=false}={}){
 return observations.filter(o=>(!asOf||o.period<=asOf)&&(!pointInTime||(asOf&&published<=asOf))).map(o=>({...o}));
}
module.exports={source,published,period,observations,validate,importHistory,engineEligible:false};
