'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {registry,parseEurostat,collect}=require('./stress_v41');
const {snapshotReport}=require('./stress_v43_quality');
const {calculate}=require('./stress_v4');

test('2026 Eurostat HICP migration uses ECOICOP v2 without obsolete filters',()=>{
 const s=registry.find(x=>x.id==='inflation');
 assert.equal(s.dataset,'prc_hicp_minr');
 assert.deepEqual(s.filters,{geo:'RO',freq:'M',coicop18:'TOTAL',unit:'RCH_A'});
 assert.equal(Object.hasOwn(s.filters,'coicop'),false);
});
test('new HICP annual percentage data are not interpreted as index values',()=>{
 const j={id:['freq','unit','coicop18','geo','time'],size:[1,1,1,1,3],value:{0:7,1:7.1,2:7.4},dimension:{time:{category:{index:{'2026-08':0,'2026-09':1,'2026-10':2}}}}};
 const rows=parseEurostat(j,'2026-12-14');
 assert.equal(rows.at(-1).period,'2026-10-31');
 assert.equal(rows.at(-1).value,7.4);
 assert.equal(rows.at(-1).published,null);
 assert.equal(rows.at(-1).observedAt,'2026-12-14');
});
test('inflation observation alone does not raise eligible coverage or publish',()=>{
 const inflation={...registry.find(x=>x.id==='inflation'),observations:Array.from({length:48},(_,i)=>({period:new Date(Date.UTC(2022,11+i+1,0)).toISOString().slice(0,10),value:i/10,observedAt:'2026-12-14',published:null}))};
 const empty=registry.filter(x=>x.id!=='inflation').map(x=>({...x,observations:[]}));
 const report=snapshotReport('2026-12-14',[...empty,inflation],calculate);
 assert.equal(report.publicationReady,false);
 assert.equal(report.score,null);
 assert.equal(report.coverage,0);
 assert.equal(report.rawCoverage,0.1/3);
});
