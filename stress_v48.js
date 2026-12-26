'use strict';
const zlib=require('node:zlib');
const url='https://stats.bis.org/api/v1/data/BIS,WS_CBPOL,1.0/M.RO?format=csv';
function fields(line){return (line.match(/("(?:[^"]|"")*"|[^,]*)(,|$)/g)||[]).filter((x,i,a)=>x!==''||i<a.length-1).map(x=>x.replace(/,$/,'').replace(/^"|"$/g,'').replace(/""/g,'"'))}
function parsePolicy(csv,asOf){
 const lines=csv.trim().replace(/^\uFEFF/,'').split(/\r?\n/),h=fields(lines.shift());
 const ix=k=>{const i=h.findIndex(x=>x===k||x.startsWith(k+':'));if(i<0)throw Error('Missing BIS column '+k);return i};
 const f=ix('FREQ'),g=ix('REF_AREA'),t=ix('TIME_PERIOD'),v=ix('OBS_VALUE'),seen=new Set(),out=[];
 for(const line of lines){const r=fields(line);if(r[f].split(':')[0]!=='M'||r[g].split(':')[0]!=='RO')throw Error('Unexpected BIS dimensions');const m=r[t];if(!/^\d{4}-(0[1-9]|1[0-2])$/.test(m))throw Error('Invalid period');if(seen.has(m))throw Error('Duplicate BIS month');seen.add(m);if(!r[v]?.trim())continue;const value=Number(r[v]);if(!Number.isFinite(value))throw Error('Invalid BIS value');const [y,n]=m.split('-').map(Number),period=new Date(Date.UTC(y,n,0)).toISOString().slice(0,10);if(period<=asOf)out.push({period,value,observedAt:asOf,published:null});}
 return out.sort((a,b)=>a.period.localeCompare(b.period));
}
// Official BIS bulk file, used only when the API cannot be reached.
const bulkUrl='https://data.bis.org/static/bulk/WS_CBPOL_csv_flat.zip';
function unzipSingle(zip){
 let end=zip.length-22;while(end>=0&&zip.readUInt32LE(end)!==0x06054b50)end--;
 if(end<0||zip.readUInt16LE(end+10)!==1)throw Error('Unexpected BIS archive');
 const c=zip.readUInt32LE(end+16);if(zip.readUInt32LE(c)!==0x02014b50)throw Error('Invalid BIS archive');
 const method=zip.readUInt16LE(c+10),packed=zip.readUInt32LE(c+20),size=zip.readUInt32LE(c+24),local=zip.readUInt32LE(c+42);
 const from=local+30+zip.readUInt16LE(local+26)+zip.readUInt16LE(local+28),body=zip.subarray(from,from+packed);
 const out=method===8?zlib.inflateRawSync(body):method===0?body:null;
 if(!out||out.length!==size)throw Error('Invalid BIS archive');
 return out;
}
// Reads line by line so the full file never becomes one string.
function romaniaMonthly(csv){
 const keep=[];let at=0,h;
 while(at<csv.length){
  let next=csv.indexOf(10,at);if(next<0)next=csv.length;
  const raw=csv.subarray(at,next);at=next+1;
  if(h&&raw.indexOf('RO: Romania')<0)continue;
  const line=raw.toString('utf8').replace(/\r$/,'');
  if(!h){h=fields(line.replace(/^\uFEFF/,''));keep.push(line);continue;}
  const r=fields(line),code=k=>r[h.findIndex(x=>x===k||x.startsWith(k+':'))]?.split(':')[0];
  if(code('FREQ')==='M'&&code('REF_AREA')==='RO')keep.push(line);
 }
 return keep.join('\n');
}
async function download(address,timeout){const r=await fetch(address,{signal:AbortSignal.timeout(timeout)});if(!r.ok)throw Error('BIS HTTP '+r.status);return r}
async function policy(asOf){
 let text,used=url;
 try{text=await(await download(url,25000)).text();}
 catch(first){
  console.log('BIS API unavailable ('+first.message+'); using the official bulk file');
  used=bulkUrl;
  text=romaniaMonthly(unzipSingle(Buffer.from(await(await download(bulkUrl,60000)).arrayBuffer())));
 }
 const rows=parsePolicy(text,asOf);if(!rows.length)throw Error('Empty BIS series');
 rows.sourceUrl=used;return rows;
}
module.exports={url,bulkUrl,parsePolicy,unzipSingle,romaniaMonthly,policy};
