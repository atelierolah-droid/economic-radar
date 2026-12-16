'use strict';
const test=require('node:test'),a=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {previous,validate,point}=require('./stress_release');
const old=previous();
const candidate=()=>({...structuredClone(old),asOf:new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Bucharest'})});
test('agreement between published report, index, history and archive',()=>{
 require('./stress-current.js');
 const r=globalThis.radarCurrent;
 a.deepEqual(point(r),point(old));a.deepEqual(r.archive.at(-1),point(old));
 a.deepEqual(r.archive,require('./stress-archive.json'));
 a.equal(r.domesticSnapshot.domains.companies.details[0].period,require('./onrc_monthly_v90.json').intervals.at(-1)[1]);
});
test('regressed periods, missing sources and invalid totals fail closed',()=>{
 validate(candidate(),old);
 for(const change of [r=>r.domesticSnapshot.domains.property.details[0].period='2001-01-01',r=>r.errors.FDIC='timeout',r=>r.general.score=null,r=>r.general.score+=.1,r=>r.bank.indexDate='2000-01-01']){
  const r=candidate();change(r);a.throws(()=>validate(r,old));
 }
});
test('render 8 cards, missing data and actual zero distinctly',()=>{
 const panel={},card={},ctx={document:{querySelector:()=>({querySelector:()=>card})}};
 vm.runInNewContext(fs.readFileSync('stress-view.js','utf8'),ctx);
 const r=structuredClone(require('./stress-archive.json'));
 const model={...old,archive:r};
 model.domesticSnapshot.domains.financial.details[0].score=0;
 ctx.drawRadar(panel,model);
 a.equal(panel.innerHTML.split('<article>').length-1,8);
 a.match(panel.innerHTML,/0<span class="si-track"/);a.doesNotMatch(panel.innerHTML,/NaN|undefined/);
 if(!model.parts.companies.used)a.match(panel.innerHTML,/Exclus din calcul/);
});

test('each archived snapshot reconciles independently of combine()',()=>{
 require('./stress-current.js');
 const rows=globalThis.radarCurrent.archive;
 a.ok(rows.length>0);
 for(const row of rows){
  let used=0,total=0,sum=0;
  for(const part of Object.values(row.parts)){
   a.ok(part.used>=0&&part.used<=part.weight);
   if(part.used>0){
    a.ok(Number.isFinite(part.score)&&part.score>=0&&part.score<=100);
    sum+=part.used*part.score;
   }else a.equal(part.score,null);
   total+=part.weight; used+=part.used;
  }
  a.equal(total,100);
  a.ok(Math.abs(row.coverage-used/total)<1e-9);
  a.ok(row.coverage>=.75-1e-10&&Number.isFinite(row.score));
  a.ok(Math.abs(row.score-sum/used)<1e-9,row.asOf);
 }
});
test('historical comparison cannot substitute for insufficient general coverage',()=>{
 require('./stress-history-data.js');
 const h=globalThis.radarHistory;
 for(const [year,n] of [['2008',24],['2020',12],['2022',12]]){
  const rows=h.rows.filter(r=>r.date.slice(0,4)>=year&&+r.date.slice(0,4)<+year+n/12);
  a.equal(rows.length,n);
  const fixed=rows.filter(r=>Number.isFinite(r.fixed));
  a.equal(fixed.length,h.comparison.windows[year].eligible);
  if(fixed.length)a.equal(Math.max(...fixed.map(r=>r.fixed)),h.comparison.windows[year].peak.score);
  a.equal(rows.filter(r=>Number.isFinite(r.score)).length,h.windows[year].eligible);
  for(const r of rows)if(r.coverage<.75-1e-10)a.equal(r.score,null);
 }
});
