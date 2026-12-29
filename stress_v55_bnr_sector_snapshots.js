'use strict';

// BNR December 2026 Financial Stability Report cross-sectional NPL snapshots.
// Values are text-stated except the explicitly derived September 2025 corporate
// rate. The report states 5.8% in September 2026, up 0.6 percentage points y/y;
// therefore September 2025 = 5.2%, not 5.1%.
// These snapshots remain separate from monthly system-wide ABE/FINREP history.
// Publication: 2026-12-15; reference period: 2026-09-30.
const officialSource='https://www.bnr.ro/uploads/2026-12-15raportasuprastabilit%C4%83%C8%9Biifinanciare-decembrie2026_documentpdf_545_1797332307.pdf';
const transcriptionSource='https://agerpres.ro/economic/2026/12/15/bnr-prognoza-pe-2027-indica-o-majorare-usoara-a-riscului-de-credit-in-cazul-companiilor-nefinanciare--1622654';
const observations=Object.freeze([
  Object.freeze({period:'2025-09-30',scope:'non-financial-corporations',portfolio:'all',value:5.2,derived:true,derivation:'5.8 minus 0.6 percentage points, as stated by BNR for the year-on-year change',unit:'percent',frequency:'annual-snapshot',published:'2026-12-15',officialSource,transcriptionSource,engineEligible:false}),
  Object.freeze({period:'2026-09-30',scope:'non-financial-corporations',portfolio:'all',value:5.8,derived:false,unit:'percent',frequency:'annual-snapshot',published:'2026-12-15',officialSource,transcriptionSource,engineEligible:false}),
  Object.freeze({period:'2026-09-30',scope:'households',portfolio:'all-bank-loans',value:2.87,derived:false,unit:'percent',frequency:'annual-snapshot',published:'2026-12-15',officialSource,transcriptionSource,engineEligible:false}),
  Object.freeze({period:'2026-09-30',scope:'households',portfolio:'mortgage-bank-loans',value:1.58,derived:false,unit:'percent',frequency:'annual-snapshot',published:'2026-12-15',officialSource,transcriptionSource,engineEligible:false}),
  Object.freeze({period:'2026-09-30',scope:'households',portfolio:'consumer-bank-loans',value:5.02,derived:false,unit:'percent',frequency:'annual-snapshot',published:'2026-12-15',officialSource,transcriptionSource,engineEligible:false}),
  Object.freeze({period:'2026-09-30',scope:'households',portfolio:'consumer-nonbank-loans',value:10.12,derived:false,unit:'percent',frequency:'annual-snapshot',published:'2026-12-15',officialSource,transcriptionSource,engineEligible:false})
]);
function validate(){
  const keys=new Set();
  for(const o of observations){
    if(!/^\\d{4}-\\d{2}-\\d{2}$/.test(o.period)||!Number.isFinite(o.value)||o.value<0||o.value>100)throw new Error('Invalid BNR sector NPL snapshot');
    if(o.unit!=='percent'||o.frequency!=='annual-snapshot'||o.engineEligible!==false)throw new Error('Sector snapshot must remain non-engine-eligible');
    if(o.published!=='2026-12-15'||o.officialSource!==officialSource||o.transcriptionSource!==transcriptionSource)throw new Error('BNR sector snapshot provenance mismatch');
    const key=[o.period,o.scope,o.portfolio].join('|');
    if(keys.has(key))throw new Error('Duplicate BNR sector snapshot'); keys.add(key);
  }
  const corp2025=observations.find(o=>o.period==='2025-09-30'&&o.scope==='non-financial-corporations');
  const corp2026=observations.find(o=>o.period==='2026-09-30'&&o.scope==='non-financial-corporations');
  if(corp2025.value!==5.2||corp2026.value!==5.8||corp2026.value-corp2025.value!==0.6||corp2025.derived!==true)throw new Error('BNR corporate NPL annual change does not reconcile');
  return {observations:observations.length,periods:2,engineEligible:false};
}
function importHistory({asOf=null,pointInTime=false}={}){
  return observations.filter(o=>(!asOf||o.period<=asOf)&&(!pointInTime||(asOf&&o.published&&o.published<=asOf))).map(o=>({...o}));
}
module.exports={officialSource,transcriptionSource,observations,validate,importHistory,engineEligible:false};
