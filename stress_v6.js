'use strict';
const {percentile}=require('./stress_v4');
const DAY=86400000;
const weights={financial:15,companies:15,property:20,real:15,households:10,fiscalExternal:10};
const fred=['SP500','VIXCLS','T10Y2Y','T10Y3M','BAMLH0A0HYM2','STLFSI4'];
const sources={...Object.fromEntries(fred.map(k=>[k,'https://fred.stlouisfed.org/graph/fredgraph.csv?id='+k])),
 FDIC:'https://api.fdic.gov/banks/failures?fields=NAME,FAILDATE,CERT,RESTYPE,QBFASSET&sort_by=FAILDATE&sort_order=DESC&limit=10000&format=json'};
const groups={equities:['SP500'],volatility:['VIXCLS'],curve:['T10Y2Y','T10Y3M'],spread:['BAMLH0A0HYM2'],system:['STLFSI4'],gold:['gold'],energy:['brent','gasoline','diesel'],fx:['eur_ron'],crypto:['bitcoin']};
const mean=a=>a.length?a.reduce((s,n)=>s+n,0)/a.length:null;
const iso=t=>new Date(t).toISOString().slice(0,10);
function time(d){
 if(typeof d!=='string'||!/^\d{4}-\d\d-\d\d$/.test(d)||!Number.isFinite(Date.parse(d))||iso(Date.parse(d))!==d)throw Error('invalid date');
 return Date.parse(d);
}
function series(rows){
 const seen=new Set();
 return rows.map(([d,v])=>{
   const t=time(d);
   if(seen.has(t)||!Number.isFinite(v))throw Error('duplicate or invalid observation');
   seen.add(t);return {t,v};
 }).sort((a,b)=>a.t-b.t);
}
function parseFred(key,raw){
 const [head,...lines]=raw.trim().split(/\r?\n/);
 if(head!=='observation_date,'+key)throw Error('wrong series '+key);
 return series(lines.flatMap(l=>{
   const [d,v,...extra]=l.split(',');
   if(extra.length||v===undefined)throw Error('invalid FRED row');
   return v.trim()===''||v==='.'?[]:[[d,Number(v)]];
 }));
}
function parseBanks(j,local=[]){
 if(!j.data?.length||j.meta?.total!==j.data.length||j.meta.parameters?.filters)throw Error('incomplete FDIC response');
 const seen=new Set(),rows=[];
 for(const {data:r} of j.data){
   if(r.RESTYPE!=='FAILURE')continue;
   const [m,d,y]=r.FAILDATE.split('/');
   if(+y<1995)continue;
   const t=time(y+'-'+m.padStart(2,'0')+'-'+d.padStart(2,'0')),key=t+'/'+r.CERT;
   if(!r.CERT||seen.has(key)||!Number.isSafeInteger(r.QBFASSET)||r.QBFASSET<=0)throw Error('invalid FDIC failure');
   seen.add(key);rows.push({t,assets:r.QBFASSET});
 }
 for(const r of local)if(r.RESTYPE==='FAILURE'&&!seen.has(time(r.FAILDATE)+'/'+r.CERT))throw Error('FDIC snapshot mismatch');
 if(!rows.some(r=>r.t<time('2000-01-01')))throw Error('missing early FDIC history');
 return {rows,indexDate:j.meta.index.createTimestamp.slice(0,10)};
}
function banks(events,t){
 const sum=(days,offset=0)=>events.filter(e=>e.t<=t-offset*DAY&&e.t>t-(days+offset)*DAY);
 const now=sum(365),previous=sum(365,365).length;
 return {count:now.length,assetsUSD:now.reduce((n,e)=>n+e.assets*1000,0),previous,
  acceleration:now.length-previous,days90:sum(90).length,days180:sum(180).length};
}
function at(a,t,age){
 let lo=0,hi=a.length;
 while(lo<hi){const mid=(lo+hi)>>1;if(a[mid].t<=t)lo=mid+1;else hi=mid;}
 const x=a[lo-1];
 return x&&t-x.t<=age*DAY?x:null;
}
function observation(key,a,t){
 const x=at(a,t,key==='STLFSI4'?14:7);
 if(!x)return null;
 let value=x.v;
 if(key==='SP500'){
   const prices=a.filter(r=>r.t<=t&&r.t>t-90*DAY);
   if(prices.length<50||prices[0].t>t-83*DAY||x.v<=0)return null;
   value=100*(1-x.v/Math.max(...prices.map(r=>r.v)));
 }else if(!fred.includes(key)){
   const prev=at(a,x.t-30*DAY,5);
   if(!prev||prev.v<=0||x.v<=0)return null;
   value=100*(x.v/prev.v-1);
   if(['brent','gasoline','diesel'].includes(key))value=Math.abs(value);
 }
 return {period:iso(x.t),level:x.v,value};
}
function months(t,n){
 const d=new Date(t);
 return Array.from({length:n},(_,i)=>Date.UTC(d.getUTCFullYear(),d.getUTCMonth()-i,0));
}
function rank(v,history,direction='high'){
 return Number.isFinite(v)&&history.length>=36?percentile(v,history,direction):null;
}
function markets(inputs,t){
 const indicators={},blocks={};
 const dates=months(t,120);
 for(const [name,keys] of Object.entries(groups)){
   const scores=[];
   for(const k of keys){
     const rows=inputs[k]||[],x=observation(k,rows,t);
     const past=dates.map(d=>observation(k,rows,d)).filter(Boolean).map(o=>o.value);
     const score=rank(x?.value,past,['bitcoin','T10Y2Y','T10Y3M'].includes(k)?'low':'high');
     indicators[k]={...x,score,history:past.length,lastSourceDate:rows.length?iso(rows.at(-1).t):null};
     if(score!==null)scores.push(score);
   }
   blocks[name]=scores.length===keys.length?mean(scores):null;
 }
 const used=Object.values(blocks).filter(Number.isFinite),coverage=used.length/Object.keys(groups).length;
 return {indicators,blocks,coverage,score:coverage>=.75?mean(used):null};
}
function banking(fdic,t){
 if(!fdic||t-time(fdic.indexDate)>14*DAY||t<time('2000-01-01'))return {score:null,coverage:0};
 const x=banks(fdic.rows,t),hist=months(t,360).filter(d=>d>=time('1997-01-01')).map(d=>banks(fdic.rows,d));
 const scores=Object.fromEntries(['count','assetsUSD','acceleration','days90','days180'].map(k=>[k,rank(x[k],hist.map(r=>r[k]))]));
 const score=Object.values(scores).every(Number.isFinite)?
 .30*scores.count+.40*scores.assetsUSD+.15*scores.acceleration+.075*(scores.days90+scores.days180):null;
 return {...x,scores,score,coverage:score===null?0:1,indexDate:fdic.indexDate,history:hist.length};
}
function combine(domains,markets,banks){
 const parts={};
 for(const [k,w] of Object.entries({...weights,markets:10,banks:5})){
   const d=k==='markets'?markets:k==='banks'?banks:domains[k];
   const used=d&&Number.isFinite(d.score)&&d.coverage>=.75?w*d.coverage:0;
   parts[k]={weight:w,used,score:used?d.score:null};
 }
 function section(keys){
   const rows=keys.map(k=>parts[k]);
   const sum=k=>rows.reduce((s,r)=>s+r[k],0);
   const used=sum('used'),coverage=used/sum('weight');
   return {coverage,score:coverage>=.75-1e-10?rows.reduce((s,r)=>s+r.used*(r.score??0),0)/used:null};
 }
 const domestic=section(Object.keys(weights)),international=section(['markets','banks']),general=section(Object.keys(parts));
 if(domestic.score===null||international.score===null)general.score=null;
 return {domestic,international,general,parts};
}
async function load(data,btc){
 const inputs={},errors={},provenance={...sources};
 await Promise.all(Object.entries(sources).map(async([k,url])=>{
   try{
     const r=await fetch(url,{signal:AbortSignal.timeout(60000)});
     if(!r.ok)throw Error('HTTP '+r.status);
     inputs[k]=k==='FDIC'?parseBanks(await r.json(),data.banks?.data):parseFred(k,await r.text());
     if(k!=='FDIC'&&!inputs[k].length)throw Error('empty');
   }catch(e){errors[k]=String(e);}
 }));
 for(const k of ['gold','brent','gasoline','diesel','bitcoin','eur_ron']){
   try{
     const f=k==='bitcoin'?btc:data[k];
     if(f.error||!f.data?.length)throw Error(f.error||'missing');
     inputs[k]=series(f.data.map(x=>[x.date,x.price]));
     provenance[k]=f.source;
   }catch(e){errors[k]=String(e);}
 }
 return {inputs,errors,provenance};
}
module.exports={sources,parseFred,parseBanks,banks,markets,banking,combine,load,time,iso,months,series,rank,observation};
