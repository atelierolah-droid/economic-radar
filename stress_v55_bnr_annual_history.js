'use strict';
// Exact annual/quarterly observations transcribed from BNR Financial Stability
// Report, June 2021, Table 2, printed p.11 / PDF p.12.
// They are a distinct low-frequency evidence set: never fill monthly gaps with them.
const source='https://www.bnr.ro/uploads/publicatii/RSF_2021.pdf#page=12';
const observations=Object.freeze([
  ['2016-12-31',9.62],
  ['2017-12-31',6.41],
  ['2018-12-31',4.96],
  ['2019-12-31',4.09],
  ['2020-12-31',3.83],
  ['2021-03-31',3.94]
].map(([period,value])=>Object.freeze({
  period,value,unit:'percent',frequency:period.endsWith('-03-31')?'quarterly':'annual',
  method:'EBA-ABE-RSF-2021-table2',scope:'Romanian legal-person banks',
  publicationPeriod:'2021-06',published:null,downloadDate:null,
  vintageEligible:false,engineEligible:false,source
})));
function importHistory({asOf=null,pointInTime=false}={}){
  return observations.filter(o=>(!asOf||o.period<=asOf)&&!pointInTime).map(o=>({...o}));
}
function validate(){
  const keys=new Set();
  for(const o of observations){
    if(keys.has(o.period))throw new Error('Duplicate annual evidence period');
    keys.add(o.period);
    if(!Number.isFinite(o.value)||o.value<0||o.value>100)throw new Error('Invalid NPL percentage');
    if(o.method!=='EBA-ABE-RSF-2021-table2'||o.engineEligible||o.vintageEligible)throw new Error('Annual evidence eligibility/method mismatch');
  }
  return {observations:observations.length,annual:5,quarterly:1,monthlyCoverageEligible:false};
}
module.exports={source,observations,importHistory,validate,engineEligible:false,monthlyCoverageEligible:false};
