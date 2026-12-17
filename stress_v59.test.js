const test=require('node:test');
const assert=require('node:assert/strict');
const {calibrate}=require('./stress_v59');
const rows=Array.from({length:48},(_,i)=>({date:new Date(Date.UTC(2000,i+1,0)).toISOString().slice(0,10),score:i,coverage:1}));
const opts={trainEnd:'2002-12-31',validationEnd:'2003-12-31'};
test('future scores cannot affect training thresholds',()=>{
 const a=calibrate(rows,opts),b=calibrate(rows.map(r=>r.date>opts.trainEnd?{...r,score:100}:r),opts);
 assert.deepEqual(a.thresholds,b.thresholds);assert.equal(a.eligibleTrainingMonths,36);assert.equal(a.thresholds[.9],32);
});
test('coverage failure blocks calibration',()=>{
 assert.equal(calibrate(rows.map((r,i)=>i===0?{...r,coverage:.74}:r),opts).thresholds,null);
});

const {rolling36}=require('./stress_v59');
test('36 completed months establish a threshold but no holdout',()=>{
 const r=rolling36(rows,'2003-01-15');
 assert.equal(r.reference.checks.length,0);
 assert.equal(r.reference.next.target,'2003-01-31');
 assert.equal(r.reference.next.thresholds[.9],32);
 assert.equal(r.delayed.next,null);
 assert.equal(r.publicationReady,false);
});
test('rolling thresholds never use target month or later scores',()=>{
 const a=rolling36(rows,'2003-12-31').reference;
 const b=rolling36(rows.map(r=>r.date>opts.trainEnd?{...r,score:0}:r).reverse(),'2003-12-31').reference;
 assert.equal(a.checks.length,12);
 assert.deepEqual(a.checks[0].thresholds,b.checks[0].thresholds);
 assert.equal(a.checks[0].above90,true);
 assert.equal(b.checks[0].above90,false);
 assert.equal(a.checks[11].thresholds[.9],43);
});
test('gaps, partial months, inadequate coverage and duplicate months',()=>{
 for(const bad of [rows.filter((r,i)=>i!==20),rows.map((r,i)=>i===20?{...r,coverage:.74}:r),rows.map((r,i)=>i===20?{...r,date:'2001-09-11'}:r)]){
  const r=rolling36(bad,opts.validationEnd);
  assert.equal(r.reference.next,null);
  assert.equal(r.reference.checks.length,0);
 }
 assert.throws(()=>rolling36([...rows,{...rows[0],date:'2000-01-15'}],opts.validationEnd),/Duplicate month/);
 assert.equal(rolling36(rows.slice(0,36),opts.validationEnd).reference.next,null);
});
test('30 day scenario is calibrated independently and accepts zero scores',()=>{
 const r=rolling36(rows.map(x=>({...x,delayed:0,delayedCoverage:.75})),opts.validationEnd);
 assert.equal(r.delayed.next.thresholds[.9],0);
 assert.equal(r.delayed.checks.length,12);
});
