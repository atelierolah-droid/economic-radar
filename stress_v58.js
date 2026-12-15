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
module.exports={recover};
