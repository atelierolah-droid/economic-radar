'use strict';

// ANCPI press-release totals relayed verbatim by AGERPRES.
// These are all-property sales and national mortgage operations, NOT
// the narrower "individual residential units" series and NOT a complete monthly history.
const sourceRecords = Object.freeze([
  Object.freeze({
    period: '2026-10',
    published: '2026-11-10',
    sales: 55687,
    mortgages: 27746,
    source: 'https://agerpres.ro/x/2026/11/10/x--1610661',
    sourceType: 'ANCPI press release republished by AGERPRES'
  }),
  Object.freeze({
    period: '2026-11',
    published: '2026-12-03',
    sales: 45268,
    mortgages: 27790,
    source: 'https://agerpres.ro/comunicate/2026/12/03/comunicat-de-presa---agentia-nationala-de-cadastru-si-publicitate-imobiliara--1618788',
    sourceType: 'ANCPI press release republished by AGERPRES'
  })
]);

const observations = Object.freeze(sourceRecords.flatMap(r => [
  Object.freeze({period:r.period, published:r.published, indicator:'property_sales_all_types', value:r.sales, unit:'transactions', frequency:'monthly', scope:'national', definition:'houses, land and apartments sold; all property types', source:r.source, sourceType:r.sourceType}),
  Object.freeze({period:r.period, published:r.published, indicator:'mortgage_operations', value:r.mortgages, unit:'operations', frequency:'monthly', scope:'national', definition:'national mortgage operations as reported by ANCPI; not restricted to residential units', source:r.source, sourceType:r.sourceType})
]));

function validate() {
  const keys = new Set();
  for (const o of observations) {
    const k = o.period + '|' + o.indicator;
    if (keys.has(k) || !Number.isSafeInteger(o.value) || o.value < 0 ||
        !/^2026-(10|11)$/.test(o.period) || !o.published || !o.source ||
        o.frequency !== 'monthly' || o.scope !== 'national') throw new Error('Invalid ANCPI release observation');
    keys.add(k);
  }
  if (observations.length !== 4) throw new Error('Expected exactly four release observations');
  return {observations:observations.length, periods:2, engineEligible:false};
}

function importHistory({asOf='9999-12-31'}={}) {
  validate();
  return observations.filter(o => o.published <= asOf).map(o => ({...o}));
}

module.exports = {sourceRecords, observations, validate, importHistory, engineEligible:false,
  blocker:'Only October-November 2026 release observations are available here; do not splice into individual-residential-unit series or infer missing July-September values.'};
