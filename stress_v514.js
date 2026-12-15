'use strict';
function audit(r){
 const gates=[
 ['current_coverage',r.result?.coverage>=.75-1e-10,r.result?.coverage??null],
 ['fixed_registry',r.diagnostics?.length===20&&new Set(r.diagnostics.map(x=>x.id)).size===20,r.diagnostics?.length??0],
 ['historical_coverage',r.historicalValidation?.episodes?.length===3&&r.historicalValidation.episodes.every(e=>e.coveragePassed),r.historicalValidation?.episodes??[]],
 ['calibration',!!r.calibration?.thresholds,r.calibration?.eligibleTrainingMonths??0],
 ['point_in_time',false,'Original vintage archive not established'],
 ['provenance',false,'Original publication dates and source definitions incomplete'],
 ['software_integrity',r.reliability?.softwareIntegrity===true,r.reliability?.errors??[]],
 ['clifs_sensitivity',r.clifsSensitivity?.length===3,'Exploratory comparison only'],
 ['browser_validation',false,'External CI evidence required'],
 ['public_integration',false,'Main and Pages integration not validated']
 ].map(([id,passed,evidence])=>({id,passed:passed===true,evidence}));
 return {gates,blockers:gates.filter(g=>!g.passed).map(g=>g.id),priorBlockers:r.publicationAudit?.blockers??[],publicationReady:false};
}
module.exports={audit};
