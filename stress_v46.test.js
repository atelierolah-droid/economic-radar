const test=require('node:test'), a=require('node:assert/strict');
const {confirmedRegistration,legalRates,provisional}=require('./stress_v46');
const vm=require('node:vm'), src=require('node:fs').readFileSync('app.js','utf8');
const ctx={};
vm.runInNewContext(src.slice(src.indexOf('function confirmedRegistration'),src.indexOf('function setupStressTab')),ctx);
const onrc=require('./onrc_monthly_v90.json');
test('ONRC whole intervals, no mutation or future leakage',()=>{
  const before=JSON.stringify(onrc);
  for(const col of [0,1]){
    const rows=legalRates(onrc.intervals,col,'2026-12-14');
    a.ok(rows.length>=37);
    for(const [i,r] of rows.entries()){
      a.ok(r.days>=90);
      if(i)a.equal(rows[i-1].period,r.start);
      a.equal(r.count,onrc.intervals.filter(x=>x[0]>=r.start&&x[1]<=r.period).reduce((s,x)=>s+x[3][col],0));
    }
    a.ok(legalRates(onrc.intervals,col,'2026-10-25').at(-1).period<='2026-10-25');
  }
  a.equal(JSON.stringify(onrc),before);
  a.throws(()=>legalRates(onrc.intervals.filter((_,i)=>i!==4),0,'2026-12-14'));
});
test('moving cutoff and explicit finality in browser and collector',()=>{
  for(const f of [confirmedRegistration,ctx.confirmedRegistration]){
    a.equal(f({month:'2026-07'},'2026-11-04'),false);
    a.equal(f({month:'2026-07'},'2026-12-05'),true);
    a.equal(f({month:'2026-12',complete:true},'2027-01-05'),true);
    a.equal(f({month:'2026-12',partial:true},'2027-05-05'),false);
    a.equal(f({month:'2027-01',complete:true},'2027-01-05'),false);
  }
});
test('December comparisons survive January, old data expire',()=>{
  const rows=['2025','2026'].flatMap(y=>['09','10','11'].map(m=>[y+'-'+m,100]));
  const metric=t=>ctx.economicStress({property_sales:{data:{series:{NATIONAL:rows}}}}, {}, {}, {},t).metrics.find(m=>m.name==='Imobile vândute');
  a.equal(metric('2026-12-31').score,0);
  a.equal(metric('2027-01-01').score,0);
  a.equal(metric('2027-05-01').score,null);
});
test('provisional includes valid zero, excludes absent data, preserves official result',()=>{
  const r={score:null,domains:{a:{weight:.2,details:[{score:0},{score:100},{score:null}]}}};
  a.equal(provisional(r).score,50);
  a.equal(provisional({domains:{}}).score,null);
  a.equal(r.score,null);
});
