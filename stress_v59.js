'use strict';
function calibrate(rows,{trainEnd,validationEnd,minMonths=36}){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(trainEnd)||!/^\d{4}-\d{2}-\d{2}$/.test(validationEnd)||trainEnd>=validationEnd)throw Error('Invalid split');
 if(new Set(rows.map(r=>r.date)).size!==rows.length)throw Error('Duplicate dates');
 const eligible=r=>Number.isFinite(r.score)&&r.score>=0&&r.score<=100&&r.coverage>=.75-1e-10;
 const train=rows.filter(r=>r.date<=trainEnd),valid=rows.filter(r=>r.date>trainEnd&&r.date<=validationEnd);
 const scores=train.filter(eligible).map(r=>r.score).sort((a,b)=>a-b);
 const ready=scores.length>=minMonths&&scores.length===train.length;
 const thresholds=ready?Object.fromEntries([.75,.9,.95].map(p=>[p,scores[Math.ceil(p*scores.length)-1]])):null;
 return {method:'Retrospective chronological split; descriptive training quantiles, not validated crisis probabilities',trainEnd,validationEnd,trainingMonths:train.length,eligibleTrainingMonths:scores.length,validationMonths:valid.length,eligibleValidationMonths:valid.filter(eligible).length,thresholds,validation:valid.map(r=>({date:r.date,score:eligible(r)?r.score:null,above90:thresholds&&eligible(r)?r.score>=thresholds[.9]:null})),publicationReady:false};
}
// Separate diagnostic only. Never backfill the fixed pre-2020 calibration.
function rolling36(rows,asOf){
 const iso=d=>typeof d==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(d)&&Number.isFinite(Date.parse(d))&&new Date(d).toISOString().slice(0,10)===d;
 if(!iso(asOf))throw Error('Invalid cutoff');
 const endAfter=d=>new Date(Date.UTC(+d.slice(0,4),+d.slice(5,7)+1,0)).toISOString().slice(0,10);
 const data=rows.filter(r=>{
  if(!iso(r.date))throw Error('Invalid observation date');
  return r.date<=asOf;
 }).sort((a,b)=>a.date.localeCompare(b.date));
 if(new Set(data.map(r=>r.date.slice(0,7))).size!==data.length)throw Error('Duplicate month');
 function scenario(key,weight){
  let window=[],previous=null,longest=0;
  const checks=[];
  function freeze(){
   if(window.length!==36)return null;
   const trainEnd=window[35].date;
   const validationEnd=endAfter(trainEnd);
   const {thresholds}=calibrate(window,{trainEnd,validationEnd});
   return {from:window[0].date,through:trainEnd,target:validationEnd,thresholds};
  }
  for(const row of data){
   if(previous&&endAfter(previous)!==row.date)window=[];
   previous=row.date;
   const score=row[key],coverage=row[weight];
   const valid=new Date(Date.parse(row.date)+86400000).getUTCDate()===1&&Number.isFinite(score)&&score>=0&&score<=100&&Number.isFinite(coverage)&&coverage>=.75-1e-10&&coverage<=1+1e-10;
   if(!valid){window=[];continue;}
   const prior=freeze();
   if(prior)checks.push({...prior,score,above90:score>=prior.thresholds[.9]});
   window.push({date:row.date,score,coverage});
   if(window.length>36)window.shift();
   longest=Math.max(longest,window.length);
  }
  const next=freeze();
  if(next&&next.target<=asOf)window=[];
  return {longestWindow:longest,trailingMonths:window.length,checks,next:freeze()};
 }
 return {asOf,method:'36 consecutive eligible completed months, revised data, retrospective diagnostic only',
  reference:scenario('score','coverage'),delayed:scenario('delayed','delayedCoverage'),
  publicationReady:false,pointInTimeValidated:false};
}
module.exports={calibrate,rolling36};
