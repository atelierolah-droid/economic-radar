'use strict';

// Official BNR interactive-database export: aggregate credit-institution indicators.
// Series code IAICT_RCNNABE. Values are quarterly percentages; "-" cells are omitted,
// never interpolated. The BNR page marks the observations provisional/revisable.
// Observation dates are quarter-end; publication vintages and download timestamps
// are not exposed by this report and therefore remain null.
const source = 'https://www.bnr.ro/report?i=eNrzdPR0DokPcvbzc3Ry1QEAHoQD7w';
const seriesCode = 'IAICT_RCNNABE';
const values = Object.freeze([
  ['2014-Q3',21.47],['2014-Q4',20.71],
  ['2015-Q1',20.20],['2015-Q2',16.20],['2015-Q3',15.73],['2015-Q4',13.51],
  ['2016-Q1',13.52],['2016-Q2',11.30],['2016-Q3',10.00],['2016-Q4',9.62],
  ['2017-Q1',9.36],['2017-Q2',8.32],['2017-Q3',7.96],['2017-Q4',6.41],
  ['2018-Q1',6.16],['2018-Q2',5.71],['2018-Q3',5.56],['2018-Q4',4.96],
  ['2019-Q1',4.90],['2019-Q2',4.74],['2019-Q3',4.58],['2019-Q4',4.09],
  ['2020-Q1',3.94],['2020-Q2',4.38],['2020-Q3',4.06],['2020-Q4',3.83],
  ['2021-Q1',3.94],['2021-Q2',3.78],['2021-Q3',3.65],['2021-Q4',3.35],
  ['2022-Q1',3.31],['2022-Q2',3.01],['2022-Q3',2.82],['2022-Q4',2.65],
  ['2023-Q1',2.73],['2023-Q2',2.65],['2023-Q3',2.61],['2023-Q4',2.37],
  ['2024-Q1',2.41],['2024-Q2',2.49],['2024-Q3',2.54],['2024-Q4',2.48],
  ['2025-Q1',2.53],['2025-Q2',2.81],['2025-Q3',2.87],['2025-Q4',2.71],
  ['2026-Q1',2.83],['2026-Q2',2.89],['2026-Q3',2.95]
]);
const observations = Object.freeze(values.map(([period,value]) => Object.freeze({
  period, value, unit:'percent', frequency:'quarterly',
  method:'EBA-ABE-aggregate-credit-institutions',
  seriesCode, source, provisional:true,
  publicationDate:null, downloadDate:null, releaseVintage:null,
  engineEligible:false, monthlyCoverageEligible:false
})));
function importHistory({asOf=null,pointInTime=false}={}) {
  const rows = observations.filter(o => !asOf || o.period <= asOf);
  // No vintage is supplied by the BNR report endpoint: a point-in-time query
  // must return no rows rather than leak the latest revised history backwards.
  if (pointInTime) return [];
  return rows.map(o => ({...o}));
}
function validate() {
  const periods = observations.map(o => o.period);
  const unique = new Set(periods);
  if (unique.size !== observations.length) throw new Error('Duplicate quarterly period');
  for (let i=1;i<periods.length;i++) {
    const [py,pq] = periods[i-1].split('-Q').map(Number);
    const [y,q] = periods[i].split('-Q').map(Number);
    const expected = pq===4 ? [py+1,1] : [py,pq+1];
    if (y!==expected[0] || q!==expected[1]) throw new Error('Quarterly gap or order error');
  }
  if (observations.some(o => !Number.isFinite(o.value) || o.value<0 || o.value>100)) throw new Error('Invalid percentage');
  return {observations:observations.length,first:periods[0],last:periods.at(-1),frequency:'quarterly',monthlyCoverageEligible:false};
}
module.exports = {source,seriesCode,observations,importHistory,validate,monthlyCoverageEligible:false};
