const test=require('node:test');
const assert=require('node:assert/strict');
const {recover}=require('./stress_v58');
const {domains}=require('./stress_v4');
const basket=Object.keys(domains).flatMap(domain=>[0,1,2,3].map(i=>({id:domain+i,domain,weight:domains[domain]/4,source:'test fixture',direction:'high',maxAgeDays:90})));
const observations=Array.from({length:40},(_,i)=>{const period=new Date(Date.UTC(2020,i+1,0)).toISOString().slice(0,10);return {period,published:period,value:i};});
test('omitted series preserve nominal weight and domain gates',()=>{
 const full=basket.map(s=>({...s,observations}));
 const a=recover(basket,full,'2023-04-30');
 assert.ok(Math.abs(a.eligibleCoverage-1)<1e-10);
 const b=recover(basket,full.filter(s=>!['financial0','financial1'].includes(s.id)),'2023-04-30');
 assert.ok(Math.abs(b.nominalCoverage-.875)<1e-10);
 assert.ok(Math.abs(b.eligibleCoverage-.75)<1e-10);
 assert.equal(b.missing.length,2);
 assert.equal(b.publicationReady,false);
 const c=recover(basket,[],'2023-04-30');
 assert.equal(c.result.score,null);
 assert.ok(Math.abs(c.nominalCoverage)<1e-10);
});

const {sensitivity}=require('./stress_v58');
const end='2023-04-30';
const fixed=basket.map(s=>({...s,observations}));
test('zero stress is an eligible observation; removing it changes the aggregate',()=>{
 const inputs=fixed.map(s=>s.id==='companies0'?{...s,observations:observations.map(o=>({...o,value:-o.value}))}:s);
 const before=JSON.stringify(inputs);
 const report=sensitivity(basket,inputs,end);
 assert.equal(report.status,'coverage_stable');
 assert.equal(report.trials.length,24);
 assert.ok(Math.abs(report.baselineScore-95)<1e-9);
 assert.ok(Math.abs(report.trials.find(t=>t.id==='companies0').delta-5)<1e-9);
 assert.ok(Math.abs(report.maxAbsoluteDelta-5)<1e-9);
 assert.equal(JSON.stringify(inputs),before);
 assert.equal(report.publicationReady,false);
});
test('a series removal can exclude a whole domain',()=>{
 const report=sensitivity(basket,fixed.slice(1),end);
 const trial=report.trials.find(t=>t.id==='financial1');
 assert.equal(trial.domainLost,true);
 assert.ok(Math.abs(trial.coverage-.75)<1e-9);
 assert.ok(Math.abs(trial.score-100)<1e-9);
});
test('lost coverage at threshold never becomes zero stress',()=>{
 const report=sensitivity(basket,fixed.slice(2),end);
 assert.equal(report.status,'coverage_sensitive');
 assert.equal(report.criticalIds.length,20);
 assert.equal(report.maxAbsoluteDelta,null);
 assert.ok(report.trials.every(t=>t.score===null&&t.delta===null&&!t.id.startsWith('financial')));
});
test('insufficient data has no interpretable sensitivity or invented critical IDs',()=>{
 const report=sensitivity(basket,[],end);
 assert.equal(report.status,'insufficient_data');
 assert.deepEqual(report.criticalIds,[]);
 assert.equal(report.baselineScore,null);
 assert.equal(report.maxAbsoluteDelta,null);
});

test('fixed nominal basket rejects inferred equal weights',()=>{
 const invalid=basket.map(({weight,...s})=>s);
 assert.throws(()=>recover(invalid,[],end),/explicit positive nominal weight/);
});
