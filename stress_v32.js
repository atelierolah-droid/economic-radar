function weightedCoverage(x){const w=[.25,.125,.125,.25,.25];let coverage=0,total=0;for(let i=0;i<w.length;i++){if(Number.isFinite(x[i])&&x[i]>=0&&x[i]<=100){coverage+=w[i];total+=w[i]*x[i];}}return {coverage,score:coverage>=.75?total/coverage:null};}
function anticipativeV32(d,onrc,ins){
 const day=86400000,F=Number.isFinite,month=(t,n)=>new Date(Date.UTC(new Date(t).getUTCFullYear(),new Date(t).getUTCMonth()+n,1)).toISOString().slice(0,7);
 const rows=onrc.intervals||[],names=['Înmatriculări','Autorizații','Suprafață autorizată','Vânzări','Ipoteci'];
 const maps=[new Map((onrc.monthly||[]).filter(r=>r.month<onrc.registration_snapshot?.slice(0,7)&&!r.partial&&!(r.month>='2026-07'&&r.month<='2026-11')).map(r=>[r.month,r.registrations])),new Map(ins.series?.NATIONAL?.[0]||[]),new Map(ins.series?.NATIONAL?.[1]||[]),new Map((d.property_sales?.data?.series?.NATIONAL||[]).map(r=>r.slice(0,2))),new Map(d.property_mortgages?.data?.NATIONAL||[])];
 const dates=rows.map(r=>Date.parse(r[1])).filter(F),last=dates.at(-1);
 function rate(a,b,j){let p=a,total=0;for(const r of rows){const l=Math.max(a,Date.parse(r[0])),u=Math.min(b,Date.parse(r[1]));if(u<=l)continue;if(l!==p||!F(r[3]?.[j])||r[3][j]<0||r[2]*day!==Date.parse(r[1])-Date.parse(r[0]))return null;total+=r[3][j]*(u-l)/(r[2]*day);p=u;}return p===b?total*30*day/(b-a):null;}
 function features(t){return maps.map(m=>{const sum=ks=>ks.every(k=>F(m.get(k))&&m.get(k)>=0)?ks.reduce((s,k)=>s+m.get(k),0):null;const a=sum([-4,-5,-6].map(n=>month(t,n))),b=sum([-16,-17,-18].map(n=>month(t,n)));return F(a)&&F(b)&&b>0?Math.max(0,Math.min(100,400*(1-a/b))):null;});}
 // Count permits and floor area as one domain to avoid double weighting.
 function composite(x){return weightedCoverage(x).score;}
 const auc=(a,key)=>{const p=a.filter(x=>x.event),n=a.filter(x=>!x.event);return p.length&&n.length?p.reduce((s,x)=>s+n.reduce((v,y)=>v+(x[key]>y[key]?1:x[key]===y[key]?.5:0),0),0)/(p.length*n.length):null;};
 const results=[];if(!F(last))return {asOf:null,score:null,features:[],results};
 for(const horizon of [90,180,365])for(let j=0;j<2;j++){
 const samples=[];let next=-Infinity;
 for(const t of dates){if(t<next||t+horizon*day>last)continue;const x=features(t),s=composite(x),a=rate(t-90*day,t,j),b=rate(t,t+horizon*day,j);if(!F(s)||!F(a)||a<=0||!F(b))continue;next=t+horizon*day;const change=100*(b/a-1);samples.push({date:new Date(t).toISOString().slice(0,10),score:s,features:x,change,event:change>=20});}
 const cut=Math.floor(samples.length*.6),train=samples.slice(0,cut),test=samples.slice(cut),base=train.length?train.filter(x=>x.event).length/train.length:null;
 const brier=(p)=>test.length&&F(base)?test.reduce((s,x)=>s+(p(x)-Number(x.event))**2,0)/test.length:null;
 results.push({horizon,target:j?'Falimente':'Insolvențe',n:samples.length,train:train.length,test:test.length,events:test.filter(x=>x.event).length,auc:auc(test,'score'),baselineBrier:brier(()=>base),uncalibratedScoreBrier:brier(x=>x.score/100),individual:names.map((name,k)=>{const a=test.filter(x=>F(x.features[k])).map(x=>({...x,v:x.features[k]}));return {name,n:a.length,events:a.filter(x=>x.event).length,auc:auc(a,'v')};}),samples});
 }
 const x=features(last);return {asOf:new Date(last).toISOString().slice(0,10),score:composite(x),coverage:weightedCoverage(x).coverage,features:names.map((name,k)=>({name,score:x[k]})),results};
}
if(typeof module!=='undefined')module.exports={anticipativeV32,weightedCoverage};
