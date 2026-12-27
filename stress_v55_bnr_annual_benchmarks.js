'use strict';

// BNR Financial Stability Report, June 2022, Figure 3.10, printed page 64.
// Annual labels have year precision; March 2022 has month precision.
// All points became publicly observable in the June 2022 report. The exact
// publication day is not captured, so an as-of date in June 2022 is excluded.
// These rounded chart benchmarks are not monthly observations or PIT vintages.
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
  note:'Rounded chart label; exact observation day and publication day are not published.'
})));

function validate(){
  const periods=observations.map(x=>x.period);
  if(new Set(periods).size!==periods.length) throw Error('duplicate BNR benchmark period');
  if(observations.some(x=>!Number.isFinite(x.value)||x.value<0||x.value>100||x.engineEligible!==false)) throw Error('invalid BNR benchmark');
  if(observations.slice(0,8).some(x=>!/^[0-9]{4}$/.test(x.period)||x.referencePrecision!=='year')) throw Error('annual benchmark precision overstated');
  if(observations[8].period!=='2022-03'||observations[8].referencePrecision!=='month') throw Error('March 2022 benchmark precision mismatch');
  if(observations.some(x=>x.published!=='2022-06'||x.pointInTimeEligible!==false)) throw Error('publication/PIT metadata mismatch');
  return {observations:observations.length,first:periods[0],last:periods.at(-1),engineEligible:false};
}
function importBenchmarks({asOf=null}={}){
  // Conservative publication gate: month-level publication metadata cannot
  // establish availability during June itself; expose only from July 2022.
  if(asOf && String(asOf).slice(0,7)<= '2022-06') return [];
  return observations.map(x=>({...x}));
}
module.exports={source,observations,validate,importBenchmarks,engineEligible:false,pointInTimeEligible:false};
