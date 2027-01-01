'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const a = require('./stress_v57_ancpi_current');

test('validates exact November 2026 ANCPI release and provenance', () => {
  assert.deepEqual(a.validate(), { observations: 3, publicationDate: '2026-12-03', retrievedAt: '2026-12-26' });
});

test('keeps property sales, mortgage registrations and future-goods operations separate', () => {
  assert.equal(a.importHistory({ indicator: 'properties_sold' })[0].value, 45268);
  assert.equal(a.importHistory({ indicator: 'mortgage_registrations' })[0].value, 27790);
  assert.equal(a.importHistory({ indicator: 'future_goods_registration_and_reception' })[0].value, 635);
});

test('preserves only comparisons explicitly stated in the ANCPI release', () => {
  const sales = a.importHistory({ indicator: 'properties_sold' })[0];
  const mortgages = a.importHistory({ indicator: 'mortgage_registrations' })[0];
  assert.deepEqual(sales.comparison, { period: '2025-11', value: 50059, absoluteChange: -4791 });
  assert.deepEqual(mortgages.comparison, { period: '2025-11', absoluteChange: -6043, priorYearValue: null });
});

test('does not expose the observation before its publication date', () => {
  assert.equal(a.importHistory({ asOf: '2026-12-02' }).length, 0);
});

test('does not claim engine eligibility from one monthly release', () => {
  assert.equal(a.engineEligible, false);
  assert.match(a.blocker, /75% coverage proof/);
});
