'use strict';
const {domains,calculate}=require('./stress_v4');
function recover(basket,series,asOf,availability=o=>o.published){
 if(!Array.isArray(basket)||!basket.length||new Set(basket.map(s=>s.id)).size!==basket.length)throw Error('Invalid fixed basket');
 if(new Set(series.map(s=>s.id)).size!==series.length)throw Error('Duplicate series');
 if(basket.some(s=>!Object.hasOwn(domains,s.domain))||Object.keys(domains).some(d=>!basket.some(s=>s.domain===d)))throw Error('Incomplete domains');
 const byId=new Map(series.map(s=>[s.id,s]));
 if(series.some(s=>!basket.some(b=>b.id===s.id&&b.domain===s.domain)))throw Error('Unexpected series or domain');
 const fixed=basket.map(b=>({...b,observations:byId.get(b.id)?.observations??[]}));
 const result=calculate({asOf,series:fixed},availability);
 const missing=fixed.flatMap(s=>{
 const d=result.domains[s.domain],detail=d.details.find(x=>x.id===s.id);
 return detail.score===null?[{id:s.id,domain:s.domain,weight:domains[s.domain]/fixed.filter(x=>x.domain===s.domain).length,reason:detail.period===null?'no eligible observation':detail.historyCount<36?'insufficient history':'freshness or metadata'}]:[];
 }).sort((a,b)=>b.weight-a.weight);
 return {result,missing,nominalCoverage:1-missing.reduce((a,b)=>a+b.weight,0),eligibleCoverage:result.coverage,publicationReady:false};
}
// Stress test only. Keep the original basket and reapply both coverage gates.
function sensitivity(basket,series,asOf,availability){
 const baseline=recover(basket,series,asOf,availability);
 const active=Object.entries(baseline.result.domains).filter(([,d])=>d.score!==null);
 const scored=active.flatMap(([domain,d])=>d.details.filter(x=>x.score!==null).map(x=>({domain,id:x.id})));
 const trials=scored.map(({domain,id})=>{
  const reduced=recover(basket,series.filter(s=>s.id!==id),asOf,availability);
  const domainLost=reduced.result.domains[domain].score===null;
  const score=reduced.result.score;
  const delta=score===null||baseline.result.score===null?null:score-baseline.result.score;
  return {domain,id,domainLost,coverage:reduced.eligibleCoverage,score,delta};
 });
 const comparable=trials.filter(t=>t.delta!==null);
 const drops=trials.filter(t=>t.score===null).map(t=>t.id);
 return {
  baselineScore:baseline.result.score,baselineCoverage:baseline.eligibleCoverage,
  status:baseline.result.score===null?'insufficient_data':drops.length?'coverage_sensitive':'coverage_stable',
  criticalIds:baseline.result.score===null?[]:drops,
  maxAbsoluteDelta:comparable.length?Math.max(...comparable.map(t=>Math.abs(t.delta))):null,
  trials,publicationReady:false
 };
}
module.exports={recover,sensitivity};
