'use strict';
const {calculate}=require('./stress_v4');
const {recover}=require('./stress_v58');
const {legalRates,confirmedRegistration,provisional}=require('./stress_v46');
const day=86400000;
function monthEnds(asOf){
 const dates=[];
 for(let m=1;;m++){
   const date=new Date(Date.UTC(1990,m,0)).toISOString().slice(0,10);
   if(date>asOf)break;
   dates.push(date);
 }
 return dates;
}
// Availability is a scenario cutoff only. Never write it into source observations.
function replay(series,intervals,asOf,delay=0,includeDetails=false,basket=null){
 const cutoff=new Date(Date.parse(asOf)-delay*day).toISOString().slice(0,10);
 const inputs=series.map(s=>{
   let rows=s.observations;
   if(['insolvencies','bankruptcies'].includes(s.id)&&rows.length){
     rows=legalRates(intervals,s.id==='insolvencies'?0:1,cutoff);
   }
   const observations=[];
   for(const o of rows){
     if(o.period>asOf)continue;
     const available=o.published??(o.period<=cutoff?o.period:null);
     if(!available||available>asOf)continue;
     observations.push({...o,scenarioDate:available});
   }
   return {...s,observations};
 });
 const r=basket?recover(basket,inputs,asOf,o=>o.scenarioDate).result:calculate({asOf,series:inputs},o=>o.scenarioDate);
 const p=provisional(r);
 return {date:asOf,score:r.score,coverage:r.coverage,partial:p.score,raw:p.coverage,
   count:p.included.length,...(includeDetails?{details:r.domains}:{}),domains:Object.fromEntries(Object.entries(r.domains).map(([k,v])=>[k,v.score]))};
}
function summarize(rows){
 const valid=rows.filter(x=>x.score!==null);
 const peak=valid.reduce((top,x)=>!top||x.score>top.score?x:top,null);
 return {months:rows.length,eligible:valid.length,peak:peak&&{date:peak.date,score:peak.score}};
}
function sensitivity(r){
 if(r.score===null)return [];
 const out=[];
 for(const [name,d] of Object.entries(r.domains)){
   if(d.score===null)continue;
   for(const multiplier of [.8,1.2]){
     const delta=(multiplier-1)*d.weight*d.coverage;
     const coverage=(r.coverage+delta)/(1+(multiplier-1)*d.weight);
     out.push({name,multiplier,coverage,score:coverage>=.75-1e-10?
       (r.score*r.coverage+delta*d.score)/(r.coverage+delta):null});
   }
 }
 return out;
}
function registrationAudit(onrc,asOf,maxAgeDays){
 const rows=onrc.monthly.filter(x=>x.month<onrc.registration_snapshot.slice(0,7)).sort((a,b)=>a.month.localeCompare(b.month));
 const confirmed=rows.filter(x=>confirmedRegistration(x,onrc.registration_snapshot));
 const last=confirmed.at(-1)?.month;
 const ageDays=last?(Date.parse(asOf)-Date.UTC(+last.slice(0,4),+last.slice(5),0))/day:null;
 return {snapshot:onrc.registration_snapshot,last,ageDays,maxAgeDays,
   pending:rows.filter(x=>!confirmedRegistration(x,onrc.registration_snapshot)).map(x=>x.month),
   requiresExplicitConfirmation:true,reason:'Four-month fallback exceeds 90-day limit. Use a finality flag or independent monthly validation.'};
}
function history(series,onrc,current,basket=null){
 const rows=monthEnds(current.asOf).map(date=>{
   const base=replay(series,onrc.intervals,date,0,false,basket);
   const delayed=replay(series,onrc.intervals,date,30,false,basket);
   return {...base,delayed:delayed.score,delayedCoverage:delayed.coverage};
 });
 const windows={};
 for(const [a,b] of [[2008,2009],[2020,2020],[2022,2022]]){
   const subset=rows.filter(x=>+x.date.slice(0,4)>=a&&+x.date.slice(0,4)<=b);
   windows[a]={...summarize(subset),delayedEligible:subset.filter(x=>x.delayed!==null).length};
 }
 return {method:'Revised data by reference period. Unknown release dates use period end or a 30-day delay in the sensitivity scenario. Known dates respected. Not a real-time backtest.',
   asOf:current.asOf,publicationReady:false,windows,summary:summarize(rows),
   firstEligible:rows.find(x=>x.score!==null)?.date??null,
   sensitivity:sensitivity(current),registrations:registrationAudit(onrc,current.asOf,series.find(x=>x.id==='registrations').maxAgeDays),rows};
}
// Compare adjacent three-month changes, using seven completed month ends.
// Never splice a mid-month live snapshot onto reconstructed history.
function momentum(rows){
 if(rows.length!==7)throw Error('Expected seven month ends');
 const scores=rows.map((r,i)=>{
  const d=new Date(r.date+'T00:00:00Z');
  if(!Number.isFinite(+d)||new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+1,0)).toISOString().slice(0,10)!==r.date||
    (i&&new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),0)).toISOString().slice(0,10)!==rows[i-1].date))
    throw Error('Nonconsecutive month ends');
  return Number.isFinite(r.score)&&r.score>=-1e-10&&r.score<=100+1e-10&&Number.isFinite(r.coverage)&&r.coverage>=.75-1e-10&&r.coverage<=1+1e-10?Math.max(0,Math.min(100,r.score)):null;
 });
 const available=!scores.includes(null);
 const previous=available?scores[3]-scores[0]:null;
 const recent=available?scores[6]-scores[3]:null;
 const change=available?recent-previous:null;
 const sign=x=>Math.abs(x)<1e-9?0:Math.sign(x);
 return {scores,previous,recent,change,monthlyPaceChange:available?change/3:null,
  direction:available?sign(recent):null,paceChangeSign:available?sign(change):null,
  acceleratingRise:available?sign(recent)>0&&sign(previous)>0&&sign(change)>0:null};
}
function attribution(all,fixed){
 const raw=momentum(all),matched=momentum(fixed);
 if(raw.recent===null||matched.recent===null)return null;
 function weights(row){
  const map=new Map();
  for(const [domain,d] of Object.entries(row.details)){
   if(!Number.isFinite(d.score))continue;
   for(const item of d.details){
    if(!Number.isFinite(item.score))continue;
    if(map.has(item.id))throw Error('Duplicate contributor');
    map.set(item.id,{domain,weight:d.weight/d.details.length/row.coverage,score:item.score});
   }
  }
  const total=[...map.values()].reduce((s,x)=>s+x.weight*x.score,0);
  if(!map.size||Math.abs(total-row.score)>1e-8||!Number.isFinite(total))throw Error('Invalid weighted score');
  return map;
 }
 const maps=fixed.map(weights),base=maps[3],end=maps[6];
 for(const m of maps){
  if(m.size!==base.size)throw Error('Changed basket');
  for(const [id,x] of base)if(m.get(id)?.domain!==x.domain||Math.abs(m.get(id).weight-x.weight)>1e-10)throw Error('Changed basket');
 }
 const contributions=[...base].map(([id,x])=>({id,domain:x.domain,weight:x.weight,start:x.score,end:end.get(id).score,
   points:x.weight*(end.get(id).score-x.score)})).sort((a,b)=>b.points-a.points);
 const mix=raw.recent-matched.recent;
 if(Math.abs(contributions.reduce((n,x)=>n+x.points,mix)-raw.recent)>1e-8)throw Error('Attribution mismatch');
 return {from:all[3].date,to:all[6].date,change:raw.recent,matched:matched.recent,mix,contributions};
}
function trend(series,intervals,asOf,basket){
 const dates=monthEnds(asOf).slice(-7);
 function scenario(delay){
  const read=(data,date)=>replay(data,intervals,date,delay,true,basket);
  const all=dates.map(date=>read(series,date));
  const contributors=row=>Object.values(row.details).filter(d=>Number.isFinite(d.score))
    .flatMap(d=>d.details.filter(x=>Number.isFinite(x.score)).map(x=>x.id));
  const sets=all.map(row=>new Set(contributors(row)));
  const common=series.filter(s=>sets.every(ids=>ids.has(s.id)));
  // Retain full denominator and domain minima even for the common subset.
  const fixed=dates.map(date=>read(common,date));
  return {attribution:attribution(all,fixed),all:momentum(all),common:momentum(fixed),commonIds:contributors(fixed[0]),
    coverage:all.map(r=>r.coverage),commonCoverage:fixed.map(r=>r.coverage)};
 }
 return {dates,reference:scenario(0),delayed:scenario(30),publicationReady:false,
   method:'Revised monthly scores. Change in three-month point gains. No prediction.'};
}
module.exports={attribution,momentum,trend,history,replay,monthEnds,summarize,sensitivity,registrationAudit};
