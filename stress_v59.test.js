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

const {momentum,trend}=require('./stress_v5');
const seven=scores=>scores.map((score,i)=>({...rows[i],score}));
test('acceleration needs two positive gains, not a rebound or slower fall',()=>{
 const m=momentum(seven([0,1,2,3,5,7,9]));
 assert.equal(m.acceleratingRise,true);
 assert.equal(m.monthlyPaceChange,1);
 for(const values of [[8,7,6,5,5,6,9],[9,8,7,6,6,5,4],[80,80,80,80,80,80,80],[0,2,4,6,7,8,9]])
  assert.equal(momentum(seven(values)).acceleratingRise,false);
});
test('missing interior data blocks the comparison, duplicate months rejected',()=>{
 const data=seven([0,1,2,3,5,7,9]);
 data[2].coverage=.74;
 assert.equal(momentum(data).change,null);
 data[2]=data[1];
 assert.throws(()=>momentum(data),/Nonconsecutive/);
});
test('common subset cannot bypass gates or include the unfinished month',()=>{
 const {domains}=require('./stress_v4');
 const basket=Object.keys(domains).map(id=>({id,domain:id,weight:domains[id],maxAgeDays:10,source:'test',direction:'high'}));
 const data=basket.map(b=>({...b,observations:rows.filter((r,i)=>!(b.id==='financial'&&i===42)&&!(b.id==='property'&&i===43)).map(r=>({value:r.score,period:r.date,published:r.date}))}));
 const r=trend(data,[],'2003-12-14',basket);
 assert.equal(r.dates.at(-1),'2003-11-30');
 assert.equal(r.reference.all.change,0);
 assert.equal(r.reference.common.change,null);
 assert.equal(r.reference.commonIds.length,4);
});

test('attribution separates changing coverage from matched changes and preserves zeros',()=>{
 const {attribution}=require('./stress_v5');
 const fixed=seven([0,0,0,0,1,2,3]).map(r=>({...r,details:{x:{weight:1,score:r.score,details:[{id:'a',score:2*r.score},{id:'b',score:0}]}}}));
 const all=seven([1,1,1,1,2,4,6]);
 const a=attribution(all,fixed);
 assert.deepEqual(a.contributions.map(x=>x.points),[3,0]);
 assert.equal(a.mix,2);
 assert.equal(a.change,5);
 assert.equal(attribution(all.map(r=>({...r,coverage:.5})),fixed),null);
 fixed[1].details.x.details[0].id='other';
 assert.throws(()=>attribution(all,fixed),/Changed basket/);
});
