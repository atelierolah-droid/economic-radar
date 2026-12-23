(()=>{
 const host=document.getElementById('systemic');
 if(!host)return;
 const add=(parent,tag,text)=>{const el=document.createElement(tag);el.textContent=text;parent.append(el);return el};
 let busy=false,previous='';
 async function refresh(){
  if(busy)return;
  busy=true;
  try{
   const res=await fetch('systemic.json',{cache:'no-store',signal:AbortSignal.timeout(15000)});
   if(!res.ok)throw Error();
   const v=await res.json(),now=Date.now();
   const day=t=>new Date(t).toLocaleDateString('sv-SE',{timeZone:'Europe/Bucharest'});
   if(!(v.created<=now+60000&&now<v.expires&&day(v.created)===day(now)))throw Error();
   if(previous===v.created)return;
   const expanded=host.querySelector('details')?.open;
   host.replaceChildren();
   const active=v.active===true&&v.date===day(now)&&v.checks.length===7&&v.checks.every(([a,b])=>a===true&&b===true);
   host.dataset.level=active?'alarm':v.incomplete?'partial':'normal';
   const head=add(host,'strong',active?'ALERTĂ · Risc de criză sistemică':v.incomplete?'Risc sistemic · evaluare incompletă':'Risc sistemic · criterii neîndeplinite');
   head.setAttribute('role',active?'alert':'status');
   const when=new Date(v.created).toLocaleString('ro-RO',{timeZone:'Europe/Bucharest',day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'});
   add(host,'div',(active?'Toate criteriile sunt îndeplinite. Semnal experimental, fără confirmare oficială.':v.incomplete?'Date insuficiente pentru activarea alertei.':'Alerta este inactivă.')+' · '+when+' RO');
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
   add(details,'p','Regulă experimentală, necalibrată istoric. Toate cele 7 criterii sunt obligatorii. Cele 8 domenii sintetizează 20 de indicatori interni, 12 serii de piață și datele FDIC. Estimările provizorii nu declanșează alerta. Metoda anterioară verifică aceleași tendințe fără a adăuga puncte. Defalcările locale, dosarele individuale și seriile anuale vechi oferă context.');
   add(details,'p','Buletinul caută afirmații explicite despre o criză sistemică în România, Europa sau la nivel global în ultimele 72 de ore. Sunt necesare ambele regiuni de presă. O dezmințire explicită detectată blochează alerta. Se filtrează titlurile duplicate, ipotezele și negațiile. Filtrul automat poate greși și nu verifică textul integral.');
   previous=v.created;
  }catch{
   previous='';host.dataset.level='partial';host.textContent='Risc sistemic · evaluare indisponibilă sau expirată. Alerta este suspendată.';
  }finally{busy=false}
 }
 refresh();setInterval(refresh,300000);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()});
})();