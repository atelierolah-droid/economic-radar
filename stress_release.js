'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const {combine}=require('./stress_v6');
const read=f=>JSON.parse(fs.readFileSync(f,'utf8'));
function previous(){return JSON.parse(fs.readFileSync('stress-v6.html','utf8').split('id="data">')[1].split('</script>')[0])}
function validate(r,old){
 assert.equal(r.version,old.version);
 assert.ok(r.asOf>=old.asOf && r.asOf===new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Bucharest'}),'date mismatch');
 assert.deepEqual(Object.keys(r.errors),[]);
 const recalculated=combine(r.domesticSnapshot.domains,r.market,r.bank);
 for(const k of ['general','domestic','international']){
  assert.ok(Number.isFinite(r[k].score)&&r[k].score>=0&&r[k].score<=100&&r[k].coverage>=.75,k);
  assert.deepEqual(r[k],recalculated[k]);
 }
 assert.deepEqual(r.parts,recalculated.parts);
 for(const [k,d] of Object.entries(old.domesticSnapshot.domains)){
  for(const a of d.details){
   const b=r.domesticSnapshot.domains[k].details.find(x=>x.id===a.id);
   assert.ok(b&&(!a.period||b.period>=a.period)&&(!b.period||b.period<=r.asOf),a.id+' regressed');
   if(Number.isFinite(a.score))assert.ok(Number.isFinite(b.score)&&Number.isFinite(b.value),a.id+' missing');
  }
 }
 for(const [k,v] of Object.entries(old.market.indicators)){
  const x=r.market.indicators[k];
  assert.ok(x&&x.period>=v.period&&x.period<=r.asOf&&Number.isFinite(x.score),k);
 }
 assert.ok(r.bank.indexDate>=old.bank.indexDate&&r.bank.indexDate<=r.asOf&&Number.isFinite(r.bank.score),'FDIC');
}
function point(r){
 return {asOf:r.asOf,version:r.version,score:r.general.score,coverage:r.general.coverage,parts:r.parts};
}
function stage(){
 const r=read('stress_v6_report.json'),old=previous();
 validate(r,old);
 const ins=read('ins_history.json').series.NATIONAL;
 for(const [i,id] of ['permits','floor_area'].entries()){
  const months=new Set(ins[i].filter(x=>Number.isFinite(x[1])&&x[1]>0).map(x=>x[0]));
  const recent=[...months].filter(m=>m<r.asOf.slice(0,7)&&months.has((+m.slice(0,4)-1)+m.slice(4))).sort().at(-1);
  const metric=r.domesticSnapshot.domains.property.details.find(x=>x.id===id);
  assert.ok(recent&&metric?.period?.slice(0,7)===recent,'INS lag: '+id);
 }
 const a=read('stress-archive.json'),last=a.at(-1);
 const p=point(r);
 if(JSON.stringify(last)!==JSON.stringify(p))a.push(p);
 const h=read('history-candidate.json');
 const previousRows=JSON.parse(fs.readFileSync('stress-history-data.js','utf8').split('globalThis.radarHistory=')[1].trim().replace(/;$/,'')).rows;
 const rows=new Map(h.rows.map(x=>[x.date,x]));
 for(const old of previousRows)for(const k of ['fixed','score'])if(Number.isFinite(old[k]))assert.ok(Number.isFinite(rows.get(old.date)?.[k]),'incomplete history');
 const generalHistory=r.comparison.rows.filter(x=>Number.isFinite(x.full)).map(x=>[x.date,x.full]);
 const compact={...r,comparison:undefined,archive:a,generalHistory};
 const output={
 'stress-current.js':'globalThis.radarCurrent='+JSON.stringify(compact)+';\n',
 'stress-archive.json':JSON.stringify(a)+'\n',
 'stress-v6.html':fs.readFileSync('economic-radar-v6.html','utf8'),
 'stress-history-data.js':'globalThis.radarHistory='+JSON.stringify(h)+';\n'};
 for(const [file,s] of Object.entries(output))fs.writeFileSync(file+'.tmp',s);
 for(const file of Object.keys(output))fs.renameSync(file+'.tmp',file);
}
module.exports={validate,point,previous};
if(require.main===module)stage();
