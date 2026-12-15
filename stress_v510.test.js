const test=require('node:test');
const assert=require('node:assert/strict');
const {evaluate}=require('./stress_v510');
test('missing months and insufficient coverage cannot validate episodes',()=>{
 const r=evaluate([{date:'2008-01-31',score:90,coverage:.74}],{trainEnd:'2019-12-31',validationEnd:'2026-12-15',thresholds:{'.9':80}});
 assert.equal(r.episodes[0].eligible,0);assert.equal(r.episodes[0].coveragePassed,false);assert.equal(r.episodes[0].thresholdExceedances,null);assert.equal(r.publicationReady,false);
});
test('full episode remains retrospective',()=>{
 const rows=Array.from({length:12},(_,i)=>({date:new Date(Date.UTC(2020,i+1,0)).toISOString().slice(0,10),score:90,coverage:.8,delayed:85,delayedCoverage:.8}));
 const r=evaluate(rows,{trainEnd:'2019-12-31',validationEnd:'2026-12-15',thresholds:{'0.9':80}});
 assert.equal(r.episodes[1].coveragePassed,true);assert.equal(r.episodes[1].thresholdExceedances,12);assert.equal(r.episodes[1].pointInTimeValidated,false);
});
