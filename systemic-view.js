(()=>{
 const host=document.getElementById('systemic');
 if(!host)return;
 const add=(parent,tag,text)=>{const el=document.createElement(tag);el.textContent=text;parent.append(el);return el};
 let busy=false,previous='',expiry=0;
 async function refresh(){
  if(busy)return;
  busy=true;
  try{
   const res=await fetch('systemic.json',{cache:'no-store',signal:AbortSignal.timeout(15000)});
   if(!res.ok)throw Error();
   const v=await res.json(),now=Date.now();
   if(!(v.monitoring===true&&v.created<=now+60000&&now<v.expires&&typeof v.active==='boolean'))throw Error();
   if(previous===v.created)return;
   const expanded=host.querySelector('details')?.open;
   host.replaceChildren();
   const active=v.active;
   const watch=v.horizon?.triggered===true;
   const severe=v.crisis===true;
   host.dataset.level=severe?'alarm':watch?'watch':'normal';
   const head=add(host,'strong',severe?'ALERTĂ · Risc de criză sistemică':watch?'Atenționare · Stres economic și financiar':'Alertă activă');
   head.setAttribute('role',active?'alert':'status');
   previous=v.created;expiry=v.expires;
   if(!active)return;
   const when=new Date(v.created).toLocaleString('ro-RO',{timeZone:'Europe/Bucharest',day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'});
   if(watch){
    const h=v.horizon;
    const pct=n=>(100*n).toLocaleString('ro-RO',{maximumFractionDigits:1})+'%';
    for(const b of h.bands.filter(b=>b.triggered))add(host,'div',b.label+' · prag '+pct(b.threshold)+' atins în simulare · '+Math.round(b.rate*h.neighbors)+' din '+h.neighbors+' luni similare ('+pct(b.rate)+')');
    add(host,'p','Frecvență istorică a începutului unui episod de stres ridicat. Nu reprezintă probabilitatea unei crize sistemice.');
    const info=add(host,'details','');
    info.open=!!expanded;
    add(info,'summary','Cum se calculează atenționarea');
    add(info,'p','Comparăm ultimele valori disponibile ale indicelui intern pe 11 serii și ale percentilei BCE CLIFS cu 30 de luni apropiate din '+h.examples+'. Debutul înseamnă trecerea de la o lună fără stres simultan la un indice intern de cel puțin 70 și CLIFS la cel puțin percentila 90. Ferestrele se suprapun și pot surprinde același episod. Datele sunt revizuite. 30 și 90 de zile sunt aproximări de una și trei luni.');
    add(info,'p','Date de referință cu decalaj de '+h.lag[0]+' luni pentru indice și '+h.lag[1]+' luni pentru CLIFS.'+(h.cached?' Actualizarea BCE a eșuat. Folosim ultima serie publicată.':''));
    for(const [i,b] of h.bands.entries()){
     const q=h.audit[i];
     add(info,'p',b.label+' · '+pct(b.rate)+' față de pragul de '+pct(b.threshold)+'. Cu pragul intern mai sever de 80, frecvența este '+pct(h.strict[i].rate)+'. În testul retrospectiv pe '+q.n+' luni, '+(q.alerts?q.correctAlerts+' din '+q.alerts+' semnale au anticipat un debut.':'pragul nu a fost atins. Precizia alertei nu poate fi estimată.'));
    }
    if(!severe)return;
   }
   add(host,'div','Semnal experimental · '+(v.partial?'scor provizoriu fără FDIC':'scor validat')+' · '+v.current.toLocaleString('ro-RO',{maximumFractionDigits:2})+'/100 · '+when+' RO');
   add(host,'p','Semnalul indică stres ridicat. Nu estimează probabilitatea unei crize și nu reprezintă o confirmare oficială.');
   const details=add(host,'details','');details.open=!!expanded;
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
   previous=v.created;
  }catch{
   if(previous&&['alarm','watch'].includes(host.dataset.level)&&Date.now()<expiry)return;
   previous='';host.dataset.level='partial';host.textContent='Monitorizare indisponibilă temporar.';
  }finally{busy=false}
 }
 refresh();setInterval(refresh,300000);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()});
})();