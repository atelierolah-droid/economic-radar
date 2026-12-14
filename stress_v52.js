'use strict';
const {anchor,scoreAt}=require('./stress_v51');
const {domains}=require('./stress_v4');
const {replay}=require('./stress_v5');
function audit(series,history,result,intervals=[]){
 const panel=anchor(series),windows={};
 for(const [a,b] of [[2008,2009],[2020,2020],[2022,2022]]){
  const dates=history.rows.filter(r=>+r.date.slice(0,4)>=a&&+r.date.slice(0,4)<=b).map(r=>r.date);
  const missing=Object.fromEntries(panel.map(s=>[s.id,0]));
  for(const date of dates)for(const id of scoreAt(panel,date,30).missing)missing[id]++;
  windows[a]={months:dates.length,missingMonths:missing,eligible:dates.filter(d=>scoreAt(panel,d,30).score!==null).length};
 }
 const provenance=series.map(s=>({id:s.id,count:s.observations.length,first:s.observations[0]?.period??null,last:s.observations.at(-1)?.period??null,knownReleaseCount:s.observations.filter(o=>o.published&&o.published>=o.period).length}));
 const sensitivity={};
 for(const years of [3,6,9]){
  const scenarios={};
  for(const [a,b] of [[2008,2009],[2020,2020],[2022,2022]]){
   const dates=history.rows.filter(r=>+r.date.slice(0,4)>=a&&+r.date.slice(0,4)<=b).map(r=>r.date);
   const paired=dates.map(date=>({date,base:scoreAt(panel,date).score,alternative:scoreAt(panel,date,0,years).score}));
   const valid=paired.filter(x=>x.alternative!==null),common=valid.filter(x=>x.base!==null);
   scenarios[a]={months:dates.length,eligible:valid.length,paired:common.length,peak:valid.reduce((p,x)=>p===null||x.alternative>p.score?{date:x.date,score:x.alternative}:p,null),meanAbsoluteDifference:common.length?common.reduce((n,x)=>n+Math.abs(x.base-x.alternative),0)/common.length:null};
  }
  sensitivity[years]={windows:scenarios,current:scoreAt(panel,history.asOf,0,years)};
 }
 // Audit nominal missing weight independently of domain eligibility gates.
 const generalCoverage={};
 for(const [a,b] of [[2008,2009],[2020,2020],[2022,2022]]){
  const dates=history.rows.filter(r=>+r.date.slice(0,4)>=a&&+r.date.slice(0,4)<=b);
  const exact=dates.map(({date})=>replay(series,intervals,date,0,true));
  const indicators=series.map(s=>{
   const weight=domains[s.domain]/series.filter(x=>x.domain===s.domain).length;
   const eligible=exact.filter(r=>r.details[s.domain].details.find(d=>d.id===s.id)?.score!=null).length;
   const gated=exact.filter(r=>r.details[s.domain].score===null&&r.details[s.domain].details.find(d=>d.id===s.id)?.score!=null).length;
   return {id:s.id,domain:s.domain,nominalWeight:weight,eligibleMonths:eligible,missingMonths:dates.length-eligible,missingWeightMonths:weight*(dates.length-eligible),domainGatedMonths:gated};
  }).sort((x,y)=>y.missingWeightMonths-x.missingWeightMonths);
  generalCoverage[a]={months:dates.length,indicators,eligibleGeneralMonths:exact.filter(r=>r.score!==null).length,maxCoverage:Math.max(0,...exact.map(r=>r.coverage)),replayMatches:exact.every((r,i)=>dates[i].coverage===undefined||Math.abs(r.coverage-dates[i].coverage)<1e-10)};

 }
 const blockers=[];
 if(result.coverage<.75-1e-10)blockers.push('current coverage below 75%');
 if(Object.values(windows).some(w=>w.eligible<w.months))blockers.push('historical fixed basket incomplete');
 if(Object.values(generalCoverage).some(w=>w.months===0||w.eligibleGeneralMonths<w.months))blockers.push('general index historical coverage below required threshold');
 if(Object.values(generalCoverage).some(w=>!w.replayMatches))blockers.push('historical engine replay mismatch');
 blockers.push('original vintage archive and point-in-time validation not established','historical thresholds not calibrated','public integration not validated');
 return {publicationReady:false,blockers,windows,provenance,generalCoverage:{method:'Exact retrospective engine replay including legal intervals and domain gates; not PIT.',episodes:generalCoverage},sensitivity:{method:'Retrospective fixed basket, unchanged weights, equal calendar horizons; no PIT claim',scenarios:sensitivity}};
}
module.exports={audit};
