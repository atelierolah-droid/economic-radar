'use strict';
const url='https://stats.bis.org/api/v1/data/BIS,WS_CBPOL,1.0/M.RO?format=csv';
function fields(line){return (line.match(/("(?:[^"]|"")*"|[^,]*)(,|$)/g)||[]).filter((x,i,a)=>x!==''||i<a.length-1).map(x=>x.replace(/,$/,'').replace(/^"|"$/g,'').replace(/""/g,'"'))}
function parsePolicy(csv,asOf){
 const lines=csv.trim().replace(/^\uFEFF/,'').split(/\r?\n/),h=fields(lines.shift());
 const ix=k=>{const i=h.findIndex(x=>x===k||x.startsWith(k+':'));if(i<0)throw Error('Missing BIS column '+k);return i};
 const f=ix('FREQ'),g=ix('REF_AREA'),t=ix('TIME_PERIOD'),v=ix('OBS_VALUE'),seen=new Set(),out=[];
 for(const line of lines){const r=fields(line);if(r[f].split(':')[0]!=='M'||r[g].split(':')[0]!=='RO')throw Error('Unexpected BIS dimensions');const m=r[t];if(!/^\d{4}-(0[1-9]|1[0-2])$/.test(m))throw Error('Invalid period');if(seen.has(m))throw Error('Duplicate BIS month');seen.add(m);if(!r[v]?.trim())continue;const value=Number(r[v]);if(!Number.isFinite(value))throw Error('Invalid BIS value');const [y,n]=m.split('-').map(Number),period=new Date(Date.UTC(y,n,0)).toISOString().slice(0,10);if(period<=asOf)out.push({period,value,observedAt:asOf,published:null});}
 return out.sort((a,b)=>a.period.localeCompare(b.period));
}
async function policy(asOf){const r=await fetch(url,{headers:{Accept:'text/csv'},signal:AbortSignal.timeout(25000)});if(!r.ok)throw Error('BIS HTTP '+r.status);const rows=parsePolicy(await r.text(),asOf);if(!rows.length)throw Error('Empty BIS series');return rows}
module.exports={url,parsePolicy,policy};
