const test=require('node:test');const assert=require('node:assert/strict');const {audit}=require('./stress_v514');
test('current coverage alone cannot authorize release',()=>{const r=audit({result:{coverage:.8}});assert.equal(r.gates[0].passed,true);assert.ok(r.blockers.includes('historical_coverage'));assert.equal(r.publicationReady,false);});
