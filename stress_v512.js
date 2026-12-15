'use strict';
function inspect(r){
 const errors=[],blockers=[];
 if(!r.result||!Number.isFinite(r.result.coverage)||r.result.coverage<0||r.result.coverage>1+1e-10)errors.push('invalid current coverage');
 if(r.result?.score!=null&&(!Number.isFinite(r.result.score)||r.result.score<0||r.result.score>100||r.result.coverage<.75-1e-10))errors.push('invalid current score');
 const rows=r.history?.rows??[];
 if(!rows.length||rows.some((x,i)=>i&&x.date<=rows[i-1].date))errors.push('missing or unordered history');
 if(rows.some(x=>x.score!=null&&(!Number.isFinite(x.score)||x.score<0||x.score>100||x.coverage<.75-1e-10)))errors.push('invalid historical score');
 if(!r.calibration?.thresholds)blockers.push('calibration unavailable');
 if(!r.historicalValidation?.episodes?.every(e=>e.coveragePassed&&e.pointInTimeValidated)||r.historicalValidation?.episodes?.length!==3)blockers.push('historical validation incomplete');
 if(r.publicationAudit?.publicationReady!==true)blockers.push('publication audit incomplete');
 if(!r.clifsInference?.tests?.length)blockers.push('CLIFS inference unavailable');
 return {errors,blockers,softwareIntegrity:errors.length===0,publicationReady:false};
}
module.exports={inspect};
