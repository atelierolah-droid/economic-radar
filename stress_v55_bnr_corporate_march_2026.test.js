'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const a=require('./stress_v55_bnr_corporate_march_2026');
test('BNR March 2026 corporate NPL snapshots retain official values and scopes',()=>{
 assert.deepEqual(a.validate(),{observations:8,period:'2026-03-31',published:'2026-07-06',engineEligible:false,pointInTimeEligible:false});
 assert.equal(a.observations.find(o=>o.scope==='non-financial-corporations'&&o.portfolio==='all').value,5.6);
 assert.equal(a.observations.find(o=>o.portfolio==='agriculture').value,9.8);
 assert.equal(a.observations.find(o=>o.portfolio==='construction').value,9.0);
 assert.equal(a.observations.find(o=>o.portfolio==='industry').value,6.4);
 assert.ok(a.observations.every(o=>o.unit==='percent'&&o.period==='2026-03-31'&&o.published==='2026-07-06'));
});
test('BNR March snapshots remain outside aggregate engine and respect publication vintage',()=>{
 assert.equal(a.engineEligible,false);
 assert.equal(a.importHistory({pointInTime:true,asOf:'2026-07-05'}).length,0);
 assert.equal(a.importHistory({pointInTime:true,asOf:'2026-07-06'}).length,8);
 assert.equal(a.importHistory({asOf:'2026-03-30'}).length,0);
 assert.equal(a.importHistory({asOf:'2026-03-31'}).length,8);
});
