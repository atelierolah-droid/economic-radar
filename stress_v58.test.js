const test=require('node:test');
const assert=require('node:assert/strict');
const {recover}=require('./stress_v58');
const {domains}=require('./stress_v4');
const basket=Object.keys(domains).flatMap(domain=>[0,1,2,3].map(i=>({id:domain+i,domain,source:'test fixture',direction:'high',maxAgeDays:90})));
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
