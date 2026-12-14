'use strict';
const test=require('node:test'),a=require('node:assert/strict');
const {parseFred,parseBanks,banks,markets,banking,combine,time,rank,series,observation}=require('./stress_v6');
const {preEvents,evaluate}=require('./stress_v6_report');
const today=time('2026-12-14');
test('FRED missing distinct from zero, identity and duplicate guards',()=>{
 const h='observation_date,VIXCLS\n';
 a.equal(parseFred('VIXCLS',h+'2026-12-12,\n2026-12-13,0')[0].v,0);
 a.throws(()=>parseFred('T10Y2Y',h));
 a.throws(()=>parseFred('VIXCLS',h+'2026-12-12,1\n2026-12-12,1'));
 a.throws(()=>time('2026-02-29'));
});
test('FDIC total, certificate, asset validation and assistance exclusion',()=>{
 const r={FAILDATE:'1/2/1997',CERT:1,RESTYPE:'FAILURE',QBFASSET:500};
 const pack=(...x)=>({meta:{total:x.length,index:{createTimestamp:'2026-12-10'}},data:x.map(data=>({data}))});
 a.equal(parseBanks(pack(r,{RESTYPE:'ASSISTANCE'})).rows.length,1);
 a.throws(()=>parseBanks(pack(r,r)));
 a.throws(()=>parseBanks(pack({...r,QBFASSET:null})));
 a.throws(()=>parseBanks({...pack(r),data:[]}));
 a.throws(()=>parseBanks(pack(r),[{FAILDATE:'2026-12-01',CERT:33,RESTYPE:'FAILURE'}]));
});
test('FDIC windows disjoint with raw thousands converted to USD',()=>{
 const x=banks([-730,-365,-180,-90,0,1].map(n=>({t:today+n*86400000,assets:2})),today);
 a.deepEqual(x,{count:3,assetsUSD:6000,previous:1,days90:1,days180:2,acceleration:2});
 a.equal(banking({indexDate:'2026-10-10',rows:[]},today).score,null);
});
test('no future observations or stale fills',()=>{
 const x=series([['2026-12-11',2],['2026-12-15',999]]);
 a.equal(observation('VIXCLS',x,today).value,2);
 a.equal(observation('VIXCLS',x,today+20*86400000),null);
 a.equal(observation('SP500',x,today),null);
 a.equal(markets({},today).score,null);
});
test('credit signal and curve orientation, minimum history',()=>{
 a.equal(rank(1,Array(35).fill(2)),null);
 a.equal(rank(-1,Array(36).fill(2),'low'),100);
 a.equal(rank(1,Array(36).fill(2),'high'),0);
});
test('no synthetic global score when bank or domestic block missing',()=>{
 const d={score:40,coverage:1},f={score:80,coverage:1};
 const ds=Object.fromEntries(['financial','companies','property','real','households','fiscalExternal'].map(k=>[k,d]));
 a.equal(combine(ds,f,f).general.score,46);
 a.equal(combine(ds,f,null).general.score,null);
 a.equal(combine({},f,f).general.score,null);
 a.equal(combine({...ds,companies:null},f,f).general.coverage,.85);
});
test('event windows use calendar month, no look forward past sample',()=>{
 const rows=[{date:'2008-06-30',baseline:0,combined:80},{date:'2026-11-30',baseline:80,combined:80}];
 a.equal(preEvents(rows)[0].observations[0].combined,80);
 a.equal(preEvents(rows)[0].observations[1].baseline,null);
 const t=evaluate(rows,'2026-12-14',3);
 a.equal(t.months,1);a.equal(t.combined.signalMonthsOutsideWindows,0);
 a.equal(t.combined.assessableEvents.length,0);
});
