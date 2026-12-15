'use strict';
const episodes=[['financial','2008-01','2009-12',24],['pandemic','2020-01','2020-12',12],['energy','2022-01','2022-12',12]];
function evaluate(rows,calibration){
 if(new Set(rows.map(r=>r.date)).size!==rows.length)throw Error('Duplicate dates');
 const valid=r=>Number.isFinite(r.score)&&r.coverage>=.75-1e-10;
 const results=episodes.map(([id,start,end,expected])=>{
 const subset=rows.filter(r=>r.date.slice(0,7)>=start&&r.date.slice(0,7)<=end);
 const eligible=subset.filter(valid);
 const delayed=subset.filter(r=>Number.isFinite(r.delayed)&&r.delayedCoverage>=.75-1e-10);
 const peak=eligible.reduce((p,r)=>!p||r.score>p.score?r:p,null);
 const outOfSample=start>calibration.trainEnd.slice(0,7)&&end<=calibration.validationEnd.slice(0,7);
 return {id,expected,observed:subset.length,eligible:eligible.length,delayedEligible:delayed.length,maxCoverage:Math.max(0,...subset.map(r=>r.coverage)),peak:peak?{date:peak.date,score:peak.score}:null,outOfSample,thresholdExceedances:calibration.thresholds&&outOfSample?eligible.filter(r=>r.score>=calibration.thresholds[.9]).length:null,coveragePassed:subset.length===expected&&eligible.length===expected&&delayed.length===expected,pointInTimeValidated:false};
 });
 return {episodes:results,publicationReady:false,method:'Retrospective episode coverage and frozen threshold diagnostics; not predictive validation'};
}
module.exports={evaluate};
