'use strict';
const source='https://www.onrc.ro/documente/presa/comunicat_12_01_2011/5-L85-1.pdf';
const counts=Object.freeze([2031,1976,2130,1571,1512,1878,1941,900,1406,2095,2082,2170]);
const annualTotal=21692;
const observations=Object.freeze(counts.map((value,i)=>Object.freeze({period:new Date(Date.UTC(2010,i+1,0)).toISOString().slice(0,10),value,unit:'firms',indicator:'insolvencies',scope:'national',definition:'Firms entering scope of Law 85/2006; ONRC statistical table',published:null,source})));
function validate(){
 if(counts.length!==12||counts.some(v=>!Number.isSafeInteger(v)||v<0)||counts.reduce((a,b)=>a+b,0)!==annualTotal)throw new Error('ONRC annual reconciliation failed');
 return {months:12,annualTotal};
}
function importHistory({asOf='9999-12-31',pointInTime=false}={}){
 validate();
 return observations.filter(o=>o.period<=asOf&&(!pointInTime||(o.published&&o.published<=asOf))).map(o=>({...o}));
}
module.exports={observations,annualTotal,validate,importHistory,engineEligible:false,blocker:'Monthly legal-entry definition not yet reconciled with snapshot transition series; bankruptcy counts absent; original release date unverified'};
