'use strict';
// Exact observations transcribed from official BNR reports; no inferred release dates.
const observations=Object.freeze([
 {period:'2014-12-31',value:13.9,unit:'percent',method:'BNR-national',published:null,source:'https://bnr.ro/files/d/Pubs_ro/Anuale/RA2014.pdf#page=59'},
 {period:'2015-12-31',value:13.5,unit:'percent',method:'EBA-FINREP',published:null,source:'https://www.bnro.ro/files/d/Pubs_ro/Anuale/RA2015.pdf#page=102'}
]);
function importHistory(method,{pointInTime=false,asOf=null}={}){
 if(!['BNR-national','EBA-FINREP'].includes(method))throw new Error('Explicit NPL methodology required');
 return observations.filter(o=>o.method===method&&(!asOf||o.period<=asOf)&&(!pointInTime||(o.published&&asOf&&o.published<=asOf))).map(o=>({...o}));
}
// Sparse annual-report observations are archival only; not eligible for monthly engine coverage.
module.exports={observations,importHistory,monthlyCoverageEligible:false,blocker:'Monthly comparable source and original publication dates not yet verified',methodologySource:'https://www.bnro.ro/files/d/Pubs_ro/RSF/RSF2016aprilie.pdf#page=57'};
