const {test}=require('node:test');const assert=require('node:assert/strict');const {weightedCoverage,anticipativeV32}=require('./stress_v32.js');
test('nominal weights',()=>assert.deepEqual(weightedCoverage([100,0,100,0,0]),{coverage:1,score:37.5}));
test('missing half construction and one domain',()=>assert.deepEqual(weightedCoverage([0,100,null,0,null]),{coverage:.625,score:null}));
test('75 percent threshold and zero',()=>assert.deepEqual(weightedCoverage([0,null,null,0,0]),{coverage:.75,score:0}));
test('invalid values',()=>assert.deepEqual(weightedCoverage([NaN,-1,101,null,undefined]),{coverage:0,score:null}));
test('no dates',()=>assert.equal(anticipativeV32({}, {}, {}).score,null));
