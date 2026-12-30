'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const a=require('./stress_v55_bnr_sector_snapshots');
test('BNR sector snapshots retain text-stated scope, rate, period and provenance',()=>{
  const r=a.validate();
  assert.equal(r.observations,7);
  assert.equal(r.internalChangeDiscrepancy,true);
  assert.deepEqual(a.observations.map(o=>[o.period,o.scope,o.portfolio,o.value]),[
    ['2025-09-30','non-financial-corporations','all',5.1],
    ['2026-09-30','non-financial-corporations','all',5.8],
    ['2026-08-31','non-financial-corporations-sector','agriculture',13],
    ['2026-09-30','households','all-bank-loans',2.87],
    ['2026-09-30','households','mortgage-bank-loans',1.58],
    ['2026-09-30','households','consumer-bank-loans',5.02],
    ['2026-09-30','households','consumer-nonbank-loans',10.12]
  ]);
  assert.ok(a.observations.every(o=>o.derived===false));
  assert.ok(a.observations.every(o=>o.unit==='percent'&&['annual-snapshot','monthly-reference-snapshot'].includes(o.frequency)&&o.published==='2026-12-15'&&o.engineEligible===false));
  const agriculture=a.observations.find(o=>o.portfolio==='agriculture');
  assert.equal(agriculture.changeYoYPp,6.7);
  assert.equal(agriculture.transcriptionSource,null);
  assert.ok(a.observations.every(o=>o.officialSource.includes('bnr.ro/uploads/2026-12-15')));
});
test('BNR rounded endpoint change is not forced to equal the separately stated 0.6 pp',()=>{
  const x=a.observations.find(o=>o.period==='2025-09-30'&&o.scope==='non-financial-corporations').value;
  const y=a.observations.find(o=>o.period==='2026-09-30'&&o.scope==='non-financial-corporations').value;
  assert.equal(Math.round((y-x)*10)/10,0.7);
  assert.notEqual(y-x,0.6);
});
test('sector snapshots never enter monthly aggregate ABE history or point-in-time before publication',()=>{
  assert.equal(a.engineEligible,false);
  assert.equal(a.importHistory({pointInTime:true,asOf:'2026-12-14'}).length,0);
  assert.equal(a.importHistory({pointInTime:true,asOf:'2026-12-15'}).length,7);
  assert.equal(a.importHistory({asOf:'2026-06-30'}).length,1);
  assert.equal(a.importHistory({pointInTime:true,asOf:'2026-06-30'}).length,0);
  assert.ok(a.observations.every(o=>o.scope!=='banking-system-aggregate'));
});
