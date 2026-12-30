'use strict';

// BNR December 2026 Financial Stability Report, chart 3.6, PDF p.87.
// Chart labels transcribed at the precision displayed by BNR. These are
// annual/end-year snapshots, not a monthly series and not eligible for V5.5 scoring.
const source='https://www.bnr.ro/uploads/2026-12-15raportasuprastabilit%C4%83%C8%9Biifinanciare-decembrie2026_documentpdf_545_1797332307.pdf#page=87';
const observations=Object.freeze([
  ['2019-12-31',4.1,2.7],['2020-12-31',3.8,2.6],['2021-12-31',3.4,2.0],
  ['2022-12-31',2.7,1.8],['2023-12-31',2.4,1.8],['2024-12-31',2.5,1.9],
  ['2025-12-31',2.7,1.8],['2026-09-30',2.9,null]
].map(([period,romania,europeanUnion])=>Object.freeze({
  period,romania,europeanUnion,unit:'percent',frequency:'annual-or-latest-snapshot',
  source,published:'2026-12-15',dataAsOf:period,engineEligible:false,
  pointInTimeEligible:false,precision:'one decimal; as displayed in BNR chart'
})));
function validate(){
  if(observations.length!==8) throw new Error('BNR/EU comparator observation count mismatch');
  for(const o of observations){
    if(!/^\\d{4}-\\d{2}-\\d{2}$/.test(o.period)||!Number.isFinite(o.romania)||o.romania<0||o.romania>100) throw new Error('Invalid Romania NPL comparator value');
    if(o.europeanUnion!==null&&(!Number.isFinite(o.europeanUnion)||o.europeanUnion<0||o.europeanUnion>100)) throw new Error('Invalid EU NPL comparator value');
    if(o.unit!=='percent'||o.engineEligible!==false||o.pointInTimeEligible!==false||o.published!=='2026-12-15'||o.source!==source) throw new Error('Comparator provenance or eligibility mismatch');
  }
  if(observations.at(-1).europeanUnion!==null) throw new Error('Do not infer September 2026 EU value from 2025');
  return {observations:observations.length,euComparable:7,engineEligible:false,pointInTimeEligible:false};
}
module.exports={source,observations,validate,engineEligible:false,pointInTimeEligible:false};
