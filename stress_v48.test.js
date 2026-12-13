const test=require('node:test'),a=require('node:assert/strict'),{parsePolicy}=require('./stress_v48');
const h='FREQ,REF_AREA,TIME_PERIOD,OBS_VALUE\n';
test('BIS policy rate monthly, no imputation or invented release',()=>{const r=parsePolicy(h+'M,RO,2026-10,6.5\nM,RO,2026-11,\nM,RO,2026-12,7','2026-12-14');a.equal(r.length,1);a.equal(r[0].value,6.5);a.equal(r[0].published,null)});
test('reject wrong geography and duplicates',()=>{a.throws(()=>parsePolicy(h+'M,DE,2026-10,6','2026-12-14'));a.throws(()=>parsePolicy(h+'M,RO,2026-10,6\nM,RO,2026-10,7','2026-12-14'))});
