'use strict';
// BNR Financial Stability Report, June 2022, Figure 3.10, printed p.65 / PDF p.65.
// Values are graph labels/readable one-decimal annual and March-2022 points.
// They are a separate rounded snapshot, not monthly observations and not a splice
// into the higher-precision FINREP archive. The report was approved 2022-06-21;
// information cut-off was 2022-05-30. Exact public posting date is not asserted.
const source='https://www.bnr.ro/uploads/publicatii/RSF_062022.pdf#page=65';
const observations=Object.freeze([
  ['2014-12-31',20.7,'annual'],
  ['2015-12-31',13.5,'annual'],
  ['2016-12-31',9.6,'annual'],
  ['2017-12-31',6.4,'annual'],
  ['2018-12-31',5.0,'annual'],
  ['2019-12-31',4.1,'annual'],
  ['2020-12-31',3.8,'annual'],
  ['2021-12-31',3.4,'annual'],
  ['2022-03-31',3.3,'quarterly']
].map(([period,value,frequency])=>Object.freeze({
  period,value,frequency,unit:'percent',precision:'one decimal (published graph)',
  method:'BNR-RSF-2022-Figure-3.10-ABE',scope:'Romanian banking sector',
  dataCutoff:'2022-05-30',reportApproved:'2022-06-21',publicationPeriod:'2022-06',
  publicationDate:null,downloadDate:null,vintageEligible:false,engineEligible:false,
  source,sourceStatus:'official-report-graph-transcribed'
})));
function importHistory({asOf=null,pointInTime=false}={}){
 return observations.filter(o=>(!asOf||o.period<=asOf)&&!pointInTime).map(o=>({...o}));
}
function validate(){
 const keys=new Set();
 for(const o of observations){
  if(keys.has(o.period))throw new Error('Duplicate BNR report snapshot period');
  keys.add(o.period);
  if(!Number.isFinite(o.value)||o.value<0||o.value>100)throw new Error('Invalid BNR NPL percentage');
  if(o.unit!=='percent'||o.method!=='BNR-RSF-2022-Figure-3.10-ABE')throw new Error('Method/unit mismatch');
  if(o.engineEligible||o.vintageEligible||o.publicationDate!==null)throw new Error('Snapshot must remain archival-only without a verified publication vintage');
  if(o.frequency!==(o.period==='2022-03-31'?'quarterly':'annual'))throw new Error('Frequency mismatch');
 }
 return {observations:observations.length,annual:8,quarterly:1,monthlyCoverageEligible:false,engineEligible:false};
}
module.exports={source,observations,importHistory,validate,engineEligible:false,monthlyCoverageEligible:false};
