'use strict';
const test=require('node:test'),a=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {freshness}=require('./stress_freshness');
const app=fs.readFileSync('app.js','utf8');
const gate=vm.runInNewContext(app.match(/^function nominalGate\(.*$/m)[0]+';nominalGate');
test('legacy score is withheld below 75% nominal coverage',()=>{
 for(const c of [0,60,74.9,NaN])a.equal(gate(c,50),null);
 for(const c of [75,75.1,100])a.equal(gate(c,50),50);
 a.match(app,/const score=nominalGate\(coverage,mean\(valid\)\);/);
});
test('stale or unreadable report is detected',()=>{
 const src=d=>'globalThis.radarCurrent={"version":"6.0","asOf":"'+d+'"};\n';
 a.equal(freshness(src('2026-12-21'),'2026-12-24').stale,false);
 a.equal(freshness(src('2026-12-21'),'2026-12-25').stale,true);
 a.equal(freshness(src('2026-12-28'),'2026-12-27').stale,true);
 a.equal(freshness('','2026-12-27').stale,true);
});
