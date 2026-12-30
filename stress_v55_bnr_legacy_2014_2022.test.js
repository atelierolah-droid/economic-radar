'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const legacy=require('./stress_v55_bnr_legacy_2014_2022');

test('BNR official legacy NPL points match June 2022 report labels',()=>{
  const result=legacy.validate();
  assert.equal(result.observations,9);
  assert.deepEqual(legacy.observations.map(o=>o.value),[20.7,13.5,9.6,6.4,5.0,4.1,3.8,3.4,3.3]);
  assert.equal(legacy.observations[0].period,'2014');
  assert.equal(legacy.observations[8].period,'2022-03');
});
test('BNR legacy points retain frequency, publication and information cutoff',()=>{
  for(const o of legacy.observations){
    assert.equal(o.unit,'percent');
    assert.equal(o.published,'2022-06-21');
    assert.equal(o.informationCutoff,'2022-05-30');
    assert.equal(o.engineEligible,false);
    assert.equal(o.pointInTimeEligible,false);
  }
  assert.equal(legacy.observations[8].frequency,'quarterly-snapshot');
});
test('BNR legacy history is filtered by publication date for point-in-time queries',()=>{
  assert.equal(legacy.importHistory({asOf:'2022-06-20',pointInTime:true}).length,0);
  assert.equal(legacy.importHistory({asOf:'2022-06-21',pointInTime:true}).length,9);
  assert.equal(legacy.importHistory({asOf:'2021',pointInTime:false}).length,8);
});

test('BNR legacy reference period and publication availability are independent',()=>{
  assert.equal(legacy.importHistory({periodAsOf:'2021',availableAt:'2022-06-20',pointInTime:true}).length,0);
  assert.equal(legacy.importHistory({periodAsOf:'2021',availableAt:'2022-06-21',pointInTime:true}).length,8);
  assert.equal(legacy.importHistory({periodAsOf:'2022-03',availableAt:'2022-06-21',pointInTime:true}).length,9);
});
