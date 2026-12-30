'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const series=require('./stress_v55_bnr_corporate_annual');
test('BNR corporate annual NPL history preserves official years, values and separate scope',()=>{
  const result=series.validate();
  assert.equal(result.observations,11);
  assert.equal(result.first,'2015');
  assert.equal(result.last,'2025');
  assert.deepEqual(series.observations.map(o=>o.value),[26.4,19.4,12.3,8.5,7.2,6.7,5.7,4.3,3.7,4.1,5.7]);
  assert.ok(series.observations.every(o=>o.scope==='private non-financial companies'));
  assert.ok(series.observations.every(o=>o.engineEligible===false&&o.pointInTimeEligible===false));
  assert.ok(series.observations.every(o=>o.published==='2026-06-25'&&o.dataAvailableAt==='2026-06-25'));
});
test('BNR corporate annual NPL observations are not silently promoted to monthly ABE data',()=>{
  assert.ok(series.observations.every(o=>o.frequency==='annual'));
  assert.ok(series.observations.every(o=>o.method.includes('not asserted identical')));
});
