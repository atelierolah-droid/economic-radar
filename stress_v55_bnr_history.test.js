'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {observations,importHistory,importMonthlyHistory,monthlyCoverageEligible}=require('./stress_v55_bnr_history');
test('archive values and unique methodology-period keys',()=>{
 const keys=new Set();
 for(const o of observations){
  assert.match(o.period,/^\d{4}-\d{2}-\d{2}$/);
  assert.ok(Number.isFinite(o.value)&&o.value>=0&&o.value<=100);
  assert.equal(o.unit,'percent');
  assert.match(o.source,/^https:\/\//);
  const k=o.method+'|'+o.period;
  assert.ok(!keys.has(k),k);keys.add(k);
 }
});
test('unknown vintage excluded and no methodology mixing',()=>{
 for(const method of new Set(observations.map(o=>o.method))){
  assert.ok(importHistory(method).every(o=>o.method===method));
  if(!['EBA-FINREP-2024-bulletin','EBA-FINREP-2025-3117'].includes(method)) assert.equal(importHistory(method,{pointInTime:true,asOf:'2026-12-15'}).length,0);
  else assert.ok(importHistory(method,{pointInTime:true,asOf:'2026-12-15'}).every(o=>(o.published||o.dataAvailableAt)<='2026-12-15'));
  assert.ok(importHistory(method,{asOf:'2016-01-01'}).every(o=>o.period<='2016-01-01'));
 }
 assert.throws(()=>importHistory('all'));
 assert.equal(monthlyCoverageEligible,false);
});
test('December 2010 official national NPL remains archival only',()=>{
 const o=importHistory('BNR-standard').find(x=>x.period==='2010-12-31');
 assert.equal(o.value,11.9); assert.equal(o.engineEligible,false); assert.equal(o.published,null); assert.match(o.source,/#page=81$/);
 assert.equal(importHistory('BNR-standard',{pointInTime:true,asOf:'2026-12-17'}).some(x=>x.period===o.period),false);
});
test('BNR 2026 monthly ABE series is sourced, dated and method-separated',()=>{
 const rows=importHistory('EBA-FINREP-2025-3117');
 assert.equal(rows.length,22);
 assert.equal(rows[0].period,'2025-01-31');
 assert.equal(rows[0].value,2.52);
 assert.equal(rows[0].dataAvailableAt,'2025-09-23');
 assert.equal(rows[0].published,null);
 assert.equal(rows.at(-1).period,'2026-10-31');
 assert.equal(rows.at(-1).value,2.91);
 const latest=rows.filter(o=>o.source.includes('2026-12-08buletinlunarnr.102026'));
 assert.equal(latest.length,13);
 assert.ok(latest.every(o=>o.source.endsWith('#page=46')));
 assert.ok(require('./stress_v55_bnr_history').methodology.source.endsWith('#page=46'));
 for(let i=1;i<rows.length;i++){
  const [year,month]=rows[i-1].period.split('-').map(Number);
  const nextMonthEnd=new Date(Date.UTC(year,month+1,0)).toISOString().slice(0,10);
  assert.equal(rows[i].period,nextMonthEnd);
 }
 assert.ok(rows.every(o=>o.engineEligible===false));
 assert.ok(latest.every(o=>o.published==='2026-12-08'));
 assert.ok(rows.slice(0,9).every(o=>o.published===null&&o.publicationDate===null&&o.downloadDate===null));
 assert.ok(rows.every(o=>o.provisionalStatus==='not_individually_identified_in_bulletin'));
 assert.ok(rows.every(o=>!Object.hasOwn(o,'provisional')));
 assert.equal(importHistory('EBA-FINREP-2025-3117',{pointInTime:true,asOf:'2026-12-07'}).length,9);
 assert.equal(importHistory('EBA-FINREP-2025-3117',{pointInTime:true,asOf:'2025-09-22'}).length,0);
 assert.equal(importHistory('EBA-FINREP-2025-3117',{pointInTime:true,asOf:'2025-09-23'}).length,1);
 assert.equal(importHistory('EBA-FINREP-2025-3117',{pointInTime:true,asOf:'2026-12-07'}).length,9);
 assert.equal(importHistory('EBA-FINREP-2025-3117',{pointInTime:true,asOf:'2026-12-08'}).length,22);
});
test('BNR NPL definition and reporting-framework breaks are explicit',()=>{
 const {methodology}=require('./stress_v55_bnr_history');
 assert.equal(methodology.scope,'Romanian legal-person banks');
 assert.match(methodology.numerator,/F18\.00.*column 60/);
 assert.match(methodology.denominator,/F18\.00.*column 10/);
 assert.deepEqual(methodology.breaks.map(x=>x.effective),['2012-01','2014-03','2014-05','2014-09','2015-06','2018-01','2021-06-28','2025-01-01','2025-06-28']);
 const expansion=methodology.breaks.find(x=>x.effective==='2014-03');
 const national=methodology.breaks.find(x=>x.effective==='2014-05');
 const eba=methodology.breaks.find(x=>x.effective==='2014-09');
 const finrep=methodology.breaks.find(x=>x.effective==='2015-06');
 assert.match(expansion.detail,/internal-ratings models/);
 assert.match(national.detail,/BNR 16\/2012/);
 assert.match(eba.detail,/EBA technical standard/);
 assert.match(eba.detail,/more than 90 days past due/);
 assert.match(finrep.detail,/cash balances at central banks/);
 assert.match(finrep.detail,/demand deposits/);
 const jan2025=methodology.breaks.find(x=>x.effective==='2025-01-01');
 const jun2025=methodology.breaks.find(x=>x.effective==='2025-06-28');
 assert.match(jan2025.kind,/partial cessation.*carve-outs/i);
 assert.match(jan2025.detail,/2024R3117|2024\/3117|202403117/);
 assert.match(jun2025.detail,/applies from 28 June 2025/);
 assert.match(jun2025.detail,/2024R3117|2024\/3117|202403117/);
 assert.equal(methodology.published,'2026-12-08');
 assert.equal(methodology.publicationDate,'2026-12-08');
 assert.equal(methodology.dataAsOf,'2026-10-31');
 assert.equal(methodology.downloadDate,null);
 assert.equal(methodology.definitionReference,'CRR Article 47a(3), as cited in BNR Monthly Bulletin October 2026, table 11.1 footnote 4');
 assert.deepEqual(methodology.legalBasis,['BNR Order 9/2017','BNR Order 10/2017','CRR Article 47a(3)']);
 assert.equal(methodology.seasonalAdjustment,'not-seasonally-adjusted; month-end prudential stock ratio');
 assert.equal(methodology.referenceTable,'BNR Monthly Bulletin October 2026, table 11.1, printed page 56 / PDF page 46');
});
test('December 2026 BNR publications are reconciled by precision and scope, not overwritten',()=>{
 const {methodology}=require('./stress_v55_bnr_history');
 const p=methodology.publicationComparisons;
 assert.equal(p.length,5);
 const monthly=p.find(x=>x.published==='2026-12-08');
 const summary=p.find(x=>x.published==='2026-12-15'&&x.role.includes('rounded'));
 const corporate=p.find(x=>x.scope==='non-financial corporations, aggregate');
 assert.equal(monthly.dataAsOf,'2026-09-30');
 assert.equal(monthly.value,2.95);
 assert.equal(summary.value,2.9);
 assert.equal(summary.precision,'one decimal');
 assert.equal(corporate.value,5.8);
 assert.equal(corporate.scope,'non-financial corporations, aggregate');
 assert.notEqual(corporate.value,monthly.value);
 const large=p.find(x=>x.scope==='large corporations');
 const sme=p.find(x=>x.scope==='small and medium-sized enterprises');
 assert.equal(large.value,4.6);
 assert.equal(sme.value,6.3);
 assert.equal(large.dataAsOf,'2026-09-30');
 assert.equal(sme.dataAsOf,'2026-09-30');
 assert.match(large.source,/#page=54$/);
 assert.match(sme.source,/#page=54$/);
 assert.notEqual(large.scope,corporate.scope);
 assert.notEqual(sme.scope,corporate.scope);
 assert.match(monthly.source,/2026-12-08/);
 assert.match(summary.source,/2026-12-15/);
 assert.match(corporate.source,/2026-12-15/);
});
test('exact June 2021 BNR annual/quarterly evidence stays separate and non-monthly',()=>{
 const a=require('./stress_v55_bnr_annual_history');
 assert.deepEqual(a.validate(),{observations:6,annual:5,quarterly:1,monthlyCoverageEligible:false});
 assert.deepEqual(a.observations.map(o=>o.value),[9.62,6.41,4.96,4.09,3.83,3.94]);
 assert.equal(a.observations[0].period,'2016-12-31');
 assert.equal(a.observations.at(-1).period,'2021-03-31');
 assert.ok(a.observations.every(o=>o.published===null&&o.vintageEligible===false&&o.engineEligible===false));
 assert.equal(a.importHistory({pointInTime:true}).length,0);
 assert.equal(a.monthlyCoverageEligible,false);
});

test('all 13 monthly ABE observations match the official October 2026 bulletin table 11.1',()=>{
 const rows=importHistory('EBA-FINREP-2025-3117').filter(o=>o.source.includes('2026-12-08buletinlunarnr.102026'));
 assert.deepEqual(rows.map(o=>[o.period,o.value]),[
  ['2025-10-31',2.90],['2025-11-30',2.72],['2025-12-31',2.71],
  ['2026-01-31',2.72],['2026-02-28',2.74],['2026-03-31',2.83],
  ['2026-04-30',2.84],['2026-05-31',2.92],['2026-06-30',2.89],
  ['2026-07-31',2.92],['2026-08-31',2.89],['2026-09-30',2.95],
  ['2026-10-31',2.91]
 ]);
 assert.ok(rows.every(o=>o.publicationDate==='2026-12-08'&&o.downloadDate===null));
});

test('BNR bulletin-wide provisional disclaimer is not misapplied to every NPL row',()=>{
 const rows=importHistory('EBA-FINREP-2025-3117');
 assert.ok(rows.every(o=>o.provisionalStatus==='not_individually_identified_in_bulletin'));
 assert.ok(rows.every(o=>!Object.hasOwn(o,'provisional')));
});


test('official November 2024 bulletin recovers six exact missing monthly ABE observations without inventing publication vintages',()=>{
 const rows=importHistory('EBA-FINREP-2024-bulletin');
 const recovered=rows.filter(o=>['2024-06-30','2024-07-31','2024-08-31','2024-09-30','2024-10-31','2024-11-30'].includes(o.period));
 assert.deepEqual(recovered.map(o=>[o.period,o.value]),[
  ['2024-06-30',2.49],['2024-07-31',2.55],['2024-08-31',2.56],
  ['2024-09-30',2.54],['2024-10-31',2.45],['2024-11-30',2.41]
 ]);
 assert.ok(recovered.every(o=>o.published===null&&o.source.includes('2024-11buletinlunar')));
 assert.ok(recovered.every(o=>o.source.endsWith('#page=59')));
 assert.ok(recovered.every(o=>o.engineEligible!==true));
 assert.equal(monthlyCoverageEligible,false);
});

test('legacy BNR observations with inherited series URLs are explicitly not row-verified',()=>{
 const rows=observations.filter(o=>['BNR-standard','BNR-national','EBA-FINREP-pre-2015-06','EBA-FINREP'].includes(o.method)&&o.period>='2013-01-01'&&o.period<='2017-12-31');
 assert.ok(rows.length>0);
 assert.ok(rows.every(o=>o.sourceStatus==='series-level-reference-not-row-verified'));
 assert.ok(rows.every(o=>o.engineEligible===false));
 assert.ok(rows.every(o=>o.published===null));
});


test('BNR historical source audit links printed table page 56 to PDF page 46',()=>{
 const fs=require('node:fs');
 const audit=fs.readFileSync('docs/bnr-npl-historical-source-audit.md','utf8');
 assert.match(audit,/printed page 56, which is PDF page 46/);
 assert.match(audit,/1796733546\.pdf#page=46/);
 assert.doesNotMatch(audit,/1796733546\.pdf#page=56/);
});


test('37 consecutive BNR monthly ABE observations are recovered without inventing vintages',()=>{
 const rows=importMonthlyHistory();
 assert.equal(rows.length,37);
 assert.equal(rows[0].period,'2023-10-31');
 assert.equal(rows.at(-1).period,'2026-10-31');
 assert.ok(rows.every(o=>o.frequency==='monthly'&&o.engineEligible===false));
 for(let i=1;i<rows.length;i++){
  const [year,month]=rows[i-1].period.split('-').map(Number);
  const expected=new Date(Date.UTC(year,month+1,0)).toISOString().slice(0,10);
  assert.equal(rows[i].period,expected);
 }
 assert.equal(monthlyCoverageEligible,false);
 assert.equal(require('./stress_v55_bnr_history').pointInTimeEligible,false);
 assert.equal(require('./stress_v55_bnr_history').engineEligible,false);
 const mod=require('./stress_v55_bnr_history');
 assert.match(mod.blocker,/37 observations/);
 assert.equal(mod.methodology.monthlySeries.observations,rows.length);
 assert.equal(mod.methodology.monthlySeries.consecutiveMonths,rows.length);
 assert.equal(importMonthlyHistory({pointInTime:true,asOf:'2024-12-26'}).length,0);
 assert.equal(importMonthlyHistory({pointInTime:true,asOf:'2024-12-27'}).length,1);
 assert.equal(importMonthlyHistory({pointInTime:true,asOf:'2026-12-07'}).length,24);
 assert.equal(importMonthlyHistory({pointInTime:true,asOf:'2026-12-08'}).length,37);
});
test('BNR monthly backfill preserves source-specific data availability and revisions',()=>{
 const rows=importMonthlyHistory();
 const jan23=rows.find(o=>o.period==='2023-10-31');
 const jan25=rows.find(o=>o.period==='2025-01-31');
 const feb25=rows.find(o=>o.period==='2025-02-28');
 const may25=rows.find(o=>o.period==='2025-05-31');
 const jun25=rows.find(o=>o.period==='2025-06-30');
 const jul25=rows.find(o=>o.period==='2025-07-31');
 assert.equal(jan23.value,2.47);
 assert.equal(jan23.dataAvailableAt,'2024-12-27');
 assert.equal(jan25.value,2.52);
 assert.equal(jan25.dataAvailableAt,'2025-09-23');
 assert.equal(feb25.value,2.50);
 assert.equal(feb25.dataAvailableAt,'2026-04-27');
 assert.equal(may25.value,2.66);
 assert.equal(may25.dataAvailableAt,'2026-07-23');
 assert.equal(jun25.value,2.81);
 assert.equal(jun25.dataAvailableAt,'2026-08-06');
 assert.equal(jul25.value,2.84);
 assert.equal(jul25.dataAvailableAt,'2026-09-07');
 const revisions=require('./stress_v55_bnr_history').methodology.revisionHistory;
 assert.equal(revisions.length,5);
 assert.deepEqual(revisions.map(x=>[x.period,x.from,x.to]),[
  ['2024-12-31',2.46,2.48],['2025-01-31',2.50,2.52],
  ['2025-12-31',2.69,2.71],['2026-01-31',2.71,2.72],['2026-02-28',2.73,2.74]
 ]);
});

test('official October 2026 table 11.1 perimeter is Romanian legal-person banks only',()=>{
 const {methodology,importHistory}=require('./stress_v55_bnr_history');
 assert.equal(methodology.scope,'Romanian legal-person banks');
 assert.match(methodology.scope,/legal-person banks/);
 const latest=importHistory('EBA-FINREP-2025-3117').filter(o=>o.period>='2026-09-01');
 assert.deepEqual(latest.map(o=>[o.period,o.value]),[
  ['2026-09-30',2.95],['2026-10-31',2.91]
 ]);
 assert.ok(latest.every(o=>o.source.includes('2026-12-08buletinlunarnr.102026')));
 assert.ok(latest.every(o=>o.engineEligible===false));
});
