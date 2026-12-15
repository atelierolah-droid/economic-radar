'use strict';
const {corr,shift}=require('./stress_v511');
function holm(tests){let last=0;const sorted=tests.filter(t=>t.p!==null).sort((a,b)=>a.p-b.p);sorted.forEach((t,i)=>{last=Math.max(last,Math.min(1,t.p*(sorted.length-i)));t.adjustedP=last;});return tests;}
function infer(rows,clifs,comparison,{reps=1999,block=6}={}){
 let seed=123456789;const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 const bounds={all:['2008-01','9999-12'],pre2020:['2008-01','2019-12'],'2020_24':['2020-01','2024-12'],recent:['2025-01','9999-12']};
 const tests=[];
 for(const [window,fields] of Object.entries(comparison.windows))for(const [field,modes] of Object.entries(fields)){
 const map=new Map(rows.filter(r=>Number.isFinite(r[field])&&(field!=='score'||r.coverage>=.75-1e-10)).map(r=>[r.date.slice(0,7),r[field]]));
 const [start,end]=bounds[window];
 for(const item of modes.differences){
 const pairs=[];const months=[];
 for(const [m,x] of [...map].sort()){const t=shift(m,item.lag),prev=shift(m,-1),pt=shift(t,-1);if(prev<start||pt<start||m>end||t>end)continue;const a=x-map.get(prev),b=clifs[t]-clifs[pt];if(Number.isFinite(a)&&Number.isFinite(b)){pairs.push([a,b]);months.push(m);}}
 const result={window,field,lag:item.lag,n:pairs.length,p:null,adjustedP:null};
 tests.push(result);
 if(pairs.length<block*8||months.some((m,i)=>i&&shift(months[i-1],1)!==m)||item.r===null)continue;
 const n=Math.floor(pairs.length/block)*block, sample=pairs.slice(0,n),observed=corr(sample);if(observed===null)continue;
 const blocks=Array.from({length:n/block},(_,i)=>sample.slice(i*block,(i+1)*block).map(x=>x[1]));let hits=0;
 for(let k=0;k<reps;k++){const order=blocks.slice();for(let i=order.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[order[i],order[j]]=[order[j],order[i]];}const y=order.flat(),r=corr(sample.map((x,i)=>[x[0],y[i]]));if(r!==null&&Math.abs(r)>=Math.abs(observed)-1e-12)hits++;}
 result.p=(hits+1)/(reps+1);result.testN=n;result.testR=observed;
 }
 }
 return {tests:holm(tests),block,reps,method:'Exploratory first differences, contiguous pairs, equal block permutation, global Holm; approximate under stationary weak dependence, not certified significance',publicationReady:false};
}
module.exports={infer,holm};
