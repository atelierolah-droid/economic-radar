'use strict';
const {registry,periodEnd,indexGrowth}=require('./stress_v41');
const {recover}=require('./stress_v58');
const macro=require('./stress_v49');
const fs=require('node:fs');
const ids=['industry','retail','gdp','unemployment','inflation','bond_yield','real_wages','deficit','external_balance','permits','floor_area'];
function parse(j,s,observedAt){
 const expected=s.id==='bond_yield'?{...s.filters,int_rt:'MCBY'}:s.filters;
 if(j.extension?.id?.toLowerCase()!==s.dataset||j.id.length!==Object.keys(expected).length+1||!j.id.includes('time'))throw Error('dataset or dimensions mismatch '+JSON.stringify({id:j.id,size:j.size,dataset:j.extension?.id,categories:Object.fromEntries((j.id||[]).filter(k=>k!=='time').map(k=>[k,j.dimension?.[k]?.category?.index]))}));
 for(const [k,v] of Object.entries(expected))if(j.size[j.id.indexOf(k)]!==1||j.dimension[k]?.category?.index?.[v]!==0)throw Error('wrong dimension '+k);
 return Object.entries(j.dimension.time.category.index).sort(([a],[b])=>a.localeCompare(b)).flatMap(([p,i])=>Number.isFinite(j.value?.[i])?[{period:periodEnd(p),value:j.value[i],observedAt,published:null,flags:j.status?.[i]?[j.status[i]]:[]}]:[]);
}
async function run(){
 const asOf=new Date().toISOString().slice(0,10),series=[],diagnostics=[];
 for(const s of registry.filter(s=>ids.includes(s.id))){
 let observations=[],metadata={},error=null;
 try{
 if(s.dataset){
 const url='https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/'+s.dataset+'?'+new URLSearchParams({lang:'EN',...s.filters,...(s.id==='bond_yield'?{int_rt:'MCBY'}:{})});
 const r=await fetch(url,{signal:AbortSignal.timeout(45000)});if(!r.ok)throw Error('HTTP '+r.status);
 const j=await r.json(); if(s.id==='bond_yield')console.log('BOND_SCHEMA '+JSON.stringify({id:j.id,size:j.size,dataset:j.extension?.id,dimensions:Object.fromEntries(j.id.filter(k=>k!=='time').map(k=>[k,j.dimension[k].category]))})); observations=parse(j,s,asOf);
 metadata={url,filters:s.id==='bond_yield'?{...s.filters,int_rt:'MCBY'}:s.filters,providerUpdatedAt:j.updated??null,originalReleaseAt:null};
 if(['industry','retail'].includes(s.id))observations=indexGrowth(observations);
 }else if(macro.sources[s.id]){
 const r=await macro.loadMacro(s.id,asOf,periodEnd);observations=r.observations;metadata=r.metadata;if(r.error)throw Error(r.error);
 }else{
 const raw=JSON.parse(fs.readFileSync('ins_history.json','utf8'));
 const rows=raw.series.NATIONAL[s.id==='permits'?0:1];
 if(new Set(rows.map(r=>r[0])).size!==rows.length)throw Error('duplicate INS months');
 observations=indexGrowth(rows.map(([p,value])=>({period:periodEnd(p),value,observedAt:asOf,published:null})));
 metadata={file:'ins_history.json',originalReleaseAt:null,scope:'existing archive only'};
 }
 observations=observations.filter(o=>o.period<asOf);
 if(!observations.length)throw Error('empty');
 }catch(e){error=String(e);observations=[];}
 series.push({...s,observations});diagnostics.push({id:s.id,count:observations.length,first:observations[0]?.period??null,last:observations.at(-1)?.period??null,metadata,error});
 }
 const dates=['2009-12-31','2020-12-31','2022-12-31',asOf];
 const coverage=dates.map(date=>({date,pointInTime:recover(registry,series,date,o=>o.published).eligibleCoverage,retrospective:recover(registry,series,date,o=>o.period).eligibleCoverage}));
 fs.writeFileSync('stress_v516_report.json',JSON.stringify({asOf,diagnostics,coverage,scope:'macro subset only; not full index; retrospective uses revised data, not vintage',publicationReady:false},null,2));
 console.log(JSON.stringify({diagnostics,coverage}));
}
module.exports={parse,run};
if(require.main===module)run().catch(e=>{console.error(e);process.exitCode=1;});
