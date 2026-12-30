'use strict';

// BNR December 2026 Financial Stability Report cross-sectional NPL snapshots.
// The report's executive summary explicitly states 5.1% for Sep-2025 and
// 5.8% for Sep-2026. A detailed paragraph says the rise was 0.6 pp.
// Because the same publication's rounded endpoints differ by 0.7 pp, retain
// both text-stated endpoints and flag the unresolved internal discrepancy.
// Never derive 5.2% from rounded narrative values.
const officialSource='https://www.bnr.ro/uploads/2026-12-15raportasuprastabilit%C4%83%C8%9Biifinanciare-decembrie2026_documentpdf_545_1797332307.pdf';
const transcriptionSource='https://agerpres.ro/economic/2026/12/15/bnr-prognoza-pe-2027-indica-o-majorare-usoara-a-riscului-de-credit-in-cazul-companiilor-nefinanciare--1622654';
const observations=Object.freeze([
  Object.freeze({period:'2025-09-30',scope:'non-financial-corporations',portfolio:'all',value:5.1,derived:false,sourceLocation:'executive summary and section 2.1.2',unit:'percent',frequency:'annual-snapshot',published:'2026-12-15',officialSource,transcriptionSource,engineEligible:false}),
  Object.freeze({period:'2026-09-30',scope:'non-financial-corporations',portfolio:'all',value:5.8,derived:false,sourceLocation:'executive summary and section 2.1.2',unit:'percent',frequency:'annual-snapshot',published:'2026-12-15',officialSource,transcriptionSource,engineEligible:false}),
  Object.freeze({period:'2026-08-31',scope:'non-financial-corporations-sector',portfolio:'agriculture',value:13,changeYoYPp:6.7,derived:false,sourceLocation:'section 2.2.1, agricultural portfolio',unit:'percent',frequency:'monthly-reference-snapshot',published:'2026-12-15',officialSource,transcriptionSource:null,engineEligible:false}),
  Object.freeze({period:'2026-09-30',scope:'households',portfolio:'all-bank-loans',value:2.87,derived:false,unit:'percent',frequency:'annual-snapshot',published:'2026-12-15',officialSource,transcriptionSource,engineEligible:false}),
  Object.freeze({period:'2026-09-30',scope:'households',portfolio:'mortgage-bank-loans',value:1.58,derived:false,unit:'percent',frequency:'annual-snapshot',published:'2026-12-15',officialSource,transcriptionSource,engineEligible:false}),
  Object.freeze({period:'2026-09-30',scope:'households',portfolio:'consumer-bank-loans',value:5.02,derived:false,unit:'percent',frequency:'annual-snapshot',published:'2026-12-15',officialSource,transcriptionSource,engineEligible:false}),
  Object.freeze({period:'2026-09-30',scope:'households',portfolio:'consumer-nonbank-loans',value:10.12,derived:false,unit:'percent',frequency:'annual-snapshot',published:'2026-12-15',officialSource,transcriptionSource,engineEligible:false})
]);
function validate(){
  const keys=new Set();
  for(const o of observations){
    if(!/^\d{4}-\d{2}-\d{2}$/.test(o.period)||!Number.isFinite(o.value)||o.value<0||o.value>100)throw new Error('Invalid BNR sector NPL snapshot');
    if(o.unit!=='percent'||!['annual-snapshot','monthly-reference-snapshot'].includes(o.frequency)||o.engineEligible!==false)throw new Error('Sector snapshot must remain non-engine-eligible');
    if(o.published!=='2026-12-15'||o.officialSource!==officialSource||(o.transcriptionSource!==null&&o.transcriptionSource!==transcriptionSource))throw new Error('BNR sector snapshot provenance mismatch');
    const key=[o.period,o.scope,o.portfolio].join('|');
    if(keys.has(key))throw new Error('Duplicate BNR sector snapshot'); keys.add(key);
  }
  const corp2025=observations.find(o=>o.period==='2025-09-30'&&o.scope==='non-financial-corporations');
  const corp2026=observations.find(o=>o.period==='2026-09-30'&&o.scope==='non-financial-corporations');
  if(corp2025.value!==5.1||corp2026.value!==5.8||corp2025.derived!==false||corp2026.derived!==false)throw new Error('BNR corporate NPL text-stated endpoints changed');
  const agriculture=observations.find(o=>o.scope==='non-financial-corporations-sector'&&o.portfolio==='agriculture');
  if(!agriculture||agriculture.period!=='2026-08-31'||agriculture.value!==13||agriculture.changeYoYPp!==6.7||agriculture.frequency!=='monthly-reference-snapshot')throw new Error('BNR agriculture snapshot mismatch');
  return {observations:observations.length,periods:3,engineEligible:false,internalChangeDiscrepancy:true};
}
function importHistory({asOf=null,pointInTime=false}={}){
  return observations.filter(o=>(!asOf||o.period<=asOf)&&(!pointInTime||(asOf&&o.published&&o.published<=asOf))).map(o=>({...o}));
}
module.exports={officialSource,transcriptionSource,observations,validate,importHistory,engineEligible:false};
