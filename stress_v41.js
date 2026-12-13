'use strict';
const {calculate}=require('./stress_v4');
const registry=[
['robor','financial','BNR','high',60],['policy_rate','financial','BNR','high',60],['npl','financial','BNR','high',180],['credit_growth','financial','BNR','low',90],
['insolvencies','companies','ONRC','high',90],['bankruptcies','companies','ONRC','high',90],['registrations','companies','ONRC','low',90],
['sales','property','ANCPI','low',90],['mortgages','property','ANCPI','low',90],['permits','property','INS','low',90],['floor_area','property','INS','low',90],
['industry','real','Eurostat','low',90,'sts_inpr_m',{geo:'RO',freq:'M',nace_r2:'B-D',s_adj:'SCA',unit:'PCH_SM'}],
['retail','real','Eurostat','low',90,'sts_trtu_m',{geo:'RO',freq:'M',nace_r2:'G47',s_adj:'SCA',unit:'PCH_SM'}],
['gdp','real','Eurostat','low',180,'namq_10_gdp',{geo:'RO',freq:'Q',na_item:'B1GQ',s_adj:'SCA',unit:'CLV_PCH_SM'}],
['unemployment','households','Eurostat','high',90,'une_rt_m',{geo:'RO',freq:'M',sex:'T',age:'Y15-74',unit:'PC_ACT',s_adj:'SA'}],
['inflation','households','Eurostat','high',90,'prc_hicp_manr',{geo:'RO',freq:'M',coicop:'CP00',unit:'RCH_A'}],
['real_wages','households','INS','low',90],['deficit','fiscalExternal','Ministerul Finantelor','high',180],['bond_yield','fiscalExternal','Eurostat','high',90,'irt_lt_mcby_m',{geo:'RO',freq:'M'}],['external_balance','fiscalExternal','BNR','low',120]
].map(([id,domain,source,direction,maxAgeDays,dataset,filters])=>({id,domain,source,direction,maxAgeDays,dataset,filters}));
function periodEnd(s){let m=/^(\d{4})-(\d{2})$/.exec(s);if(m&&+m[2]>=1&&+m[2]<=12)return new Date(Date.UTC(+m[1],+m[2],0)).toISOString().slice(0,10);m=/^(\d{4})-Q([1-4])$/.exec(s);if(m)return new Date(Date.UTC(+m[1],+m[2]*3,0)).toISOString().slice(0,10);throw Error('unsupported period '+s);}
function parseEurostat(j,observed){if(!Array.isArray(j.id)||!Array.isArray(j.size)||!j.id.includes('time'))throw Error('invalid JSON-stat');const t=j.id.indexOf('time');if(j.size.some((n,i)=>i!==t&&n!==1))throw Error('ambiguous series');const index=j.dimension.time.category.index;return Object.entries(index).flatMap(([period,i])=>{const value=j.value?.[i];return Number.isFinite(value)?[{period:periodEnd(period),published:observed,value}]:[];});}
async function collect(asOf){const series=[];const diagnostics=[];for(const s of registry){let observations=[];let error=null;if(s.dataset){try{const url='https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/'+s.dataset+'?'+new URLSearchParams({lang:'EN',...s.filters});const r=await fetch(url,{signal:AbortSignal.timeout(25000)});if(!r.ok)throw Error('HTTP '+r.status);observations=parseEurostat(await r.json(),asOf);if(!observations.length)throw Error('empty series');}catch(e){error=String(e);}}else error='adapter not implemented';series.push({...s,observations});diagnostics.push({id:s.id,source:s.source,count:observations.length,error});}return {result:calculate({asOf,series}),diagnostics,limitations:['Eurostat current snapshot only; published is retrieval date, not original release date','No historical point-in-time backtest','Unimplemented sources remain in coverage denominator']};}
module.exports={registry,parseEurostat,periodEnd,collect};
if(require.main===module)collect(new Date().toISOString().slice(0,10)).then(r=>require('node:fs').writeFileSync('stress_v41_report.json',JSON.stringify(r,null,2))).catch(e=>{console.error(e);process.exitCode=1;});
