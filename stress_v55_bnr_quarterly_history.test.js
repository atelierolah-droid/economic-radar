'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const q=require('./stress_v55_bnr_quarterly_history');

test('official BNR ABE quarterly series has exact continuous observations',()=>{
  assert.deepEqual(q.validate(),{observations:49,first:'2014-Q3',last:'2026-Q3',frequency:'quarterly',monthlyCoverageEligible:false});
  assert.equal(q.observations[0].value,21.47);
  assert.equal(q.observations.at(-1).value,2.95);
  assert.ok(q.observations.every(o=>o.seriesCode==='IAICT_RCNNABE'&&o.unit==='percent'&&o.provisional===true));
  assert.ok(q.observations.every(o=>o.publicationDate===null&&o.downloadDate===null&&o.releaseVintage===null));
  assert.ok(q.observations.every(o=>o.engineEligible===false));
});

test('quarterly history never masquerades as monthly or point-in-time data',()=>{
  assert.equal(q.monthlyCoverageEligible,false);
  assert.equal(q.importHistory({pointInTime:true,asOf:'2026-Q3'}).length,0);
  assert.equal(q.importHistory({asOf:'2020-Q4'}).length,26);
  assert.equal(q.importHistory({asOf:'2020-Q4'}).at(-1).period,'2020-Q4');
});

test('quarterly observations retain the official source and provisional warning',()=>{
  assert.ok(q.observations.every(o=>o.source===q.source));
  assert.ok(q.source.includes('https://www.bnr.ro/report?i='));
});

test('only same-regime, row-verified recent quarter ends reconcile to monthly bulletins',()=>{
  const monthly=require('./stress_v55_bnr_history').observations;
  const monthlyByPeriod=new Map(monthly.map(o=>[o.period,o]));
  const checked=[];
  for(const row of q.observations.filter(o=>o.period>='2025-Q1')){
    const parts=row.period.split('-Q');
    const month=String(Number(parts[1])*3).padStart(2,'0');
    const period=parts[0]+'-'+month+'-'+new Date(Date.UTC(Number(parts[0]),Number(month),0)).getUTCDate();
    const bulletin=monthlyByPeriod.get(period);
    assert.ok(bulletin,'missing monthly endpoint for '+row.period);
    assert.equal(bulletin.value,row.value,'quarter/month mismatch at '+row.period);
    assert.ok(bulletin.source.includes('bnr.ro/uploads/'),'quarter-end must cite a primary BNR bulletin: '+row.period);
    assert.ok(bulletin.publicationDate||bulletin.published||bulletin.dataAvailableAt,'quarter-end bulletin must retain a documented availability/publication date: '+row.period);
    checked.push(row.period);
  }
  assert.deepEqual(checked,['2025-Q1','2025-Q2','2025-Q3','2025-Q4','2026-Q1','2026-Q2','2026-Q3']);
});

test('legacy 2016 values with unresolved row provenance are not silently spliced into current quarterly history',()=>{
  const monthly=require('./stress_v55_bnr_history').observations;
  const legacy=monthly.find(o=>o.period==='2016-12-31'&&o.method==='EBA-FINREP');
  const current=q.observations.find(o=>o.period==='2016-Q4');
  assert.equal(legacy.value,9.46);
  assert.equal(legacy.sourceStatus,'series-level-reference-not-row-verified');
  assert.equal(current.value,9.62);
  assert.equal(current.engineEligible,false);
  assert.equal(legacy.engineEligible,false);
});

test('quarterly year-end and latest-quarter values agree with the rounded BNR Financial Stability Report chart',()=>{
  // BNR Financial Stability Report, December 2026, chart 3.8:
  // annual NPL rates: 2019 4.1, 2020 3.8, 2021 3.4, 2022 2.7,
  // 2023 2.4, 2024 2.5, 2025 2.7; September 2026 2.9.
  // The chart is rounded to one decimal, so tolerance is 0.051 percentage points.
  const chart=[
    ['2019-Q4',4.1],['2020-Q4',3.8],['2021-Q4',3.4],
    ['2022-Q4',2.7],['2023-Q4',2.4],['2024-Q4',2.5],
    ['2025-Q4',2.7],['2026-Q3',2.9]
  ];
  for(const [period,roundedValue] of chart){
    const row=q.observations.find(o=>o.period===period);
    assert.ok(row,'missing quarterly observation '+period);
    assert.ok(Math.abs(row.value-roundedValue)<=0.051,
      period+' does not reconcile to BNR chart rounding: '+row.value+' vs '+roundedValue);
  }
});

test('BNR June 2022 year-end chart independently reconciles to quarterly year-end values without erasing regime boundaries',()=>{
  const legacy=require('./stress_v55_bnr_legacy_2014_2022');
  const annualYearEnds=legacy.observations.filter(o=>/^\d{4}$/.test(o.period));
  assert.equal(annualYearEnds.length,8);
  for(const old of annualYearEnds){
    const quarter=q.observations.find(o=>o.period===old.period+'-Q4');
    assert.ok(quarter,'missing Q4 comparison for '+old.period);
    assert.ok(Math.abs(quarter.value-old.value)<=0.051,
      old.period+' year-end value differs beyond one-decimal chart rounding');
    // Reconciliation is a rounded cross-publication check only. It does not
    // prove identical definitions, populations or release vintages.
    assert.equal(old.engineEligible,false);
    assert.equal(quarter.engineEligible,false);
    assert.equal(old.pointInTimeEligible,false);
  }
});

test('the 27 pre-series dash cells remain unavailable, never zero-filled or backcast',()=>{
  assert.equal(q.observations.length,49);
  assert.equal(q.observations[0].period,'2014-Q3');
  assert.equal(q.importHistory({asOf:'2014-Q2'}).length,0);
  assert.ok(q.observations.every(o=>o.value>0));
  assert.equal(q.observations.some(o=>o.period<'2014-Q3'),false);
});
