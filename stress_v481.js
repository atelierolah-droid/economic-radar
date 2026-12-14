'use strict';
const ecb='https://data-api.ecb.europa.eu/service/data/';
const ratio='CBD2.Q.RO.W0.67._Z._Z.A.F.I3632._Z._Z._Z._Z._Z._Z.PC';
const loans='BSI.M.RO.N.A.A20.A.1.U6.2200.Z01.E';
const url=k=>ecb+k.replace('.','/')+'?format=csvdata';
const feeds={
 robor:{source:'CursBNR.ro (secondary)',sourceUrl:'https://www.cursbnr.ro/robor',
   dataset:'ROBOR 3M',statisticalUnit:'% p.a., monthly arithmetic mean of daily quotations'},
 npl:{source:'ECB CBD2',sourceUrl:url(ratio),dataset:ratio,
   statisticalUnit:'% gross NPL / gross loans, FINREP, domestic and foreign banks'},
 credit_growth:{source:'ECB BSI',sourceUrl:url(loans),dataset:loans,
   statisticalUnit:'% YoY domestic non-government non-MFI loan stocks in EUR, all currencies, FX sensitive'}
};
function csv(raw){
 const rows=[];
 let row=[],field='',quoted=false;
 for(let i=0;i<raw.length;i++){
   const c=raw[i];
   if(c==='"'){
     if(quoted&&raw[i+1]==='"'){field+='"';i++;}
     else quoted=!quoted;
   }else if(!quoted&&(c===','||c==='\n')){
     row.push(field.trim());field='';
     if(c==='\n'){if(row.length>1)rows.push(row);row=[];}
   }else field+=c;
 }
 if(quoted)throw Error('unterminated CSV field');
 if(row.length)rows.push([...row,field.trim()]);
 const header=rows.shift();
 if(!header?.includes('OBS_VALUE')||new Set(header).size!==header.length)throw Error('invalid CSV header');
 return rows.map(r=>{
   if(r.length!==header.length)throw Error('invalid CSV width');
   return Object.fromEntries(header.map((k,i)=>[k,r[i]]));
 });
}
function robor(raw,asOf){
 if(!/<h1[^>]*>\s*ROBOR 3M\s*<\/h1>/i.test(raw))throw Error('unverified ROBOR tenor');
 const matches=[...raw.matchAll(/\bdata:\s*(\[\["\d{4}-\d\d-\d\d"[^\n]*?\]\])/g)];
 if(matches.length!==1)throw Error('ambiguous ROBOR chart');
 const groups=new Map(),seen=new Set();
 for(const [date,value] of JSON.parse(matches[0][1])){
   if(!/^\d{4}-\d\d-\d\d$/.test(date)||new Date(date).toISOString().slice(0,10)!==date||
      seen.has(date)||!Number.isFinite(value))throw Error('invalid daily rate');
   seen.add(date);
   const m=date.slice(0,7);
   if(m>=asOf.slice(0,7))continue;
   if(!groups.has(m))groups.set(m,[]);
   groups.get(m).push({day:Number(date.slice(8)),value});
 }
 const out=[];
 for(const [time,x] of groups){
   const days=x.map(v=>v.day);
   const last=new Date(Date.UTC(+time.slice(0,4),+time.slice(5),0)).getUTCDate();
   if(x.length<15||Math.min(...days)>7||Math.max(...days)<last-5)continue;
   out.push({time,value:x.reduce((n,r)=>n+r.value,0)/x.length,quotes:x.length,status:'secondary'});
 }
 return out;
}
function parseFinance(id,raw,asOf,periodEnd){
 const feed=feeds[id],seen=new Set(),out=[];
 const input=id==='robor'?robor(raw,asOf):csv(raw).flatMap(r=>{
   const valid=r.KEY===feed.dataset&&(id==='npl'?r.UNIT_MEASURE==='PC'&&r.UNIT_MULT==='0':r.UNIT==='EUR'&&r.UNIT_MULT==='6');
   if(!valid||r.REF_AREA!=='RO')throw Error('unexpected series or unit');
   if(!['A','P','E'].includes(r.OBS_STATUS)||!r.OBS_VALUE)return [];
   return [{time:r.TIME_PERIOD,value:Number(r.OBS_VALUE),status:r.OBS_STATUS}];
 });
 for(const {time,value,status,quotes} of input){
   if(!Number.isFinite(value)||seen.has(time)||time.includes('Q')!==(id==='npl')||
     (id==='npl'&&(value<0||value>100))||(id==='credit_growth'&&value<=0))throw Error('invalid financial observation');
   seen.add(time);
   const period=periodEnd(time);
   if(period>=asOf)continue;
   out.push({period,value,status,quotes,observedAt:asOf,published:null});
 }
 out.sort((a,b)=>a.period.localeCompare(b.period));
 if(id!=='credit_growth')return out;
 const byMonth=new Map(out.map(o=>[o.period.slice(0,7),o]));
 return out.flatMap(o=>{
   const base=byMonth.get(String(+o.period.slice(0,4)-1)+o.period.slice(4,7));
   return base?[{...o,baseStatus:base.status,value:100*(o.value/base.value-1)}]:[];
 });
}
async function loadFinance(id,asOf,periodEnd){
 const metadata={...feeds[id],observedAt:asOf,originalReleaseAt:null};
 try{
   const r=await fetch(metadata.sourceUrl,{signal:AbortSignal.timeout(45000)});
   if(!r.ok)throw Error('HTTP '+r.status);
   const observations=parseFinance(id,await r.text(),asOf,periodEnd);
   if(!observations.length)throw Error('no valid observations');
   metadata.statusCounts={};
   for(const o of observations)metadata.statusCounts[o.status]=(metadata.statusCounts[o.status]||0)+1;
   return {observations,metadata,error:null};
 }catch(e){return {observations:[],metadata,error:String(e)};}
}
function excludeEcbFlags(series){
 const ok=status=>!['P','E'].includes(status);
 return series.map(s=>['npl','credit_growth'].includes(s.id)?
   {...s,observations:s.observations.filter(o=>ok(o.status)&&ok(o.baseStatus))}:s);
}
module.exports={feeds,parseFinance,loadFinance,excludeEcbFlags};
