const test=require('node:test'),a=require('node:assert/strict');
const {anchor,scoreAt,summarize,quarterlyCheck}=require('./stress_v51');
const {registry}=require('./stress_v41');
function panel(){
 return anchor(registry.map(s=>({...s,observations:Array.from({length:37},(_,i)=>({
   period:new Date(Date.UTC(2025,12+(i-36)*(['deficit','gdp','real_wages'].includes(s.id)?3:1),0)).toISOString().slice(0,10),
   value:s.direction==='high'?i:-i
 }))})));
}
test('fixed basket uses unchanged relative weights and all eleven members',()=>{
 const p=panel();a.equal(p.length,11);a.ok(Math.abs(scoreAt(p,'2025-12-31').score-100)<1e-8);
 a.equal(p.find(x=>x.id==='policy_rate').weight/p.find(x=>x.id==='robor').weight,1);
 p[0].observations.pop();a.equal(scoreAt(p,'2025-12-31').score,null);
});
test('calendar gaps cannot be replaced with older history',()=>{
 const p=panel();p[0].observations[0].period='1999-01-31';
 a.deepEqual(scoreAt(p,'2025-12-31').missing,['robor']);
});
test('honor known releases, delay, future data and staleness',()=>{
 const p=panel();a.equal(scoreAt(p,'2025-12-31',30).score,null);
 p[0].observations.at(-1).published='2026-01-04';
 a.equal(scoreAt(p,'2026-01-03').score,null);a.ok(scoreAt(p,'2026-01-31',30).score>99);
 a.equal(scoreAt(p,'2026-07-01').score,null);
});
test('zero retained, null months excluded',()=>{
 const r=summarize([{fixed:null},{fixed:0,date:'x'}]);a.equal(r.average,0);a.equal(r.eligible,1);
});
test('quarterly totals remain separate and require valid prior year',()=>{
 const d=structuredClone(require('./data.json')),before=JSON.stringify(d);
 a.equal(quarterlyCheck(d,'2026-10-15'),null);
 const r=quarterlyCheck(d,'2026-12-14');a.equal(r.includedInScore,false);a.ok(r.sales.valid&&r.mortgages.valid);
 a.equal(JSON.stringify(d),before);
 d.property_mortgages.data.NATIONAL.push(['2025-09',123]);
 a.equal(quarterlyCheck(d,'2026-12-14').mortgages.change,null);
});
test('chart uses independent controls for series and date ranges',()=>{
 const html=require('node:fs').readFileSync('stress_v5.html','utf8');
 a.ok(html.includes("range=el('#range')")&&html.includes("mode=el('#mode')"));
 a.equal((html.match(/<select id="range"/g)||[]).length,1);
 a.equal((html.match(/<select id="mode"/g)||[]).length,1);
});
