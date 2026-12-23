(()=>{
 const host=document.getElementById('systemic');
 if(!host)return;
 const add=(parent,tag,text)=>{const el=document.createElement(tag);el.textContent=text;parent.append(el);return el};
 let busy=false,previous=0,expiry=0;
 const valid=(v,now)=>v?.monitoring===true&&Number.isFinite(v.created)&&Number.isFinite(v.expires)&&v.created<=now+60000&&now<v.expires&&typeof v.active==='boolean'&&v.active===(v.crisis===true||v.horizon?.triggered===true);
 function render(v,now){
   if(!valid(v,now))throw Error('Invalid or expired status');
   if(previous>=v.created&&now<expiry)return;
   const h=v.horizon;
   const bands=h?.bands;
   if(!Array.isArray(bands)||bands.length!==3||!bands.every((b,i)=>
    b.label===['30 zile','90 zile','12 luni'][i]&&Number.isFinite(b.rate)&&b.rate>=0&&b.rate<=1&&
    b.threshold===[.2,.35,.5][i]&&b.triggered===(b.rate>=b.threshold)))throw Error('Missing horizon data');
   const old=host.querySelector('details');
   const focused=old?.querySelector('summary')===document.activeElement;
   const box=document.createDocumentFragment();
   for(const b of bands){
    const row=add(box,'div',b.label+' - '+(b.triggered?'Alertă declanșată':'Alertă activă'));
    row.className=b.triggered?'triggered':'monitoring';
   }
   const info=add(box,'details','');
   info.open=!!old?.open;
   add(info,'summary','Metodologia');
   add(info,'p','Fiecare alertă se declanșează când frecvența istorică atinge sau depășește pragul perioadei. Sub prag, monitorizarea rămâne activă.');
   const pct=n=>(100*n).toLocaleString('ro-RO',{maximumFractionDigits:1})+'%';
   for(const b of bands)add(info,'p',b.label+' · prag '+pct(b.threshold)+' · frecvență '+pct(b.rate));
   add(info,'p','Din istoricul disponibil alegem cele 30 de luni cele mai apropiate de situația actuală după indicele intern și percentila de stres financiar BCE CLIFS. Numărăm în câte dintre ele a urmat un episod în care indicele intern a ajuns la cel puțin 70 din 100 și CLIFS la cel puțin percentila 90, după o lună în care condițiile nu erau întrunite simultan.');
   add(info,'p','Folosim una și trei luni pentru a aproxima 30 și 90 de zile. Ferestrele se pot suprapune. Frecvențele sunt experimentale și nu reprezintă probabilități validate de criză sistemică.');
   if(h.cached)add(info,'p','Calculul folosește ultima serie BCE disponibilă.');
   host.dataset.level=bands.some(b=>b.triggered)?'watch':'normal';
   host.replaceChildren(box);
   if(focused)host.querySelector('summary').focus({preventScroll:true});
   previous=v.created;expiry=v.expires;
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