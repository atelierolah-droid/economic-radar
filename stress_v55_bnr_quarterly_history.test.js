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
  // 2014-Q3..Q4 (2) plus 2015-Q1..2020-Q4 (24) = 26 observations.
  assert.equal(q.importHistory({asOf:'2020-Q4'}).length,26);
  assert.equal(q.importHistory({asOf:'2020-Q4'}).at(-1).period,'2020-Q4');
});

test('quarterly observations retain the official source and provisional warning',()=>{
  assert.ok(q.observations.every(o=>o.source===q.source));
  assert.match(q.source,/bnr\\.ro\\/report\\?i=/);
});

test('BNR quarterly values reconcile to same-quarter monthly bulletin endpoints',()=>{
  const monthly=require('./stress_v55_bnr_history').observations;
  const monthlyByPeriod=new Map(monthly.map(o=>[o.period,o]));
  const checked=[];
  for(const row of q.observations){
    const match=row.period.match(/^(\\d{4})-Q([1-4])$/);
    const month=String(Number(match[2])*3).padStart(2,'0');
    const period=match[1]+'-'+month+'-'+new Date(Date.UTC(Number(match[1]),Number(month),0)).getUTCDate();
    const bulletin=monthlyByPeriod.get(period);
    if(!bulletin) continue;
    assert.equal(bulletin.value,row.value,'quarter/month mismatch at '+row.period);
    checked.push(row.period);
  }
  assert.deepEqual(checked,['2025-Q1','2025-Q2','2025-Q3','2025-Q4','2026-Q1','2026-Q2','2026-Q3']);
});
