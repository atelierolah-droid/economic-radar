'use strict';
const base='https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/';
const ca={freq:'M',currency:'MIO_EUR',sector10:'S1',sectpart:'S1',partner:'WRL_REST',bop_item:'CA'};
const specs={
 wages:['namq_10_gdp',{freq:'Q',na_item:'D11',unit:'CP_MNAC',s_adj:'NSA'}],
 employees:['namq_10_pe',{freq:'Q',na_item:'SAL_DC',unit:'THS_PER',s_adj:'NSA'}],
 prices:['prc_hicp_minr',{freq:'M',coicop18:'TOTAL',unit:'I25'}],
 govt:['gov_10q_ggnfa',{freq:'Q',na_item:'B9',sector:'S13',unit:'PC_GDP',s_adj:'SCA'}],
 balance:['bop_c6_m',{...ca,stk_flow:'BAL'}],
 receipts:['bop_c6_m',{...ca,stk_flow:'CRE'}]
};
const units={
 real_wages:'YoY % gross wages and salaries per domestic employee, deflated by quarterly mean HICP (derived)',
 deficit:'net borrowing (+) or lending (-), % GDP, seasonally/calendar adjusted, quarterly ESA S13',
 external_balance:'current account balance / current account receipts, trailing 12 months, % (derived)'
};
const sources={real_wages:['wages','employees','prices'],deficit:['govt'],external_balance:['balance','receipts']};
function read(key,j){
 const [dataset,filters]=specs[key];
 if(j.extension?.id?.toLowerCase()!==dataset||!j.id.includes('time')||j.size.length!==j.id.length)
   throw Error('unexpected dataset '+key);
 const expected={...filters,geo:'RO'};
 if(j.id.length!==Object.keys(expected).length+1)throw Error('extra dimension');
 for(const [k,v] of Object.entries(expected)){
   if(j.size[j.id.indexOf(k)]!==1||j.dimension[k].category.index[v]!==0)throw Error('wrong '+key+' '+k);
 }
 const rows=new Map();
 for(const [time,i] of Object.entries(j.dimension.time.category.index)){
   if(!Number.isFinite(j.value[i]))continue;
   if(!(filters.freq==='Q'?/^\d{4}-Q[1-4]$/:/^\d{4}-(0[1-9]|1[0-2])$/).test(time))throw Error('bad period');
   rows.set(time,{value:j.value[i],flag:j.status?.[i]||''});
 }
 return rows;
}
function month(y,m){return new Date(Date.UTC(y,m-1,1)).toISOString().slice(0,7);}
function derive(id,t,asOf,periodEnd){
 const out=[];
 for(const p of [...t[sources[id][0]].keys()].sort()){
   const period=periodEnd(p);
   if(period>=asOf)continue;
   const flags=new Set();
   function get(key,time){
     const x=t[key].get(time);
     if(!x)return NaN;
     if(x.flag)flags.add(x.flag);
     return x.value;
   }
   let value;
   if(id==='deficit')value=-get('govt',p);
   else if(id==='real_wages'){
     const real=q=>{
       const y=+q.slice(0,4),m=3*Number(q.at(-1));
       const a=get('wages',q),b=get('employees',q);
       const prices=[m-2,m-1,m].map(i=>get('prices',month(y,i)));
       return a>0&&b>0&&prices.every(v=>v>0)?a/b*3/prices.reduce((u,v)=>u+v):NaN;
     };
     value=100*(real(p)/real(String(+p.slice(0,4)-1)+p.slice(4))-1);
   }else{
     let bal=0,receipts=0;
     for(let i=0;i<12;i++){
       const m=month(+p.slice(0,4),+p.slice(5)-i);
       bal+=get('balance',m);
       const v=get('receipts',m);
       receipts+=v>0?v:NaN;
     }
     value=100*bal/receipts;
   }
   if(Number.isFinite(value))out.push({period,value,observedAt:asOf,published:null,flags:[...flags]});
 }
 return out;
}
async function loadMacro(id,asOf,periodEnd){
 const metadata={statisticalUnit:units[id],inputs:{},observedAt:asOf,originalReleaseAt:null};
 try{
   const tables={};
   for(const key of sources[id]){
     const [dataset,filters]=specs[key];
     const sourceUrl=base+dataset+'?'+new URLSearchParams({geo:'RO',...filters});
     metadata.inputs[key]={sourceUrl,dataset};
     const r=await fetch(sourceUrl,{signal:AbortSignal.timeout(30000)});
     if(!r.ok)throw Error(key+' HTTP '+r.status);
     const j=await r.json();
     tables[key]=read(key,j);
     metadata.inputs[key].updated=j.updated;
   }
   const observations=derive(id,tables,asOf,periodEnd);
   if(!observations.length)throw Error('no complete comparable observations');
   return {observations,metadata,error:null};
 }catch(e){return {observations:[],metadata,error:String(e)};}
}
const releases=[
 ['2026-10',27746,'2026-11-10','https://www.ancpi.ro/media/tranzactii-imobiliare-octombrie-2026/',6338],
 ['2026-11',27790,'2026-12-05','https://www.ancpi.ro/media/tranzactii-imobiliare-noiembrie-2026/',6043]
];
function mortgages(rows,asOf){
 const totals=new Map(rows),used=[];
 if(totals.size!==rows.length)throw Error('duplicate mortgage months');
 for(const [m,v,published,url,fall] of releases){
   if(published>asOf)continue;
   if((totals.has(m)&&totals.get(m)!==v)||totals.get('2025'+m.slice(4))!==v+fall)
     throw Error('ANCPI mortgage reconciliation failed '+m);
   totals.set(m,v);
   used.push({month:m,count:v,published,url});
 }
 return {rows:[...totals].sort(([a],[b])=>a.localeCompare(b)),used};
}
module.exports={sources,read,derive,loadMacro,mortgages};
