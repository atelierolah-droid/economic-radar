'use strict';
const test=require('node:test'),a=require('node:assert/strict');
const {read,derive,mortgages}=require('./stress_v49');
const {periodEnd}=require('./stress_v41');
const asOf='2026-12-14';
const series=rows=>new Map(rows.map(([k,value,flag])=>[k,{value,flag}]));
test('real earnings require exact year, employee count and all monthly prices',()=>{
 const t={wages:series([['2025-Q3',100],['2026-Q3',110,'p']]),employees:series([['2025-Q3',5],['2026-Q3',5]]),
 prices:series([2025,2026].flatMap(y=>[7,8,9].map(m=>[y+'-0'+m,y===2025?100:110])))};
 const [o]=derive('real_wages',t,asOf,periodEnd);
 a.equal(o.value,0);a.deepEqual(o.flags,['p']);a.equal(o.published,null);
 t.prices.delete('2025-08');
 a.equal(derive('real_wages',t,asOf,periodEnd).length,0);
});
test('deficit inverts net lending and excludes current quarter',()=>{
 const t={govt:series([['2026-Q1',2],['2026-Q2',-4],['2026-Q4',-9]])};
 a.deepEqual(derive('deficit',t,asOf,periodEnd).map(o=>o.value),[-2,4]);
});
test('external balance needs twelve matched months across year boundary',()=>{
 const months=Array.from({length:12},(_,i)=>new Date(Date.UTC(2025,9+i,1)).toISOString().slice(0,7));
 const t={balance:series(months.map(m=>[m,-2])),receipts:series(months.map(m=>[m,20]))};
 a.equal(derive('external_balance',t,asOf,periodEnd)[0].value,-10);
 t.receipts.delete('2026-01');a.equal(derive('external_balance',t,asOf,periodEnd).length,0);
});
test('ANCPI totals are release gated and checked without changing source',()=>{
 const rows=[['2025-10',34084],['2025-11',33833]];
 a.equal(mortgages(rows,'2026-11-09').used.length,0);
 a.equal(mortgages(rows,'2026-12-04').used.length,1);
 const r=mortgages(rows,asOf);
 a.equal(r.rows.at(-1)[1],27790);a.equal(rows.length,2);
 a.throws(()=>mortgages([...rows,['2026-10',1]],asOf));
 a.throws(()=>mortgages([['2025-10',333]],asOf));
});
test('wrong country, dataset or unit rejected before scoring',()=>{
 const dims={freq:'Q',na_item:'B9',sector:'S13',unit:'PC_GDP',s_adj:'SCA',geo:'RO',time:'2026-Q2'};
 const j={id:Object.keys(dims),size:Object.keys(dims).map(()=>1),extension:{id:'GOV_10Q_GGNFA'},value:{0:-5},dimension:Object.fromEntries(Object.entries(dims).map(([k,v])=>[k,{category:{index:{[v]:0}}}]))};
 a.equal(read('govt',j).get('2026-Q2').value,-5);
 for(const k of ['geo','unit']){const bad=structuredClone(j);bad.dimension[k].category.index={other:0};a.throws(()=>read('govt',bad));}
 a.throws(()=>read('govt',{...j,extension:{id:'other'}}));
});
