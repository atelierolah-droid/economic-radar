const test=require('node:test'),a=require('node:assert/strict');
const {monthEnds,replay,sensitivity,registrationAudit,summarize}=require('./stress_v5');
function sample(){
 return ['financial','companies','property','real','households','fiscalExternal'].map(domain=>({
  domain,id:domain,source:'fixture',direction:'high',maxAgeDays:90,
  observations:Array.from({length:37},(_,i)=>({period:new Date(Date.UTC(2019,i+1,0)).toISOString().slice(0,10),value:i,published:null}))
 }));
}
test('only closed months including leap years',()=>{
 const d=monthEnds('2024-03-16');a.equal(d.at(-1),'2024-02-29');a.equal(d[0],'1990-01-31');
});
test('future and later releases do not leak, inputs stay immutable',()=>{
 const s=sample(),t='2022-01-31';
 a.equal(replay(s,[],t).score,100);a.equal(replay(s,[],t,30).score,null);
 for(const x of s){
   x.observations.at(-1).published='2022-02-15';
   x.observations.push({period:'2022-03-31',value:-1});
 }
 const before=JSON.stringify(s);
 a.equal(replay(s,[],t).score,null);a.equal(replay(s,[],'2022-02-28').score,100);
 a.equal(JSON.stringify(s),before);
});
test('whole intervals recomputed at historical cutoff',()=>{
 const r=sample();r[1].id='insolvencies';
 const d=require('./onrc_monthly_v90.json').intervals;
 const t='2026-09-30';
 a.deepEqual(replay(r,d,t),replay(r,d.filter(x=>x[1]<=t),t));
});
test('missing scores excluded from peaks, genuine zero retained',()=>{
 a.equal(summarize([{score:null}]).peak,null);a.equal(summarize([{score:0,date:'x'}]).peak.score,0);
});
test('weight stress respects renormalized coverage',()=>{
 const rows=sensitivity({score:80,coverage:.75,domains:{a:{score:80,coverage:1,weight:.25}}});
 a.equal(rows[0].score,null);a.equal(rows[1].score,80);
});
test('registration audit distinguishes aging from provisional months',()=>{
 const r=registrationAudit({registration_snapshot:'2026-11-04',monthly:[{month:'2026-06'},{month:'2026-10'}]},'2026-12-14',90);
 a.equal(r.ageDays,167);a.deepEqual(r.pending,['2026-10']);
});
