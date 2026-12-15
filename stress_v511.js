'use strict';
function corr(p){if(p.length<12)return null;const n=p.length,a=p.reduce((s,x)=>s+x[0],0)/n,b=p.reduce((s,x)=>s+x[1],0)/n;let xx=0,yy=0,xy=0;for(const [x,y] of p){xx+=(x-a)**2;yy+=(y-b)**2;xy+=(x-a)*(y-b);}return xx&&yy?Math.max(-1,Math.min(1,xy/Math.sqrt(xx*yy))):null;}
function shift(m,k){const [y,n]=m.split('-').map(Number);return new Date(Date.UTC(y,n-1+k,1)).toISOString().slice(0,7);}
function compare(rows,clifs){
 const windows=[['all','2008-01','9999-12'],['pre2020','2008-01','2019-12'],['2020_24','2020-01','2024-12'],['recent','2025-01','9999-12']];
 const output={};
 for(const [name,start,end] of windows){output[name]={};for(const field of ['score','fixed','partial']){const map=new Map(rows.filter(r=>Number.isFinite(r[field])&&(field!=='score'||r.coverage>=.75-1e-10)).map(r=>[r.date.slice(0,7),r[field]]));output[name][field]={};for(const diff of [false,true]){const lags=[];for(let lag=-12;lag<=12;lag++){const pairs=[];for(const [m,x] of map){const t=shift(m,lag);if(m<start||m>end||t<start||t>end)continue;const y=clifs[t],prev=shift(m,-1),prevT=shift(t,-1);if(diff&&(prev<start||prevT<start))continue;const a=diff?x-map.get(prev):x,b=diff?y-clifs[prevT]:y;if(Number.isFinite(a)&&Number.isFinite(b))pairs.push([a,b]);}lags.push({lag,n:pairs.length,r:corr(pairs)});}output[name][field][diff?'differences':'levels']=lags;}}}
 return {windows:output,method:'Pearson pairwise complete monthly observations; positive lag means radar leads CLIFS; minimum 12 pairs; differences require consecutive months; descriptive only, no significance claim or causal inference',publicationReady:false};
}
module.exports={compare,corr,shift};
