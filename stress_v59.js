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
module.exports={calibrate};
