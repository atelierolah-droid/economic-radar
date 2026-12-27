'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const b=require('./stress_v55_bnr_annual_benchmarks');

test('official BNR chart benchmarks preserve annual/month precision and source rounding',()=>{
  assert.deepEqual(b.validate(),{observations:9,first:'2014',last:'2022-03',engineEligible:false});
  assert.equal(b.observations[0].value,20.7);
  assert.equal(b.observations.at(-1).value,3.3);
  assert.ok(b.observations.slice(0,8).every(x=>x.frequency==='annual-chart-point'&&x.referencePrecision==='year'));
  assert.equal(b.observations.at(-1).frequency,'monthly-chart-point');
  assert.equal(b.observations.at(-1).referencePrecision,'month');
  assert.ok(b.observations.every(x=>x.precision==='one decimal'&&x.published==='2022-06'));
});

test('BNR benchmarks are not expanded into monthly history or PIT vintages',()=>{
  assert.equal(b.importBenchmarks().length,9);
  assert.equal(b.importBenchmarks({asOf:'2018-12-31'}).length,5);
  assert.equal(b.importBenchmarks({asOf:'2022-02-28'}).length,8);
  assert.ok(b.importBenchmarks().every(x=>!x.pointInTimeEligible&&x.engineEligible===false));
  assert.equal(b.engineEligible,false);
});
