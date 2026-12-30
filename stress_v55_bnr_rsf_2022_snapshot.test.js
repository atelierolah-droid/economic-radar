'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const a=require('./stress_v55_bnr_rsf_2022_snapshot');
test('BNR June 2022 report preserves eight annual points and March 2022 quarter',()=>{
 assert.deepEqual(a.validate(),{observations:9,annual:8,quarterly:1,monthlyCoverageEligible:false,engineEligible:false});
 assert.deepEqual(a.observations.map(o=>[o.period,o.value]),[
  ['2014-12-31',20.7],['2015-12-31',13.5],['2016-12-31',9.6],
  ['2017-12-31',6.4],['2018-12-31',5.0],['2019-12-31',4.1],
  ['2020-12-31',3.8],['2021-12-31',3.4],['2022-03-31',3.3]
 ]);
 assert.ok(a.observations.every(o=>o.source===a.source&&o.sourceStatus==='official-report-graph-transcribed'));
});
test('BNR report snapshot cannot be interpolated into monthly or point-in-time history',()=>{
 assert.equal(a.importHistory({pointInTime:true}).length,0);
 assert.equal(a.importHistory({asOf:'2020-12-31'}).length,7);
 assert.ok(a.importHistory().every(o=>o.engineEligible===false&&o.vintageEligible===false));
 assert.ok(a.observations.every(o=>o.precision==='one decimal (published graph)'));
});
test('report approval and data cut-off are not misrepresented as public posting or download dates',()=>{
 assert.ok(a.observations.every(o=>o.reportApproved==='2022-06-21'&&o.dataCutoff==='2022-05-30'));
 assert.ok(a.observations.every(o=>o.publicationPeriod==='2022-06'&&o.publicationDate===null&&o.downloadDate===null));
});
