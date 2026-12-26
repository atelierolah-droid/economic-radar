'use strict';
const test=require('node:test'),a=require('node:assert/strict'),zlib=require('node:zlib');
const {url,bulkUrl,policy,unzipSingle}=require('./stress_v48');
// Synthetic fixture for parser tests only; never written to project data.
const csv=['STRUCTURE,FREQ:Frequency,REF_AREA:Reference area,TIME_PERIOD:Time period or range,OBS_VALUE:Observation Value',
 'dataflow,D: Daily,RO: Romania,2026-01-05,1','dataflow,M: Monthly,HU: Hungary,2026-01,2',
 'dataflow,M: Monthly,RO: Romania,2026-01,3','dataflow,M: Monthly,RO: Romania,2026-02,'].join('\r\n');
function zip(text){
 const body=zlib.deflateRawSync(text),name=Buffer.from('a.csv'),local=Buffer.alloc(30),central=Buffer.alloc(46),end=Buffer.alloc(22);
 local.writeUInt32LE(0x04034b50,0);local.writeUInt16LE(name.length,26);
 central.writeUInt32LE(0x02014b50,0);central.writeUInt16LE(8,10);central.writeUInt32LE(body.length,20);central.writeUInt32LE(Buffer.byteLength(text),24);central.writeUInt16LE(name.length,28);
 end.writeUInt32LE(0x06054b50,0);end.writeUInt16LE(1,10);end.writeUInt32LE(30+name.length+body.length,16);
 return Buffer.concat([local,name,body,central,name,end]);
}
function mock(t,routes){t.mock.method(globalThis,'fetch',async u=>routes[u]??new Response('',{status:503}));t.mock.method(console,'log',()=>{});}
test('API failure falls back to Romanian monthly rows of the bulk file',async t=>{
 mock(t,{[bulkUrl]:new Response(zip(csv))});
 const rows=await policy('2026-12-27');
 a.deepEqual(rows.map(r=>[r.period,r.value]),[['2026-01-31',3]]);a.equal(rows.sourceUrl,bulkUrl);
});
test('both routes failing leaves the series missing',async t=>{mock(t,{});await a.rejects(policy('2026-12-27'),/BIS HTTP 503/);});
test('invalid API data fails closed without fallback',async t=>{
 mock(t,{[url]:new Response('bad,header\n1,2'),[bulkUrl]:new Response(zip(csv))});
 await a.rejects(policy('2026-12-27'),/Missing BIS column/);
});
test('damaged archive is rejected',()=>{a.throws(()=>unzipSingle(Buffer.from('not a zip file, just some text')));});
