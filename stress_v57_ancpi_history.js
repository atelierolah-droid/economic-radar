'use strict';
const source='https://eurogeographics.org/app/uploads/2019/03/Romania-ANCPI-PCC-Bucharest.pdf#page=17';
const rows=[[2010,434061,162856],[2011,536247,190244],[2012,634403,199258],[2013,746053,210064],[2014,737157,234219],[2015,808155,289873],[2016,907158,310453],[2017,1000442,338762],[2018,946315,372578]];
const observations=Object.freeze(rows.flatMap(([year,transactions,mortgages])=>Object.entries({transactions,mortgages}).map(([indicator,value])=>Object.freeze({period:year+'-12-31',indicator,value,frequency:'annual',unit:'count',scope:'national',definition:'ANCPI PCC presentation chart label; exact counting scope unverified',published:null,source}))));
function validate(){
 const keys=new Set();
 for(const o of observations){const key=o.period+'|'+o.indicator;if(keys.has(key)||!Number.isSafeInteger(o.value)||o.value<0||o.frequency!=='annual')throw Error('Invalid archive');keys.add(key);}
 return {observations:keys.size,years:rows.length};
}
function importHistory({frequency='annual',pointInTime=false,asOf='9999-12-31'}={}){
 validate();
 if(frequency!=='annual')return [];
 return observations.filter(o=>o.period<=asOf&&(!pointInTime||(o.published&&o.published<=asOf))).map(o=>({...o}));
}
module.exports={observations,validate,importHistory,engineEligible:false,blocker:'Annual chart totals differ from published property sale counts; exact definitions and monthly observations required'};
