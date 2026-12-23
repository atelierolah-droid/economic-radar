const test=require('node:test'),a=require('node:assert/strict');
const {assess}=require('./systemic');
require('./stress-current.js');
const t=Date.parse('2026-12-23T12:00Z');
function sample(){
 const r=structuredClone(globalThis.radarCurrent);
 r.asOf='2026-12-23';r.domesticSnapshot.asOf=r.asOf;r.errors={};r.bank.indexDate=r.asOf;
 r.general={score:85,coverage:1};
 for(const v of Object.values(r.parts)){v.score=85;v.used=v.weight}
 for(const d of Object.values(r.domesticSnapshot.domains))for(const v of d.details)Object.assign(v,{period:r.asOf,value:1,score:85});
 for(const v of Object.values(r.market.indicators))Object.assign(v,{period:r.asOf,score:85});
 for(const d of Object.values(r.domesticSnapshot.domains))for(const v of d.details)v.period=r.asOf;
 r.archive=[21,22,23].map(n=>({asOf:'2026-12-'+n,version:r.version,score:85,coverage:1}));
 const p={updated:new Date(t).toISOString(),sources:{},items:[]};
 ['România a intrat în criză sistemică','Europe is facing a systemic banking crisis','Global systemic crisis has begun'].forEach((title,i)=>{
 const source='Feed'+i;p.sources[source]={ok:true};p.items.push({source,title,region:i?'international':'romania',published:p.updated,url:'https://example.org/'+i})});
 const clifs={};for(let i=0;i<72;i++)clifs[new Date(Date.UTC(2020, i,1)).toISOString().slice(0,7)]=.1;
 clifs['2026-11']=.9;
 return {r,p,clifs,legacy:{coverage:95,score:75},dev:[1,2].map(n=>({snapshot_date:'2026-'+(10+n)+'-01',total_dezvoltatori_identificati:100,insolventa:n,faliment:1}))};
}
test('all signals activate',()=>a.equal(assess(sample(),t).active,true));
for(const [name,mutate] of Object.entries({
 provisional:x=>x.provisional=true,failed:x=>x.failed=true,stale:x=>x.r.asOf='2026-12-22',coverage:x=>x.r.general.coverage=.95,
 missing:x=>x.r.bank.indexDate='2026-12-07',domain:x=>{x.r.parts.markets.score=65;x.r.general.score=x.r.archive[2].score=83},
 gap:x=>x.r.archive.splice(1,1),clifs:x=>x.clifsFailed=true,onrc:x=>x.dev.reverse(),legacy:x=>x.legacy.score=50,
 stalePress:x=>x.p.updated='2026-12-21',oneRegion:x=>x.p.items[0].region='international',duplicate:x=>x.p.items[1].title=x.p.items[2].title,
 sameSource:x=>x.p.items[1].source=x.p.items[2].source,staleNews:x=>x.p.items[1].published='2026-12-19',
 denial:x=>x.p.items.push({...x.p.items[0],title:'BNR anunță că România nu se confruntă cu o criză sistemică'}),
 negation:x=>x.p.items[0].title='România nu a intrat în criză sistemică',conditional:x=>x.p.items[0].title='România ar putea intra în criză sistemică',
 historical:x=>x.p.items[0].title='În 2008 România a intrat în criză sistemică',question:x=>x.p.items[0].title+='?'
}))test(name+' blocks alert',()=>{const x=sample();mutate(x);a.equal(assess(x,t).sustained,false)});

test('monitoring stays enabled even with missing data',()=>{
 const x=sample();x.failed=true;x.p.items=[];x.clifsFailed=true;
 const v=assess(x,t);a.equal(v.monitoring,true);a.equal(v.active,false);
});
test('same-day alert without waiting for history',()=>{
 const x=sample();x.r.archive=x.r.archive.slice(-1);x.clifsFailed=true;
 const v=assess(x,t);a.equal(v.active,true);a.equal(v.sustained,false);
});
test('partial score requires press and two current corroborating checks',()=>{
 const x=sample();x.failed=true;x.provisional={asOf:x.r.asOf,coverage:.95,excluded:'FDIC',score:85};
 a.equal(assess(x,t).active,true);
 x.clifsFailed=true;x.onrcError=true;a.equal(assess(x,t).active,false);
 x.onrcError=false;x.p.items.pop();a.equal(assess(x,t).active,false);
});
for(const [key,value] of Object.entries({asOf:'2026-12-22',coverage:.8,score:79,excluded:'other'}))test('reject invalid provisional '+key,()=>{
 const x=sample();x.failed=true;x.provisional={asOf:x.r.asOf,coverage:.95,excluded:'FDIC',score:85,[key]:value};
 a.equal(assess(x,t).active,false);
});

const {estimate,signals}=require('./systemic-horizons');
test('thresholds are inclusive and independent',()=>{
 for(const [values,flags] of [[[.2,.3,.4],[true,false,false]],[[0,.35,.4],[false,true,false]],[[0,0,.5],[false,false,true]],[[.199,.349,.499],[false,false,false]]])
 a.deepEqual(signals(values).map(v=>v.triggered),flags);
});
test('invalid input cannot trigger',()=>{
 for(const v of [[null,.3,.5],[.4,.3,.5],[.1,.2,2],[NaN,0,0]])a.deepEqual(signals(v),[]);
 a.equal(estimate([],{},'2026-12-23').triggered,false);
});
test('analogue pool excludes future months, gaps, stale data and continuous stress',()=>{
 const rows=[],cl={};
 for(let i=0;i<240;i++){
  const date=new Date(Date.UTC(2000,i,1)).toISOString().slice(0,7);
  rows.push({date,fixed:85,fixedCount:11});cl[date]=i/240;
 }
 const compute=()=>estimate(rows,cl,'2020-01-21');
 const x=compute();a.equal(x.bands.length,3);a.ok(x.bands.every(b=>b.rate===0));
 a.ok(x.training.every(k=>k+11<=x.lastOutcome));
 rows.push({date:'2020-03',fixed:20,fixedCount:11});cl['2020-04']=0;
 a.deepEqual(compute(),x);
 a.equal(estimate(rows,cl,'2021-01-01').triggered,false);
});
test('repeated transitions produce a warning',()=>{
 const rows=[],cl={};
 for(let i=0;i<240;i++){
  const date=new Date(Date.UTC(2000,i,1)).toISOString().slice(0,7);
  rows.push({date,fixed:i%2?40:78,fixedCount:11});cl[date]=i/240;
 }
 const v=estimate(rows,cl,'2020-01-01');
 a.ok(v.triggered);a.ok(v.bands.every(b=>b.triggered));
 a.equal(estimate(rows,cl,'2020-01-01',80).triggered,false);
});
