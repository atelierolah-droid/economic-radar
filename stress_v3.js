function anticipativeV3(d,onrc,ins){
 const day=86400000, F=Number.isFinite, month=(t,n=0)=>new Date(Date.UTC(new Date(t).getUTCFullYear(),new Date(t).getUTCMonth()+n,1)).toISOString().slice(0,7);
 const rows=onrc.intervals||[], maps=[new Map((onrc.monthly||[]).filter(r=>r.month<onrc.registration_snapshot?.slice(0,7)&&!r.partial&&!(r.month>='2026-07'&&r.month<='2026-11')).map(r=>[r.month,r.registrations])),new Map(ins.series?.NATIONAL?.[0]||[]),new Map((d.property_sales?.data?.series?.NATIONAL||[]).map(r=>r.slice(0,2))),new Map(d.property_mortgages?.data?.NATIONAL||[])];
 const names=['Înmatriculări','Autorizații','Vânzări','Ipoteci'];
 function rate(a,b,j){let p=a,total=0;for(const r of rows){const l=Math.max(a,Date.parse(r[0])),u=Math.min(b,Date.parse(r[1]));if(u<=l)continue;if(l!==p||!F(r[3]?.[j])||r[3][j]<0||r[2]*day!==Date.parse(r[1])-Date.parse(r[0]))return null;total+=r[3][j]*(u-l)/(r[2]*day);p=u;}return p===b?total*30*day/(b-a):null;}
 function features(t){return maps.map(m=>{const keys=[-4,-5,-6].map(n=>month(t,n)),old=[-16,-17,-18].map(n=>month(t,n));const sum=k=>k.every(x=>F(m.get(x))&&m.get(x)>=0)?k.reduce((s,x)=>s+m.get(x),0):null;const a=sum(keys),b=sum(old);return F(a)&&F(b)&&b>0?Math.max(0,Math.min(100,100*(1-a/b)/.25)):null;});}
 const score=x=>{const v=x.filter(F);return v.length>=3?v.reduce((s,z)=>s+z,0)/v.length:null;};
 const dates=rows.map(r=>Date.parse(r[1])).filter(F);const last=dates.at(-1);const results=[];
 for(const horizon of [90,180,365])for(let j=0;j<2;j++){
 let next=-Infinity;const samples=[];
 for(const t of dates){if(t<next||t+horizon*day>last)continue;const x=features(t),s=score(x),a=rate(t-90*day,t,j),b=rate(t,t+horizon*day,j);if(!F(s)||!F(a)||a<=0||!F(b))continue;next=t+horizon*day;const change=100*(b/a-1);samples.push({date:new Date(t).toISOString().slice(0,10),score:s,change,event:change>=20});}
 const cut=Math.floor(samples.length*.6),train=samples.slice(0,cut),test=samples.slice(cut);const base=train.length?train.filter(x=>x.event).length/train.length:null;
 const brier=(a,p)=>a.length?a.reduce((s,x)=>s+(p(x)-Number(x.event))**2,0)/a.length:null;
 const positives=test.filter(x=>x.event),negatives=test.filter(x=>!x.event);const auc=positives.length&&negatives.length?positives.reduce((s,p)=>s+negatives.reduce((v,n)=>v+(p.score>n.score?1:p.score===n.score?.5:0),0),0)/(positives.length*negatives.length):null;
 results.push({horizon,target:j?'Falimente':'Insolvențe',n:samples.length,train:train.length,test:test.length,events:positives.length,auc,baselineBrier:F(base)?brier(test,()=>base):null,scoreBrier:brier(test,x=>x.score/100),samples});
 }
 if(!F(last))return {asOf:null,score:null,features:[],results};
 const current=features(last);return {asOf:new Date(last).toISOString().slice(0,10),score:score(current),features:names.map((name,i)=>({name,score:current[i]})),results};
}
if(typeof module!=='undefined')module.exports=anticipativeV3;
