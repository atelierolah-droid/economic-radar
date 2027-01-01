'use strict';

// ANCPI November 2026 release. These are three distinct administrative
// counts; none is a price, mortgage-credit flow, or unique-buyer count.
const publicationDate = '2026-12-03';
const retrievedAt = '2026-12-26';
const source = 'https://agerpres.ro/comunicate/2026/12/03/comunicat-de-presa---agentia-nationala-de-cadastru-si-publicitate-imobiliara--1618788';

const observations = Object.freeze([
  Object.freeze({ period: '2026-11', indicator: 'properties_sold', value: 45268, unit: 'property_count', scope: 'national', frequency: 'monthly', seasonalAdjustment: 'not_stated', comparison: Object.freeze({ period: '2025-11', value: 50059, absoluteChange: -4791 }), publicationDate, retrievedAt, source }),
  Object.freeze({ period: '2026-11', indicator: 'mortgage_registrations', value: 27790, unit: 'registration_operation_count', scope: 'national', frequency: 'monthly', seasonalAdjustment: 'not_stated', comparison: Object.freeze({ period: '2025-11', absoluteChange: -6043, priorYearValue: null }), publicationDate, retrievedAt, source }),
  Object.freeze({ period: '2026-11', indicator: 'future_goods_registration_and_reception', value: 635, unit: 'registration_operation_count', scope: 'national', frequency: 'monthly', seasonalAdjustment: 'not_stated', publicationDate, retrievedAt, source })
]);

function validate() {
  const keys = new Set();
  for (const o of observations) {
    const key = o.period + '|' + o.indicator;
    if (keys.has(key)) throw new Error('Duplicate ANCPI period/indicator');
    keys.add(key);
    if (!Number.isSafeInteger(o.value) || o.value < 0) throw new Error('Invalid count');
    if (o.period !== '2026-11' || o.publicationDate !== publicationDate || o.retrievedAt !== retrievedAt) throw new Error('Invalid provenance dates');
    if (!o.source || !o.unit || o.scope !== 'national') throw new Error('Missing provenance or unit');
  }
  if (observations.find(o => o.indicator === 'properties_sold').value !== 45268) throw new Error('Sales count mismatch');
  if (observations.find(o => o.indicator === 'mortgage_registrations').value !== 27790) throw new Error('Mortgage count mismatch');
  if (observations.find(o => o.indicator === 'future_goods_registration_and_reception').value !== 635) throw new Error('Future-goods count mismatch');
  return { observations: keys.size, publicationDate, retrievedAt };
}

function importHistory({ asOf = '9999-12-31', indicator = null } = {}) {
  validate();
  return observations
    .filter(o => o.publicationDate <= asOf && (!indicator || o.indicator === indicator))
    .map(o => ({ ...o }));
}

module.exports = { observations, validate, importHistory, engineEligible: false,
  blocker: 'Single monthly release only; no reconciled history, vintage series, seasonal adjustment, or 75% coverage proof' };
