'use strict';
const fs=require('node:fs');
const {collect}=require('./stress_v41');
const {load,markets,banking,combine,time,iso,months}=require('./stress_v6');
const events=['2008-09','2020-03','2022-02'];
const cutoff=60;
function preEvents(rows){
 return events.map(event=>{
   const before=months(time(event+'-01'),12);
   return {event,observations:[3,6,12].map(lead=>{
     const date=iso(before[lead-1]),r=rows.find(x=>x.date===date);
     return {lead,date,baseline:r?.baseline??null,external:r?.external??null,combined:r?.combined??null,full:r?.full??null};
   })};
 });
}
function evaluate(rows,asOf,horizon){
 const n=d=>+d.slice(0,4)*12+Number(d.slice(5,7));
 const usable=rows.filter(r=>Number.isFinite(r.baseline)&&Number.isFinite(r.combined)&&n(r.date)+horizon<=n(asOf)-1);
 const results={};
 for(const k of ['baseline','combined']){
   const signals=usable.filter(r=>r[k]>=cutoff);
   const hits=signals.filter(r=>events.some(e=>n(e)>n(r.date)&&n(e)-n(r.date)<=horizon));
   const eligible=events.filter(e=>usable.filter(r=>n(e)>n(r.date)&&n(e)-n(r.date)<=horizon).length===horizon);
   results[k]={assessableEvents:eligible,detected:eligible.filter(e=>hits.some(r=>n(e)>n(r.date)&&n(e)-n(r.date)<=horizon)),
    signalMonths:signals.length,signalMonthsOutsideWindows:signals.length-hits.length};
 }
 return {horizon,months:usable.length,...results};
}
function historical(rows,inputs){
 const subset=Object.fromEntries(['VIXCLS','T10Y2Y','T10Y3M','STLFSI4'].map(k=>[k,inputs[k]]));
 return rows.filter(r=>r.date>='2006-03-01').map(r=>{
   const t=time(r.date),m=markets(subset,t),b=banking(inputs.FDIC,t);
   const components=[m.blocks.volatility,m.blocks.curve,m.blocks.system];
   const external=components.every(Number.isFinite)&&Number.isFinite(b.score)?
    components.reduce((a,x)=>a+x,0)*2/9+b.score/3:null;
   const combined=Number.isFinite(r.fixed)&&external!==null?.85*r.fixed+.15*external:null;
   const market=markets(inputs,t);
   const full=combine(r.domainDetails,market,b).general.score;
   return {date:r.date,baseline:r.fixed,external,combined,full,marketCoverage:market.coverage};
 });
}
async function run(){
 const asOf=new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Bucharest'});
 const dir=process.env.MARKET_DIR||'.';
 const get=k=>JSON.parse(fs.readFileSync(dir+'/'+k+'.json','utf8'));
 const [v5,{inputs,errors,provenance}]=await Promise.all([collect(asOf),load(get('data'),get('bitcoin_history'))]);
 for(const d of v5.diagnostics.filter(d=>d.error))console.log('::warning::Source failed: '+d.id+' ('+d.source+'): '+d.error);
 const t=time(asOf),market=markets(inputs,t),bank=banking(inputs.FDIC,t),base=v5.currentWithLag;
 const scores=combine(base.domains,market,bank);
 const rows=historical(v5.history.rows,inputs);
 const sensitivity={strictPeriodAge:combine(v5.result.domains,market,bank).general};
 for(const k of ['BAMLH0A0HYM2','bitcoin','STLFSI4','FDIC']){
   const change=combine(base.domains,k==='FDIC'?market:markets({...inputs,[k]:[]},t),k==='FDIC'?null:bank);
   sensitivity[k]=change.general;
 }
 fs.writeFileSync('history-candidate.json',JSON.stringify(v5.history));
 const r={version:'6.0',asOf,publicationReady:false,previous:base.score,domesticSnapshot:base,
   ...scores,market,bank,errors,provenance,sensitivity,
   attributions:{weightChange:base.score!==null&&scores.domestic.score!==null?scores.domestic.score-base.score:null,
     externalChange:scores.general.score===null?null:scores.general.score-scores.domestic.score},
   comparison:{cutoff,events:preEvents(rows),tests:[3,6,12].map(n=>evaluate(rows,asOf,n)),rows},
   limitations:['Experimental snapshot. FDIC covers the US only. Assets nominal, not losses. Components may be correlated.',
    'Market ranks versus up to 120 prior month ends, minimum 36. Asset series have different history lengths.',
    'Historical comparison uses revised data by period, not original releases. No forecasts. Reduced panel is distinct from full V6.',
    'Three reference months chosen for scenario analysis. Signals outside windows are not necessarily false alarms.']};
 fs.writeFileSync('stress_v6_report.json',JSON.stringify(r,null,2));
 fs.writeFileSync('economic-radar-v6.html',fs.readFileSync('stress_v6.html','utf8').replace('__REPORT__',()=>JSON.stringify(r).replaceAll('<','\\u003c')));
 console.log({asOf,errors,domestic:r.domestic,international:r.international,general:r.general});
}
module.exports={preEvents,evaluate,historical};
if(require.main===module)run().catch(e=>{console.error(e);process.exitCode=1;});
