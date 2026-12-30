'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const a=require('./stress_v55_bnr_corporate_september_2026');
test('BNR September 2026 corporate total and size split preserve published rates and separate scopes',()=>{
 assert.deepEqual(a.validate(),{observations:3,period:'2026-09-30',published:'2026-12-15',total:5.8,engineEligible:false,pointInTimeEligible:false});
 assert.equal(a.observations.find(o=>o.portfolio==='total').value,5.8);
 assert.equal(a.observations.find(o=>o.portfolio==='corporations').value,4.6);
 assert.equal(a.observations.find(o=>o.portfolio==='SME').value,6.3);
 assert.equal(a.observations.find(o=>o.portfolio==='total').scope,'non-financial-corporations-total');
 assert.ok(a.observations.filter(o=>o.portfolio!=='total').every(o=>o.scope==='non-financial-corporations-size'));
 assert.ok(a.observations.every(o=>o.unit==='percent'));
});
test('BNR September snapshot is unavailable before publication and excluded from score',()=>{
 assert.equal(a.engineEligible,false);
 assert.equal(a.importHistory({pointInTime:true,asOf:'2026-12-14'}).length,0);
 assert.equal(a.importHistory({pointInTime:true,asOf:'2026-12-15'}).length,3);
 assert.equal(a.importHistory({asOf:'2026-09-29'}).length,0);
 assert.equal(a.importHistory({asOf:'2026-09-30'}).length,3);
});
