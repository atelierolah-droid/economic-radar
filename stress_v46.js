'use strict';
// Same policy is embedded in the standalone browser bundle and checked by tests.
function confirmedRegistration(row,snapshot){
  if(!/^\d{4}-(0[1-9]|1[0-2])$/.test(row.month)||!/^\d{4}-\d{2}-\d{2}$/.test(snapshot))return false;
  if(row.month>=snapshot.slice(0,7)||row.partial||row.provisional||row.complete===false)return false;
  const [year,month]=snapshot.split('-').map(Number);
  // Conservative fallback where the source provides no finality flag.
  const cutoff=new Date(Date.UTC(year,month-5,1)).toISOString().slice(0,7);
  return row.complete===true||row.month<cutoff;
}

// Pool consecutive whole intervals backwards until at least 90 days.
// Do not split counts across artificial calendar boundaries.
function legalRates(rows,column,asOf){
  const day=86400000, out=[];
  let end=null,next=null,days=0,total=0;
  for(const [a,b,n,counts] of [...rows].reverse()){
    if(b>asOf)continue;
    const count=counts?.[column];
    if(!Number.isInteger(n)||n<=0||Date.parse(b)-Date.parse(a)!==n*day||
       !Number.isSafeInteger(count)||count<0||(next!==null&&next!==b))
      throw Error('Invalid ONRC interval '+a+' / '+b);
    end??=b;
    next=a;
    days+=n;
    total+=count;
    if(days>=90){
      out.push({period:end,start:a,days,count:total,value:30*total/days,observedAt:asOf,published:null});
      days=total=0;
      end=null;
    }
  }
  return out.reverse();
}

function provisional(result){
  let sum=0,weight=0;
  const included=[];
  for(const [domain,d] of Object.entries(result.domains)){
    for(const x of d.details){
      if(!Number.isFinite(x.score))continue;
      const w=d.weight/d.details.length;
      sum+=w*x.score;
      weight+=w;
      included.push({domain,id:x.id,weight:w,period:x.period,score:x.score});
    }
  }
  return {score:weight?sum/weight:null,coverage:weight,included,publicationReady:false};
}
module.exports={confirmedRegistration,legalRates,provisional};
