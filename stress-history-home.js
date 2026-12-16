'use strict';
(()=>{
const valid=Number.isFinite;
const mean=a=>a.reduce((s,x)=>s+x,0)/a.length;
const month=s=>12*Number(s.slice(0,4))+Number(s.slice(5,7));
function pearson(pairs){
 if(pairs.length<3)return null;
 const x=mean(pairs.map(p=>p[0])),y=mean(pairs.map(p=>p[1]));
 let a=0,b=0,c=0;
 for(const [u,v] of pairs){a+=(u-x)*(v-y);b+=(u-x)**2;c+=(v-y)**2}
 return b*c?a/Math.sqrt(b*c):null;
}
function compare(rows,lag=0,delta=false){
 const map=new Map(rows.map(r=>[month(r.date),r])),pairs=[];
 for(const [t,r] of map){
  const b=map.get(t+lag)?.clifs;
  if(!valid(r.score)||!valid(b))continue;
  if(delta){
   const prev=map.get(t-1)?.score,last=map.get(t+lag-1)?.clifs;
   if(valid(prev)&&valid(last))pairs.push([r.score-prev,b-last]);
  }else pairs.push([r.score,b]);
 }
 return {n:pairs.length,r:pearson(pairs)};
}
function percentiles(rows){
 const common=rows.filter(r=>valid(r.score)&&valid(r.clifs));
 const rank=(k,x)=>100*common.reduce((s,r)=>s+(r[k]<x?1:r[k]===x?.5:0),0)/common.length;
 return rows.map(r=>valid(r.score)&&valid(r.clifs)?{...r,a:rank('score',r.score),b:rank('clifs',r.clifs)}:{...r,a:null,b:null});
}
function timeline(rows,current,clifs){
 const byMonth=new Map(rows.map(r=>[r.date.slice(0,7),{date:r.date,score:r.fixed,coverage:valid(r.fixedCount)?100*r.fixedCount/11:null,clifs:clifs[r.date.slice(0,7)]}]));
 const put=(date,general,origin)=>{
  if(!valid(general)||general<0||general>100||date>current.asOf)return;
  const k=date.slice(0,7),r=byMonth.get(k)||{date,score:null,coverage:null,clifs:clifs[k]};
  if(r.stamp&&origin==='publicat'&&r.origin===origin&&date<r.stamp)return;
  byMonth.set(k,{...r,general,origin,stamp:date});
 };
 if(current){
  for(const [d,v] of current.generalHistory||[])put(d,v,'reconstruit');
  for(const p of current.archive||[])if(p.version===current.version)put(p.asOf,p.score,'publicat');
  put(current.asOf,current.general.score,'publicat');
 }
 const ordered=[...byMonth.values()].sort((a,b)=>a.date.localeCompare(b.date));
 const values=ordered.map(r=>r.general).filter(valid);
 for(const r of ordered)if(valid(r.general))r.grank=100*values.reduce((n,x)=>n+(x<r.general?1:x===r.general?.5:0),0)/values.length;
 return ordered;
}
if(typeof module!=='undefined'){module.exports={compare,percentiles,timeline};return}
const el=id=>document.getElementById('home-history-'+id),svg=el('chart'),slider=el('month');
const h=globalThis.radarHistory,c=globalThis.radarClifs||{},dates=Object.keys(c).sort();
if(!h||!svg)return;
const fmt=(x,n=1)=>valid(x)?x.toLocaleString('ro-RO',{maximumFractionDigits:n}):'—';
const last=dates.at(-1),now=new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Bucharest'});
document.getElementById('home-clifs-period').textContent=last?dates[0]+' – '+last:'date indisponibile';
el('warning').textContent=!last?'Seria BCE lipsește.':globalThis.clifsFailed?'Actualizarea BCE a eșuat. Ultima lună păstrată este '+last+'.':month(now)-month(last)>2?'Seria BCE are peste două luni întârziere.':'';
const limit=Math.max(.5,Math.ceil(Math.max(0,...Object.values(c).filter(valid))*10)/10);
const events=['2008-09','2011-07','2014-03','2016-06','2020-03','2022-02','2023-01'];
const left=48,width=680;
let history,full,start,end,rows,ranked;
function add(tag,attrs,t){
 const n=document.createElementNS('http://www.w3.org/2000/svg',tag);
 for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);
 if(t!=null)n.textContent=t;
 svg.append(n);return n;
}
const x=i=>rows.length===1?left+width/2:left+width*i/(rows.length-1);
const y=v=>240-1.9*v;
function fraction(e){
 const p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;
 return Math.max(0,Math.min(1,(p.matrixTransform(svg.getScreenCTM().inverse()).x-left)/width));
}
const pair=p=>valid(p.r)?fmt(p.r,3)+' (n='+p.n+')':'—';
function select(i){
 slider.value=i;
 const r=rows[i],label=r.date.slice(0,7);
 const cursor=svg.querySelector('#history-cursor');
 cursor.setAttribute('x1',x(i));cursor.setAttribute('x2',x(i));
 el('value').textContent=label+' · General '+(valid(r.general)?fmt(r.general,2)+' / 100 ('+r.origin+' · '+r.stamp.split('-').reverse().join('.')+')'+(ranked?' · percentila '+fmt(r.grank):''):'—')+' · Istoric '+(valid(r.score)?fmt(r.score)+' / 100':'—')+' · BCE CLIFS '+fmt(r.clifs,4)+(valid(r.coverage)?' · Acoperire istoric '+fmt(r.coverage)+'%':'')+(ranked&&valid(r.a)?' · Percentile istoric / BCE '+fmt(r.a)+' / '+fmt(r.b):'');
 el('rolling').textContent='Corelație istoric / BCE până în '+label+' · '+[12,24,36].map(n=>{
  const p=compare(history.filter(t=>month(t.date)<=month(r.date)&&month(t.date)>month(r.date)-n));
  return n+' luni '+(p.n===n?fmt(p.r,3):'—');
 }).join(' · ');
}
function draw(i){
 svg.replaceChildren();
 for(const v of [0,25,50,75,100]){
  add('line',{x1:left,x2:left+width,y1:y(v),y2:y(v),stroke:'currentColor',opacity:.16});
  add('text',{x:40,y:y(v)+4,'text-anchor':'end',fill:'currentColor','font-size':12},v);
  add('text',{x:735,y:y(v)+4,fill:'#60a5fa','font-size':12},ranked?v:fmt(limit*v/100,3));
 }
 const descriptions=document.querySelectorAll('#history-events li');
 let lastLabel=-100;
 for(const e of events){
  const j=rows.findIndex(r=>r.date.startsWith(e));if(j<0)continue;
  const year=e.slice(0,4),name=Array.from(descriptions).find(li=>li.textContent.startsWith(year))?.textContent||year;
  const marker=add('line',{x1:x(j),x2:x(j),y1:50,y2:240,stroke:'var(--event)','stroke-width':1.4,'stroke-dasharray':'4 4'});
  const label=add('text',{x:x(j),y:x(j)-lastLabel<35?18:35,'text-anchor':'middle',fill:'var(--event)','font-size':12,'font-weight':600},year);
  lastLabel=x(j);
  for(const node of [marker,label]){
   const title=document.createElementNS('http://www.w3.org/2000/svg','title');
   title.textContent=name;node.append(title);
  }
 }
 for(const [key,color] of [['coverage','#8495aa'],['a','#49caa2'],['b','#60a5fa'],[ranked?'grank':'general','#a855f7']]){
  const purple=color==='#a855f7';let d='',prev=false;
  rows.forEach((r,j)=>{
   const v=r[key];if(!valid(v)){prev=false;return}
   if(j&&month(r.date)-month(rows[j-1].date)!==1)prev=false;
   d+=(prev?' L':' M')+x(j)+' '+y(v);
   if((purple&&r.origin==='publicat')||!prev||j===rows.length-1||!valid(rows[j+1][key]))add('circle',{cx:x(j),cy:y(v),r:purple&&r.origin==='publicat'?4.5:2,fill:color});
   prev=true;
  });
  add('path',{d,fill:'none',stroke:color,'stroke-width':key==='coverage'?1.3:2.4,'stroke-dasharray':key==='coverage'?'4 4':purple?'6 3':''});
 }
 const step=Math.max(1,Math.ceil(rows.length/7));
 rows.forEach((r,j)=>{if(j%step===0)add('text',{x:x(j),y:262,'text-anchor':'middle',fill:'currentColor','font-size':12},r.date.slice(0,7))});
 add('line',{id:'history-cursor',y1:50,y2:240,stroke:'currentColor',opacity:.32});
 select(i);
 el('period').textContent=rows[0].date.slice(0,7)+' – '+rows.at(-1).date.slice(0,7);
 el('stats').innerHTML=[0,1,3,6,9,12,18].map(n=>'<tr><th>'+n+' luni</th>'+[false,true].flatMap(diff=>[n,-n].map(l=>'<td>'+pair(compare(rows,l,diff))+'</td>')).join('')+'</tr>').join('');
}
function view(a,span){
 span=Math.min(full.length-1,Math.max(Math.min(full.length-1,2),Math.round(span)));
 start=Math.max(0,Math.min(Math.round(a),full.length-1-span));end=start+span;
 rows=full.slice(start,end+1);slider.max=span;draw(span);
}
function refresh(){
 ranked=el('scale').value==='rank';
 const v=el('range').value;
 const series='Stres economic istoric · 11 indicatori ficși';
 el('general').textContent='● Stres economic general'+(ranked?' · percentilă istorică':'');
 el('radar').textContent='● '+series+(ranked?' · percentilă istorică':'');
 history=timeline(h.rows,globalThis.radarCurrent,c);
 full=ranked?percentiles(history):history.map(r=>({...r,a:r.score,b:valid(r.clifs)?100*r.clifs/limit:null}));
 if(v==='2007')full=full.filter(r=>r.date>='2007-01-01');
 else if(['2008','2020','2022'].includes(v))full=full.filter(r=>r.date.startsWith(v)||v==='2008'&&r.date.startsWith('2009'));
 else if(v!=='all')full=full.slice(-Number(v));
 el('rank-note').hidden=!ranked;
 el('legend').textContent=ranked?'BCE CLIFS România · percentilă istorică (0–100)':'BCE CLIFS România · axa dreaptă 0–'+fmt(limit);
 view(0,full.length-1);
}
for(const k of ['range','scale'])el(k).onchange=refresh;
slider.oninput=()=>select(+slider.value);
el('reset').onclick=()=>view(0,full.length-1);
function zoom(k,f){const span=end-start,n=Math.max(2,Math.min(full.length-1,Math.round(span*f)));view(start+k*(span-n),n)}
el('in').onclick=()=>zoom(.5,.65);el('out').onclick=()=>zoom(.5,1.6);
svg.addEventListener('wheel',e=>{if(full.length<=3)return;e.preventDefault();zoom(fraction(e),Math.exp(Math.max(-2,Math.min(2,e.deltaY*.002))))},{passive:false});
const touches=new Map();
let base=null,moved=false;
function anchor(){
 const [a,b]=touches.values();
 base={a,start,span:end-start,dist:b==null?0:Math.abs(b-a),mid:b==null?a:(a+b)/2};
}
svg.onpointerdown=e=>{
 if(e.button!==0)return;
 svg.setPointerCapture(e.pointerId);touches.set(e.pointerId,fraction(e));moved=touches.size>1;anchor();
};
svg.onpointermove=e=>{
 const k=fraction(e);
 if(!touches.has(e.pointerId)){
  if(e.pointerType==='mouse'&&!touches.size)select(Math.round(k*(rows.length-1)));
  return;
 }
 touches.set(e.pointerId,k);
 const [a,b]=touches.values();
 if(b!=null){
  const span=Math.max(2,Math.min(full.length-1,base.span*base.dist/Math.max(.01,Math.abs(a-b))));
  view(base.start+base.mid*base.span-(a+b)/2*span,span);
 }else if(Math.abs(base.a-a)>.008){
  moved=true;view(base.start+(base.a-a)*base.span,base.span);
 }
};
svg.onpointerup=e=>{
 if(!moved&&touches.has(e.pointerId))select(Math.round(fraction(e)*(rows.length-1)));
 touches.delete(e.pointerId);if(touches.size)anchor();
};
svg.onlostpointercapture=svg.onpointercancel=e=>{if(touches.delete(e.pointerId)&&touches.size)anchor()};
refresh();
})();
