'use strict';

// BNR December 2026 Financial Stability Report cross-sectional NPL snapshots.
// Values below are text-stated in the BNR report and transcribed by AGERPRES.
// They are kept separate from the monthly system-wide ABE/FINREP series.
// Publication: 2026-12-15; reference period: 2026-09-30.
// All rates are percentages. These snapshots are archival/source context only.
const officialSource='https://www.bnr.ro/uploads/2026-12-15raportasuprastabilit%C4%83%C8%9Biifinanciare-decembrie2026_documentpdf_545_1797332307.pdf';
const transcriptionSource='https://agerpres.ro/economic/2026/12/15/bnr-prognoza-pe-2027-indica-o-majorare-usoara-a-riscului-de-credit-in-cazul-companiilor-nefinanciare--1622654';
const observations=Object.freeze([
  Object.freeze({period:'2025-09-30',scope:'non-financial-corporations',portfolio:'all',value:5.1,unit:'percent',frequency:'annual-snapshot',published:'2026-12-15',officialSource,transcriptionSource,engineEligible:false}),
  Object.freeze({period:'2026-09-30',scope:'non-financial-corporations',portfolio:'all',value:5.8,unit:'percent',frequency:'annual-snapshot',published:'2026-12-15',officialSource,transcriptionSource,engineEligible:false}),
  Object.freeze({period:'2026-09-30',scope:'households',portfolio:'all-bank-loans',value:2.87,unit:'percent',frequency:'annual-snapshot',published:'2026-12-15',officialSource,transcriptionSource,engineEligible:false}),
  Object.freeze({period:'2026-09-30',scope:'households',portfolio:'mortgage-bank-loans',value:1.58,unit:'percent',frequency:'annual-snapshot',published:'2026-12-15',officialSource,transcriptionSource,engineEligible:false}),
  Object.freeze({period:'2026-09-30',scope:'households',portfolio:'consumer-bank-loans',value:5.02,unit:'percent',frequency:'annual-snapshot',published:'2026-12-15',officialSource,transcriptionSource,engineEligible:false}),
  Object.freeze({period:'2026-09-30',scope:'households',portfolio:'consumer-nonbank-loans',value:10.12,unit:'percent',frequency:'annual-snapshot',published:'2026-12-15',officialSource,transcriptionSource,engineEligible:false})
]);
function validate(){
  const keys=new Set();
  for(const o of observations){
    if(!/^\d{4}-\d{2}-\d{2}$/.test(o.period)||!Number.isFinite(o.value)||o.value<0||o.value>100)throw new Error('Invalid BNR sector NPL snapshot');
    if(o.unit!=='percent'||o.frequency!=='annual-snapshot'||o.engineEligible!==false)throw new Error('Sector snapshot must remain non-engine-eligible');
    if(o.published!=='2026-12-15'||o.officialSource!==officialSource||o.transcriptionSource!==transcriptionSource)throw new Error('BNR sector snapshot provenance mismatch');
    const key=[o.period,o.scope,o.portfolio].join('|');
    if(keys.has(key))throw new Error('Duplicate BNR sector snapshot'); keys.add(key);
  }
  return {observations:observations.length,periods:2,engineEligible:false};
}
function importHistory({asOf=null,pointInTime=false}={}){
  return observations.filter(o=>(!asOf||o.period<=asOf)&&(!pointInTime||(asOf&&o.published&&o.published<=asOf))).map(o=>({...o}));
}
module.exports={officialSource,transcriptionSource,observations,validate,importHistory,engineEligible:false};
