const {compare,percentiles}=require('./stress-history-home');
const a=require('node:assert/strict'),test=require('node:test');
require('./stress-clifs-data');require('./stress-history-data');
const rows=radarHistory.rows.map(x=>({date:x.date,score:x.fixed,clifs:radarClifs[x.date.slice(0,7)]}));
test('monthly gaps, zero and direction',()=>{
 const demo=[0,5,1,3,7,8].map((score,i,arr)=>({score,date:'2025-0'+(i+1),clifs:arr[i-1]}));
 a.equal(compare(demo,1).r,1);a.equal(compare(demo,1,true).r,1);
 a.equal(compare(demo,-1).n,4);demo.splice(2,1);a.equal(compare(demo,1).n,3);
 a.equal(compare(demo,1,true).n,1);
 a.equal(percentiles(demo)[0].b,null);
});
test('all common observations used without filling gaps',()=>{
 a.equal(compare(rows).n,rows.filter(x=>Number.isFinite(x.score)&&Number.isFinite(x.clifs)).length);
 a.ok(percentiles(rows).every(x=>x.a===null||x.a>=0&&x.a<=100));
});
for(const [s,e] of [['2006','2019'],['2020','2026'],['2006','2026']]){
 const b=rows.filter(x=>x.date>=s&&x.date.slice(0,4)<=e);
 console.log(s,e,[0,1,3,6,9,12,18].map(n=>[n,...[false,true].flatMap(d=>[n,-n].map(k=>compare(b,k,d).r?.toFixed(3)))].join(' ')).join('\n'));
}

require('node:test')('general history preserves gaps, monthly archive and current override',()=>{
 const assert=require('node:assert/strict');
 const {timeline}=require('./stress-history-home');
 const h=timeline(['01','02','03'].map(m=>({date:'2025-'+m+'-01',fixed:20,fixedCount:11})),{
  generalHistory:[['2025-01-31',0],['2025-03-31',40]],version:'6.0',
  archive:[{version:'6.0',asOf:'2025-03-31',score:50},{version:'6.0',asOf:'2025-04-04',score:65}],
  asOf:'2025-04-04',general:{score:70}
 },{});
 assert.deepEqual(h.map(r=>r.general),[0,undefined,50,70]);
 assert.equal(h[0].origin,'reconstruit');
 assert.equal(h[3].origin,'publicat');
 assert.equal(h[3].score,null);
});
