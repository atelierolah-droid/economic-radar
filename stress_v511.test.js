const test=require('node:test');
const assert=require('node:assert/strict');
const {compare,corr,shift}=require('./stress_v511');
test('correlation and minimum sample',()=>{assert.equal(corr([[1,2]]),null);assert.ok(Math.abs(corr(Array.from({length:20},(_,i)=>[i,-i]))+1)<1e-10);});
test('positive lag means radar leads CLIFS',()=>{const rows=[],clifs={};for(let i=0;i<60;i++){const m=shift('2010-01',i),x=Math.sin(i*i+1);rows.push({date:m+'-28',fixed:x});clifs[shift(m,3)]=x;}const l=compare(rows,clifs).windows.pre2020.fixed.levels;assert.equal(l.reduce((a,b)=>(b.r??-2)>(a.r??-2)?b:a).lag,3);assert.equal(l.length,25);});
