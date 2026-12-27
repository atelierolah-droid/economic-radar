'use strict';

// BNR Financial Stability Report, June 2022, Figure 3.10, printed page 64.
// The chart publishes annual labels plus March 2022. It does NOT specify
// exact month/day observation timestamps for the annual labels.
// Preserve source precision: YYYY for annual points, YYYY-MM for March 2022.
// These are rounded benchmarks, not monthly observations or PIT vintages.
const source='https://www.bnr.ro/uploads/publicatii/RSF_062022.pdf#page=65';
const observations=Object.freeze([
  ['2014',20.7,'year'],
  ['2015',13.5,'year'],
  ['2016',9.6,'year'],
  ['2017',6.4,'year'],
  ['2018',5.0,'year'],
  ['2019',4.1,'year'],
  ['2020',3.8,'year'],
  ['2021',3.4,'year'],
  ['2022-03',3.3,'month']
].map(([period,value,referencePrecision])=>Object.freeze({
  period,value,unit:'percent',
  frequency:referencePrecision==='year'?'annual-chart-point':'monthly-chart-point',
  method:'BNR-ABE-rounded-chart-2022-06',published:'2022-06',
  publicationPrecision:'month',referencePrecision,
  source,precision:'one decimal',
  engineEligible:false,pointInTimeEligible:false,
  note:'Rounded chart label; exact day is not published; not a vintage.'
})));

function validate(){
  const periods=observations.map(x=>x.period);
  if(new Set(periods).size!==periods.length) throw Error('duplicate BNR benchmark period');
  if(observations.some(x=>!Number.isFinite(x.value)||x.value<0||x.value>100||x.engineEligible!==false)) throw Error('invalid BNR benchmark');
  if(observations.slice(0,8).some(x=>!/^[0-9]{4}$/.test(x.period)||x.referencePrecision!=='year')) throw Error('annual benchmark precision overstated');
  if(observations[8].period!=='2022-03'||observations[8].referencePrecision!=='month') throw Error('March 2022 benchmark precision mismatch');
  return {observations:observations.length,first:periods[0],last:periods.at(-1),engineEligible:false};
}
function importBenchmarks({asOf=null}={}){
  return observations.filter(x=>!asOf||x.period<=String(asOf).slice(0,x.referencePrecision==='year'?4:7)).map(x=>({...x}));
}
module.exports={source,observations,validate,importBenchmarks,engineEligible:false,pointInTimeEligible:false};
