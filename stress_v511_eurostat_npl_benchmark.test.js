'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {extractSeries}=require('./stress_v511_eurostat_npl_benchmark');
test('extracts only Romania annual percent observations from JSON-stat',()=>{
 const fixture={
  id:['freq','unit','geo','time'],size:[1,1,1,2],
  dimension:{
   freq:{category:{index:{A:0}}},unit:{category:{index:{PC:0}}},
   geo:{category:{index:{RO:0}}},time:{category:{index:{'2014':0,'2015':1}}}
  },value:[20.7,13.4]
 };
 const rows=extractSeries(fixture);
 assert.deepEqual(rows.map(x=>[x.period,x.value]),[['2014',20.7],['2015',13.4]]);
 assert.ok(rows.every(x=>x.frequency==='annual'&&x.unit==='percent'&&x.geo==='RO'));
});
test('rejects wrong/missing dimensions instead of silently relabelling data',()=>{
 const fixture={id:['freq','unit','geo','time'],size:[1,1,1,1],dimension:{
  freq:{category:{index:{A:0}}},unit:{category:{index:{PC:0}}},
  geo:{category:{index:{BG:0}}},time:{category:{index:{'2014':0}}}
 },value:[2.0]};
 assert.throws(()=>extractSeries(fixture),/dimension mismatch/);
});
test('does not convert missing Eurostat cells to zero',()=>{
 const fixture={id:['freq','unit','geo','time'],size:[1,1,1,2],dimension:{
  freq:{category:{index:{A:0}}},unit:{category:{index:{PC:0}}},
  geo:{category:{index:{RO:0}}},time:{category:{index:{'2014':0,'2015':1}}}
 },value:[2.0,null]};
 assert.deepEqual(extractSeries(fixture).map(x=>x.period),['2014']);
});

test('rejects unfiltered extra reporting-sector dimensions',()=>{
 const fixture={
  id:['freq','unit','geo','sector','time'],size:[1,1,1,2,1],
  dimension:{
   freq:{category:{index:{A:0}}},unit:{category:{index:{PC:0}}},
   geo:{category:{index:{RO:0}}},sector:{category:{index:{S1:0,S2:1}}},
   time:{category:{index:{'2014':0}}}
  },value:[2.0,3.0]
 };
 assert.throws(()=>extractSeries(fixture),/unfiltered reporting sector/);
});


test('supports sparse JSON-stat value objects without coercing absent cells to zero',()=>{
 const fixture={
  id:['freq','unit','geo','time'],size:[1,1,1,3],dimension:{
   freq:{category:{index:{A:0}}},unit:{category:{index:{PC:0}}},
   geo:{category:{index:{RO:0}}},time:{category:{index:{'2014':0,'2015':1,'2016':2}}}
  },value:{'0':2.0,'2':4.0}
 };
 assert.deepEqual(extractSeries(fixture).map(x=>[x.period,x.value]),[['2014',2.0],['2016',4.0]]);
});
