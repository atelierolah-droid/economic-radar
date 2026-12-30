'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const annual=require('./stress_v55_bnr_corporate_annual');
const snapshots=require('./stress_v55_bnr_sector_snapshots');

test('BNR annual private-company series is not conflated with bank-system corporate NPL snapshots',()=>{
  const annual2025=annual.observations.find(o=>o.period==='2025');
  const september2025=snapshots.observations.find(o=>o.period==='2025-09-30'&&o.scope==='non-financial-corporations'&&o.portfolio==='all');
  const september2026=snapshots.observations.find(o=>o.period==='2026-09-30'&&o.scope==='non-financial-corporations'&&o.portfolio==='all');
  assert.equal(annual2025.value,5.7);
  assert.equal(annual2025.frequency,'annual');
  assert.equal(september2025.value,5.1);
  assert.equal(september2026.value,5.8);
  assert.equal(september2025.frequency,'annual-snapshot');
  assert.notEqual(annual2025.scope,september2025.scope);
  assert.equal(annual2025.engineEligible,false);
  assert.equal(september2025.engineEligible,false);
  assert.equal(september2026.engineEligible,false);
});

test('BNR annual series and September snapshots retain separate reference periods and publication vintages',()=>{
  assert.equal(annual.observations.at(-1).period,'2025');
  assert.equal(annual.observations.at(-1).published,'2026-06-25');
  assert.equal(snapshots.observations.find(o=>o.period==='2025-09-30'&&o.scope==='non-financial-corporations').published,'2026-12-15');
  assert.equal(snapshots.observations.find(o=>o.period==='2026-09-30'&&o.scope==='non-financial-corporations').published,'2026-12-15');
});
