const test=require('node:test');const assert=require('node:assert/strict');const {reconcile,leads}=require('./stress_v5151_onrc_reconciliation');
test('2011 cumulative editions disagree',()=>{const r=reconcile();assert.equal(r[0].monthlySum,13265);assert.equal(r[0].difference,2036);assert.equal(r[1].monthlySum,null);assert.ok(r.every(x=>!x.engineEligible));});
test('secondary leads are not official imports',()=>assert.ok(leads.every(x=>!x.engineEligible)));
