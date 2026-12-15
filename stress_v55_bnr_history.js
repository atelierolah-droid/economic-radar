'use strict';
const source='https://bnr.ro/files/d/Pubs_ro/Lunare/2017bl/2017bl02.pdf#page=59';
const observations=Object.freeze([
 ...[["2013-12-31",21.87,"BNR-standard"],["2014-12-31",13.94,"BNR-national"],["2014-12-31",20.71,"EBA-FINREP-pre-2015-06"]].map(([period,value,method])=>Object.freeze({period,value,method,unit:'percent',published:null,source})),
 ...[["2015-12-31",13.51],["2016-02-29",13.56],["2016-03-31",13.52],["2016-04-30",13.11],["2016-05-31",12.4],["2016-06-30",11.3],["2016-07-31",11.02],["2016-08-31",10.56],["2016-09-30",10],["2016-10-31",10.02],["2016-11-30",9.9],["2016-12-31",9.46],["2017-01-31",9.75],["2017-02-28",9.58]].map(([period,value])=>Object.freeze({period,value,method:'EBA-FINREP',unit:'percent',published:null,source}))
]);
function importHistory(method,{pointInTime=false,asOf=null}={}){
 if(!['BNR-standard','BNR-national','EBA-FINREP-pre-2015-06','EBA-FINREP'].includes(method))throw new Error('Explicit NPL methodology required');
 return observations.filter(o=>o.method===method&&(!asOf||o.period<=asOf)&&(!pointInTime||(o.published&&asOf&&o.published<=asOf))).map(o=>({...o}));
}
// Table 11.1, footnotes 4–6: May 2014 standard approach series discontinued;
// June 2015 FINREP denominator/reporting change. No interpolation or vintage inference.
module.exports={observations,importHistory,monthlyCoverageEligible:false,blocker:'Incomplete monthly history and engine compatibility not established',methodologySource:source};
