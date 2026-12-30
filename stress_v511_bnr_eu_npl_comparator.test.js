'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const comparator=require('./stress_v511_bnr_eu_npl_comparator');
test('BNR chart 3.6 Romania/EU NPL comparison preserves displayed values and missing EU 2026',()=>{
 assert.deepEqual(comparator.validate(),{observations:8,euComparable:7,engineEligible:false,pointInTimeEligible:false});
 assert.deepEqual(comparator.observations.map(o=>[o.period,o.romania,o.europeanUnion]),[
  ['2019-12-31',4.1,2.7],['2020-12-31',3.8,2.6],['2021-12-31',3.4,2.0],
  ['2022-12-31',2.7,1.8],['2023-12-31',2.4,1.8],['2024-12-31',2.5,1.9],
  ['2025-12-31',2.7,1.8],['2026-09-30',2.9,null]
 ]);
 assert.ok(comparator.observations.every(o=>o.engineEligible===false&&o.pointInTimeEligible===false));
 assert.ok(comparator.observations.every(o=>o.published==='2026-12-15'&&o.unit==='percent'));
 assert.match(comparator.source,/#page=87$/);
});
