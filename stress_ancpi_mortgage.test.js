'use strict';
const test=require('node:test'), assert=require('node:assert/strict');
const {compare,importHistory}=require('./stress_ancpi_mortgage');
const {calculate}=require('./stress_v4');
const base=require('./research/ancpi/mortgage-baseline.json');
test('annual overlaps remain distinct',()=>{
 const {report,differences}=compare();
 assert.equal(report.differentTotals,8);
 assert.deepEqual(differences.map(x=>[+x.year,x.workbook,x.pcc,x.delta]),[[2010,134874,162856,27982],[2011,170672,190244,19572],[2012,132349,199258,66909],[2013,137117,210064,72947],[2014,151050,234219,83169],[2015,185381,289873,104492],[2016,203808,310453,106645],[2017,254405,338762,84357]]);
});
test('research requires explicit opt-in and separates extension',()=>{
 assert.deepEqual(importHistory(),[]);
 assert.deepEqual(importHistory({mode:'research',frequency:'annual'}),[]);
 const rows=importHistory({mode:'research'});
 assert.equal(rows.length,93);
 assert.equal(rows.at(-1).period,'2016-09-30');
 assert.equal(rows[37].period,'2012-02-29');
 const all=importHistory({mode:'research',includeOutsideTitle:true});
 assert.equal(all.length,96);
 assert.equal(all.at(-1).period,'2016-12-31');
 assert.ok(all.every(x=>x.engineEligible===false&&x.published===null));
});
test('missing publication dates give no contribution even if research rows are passed to V4',()=>{
 const rows=importHistory({mode:'research'});
 const result=calculate({asOf:'2016-09-30',series:[{id:'audit',domain:'property',source:'ANCPI',direction:'low',maxAgeDays:90,observations:rows}]});
 assert.equal(result.coverage,0);
 assert.equal(result.domains.property.details[0].period,null);
});
test('invalid chronology, edition inconsistency and synthetic release are rejected',()=>{
 for(const patch of [{period:'2009-02'},{firstEdition:0},{value:null},{outsideTitle:true},{engineEligible:true}]){
   const data=structuredClone(base);Object.assign(data.monthly[0],patch);assert.throws(()=>compare(data));
 }
 assert.throws(()=>compare({...base,published:'2016-12-31'}));
});

test('research exclusion survives assigned publication dates and custom availability',()=>{
 const rows=importHistory({mode:'research'});
 const run=(observations,availability)=>calculate({asOf:'2016-09-30',series:[{
   id:'audit',domain:'property',source:'ANCPI',direction:'low',maxAgeDays:90,observations
 }]},availability).domains.property.details[0];
 const dated=rows.map(o=>({...o,published:o.period}));
 assert.deepEqual(run(dated),run([]));
 assert.deepEqual(run(rows,o=>o.period),run([]));
 const legacy=dated.slice(-37).map(({period,value,published})=>({period,value,published}));
 const expected=run(legacy);
 assert.equal(expected.historyCount,36);
 assert.ok(Number.isFinite(expected.score));
 assert.deepEqual(run([...legacy,...dated.map(o=>({...o,value:0}))]),expected);
 assert.deepEqual(run([...dated.slice(0,-37),...legacy]),expected);
});
