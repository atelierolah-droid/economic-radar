'use strict';

// Live, read-only reconciliation of every row in the 37-month BNR monthly ABE NPL archive.
// Ubuntu CI installs poppler-utils; pdftotext is used only to extract the official PDF tables.
const fs=require('node:fs/promises');
const os=require('node:os');
const path=require('node:path');
const {execFileSync}=require('node:child_process');
const {importMonthlyHistory}=require('./stress_v55_bnr_history');
const months={ian:'01',feb:'02',mar:'03',apr:'04',mai:'05',iun:'06',iul:'07',aug:'08',sep:'09',oct:'10',nov:'11',dec:'12'};
function parseMonthlyRows(text){
 const startRe=/11\.1\.\s+Principalii\s+indicatori\s+de\s+pruden(?:ț|t)ialitate/gi;
 const endRe=/11\.2\.\s+Informa(?:ț|t)ii\s+de\s+risc\s+de\s+credit/i;
 const nplHeaderRe=/Rata\s+creditelor\s+neperformante\s+potrivit\s+defini/i;
 const rowRe=/(20\d{2})\s+(ian\.?|feb\.?|mar\.?|apr\.?|mai|iun\.?|iul\.?|aug\.?|sep\.?|oct\.?|nov\.?|dec\.?)\s*\*?\s+([0-9]+,[0-9]+)\s+([0-9]+,[0-9]+)\s+([0-9]+,[0-9]+)\s+([0-9]+,[0-9]+)\s+([0-9]+,[0-9]+)/gi;
 const starts=[...text.matchAll(startRe)];
 let best=new Map(),bestSection='';
 for(const start of starts){
  const tail=text.slice(start.index);
  const end=endRe.exec(tail);
  if(!end)continue;
  const section=tail.slice(0,end.index);
  if(!nplHeaderRe.test(section))continue;
  if(!bestSection)bestSection=section;
  const rows=new Map();
  for(const m of section.matchAll(rowRe)){
   const month=months[m[2].replace('.','').toLowerCase()];
   if(!month)continue;
   const lastDay=new Date(Date.UTC(Number(m[1]),Number(month),0)).toISOString().slice(8,10);
   const period=m[1]+'-'+month+'-'+lastDay;
   const value=Number(m[6].replace(',','.'));
   if(rows.has(period)&&rows.get(period)!==value)throw new Error('Conflicting NPL rows in BNR PDF for '+period);
   rows.set(period,value);
  }
  if(rows.size>best.size){best=rows;bestSection=section;}
 }
 if(best.size===0)throw new Error('No monthly rows parsed from BNR table 11.1. Section excerpt: '+bestSection.slice(0,3500));
 return best;
}
async function reconcile(){
 if(!importMonthlyHistory)throw new Error('Monthly BNR adapter unavailable');
 const rows=importMonthlyHistory();
 if(rows.length!==37)throw new Error('Expected 37 monthly BNR observations, got '+rows.length);
 const groups=new Map();
 for(const row of rows){
  const url=row.source.split('#')[0];
  if(!groups.has(url))groups.set(url,[]);
  groups.get(url).push(row);
 }
 const dir=await fs.mkdtemp(path.join(os.tmpdir(),'bnr-npl-'));
 const checked=[];
 try{
  for(const [url,expected] of groups){
   const response=await fetch(url,{headers:{'user-agent':'economic-radar-bnr-monthly-source-check/1.0'}});
   if(!response.ok)throw new Error('BNR PDF HTTP '+response.status+' for '+url);
   const bytes=Buffer.from(await response.arrayBuffer());
   if(bytes.length<10000||bytes.subarray(0,4).toString()!=='%PDF')throw new Error('Invalid BNR PDF payload for '+url);
   const file=path.join(dir,String(checked.length)+'.pdf');
   await fs.writeFile(file,bytes);
   const text=execFileSync('pdftotext',['-layout',file,'-'],{encoding:'utf8',maxBuffer:30*1024*1024});
   const parsed=parseMonthlyRows(text);
   for(const row of expected){
    const value=parsed.get(row.period);
    if(value===undefined){const debug=text.split(/\r?\n/).filter(line=>/2023|oct|2,47/i.test(line)).slice(0,40);console.error('BNR PDF row diagnostic',JSON.stringify({url,parsed:[...parsed.entries()],debug},null,2));throw new Error('Missing '+row.period+' in live BNR bulletin '+url);}
    if(value!==row.value)throw new Error('BNR mismatch '+row.period+': live='+value+', archive='+row.value);
   }
   checked.push({url,rows:expected.length,bytes:bytes.length});
  }
 }finally{await fs.rm(dir,{recursive:true,force:true});}
 const result={status:'verified',monthlyObservations:rows.length,bulletins:checked.length,firstPeriod:rows[0].period,lastPeriod:rows.at(-1).period,monthlyCoverageEligible:true,pointInTimeEligible:false,engineEligible:false,checked};
 console.log(JSON.stringify(result,null,2));
 return result;
}
if(require.main===module)reconcile().catch(error=>{console.error(error);process.exitCode=1;});
module.exports={parseMonthlyRows,reconcile};
