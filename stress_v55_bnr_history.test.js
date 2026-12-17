'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {observations,importHistory,monthlyCoverageEligible}=require('./stress_v55_bnr_history');
test('archive values and unique methodology-period keys',()=>{
 const keys=new Set();
 for(const o of observations){
  assert.match(o.period,/^\d{4}-\d{2}-\d{2}$/);
  assert.ok(Number.isFinite(o.value)&&o.value>=0&&o.value<=100);
  assert.equal(o.unit,'percent');
  assert.match(o.source,/^https:\/\//);
  const k=o.method+'|'+o.period;
  assert.ok(!keys.has(k),k);keys.add(k);
 }
});
test('unknown vintage excluded and no methodology mixing',()=>{
 for(const method of new Set(observations.map(o=>o.method))){
  assert.ok(importHistory(method).every(o=>o.method===method));
  assert.equal(importHistory(method,{pointInTime:true,asOf:'2026-12-15'}).length,0);
  assert.ok(importHistory(method,{asOf:'2016-01-01'}).every(o=>o.period<='2016-01-01'));
 }
 assert.throws(()=>importHistory('all'));
 assert.equal(monthlyCoverageEligible,false);
});

test('December 2010 official national NPL remains archival only',()=>{
 const o=importHistory('BNR-standard').find(x=>x.period==='2010-12-31');
 assert.equal(o.value,11.9); assert.equal(o.engineEligible,false); assert.equal(o.published,null); assert.match(o.source,/#page=81$/);
 assert.equal(importHistory('BNR-standard',{pointInTime:true,asOf:'2026-12-17'}).some(x=>x.period===o.period),false);
});
