'use strict';
require('./stress-current.js');
require('./stress-clifs-data.js');
const {assess}=require('./systemic');
const fs=require('node:fs');
const d=require('./data.json'),p=require('./press.json'),r=globalThis.radarCurrent;
const legacy=require('./legacy-check.cjs')(d,require('./onrc_monthly_v90.json'),require('./ins_history.json'),require('./bitcoin_history.json'));
const t=Date.now();
const result=assess({r,p,legacy,dev:d.onrc_history,onrcError:d.onrc.error,clifs:globalThis.radarClifs,clifsFailed:globalThis.clifsFailed,failed:globalThis.radarRefreshFailed,provisional:globalThis.radarProvisional},t);
require('./stress-history-data.js');
const {estimate}=require('./systemic-horizons');
const rows=globalThis.radarHistory?.rows||[];
const args=[rows,globalThis.radarClifs||{},result.assessed];
const horizon=estimate(...args);
horizon.strict=estimate(...args,80).bands;
horizon.cached=!!globalThis.clifsFailed;
result.horizon=horizon;
result.crisis=result.active;
result.active=result.crisis||horizon.triggered;
console.log('Horizons',JSON.stringify({bands:horizon.bands,audit:horizon.audit,strict:horizon.strict,cached:horizon.cached,crisis:result.crisis}));
result.created=t;
result.expires=result.crisis?Math.min(t+6*3600000,Date.parse(p.updated)+12*3600000,...result.hits.map(a=>Date.parse(a.published)+72*3600000)):t+6*3600000;
result.context=[
 'Buletin · '+p.items.length+' titluri analizate din '+Object.values(p.sources).filter(v=>v.ok).length+' fluxuri active.',
 'Serii auxiliare fără valoare eligibilă · '+(legacy.metrics.filter(m=>m.weight>0&&!Number.isFinite(m.score)).map(m=>m.name).join(', ')||'niciuna')+'.',
 d.insolvencies?.data?.length?'Dosare individuale monitorizate separat.':'Monitorizarea dosarelor individuale nu furnizează date. Aceasta nu înseamnă zero cazuri.',
 'INS · ultima statistică anuală a întreprinderilor este din '+(d.ins_enterprises?.rows?.at(-1)?.[0]||'—')+'.'
];
console.log('Systemic monitor',result.monitoring,result.active,result.current,result.supporting);console.log(JSON.stringify(result.checks),result.active,result.incomplete);
fs.writeFileSync('public/systemic.json',JSON.stringify(result));

const html=fs.readFileSync('index.html','utf8');
const anchor='<!--systemic-snapshot-->';
if(!html.includes(anchor))throw Error('Missing snapshot mount');
const payload=JSON.stringify(result).replaceAll('<','\\u003c');
fs.writeFileSync('public/index.html',html.replace(anchor,()=>'<script type="application/json" id="systemic-snapshot">'+payload+'</script>'));
