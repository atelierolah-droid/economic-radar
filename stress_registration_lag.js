'use strict';
const {confirmedRegistration}=require('./stress_v46');
const {snapshotReport}=require('./stress_v43_quality');
const {calculate}=require('./stress_v4');
function day(s){
 const t=Date.parse(s);
 return Number.isFinite(t)&&new Date(t).toISOString().slice(0,10)===s?t:NaN;
}
// Live snapshot only. Never change period, publication, historical series or raw counts.
function currentCompanies(asOf,series,onrc){
 const strict=snapshotReport(asOf,series,calculate);
 const s=series.find(v=>v.id==='registrations'&&v.domain==='companies'&&v.source==='ONRC');
 const snapshot=onrc.registration_snapshot;
 const age=d=>(day(asOf)-day(d))/86400000;
 if(!s||!(age(snapshot)>=0&&age(snapshot)<=s.maxAgeDays))return strict;
 const last=s.observations.at(-1);
 if(!last||last.engineEligible===false||age(last.period)<=s.maxAgeDays)return strict;
 const [y,m]=snapshot.split('-').map(Number);
 const end=new Date(Date.UTC(y,m-5,0)).toISOString().slice(0,10);
 const eligibleFrom=snapshot.slice(0,7)+'-01';
 if(last.period!==end||!(age(eligibleFrom)>=0&&age(eligibleFrom)<=s.maxAgeDays))return strict;
 const prior=String(+end.slice(0,4)-1)+end.slice(4,7);
 const pair=[end.slice(0,7),prior].map(month=>onrc.monthly.filter(x=>x.month===month));
 if(!pair.every(rows=>rows.length===1&&confirmedRegistration(rows[0],snapshot)&&
   rows[0].engineEligible!==false&&Number.isSafeInteger(rows[0].registrations)&&rows[0].registrations>0))return strict;
 const [a,b]=pair.map(rows=>rows[0].registrations);
 if(last.value!==100*(a/b-1))return strict;
 // The four-month waiting period is a policy lag, not a publication date.
 const lag=(day(eligibleFrom)-day(end))/86400000;
 const adjusted=snapshotReport(asOf,series.map(v=>v===s?{...v,maxAgeDays:v.maxAgeDays+lag}:v),calculate);
 const detail=adjusted.domains.companies.details.find(x=>x.id===s.id);
 if(!Number.isFinite(detail.score)||detail.period!==end)return strict;
 detail.registrationLag={snapshot,eligibleFrom,ageAfterLagDays:age(eligibleFrom),currentCount:a,priorYearCount:b};
 adjusted.strictCompanies=strict.domains.companies;
 return adjusted;
}
module.exports={currentCompanies};
