'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {parseMonthlyRows}=require('./stress_v55_bnr_monthly_source_check');
test('parses Romanian month labels and exact ABE NPL column only inside table 11.1',()=>{
 const fixture=[
  '11.1. Principalii indicatori de prudențialitate — 57',
  '11.2. Informatii de risc de credit — 59',
  '2024 ian. 0,99 0,56 0,51 9,99 254,07',
  '11.1. Principalii indicatori de prudențialitate',
  'Rata creditelor neperformante potrivit definiției ABR',
  '2025 ian. 0,99 0,56',
  '0,51 2,52 254,07',
  '2025 feb. 0,98 0,55 0,50 2,50 250,00',
  '2025 dec.* 1,20 0,70 0,62 2,69 241,00',
  '2026 oct. 1,29 0,76 0,68 2,91 220,05',
  '11.2. Informatii de risc de credit',
  '11.1. Principalii indicatori de prudențialitate',
  'metodology notes without monthly table rows'
 ].join('\n');
 const rows=parseMonthlyRows(fixture);
 assert.equal(rows.get('2025-01-31'),2.52);
 assert.equal(rows.has('2024-01-31'),false);
 assert.equal(rows.get('2025-02-28'),2.50);
 assert.equal(rows.get('2025-12-31'),2.69);
 assert.equal(rows.get('2026-10-31'),2.91);
});
test('does not silently accept conflicting duplicate month rows',()=>{
 const fixture='11.1. Principalii indicatori de prudențialitate\nRata creditelor neperformante potrivit definiției ABE\n2025 ian. 0,99 0,56 0,51 2,52 254,07\n2025 ian. 0,99 0,56 0,51 2,53 254,07\n11.2. Informatii de risc de credit';
 assert.throws(()=>parseMonthlyRows(fixture),/Conflicting/);
});
