'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const data = require('./stress_v57_ancpi_monthly_official_release_2026');

test('ANCPI October-November 2026 release totals retain distinct all-property scope and publication vintage', () => {
  const result = data.validate();
  assert.equal(result.observations, 4);
  assert.equal(result.periods, 2);
  assert.equal(result.engineEligible, false);
  const sales = data.observations.filter(o => o.indicator === 'property_sales_all_types');
  const mortgages = data.observations.filter(o => o.indicator === 'mortgage_operations');
  assert.deepEqual(sales.map(o => [o.period,o.value,o.published]), [
    ['2026-10',55687,'2026-11-10'], ['2026-11',45268,'2026-12-03']
  ]);
  assert.deepEqual(mortgages.map(o => [o.period,o.value,o.published]), [
    ['2026-10',27746,'2026-11-10'], ['2026-11',27790,'2026-12-03']
  ]);
  assert.ok(sales.every(o => o.definition.includes('all property types')));
  assert.ok(mortgages.every(o => o.unit === 'operations'));
});

test('point-in-time import uses publication date, not reference month', () => {
  assert.equal(data.importHistory({asOf:'2026-11-09'}).length, 0);
  assert.equal(data.importHistory({asOf:'2026-11-10'}).length, 2);
  assert.equal(data.importHistory({asOf:'2026-12-02'}).length, 2);
  assert.equal(data.importHistory({asOf:'2026-12-03'}).length, 4);
});

test('short ANCPI release window is explicitly ineligible for engine and cannot fill outage months', () => {
  assert.equal(data.engineEligible, false);
  assert.match(data.blocker, /do not splice/);
  assert.deepEqual(data.importHistory().map(o => o.period), ['2026-10','2026-10','2026-11','2026-11']);
});
