'use strict';
function snapshotReport(asOf,series,calculate){
 // The legacy engine uses a publication cutoff. For a current snapshot only,
 // use observedAt internally as the availability cutoff, never expose it as release date.
 const adapted=series.map(s=>({...s,observations:s.observations.map(o=>({...o,published:o.published??o.observedAt}))}));
 const r=calculate({asOf,series:adapted});
 let rawCoverage=0;
 for(const d of Object.values(r.domains)){
 rawCoverage+=d.weight*d.coverage;
 for(const x of d.details){
 const s=series.find(s=>s.id===x.id);
 const o=s?.observations.filter(o=>o.period===x.period&&(o.published??o.observedAt)<=asOf).at(-1);
 x.value=o?.value??null;x.flags=o?.flags??[];x.observedAt=o?.observedAt??null;x.published=o?.published??null;
 }
 }
 return {...r,rawCoverage,eligibleCoverage:r.coverage,mode:'current_snapshot_not_point_in_time',publicationReady:false};
}
module.exports={snapshotReport};
