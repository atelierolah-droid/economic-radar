'use strict';
const {anchor,scoreAt}=require('./stress_v51');
function audit(series,history,result){
 const panel=anchor(series),windows={};
 for(const [a,b] of [[2008,2009],[2020,2020],[2022,2022]]){
  const dates=history.rows.filter(r=>+r.date.slice(0,4)>=a&&+r.date.slice(0,4)<=b).map(r=>r.date);
  const missing=Object.fromEntries(panel.map(s=>[s.id,0]));
  for(const date of dates)for(const id of scoreAt(panel,date,30).missing)missing[id]++;
  windows[a]={months:dates.length,missingMonths:missing,eligible:dates.filter(d=>scoreAt(panel,d,30).score!==null).length};
 }
 const provenance=series.map(s=>({id:s.id,count:s.observations.length,first:s.observations[0]?.period??null,last:s.observations.at(-1)?.period??null,knownReleaseCount:s.observations.filter(o=>o.published&&o.published>=o.period).length}));
 const blockers=[];
 if(result.coverage<.75-1e-10)blockers.push('current coverage below 75%');
 if(Object.values(windows).some(w=>w.eligible<w.months))blockers.push('historical fixed basket incomplete');
 blockers.push('original vintage archive and point-in-time validation not established','historical thresholds not calibrated','public integration not validated');
 return {publicationReady:false,blockers,windows,provenance};
}
module.exports={audit};
