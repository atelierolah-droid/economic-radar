'use strict';

// BNR Financial Stability Report, June 2022, Figure 3.10, printed page 64.
// The chart publishes rounded annual ABE NPL ratios for the Romanian banking
// sector. These are annual/point-in-time chart labels, NOT a monthly series.
// Publication is known only to month precision from the report edition.
// Keep separate from exact monthly bulletin rows and permanently score-ineligible.
const source='https://www.bnr.ro/uploads/publicatii/RSF_062022.pdf#page=65';
const observations=Object.freeze([
  ['2014-12-31',20.7],
  ['2015-12-31',13.5],
  ['2016-12-31',9.6],
  ['2017-12-31',6.4],
  ['2018-12-31',5.0],
  ['2019-12-31',4.1],
  ['2020-12-31',3.8],
  ['2021-12-31',3.4],
  ['2022-03-31',3.3]
].map(([period,value])=>Object.freeze({
  period,value,unit:'percent',frequency:'annual-chart-point',
  method:'BNR-ABE-rounded-chart-2022-06',published:'2022-06',
  publicationPrecision:'month',source,precision:'one decimal',
  engineEligible:false,pointInTimeEligible:false,
  note:'Rounded chart label; not an exact monthly observation and not a vintage.'
})));

function validate(){
  const periods=observations.map(x=>x.period);
  if(new Set(periods).size!==periods.length) throw Error('duplicate BNR annual benchmark period');
  if(observations.some(x=>!Number.isFinite(x.value)||x.value<0||x.value>100||x.engineEligible!==false)) throw Error('invalid BNR benchmark');
  return {observations:observations.length,first:periods[0],last:periods.at(-1),engineEligible:false};
}
function importBenchmarks({asOf=null}={}){
  return observations.filter(x=>!asOf||x.period<=asOf).map(x=>({...x}));
}
module.exports={source,observations,validate,importBenchmarks,engineEligible:false,pointInTimeEligible:false};
