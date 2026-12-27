'use strict';
const {recover,sensitivity}=require('./stress_v58');
const {calculate:legacyCalculate}=require('./stress_v4');
// Keep the established V4 engine operational until the immutable weighted V5.8 basket manifest exists.
function calculate({asOf,series},availability){return legacyCalculate({asOf,series},availability);}
const {snapshotReport}=require('./stress_v43_quality');
const {confirmedRegistration,legalRates,provisional}=require('./stress_v46');
const bis=require('./stress_v48');
const {feeds,loadFinance,excludeEcbFlags}=require('./stress_v481');
const macro=require('./stress_v49');
const registry=[
['robor','financial',feeds.robor.source,'high',60],['policy_rate','financial','BIS / BNR','high',60],['npl','financial',feeds.npl.source,'high',180],['credit_growth','financial',feeds.credit_growth.source,'low',90],
['insolvencies','companies','ONRC','high',90],['bankruptcies','companies','ONRC','high',90],['registrations','companies','ONRC','low',90],
['sales','property','ANCPI','low',90],['mortgages','property','ANCPI','low',90],['permits','property','INS','low',90],['floor_area','property','INS','low',90],
['industry','real','Eurostat','low',90,'sts_inpr_m',{geo:'RO',freq:'M',nace_r2:'B-D',s_adj:'SCA',unit:'I21',indic_bt:'PRD'}],
['retail','real','Eurostat','low',90,'sts_trtu_m',{geo:'RO',freq:'M',nace_r2:'G47',s_adj:'SCA',unit:'I21',indic_bt:'VOL_SLS'}],
['gdp','real','Eurostat','low',180,'namq_10_gdp',{geo:'RO',freq:'Q',na_item:'B1GQ',s_adj:'SCA',unit:'CLV_PCH_SM'}],
['unemployment','households','Eurostat','high',90,'une_rt_m',{geo:'RO',freq:'M',sex:'T',age:'TOTAL',unit:'PC_ACT',s_adj:'SA'}],
['inflation','households','Eurostat','high',90,'prc_hicp_minr',{geo:'RO',freq:'M',coicop18:'TOTAL',unit:'RCH_A'}],
['real_wages','households','Eurostat (derived)','low',90],['deficit','fiscalExternal','Eurostat ESA 2010','high',180],['bond_yield','fiscalExternal','Eurostat','high',90,'irt_lt_mcby_m',{geo:'RO',freq:'M'}],['external_balance','fiscalExternal','Eurostat (derived)','low',120]
].map(([id,domain,source,direction,maxAgeDays,dataset,filters])=>({id,domain,source,direction,maxAgeDays,dataset,filters}));
function periodEnd(s){let m=/^(\d{4})-(\d{2})$/.exec(s);if(m&&+m[2]>=1&&+m[2]<=12)return new Date(Date.UTC(+m[1],+m[2],0)).toISOString().slice(0,10);m=/^(\d{4})-Q([1-4])$/.exec(s);if(m)return new Date(Date.UTC(+m[1],+m[2]*3,0)).toISOString().slice(0,10);throw Error('unsupported period '+s);}
function parseEurostat(j,observed){if(!Array.isArray(j.id)||!Array.isArray(j.size)||!j.id.includes('time'))throw Error('invalid JSON-stat');const t=j.id.indexOf('time');if(j.size.some((n,i)=>i!==t&&n!==1))throw Error('ambiguous series');const index=j.dimension.time.category.index;return Object.entries(index).sort(([a],[b])=>a.localeCompare(b)).flatMap(([period,i])=>{const value=j.value?.[i];return Number.isFinite(value)?[{period:periodEnd(period),observedAt:observed,published:null,value}]:[];});}
function indexGrowth(rows){const map=new Map(rows.map(o=>[o.period.slice(0,7),o.value]));return rows.flatMap(o=>{const m=o.period.slice(0,7);const p=map.get(String(+m.slice(0,4)-1)+m.slice(4));return Number.isFinite(p)&&p>0?[{...o,value:100*(o.value/p-1)}]:[];});}
async function probeEurostat(s){const variants=[s.filters];if(s.id==='retail')variants.push({...s.filters,indic_bt:'VOL_SLS'},{...s.filters,indic_bt:'VOL_SLS',unit:'I21',s_adj:'CA'});if(s.id==='industry')variants.push({...s.filters,s_adj:'CA'},{...s.filters,unit:'I15',s_adj:'CA'});if(s.id==='unemployment')variants.push({...s.filters,age:'Y15-74'});if(s.id==='inflation')variants.push({...s.filters,coicop:'TOTAL'});const attempts=[];for(const filters of variants){try{const url='https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/'+s.dataset+'?'+new URLSearchParams({lang:'EN',...filters});const r=await fetch(url,{signal:AbortSignal.timeout(20000)});if(!r.ok)throw Error('HTTP '+r.status);const j=await r.json();const rows=parseEurostat(j,new Date().toISOString().slice(0,10));attempts.push({filters,count:rows.length,latest:rows.at(-1)??null,dimensions:Object.fromEntries((j.id||[]).filter(k=>k!=='time').map(k=>[k,j.dimension?.[k]?.category?.index]))});}catch(e){attempts.push({filters,error:String(e)});}}return attempts;}
async function collect(asOf){const series=[];const diagnostics=[];const fs=require('node:fs');const data=JSON.parse(fs.readFileSync('data.json','utf8'));const ins=JSON.parse(fs.readFileSync('ins_history.json','utf8'));const onrc=JSON.parse(fs.readFileSync('onrc_monthly_v90.json','utf8'));function yoy(rows){const map=new Map(rows);return rows.flatMap(([m,v])=>{const prev=map.get(String(Number(m.slice(0,4))-1)+m.slice(4));return Number.isFinite(v)&&Number.isFinite(prev)&&prev>0?[{period:periodEnd(m),observedAt:asOf,published:null,value:100*(v/prev-1)}]:[];});}const extra=await Promise.all(Object.keys(macro.sources).map(async id=>[id,await macro.loadMacro(id,asOf,periodEnd)]));
const financial=new Map(await Promise.all(Object.keys(feeds).map(async id=>[id,await loadFinance(id,asOf,periodEnd)])));
for(const [id,feed] of extra)financial.set(id,feed);
for(const entry of registry){
 const s={...entry};
 let observations=[],error=null;
 if(financial.has(s.id)){
   const feed=financial.get(s.id);
   observations=feed.observations;
   s.datasetMetadata=feed.metadata;
   error=feed.error;
 }else if(s.dataset){try{const url='https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/'+s.dataset+'?'+new URLSearchParams({lang:'EN',...s.filters});const r=await fetch(url,{signal:AbortSignal.timeout(25000)});if(!r.ok)throw Error('HTTP '+r.status);const raw=await r.json();s.datasetMetadata={dataset:s.dataset,providerUpdatedAt:raw.updated??null,sourceUrl:url,statisticalUnit:s.filters.unit??null,observedAt:asOf,originalReleaseAt:null};s.responseDimensions=Object.fromEntries((raw.id||[]).filter(k=>k!=='time').map(k=>[k,raw.dimension?.[k]?.category?.index]));observations=parseEurostat(raw,asOf);if(['industry','retail'].includes(s.id))observations=indexGrowth(observations);if(!observations.length)throw Error('empty series');}catch(e){error=String(e);}}else if(s.id==='policy_rate'){try{observations=await bis.policy(asOf);s.source='BNR via BIS';s.datasetMetadata={dataset:'BIS WS_CBPOL M.RO',sourceUrl:bis.url,statisticalUnit:'percent per annum, end of month',observedAt:asOf,originalReleaseAt:null};}catch(e){error=String(e);}}else if(s.id==='permits'||s.id==='floor_area'){try{observations=yoy(ins.series.NATIONAL[s.id==='permits'?0:1]);}catch(e){error=String(e);}}else if(s.id==='sales'||s.id==='mortgages'){try{const x=data[s.id==='sales'?'property_sales':'property_mortgages'];if(x.error)throw Error(x.error);if(s.id==='mortgages'){
 const merged=macro.mortgages(x.data.NATIONAL,asOf);
 s.datasetMetadata={base:x.source,nationalReleases:merged.used,unit:'YoY % mortgage registrations'};
 observations=yoy(merged.rows).map(o=>({...o,published:merged.used.find(r=>r.month===o.period.slice(0,7))?.published??null}));
}else observations=yoy(x.data.series.NATIONAL.map(r=>[r[0],r[1]]));}catch(e){error=String(e);}}else if(s.id==='insolvencies'||s.id==='bankruptcies'){
  try{observations=legalRates(onrc.intervals,s.id==='insolvencies'?0:1,asOf);}
  catch(e){error=String(e);}
}else if(s.id==='registrations'){try{observations=yoy(onrc.monthly.filter(x=>confirmedRegistration(x,onrc.registration_snapshot)).map(x=>[x.month,x.registrations]));}catch(e){error=String(e);}}else error='adapter not implemented';series.push({...s,observations});diagnostics.push({id:s.id,source:s.source,count:observations.length,error,dimensions:s.responseDimensions??null,metadata:s.datasetMetadata??null,latest:observations.at(-1)??null});}const probes={};for(const s of registry.filter(x=>['industry','retail','unemployment','inflation'].includes(x.id))){const candidate={...s,filters:{...s.filters}};if(['industry','retail'].includes(s.id))candidate.filters.unit='I21';if(s.id==='unemployment')candidate.filters.age='TOTAL';probes[s.id]=await probeEurostat(candidate);}const result=snapshotReport(asOf,series,calculate);
const withoutFlags=snapshotReport(asOf,excludeEcbFlags(series),calculate);
const excludingEcbProvisionalAndEstimated={coverage:withoutFlags.coverage,provisional:provisional(withoutFlags)};
const restricted=snapshotReport(asOf,excludeEcbFlags(series).map(s=>({...s,observations:s.observations.filter(o=>!o.flags?.some(f=>/[pe]/i.test(f)))})),calculate);
const excludingEcbAndNewMacroFlags={coverage:restricted.coverage,provisional:provisional(restricted)};
const reconstruction=require('./stress_v5').history(series,onrc,result);
require('./stress_v51').enrich(reconstruction,series,data);
const publicationAudit=require('./stress_v52').audit(series,reconstruction,result,onrc.intervals);
const availableInSnapshot=o=>o.published??o.observedAt;
const fixedBasketReady=registry.every(s=>Number.isFinite(s.weight)&&s.weight>0)&&Object.entries(require('./stress_v4').domains).every(([domain,w])=>Math.abs(registry.filter(s=>s.domain===domain).reduce((n,s)=>n+s.weight,0)-w)<1e-10);
const coverageRecovery=fixedBasketReady?recover(registry,series,asOf,availableInSnapshot):{status:'fixed_basket_manifest_missing',result:{score:null,coverage:null},nominalCoverage:null,eligibleCoverage:null,nominalGate:false,eligibleGate:false,publicationReady:false};
const snapshotSensitivity=fixedBasketReady?sensitivity(registry,series,asOf,availableInSnapshot):{status:'fixed_basket_manifest_missing',baselineScore:null,baselineCoverage:null,criticalIds:[],maxAbsoluteDelta:null,trials:[],publicationReady:false};
if(fixedBasketReady&&(snapshotSensitivity.baselineScore!==coverageRecovery.result.score||snapshotSensitivity.baselineCoverage!==coverageRecovery.eligibleCoverage))throw Error('Sensitivity baseline mismatch');
console.log('Snapshot sensitivity',JSON.stringify(snapshotSensitivity));
const calibration=require('./stress_v59').calibrate(reconstruction.rows.filter(r=>r.date>='2005-01-01'),{trainEnd:'2019-12-31',validationEnd:asOf});
const stressTrend=fixedBasketReady?require('./stress_v5').trend(series,onrc.intervals,asOf,registry):{status:'fixed_basket_manifest_missing',reference:null,delayed:null,publicationReady:false};
console.log('Stress trend',JSON.stringify(stressTrend));
const rollingCalibration=require('./stress_v59').rolling36(reconstruction.rows,asOf);
console.log('Rolling diagnostic',JSON.stringify(rollingCalibration));
const historicalValidation=require('./stress_v510').evaluate(reconstruction.rows,calibration);
const clifsComparison=require('./stress_v511').compare(reconstruction.rows,require('./stress_clifs_snapshot.json').observations);
console.log('V5.11 summary',JSON.stringify({calibration,episodes:historicalValidation.episodes,comparison:Object.fromEntries(Object.entries(clifsComparison.windows).map(([k,v])=>[k,Object.fromEntries(Object.entries(v).map(([id,x])=>[id,{zero:x.levels[12],best:x.levels.filter(z=>z.r!==null).sort((a,b)=>Math.abs(b.r)-Math.abs(a.r))[0]??null}]))]))}));
const clifsInference=require('./stress_v5111').infer(reconstruction.rows,require('./stress_clifs_snapshot.json').observations,clifsComparison);
const clifsSensitivity=[3,6,12].map(block=>require('./stress_v5111').infer(reconstruction.rows,require('./stress_clifs_snapshot.json').observations,clifsComparison,{block}));
console.log('Inference sensitivity',JSON.stringify(clifsSensitivity.map(s=>({block:s.block,tested:s.tests.filter(t=>t.p!==null).length,significant:s.tests.filter(t=>t.adjustedP!==null&&t.adjustedP<.05)}))));
reconstruction.dashboard={clifs:require('./stress_clifs_snapshot.json').observations,clifsComparison,calibration,historicalValidation,clifsSensitivity};
const report={version:'5.14',officialBnrNplEvidence:{methodology:require('./stress_v55_bnr_history').methodology,monthly:require('./stress_v55_bnr_history').importMonthlyHistory(),monthlyCoverageEligible:require('./stress_v55_bnr_history').monthlyCoverageEligible,pointInTimeEligible:require('./stress_v55_bnr_history').pointInTimeEligible,engineEligible:require('./stress_v55_bnr_history').engineEligible,quarterly:{...require('./stress_v55_bnr_quarterly_history').validate(),observations:require('./stress_v55_bnr_quarterly_history').importHistory()},annual:{...require('./stress_v55_bnr_annual_history').validate(),observations:require('./stress_v55_bnr_annual_history').importHistory()}},stressTrend,rollingCalibration,snapshotSensitivity,clifsSensitivity,clifsInference,clifsComparison,historicalValidation,calibration,coverageRecovery,publicationAudit,history:reconstruction,result,excludingEcbAndNewMacroFlags,provisional:provisional(result),excludingEcbProvisionalAndEstimated,diagnostics,probes,limitations:['Real wages are a national accounts gross per employee measure, not INS net pay. Current account uses rolling receipts as denominator. Flags p/e on new Eurostat components indicate provisional/estimated data. ANCPI additions national only.','ROBOR 3M secondary daily quotes, monthly coverage screened but not certified. ECB P provisional and E estimated values included with flags. EUR loan stock growth includes currency effects.','Current snapshots only; observedAt is retrieval or inspection date; providerUpdatedAt describes dataset update not original monthly release; original release dates unknown','No historical point-in-time backtest','Official BNR NPL evidence is archived separately (37 monthly observations and 49 quarterly observations) but remains outside the score until revision-aware point-in-time and calibration gates pass. Current NPL scoring input remains the ECB feed.','Unimplemented sources remain in coverage denominator']};
report.reliability=require('./stress_v512').inspect(report);if(!report.reliability.softwareIntegrity)throw Error(JSON.stringify(report.reliability));report.finalAudit=require('./stress_v514').audit(report);console.log('Final audit',JSON.stringify(report.finalAudit));return report;}
module.exports={registry,parseEurostat,periodEnd,collect,indexGrowth};
if(require.main===module)collect(new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Bucharest'})).then(r=>require('node:fs').writeFileSync('stress_v41_report.json',JSON.stringify(r,null,2))).catch(e=>{console.error(e);process.exitCode=1;});
