'use strict';

// BNR Financial Stability Report, June 2022, Graph 3.10, printed page 64.
// Annual year-end observations 2014-2021 plus the March 2022 snapshot.
// Values are published graph labels, not monthly observations or loan vintages.
const source='https://www.bnr.ro/uploads/publicatii/RSF_062022.pdf#page=65';
const published='2022-06-21'; // report approved by the BNR Board
const informationCutoff='2022-05-30';
const rows=[
  ['2014',20.7],['2015',13.5],['2016',9.6],['2017',6.4],
  ['2018',5.0],['2019',4.1],['2020',3.8],['2021',3.4],
  ['2022-03',3.3]
];
const observations=Object.freeze(rows.map(([period,value])=>Object.freeze({
  period,value,unit:'percent',indicator:'NPL_ratio_total_loans_and_advances',
  frequency:period.length===4?'annual-year-end':'quarterly-snapshot',
  published,informationCutoff,source,sourceTable:'Graph 3.10',
  sourcePage:64,sourcePopulation:'Romanian banking sector',
  seasonalAdjustment:'not_applicable_to_year_end_snapshots',
  engineEligible:false,pointInTimeEligible:false
})));
function validate(){
  if(observations.length!==9)throw Error('BNR legacy series must contain 9 published points');
  const expected=[20.7,13.5,9.6,6.4,5.0,4.1,3.8,3.4,3.3];
  observations.forEach((o,i)=>{
    if(o.value!==expected[i]||o.unit!=='percent'||o.source!==source)throw Error('BNR legacy value/provenance mismatch');
    if(o.published!==published||o.informationCutoff!==informationCutoff)throw Error('BNR publication metadata mismatch');
    if(o.engineEligible!==false||o.pointInTimeEligible!==false)throw Error('Legacy chart transcription cannot enter score or PIT');
  });
  if(observations[8].period!=='2022-03'||observations[8].frequency!=='quarterly-snapshot')throw Error('March 2022 must remain a separate partial-year snapshot');
  return {observations:9,first:'2014',last:'2022-03',published,informationCutoff,engineEligible:false,pointInTimeEligible:false};
}
// Keep reference-period filtering separate from information-availability filtering.
// The legacy asOf alias is retained for existing callers and applies to both dimensions.
function importHistory({asOf=null,periodAsOf=asOf,availableAt=asOf,pointInTime=false}={}){
  return observations.filter(o=>
    (!periodAsOf||o.period<=periodAsOf)&&
    (!pointInTime||(availableAt!==null&&o.published<=availableAt))
  ).map(o=>({...o}));
}
module.exports={source,published,informationCutoff,observations,validate,importHistory,engineEligible:false};
