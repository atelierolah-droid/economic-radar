'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const bnr=require('./stress_v55_bnr_npl');
test('BNR official annual and monthly NPL benchmarks validate independently',()=>{
 const x=bnr.benchmark();
 assert.equal(x.annual.length,8);
 assert.equal(x.monthly.length,13);
 assert.equal(x.annual[0].value,5.0);
 assert.equal(x.annual.at(-1).value,2.71);
 assert.equal(x.monthly.at(-1).period,'2026-10-31');
 assert.equal(x.monthly.at(-1).value,2.91);
 assert.equal(x.unit,'percent of gross carrying amount');
 assert.equal(x.retrievedAt,'2026-12-27');
 assert.equal(x.annual[0].originalReleaseDate,null);
});
test('BNR benchmark preserves frequency gaps and provenance',()=>{
 const x=bnr.benchmark();
 assert.equal(x.monthly[0].period,'2025-10-31');
 assert.equal(x.annual[4].source,'bulletin');
 assert.equal(x.annual[0].source,'early');
 assert.match(x.methodology.reportingBreaks[0],/January 2012/);
 assert.match(x.methodology.reportingBreaks[1],/June 2014/);
 assert.equal(x.methodology.vintage.includes('not supplied'),true);
});
test('rejects duplicate periods, invalid percentages and invalid publication dates',()=>{
 assert.throws(()=>bnr.validate([{...bnr.monthly[0]},{...bnr.monthly[0]}],'fixture'),/Duplicate/);
 assert.throws(()=>bnr.validate([{...bnr.monthly[0],value:101}],'fixture'),/percentage/);
 assert.throws(()=>bnr.validate([{...bnr.monthly[0],documentReleaseDate:'not-a-date'}],'fixture'),/provenance/);
});
