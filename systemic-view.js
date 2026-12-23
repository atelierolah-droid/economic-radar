(()=>{
 const host=document.getElementById('systemic');
 if(!host)return;
 const add=(parent,tag,text)=>{const el=document.createElement(tag);el.textContent=text;parent.append(el);return el};
 let busy=false,previous=0,expiry=0;
 const valid=(v,now)=>v?.monitoring===true&&Number.isFinite(v.created)&&Number.isFinite(v.expires)&&v.created<=now+60000&&now<v.expires&&typeof v.active==='boolean'&&v.active===(v.crisis===true||v.horizon?.triggered===true);
 function render(v,now){
   if(!valid(v,now))throw Error('Invalid or expired status');
   if(previous>=v.created&&now<expiry)return;
   const expanded=host.querySelector('details')?.open;
   const box=document.createElement('div');
   const active=v.active;
   const watch=v.horizon?.triggered===true;
   const severe=v.crisis===true;
   const level=severe?'alarm':watch?'watch':'normal';
   const head=add(box,'strong',severe?'ALERTĂ · Risc de criză sistemică':watch?'Atenționare · Stres economic și financiar':'Alertă activă');
   head.setAttribute('role',active?'alert':'status');
   const commit=()=>{host.dataset.level=level;host.replaceChildren(...box.childNodes);previous=v.created;expiry=v.expires};
   if(!active)return commit();
   const when=new Date(v.created).toLocaleString('ro-RO',{timeZone:'Europe/Bucharest',day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'});
   if(watch){
    const h=v.horizon;
    const pct=n=>(100*n).toLocaleString('ro-RO',{maximumFractionDigits:1})+'%';
    for(const b of h.bands.filter(b=>b.triggered))add(box,'div',b.label+' · prag '+pct(b.threshold)+' atins în simulare · '+Math.round(b.rate*h.neighbors)+' din '+h.neighbors+' luni similare ('+pct(b.rate)+')');
    add(box,'p','Frecvență istorică a începutului unui episod de stres ridicat. Nu reprezintă probabilitatea unei crize sistemice.');
    const info=add(box,'details','');
    info.open=!!expanded;
    add(info,'summary','Cum se calculează atenționarea');
    add(info,'p','Comparăm ultimele valori disponibile ale indicelui intern pe 11 serii și ale percentilei BCE CLIFS cu 30 de luni apropiate din '+h.examples+'. Debutul înseamnă trecerea de la o lună fără stres simultan la un indice intern de cel puțin 70 și CLIFS la cel puțin percentila 90. Ferestrele se suprapun și pot surprinde același episod. Datele sunt revizuite. 30 și 90 de zile sunt aproximări de una și trei luni.');
    add(info,'p','Date de referință cu decalaj de '+h.lag[0]+' luni pentru indice și '+h.lag[1]+' luni pentru CLIFS.'+(h.cached?' Actualizarea BCE a eșuat. Folosim ultima serie publicată.':''));
    for(const [i,b] of h.bands.entries()){
     const q=h.audit[i];
     add(info,'p',b.label+' · '+pct(b.rate)+' față de pragul de '+pct(b.threshold)+'. Cu pragul intern mai sever de 80, frecvența este '+pct(h.strict[i].rate)+'. În testul retrospectiv pe '+q.n+' luni, '+(q.alerts?q.correctAlerts+' din '+q.alerts+' semnale au anticipat un debut.':'pragul nu a fost atins. Precizia alertei nu poate fi estimată.'));
    }
    if(!severe)return commit();
   }
   add(box,'div','Semnal experimental · '+(v.partial?'scor provizoriu fără FDIC':'scor validat')+' · '+v.current.toLocaleString('ro-RO',{maximumFractionDigits:2})+'/100 · '+when+' RO');
   add(box,'p','Semnalul indică stres ridicat. Nu estimează probabilitatea unei crize și nu reprezintă o confirmare oficială.');
   const details=add(box,'details','');details.open=!!expanded;
   add(details,'summary','Vezi criteriile și sursele');
   const list=add(details,'ul','');
   for(const [ok,pass,label] of v.checks)add(list,'li',(!ok?'Indisponibil':pass?'Îndeplinit':'Neîndeplinit')+' · '+label);
   add(details,'p',v.domains.map(([k,n])=>k+' '+(Number.isFinite(n)?n.toFixed(1):'—')).join(' · ').replace(/(\d)\.(\d)/g,'$1,$2'));
   for(const item of v.context)add(details,'p',item);
   for(const a of v.hits){
    if(!/^https:\/\//i.test(a.url))continue;
    const link=add(add(details,'p',''),'a',a.source+' · '+a.title);
    link.href=a.url;link.rel='noopener noreferrer';link.target='_blank';
   }
   add(details,'p','Regulă experimentală, necalibrată istoric. Avertizare imediată la un scor de azi de cel puțin 80, cu susținere din presă și cel puțin două dintre cele trei verificări suplimentare (BCE, ONRC, metoda anterioară). Cele 7 criterii complete verifică separat persistența. Cele 8 domenii sintetizează 20 de indicatori interni, 12 serii de piață și datele FDIC. Este eligibilă și estimarea cu 95% acoperire dacă lipsește doar FDIC. Metoda anterioară verifică aceleași tendințe fără a adăuga puncte. Defalcările locale, dosarele individuale și seriile anuale vechi oferă context.');
   add(details,'p','Buletinul caută afirmații explicite despre o criză sistemică în România, Europa sau la nivel global în ultimele 72 de ore. Sunt necesare ambele regiuni de presă. O dezmințire explicită detectată blochează alerta. Se filtrează titlurile duplicate, ipotezele și negațiile. Filtrul automat poate greși și nu verifică textul integral.');
   commit();
 }
 function apply(v,now){
  try{render(v,now);return true}catch{ return false }
 }
 function inline(doc){
  return JSON.parse(doc.getElementById('systemic-snapshot')?.textContent||'null');
 }
 async function refresh(){
  if(busy)return;
  busy=true;
  try{
   for(const path of ['systemic.json','index.html']){
    try{
     const options={cache:'no-store'};
     if(typeof AbortSignal!=='undefined'&&AbortSignal.timeout)options.signal=AbortSignal.timeout(10000);
     const res=await fetch(path+'?monitor='+Math.floor(Date.now()/300000),options);
     if(!res.ok)continue;
     const v=path==='systemic.json'?await res.json():inline(new DOMParser().parseFromString(await res.text(),'text/html'));
     const server=Date.parse(res.headers.get('Date'));
     const now=Number.isFinite(server)&&Math.abs(server-Date.now())>60000&&Number(res.headers.get('Age')||0)<60?server:Date.now();
     if(apply(v,now))return;
    }catch{}
   }
   if(previous&&Date.now()<expiry)return;
   previous=expiry=0;
   host.dataset.level='partial';
   host.textContent='Ultima verificare a expirat sau nu poate fi încărcată. Reîncerc automat.';
  }finally{busy=false}
 }
 try{apply(inline(document),Date.now())}catch{}
 refresh();setInterval(refresh,300000);
 window.addEventListener('online',refresh);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()});
})();