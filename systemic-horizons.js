'use strict';
// A monthly analogue estimates joint severe stress, never the probability of a labelled systemic crisis.
const limits=[['30 zile',1,.20],['90 zile',3,.35],['12 luni',12,.50]];
const month=s=>/^\d{4}-(0[1-9]|1[0-2])(?:-|$)/.test(s)?12*Number(s.slice(0,4))+Number(s.slice(5,7))-1:NaN;
const K=30;
function signals(rates){
 if(rates.length!==3||rates.some((v,i)=>!Number.isFinite(v)||v<0||v>1||(i&&v<rates[i-1])))return [];
 return limits.map(([label,months,threshold],i)=>({label,months,threshold,rate:rates[i],triggered:rates[i]>=threshold}));
}
function estimate(rows,clifs,today,level=70){
 const now=month(today),fixed=new Map(),fin=new Map(),rank=new Map(),past=[];
 const empty={bands:[],triggered:false,reason:'insufficient comparable history'};
 if(!Number.isFinite(now))return empty;
 for(const r of rows){
  const k=month(r.date);
  if(k<now&&r.fixedCount===11&&Number.isFinite(r.fixed)&&r.fixed>=0&&r.fixed<=100){
   if(fixed.has(k))return empty;
   fixed.set(k,r.fixed);
  }
 }
 for(const [stamp,v] of Object.entries(clifs)){
  const k=month(stamp);
  if(k<now&&Number.isFinite(v))fin.set(k,v);
 }
 for(const [k,v] of [...fin].sort((a,b)=>a[0]-b[0])){
  if(past.length>=60)rank.set(k,100*past.filter(a=>a<=v).length/past.length);
  past.push(v);
 }
 const df=now-Math.max(...fixed.keys()),dc=now-Math.max(...rank.keys());
 if(df>3||dc>4)return empty;
 function inputs(k){
  if(!fixed.has(k-df)||!rank.has(k-dc))return null;
  return [fixed.get(k-df),rank.get(k-dc)];
 }
 const complete=Math.min(now-df,now-dc);
 const examples=[];
 for(let k=Math.min(...fixed.keys());k+11<=complete;k++){
  const feature=inputs(k);
  if(!feature)continue;
  const future=Array.from({length:12},(_,i)=>k+i);
  if(![k-1,...future].every(m=>fixed.has(m)&&rank.has(m)))continue;
  const joint=m=>fixed.get(m)>=level&&rank.get(m)>=90;
  const first=future.findIndex(m=>joint(m)&&!joint(m-1));
  examples.push({k,feature,outcomes:limits.map(([,h])=>Number(first>=0&&first<h))});
 }
 const rates=set=>limits.map((_,i)=>set.reduce((s,x)=>s+x.outcomes[i],0)/set.length);
 function forecast(k){
  const point=inputs(k),pool=examples.filter(x=>x.k+11<=k-Math.max(df,dc));
  if(!point||pool.length<2*K)return null;
  const distance=x=>Math.hypot(point[0]-x.feature[0],point[1]-x.feature[1]);
  const near=pool.sort((a,b)=>distance(a)-distance(b)||b.k-a.k).slice(0,K);
  return {rates:rates(near),base:rates(pool),months:near.map(x=>x.k)};
 }
 const prediction=forecast(now);
 if(!prediction)return empty;
 const bands=signals(prediction.rates);
 const audit=bands.map(()=>({n:0,hits:0,alerts:0,correctAlerts:0,brier:0,baseline:0}));
 for(const x of examples){
  const f=forecast(x.k);if(!f)continue;
  audit.forEach((v,i)=>{
   const y=x.outcomes[i];v.n++;v.hits+=y;
   v.brier+=(f.rates[i]-y)**2;v.baseline+=(f.base[i]-y)**2;
   if(f.rates[i]>=bands[i].threshold){v.alerts++;v.correctAlerts+=y}
  });
 }
 for(const v of audit)if(v.n){v.brier/=v.n;v.baseline/=v.n}
 return {bands,triggered:bands.some(b=>b.triggered),audit,examples:examples.length,neighbors:K,
  reference:inputs(now),lag:[df,dc],lastOutcome:complete,training:prediction.months};
}
module.exports={estimate,signals};
