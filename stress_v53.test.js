'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const {scoreAt}=require('./stress_v51');
test('calendar horizon uses 12 quarterly reference observations for three years',()=>{
 const observations=Array.from({length:13},(_,i)=>({period:new Date(Date.UTC(2020,3*(i+1),0)).toISOString().slice(0,10),value:i}));
 const panel=[{id:'gdp',weight:1,direction:'low',maxAgeDays:120,observations}];
 const date=observations.at(-1).period;
 assert.equal(scoreAt(panel,date).score,null);
 assert.ok(Number.isFinite(scoreAt(panel,date,0,3).score));
 assert.equal(scoreAt(panel,date,0,6).score,null);
 assert.equal(scoreAt([{...panel[0],observations:observations.filter((_,i)=>i!==5)}],date,0,3).score,null);
});
