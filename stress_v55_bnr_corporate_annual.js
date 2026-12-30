'use strict';

// Historical annual NPL ratio for private non-financial companies.
// Values transcribed from the BNR Economic@BNR report published 2026-06-25,
// Chapter VI, chart "Non-performing loan ratio of private non-financial companies".
// This is a distinct portfolio scope from the banking-system ABE NPL series.
const source='https://www.bnr.ro/uploads/2026-06-25sustenabilitateafinanciar%C4%83%2Caldoileastudiudinproiectuleconomic%40bnr_documentpdf_545_1782365935.pdf#page=170';
const observations=Object.freeze([
  ['2015',26.4],['2016',19.4],['2017',12.3],['2018',8.5],['2019',7.2],
  ['2020',6.7],['2021',5.7],['2022',4.3],['2023',3.7],['2024',4.1],['2025',5.7]
].map(([year,value])=>Object.freeze({
  period:year,
  value,
  unit:'percent',
  frequency:'annual',
  scope:'private non-financial companies',
  method:'BNR chart transcription; methodology not asserted identical to ABE banking-system ratio',
  published:'2026-06-25',
  dataAvailableAt:'2026-06-25',
  downloadDate:null,
  source,
  engineEligible:false,
  pointInTimeEligible:false
})));
function validate(){
  if(observations.length!==11) throw new Error('BNR corporate annual NPL series must contain 11 published years');
  const years=observations.map(o=>o.period);
  if(new Set(years).size!==11||years[0]!=='2015'||years[10]!=='2025') throw new Error('BNR corporate annual NPL period coverage mismatch');
  for(const o of observations){
    if(!/^20\\d{2}$/.test(o.period)||!Number.isFinite(o.value)||o.value<0||o.value>100) throw new Error('Invalid BNR corporate annual NPL observation');
    if(o.unit!=='percent'||o.frequency!=='annual'||o.scope!=='private non-financial companies'||o.engineEligible!==false||o.pointInTimeEligible!==false) throw new Error('BNR corporate annual NPL scope/eligibility mismatch');
    if(o.published!=='2026-06-25'||o.dataAvailableAt!=='2026-06-25'||o.source!==source) throw new Error('BNR corporate annual NPL provenance mismatch');
  }
  return {observations:observations.length,first:years[0],last:years[10],engineEligible:false,pointInTimeEligible:false};
}
module.exports={source,observations,validate};
