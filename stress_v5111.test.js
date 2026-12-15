const test=require('node:test');const assert=require('node:assert/strict');const {holm,infer}=require('./stress_v5111');
test('Holm monotone and missing tests',()=>{const x=holm([{p:.01},{p:.03},{p:null}]);assert.equal(x[0].adjustedP,.02);assert.equal(x[1].adjustedP,.03);});
test('short sample not tested',()=>{const r=infer([],{}, {windows:{recent:{fixed:{differences:[{lag:0,r:null}]}}}});assert.equal(r.tests[0].p,null);});
