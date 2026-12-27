'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const b=require('./stress_v55_bnr_annual_benchmarks');

test('official BNR chart benchmarks retain source precision and separate frequency',()=>{
  assert.deepEqual(b.validate(),{observations:9,first:'2014-12-31',last:'2022-03-31',engineEligible:false});
  assert.equal(b.observations[0].value,20.7);
  assert.equal(b.observations.at(-1).value,3.3);
  assert.ok(b.observations.every(x=>x.frequency==='annual-chart-point'&&x.precision==='one decimal'));
  assert.ok(b.observations.every(x=>x.published==='2022-06'&&x.engineEligible===false));
});
test('BNR chart benchmarks are not silently expanded into monthly history or PIT vintages',()=>{
  assert.equal(b.importBenchmarks().length,9);
  assert.equal(b.importBenchmarks({asOf:'2018-12-31'}).length,5);
  assert.ok(b.importBenchmarks().every(x=>!x.pointInTimeEligible));
  assert.equal(b.engineEligible,false);
});
