'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const a=require('./stress_v55_bnr_cre_npl_snapshots');
test('BNR CRE NPL snapshots retain text-stated values, segment and provenance',()=>{
 assert.deepEqual(a.validate(),{observations:13,periods:2,published:'2026-12-15',engineEligible:false});
 assert.equal(a.observations.find(o=>o.population==='CRE'&&o.segment==='all'&&o.period==='2026-09-30').value,6.7);
 assert.equal(a.observations.find(o=>o.population==='CRE'&&o.segment==='indirect-exposures'&&o.period==='2026-09-30').value,8.4);
 assert.equal(a.observations.find(o=>o.population==='CRE'&&o.segment==='LTV-over-100'&&o.period==='2026-09-30').value,9.1);
 assert.ok(a.observations.every(o=>o.unit==='percent'&&o.frequency==='annual-snapshot'&&o.engineEligible===false));
 assert.ok(a.observations.every(o=>o.source===a.source&&o.published==='2026-12-15'));
 assert.equal(a.observations.find(o=>o.period==='2025-09-30'&&o.population==='CRE'&&o.segment==='all').derived,true);
 assert.equal(a.observations.find(o=>o.period==='2026-09-30'&&o.population==='CRE'&&o.segment==='all').derived,false);
});
test('CRE snapshots cannot enter aggregate monthly ABE or pre-publication point-in-time history',()=>{
 assert.equal(a.engineEligible,false);
 assert.equal(a.importHistory({pointInTime:true,asOf:'2026-12-14'}).length,0);
 assert.equal(a.importHistory({pointInTime:true,asOf:'2026-12-15'}).length,13);
 assert.equal(a.importHistory({asOf:'2026-06-30'}).length,5);
 assert.ok(a.observations.every(o=>o.population!=='banking-system-aggregate'));
});
