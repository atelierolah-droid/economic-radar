'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {extractSeries}=require('./stress_v511_eurostat_npl_benchmark');
function fixture({geo='RO',sector='67',values=[20.7,13.4],time=['2014','2015']}={}){
 return {
  id:['freq','unit','geo','sector','time'],size:[1,1,1,1,time.length],
  dimension:{
   freq:{category:{index:{A:0}}},unit:{category:{index:{PC:0}}},
   geo:{category:{index:{[geo]:0}}},sector:{category:{index:{[sector]:0}}},
   time:{category:{index:Object.fromEntries(time.map((v,i)=>[v,i]))}}
  },value:values
 };
}
test('extracts only Romania annual percent observations for ECB reporting sector 67',()=>{
 const rows=extractSeries(fixture());
 assert.deepEqual(rows.map(x=>[x.period,x.value]),[['2014',20.7],['2015',13.4]]);
 assert.ok(rows.every(x=>x.frequency==='annual'&&x.unit==='percent'&&x.geo==='RO'));
});
test('rejects wrong geography',()=>assert.throws(()=>extractSeries(fixture({geo:'BG'})),/dimension mismatch/));
test('rejects a different reporting sector',()=>assert.throws(()=>extractSeries(fixture({sector:'47'})),/dimension mismatch/));
test('does not convert missing Eurostat cells to zero',()=>{
 assert.deepEqual(extractSeries(fixture({values:[2.0,null]})).map(x=>x.period),['2014']);
});
test('supports sparse JSON-stat values without coercing absent cells to zero',()=>{
 const f=fixture({values:{'0':2.0,'2':4.0},time:['2014','2015','2016']});
 assert.deepEqual(extractSeries(f).map(x=>[x.period,x.value]),[['2014',2.0],['2016',4.0]]);
});
