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
