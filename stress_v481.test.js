'use strict';
const test=require('node:test'),a=require('node:assert/strict');
const {feeds,parseFinance,excludeEcbFlags}=require('./stress_v481');
const {periodEnd}=require('./stress_v41');
const parse=(id,raw)=>parseFinance(id,raw,'2026-12-14',periodEnd);
const h='KEY,REF_AREA,UNIT,UNIT_MULT,UNIT_MEASURE,TIME_PERIOD,OBS_VALUE,OBS_STATUS,TITLE\r\n';
const npl=feeds.npl.dataset+',RO,,0,PC,2026-Q2,2.98,P,"Loans, gross"\r\n';
const credit=(m,v,s='A')=>feeds.credit_growth.dataset+',RO,EUR,6,,'+m+','+v+','+s+',Loans\n';
test('exact NPL series, quarter end, flags, no release invented',()=>{
 const [o]=parse('npl',h+npl);
 a.equal(o.period,'2026-06-30');a.equal(o.status,'P');a.equal(o.published,null);
 for(const wrong of [npl.replace('I3632','I3636'),npl.replace(',PC,',',EUR,'),npl+npl,npl.replace('2.98','-5')])
   a.throws(()=>parse('npl',h+wrong));
});
test('loan stock growth matches prior year and keeps base status',()=>{
 const rows=parse('credit_growth',h+credit('2025-10',100,'P')+credit('2026-09',110)+credit('2026-10',105));
 a.equal(rows.length,1);a.equal(Math.round(rows[0].value),5);
 const strict=excludeEcbFlags([{id:'credit_growth',observations:rows},{id:'npl',observations:[{status:'E'},{status:'A'}]}]);
 a.equal(strict[0].observations.length,0);a.equal(strict[1].observations.length,1);a.equal(rows.length,1);
});
test('ROBOR requires correct tenor, daily coverage, unique dates and closed months',()=>{
 const quotes=m=>Array.from({length:26},(_,i)=>['2026-'+m+'-'+String(i+1).padStart(2,'0'),i%2?5:6]);
 const html=x=>'<h1>ROBOR 3M</h1> data: '+JSON.stringify(x);
 const q=quotes('11');
 const r=parse('robor',html([...quotes('10').slice(0,10),...q,...quotes('12')]));
 a.equal(r.length,1);a.equal(r[0].value,5.5);a.equal(r[0].period,'2026-11-30');
 a.throws(()=>parse('robor',html(q).replace('3M','6M')));
 a.throws(()=>parse('robor',html([...q,q[0]])));
});
