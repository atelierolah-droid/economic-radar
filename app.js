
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

// Independent, read-only snapshot of Economic Radar's existing national series.
function onrcStressComponents(rows,i,j,today){
 const day=86400000, t=Date.parse(today), finite=Number.isFinite;
 const sorted=rows.filter(r=>Date.parse(r[1])<=t).slice().sort((a,b)=>a[0].localeCompare(b[0]));
 function rate(end,days){const start=end-days*day;let count=0,covered=0,cursor=start;
 for(const r of sorted){const a=Date.parse(r[0]),b=Date.parse(r[1]);if(b<=start||a>=end)continue;
 const l=Math.max(a,start),h=Math.min(b,end);if(l!==cursor||!finite(r[3+i]?.[j])||r[3+i][j]<0||r[2]<=0||b-a!==r[2]*day)return null;
 count+=r[3+i][j]*(h-l)/(b-a);covered+=h-l;cursor=h;}
 return covered===days*day?count*30/days:null;}
 const end=Date.parse(sorted.at(-1)?.[1]),a=rate(end,90),b=rate(end-90*day,90),c=rate(end-180*day,90),y=rate(end-365*day,90);
 const pct=(x,z)=>finite(x)&&finite(z)&&z>0?100*(x/z-1):null;
 const short=pct(a,b),annual=pct(a,y),prior=pct(b,c),acc=finite(short)&&finite(prior)?short-prior:null;
 const hist=[];for(let e=end-90*day;e>=Date.parse(sorted[0]?.[0])+90*day;e-=90*day){const v=rate(e,90);if(finite(v))hist.push(v);}
 const level=finite(a)&&hist.length>=12?100*(hist.filter(v=>v<a).length+0.5*hist.filter(v=>v===a).length)/hist.length:null;
 const scale=x=>finite(x)?Math.max(0,Math.min(100,x/40*100)):null;
 const components=[['Nivel istoric',40,level],['Variație anuală',30,scale(annual)],['Tendință scurtă',20,scale(short)],['Accelerare',10,scale(acc)]];
 const coverage=components.reduce((n,x)=>n+(finite(x[2])?x[1]:0),0);
 const score=coverage>0?components.reduce((n,x)=>n+(finite(x[2])?x[1]*x[2]:0),0)/coverage:null;
 return {a,short,annual,acc,components,coverage,score,historicalWindows:hist.length,last:sorted.at(-1)?.[1]};
}

function economicStress(d={},onrc={},ins={},btc={},today=new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Bucharest'})){
 const groups=['Firme din România','Dezvoltatori imobiliari','Piață imobiliară','Piețe financiare','Bănci SUA'];
 const metrics=[],day=86400000,now=Date.parse(today),finite=Number.isFinite;
 const fmt=v=>v.toLocaleString('ro-RO',{maximumFractionDigits:2});
 const monthsAgo=(m,n)=>new Date(Date.UTC(+m.slice(0,4),+m.slice(5,7)-1-n,1)).toISOString().slice(0,7);
 const age=(date,limit)=>{
   const delta=(now-Date.parse(date))/day;
   return !finite(delta)||delta<0?'Dată invalidă':date.slice(0,4)===today.slice(0,4)&&limit>=90?'':delta>limit?'Date vechi':'';
 };
 function add(group,name,weight,source,period,value,delta,rule,limit,issue='',unit='%'){
   const valid=finite(delta);
   const adverse=rule==='scădere'?-delta:rule==='creștere'?delta:Math.abs(delta);
   const reason=issue||(!valid?'Comparație indisponibilă':'');
   const score=reason?null:Math.min(100,Math.max(0,100*adverse/limit));
   metrics.push({group,name,weight,source,period,value,change:valid?(delta>0?'+':'')+fmt(delta)+unit:'—',rule,limit,unit,reason,score});
 }
 const pct=(a,b)=>finite(a)&&a>=0&&finite(b)&&b>0?100*(a/b-1):null;
 function activity(group,name,weight,src,rows,annual=false,issue=''){
 const pairs=new Map((rows||[]).filter(r=>finite(r[1])&&r[1]>=0));
 const keys=[...pairs.keys()].filter(m=>annual?m<today.slice(0,4):m<today.slice(0,7)).sort().reverse();
 const sum=ks=>ks.length&&ks.every(m=>pairs.has(m))?ks.reduce((v,k)=>v+pairs.get(k),0):null;
 let chosen=null;
 for(const n of annual?[1]:[3,2,1]){for(const last of keys){if(!annual&&last.slice(0,4)!==today.slice(0,4))continue;
 const months=annual?[last]:Array.from({length:n},(_,k)=>monthsAgo(last,n-1-k));
 const prev=months.map(m=>annual?String(+m-1):monthsAgo(m,12));const a=sum(months),b=sum(prev);
 if(finite(a)&&finite(b)&&b>0){chosen={last,months,a,b};break;}}
 if(chosen)break;}
 const last=chosen?.last, stale=last?(annual?(+today.slice(0,4)-last>2?'Date vechi':''):''):'Nicio perioadă comparabilă disponibilă';
 add(group,name,weight,src,last?chosen.months[0]+' – '+last+' față de anul anterior':'—',chosen?fmt(chosen.a):'—',chosen?pct(chosen.a,chosen.b):null,'scădere',25,issue||stale);
 }

 for(let i=0;i<2;i++){
   const reg=(onrc.monthly||[]).filter(r=>r.month<onrc.registration_snapshot?.slice(0,7)).map(r=>[r.month,i?r.developers:r.registrations]);
   const provisional=reg.filter(([m])=>m>='2026-07');
   const confirmed=reg.filter(([m])=>m<'2026-07');
   activity(i,'Înmatriculări',5,'ONRC',confirmed);
   const registration=metrics.at(-1);
   if(provisional.length){activity(i,'Înmatriculări – date recente provizorii',0,'ONRC',reg);
     const preview=metrics.at(-1);preview.partial=true;preview.unconfirmed=true;preview.value+=' · provizoriu, exclus din indice';}

   for(let j=0;j<2;j++){
     const x=onrcStressComponents(onrc.intervals||[],i,j,today);
     add(i,j?'Falimente':'Insolvențe',i?(j?7:8):10,'ONRC',x.last?'90 zile până la '+x.last:'—',
       finite(x.a)?fmt(x.a)+' / 30 zile':'—',x.short,'creștere',40,x.last?age(x.last,90):'Date indisponibile');
     const m=metrics.at(-1);m.components=x.components;m.confidence=x.coverage;m.historicalWindows=x.historicalWindows;
     m.reason=(x.last?age(x.last,90):'Date indisponibile')|| (x.score===null?'Istoric sau componente insuficiente':'');
     m.score=m.reason?null:x.score; m.partial=x.coverage<75||!finite(x.components[0][2]); if(m.partial&&m.score!==null)m.value+=' · scor parțial (inclus experimental)';
     m.value+=' · acoperire componente '+x.coverage+'% · '+x.historicalWindows+' ferestre istorice';
     m.change+=' · '+x.components.map(([n,w,v])=>n+': '+(finite(v)?fmt(v):'—')+'/100 ('+w+'%)').join(' · ');
   }
 }
 const sales=d.property_sales,mort=d.property_mortgages,build=ins.series?.NATIONAL;
 activity(2,'Imobile vândute',10,'ANCPI',sales?.data?.series?.NATIONAL,false,sales?.error?'Actualizare incompletă':'');
 activity(2,'Ipoteci',6,'ANCPI',mort?.data?.NATIONAL,false,mort?.error?'Actualizare incompletă':'');
 activity(2,'Autorizații rezidențiale',6,'INS',build?.[0]);
 activity(2,'Suprafață utilă autorizată (m²)',4,'INS',build?.[1]);
 activity(2,'Locuințe terminate',4,'INS',build?.[2],true);
 for(const [feed,name,weight,rule,limit,unit] of [
   [d.gold_ron,'Aur',3,'amplitudine',12,'lei/g'],[btc,'Bitcoin',2,'amplitudine',30,'USD'],
   [d.brent,'Brent',3,'amplitudine',25,'USD/baril'],[d.gasoline,'Benzină',1.5,'amplitudine',20,'USD/l'],
   [d.diesel,'Motorină',1.5,'amplitudine',20,'USD/l'],[d.eur_ron,'EUR/RON',4,'creștere',4,'lei/euro']]){
   const rows=(feed?.data||[]).filter(r=>finite(r.price)&&r.price>0&&Date.parse(r.date)<=now).sort((a,b)=>a.date.localeCompare(b.date));
   const last=rows.at(-1),end=Date.parse(last?.date);
   const base=rows.findLast(r=>end-Date.parse(r.date)>=30*day&&end-Date.parse(r.date)<=35*day);
   add(3,name,weight,'Cotații',last?(base?.date||'—')+' – '+last.date:'—',last?fmt(last.price)+' '+unit:'—',
     pct(last?.price,base?.price),rule,limit,!last?'Date indisponibile':feed.error?'Actualizare incompletă':age(last.date,7));
 }
 const fdic=d.banks,through=fdic?.updated?.slice(0,10),end=Date.parse(through);
 const failures=new Map((fdic?.data||[]).filter(r=>r.CERT&&r.FAILDATE).map(r=>[r.CERT,Date.parse(r.FAILDATE)]));
 const count=t=>[...failures.values()].filter(v=>v<=t&&v>t-365*day).length;
 const recent=count(end),prior=count(end-365*day);
 const usable=failures.size&&end-730*day>=Date.parse('2024-01-01')&&[...failures.values()].every(finite);
 add(4,'Falimente bancare',10,'FDIC',through?'365 zile până la '+through+' față de cele 365 precedente':'—',
   usable?recent+' față de '+prior:'—',usable?recent-prior:null,'creștere',5,!usable?'Istoric insuficient':fdic.error?'Actualizare incompletă':age(through,7),' cazuri');
 const valid=metrics.filter(m=>m.score!==null&&m.weight>0&&!m.unconfirmed);
 const weight=rows=>rows.reduce((s,m)=>s+m.weight,0);
 const mean=rows=>weight(rows)?rows.reduce((s,m)=>s+m.score*m.weight,0)/weight(rows):null;
 const coverage=weight(valid);
 const parts=groups.map((name,i)=>{
   const all=metrics.filter(m=>m.group===i),used=valid.filter(m=>m.group===i);
   return {name,score:mean(used),weight:weight(all),used:weight(used)};
 });
 const score=coverage>0?mean(valid):null;
 return {score,coverage,parts,metrics,today};
}

function setupStressTab(){
 const nav=document.getElementById('nav-property'),panel=document.createElement('main');
 const button=nav.cloneNode(false);button.id='nav-stress';button.textContent='Stres economic';
 button.setAttribute('aria-controls','radar-stress');nav.before(button);
 panel.id='radar-stress';panel.hidden=true;panel.setAttribute('role','tabpanel');panel.setAttribute('aria-labelledby',button.id);
 document.getElementById('radar-property').before(panel);
 const style=document.createElement('style');
 style.textContent=`
 #radar-stress{--line:#8293aa55;--muted:#a7b8cc;--ok:#49caa2;--warn:#f0b858;--high:#fb847e;font-variant-numeric:tabular-nums}
 html[data-theme=light] #radar-stress{--muted:#526476;--ok:#087962;--warn:#995909;--high:#ba3737}
 #radar-stress .es-head{display:grid;grid-template-columns:1fr 1.15fr;gap:32px;align-items:center}
 #radar-stress h2{margin:0 0 12px;font-size:21px}
 #radar-stress .es-total{font-size:clamp(48px,6vw,74px);font-weight:650;letter-spacing:-.05em;line-height:1.2}
 #radar-stress .es-row{display:flex;justify-content:space-between;align-items:baseline;gap:10px;flex-wrap:wrap}
 #radar-stress .es-track{height:7px;border-radius:4px;background:var(--line);margin:7px 0 12px;overflow:hidden}
 #radar-stress .es-track i{height:100%;display:block;border-radius:4px}
 #radar-stress .es-scale{height:10px;margin:17px 0 8px;position:relative;background:linear-gradient(to right,#179679 0 20%,#85b552 20% 40%,#deb435 40% 60%,#df822e 60% 80%,#ca4949 80%);border-radius:4px}
 #radar-stress .es-scale i{position:absolute;width:4px;height:20px;top:-5px;background:currentColor;outline:2px solid Canvas;border-radius:2px}
 #radar-stress .es-meta{font-size:13px;color:var(--muted);line-height:1.5}
 #radar-stress .es-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,302px),1fr));gap:12px;margin:12px 0 24px}
 #radar-stress article{margin:0;min-width:0;padding:16px}
 #radar-stress article h3{margin:4px 0 12px;font-size:17px}
 #radar-stress .es-number{font-weight:600;font-size:21px}
 #radar-stress summary{cursor:pointer;font-weight:600}
 #radar-stress details p{line-height:1.6}
 #radar-stress select{font:inherit;padding:8px;border-radius:7px;background:transparent;color:inherit;border:1px solid var(--line);max-width:100%}
 #radar-stress option{background:Canvas;color:CanvasText}
 @media(max-width:720px){#radar-stress .es-head{grid-template-columns:1fr;gap:18px}}
 `;
 document.head.append(style);
 style.textContent+='#radar-stress .v51-line{border-bottom:1px solid var(--line);padding:10px 0;flex-wrap:nowrap;align-items:center}#radar-stress .v51-link{display:inline-block;border:1px solid var(--line);border-radius:8px;padding:10px 14px;font-weight:600}';
 style.textContent+=`
 #radar-stress .si-title{display:flex;align-items:baseline;justify-content:space-between;gap:4px 16px;flex-wrap:wrap;margin:26px 0 12px}
 #radar-stress .si-title h2,#radar-stress .si-grid h3{margin:0}
 #radar-stress .si-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
 #radar-stress .si-grid article{display:flex;flex-direction:column;padding:17px}
 #radar-stress .si-grid .es-row{margin-bottom:10px;font-size:14px}
 #radar-stress .si-grid table{table-layout:fixed;font-size:14px}
 #radar-stress .si-grid :is(th,td){padding:9px 0;vertical-align:middle;border-bottom:1px solid var(--line);font-weight:500;line-height:1.28;text-align:right}
 #radar-stress .si-grid th:first-child{text-align:left;width:48%;color:inherit;padding-right:6px;overflow-wrap:anywhere}
 #radar-stress .si-grid :is(th,td):last-child{width:24%;padding-left:12px}
 #radar-stress .si-grid thead th,#radar-stress .si-grid thead th:first-child{color:var(--muted);font-size:12px}
 #radar-stress .si-grid small{display:block;color:var(--muted);font-size:12px;font-weight:400;margin-top:3px;line-height:1.35}
 #radar-stress .si-grid .si-note{margin-top:auto;padding-top:11px}
 #radar-stress .si-track{display:block;height:5px;border-radius:4px;overflow:hidden;background:var(--line);margin:6px 0 3px}
 #radar-stress .si-track i{display:block;height:100%;background:currentColor;border-radius:inherit}
 @media(max-width:880px){#radar-stress .si-grid{grid-template-columns:minmax(0,1fr)}}
 @media(max-width:460px){#radar-stress .si-grid article{padding:12px}#radar-stress .si-grid table{font-size:13px}#radar-stress .si-grid small{font-size:11px}#radar-stress .si-grid :is(th,td):last-child{width:21%;padding-left:8px}}
 `;
 style.textContent+='#radar-stress .si-pair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-bottom:16px}#radar-stress .si-pair div{padding:10px;border:1px solid var(--line);border-radius:8px;font-size:14px}#radar-stress .si-pair b{display:block;font-size:26px}#radar-stress .si-pair small{color:var(--muted);font-size:12px}#radar-stress .si-grid .v51-link{align-self:flex-start}';
 panel.innerHTML="<section id=\"scor-v6\"><div class=\"es-head\"><div>\n<div class=\"es-meta\">INDICE GENERAL · V6.0 · 14.12.2026</div>\n<h2>Stres economic</h2>\n<div><span class=\"es-total\" style=\"color:var(--high)\">71,4</span> / 100 · <b>Ridicat</b></div>\n<div class=\"es-scale\"><i style=\"left:71.4%\"></i></div>\n<div class=\"es-row es-meta\"><span>0 · Redus</span><span>100 · Sever</span></div>\n<p><b>85% acoperire eligibilă</b> · 7 din 8 domenii incluse</p>\n<div class=\"si-pair\"><div>România<b>71,3</b><small>82,4% acoperire</small></div><div>Internațional<b>71,5</b><small>100% acoperire</small></div></div>\n<div class=\"es-meta\">Raport experimental la 14 decembrie 2026. Scorul rămâne fix până la publicarea unui nou raport. Nu indică probabilitatea unei recesiuni.</div></div>\n<div><h2>Stres pe domenii</h2><div class=\"es-row\"><span>Sistem financiar</span><b>45,5</b></div><div class=\"es-track\"><i style=\"width:45.50%;background:var(--warn)\"></i></div><div class=\"es-row\"><span>Companii</span><small>Acoperire insuficientă</small></div><br><div class=\"es-row\"><span>Piață imobiliară</span><b>87,1</b></div><div class=\"es-track\"><i style=\"width:87.12%;background:var(--high)\"></i></div><div class=\"es-row\"><span>Economie reală</span><b>84,9</b></div><div class=\"es-track\"><i style=\"width:84.85%;background:var(--high)\"></i></div><div class=\"es-row\"><span>Populație</span><b>57,4</b></div><div class=\"es-track\"><i style=\"width:57.42%;background:var(--warn)\"></i></div><div class=\"es-row\"><span>Fiscal și extern</span><b>72,2</b></div><div class=\"es-track\"><i style=\"width:72.17%;background:var(--high)\"></i></div><div class=\"es-row\"><span>Piețe internaționale</span><b>69,9</b></div><div class=\"es-track\"><i style=\"width:69.89%;background:var(--high)\"></i></div><div class=\"es-row\"><span>Bănci SUA</span><b>74,6</b></div><div class=\"es-track\"><i style=\"width:74.60%;background:var(--high)\"></i></div></div></div>\n<p>Cele mai mari scoruri apar în imobiliare și economia reală. În noiembrie, numărul ipotecilor a scăzut cu 17,9% față de noiembrie 2025. În septembrie, suprafața autorizată a scăzut cu 32,7% față de aceeași lună din 2025.</p>\n<div class=\"es-meta\">Companiile sunt excluse din scorul general. Înmatriculările confirmate se opresc în iunie, iar cele două serii disponibile acoperă doar 67% din domeniu. Indicatorii de insolvență și faliment rămân vizibili mai jos.</div>\n<p>Față de V5.1 (68,1), noile ponderi interne adaugă 3,23 puncte, iar componenta externă adaugă 0,02 puncte. Ambele calcule folosesc datele din 14 decembrie.</p>\n<a class=\"v51-link report-v6\" href=\"stress-v6.html\">Raport V6.0 și testarea semnalelor →</a>\n</section>\n<div class=\"si-title\"><h2>Indicatori individuali</h2><span class=\"es-meta\">Stres de la 0 la 100 · 14.12.2026</span></div><div class=\"si-grid\"><article><div class=\"es-row\"><h3>Sistem financiar</h3><b style=\"color:var(--warn)\">45,5 / 100</b></div>\n<table aria-label=\"Sistem financiar\"><thead><tr><th scope=\"col\">Indicator</th><th scope=\"col\">Valoare</th><th scope=\"col\">Stres</th></tr></thead><tbody><tr><th scope=\"row\">ROBOR 3M<small>CursBNR.ro · 11.2026</small></th><td>6,07%<small>Media lunii</small></td><td style=\"color:var(--warn)\"><b>41,9</b><span class=\"si-track\" aria-hidden=\"true\"><i style=\"width:41.867%\"></i></span></td></tr>\n<tr><th scope=\"row\">Dobânda BNR<small>BNR prin BIS · 11.2026</small></th><td>6,50%<small>La final de lună</small></td><td style=\"color:var(--warn)\"><b>57,5</b><span class=\"si-track\" aria-hidden=\"true\"><i style=\"width:57.517%\"></i></span></td></tr>\n<tr><th scope=\"row\">Credite neperformante<small>BCE · T2 2026 · provizoriu</small></th><td>2,98%<small>Din total credite</small></td><td style=\"color:var(--ok)\"><b>32,6</b><span class=\"si-track\" aria-hidden=\"true\"><i style=\"width:32.609%\"></i></span></td></tr>\n<tr><th scope=\"row\">Creditare exprimată în EUR<small>BCE · 10.2026 · provizoriu</small></th><td>+4,31%<small>Anual</small></td><td style=\"color:var(--warn)\"><b>50,0</b><span class=\"si-track\" aria-hidden=\"true\"><i style=\"width:50.000%\"></i></span></td></tr>\n</tbody></table>\n<small class=\"si-note\">Pondere inițială · 15%</small></article><article><div class=\"es-row\"><h3>Companii</h3><b style=\"color:var(--muted)\">Exclus din indice</b></div>\n<table aria-label=\"Companii\"><thead><tr><th scope=\"col\">Indicator</th><th scope=\"col\">Valoare</th><th scope=\"col\">Stres</th></tr></thead><tbody><tr><th scope=\"row\">Insolvențe<small>ONRC · 04.11.2026</small></th><td>309,58<small>Medie la 30 zile</small></td><td style=\"color:var(--high)\"><b>64,1</b><span class=\"si-track\" aria-hidden=\"true\"><i style=\"width:64.103%\"></i></span></td></tr>\n<tr><th scope=\"row\">Falimente<small>ONRC · 04.11.2026</small></th><td>421,01<small>Medie la 30 zile</small></td><td style=\"color:var(--ok)\"><b>25,6</b><span class=\"si-track\" aria-hidden=\"true\"><i style=\"width:25.641%\"></i></span></td></tr>\n<tr><th scope=\"row\">Înmatriculări<small>ONRC · 06.2026 · date vechi</small></th><td>−5,11%<small>Anual</small></td><td style=\"color:var(--muted)\"><span aria-label=\"Scor indisponibil\">—</span></td></tr>\n</tbody></table>\n<small class=\"si-note\">Pondere inițială · 15% · 2 din 3 indicatori disponibili</small></article><article><div class=\"es-row\"><h3>Piață imobiliară</h3><b style=\"color:var(--high)\">87,1 / 100</b></div>\n<table aria-label=\"Piață imobiliară\"><thead><tr><th scope=\"col\">Indicator</th><th scope=\"col\">Valoare</th><th scope=\"col\">Stres</th></tr></thead><tbody><tr><th scope=\"row\">Vânzări de imobile<small>ANCPI · 11.2026</small></th><td>−9,57%<small>Anual</small></td><td style=\"color:var(--high)\"><b>67,1</b><span class=\"si-track\" aria-hidden=\"true\"><i style=\"width:67.089%\"></i></span></td></tr>\n<tr><th scope=\"row\">Ipoteci<small>ANCPI · 11.2026</small></th><td>−17,86%<small>Anual</small></td><td style=\"color:var(--high)\"><b>87,4</b><span class=\"si-track\" aria-hidden=\"true\"><i style=\"width:87.379%\"></i></span></td></tr>\n<tr><th scope=\"row\">Autorizații rezidențiale<small>INS · 09.2026</small></th><td>−38,16%<small>Anual</small></td><td style=\"color:var(--high)\"><b>99,3</b><span class=\"si-track\" aria-hidden=\"true\"><i style=\"width:99.296%\"></i></span></td></tr>\n<tr><th scope=\"row\">Suprafață autorizată<small>INS · 09.2026</small></th><td>−32,66%<small>Anual</small></td><td style=\"color:var(--high)\"><b>94,7</b><span class=\"si-track\" aria-hidden=\"true\"><i style=\"width:94.718%\"></i></span></td></tr>\n</tbody></table>\n<small class=\"si-note\">Pondere inițială · 20%</small></article><article><div class=\"es-row\"><h3>Economie reală</h3><b style=\"color:var(--high)\">84,9 / 100</b></div>\n<table aria-label=\"Economie reală\"><thead><tr><th scope=\"col\">Indicator</th><th scope=\"col\">Valoare</th><th scope=\"col\">Stres</th></tr></thead><tbody><tr><th scope=\"row\">Producție industrială<small>Eurostat · 09.2026</small></th><td>−6,20%<small>Anual</small></td><td style=\"color:var(--high)\"><b>94,5</b><span class=\"si-track\" aria-hidden=\"true\"><i style=\"width:94.481%\"></i></span></td></tr>\n<tr><th scope=\"row\">Comerț cu amănuntul<small>Eurostat · 10.2026</small></th><td>−0,70%<small>Anual</small></td><td style=\"color:var(--high)\"><b>82,2</b><span class=\"si-track\" aria-hidden=\"true\"><i style=\"width:82.201%\"></i></span></td></tr>\n<tr><th scope=\"row\">PIB<small>Eurostat · T3 2026</small></th><td>+0,40%<small>Trimestrial</small></td><td style=\"color:var(--high)\"><b>77,9</b><span class=\"si-track\" aria-hidden=\"true\"><i style=\"width:77.869%\"></i></span></td></tr>\n</tbody></table>\n<small class=\"si-note\">Pondere inițială · 15%</small></article><article><div class=\"es-row\"><h3>Populație</h3><b style=\"color:var(--warn)\">57,4 / 100</b></div>\n<table aria-label=\"Populație\"><thead><tr><th scope=\"col\">Indicator</th><th scope=\"col\">Valoare</th><th scope=\"col\">Stres</th></tr></thead><tbody><tr><th scope=\"row\">Șomaj<small>Eurostat · 10.2026</small></th><td>6,30%<small>Rată</small></td><td style=\"color:var(--ok)\"><b>38,1</b><span class=\"si-track\" aria-hidden=\"true\"><i style=\"width:38.095%\"></i></span></td></tr>\n<tr><th scope=\"row\">Inflație IAPC<small>Eurostat · 10.2026</small></th><td>7,00%<small>Anual</small></td><td style=\"color:var(--warn)\"><b>52,0</b><span class=\"si-track\" aria-hidden=\"true\"><i style=\"width:51.961%\"></i></span></td></tr>\n<tr><th scope=\"row\">Salariul brut real pe salariat<small>Eurostat · calcul · T3 2026 · provizoriu</small></th><td>−4,36%<small>Anual</small></td><td style=\"color:var(--high)\"><b>82,2</b><span class=\"si-track\" aria-hidden=\"true\"><i style=\"width:82.203%\"></i></span></td></tr>\n</tbody></table>\n<small class=\"si-note\">Pondere inițială · 10%</small></article><article><div class=\"es-row\"><h3>Fiscal și extern</h3><b style=\"color:var(--high)\">72,2 / 100</b></div>\n<table aria-label=\"Fiscal și extern\"><thead><tr><th scope=\"col\">Indicator</th><th scope=\"col\">Valoare</th><th scope=\"col\">Stres</th></tr></thead><tbody><tr><th scope=\"row\">Deficit public ajustat<small>Eurostat · T2 2026 · provizoriu</small></th><td>9,20%<small>Din PIB</small></td><td style=\"color:var(--high)\"><b>90,0</b><span class=\"si-track\" aria-hidden=\"true\"><i style=\"width:90.000%\"></i></span></td></tr>\n<tr><th scope=\"row\">Randamentul obligațiunilor<small>Eurostat · 11.2026</small></th><td>6,42%<small>Pe termen lung</small></td><td style=\"color:var(--warn)\"><b>51,0</b><span class=\"si-track\" aria-hidden=\"true\"><i style=\"width:50.965%\"></i></span></td></tr>\n<tr><th scope=\"row\">Soldul contului curent<small>Eurostat · calcul · 09.2026</small></th><td>−17,99%<small>Din încasări · 12 luni</small></td><td style=\"color:var(--high)\"><b>75,6</b><span class=\"si-track\" aria-hidden=\"true\"><i style=\"width:75.556%\"></i></span></td></tr>\n</tbody></table>\n<small class=\"si-note\">Pondere inițială · 10%</small></article></div><div class=\"si-title\"><h2>Piețe internaționale</h2><b>69,9 / 100 · pondere 10%</b></div><div class=\"si-grid\"><article><div class=\"es-row\"><h3>Burse și dobânzi</h3></div><table aria-label=\"Burse și dobânzi\"><thead><tr><th scope=\"col\">Indicator</th><th scope=\"col\">Valoare</th><th scope=\"col\">Stres</th></tr></thead><tbody><tr><th scope=\"row\">S&amp;P 500<small>FRED · 11.12.2026</small></th><td>−9,63%<small>Față de maximul la 90 zile</small></td><td style=\"color:var(--high)\"><b>92,3</b><span class=\"si-track\" aria-hidden=\"true\"><i style=\"width:92.308%\"></i></span></td></tr><tr><th scope=\"row\">VIX<small>FRED · 10.12.2026</small></th><td>26,23<small>Puncte</small></td><td style=\"color:var(--high)\"><b>87,5</b><span class=\"si-track\" aria-hidden=\"true\"><i style=\"width:87.500%\"></i></span></td></tr><tr><th scope=\"row\">Randament 10 ani − 2 ani<small>FRED · 11.12.2026</small></th><td>0,14<small>Puncte procentuale</small></td><td style=\"color:var(--high)\"><b>72,1</b><span class=\"si-track\" aria-hidden=\"true\"><i style=\"width:72.083%\"></i></span></td></tr><tr><th scope=\"row\">Randament 10 ani − 3 luni<small>FRED · 11.12.2026</small></th><td>0,51<small>Puncte procentuale</small></td><td style=\"color:var(--warn)\"><b>50,0</b><span class=\"si-track\" aria-hidden=\"true\"><i style=\"width:50.000%\"></i></span></td></tr><tr><th scope=\"row\">Obligațiuni High Yield<small>FRED · 10.12.2026</small></th><td>3,76<small>Puncte procentuale</small></td><td style=\"color:var(--high)\"><b>97,2</b><span class=\"si-track\" aria-hidden=\"true\"><i style=\"width:97.222%\"></i></span></td></tr><tr><th scope=\"row\">Stres financiar St. Louis<small>FRED · 04.12.2026</small></th><td>−0,45<small>STLFSI4</small></td><td style=\"color:var(--warn)\"><b>49,2</b><span class=\"si-track\" aria-hidden=\"true\"><i style=\"width:49.167%\"></i></span></td></tr></tbody></table><small class=\"si-note\">Cele două diferențe de randament formează o singură grupă. High Yield are doar 36 de luni de referință.</small></article><article><div class=\"es-row\"><h3>Materii prime, valute și Bitcoin</h3></div><table aria-label=\"Materii prime, valute și Bitcoin\"><thead><tr><th scope=\"col\">Indicator</th><th scope=\"col\">Valoare</th><th scope=\"col\">Stres</th></tr></thead><tbody><tr><th scope=\"row\">Aur<small>Yahoo Finance · 11.12.2026</small></th><td>−6,42%<small>30 zile</small></td><td style=\"color:var(--ok)\"><b>7,0</b><span class=\"si-track\" aria-hidden=\"true\"><i style=\"width:7.042%\"></i></span></td></tr><tr><th scope=\"row\">Brent<small>Yahoo Finance · 11.12.2026</small></th><td>10,48%<small>Amplitudine 30 zile</small></td><td style=\"color:var(--high)\"><b>76,1</b><span class=\"si-track\" aria-hidden=\"true\"><i style=\"width:76.056%\"></i></span></td></tr><tr><th scope=\"row\">Benzină SUA<small>Yahoo Finance · 11.12.2026</small></th><td>9,59%<small>Amplitudine 30 zile</small></td><td style=\"color:var(--high)\"><b>63,4</b><span class=\"si-track\" aria-hidden=\"true\"><i style=\"width:63.380%\"></i></span></td></tr><tr><th scope=\"row\">Motorină SUA<small>Yahoo Finance · 11.12.2026</small></th><td>23,56%<small>Amplitudine 30 zile</small></td><td style=\"color:var(--high)\"><b>91,5</b><span class=\"si-track\" aria-hidden=\"true\"><i style=\"width:91.549%\"></i></span></td></tr><tr><th scope=\"row\">EUR/RON<small>BCE · 11.12.2026</small></th><td>0,07%<small>30 zile</small></td><td style=\"color:var(--high)\"><b>60,6</b><span class=\"si-track\" aria-hidden=\"true\"><i style=\"width:60.563%\"></i></span></td></tr><tr><th scope=\"row\">Bitcoin<small>Coinbase · 12.12.2026</small></th><td>−33,30%<small>30 zile</small></td><td style=\"color:var(--high)\"><b>97,2</b><span class=\"si-track\" aria-hidden=\"true\"><i style=\"width:97.183%\"></i></span></td></tr></tbody></table><small class=\"si-note\">Brent și combustibilii formează o singură grupă. Amplitudinea indică mărimea mișcării în oricare direcție.</small></article></div><div class=\"si-title\"><h2>Stabilitate bancară</h2></div><div class=\"si-grid\"><article><div class=\"es-row\"><h3>Bănci SUA</h3><b style=\"color:var(--high)\">74,6 / 100</b></div><table aria-label=\"Bănci SUA\"><thead><tr><th scope=\"col\">Indicator</th><th scope=\"col\">Valoare</th><th scope=\"col\">Stres</th></tr></thead><tbody><tr><th scope=\"row\">Falimente<small>FDIC · 07.12.2026</small></th><td>7<small>365 zile</small></td><td style=\"color:var(--high)\"><b>65,5</b><span class=\"si-track\" aria-hidden=\"true\"><i style=\"width:65.460%\"></i></span></td></tr><tr><th scope=\"row\">Active<small>FDIC · 07.12.2026</small></th><td>7,364<small>Mld. USD</small></td><td style=\"color:var(--high)\"><b>78,1</b><span class=\"si-track\" aria-hidden=\"true\"><i style=\"width:78.134%\"></i></span></td></tr><tr><th scope=\"row\">Diferență anuală<small>FDIC · 07.12.2026</small></th><td>+5<small>Cazuri</small></td><td style=\"color:var(--high)\"><b>88,4</b><span class=\"si-track\" aria-hidden=\"true\"><i style=\"width:88.440%\"></i></span></td></tr><tr><th scope=\"row\">Falimente<small>FDIC · 07.12.2026</small></th><td>2<small>90 zile</small></td><td style=\"color:var(--high)\"><b>65,5</b><span class=\"si-track\" aria-hidden=\"true\"><i style=\"width:65.460%\"></i></span></td></tr><tr><th scope=\"row\">Falimente<small>FDIC · 07.12.2026</small></th><td>5<small>180 zile</small></td><td style=\"color:var(--high)\"><b>73,8</b><span class=\"si-track\" aria-hidden=\"true\"><i style=\"width:73.816%\"></i></span></td></tr></tbody></table><small class=\"si-note\">Pondere inițială · 5% · 7 falimente în ultimele 365 de zile, față de 2 anterior. Activele nu sunt pierderi.</small></article><article><div class=\"es-row\"><h2>Istoric V5.1 · 11 serii fixe</h2><b class=\"es-number\">75,9 / 100</b></div>\n<p>În noiembrie 2026, scorul comparativ a fost 75,9. Maximul din 2008–2009 a fost 91,0 în martie 2009, iar cel din 2022 a fost 77,9 în iunie. Comparația folosește un set separat de indicatori și date revizuite.</p>\n<a class=\"v51-link\" href=\"stress-preview.html\">Explorează istoricul și perioadele de criză →</a></article>\n</div><section><details><summary>Metodologie și limite</summary>\n<p>Scorul fiecărui indicator reflectă poziția sa în propriul istoric, orientată spre valori nefavorabile. Sunt necesare cel puțin 36 de observații anterioare. Pragul de acoperire este 75% atât pentru fiecare domeniu, cât și pentru indice. Ponderile domeniilor eligibile sunt ajustate după acoperire și renormalizate.</p>\n<p>ROBOR provine dintr-o sursă secundară. Creditarea în euro include efecte de curs. Salariile reale și soldul extern sunt indicatori derivați. Scorul include valori provizorii. Componenta internațională urmărește în principal piețele și băncile din SUA. Indicatorii de piață sunt grupați în nouă grupe cu ponderi egale. FDIC are o pondere de 5% în indice. Atât componenta internă, cât și cea externă trebuie să atingă 75% acoperire.</p>\n<a href=\"https://github.com/atelierolah-droid/economic-radar/actions/runs/49182147379\">Raport de validare V6.0</a></details></section>";
 const archive=document.createElement('section');
 archive.innerHTML='<details><summary>Metodologia anterioară · calcul separat</summary><p>Scorul de mai jos folosește vechile ponderi și datele curente ale site-ului. Nu este inclus în V5.1.</p><div></div></details>';
 panel.append(archive);
 const legacyBody=archive.querySelector('div'),legacyToggle=archive.querySelector('details');
 let pending=false,loaded=0;
 async function render(){
   if(pending||Date.now()-loaded<60000)return;
   pending=true;
   legacyBody.innerHTML='<section role="status">Se verifică seriile disponibile…</section>';
   try{
     const inputs=await Promise.all(['data.json','onrc_monthly_v90.json','ins_history.json','bitcoin_history.json'].map(async path=>{
       try{
         const r=await fetch(path,{cache:'no-store',signal:AbortSignal.timeout(15000)});
         return r.ok?(await r.json()||{}):{};
       }catch{return {}}
     }));
     const {score,coverage,parts,metrics,today}=economicStress(...inputs);
     const f=n=>!Number.isFinite(n)?'—':n.toLocaleString('ro-RO',{maximumFractionDigits:1});
     const color=n=>n===null?'var(--muted)':n<40?'var(--ok)':n<60?'var(--warn)':'var(--high)';
     const bar=n=>`<div class="es-track"><i style="width:${n??0}%;background:${color(n)}"></i></div>`;
     const level=score===null?'Date indisponibile':coverage<75?'Scor parțial · acoperire redusă':['Redus','Moderat','Atenție','Ridicat','Sever'][Math.min(4,Math.floor(score/20))];
     const used=metrics.filter(m=>m.score!==null&&m.weight>0&&!m.unconfirmed);
     const strongest=used.filter(m=>m.score>0).sort((a,b)=>b.weight*b.score-a.weight*a.score).slice(0,2);
     legacyBody.innerHTML=`<section class="es-head"><div>
       <div class="es-meta">ROMÂNIA · INDICE EXPERIMENTAL · ${formatDate(today)}</div>
       <h2>Stres economic</h2>
       <div><span class="es-total" style="color:${color(score)}">${f(score)}</span> / 100 &nbsp; <strong>${level}</strong></div>
       <div class="es-scale">${score===null?'':'<i style="left:calc('+score+'% - 2px)"></i>'}</div>
       <div class="es-row es-meta"><span>0 · Redus</span><span>100 · Sever</span></div>
       <p><b>${f(coverage)}% acoperire</b> · ${used.length} din ${metrics.length} indicatori incluși</p>
       <div class="es-meta">Scorul măsoară deteriorarea indicatorilor la date diferite. Pentru insolvențe și falimente, nivelul istoric contează chiar când tendința se ameliorează. Nu estimează probabilitatea unei crize.</div>
       </div><div><h2>Stres pe domenii</h2>${parts.map(g=>`<div class="es-row"><strong>${g.name}</strong><b style="color:${color(g.score)}">${f(g.score)} / 100</b></div>
       <div class="es-meta">Pondere inclusă ${f(g.used)}% din ${f(g.weight)}%</div>${bar(g.score)}`).join('')}</div></section>
       ${score!==null&&strongest.length?'<p><b>Contribuțiile cele mai mari</b> · '+strongest.map(m=>m.name+' ('+parts[m.group].name+') +'+f(m.score*m.weight/coverage)+' puncte').join(' · ')+'</p>':''}
       <div class="es-row"><h2>Indicatori individuali</h2>
       <select aria-label="Filtrează indicatorii"><option value="all">Toți indicatorii</option>${parts.map((g,i)=>'<option value="'+i+'">'+g.name+'</option>').join('')}<option value="out">Excluși din calcul</option></select></div>
       <div class="es-cards"></div>
       <section><details><summary>Cum se calculează scorul</summary>
       <p>Fiecare indicator pornește de la zero. Schimbarea în direcția de stres indicată pe card crește scorul liniar până la 100 la pragul afișat. Amplitudinea măsoară variația absolută în ambele sensuri. O ameliorare la un indicator direcțional valorează zero.</p>
       <p>Înmatriculările ONRC, vânzările, ipotecile și autorizațiile compară suma ultimelor trei luni complete disponibile cu aceleași luni din anul anterior. Pentru locuințele terminate comparăm doi ani succesivi. ONRC: ferestre de 90 zile, normalizate la 30 zile prin repartizare uniformă în intervalele raportate (estimare). Nivel istoric 40% (minimum 12 ferestre anterioare neintersectate), variație anuală 30%, tendință 20%, accelerare 10%. Componentele lipsă sunt excluse; scorurile parțiale sunt afișate pentru orice componentă disponibilă; componentele disponibile contribuie experimental la indice; acoperirea este afișată. Pragul de 40% deteriorare este experimental.</p>
       <p>Piețele compară ultima cotație cu cea de acum 30 de zile sau cu ultima disponibilă cu cel mult cinci zile mai devreme. Pentru FDIC comparăm numărul de bănci din două perioade consecutive de 365 de zile.</p>
       <p>Scorul general este media ponderată a indicatorilor eligibili. Contribuția în puncte este scorul individual înmulțit cu ponderea sa și împărțit la acoperire. Pentru fiecare domeniu calculăm media cu ponderile disponibile în acel domeniu. Filtrul schimbă doar afișarea.</p>
       <p>Excludem comparațiile incomplete, valorile provizorii și seriile cu erori. Vechimea maximă este de 7 zile pentru piețe și actualizarea FDIC, pentru ONRC și seriile lunare acceptăm observațiile din anul curent chiar dacă depășesc 90/120 de zile; perioada afișată indică vechimea, iar pentru anii anteriori păstrăm limitele de 90/120 de zile și doi ani calendaristici pentru seria anuală. Scorul general experimental utilizează ponderile disponibile; acoperirea sub 75% indică reprezentativitate redusă.</p>
       <p>Pragurile și ponderile sunt ipoteze de lucru, fără validare istorică. Scara are cinci trepte delimitate la 20, 40, 60 și 80. Un scor mic poate coexista cu date lipsă. Indicatorii corelați pot reflecta același fenomen.</p>
       <p>Folosim seriile naționale din Radar Economic. Județele, componentele vânzărilor, stocurile de firme și concluziile editoriale nu se adună din nou. Dosarele neconfirmate nu intră în calcul. Datele SUA și cotațiile internaționale descriu contextul extern. Un scor de 100 arată atingerea pragului ales pentru indicator. Nu înseamnă că o criză este certă.</p>
       </details></section>`;
     const more=document.createElement('details');
     more.innerHTML='<summary>Date de context · fără pondere suplimentară</summary>';
     const context=text=>{const p=document.createElement('p');p.textContent=text;more.append(p)};
     const main=inputs[0],stock=main.onrc?.data,counts=stock?.statistici_nationale;
     if(counts)context('ONRC · '+formatDate(stock.snapshot_date)+' · Din '+f(counts.total)+' firme cu activitate de dezvoltare autorizată, '+f(counts.insolventa)+' figurează în insolvență, '+f(counts.faliment)+' în faliment și '+f(counts.reorganizare_judiciara)+' în reorganizare. Aceste valori descriu situația la data ediției.');
     const national=main.property_sales?.data?.series?.NATIONAL||[],detail=national.findLast(r=>r.length===6&&r.slice(1).every(Number.isFinite));
     if(detail)context('ANCPI · ultima defalcare disponibilă în '+detail[0]+' · '+f(detail[2])+' apartamente, '+f(detail[3])+' imobile în intravilan cu construcții, '+f(detail[4])+' în intravilan fără construcții și '+f(detail[5])+' în extravilan.');
     const loans=new Map(main.property_mortgages?.data?.NATIONAL||[]),common=national.findLast(r=>r[1]>0&&loans.has(r[0]));
     if(common)context('Ipoteci la 100 de vânzări · '+f(100*loans.get(common[0])/common[1])+' în '+common[0]+'. Acest raport nu indică procentul achizițiilor finanțate prin credit.');
     if(!main.insolvencies?.data?.length)context('Monitorizarea dosarelor nu furnizează în prezent date utilizabile. O listă goală nu confirmă absența cazurilor.');
     legacyBody.lastElementChild.append(document.createElement('hr'),more);
     const cards=legacyBody.querySelector('.es-cards'),select=legacyBody.querySelector('select');
     function filter(){
       cards.replaceChildren();
       for(const m of metrics){
         if(select.value!=='all'&&(select.value==='out'?m.score!==null&&m.weight>0&&!m.unconfirmed:+select.value!==m.group))continue;
         const card=document.createElement('article');
         card.innerHTML=`<div class="es-meta">${parts[m.group].name} · ${m.source}</div><h3>${m.name}</h3>
         <div class="es-row"><span class="es-number"></span><b></b></div>
         <div class="es-meta es-period"></div><br>
         <div class="es-row"><strong style="color:${color(m.score)}">${m.reason||'Stres '+f(m.score)+' / 100'}</strong>
         <span class="es-meta">${m.reason?'Exclus':score===null?'Inclus':'+'+f(m.score*m.weight/coverage)+' pct.'}</span></div>
         ${bar(m.score)}<div class="es-meta">Pondere ${f(m.weight)}% · Prag ${m.rule} ${m.limit}${m.unit}</div>`;
         card.querySelector('.es-number').textContent=m.value;card.querySelector('b').textContent=m.change;
         card.querySelector('.es-period').textContent=m.period;
         cards.append(card);
       }
       if(!cards.children.length)cards.textContent='Niciun indicator în această selecție.';
     }
     select.onchange=filter;filter();loaded=Date.now();
   }catch(error){console.error(error);legacyBody.textContent='Calculul nu a putut fi finalizat. Redeschide secțiunea pentru a reîncerca.'}
   finally{pending=false}
 }
 legacyToggle.addEventListener('toggle',()=>{if(legacyToggle.open)render()});

}
setupStressTab();
function setupPressTab(){
 const nav=document.getElementById('nav-property');if(!nav)return;
 const b=nav.cloneNode(false);b.id='nav-press';b.textContent='Buletin economic';b.setAttribute('aria-controls','radar-press');(document.getElementById('nav-stress')||nav).after(b);
 const panel=document.createElement('main');panel.id='radar-press';panel.hidden=true;panel.setAttribute('role','tabpanel');panel.setAttribute('aria-labelledby',b.id);document.getElementById('radar-property').before(panel);
 panel.innerHTML='<section><h2>Buletin economic · ultimele 14 zile</h2><p>Monitorizare automată a titlurilor din presa economică. Clasificarea este bazată pe cuvinte-cheie, nu pe analiza integrală a articolelor. Știrile nu intră în indicele de stres.</p><p id="press-status">În așteptarea datelor</p><div class="market-tabs" role="group" aria-label="Regiune"><button type="button" data-press-region="" aria-selected="true">Toate</button><button type="button" data-press-region="romania" aria-selected="false">România</button><button type="button" data-press-region="international" aria-selected="false">Internațional</button></div><label>Temă <select id="press-topic"><option value="">Toate</option><option value="Avertismente de recesiune">Avertismente de recesiune</option></select></label><p>Categoria de recesiune include avertismente, prognoze și știri despre contracție; nu confirmă automat o recesiune.</p><div id="press-items"></div><details><summary>Starea surselor</summary><div id="press-sources"></div></details><p>Colectare prin Google News RSS; linkurile conduc la articolele originale prin agregator. Nu reprezintă confirmare independentă a afirmațiilor din presă.</p></section>';
 let loaded=false,pending=false;
 async function render(){if(loaded||pending)return;pending=true;try{
 const r=await fetch('press.json',{cache:'no-store'});if(!r.ok)throw Error('HTTP '+r.status);const d=await r.json();
 const status=panel.querySelector('#press-status'),items=panel.querySelector('#press-items'),select=panel.querySelector('#press-topic'),sources=panel.querySelector('#press-sources');
 status.textContent=d.updated?'Ultima colectare: '+new Date(d.updated).toLocaleString('ro-RO'):'Prima colectare în așteptare';
 const rows=(d.items||[]).filter(x=>Date.parse(x.published)>=Date.now()-14*86400000).map(x=>({...x,topics:[...new Set([...(x.topics||[]),...(/recesi|recession|economic contraction|contracți[ea] economic/i.test(x.title)?['Avertismente de recesiune']:[])])]}));
 for(const topic of new Set(rows.flatMap(x=>x.topics||[]))){if(topic==='Avertismente de recesiune')continue;const o=document.createElement('option');o.value=topic;o.textContent=topic;select.append(o)}
 for(const [name,v] of Object.entries(d.sources||{})){const p=document.createElement('p');p.textContent=name+' · '+(v.ok?v.count+' articole recuperate':'Colectare nereușită; eventuale date anterioare păstrate');sources.append(p)}
 let region='';for(const button of panel.querySelectorAll('[data-press-region]'))button.onclick=()=>{region=button.dataset.pressRegion;for(const b of panel.querySelectorAll('[data-press-region]'))b.setAttribute('aria-selected',String(b===button));draw()};
 function draw(){items.replaceChildren();for(const x of rows){if(region&&(x.region||'romania')!==region)continue;if(select.value&&!x.topics.includes(select.value))continue;let url;try{url=new URL(x.url)}catch{continue}if(url.protocol!=='https:'||url.hostname!=='news.google.com')continue;
 const a=document.createElement('article'),h=document.createElement('h3'),link=document.createElement('a'),p=document.createElement('p');link.href=url.href;link.target='_blank';link.rel='noopener noreferrer';link.textContent=x.title;h.append(link);p.textContent=(x.region==='international'?'Internațional':'România')+' · '+x.source+' · '+new Date(x.published).toLocaleDateString('ro-RO')+' · '+x.topics.join(' / ');a.append(h,p);items.append(a)}
 if(!items.children.length)items.textContent='Nu există articole disponibile pentru această selecție.'}
 select.onchange=draw;draw();loaded=true;
 }catch(e){panel.querySelector('#press-status').textContent='Presa indisponibilă momentan: '+e.message}finally{pending=false}}
 new MutationObserver(()=>{if(!panel.hidden)render()}).observe(panel,{attributes:true,attributeFilter:['hidden']});
}
setupPressTab();

const radarTabs=[...document.querySelectorAll('.radar-nav [role=tab]')];
function activateRadar(i,focus=false){radarTabs.forEach((b,j)=>{b.setAttribute('aria-selected',String(i===j));b.tabIndex=i===j?0:-1;document.getElementById(b.getAttribute('aria-controls')).hidden=i!==j});if(focus)radarTabs[i].focus()}
radarTabs.forEach((b,i)=>{b.addEventListener('click',()=>activateRadar(i));b.addEventListener('keydown',e=>{let j=e.key==='ArrowRight'?(i+1)%radarTabs.length:e.key==='ArrowLeft'?(i+radarTabs.length-1)%radarTabs.length:e.key==='Home'?0:e.key==='End'?radarTabs.length-1:-1;if(j>=0){e.preventDefault();activateRadar(j,true)}})});
document.querySelector('a[href="#stres-economic"]')?.addEventListener('click',()=>document.getElementById('nav-stress').click());
function showPublishedStress(){if(location.hash==='#stres-economic')document.getElementById('nav-stress').click()}
window.addEventListener('hashchange',showPublishedStress);showPublishedStress();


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

fetch('data.json',{cache:'no-store'}).then(r=>{if(!r.ok)throw Error('Datele nu au fost încă generate');return r.json()}).then(d=>{renderSalesSummary(d);renderProperty(d);renderMarkets(d);renderConclusions(d);let converted=Array.isArray(d.gold_ron?.data)&&d.gold_ron.data.length>0;let goldSeries=converted?d.gold_ron:d.gold;let unit=converted?'lei/gram':'USD/uncie';let g=goldSeries?.data||[];if(!converted){el('gold').parentNode.firstChild.textContent='Aur · USD/uncie';el('chart').textContent='Conversia în lei este în așteptare.';};el('goldStatus').textContent=status(goldSeries)+(converted?'':' · Conversia în lei/gram este în așteptare'+(d.gold_ron?.error?' · '+d.gold_ron.error:''));el('goldSource').textContent=translateSource(goldSeries?.source)||"Sursă indisponibilă";if(g.length){let last=g.at(-1);el('gold').textContent=last.price.toLocaleString('ro-RO',{maximumFractionDigits:2});el('goldDate').textContent=formatDate(last.date);marketChart(g,unit);}el('bankStatus').textContent=status(d.banks);let b=d.banks?.data;if(Array.isArray(b)){el('bankCount').textContent=b.filter(x=>String(x.FAILDATE).includes(String(new Date().getFullYear()))).length;b.forEach(x=>{let r=el('banks').insertRow();[x.NAME,x.CITY,formatDate(x.FAILDATE)].forEach(v=>cell(r,v))})}let ro=d.insolvencies?.data||[];el('roStatus').textContent=(translateSource(d.insolvencies?.source)||'Listă de monitorizare')+' · '+status(d.insolvencies);let o=d.onrc?.data;let valid=o&&o.dataset_signature&&o.statistici_nationale&&o.statistici_judete;el('onrcStatus').textContent=valid?status(d.onrc)+' · Ediția din: '+formatDate(o.snapshot_date):'În așteptarea primei analize'+(d.onrc?.error?' · '+d.onrc.error:'');if(valid){let c=o.statistici_nationale;let fmt=v=>Number.isInteger(v)?v.toLocaleString('ro-RO'):'—';el('allFirms').textContent=fmt(o.total_firme_romania);el('total').textContent=el('roCount').textContent=fmt(o.total_dezvoltatori_identificati);let keys={ins:'insolventa',reorg:'reorganizare_judiciara',fail:'faliment',diss:'dizolvare',liq:'lichidare',rad:'radiere',active:'functionare',paused:'activitate_suspendata',law:'incidenta_legii_insolventei',missing:'fara_stare'};Object.entries(keys).forEach(([id,k])=>el(id).textContent=fmt(c[k]??0));Object.entries(o.statistici_judete).sort((a,b)=>a[0].localeCompare(b[0])).forEach(([county,v])=>{let r=el('counties').insertRow();cell(r,county);['total','insolventa','reorganizare_judiciara','faliment','dizolvare','lichidare','radiere'].forEach(k=>cell(r,fmt(v[k]??0)))});if(typeof o.source_url==='string'&&o.source_url.startsWith('https://data.gov.ro/dataset/'))el('onrcSource').href=o.source_url;}ro.forEach(x=>{let r=el('ro').insertRow();[x.company,x.county,formatDate(x.date),(x.status==='Court case — legal status unverified'?'Dosar în instanță — stare juridică neconfirmată':x.status),x.case].forEach(v=>cell(r,v));let c=cell(r,'');if(/^https:\/\//.test(x.source||'')){let a=document.createElement('a');a.href=x.source;a.textContent='Înregistrare oficială';c.append(a)}})}).catch(e=>{el('goldStatus').textContent=el('bankStatus').textContent=e.message; if(!el('conclusions').querySelector('article'))el('conclusions').textContent='Analiza nu este disponibilă momentan.';});

if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(e=>console.warn('PWA:',e));
window.addEventListener('offline',()=>{document.documentElement.dataset.offline='true';});

(()=>{const ios=/iPhone|iPad|iPod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);const standalone=window.matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;const panel=document.getElementById('ios-install'),button=document.getElementById('ios-install-button'),help=document.getElementById('ios-install-help');if(!panel||!button||!help||!ios||standalone)return;panel.hidden=false;button.addEventListener('click',()=>{help.hidden=!help.hidden;button.setAttribute('aria-expanded',String(!help.hidden));});})();


async function renderOnrcMonthly(){
 const root=el('onrc-history');
 try{
 const response=await fetch('onrc_monthly_v90.json',{cache:'no-store'});if(!response.ok)throw Error('Date indisponibile');
 const d=await response.json();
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
