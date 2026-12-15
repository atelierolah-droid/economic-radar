'use strict';
const base=require('./stress_v56_onrc_history');
const counts=Object.freeze([1243,1650,2189,2110,1985,1802,1724,562,719,1783,2062]);
const source='https://www.onrc.ro/documente/presa/comunicat_23_12_2011/5-L85-1.pdf';
const observations=Object.freeze([...base.observations,...counts.map((value,i)=>Object.freeze({period:new Date(Date.UTC(2011,i+1,0)).toISOString().slice(0,10),value,unit:'firms',indicator:'insolvencies',scope:'national',definition:'Firms entering scope of Law 85/2006; ONRC statistical table',published:null,source}))]);
function validate(){
 base.validate();
 if(counts.length!==11||counts.some(v=>!Number.isSafeInteger(v)||v<0)||new Set(observations.map(o=>o.period)).size!==23)throw Error('Invalid archive');
 return {months:23,partial2011:counts.reduce((a,b)=>a+b,0),missing2011:['2011-12']};
}
function importHistory({asOf='9999-12-31',pointInTime=false}={}){
 validate();
 return observations.filter(o=>o.period<=asOf&&(!pointInTime||(o.published&&o.published<=asOf))).map(o=>({...o}));
}
module.exports={observations,validate,importHistory,engineEligible:false,blocker:base.blocker};
