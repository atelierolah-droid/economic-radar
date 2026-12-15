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
