
// Theme preference; light is the default for new visitors.
(function(){
 const root=document.documentElement;const key='economic-radar-theme';let mode='light';try{if(localStorage.getItem(key)==='dark')mode='dark'}catch(_){}
 const style=document.createElement('style');style.textContent=`
 .radar-theme-toggle{font:inherit;display:inline-flex;align-items:center;justify-content:center;gap:7px;min-height:40px;padding:8px 13px;border:1px solid #435063;border-radius:20px;background:#19212c;color:#e5eaf0;cursor:pointer;flex-shrink:0} .radar-theme-toggle:focus-visible{outline:2px solid #888;outline-offset:3px}.radar-heading{display:flex;align-items:center;justify-content:space-between;gap:12px}.radar-heading h1{margin-top:0;min-width:0}.radar-theme-toggle svg{width:18px;height:18px;flex-shrink:0}
 html[data-theme=light]{color-scheme:light;background:#fff}html[data-theme=light] body{background:#fff;color:#202020}html[data-theme=light] h1{color:#171717}html[data-theme=light] small,html[data-theme=light] p,html[data-theme=light] th,html[data-theme=light] footer{color:#666}html[data-theme=light] a{color:#365f85}html[data-theme=light] section,html[data-theme=light] article{background:#fafafa;border-color:#e1e1e1}html[data-theme=light] .grid article{background:#fff}html[data-theme=light] .value{color:#202020}html[data-theme=light] td,html[data-theme=light] th,html[data-theme=light] .market-tabs,html[data-theme=light] .radar-nav{border-color:#e1e1e1}html[data-theme=light] button,html[data-theme=light] select,html[data-theme=light] .onrc-tabs label,html[data-theme=light] #ios-install summary{background:#f4f4f4!important;color:#333!important;border-color:#ddd!important}html[data-theme=light] button[aria-selected=true],html[data-theme=light] .onrc-choice:checked~.onrc-tabs label:hover{background:#e5e5e5!important;color:#171717!important;border-color:#aaa!important}html[data-theme=light] .radar-nav button:not([aria-selected=true]){background:transparent!important;border-color:transparent!important}html[data-theme=light] #radar-analysis>section,html[data-theme=light] #conclusions article{background:transparent}html[data-theme=light] #conclusions article{border-color:#e1e1e1}html[data-theme=light] #conclusions p{color:#333}html[data-theme=light] #conclusions small{color:#666}html[data-theme=light] #conclusions .editorial-chart{background:#fafafa;border-color:#ddd}html[data-theme=light] a[href^="economicradar:"]{background:#ededed!important;color:#222!important}html[data-theme=light] input[type=range],html[data-theme=light] input[type=checkbox]{accent-color:#555}html[data-theme=light] svg text[fill="#a6b3c3"],html[data-theme=light] svg text[fill="#e5eaf0"]{fill:#555}html[data-theme=light] svg line[stroke="#435063"],html[data-theme=light] svg line[stroke="#354354"]{stroke:#d2d2d2}html[data-theme=light] svg line[stroke="#a6b3c3"]{stroke:#777}
 ${Object.entries({'#e5bd69':'#946713','#60a5fa':'#2563a6','#22c55e':'#15803d','#c084fc':'#8246b5','#d7a24c':'#966310','#f59e0b':'#a35c08','#ef4444':'#c62828','#38bdf8':'#087b9f','#f472b6':'#b42d77','#f97316':'#b84c09','#64c58b':'#217a47','#6099e8':'#285fa5','#f28b82':'#b33b32'}).map(([a,b])=>'html[data-theme=light] svg [stroke="'+a+'"]{stroke:'+b+'}html[data-theme=light] svg [fill="'+a+'"]{fill:'+b+'}html[data-theme=light] a[style*="'+a+'"]{color:'+b+'!important}').join('\n')}
 @media(max-width:600px){.radar-theme-toggle{padding:8px 10px}.radar-heading{gap:8px}.radar-theme-toggle span{display:none}}
 `;document.head.append(style);
 const h=document.querySelector('h1');if(!h)return;const wrap=document.createElement('div');wrap.className='radar-heading';h.before(wrap);wrap.append(h);const btn=document.createElement('button');btn.type='button';btn.className='radar-theme-toggle';wrap.append(btn);
 function apply(){root.dataset.theme=mode;const dark=mode==='dark';btn.setAttribute('aria-label',dark?'Activează tema deschisă':'Activează tema întunecată');btn.title=btn.getAttribute('aria-label');btn.replaceChildren();const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('fill','none');svg.setAttribute('stroke','currentColor');svg.setAttribute('stroke-width','1.8');svg.setAttribute('stroke-linecap','round');svg.setAttribute('aria-hidden','true');const path=document.createElementNS(svg.namespaceURI,'path');path.setAttribute('d',dark?'M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4m0-14.2-1.4 1.4M6.3 17.7l-1.4 1.4M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0':'M20.9 13.35A9 9 0 0 1 10.65 3.1 9 9 0 1 0 20.9 13.35Z');svg.append(path);const label=document.createElement('span');label.textContent=dark?'Light':'Dark';btn.append(svg,label);document.querySelector('meta[name=theme-color]')?.setAttribute('content',dark?'#10151d':'#ffffff');}
 btn.addEventListener('click',()=>{mode=mode==='light'?'dark':'light';try{localStorage.setItem(key,mode)}catch(_){}apply()});apply();
})();

const radarTabs=[...document.querySelectorAll('.radar-nav [role=tab]')];
function activateRadar(i,focus=false){radarTabs.forEach((b,j)=>{b.setAttribute('aria-selected',String(i===j));b.tabIndex=i===j?0:-1;document.getElementById(b.getAttribute('aria-controls')).hidden=i!==j});if(focus)radarTabs[i].focus()}
radarTabs.forEach((b,i)=>{b.addEventListener('click',()=>activateRadar(i));b.addEventListener('keydown',e=>{let j=e.key==='ArrowRight'?(i+1)%radarTabs.length:e.key==='ArrowLeft'?(i+radarTabs.length-1)%radarTabs.length:e.key==='Home'?0:e.key==='End'?radarTabs.length-1:-1;if(j>=0){e.preventDefault();activateRadar(j,true)}})});

(()=>{const tabs=[...document.querySelectorAll('#market-section [role="tab"]')];function activate(tab){for(const t of tabs){const active=t===tab;t.setAttribute('aria-selected',String(active));t.tabIndex=active?0:-1;document.getElementById(t.getAttribute('aria-controls')).hidden=!active;}}tabs.forEach((t,i)=>{t.addEventListener('click',()=>activate(t));t.addEventListener('keydown',e=>{let n=e.key==='ArrowRight'?(i+1)%tabs.length:e.key==='ArrowLeft'?(i+tabs.length-1)%tabs.length:e.key==='Home'?0:e.key==='End'?tabs.length-1:-1;if(n>=0){e.preventDefault();activate(tabs[n]);tabs[n].focus();}});});})();

function formatDate(v){if(v==null||v==='')return '—';if(typeof v==='string'){let m=v.match(/^(\d{4})-(\d{2})-(\d{2})(?:$|T)/);if(m&&v.length===10)return m[3]+'.'+m[2]+'.'+m[1];m=v.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);if(m)return m[2].padStart(2,'0')+'.'+m[1].padStart(2,'0')+'.'+m[3];m=v.match(/^(\d{1,2})\.(\d{1,2})\.(\d{4})$/);if(m)return m[1].padStart(2,'0')+'.'+m[2].padStart(2,'0')+'.'+m[3]}let d=new Date(v);return Number.isFinite(+d)?new Intl.DateTimeFormat('ro-RO',{day:'2-digit',month:'2-digit',year:'numeric',timeZone:'UTC'}).format(d):String(v)}
function formatUpdate(v){let d=new Date(v);if(!Number.isFinite(+d))return formatDate(v);let p=new Intl.DateTimeFormat('ro-RO',{timeZone:'Europe/Bucharest',day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}).formatToParts(d);let a=Object.fromEntries(p.map(x=>[x.type,x.value]));return a.day+'.'+a.month+'.'+a.year+' · '+a.hour+':'+a.minute+':'+a.second}
const el=id=>document.getElementById(id);function cell(row,v){let c=row.insertCell();c.textContent=v??'—';return c}function status(x){return (x?.updated?'Ultima actualizare reușită: '+formatUpdate(x.updated):'Nicio actualizare reușită până acum')+(x?.error?' · Ultima încercare a eșuat: '+x.error:'')}
function translateSource(s){return typeof s==='string'?s.replace('gold futures, USD/oz','contracte futures pe aur, USD/uncie').replace('spot, USD/oz','preț spot, USD/uncie').replace('watchlist:','listă de monitorizare:').replace(' checked',' verificate').replace('not national coverage','fără acoperire națională'):s}
function renderHistory(rows){
 const data=(Array.isArray(rows)?rows:[]).filter(r=>r&&/^\d{4}-\d{2}-\d{2}$/.test(r.snapshot_date)).sort((a,b)=>a.snapshot_date.localeCompare(b.snapshot_date));
 const host=el('historyCharts');host.style.display='block';
 const select=periodSelect();host.before(select);
 const ns='http://www.w3.org/2000/svg';
 function draw(){host.replaceChildren();if(!data.length){el('historyStatus').textContent='Nu există încă ediții istorice';return;}
 const last=new Date(data.at(-1).snapshot_date);const cutoff=periodStart(last,+select.value);const subset=data.filter(r=>Date.parse(r.snapshot_date)>=cutoff);
 el('historyStatus').textContent=subset.length+' ediții publicate · Fără estimări pentru datele lipsă';
 const startYear=new Date(subset[0].snapshot_date).getUTCFullYear(),endYear=last.getUTCFullYear();const start=Date.UTC(startYear,0,1),end=Date.UTC(endYear+1,0,1);const W=Math.max(960,(endYear-startYear+1)*160+110),L=100,R=W-20,T=20,B=190;const x=t=>L+(R-L)*(t-start)/(end-start);
 for(const [key,label,color] of [['total_firme_romania','Total firme înregistrate','#3b82f6'],['total_dezvoltatori_identificati','Firme cu activitate de dezvoltare imobiliară autorizată','#22c55e'],['insolventa','Dezvoltatori cu stare de insolvență','#f59e0b'],['faliment','Dezvoltatori cu stare de faliment','#ef4444']]){
 const card=document.createElement('article');const title=document.createElement('h3');title.textContent=label;title.style.color=color;card.append(title);host.append(card);const points=subset.filter(r=>Number.isInteger(r[key])&&r[key]>=0);if(!points.length)continue;
 const svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox',`0 0 ${W} 245`);svg.style.minWidth=W+'px';svg.setAttribute('role','img');svg.setAttribute('aria-label',label);
 function add(tag,attrs,text){const e=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);if(text!==undefined)e.textContent=text;svg.append(e);return e;}
 const max=Math.max(1,...points.map(r=>r[key])),raw=max/5,pow=10**Math.floor(Math.log10(raw)),step=Math.max(1,[1,2,5,10].find(v=>v*pow>=raw)*pow),top=Math.ceil(max/step)*step;const y=v=>B-(B-T)*v/top;
 for(let v=0;v<=top;v+=step){add('line',{x1:L,x2:R,y1:y(v),y2:y(v),stroke:'#435063','stroke-dasharray':'3 3'});add('text',{x:L-9,y:y(v)+4,'text-anchor':'end',fill:'#a6b3c3','font-size':12},v.toLocaleString('ro-RO'));}
 for(let yr=startYear;yr<=endYear;yr++){for(let m=0;m<12;m+=3){let xx=x(Date.UTC(yr,m,1));add('line',{x1:xx,x2:xx,y1:T,y2:B,stroke:'#435063',opacity:m===0?1:.4});add('text',{x:xx,y:B+17,fill:'#a6b3c3','font-size':11,'text-anchor':'middle'},['Ian','Apr','Iul','Oct'][m/3]);}add('text',{x:x(Date.UTC(yr,6,1)),y:B+39,fill:'#e5eaf0','font-size':13,'text-anchor':'middle'},yr);}
 add('polyline',{points:points.map(r=>`${x(Date.parse(r.snapshot_date))},${y(r[key])}`).join(' '),fill:'none',stroke:color,'stroke-width':2});for(const r of points){let dot=add('circle',{cx:x(Date.parse(r.snapshot_date)),cy:y(r[key]),r:4,fill:color});let tip=document.createElementNS(ns,'title');tip.textContent=formatDate(r.snapshot_date)+' : '+r[key].toLocaleString('ro-RO');dot.append(tip);}
 const scroll=document.createElement('div');scroll.className='scroll';scroll.append(svg);card.append(scroll);
 }
 }select.addEventListener('change',draw);draw();
}
const legislativeEvents=[{"date":"2025-08-01","type":"fiscal","label":"TVA locuințe – Legea 141/2025","description":"Schimbarea regimului TVA; derogare tranzitorie de 9% pentru achiziții eligibile până la 31 iulie 2026.","url":"https://legis.medleg.ro/legislatie/2025-lege-141"},{"date":"2026-08-01","type":"fiscal","label":"Expirarea derogării TVA de 9%","description":"Termenul tranzitoriu prevăzut la art. III din Legea 141/2025 se încheie la 31 iulie 2026.","url":"https://legis.medleg.ro/legislatie/2025-lege-141"},{"date":"2026-08-25","type":"urbanism","label":"Intrarea în vigoare a CATUC","description":"Legea 169/2026, Monitorul Oficial 661 din 10 august 2026. Procedurile anterior inițiate au reguli tranzitorii.","url":"https://legislatie.just.ro/Public/DetaliiDocumentAfis/313329"},{"date":"2026-08-26","type":"urbanism","label":"Formulare noi de autorizare","description":"Ordinul MDLPA 975/2026, Monitorul Oficial 711. Formularele devin obligatorii; cererile anterioare păstrează formularele aplicabile la depunere.","url":"https://legislatie.just.ro/Public/DetaliiDocument/313678"}];
function periodSelect(){
 const select=document.createElement('select');
 select.setAttribute('aria-label','Perioada graficului');
 select.style.cssText='background:#263b50;color:#e5eaf0;padding:9px;border:1px solid #435063;border-radius:6px;margin:4px 8px 10px 0';
 for(const months of [0,1,3,6,12,36,60,120]){
   const label=!months?'Tot istoricul':months===1?'1 lună':months<12?months+' luni':months===12?'1 an':months/12+' ani';
   select.add(new Option(label,months));
 }
 return select;
}
function periodStart(end,months,monthly=false){
 if(!months||!end)return -Infinity;
 const d=new Date(end),day=d.getUTCDate();
 d.setUTCMonth(d.getUTCMonth()-months+(monthly?1:0),1);
 if(!monthly){
   const lastDay=new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+1,0)).getUTCDate();
   d.setUTCDate(Math.min(day,lastDay));
 }
 return +d;
}
function marketChart(rows,unit,id='chart',color){
 const host=el(id),period=periodSelect();
 host.before(period);
 const end=Math.max(...rows.filter(r=>Number.isFinite(r.price)).map(r=>Date.parse(r.date)).filter(Number.isFinite));
 function refresh(){
   const start=periodStart(end,+period.value);
   renderGold(rows.filter(r=>Date.parse(r.date)>=start),unit,id,color);
 }
 period.onchange=refresh;
 refresh();
}
function renderGold(rows,unit='lei/gram',hostId='chart',color='#e5bd69',monthly=false){
 const onrc=hostId==='onrc-all-chart'||hostId==='onrc-dev-chart';
 const intervalPoints=onrc&&!monthly;
 const annotate=onrc||hostId==='propertyChart'||hostId==='ins-history-chart'||unit==='firme';let showLegislation=true;const eventColor=e=>e.type==='urbanism'?'#d7a24c':'#c084fc';
 const g=rows.filter(r=>Number.isFinite(r.price)&&Number.isFinite(Date.parse(r.date))).sort((a,b)=>a.date.localeCompare(b.date));if(!g.length)return;
 const host=el(hostId);host.replaceChildren();const ns='http://www.w3.org/2000/svg',W=1000,H=350,L=90,R=975,T=22,B=285;
 const fullFirst=Date.parse(intervalPoints?g[0].start:g[0].date),fullLast=Date.parse(g.at(-1).date);let first=fullFirst,last=fullLast;
 const min=Math.min(...g.map(r=>r.price)),max=Math.max(...g.map(r=>r.price));
 const raw=Math.max((max-min)/6,unit==='lei/euro'?0.001:0.01),power=10**Math.floor(Math.log10(raw)),step=power*[1,2,5,10].find(n=>n*power>=raw),lo=Math.max(0,Math.floor(min/step)*step),hi=Math.max(lo+step,Math.ceil(max/step)*step);
 const x=t=>L+(R-L)*(t-first)/(last-first||1),y=v=>B-(B-T)*(v-lo)/(hi-lo),fmt=v=>v.toLocaleString('ro-RO',{maximumFractionDigits:unit==='lei/euro'?4:2}),date=monthly?t=>new Intl.DateTimeFormat('ro-RO',{month:'short',year:'numeric',timeZone:'UTC'}).format(new Date(t)):formatDate;
 const svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 '+W+' '+H);svg.style.minWidth='760px';svg.setAttribute('aria-label','Evoluția cotației în '+unit);svg.setAttribute('role','img');
 function add(tag,attrs,label){let e=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);if(label!==undefined)e.textContent=label;svg.append(e);return e}
 let cursor,dot;const legend=document.createElement('div');function draw(){svg.replaceChildren();legend.replaceChildren();
 add('text',{x:L,y:14,fill:'#a6b3c3','font-size':12},unit);
 for(let v=lo;v<=hi;v+=step){add('line',{x1:L,x2:R,y1:y(v),y2:y(v),stroke:'#435063','stroke-dasharray':'3 3'});add('text',{x:L-10,y:y(v)+4,fill:'#a6b3c3','text-anchor':'end','font-size':12},fmt(v))}
 if(monthly&&first!==last&&last-first<180*86400000){for(const r of g){const t=Date.parse(r.date);if(t>=first&&t<=last)add('text',{x:x(t),y:B+20,fill:'#a6b3c3','text-anchor':'middle','font-size':12},date(t))}}else for(let i=0;i<=(first===last?0:6);i++){let t=first+(last-first)*i/6,xx=x(t);add('line',{x1:xx,x2:xx,y1:T,y2:B,stroke:'#435063',opacity:.6});add('text',{x:xx,y:B+20,fill:'#a6b3c3','text-anchor':'middle','font-size':12},date(t))}
 const visible=g.filter(r=>Date.parse(r.date)>=first&&Date.parse(r.date)<=last);let segments=[],seg=[];for(const r of visible){if(monthly&&seg.length&&Date.parse(r.date)-Date.parse(seg.at(-1).date)>32*86400000){segments.push(seg);seg=[]}seg.push(r)}if(seg.length)segments.push(seg);for(const part of segments){if(!intervalPoints)add('polyline',{points:part.map(r=>x(Date.parse(r.date))+','+y(r.price)).join(' '),fill:'none',stroke:color,'stroke-width':2});if(monthly||intervalPoints)for(const r of part)add('circle',{cx:x(Date.parse(r.date)),cy:y(r.price),r:intervalPoints?4:2.5,fill:color});}
 if(annotate&&showLegislation){
 const visibleEvents=legislativeEvents.filter(e=>Date.parse(e.date)>=first&&Date.parse(e.date)<=last);
 if(visibleEvents.length){const heading=document.createElement('p');heading.textContent='Evenimente legislative în intervalul vizibil · nu implică o relație cauzală';legend.append(heading);}
 visibleEvents.forEach((e,i)=>{const xx=x(Date.parse(e.date)),c=eventColor(e);const line=add('line',{x1:xx,x2:xx,y1:T,y2:B,stroke:c,'stroke-width':2,'stroke-dasharray':'5 4'});const tooltip=document.createElementNS(ns,'title');tooltip.textContent=e.date+' · '+e.label;line.append(tooltip);add('text',{x:Math.min(R-8,Math.max(L+8,xx)),y:T+12+(i%4)*15,fill:c,'font-size':12,'text-anchor':'middle'},String(i+1));
 const item=document.createElement('p');item.style.cssText='font-size:0.9em;margin:6px 0';const a=document.createElement('a');a.href=e.url;a.target='_blank';a.rel='noopener noreferrer';a.textContent=(i+1)+'. '+e.date+' · '+e.label;a.style.color=c;item.append(a,document.createTextNode(' — '+e.description));legend.append(item);});
 }
 cursor=add('line',{y1:T,y2:B,stroke:'#a6b3c3',visibility:'hidden'});dot=add('circle',{r:5,fill:color,visibility:'hidden'});}
 draw();
 const readout=document.createElement('p');readout.textContent=(g.at(-1).interval?'Ultimul interval: ':monthly?'Ultima lună: ':'Ultima cotație: ')+(g.at(-1).interval||date(last))+' · '+fmt(g.at(-1).price)+' '+unit;
 const range=document.createElement('input');range.type='range';range.min=0;range.max=g.length-1;range.value=g.length-1;range.style.width='100%';range.setAttribute('aria-label','Selectează data cotației');
 function show(i){let r=g[i],t=Date.parse(r.date);if(t<first||t>last)return;let xx=x(t);cursor.setAttribute('x1',xx);cursor.setAttribute('x2',xx);cursor.setAttribute('visibility','visible');dot.setAttribute('cx',xx);dot.setAttribute('cy',y(r.price));dot.setAttribute('visibility','visible');range.value=i;readout.textContent=(r.interval||date(Date.parse(r.date)))+' · '+fmt(r.price)+' '+unit}
 range.addEventListener('input',()=>show(Number(range.value)));function nearestPoint(e){let p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;let q=p.matrixTransform(svg.getScreenCTM().inverse());let t=first+(q.x-L)/(R-L)*(last-first);let i=0,j=g.length-1;while(i<j){let m=(i+j)>>1;if(Date.parse(g[m].date)<t)i=m+1;else j=m}if(i>0&&Math.abs(Date.parse(g[i-1].date)-t)<Math.abs(Date.parse(g[i].date)-t))i--;show(i)}
 svg.addEventListener('pointermove',nearestPoint);if(onrc)svg.addEventListener('click',nearestPoint);
 svg.style.userSelect='none';svg.style.cursor='crosshair';
 const controls=document.createElement('div');controls.style.cssText='display:flex;gap:12px;align-items:center;flex-wrap:wrap';
 const reset=document.createElement('button');reset.textContent='Resetează zoom';reset.style.cssText='padding:8px 12px;background:#263b50;color:#e5eaf0;border:1px solid #435063;border-radius:6px;cursor:pointer';
 const hint=document.createElement('small');hint.textContent='Scroll pe grafic: apropiere / depărtare. Trage graficul pentru deplasare.';
 controls.append(reset,hint);if(annotate){const label=document.createElement('label');const cb=document.createElement('input');cb.type='checkbox';cb.checked=true;cb.onchange=()=>{showLegislation=cb.checked;draw()};label.append(cb,document.createTextNode(' Marcaje legislative'));controls.append(label);}
 function view(a,b){let span=Math.min(fullLast-fullFirst,b-a);first=Math.max(fullFirst,Math.min(a,fullLast-span));last=first+span;draw();readout.textContent='Interval vizibil: '+date(first)+' – '+date(last);}
 reset.onclick=()=>view(fullFirst,fullLast);
 function fraction(e){let p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return Math.max(0,Math.min(1,(p.matrixTransform(svg.getScreenCTM().inverse()).x-L)/(R-L)))}
 svg.addEventListener('wheel',e=>{if(fullLast<=fullFirst)return;e.preventDefault();let k=fraction(e),span=last-first,n=Math.min(fullLast-fullFirst,Math.max(Math.min((monthly?95:14)*86400000,fullLast-fullFirst),span*Math.exp(Math.max(-2,Math.min(2,e.deltaY*.002))))),anchor=first+k*span;view(anchor-k*n,anchor+(1-k)*n)},{passive:false});
 let drag=null;svg.addEventListener('pointerdown',e=>{if(e.button!==0)return;drag={k:fraction(e),a:first,b:last};svg.setPointerCapture(e.pointerId)});svg.addEventListener('pointermove',e=>{if(drag){let delta=(drag.k-fraction(e))*(drag.b-drag.a);view(drag.a+delta,drag.b+delta)}});svg.addEventListener('pointerup',()=>drag=null);svg.addEventListener('pointercancel',()=>drag=null);svg.addEventListener('lostpointercapture',()=>drag=null);
 const scroll=document.createElement('div');scroll.className='scroll';scroll.append(svg);host.append(controls,scroll,range,readout);let summary=document.createElement('p');summary.textContent=date(fullFirst)+' – '+date(fullLast)+' · Minim: '+fmt(min)+' · Maxim: '+fmt(max)+' '+unit+' · '+g.length+(monthly?' luni disponibile':g[0].interval?' intervale observate':' cotații');host.append(summary);if(annotate)host.append(legend);
}
const marketSpecs=[["brent","Petrol Brent","USD/baril","#c084fc"],["diesel","Motorină · NY Harbor ULSD","USD/litru","#60a5fa"],["gasoline","Benzină · RBOB","USD/litru","#f97316"],["eur_ron","Curs EUR/RON","lei/euro","#22c55e"]];
function renderMarkets(d){for(const [k,title,unit,color] of marketSpecs){const series=d[k];const rows=Array.isArray(series?.data)?series.data:[];el(k+'Status').textContent=series?status(series):'Colectarea datelor nu este încă disponibilă.';el(k+'Source').textContent=series?.source||'';if(rows.length){let last=rows.at(-1);el(k+'Value').textContent=last.price.toLocaleString('ro-RO',{maximumFractionDigits:k==='eur_ron'?4:2})+' '+unit;marketChart(rows,unit,k+'Chart',color)}}}

// Fixed CAEN Rev.1 archive from INS TEMPO via INS+ (INT101K, INT101L).
// Year, group 701, class 7011, class 4521. Checked against INT101B by size.
const historicINS=[[1997, 234, null, null], [1998, 262, null, null], [1999, 294, null, null], [2000, 305, null, null], [2001, 338, null, null], [2002, 350, 121, 7895], [2003, 610, 201, 8772], [2004, 1104, 364, 11264], [2005, 1716, 658, 14236], [2006, 2429, 980, 17729], [2007, 3601, 1628, 24476], [2008, 4535, 2174, 25372]];
const onrcArchive=fetch('onrc_monthly_v90.json',{cache:'no-store'})
 .then(r=>r.ok?r.json():null).catch(()=>null);

async function renderAnnualHistory(panel){
 const archive=await onrcArchive;
 const totals=new Map();

 for(const r of archive?.monthly||[]){
   const year=Number(r.month.slice(0,4));
   if(!totals.has(year))totals.set(year,new Map());
   totals.get(year).set(r.month,r);
 }
 const end=Math.max(2027,...totals.keys());
 const details=document.createElement('details');
 details.id='annual-firms';
 details.innerHTML=`<summary style="cursor:pointer;padding:14px 0;font-weight:600">Înmatriculări anuale ONRC · 1990–${end}</summary>
 <p>ONRC · Firme grupate după anul înmatriculării. Activitatea de dezvoltare este cea autorizată la data ediției <span></span>. În 1990 sunt disponibile doar trei luni. Din iulie până în noiembrie 2026 datele sunt provizorii.</p>
 <div class="scroll" tabindex="0" aria-label="Înmatriculări ONRC"><table>
 <thead><tr><th>An</th><th>Toate firmele</th><th>Cu CAEN de dezvoltare imobiliară</th></tr></thead><tbody></tbody></table></div>
 <p>— Date indisponibile. Anii incompleți includ doar lunile publicate. Ultima lună din ediție poate fi parțială.</p>
`;
 details.querySelector('span').textContent=archive?.registration_snapshot?formatDate(archive.registration_snapshot):'indisponibilă';
 const body=details.querySelector('tbody');
 for(let y=end;y>=1990;y--){
   const months=totals.get(y),row=body.insertRow();
   const sum=key=>months&&[...months.values()].every(r=>Number.isInteger(r[key]))?[...months.values()].reduce((v,r)=>v+r[key],0):null;
   const label=months&&months.size<12?' · '+months.size+' luni':y>new Date().getFullYear()?' · viitor':'';
   cell(row,y+label).style.whiteSpace='nowrap';
   for(const v of [sum('registrations'),sum('developers')]){
     cell(row,Number.isFinite(v)?v.toLocaleString('ro-RO'):'—');
   }
 }
 panel.prepend(details);
}
function renderOnrcArchive(){
 const panel=document.createElement('section');
 panel.id='onrc-archive';
 el('onrc-history').after(panel);
 panel.innerHTML=`<h2>Arhiva ONRC</h2>
 <details id="insolvency-reports"><summary style="cursor:pointer;padding:14px 0;font-weight:600">Insolvențe · rapoarte istorice 2009–2013</summary>
 <p>România · Toate domeniile. Fiecare rând acoperă strict perioada indicată. Rapoartele rămân separate de graficele calculate între edițiile ONRC.</p>
 <div class="scroll"><table><thead><tr><th>Perioadă</th><th>Firme</th><th>Sursă</th></tr></thead><tbody>
 <tr><td>2009 · an complet</td><td>19.894</td><td rowspan="2"><a href="https://www.fonduri-ue.ro/2007/res/filepicker_users/cd25a597fd-62/Documente_Suport/Rapoarte/2_Rapoarte_POSCCE/13.07/RAI_POS_CCE_2010.pdf#page=42">Raport POS CCE, p. 42 · date ONRC</a></td></tr>
 <tr><td>2010 · an complet</td><td>21.692</td></tr>
 <tr><td>2011 · ianuarie–mai</td><td>9.177</td><td><a href="https://www.onrc.ro/documente/presa/comunicat_21_06_2011/5-L85-1.pdf">ONRC · suma a cinci luni</a></td></tr>
 <tr><td>2012 · ianuarie–iunie</td><td>8.821</td><td rowspan="2"><a href="https://www.onrc.ro/documente/presa/comunicat_17_07_2013/5-L85-1.pdf">ONRC · semestrul I</a></td></tr>
 <tr><td>2013 · ianuarie–iunie</td><td>8.215</td></tr>
 </tbody></table></div>
 <p>În raportul din 2010, indicatorul pentru 2009 este descris ca incapacitate de plată. Pentru 1990–2008 lipsesc totalurile ONRC verificate. Pentru 2011–2013 sunt disponibile aici doar perioade parțiale.</p>
 <small>Reper separat pentru 2008 · <a href="https://www.mediafax.ro/economic/aproape-50-000-de-firme-au-intrat-in-insolventa-in-3-ani-7697899">Mediafax</a> citează 15.683 de cereri aprobate. Cifra nu intră în seria ONRC.</small></details>`;
 renderAnnualHistory(panel);
}
renderOnrcArchive();

function renderEnterprises(data){
 const panel=document.createElement('section');
 el('radar-firms').append(panel);
 panel.id='ins-comparison';
 panel.innerHTML=`<details><summary style="cursor:pointer;font-size:18px;font-weight:600">Comparație opțională · Întreprinderi active INS</summary>
 <p>România · CAEN Rev. 2 · Date anuale. INS numără întreprinderile active din fiecare clasă. ONRC include firmele cu activitatea autorizată, inclusiv ca activitate secundară. Cele două totaluri nu sunt direct comparabile.</p>
 <div class="grid"></div>
 <details><summary style="cursor:pointer;padding:14px 0">Detaliu INS · CAEN Rev. 2 din 2008</summary>
 <div class="scroll"><table><thead><tr><th>An</th><th>Dezvoltare imobiliară (4110)</th><th>Construcții de clădiri (4120)</th><th>Total diviziunea 41</th></tr></thead><tbody></tbody></table></div></details>
 <small></small><p>INS TEMPO prin <a href="https://ins.gov2.ro/">INS+</a> · Verificare între matricile
 <a href="https://statistici.insse.ro/tempoins/index.jsp?page=tempo3&amp;ind=INT101W">INT101W</a>,
 <a href="https://statistici.insse.ro/tempoins/index.jsp?page=tempo3&amp;ind=INT101V">INT101V</a> și
 <a href="https://statistici.insse.ro/tempoins/index.jsp?page=tempo3&amp;ind=INT101P">INT101P</a>.</p>
 <details><summary style="cursor:pointer">Arhivă INS · CAEN Rev. 1 · 1997–2008</summary>
 <p>Grupa 701 include și cumpărarea și vânzarea de imobile proprii. Pentru 2008 sunt disponibile ambele clasificări. Valorile se citesc separat.</p>
 <div class="scroll"><table><thead><tr><th>An</th><th>Bunuri proprii · 701</th><th>Dezvoltare imobiliară · 7011</th><th>Clădiri și geniu civil · 4521</th></tr></thead><tbody id="ins-legacy"></tbody></table></div>
 <small>Arhivă INS TEMPO prin INS+ · CAEN Rev. 1 ·
 <a href="https://api-ins.gov2.ro/api/datasets/INT101L/download?format=csv">Clase · INT101L</a> ·
 <a href="https://api-ins.gov2.ro/api/datasets/INT101K/download?format=csv">Grupe · INT101K</a> ·
 <a href="https://api-ins.gov2.ro/api/datasets/INT101B/download?format=csv">Diviziuni · INT101B</a></small></details></details>`;
 const rows=data?.rows||[],note=panel.querySelector('small');
 for(const [year,...values] of [...historicINS].reverse()){
   const row=el('ins-legacy').insertRow();cell(row,year);
   values.forEach(v=>cell(row,v==null?'—':v.toLocaleString('ro-RO')));
 }
 if(!rows.length){panel.querySelector('details details').hidden=true;note.textContent='Seria INS nu este disponibilă.';return}
 const last=rows.at(-1),prev=rows.at(-2),fmt=n=>n.toLocaleString('ro-RO');
 const labels=['Dezvoltare imobiliară · 4110','Construcții de clădiri · 4120','Total diviziunea 41 · 4110 + 4120'];
 labels.forEach((label,i)=>{
   const card=document.createElement('article'),value=document.createElement('div'),delta=document.createElement('small');
   value.className='value';value.textContent=fmt(last[i+1]);
   if(prev?.[i+1])delta.textContent=(last[i+1]/prev[i+1]-1).toLocaleString('ro-RO',{style:'percent',signDisplay:'exceptZero',maximumFractionDigits:1})+' față de '+prev[0];
   card.append(label+' · '+last[0],value,delta);panel.querySelector('.grid').append(card);
 });
 const body=panel.querySelector('tbody');
 for(const [year,...values] of [...rows].reverse()){
   const row=body.insertRow();cell(row,year);values.forEach(v=>cell(row,fmt(v)));
 }
 note.textContent=(data.error?'Actualizare eșuată. Se afișează ultima serie validată. ':'')+'Ultimul an disponibil în serie · '+last[0]+' · Verificare exporturi '+formatDate(data.checked.slice(0,10));
}
function renderSalesSummary(d){
 const rows=new Map((d.property_sales?.data?.series?.NATIONAL||[]).filter(r=>/^2026-(0[1-9]|1[0-2])$/.test(r[0])&&Number.isFinite(r[1])&&r[1]>=0).map(r=>[r[0],r[1]]));
 el('sales2026').textContent=rows.size?[...rows.values()].reduce((a,b)=>a+b,0).toLocaleString('ro-RO'):'—';
 const months='ianuarie februarie martie aprilie mai iunie iulie august septembrie octombrie noiembrie decembrie'.split(' ');
 const last=Number([...rows.keys()].sort().at(-1)?.slice(5));
 const missing=months.slice(0,last).filter((_,i)=>!rows.has('2026-'+String(i+1).padStart(2,'0')));
 const info=el('sales2026Date');
 info.textContent=rows.size?(rows.size===12?'Total anual':'Total parțial · '+rows.size+' luni până în '+months[last-1])+(missing.length?' · Lipsesc '+missing.join(', '):''):'Date indisponibile';
 const link=document.createElement('a');
 link.href='https://www.ancpi.ro/#stats-tranzactii';link.textContent='ANCPI';
 const extra=document.createElement('a');
 extra.href='https://remaxchampions.ro/data/indicatori/vanzari.json';extra.textContent='Champions Radar';
 info.append(document.createElement('br'),link,' · ',extra);
 if(d.property_sales?.error)info.append(' · Actualizare incompletă');
}
function renderProperty(d){
 const sales=d.property_sales?.data, mortgages=d.property_mortgages?.data;
 const select=el('propertyRegion'),host=el('propertyChart'),buttons=[...document.querySelectorAll('[data-property]')];
 const labels=["Vânzări totale","Apartamente","Intravilan cu construcții","Intravilan fără construcții","Extravilan","Ipoteci","Raport ipoteci/vânzări"], colors=['#e5bd69','#60a5fa','#22c55e','#c084fc','#f97316','#38bdf8','#f472b6'];
 const keys=new Set([...Object.keys(sales?.series||{}),...Object.keys(mortgages||{})]);keys.delete('NATIONAL');
 for(const k of [...keys].sort()){const o=document.createElement('option');o.value=k;o.textContent=sales?.labels?.[k]||k;select.append(o)}
 let tab=0;
 function draw(){
  const k=select.value,a=sales?.series?.[k]||[],b=mortgages?.[k]||[],map=new Map(b);
  let rows=tab<5?a.map(r=>({date:r[0]+'-01',price:r[tab+1]})):tab===5?b.map(r=>({date:r[0]+'-01',price:r[1]})):a.filter(r=>r[1]>0&&map.has(r[0])).map(r=>({date:r[0]+'-01',price:100*map.get(r[0])/r[1]}));
  rows=rows.filter(r=>Number.isFinite(r.price));
  host.replaceChildren();el('propertyTitle').textContent=labels[tab]+' · '+select.options[select.selectedIndex].textContent;
  el('propertyStatus').textContent=(tab<5?status(d.property_sales):tab===5?status(d.property_mortgages):'Vânzări: '+status(d.property_sales)+' · Ipoteci: '+status(d.property_mortgages));
  if(tab!==5&&rows.length)el('propertyStatus').textContent+=' · Ultima lună disponibilă pentru selecție: '+rows.at(-1).date.slice(0,7);
  if(!rows.length){host.textContent='Date indisponibile momentan.';return}
  renderGold(rows,tab===6?'%':tab===5?'ipoteci':'imobile','propertyChart',colors[tab],true);
 }
 buttons.forEach((b,i)=>b.addEventListener('click',()=>{tab=i;buttons.forEach((x,j)=>x.setAttribute('aria-selected',String(i===j)));draw()}));select.addEventListener('change',draw);draw();
}


function editorialVisual(d,edition,host){
 const fmt=n=>n.toLocaleString('ro-RO',{maximumFractionDigits:1}),prev=m=>(Number(m.slice(0,4))-1)+m.slice(4);
 const mort=new Map((d.property_mortgages?.data?.NATIONAL||[]).filter(r=>r[0]<edition));
 const sales=new Map((d.property_sales?.data?.series?.NATIONAL||[]).filter(r=>r[0]<edition).map(r=>[r[0],r[1]]));
 const comparable=map=>{const ms=[...map.keys()].filter(m=>map.has(prev(m))).sort();return ms.filter(m=>m.slice(0,4)===ms.at(-1)?.slice(0,4))};
 const months=comparable(mort);if(!months.length)return;
 const box=document.createElement('div');box.className='editorial-chart';const title=document.createElement('h4');title.textContent='Ipoteci înregistrate în România · luni comparabile';box.append(title);
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 760 280');svg.setAttribute('role','img');svg.setAttribute('aria-label',title.textContent);
 const add=(tag,attrs,txt)=>{const n=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);if(txt!==undefined)n.textContent=txt;svg.append(n);return n};
 const max=Math.max(1,...months.flatMap(m=>[mort.get(m),mort.get(prev(m))])),step=680/months.length,w=Math.min(32,step*.35);
 for(let i=0;i<=4;i++){const y=225-i*48;add('line',{x1:65,x2:745,y1:y,y2:y,stroke:'#354354'});add('text',{x:58,y:y+4,'text-anchor':'end',fill:'#a6b3c3','font-size':11},fmt(max*i/4))}
 months.forEach((m,i)=>{const x=65+step*(i+.5);[prev(m),m].forEach((k,j)=>{const v=mort.get(k),h=192*v/max;const r=add('rect',{x:x+(j?2:-w-2),y:225-h,width:w,height:h,rx:3,fill:j?'#64c58b':'#6099e8'});const t=document.createElementNS(ns,'title');t.textContent=k+': '+fmt(v);r.append(t)});add('text',{x,y:245,'text-anchor':'middle',fill:'#a6b3c3','font-size':11},m.slice(5))});
 add('text',{x:270,y:270,fill:'#6099e8','font-size':13},prev(months[0]).slice(0,4));add('text',{x:440,y:270,fill:'#64c58b','font-size':13},months[0].slice(0,4));box.append(svg);
 const a=months.reduce((s,m)=>s+mort.get(prev(m)),0),b=months.reduce((s,m)=>s+mort.get(m),0);if(a>0){const v=100*(b/a-1),p=document.createElement('div');p.className='value';p.style.color=v<0?'#f28b82':'#64c58b';p.textContent=(v>0?'+':'')+fmt(v)+'%';box.append(p)}
 const cap=document.createElement('small');cap.textContent='Sursa: ANCPI / Champions Radar. Numai lunile cu date în ambii ani.';box.append(cap);host.append(box);
 const sm=comparable(sales);if(!sm.length)return;const wrap=document.createElement('div');wrap.className='scroll';const table=document.createElement('table');const head=table.insertRow();['Luna','An anterior','An curent','Diferență'].forEach(v=>{const t=document.createElement('th');t.textContent=v;head.append(t)});sm.forEach(m=>{const a=sales.get(prev(m)),b=sales.get(m),r=table.insertRow();[m,fmt(a),fmt(b),a>0?fmt(100*(b/a-1))+'%':'—'].forEach(v=>{r.insertCell().textContent=v})});const h=document.createElement('h4');h.textContent='Tranzacții imobiliare · comparație anuală';wrap.append(h,table);host.append(wrap);
}
function renderConclusions(d){
 const host=el('conclusions');host.replaceChildren();
 const archive=d.editorial||{},months=Object.keys(archive).filter(m=>/^\d{4}-\d{2}$/.test(m)).sort().reverse();
 if(!months.length){host.textContent='Prima ediție va fi publicată după actualizarea datelor.';return}
 const select=document.createElement('select');select.setAttribute('aria-label','Ediția lunară');select.style.cssText='background:#263b50;color:#e5eaf0;padding:10px';
 const content=document.createElement('div');host.append(select,content);
 const notice=document.createElement('article');
 const nt=document.createElement('h3');nt.textContent='Înmatriculări ONRC: scădere și întârzieri administrative';
 const np=document.createElement('p');np.textContent='În ediția ONRC din 4 noiembrie 2026, pentru iulie–octombrie sunt identificați 953 de dezvoltatori înmatriculați, față de 1.663 în aceleași luni din 2025 (−42,7%). Ministerul Justiției a raportat la 18 noiembrie acumularea de cereri restante în august–octombrie și a propus măsuri pentru accelerarea soluționării. Scăderea observată nu poate fi atribuită integral contracției economice. Valorile recente sunt provizorii și necesită recalculare la edițiile următoare.';
 const source=document.createElement('a');source.href='https://www.just.ro/ministerul-justitiei-propune-masuri-urgente-pentru-reducerea-intarzierilor-si-consolidarea-capacitatii-de-solutionare-a-cererilor-la-oficiul-national-al-registrului-comertului-18-noiembrie-2026/';source.textContent='Sursa oficială: Ministerul Justiției, 18.11.2026';notice.append(nt,np,source);host.insertBefore(notice,select);

 const label=m=>new Intl.DateTimeFormat('ro-RO',{month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(m+'-01'));
 for(const m of months){const o=document.createElement('option');o.value=m;o.textContent=label(m);select.append(o)}
 function draw(){content.replaceChildren();const e=archive[select.value],h=document.createElement('h2'),note=document.createElement('p');h.textContent='Ediția '+label(select.value);note.textContent=e.note;content.append(h,note);let idx=0;for(const r of e.articles||[]){const a=document.createElement('article'),c=document.createElement('small'),t=document.createElement('h3'),p=document.createElement('p'),src=document.createElement('small');c.textContent=r.category.toUpperCase();t.textContent=r.title;p.textContent=r.body;src.textContent='Perioada: '+r.period+' · Sursa: '+r.source;a.append(c,t,p,src);content.append(a);if(idx++===0&&select.value===months[0])editorialVisual(d,select.value,a)}}
 select.addEventListener('change',draw);draw();
}

fetch('data.json',{cache:'no-store'}).then(r=>{if(!r.ok)throw Error('Datele nu au fost încă generate');return r.json()}).then(d=>{renderSalesSummary(d);renderProperty(d);renderMarkets(d);renderEnterprises(d.ins_enterprises);renderConclusions(d);let converted=Array.isArray(d.gold_ron?.data)&&d.gold_ron.data.length>0;let goldSeries=converted?d.gold_ron:d.gold;let unit=converted?'lei/gram':'USD/uncie';let g=goldSeries?.data||[];if(!converted){el('gold').parentNode.firstChild.textContent='Aur · USD/uncie';el('chart').textContent='Conversia în lei este în așteptare.';};el('goldStatus').textContent=status(goldSeries)+(converted?'':' · Conversia în lei/gram este în așteptare'+(d.gold_ron?.error?' · '+d.gold_ron.error:''));el('goldSource').textContent=translateSource(goldSeries?.source)||"Sursă indisponibilă";if(g.length){let last=g.at(-1);el('gold').textContent=last.price.toLocaleString('ro-RO',{maximumFractionDigits:2});el('goldDate').textContent=formatDate(last.date);marketChart(g,unit);}el('bankStatus').textContent=status(d.banks);let b=d.banks?.data;if(Array.isArray(b)){el('bankCount').textContent=b.filter(x=>String(x.FAILDATE).includes(String(new Date().getFullYear()))).length;b.forEach(x=>{let r=el('banks').insertRow();[x.NAME,x.CITY,formatDate(x.FAILDATE)].forEach(v=>cell(r,v))})}let ro=d.insolvencies?.data||[];el('roStatus').textContent=(translateSource(d.insolvencies?.source)||'Listă de monitorizare')+' · '+status(d.insolvencies);let o=d.onrc?.data;let valid=o&&o.dataset_signature&&o.statistici_nationale&&o.statistici_judete;el('onrcStatus').textContent=valid?status(d.onrc)+' · Ediția din: '+formatDate(o.snapshot_date):'În așteptarea primei analize'+(d.onrc?.error?' · '+d.onrc.error:'');if(valid){let c=o.statistici_nationale;let fmt=v=>Number.isInteger(v)?v.toLocaleString('ro-RO'):'—';el('allFirms').textContent=fmt(o.total_firme_romania);el('total').textContent=el('roCount').textContent=fmt(o.total_dezvoltatori_identificati);let keys={ins:'insolventa',reorg:'reorganizare_judiciara',fail:'faliment',diss:'dizolvare',liq:'lichidare',rad:'radiere',active:'functionare',paused:'activitate_suspendata',law:'incidenta_legii_insolventei',missing:'fara_stare'};Object.entries(keys).forEach(([id,k])=>el(id).textContent=fmt(c[k]??0));Object.entries(o.statistici_judete).sort((a,b)=>a[0].localeCompare(b[0])).forEach(([county,v])=>{let r=el('counties').insertRow();cell(r,county);['total','insolventa','reorganizare_judiciara','faliment','dizolvare','lichidare','radiere'].forEach(k=>cell(r,fmt(v[k]??0)))});if(typeof o.source_url==='string'&&o.source_url.startsWith('https://data.gov.ro/dataset/'))el('onrcSource').href=o.source_url;}ro.forEach(x=>{let r=el('ro').insertRow();[x.company,x.county,formatDate(x.date),(x.status==='Court case — legal status unverified'?'Dosar în instanță — stare juridică neconfirmată':x.status),x.case].forEach(v=>cell(r,v));let c=cell(r,'');if(/^https:\/\//.test(x.source||'')){let a=document.createElement('a');a.href=x.source;a.textContent='Înregistrare oficială';c.append(a)}})}).catch(e=>{el('goldStatus').textContent=el('bankStatus').textContent=e.message; if(!el('conclusions').querySelector('article'))el('conclusions').textContent='Analiza nu este disponibilă momentan.';});

if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(e=>console.warn('PWA:',e));
window.addEventListener('offline',()=>{document.documentElement.dataset.offline='true';});

(()=>{const ios=/iPhone|iPad|iPod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);const standalone=window.matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;const panel=document.getElementById('ios-install'),button=document.getElementById('ios-install-button'),help=document.getElementById('ios-install-help');if(!panel||!button||!help||!ios||standalone)return;panel.hidden=false;button.addEventListener('click',()=>{help.hidden=!help.hidden;button.setAttribute('aria-expanded',String(!help.hidden));});})();


async function renderOnrcMonthly(){
 const root=el('onrc-history');
 try{
 const d=await onrcArchive;if(!d)throw Error('Date indisponibile');
 root.replaceChildren();const h=document.createElement('h2');h.textContent='Evoluția istorică ONRC';root.append(h);
 for(const dev of [false,true]){
 const box=document.createElement('article');box.style.marginBottom='20px';
 const title=document.createElement('h3');title.textContent=dev?'Dezvoltatori imobiliari (CAEN 6812)':'Toate firmele';
 const tabs=document.createElement('div');tabs.className='market-tabs';tabs.setAttribute('role','tablist');tabs.setAttribute('aria-label',title.textContent);
 const labels=[dev?'Înregistrări dezvoltatori imobiliari (CAEN 6812)':'Înregistrări firme noi','Insolvențe','Falimente'];
 const select=periodSelect();
 const note=document.createElement('p'),chart=document.createElement('div');chart.id=dev?'onrc-dev-chart':'onrc-all-chart';
 let tab=0;const buttons=labels.map((label,i)=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.setAttribute('role','tab');b.setAttribute('aria-selected',String(i===0));b.onclick=()=>{tab=i;buttons.forEach((x,j)=>x.setAttribute('aria-selected',String(i===j)));draw()};tabs.append(b);return b});
 const mode=document.createElement('select');
 mode.setAttribute('aria-label','Unitatea evenimentelor');
 for(const [value,text] of [['count','Număr de evenimente'],['rate','Evenimente la 30 de zile']]){
   const option=document.createElement('option');option.value=value;option.textContent=text;mode.append(option);
 }
 mode.addEventListener('change',draw);
 box.append(title,tabs,select,mode,note,chart);root.append(box);
 function draw(){
 chart.replaceChildren();const cutoff=periodStart(tab===0?d.monthly.at(-1)?.month+'-01':d.intervals.at(-1)?.[1],+select.value,tab===0);const filter=day=>Date.parse(day)>=cutoff;
 mode.hidden=tab===0;
 let rows,unit='firme';
 if(tab===0){
   rows=d.monthly.filter(r=>filter(r.month+'-01')).map(r=>{
     const start=r.month+'-01',endDate=new Date(start+'T00:00:00Z');
     endDate.setUTCMonth(endDate.getUTCMonth()+1,0);
     const end=endDate.toISOString().slice(0,10)<d.registration_snapshot?endDate.toISOString().slice(0,10):d.registration_snapshot;
     const days=(Date.parse(end)-Date.parse(start))/86400000+1;
     return {date:start,price:r[dev?'developers':'registrations'],interval:formatDate(start)+' – '+formatDate(end)+' ('+days+' zile)'};
   });
   note.textContent='Înmatriculări lunare din ediția '+formatDate(d.registration_snapshot)+'. '+(dev?'CAEN 6812 Rev.3 / 4110 Rev.2 autorizat la data ediției. ':'')+'Iulie–noiembrie 2026: date provizorii; noiembrie numai până la 4 noiembrie.';
 }else{
   const normalized=mode.value==='rate';
   unit=normalized?'evenimente / 30 zile':'evenimente';
   rows=d.intervals.filter(r=>filter(r[1])).flatMap(([start,end,days,all,developers])=>{
     const count=(dev?developers:all)?.[tab-1];
     if(!Number.isFinite(count))return [];
     const interval=formatDate(start)+' – '+formatDate(end)+' ('+days+' zile)'+(normalized?' · '+count+' evenimente observate':'');
     return [{start,date:end,price:normalized?count*30/days:count,interval}];
   });
   note.textContent='Apariții ale codului explicit '+(tab===1?'1107 (insolvență)':'1070 (faliment)')+' între două ediții consecutive, cu identitatea firmei verificată. Fiecare punct este plasat la sfârșitul intervalului.'+
     (dev?' Acoperirea CAEN începe cu intervalul 18 martie – 5 mai 2025.':' Istoricul începe cu ediția din 21 octombrie 2013.')+
     (normalized?' Echivalentul la 30 de zile este numărul observat × 30 / durata intervalului.':'');
 }
 if(!rows.length){chart.textContent='Date indisponibile pentru intervalul selectat.';return}
 renderGold(rows,unit,chart.id,['#60a5fa','#f59e0b','#ef4444'][tab],tab===0);
 }
 select.addEventListener('change',draw);draw();
 }
 const source=document.createElement('p');source.textContent='Sursa: ONRC / data.gov.ro · CC BY 4.0. Reconstrucție istorică V9.0 și ediții moderne V8.3, unite la 5 mai 2025. Valorile acoperă intervalele dintre ediții; data exactă a evenimentului în interiorul intervalului este necunoscută. Ultima actualizare: '+formatDate(d.updated);root.append(source);
 }catch(e){root.textContent='Istoricul ONRC nu a putut fi încărcat.';console.error(e)}
}
renderOnrcMonthly();

async function renderINS(){
 const section=document.createElement('section');section.id='ins-section';document.getElementById('radar-property').append(section);
 const h=document.createElement('h2');h.textContent='Construcții și locuințe · INS TEMPO';section.append(h);
 const note=document.createElement('p');note.textContent='Se încarcă arhiva INS+…';section.append(note);
 try{
 const response=await fetch('ins_history.json',{cache:'no-store'});if(!response.ok)throw Error('Arhiva nu este încă publicată');const data=await response.json();
 const labels=['Autorizații de construire','Suprafață utilă autorizată','Locuințe finalizate'],units=['autorizații','m²','locuințe'],colors=['#60a5fa','#22c55e','#e5bd69'];
 const select=document.createElement('select');select.setAttribute('aria-label','Județ INS');select.style.cssText='background:#263b50;color:#e5eaf0;padding:8px;margin-bottom:12px';
 for(const k of ['NATIONAL',...Object.keys(data.series).filter(k=>k!=='NATIONAL').sort((a,b)=>a.localeCompare(b,'ro'))]){const o=document.createElement('option');o.value=k;o.textContent=k==='NATIONAL'?'România':k;select.append(o)}
 const tabs=document.createElement('div');tabs.className='market-tabs';const period=periodSelect();const chart=document.createElement('div');chart.id='ins-history-chart';const title=document.createElement('h3');let tab=0;
 const draw=()=>{const rows=(data.series[select.value]?.[tab]||[]).map(([p,v])=>({date:p.length===4?p+'-01-01':p+'-01',price:v,interval:p}));const end=rows.at(-1)?.date;for(const o of period.options)o.disabled=tab===2&&+o.value>0&&+o.value<12;
 if(period.selectedOptions[0].disabled)period.value='12';
 const cutoff=periodStart(end,+period.value,true);const filtered=rows.filter(r=>Date.parse(r.date)>=cutoff);title.textContent=labels[tab]+' · '+select.options[select.selectedIndex].textContent;chart.replaceChildren();if(filtered.length)renderGold(filtered,units[tab],chart.id,colors[tab],tab!==2);else chart.textContent='Date indisponibile.';note.textContent=(tab===2?'Serie anuală; fonduri publice și private.':'Serie lunară; clădiri rezidențiale, exclusiv colectivități; include extinderi.')+' Total național agregat din județe și medii; combinațiile absente nu sunt imputate. Date preliminare, neconfruntate integral cu INS. Generație: '+data.generation;};
 labels.forEach((v,i)=>{const b=document.createElement('button');b.textContent=v;b.type='button';b.setAttribute('aria-selected',String(i===0));b.onclick=()=>{tab=i;[...tabs.children].forEach((x,j)=>x.setAttribute('aria-selected',String(i===j)));draw()};tabs.append(b)});
 period.onchange=draw;
 const source=document.createElement('p');source.append('Sursa: INS, TEMPO-Online, LOC108A / LOC104A, actualizat 2026. Prelucrare INS+ (ins.gov2.ro) și Radar economic. ');const a=document.createElement('a');a.href='https://data.gov.ro/base/images/logoinst/OGL-ROU-1.0.pdf';a.textContent='Licența pentru Guvernare Deschisă v1.0';source.append(a);
 section.append(select,tabs,period,title,chart,source);select.onchange=draw;draw();
 }catch(e){note.textContent='Date INS indisponibile momentan: '+e.message;}
}
renderINS();

// Independent Bitcoin feed; other market data is unaffected by feed errors.
(async()=>{const statusNode=document.getElementById('bitcoinStatus');if(!statusNode)return;try{const r=await fetch('bitcoin_history.json',{cache:'no-store'});if(!r.ok)throw Error('Istoricul Bitcoin este în curs de colectare.');const d=await r.json();const rows=d.data.filter(x=>Number.isFinite(x.price)&&x.price>0);if(!rows.length)throw Error('Istoric indisponibil.');const last=rows.at(-1);document.getElementById('bitcoinValue').textContent=last.price.toLocaleString('ro-RO',{maximumFractionDigits:2})+' USD';statusNode.textContent=status(d)+' · Ultima cotație: '+formatDate(last.date);marketChart(rows,'USD/BTC','bitcoinChart','#f97316');}catch(e){statusNode.textContent=e.message;}})();
