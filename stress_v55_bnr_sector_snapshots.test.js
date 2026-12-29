'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const a=require('./stress_v55_bnr_sector_snapshots');
test('BNR sector snapshots retain exact scope, rate, period and dual-source provenance',()=>{
  const r=a.validate();
  assert.equal(r.observations,6);
  assert.equal(a.observations.length,6);
  assert.deepEqual(a.observations.map(o=>[o.period,o.scope,o.portfolio,o.value]),[
    ['2025-09-30','non-financial-corporations','all',5.2],
    ['2026-09-30','non-financial-corporations','all',5.8],
    ['2026-09-30','households','all-bank-loans',2.87],
    ['2026-09-30','households','mortgage-bank-loans',1.58],
    ['2026-09-30','households','consumer-bank-loans',5.02],
    ['2026-09-30','households','consumer-nonbank-loans',10.12]
  ]);
  const derived=a.observations.find(o=>o.period==='2025-09-30'&&o.scope==='non-financial-corporations');
  assert.equal(derived.derived,true);
  assert.match(derived.derivation,/5\.8 minus 0\.6/);
  assert.ok(a.observations.every(o=>o.unit==='percent'&&o.frequency==='annual-snapshot'&&o.published==='2026-12-15'&&o.engineEligible===false));
  assert.ok(a.observations.every(o=>o.officialSource.includes('bnr.ro/uploads/2026-12-15')&&o.transcriptionSource.includes('agerpres.ro/economic/2026/12/15')));
});
test('sector snapshots never enter monthly aggregate ABE history or point-in-time before publication',()=>{
  assert.equal(a.engineEligible,false);
  assert.equal(a.importHistory({pointInTime:true,asOf:'2026-12-14'}).length,0);
  assert.equal(a.importHistory({pointInTime:true,asOf:'2026-12-15'}).length,6);
  assert.equal(a.importHistory({asOf:'2026-06-30'}).length,1);
  assert.equal(a.importHistory({pointInTime:true,asOf:'2026-06-30'}).length,0);
  assert.ok(a.observations.every(o=>o.scope!=='banking-system-aggregate'));
});
