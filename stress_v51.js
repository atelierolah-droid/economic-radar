'use strict';
const {percentile,domains}=require('./stress_v4');
// Fixed membership, fixed weights and equal-length reference samples across episodes.
// Exclude registrations: finality cannot be independently established from this snapshot.
const basket={
 robor:'ROBOR 3M',policy_rate:'Dobânda de politică monetară',
 permits:'Autorizații rezidențiale',floor_area:'Suprafață autorizată',
 industry:'Industrie',retail:'Comerț cu amănuntul',gdp:'PIB',
 unemployment:'Șomaj',inflation:'Inflație',real_wages:'Salarii brute reale pe salariat',
 deficit:'Deficit public'
};
const quarterly=new Set(['gdp','real_wages','deficit']);
function anchor(series){
 const selected=Object.keys(basket).map(id=>{
   const matches=series.filter(s=>s.id===id);
   if(matches.length!==1)throw Error('Missing or duplicate reference indicator '+id);
   const s=matches[0];
   const weight=domains[s.domain]/series.filter(x=>x.domain===s.domain).length;
   return {...s,weight,observations:[...s.observations].sort((a,b)=>a.period.localeCompare(b.period))};
 });
 const total=selected.reduce((sum,s)=>sum+s.weight,0);
 return selected.map(s=>({...s,weight:s.weight/total}));
}
function scoreAt(panel,date,delay=0,referenceYears=null){
 const now=Date.parse(date);
 let score=0;
 const missing=[];
 for(const s of panel){
   const step=quarterly.has(s.id)?3:1;
   const n=referenceYears===null?36:referenceYears*12/step;
   if(!Number.isInteger(n)||n<12)throw Error('Invalid reference horizon');
   const rows=s.observations.filter(o=>Number.isFinite(o.value)&&o.period<=date&&
     (o.published?o.published>=o.period&&o.published<=date:Date.parse(o.period)+delay*86400000<=now)).slice(-(n+1));
   const latest=rows.at(-1);
   if(rows.length!==n+1||now-Date.parse(latest.period)>s.maxAgeDays*86400000||
    !rows.every((o,i)=>{
      const t=new Date(latest.period);
      return o.period===new Date(Date.UTC(t.getUTCFullYear(),t.getUTCMonth()+1-(n-i)*step,0)).toISOString().slice(0,10);
    })){missing.push(s.id);continue;}
   score+=s.weight*percentile(latest.value,rows.slice(0,-1).map(o=>o.value),s.direction);
 }
 return {score:missing.length?null:score,missing};
}
function summarize(rows){
 const valid=rows.filter(x=>x.fixed!==null);
 const peak=valid.reduce((top,x)=>!top||x.fixed>top.fixed?x:top,null);
 return {months:rows.length,eligible:valid.length,peak:peak&&{date:peak.date,score:peak.fixed},
   average:valid.length?valid.reduce((n,x)=>n+x.fixed,0)/valid.length:null};
}
function quarterlyCheck(data,asOf){
 if(asOf<'2026-10-16')return null;
 const source='https://agerpres.ro/comunicate/2026/10/16/comunicat-de-presa---agentia-nationala-de-cadastru-si-publicitate-imobiliara--1603629';
 function check(rows,value,previous){
   const sum=y=>{
     const months=['07','08','09'].map(m=>rows.filter(r=>r[0]===y+'-'+m));
     return months.every(x=>x.length===1&&Number.isSafeInteger(x[0][1])&&x[0][1]>=0)?
       months.reduce((a,x)=>a+x[0][1],0):null;
   };
   const latest=sum(2026);
   const valid=sum(2025)===previous&&(latest===null||latest===value);
   return {valid,value,previous,change:valid?100*(value/previous-1):null,completeMonths:latest!==null};
 }
 return {source,period:'2026-Q3',published:'2026-10-16',includedInScore:false,
   sales:check(data.property_sales?.data?.series?.NATIONAL??[],108437,174706),
   mortgages:check(data.property_mortgages?.data?.NATIONAL??[],69206,69206+26582)};
}
function enrich(history,series,data){
 const panel=anchor(series);
 for(const r of history.rows){
   const primary=scoreAt(panel,r.date);
   r.fixed=primary.score;
   const delayed=scoreAt(panel,r.date,30);
   r.fixedDelayed=delayed.score;
   r.fixedDelayedCount=panel.length-delayed.missing.length;
   r.fixedCount=panel.length-primary.missing.length;
 }
 const windows={};
 for(const [a,b] of [[2008,2009],[2020,2020],[2022,2022]]){
   const rows=history.rows.filter(r=>+r.date.slice(0,4)>=a&&+r.date.slice(0,4)<=b);
   windows[a]={...summarize(rows),delayedEligible:rows.filter(r=>r.fixedDelayed!==null).length,
     maxGeneralCoverage:Math.max(0,...rows.map(r=>r.coverage))};
 }
 history.comparison={names:basket,weights:Object.fromEntries(panel.map(s=>[s.id,s.weight])),
   method:'11/11 required. Prior 36 consecutive observations per series. Relative V5 weights normalized once. Revised data only.',
   windows,summary:summarize(history.rows),current:scoreAt(panel,history.asOf),first:history.rows.find(r=>r.fixed!==null)?.date??null};
 history.ancpi=quarterlyCheck(data,history.asOf);
 return history;
}
module.exports={anchor,scoreAt,summarize,quarterlyCheck,enrich};
