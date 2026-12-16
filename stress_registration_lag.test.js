'use strict';
const test=require('node:test'),a=require('node:assert/strict');
const {currentCompanies}=require('./stress_registration_lag');
const {legalRates,confirmedRegistration}=require('./stress_v46');
const raw=require('./onrc_monthly_v90.json');
const data={...raw,registration_snapshot:'2026-11-04',monthly:raw.monthly.filter(x=>x.month<='2026-11')};
function replay(asOf='2026-12-16',src=data){
 const map=new Map(src.monthly.filter(x=>confirmedRegistration(x,src.registration_snapshot)).map(x=>[x.month,x.registrations]));
 const rows=[];
 for(const [month,n] of map){
  const [y,m]=month.split('-'),prev=map.get((+y-1)+'-'+m);
  if(prev>0)rows.push({period:new Date(Date.UTC(+y,+m,0)).toISOString().slice(0,10),value:100*(n/prev-1),observedAt:asOf});
 }
 const series=['insolvencies','bankruptcies','registrations'].map((id,i)=>({id,source:'ONRC',domain:'companies',direction:i===2?'low':'high',maxAgeDays:90,observations:i===2?rows:legalRates(src.intervals,i,asOf)}));
 return currentCompanies(asOf,series,src);
}
test('ONRC replay includes all three signals, keeps real periods and strict counterfactual',()=>{
 const r=replay(),c=r.domains.companies;
 a.equal(c.coverage,1);
 a.equal(r.strictCompanies.coverage,2/3);
 a.equal(r.strictCompanies.score,null);
 const [i,b,n]=c.details;
 a.equal(i.score,85);a.equal(b.score,77.5);
 a.equal(n.period,'2026-06-30');a.equal(n.published,null);
 a.equal(n.ageDays,169);a.equal(n.registrationLag.ageAfterLagDays,45);
 a.equal(n.value,100*(11169/11770-1));
 a.ok(Math.abs(c.score-74.83974358974359)<1e-8);
});
test('lag expires and cannot rescue a missing, partial or ambiguous month',()=>{
 const excluded=r=>a.equal(r.domains.companies.details[2].score,null);
 excluded(replay('2027-01-31'));
 excluded(replay('2026-11-03'));
 const june=data.monthly.find(x=>x.month==='2026-06');
 for(const patch of [{partial:true},{provisional:true},{engineEligible:false},{registrations:0},{registrations:-1}]){
  excluded(replay(undefined,{...data,monthly:data.monthly.map(x=>x===june?{...x,...patch}:x)}));
 }
 excluded(replay(undefined,{...data,monthly:[...data.monthly,june]}));
 excluded(replay(undefined,{...data,monthly:data.monthly.filter(x=>x!==june)}));
});
