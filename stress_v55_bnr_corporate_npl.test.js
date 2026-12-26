'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const a=require('./stress_v55_bnr_corporate_npl');
test('BNR corporate NPL currency snapshots retain exact scope and provenance',()=>{
 assert.deepEqual(a.validate(),{observations:4,periods:2,currencies:2,engineEligible:false});
 assert.deepEqual(a.observations.map(o=>[o.period,o.currency,o.value]),[
  ['2025-09-30','foreign-currency',3.7],['2025-09-30','RON',6.5],
  ['2026-09-30','foreign-currency',4.8],['2026-09-30','RON',6.9]
 ]);
 assert.ok(a.observations.every(o=>o.published==='2026-12-15'&&o.unit==='percent'&&o.engineEligible===false));
 assert.ok(a.observations.every(o=>o.source.includes('2026-12-15raportasuprastabilitatiiifinanciare')));
});
test('corporate currency snapshots cannot be mistaken for monthly system-wide ABE NPL',()=>{
 assert.equal(a.engineEligible,false);
 assert.equal(a.importHistory().length,4);
 assert.equal(a.importHistory({pointInTime:true,asOf:'2026-12-14'}).length,0);
 assert.equal(a.importHistory({pointInTime:true,asOf:'2026-12-15'}).length,4);
 assert.equal(a.importHistory({asOf:'2026-06-30'}).length,2);
 assert.ok(a.observations.every(o=>o.scope==='non-financial-corporations'&&o.frequency==='annual-snapshot'));
});
