'use strict';
const fs=require('node:fs');
const MAX_AGE_DAYS=3;
function freshness(source,today){
 const asOf=source.match(/globalThis\.radarCurrent=\{[^\n]*?"asOf":"(\d{4}-\d{2}-\d{2})"/)?.[1];
 const age=asOf?(Date.parse(today)-Date.parse(asOf))/864e5:NaN;
 return {asOf:asOf??null,age,stale:!(age>=0&&age<=MAX_AGE_DAYS)};
}
module.exports={freshness,MAX_AGE_DAYS};
if(require.main===module){
 const today=new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Bucharest'});
 const r=freshness(fs.readFileSync('stress-current.js','utf8'),today);
 console.log(r.stale?'::error::Stress report is stale or unreadable':'Stress report is current',JSON.stringify(r));
 if(r.stale)process.exitCode=1;
}
