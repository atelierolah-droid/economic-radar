'use strict';
const monthly=require('./stress_v561_onrc_history').observations;
const cumulative=require('./stress_v515_onrc_archive.json');
const leads=[{start:'2012-01-01',end:'2012-04-30',value:5625},{start:'2013-01-01',end:'2013-04-30',value:5932}].map(o=>({...o,source:'https://www.ziuacargo.ro/cargo/piata-si-companii/mai-multe-suspendari-dizolvari-radieri-si-insolvente-de-firme-si-mai-putine-inmatriculari-45828.html/',sourceType:'secondary quotation of ONRC',published:'2013-05-26',engineEligible:false}));
function reconcile(){return cumulative.observations.map(o=>{const rows=monthly.filter(r=>r.period>=o.start&&r.period<=o.end);const sum=rows.length===8?rows.reduce((s,r)=>s+r.value,0):null;return {...o,monthlySum:sum,difference:sum===null?null:sum-o.value,status:sum===null?'missing monthly observations':sum===o.value?'match':'conflicting editions; quarantine',engineEligible:false};});}
module.exports={leads,reconcile,engineEligible:false};
