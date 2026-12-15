'use strict';
const base=require('./research/ancpi/mortgage-baseline.json');
const archive=require('./stress_v57_ancpi_history');
const check=require('node:assert/strict');

function compare(data=base) {
  check.equal(data.monthly.length,96);
  check.equal(data.engineEligible,false);
  check.equal(data.published,null);
  check.deepEqual(data.countyDifferences,[]);
  const annual={};
  const monthly=data.monthly.map((row,i)=>{
    const date=new Date(Date.UTC(2009,i+1,0)).toISOString().slice(0,10);
    check.equal(row.period,date.slice(0,7));
    check.ok(Number.isSafeInteger(row.value)&&row.value>=0);
    check.equal(row.firstEdition,i<93?row.value:null);
    check.equal(row.outsideTitle,i>=93);
    check.equal(row.engineEligible,false);
    const y=date.slice(0,4);
    annual[y]=(annual[y]??0)+row.value;
    return {period:date,value:row.value,frequency:'monthly',published:null,
      indicator:'mortgages_and_privileges',engineEligible:false,
      evidence:i<93?'two_editions':'outside_title',source:data.sources[1].file};
  });
  check.deepEqual(annual,data.annualFromMonthly);
  check.ok(Number.isSafeInteger(data.annual2017)&&data.annual2017>=0);
  annual[2017]=data.annual2017;
  const chart=archive.importHistory().filter(x=>x.indicator==='mortgages');
  const differences=chart.filter(x=>Object.hasOwn(annual,x.period.slice(0,4))).map(x=>{
    const year=x.period.slice(0,4), workbook=annual[year];
    return {year,workbook,pcc:x.value,delta:x.value-workbook,
      basis:year==='2017'?'annual_only':year==='2016'?'includes_outside_title':'12_shared_months'};
  });
  check.equal(differences.length,8);
  return {monthly,differences,report:{sharedMonths:monthly.filter(m=>m.evidence==='two_editions').length,
    outsideTitle:monthly.filter(m=>m.evidence==='outside_title').length,
    differentTotals:differences.filter(d=>d.delta!==0).length,
    additionalEligibleMonths:0,engineEligible:false,chart:chart[0].source,
    reasons:['unknown original publication dates','unverified counting scope'],differences}};
}
// Explicit research opt-in. No inferred release dates or allocation of annual totals.
function importHistory({mode='engine',frequency='monthly',includeOutsideTitle=false}={}){
  if(mode!=='research'||frequency!=='monthly')return [];
  return compare().monthly.filter(m=>includeOutsideTitle===true||m.evidence==='two_editions');
}
module.exports={compare,importHistory};
if(require.main===module)console.log(JSON.stringify(compare().report,null,2));
