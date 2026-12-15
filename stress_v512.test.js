const test=require('node:test');const assert=require('node:assert/strict');const {inspect}=require('./stress_v512');
test('invalid scores and missing history fail closed',()=>{const r=inspect({result:{score:80,coverage:.5}});assert.equal(r.softwareIntegrity,false);assert.equal(r.publicationReady,false);});
test('valid experimental report remains blocked',()=>{const r=inspect({result:{score:80,coverage:.8},history:{rows:[{date:'2020-01-31',score:null,coverage:.5}]}});assert.equal(r.softwareIntegrity,true);assert.ok(r.blockers.length);assert.equal(r.publicationReady,false);});
