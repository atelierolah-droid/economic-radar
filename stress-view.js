'use strict';
function drawRadar(panel,r){
 const fmt=(n,d=1)=>Number.isFinite(n)?n.toLocaleString('ro-RO',{maximumFractionDigits:d}):'—';
 const date=s=>s?s.split('-').reverse().join('.'):'—';
 const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
 const labels={financial:'Sistem financiar',companies:'Companii',property:'Piață imobiliară',real:'Economie reală',households:'Populație',fiscalExternal:'Fiscal și extern',markets:'Piețe internaționale',banks:'Bănci SUA'};
 const names={robor:'ROBOR 3M',policy_rate:'Dobânda BNR',npl:'Credite neperformante',credit_growth:'Creditare EUR · anual',insolvencies:'Insolvențe',bankruptcies:'Falimente',registrations:'Înmatriculări · anual',sales:'Vânzări · anual',mortgages:'Ipoteci · anual',permits:'Autorizații · anual',floor_area:'Suprafață autorizată · anual',industry:'Industrie · anual',retail:'Comerț · anual',gdp:'PIB · trimestrial',unemployment:'Șomaj',inflation:'Inflație · anual',real_wages:'Remunerație reală · anual',deficit:'Deficit public / PIB',bond_yield:'Randament obligațiuni',external_balance:'Sold extern / încasări',SP500:'S&P 500 · sub maximul la 90 zile',VIXCLS:'VIX',T10Y2Y:'10 ani − 2 ani',T10Y3M:'10 ani − 3 luni',BAMLH0A0HYM2:'Spread High Yield',STLFSI4:'Stres financiar St. Louis',gold:'Aur',brent:'Brent · amplitudine',gasoline:'Benzină · amplitudine',diesel:'Motorină · amplitudine',eur_ron:'EUR/RON',bitcoin:'Bitcoin',count:'Falimente · 365 zile',assetsUSD:'Active · miliarde USD',acceleration:'Diferență anuală',days90:'Falimente · 90 zile',days180:'Falimente · 180 zile'};
 const level=n=>['Redus','Moderat redus','Moderat','Ridicat','Sever'][Math.min(4,Math.floor(n/20))];
 const color=n=>!Number.isFinite(n)?'var(--muted)':n>=60?'var(--high)':n>=40?'var(--warn)':'var(--ok)';
 const bar=n=>Number.isFinite(n)?'<span class="si-track"><i style="width:'+n+'%"></i></span>':'';
 const score=r.general.score,parts=Object.entries(r.parts),used=parts.reduce((s,[,v])=>s+v.used,0);
 const q=globalThis.radarProvisional;
 const preview=globalThis.radarRefreshFailed&&q?.excluded==='FDIC'&&q.coverage===.95&&
  q.asOf===new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Bucharest'})&&q.asOf>=r.asOf&&
  Number.isFinite(q.score)&&q.score>=0&&q.score<=100;
 const note=preview?'Provizoriu '+fmt(q.score,2)+' / 100 · '+date(q.asOf)+' · acoperire 95% · fără băncile SUA (FDIC)':'';
 const stamp=date(r.asOf),meta=level(score)+' · '+stamp+(globalThis.radarRefreshFailed?' · Actualizare eșuată':'');
 const card=document.querySelector('a[href="#stres-economic"]');
 card.querySelector('.value').textContent=fmt(score)+' / 100';
 card.querySelector('small').textContent=meta+(preview?' · '+note:'');
 const b=r.bank;
 function rows(k){
  if(k==='banks')return Object.entries(b.scores).map(([id,s])=>[id,'FDIC',b.indexDate,id==='assetsUSD'?b[id]/1e9:b[id],'',s]);
  if(k==='markets')return Object.entries(r.market.indicators).map(([id,x])=>{
   const unit=['VIXCLS','STLFSI4'].includes(id)?'':/^(T10|BAML)/.test(id)?' pp':'%';
   return [id,unit==='%'&&id!=='SP500'?'Variație la 30 zile':'FRED',x.period,x.value,unit,x.score];
  });
  return r.domesticSnapshot.domains[k].details.map(x=>[x.id,x.source+(x.registrationLag?' · decalaj 4 luni · extras '+x.registrationLag.snapshot:'')+(!Number.isFinite(x.score)?' · neeligibil':'')+(x.flags?.includes('p')?' · provizoriu':x.flags?.includes('e')?' · estimat':''),x.period,x.value,['insolvencies','bankruptcies'].includes(x.id)?' / 30 zile':'%',x.score]);
 }
 const details=parts.map(([k,v])=>'<article><div class="es-row"><h3>'+labels[k]+'</h3><b>'+fmt(v.score)+'</b></div><table><thead><tr><th>Indicator</th><th>Valoare</th><th>Stres</th></tr></thead><tbody>'+
 rows(k).map(([id,src,t,val,unit,s])=>'<tr><th scope="row">'+esc(names[id]||id)+'<small>'+esc(src)+' · '+esc(date(t))+'</small></th><td>'+fmt(val,2)+(Number.isFinite(val)?unit:'')+'</td><td style="color:'+color(s)+'">'+fmt(s)+bar(s)+'</td></tr>').join('')+
 '</tbody></table><small class="si-note">'+(v.used?'Pondere efectivă '+fmt(100*v.used/used)+'% · Contribuție '+fmt(v.score*v.used/used,2)+' puncte':'Exclus din calcul · acoperire sub 75%')+'</small></article>').join('');
 const deltas=[1,3,6,12].map(m=>{
  const d=new Date(r.asOf);d.setUTCDate(1);d.setUTCMonth(d.getUTCMonth()-m);
  const key=d.toISOString().slice(0,7);
  const ref=r.archive.findLast(x=>x.version===r.version&&x.asOf.startsWith(key));
  return [m,ref];
 });
 const trend=['general',...Object.keys(labels)].map(k=>{
  const get=x=>k==='general'?x.score:x.parts[k]?.score;
  return '<tr><th scope="row">'+(labels[k]||'General')+'</th><td>'+fmt(k==='general'?score:r.parts[k].score)+'</td>'+deltas.map(([,x])=>{
   const v=k==='general'?score:r.parts[k].score;
   if(!x||!Number.isFinite(v)||!Number.isFinite(get(x)))return '<td>—</td>';
   const diff=v-get(x);return '<td>'+(diff>0?'+':'')+fmt(diff)+'</td>';
  }).join('')+'</tr>';
 }).join('');
 const warning=preview?'<aside role="status"><strong>'+esc(note)+'</strong><p>Estimare pe baza celor șapte componente disponibile, cu ponderile ajustate la 100%. Scorul validat și istoricul rămân neschimbate.</p></aside>':globalThis.radarRefreshFailed?'<p role="status">Actualizarea a eșuat. Se afișează ultimul raport validat.</p>':'';
 const top=parts.filter(([,v])=>v.used).sort((a,b)=>b[1].score-a[1].score).slice(0,2);
 // Historical snapshot, independent of the live general index. GitHub run 50174740336.
 const decomposition={"from":"2026-08-31","to":"2026-11-30","change":5.216948645181738,"matched":5.416960080833725,"mix":-0.2000114356519873,"contributions":[{"id":"sales","domain":"property","weight":0.06666666666666667,"start":27.631578947368418,"end":67.08860759493672,"points":2.6304685765045535},{"id":"floor_area","domain":"property","weight":0.06666666666666667,"start":71.02473498233215,"end":94.71830985915493,"points":1.579571658454852},{"id":"industry","domain":"real","weight":0.06666666666666667,"start":82.41042345276874,"end":95.79288025889967,"points":0.8921637870753955},{"id":"permits","domain":"property","weight":0.06666666666666667,"start":86.21908127208481,"end":99.29577464788733,"points":0.8717795583868346},{"id":"robor","domain":"financial","weight":0.08333333333333333,"start":36.02150537634409,"end":41.86666666666667,"points":0.48709677419354824},{"id":"retail","domain":"real","weight":0.06666666666666667,"start":80.78175895765473,"end":82.20064724919094,"points":0.09459255276908038},{"id":"inflation","domain":"households","weight":0.044444444444444446,"start":47.04225352112676,"end":49.022346368715084,"points":0.08800412655948106},{"id":"npl","domain":"financial","weight":0.08333333333333333,"start":32.608695652173914,"end":32.608695652173914,"points":0},{"id":"deficit","domain":"fiscalExternal","weight":0.044444444444444446,"start":90,"end":90,"points":0},{"id":"policy_rate","domain":"financial","weight":0.08333333333333333,"start":57.59717314487632,"end":57.51748251748252,"points":-0.006640885616150172},{"id":"external_balance","domain":"fiscalExternal","weight":0.044444444444444446,"start":75.89285714285714,"end":75.55555555555556,"points":-0.014991181657848074},{"id":"bond_yield","domain":"fiscalExternal","weight":0.044444444444444446,"start":51.953125,"end":50.965250965250966,"points":-0.0439055126555126},{"id":"credit_growth","domain":"financial","weight":0.08333333333333333,"start":51.20967741935484,"end":50,"points":-0.10080645161290332},{"id":"unemployment","domain":"households","weight":0.044444444444444446,"start":42.67605633802817,"end":38.095238095238095,"points":-0.20359192190178105},{"id":"real_wages","domain":"households","weight":0.044444444444444446,"start":90.5982905982906,"end":82.20338983050848,"points":-0.3731067007903164},{"id":"gdp","domain":"real","weight":0.06666666666666667,"start":85.12396694214877,"end":77.8688524590164,"points":-0.48367429887549157}]};
 const signed=n=>(n>0?'+':'')+n.toLocaleString('ro-RO',{minimumFractionDigits:2,maximumFractionDigits:2});
 const impact=decomposition.contributions.map(({id,start,end,points})=>
  '<tr><th scope="row">'+esc(names[id]||id)+'</th><td>'+fmt(start)+'</td><td>'+fmt(end)+'</td><td style="color:'+(points>0?'var(--high)':points<0?'var(--ok)':'inherit')+'"><b>'+signed(points)+'</b></td></tr>').join('');
 const historical='<section id="contributii-ro-2026" style="border-block:1px solid var(--line);margin:24px 0;padding:20px 0">'+
  '<div class="es-meta">ROMÂNIA · ANALIZĂ ISTORICĂ · AUGUST–NOIEMBRIE 2026</div>'+
  '<h2 style="margin-top:8px">Ce a ridicat stresul economic în România?</h2>'+
  '<p>În seria experimentală pentru România, scorul a urcat de la 63,15 la 68,37. Vânzările imobiliare au avut cea mai mare contribuție la creșterea stresului (<b>+2,63 puncte</b>), urmate de suprafața autorizată (+1,58) și industrie (+0,89).</p>'+
  '<div class="es-row"><span>16 indicatori comuni</span><b>'+signed(decomposition.matched)+' puncte</b></div>'+
  '<div class="es-row"><span>Efectul schimbării componenței și ponderilor</span><b>'+signed(decomposition.mix)+' puncte</b></div>'+
  '<div class="es-row" style="border-top:1px solid var(--line);margin-top:8px;padding:8px 0"><strong>Variație totală</strong><strong>'+signed(decomposition.change)+' puncte</strong></div>'+
  '<details><summary style="cursor:pointer">Contribuțiile celor 16 indicatori</summary><p class="es-meta">Primele două valori sunt scoruri de stres pe o scară de la 0 la 100. Semnul plus indică o creștere a stresului. Contribuția în puncte ține cont de ponderea fiecărui indicator.</p>'+
  '<div class="scroll"><table aria-label="Contribuții la variația stresului în România"><thead><tr><th>Indicator</th><th>Aug.</th><th>Nov.</th><th>Puncte</th></tr></thead><tbody>'+impact+'</tbody></table></div>'+
  '<p class="es-meta">Am păstrat indicatorii care au contribuit în fiecare lună din mai până în noiembrie 2026. Acoperirea comună a fost de 75%. Diferența față de variația seriei complete apare separat. Calculele folosesc valori nerotunjite. Cu o întârziere simulată de 30 de zile, acoperirea din septembrie scade la 50%, sub pragul de calcul.</p></details>'+
  '<p class="es-meta">Analiză pe date revizuite la 18.12.2026, separată de indicele general care include piețele internaționale. <a href="https://github.com/atelierolah-droid/economic-radar/actions/runs/50174740336">Raport de calcul</a></p></section>';
 panel.innerHTML=warning+'<section id="scor-v6"><div class="es-head"><div><div class="es-meta">INDICE GENERAL · '+stamp+'</div><h2>Stres economic</h2><span class="es-total" style="color:'+color(score)+'">'+fmt(score)+'</span> / 100 · '+level(score)+'<div class="es-scale"><i style="left:'+score+'%"></i></div><p>Acoperire '+fmt(100*r.general.coverage)+'% · '+parts.filter(([,v])=>v.used).length+' din 8 domenii</p><p>România <b>'+fmt(r.domestic.score)+'</b> · Internațional <b>'+fmt(r.international.score)+'</b></p></div><div><h3>Cele mai ridicate scoruri</h3>'+top.map(([k,v])=>'<p class="es-row">'+labels[k]+' <b>'+fmt(v.score)+'</b></p>').join('')+'<p>Indice experimental. Scorul nu exprimă probabilitatea unei recesiuni.</p><a href="stress-v6.html">Raport și testare retrospectivă →</a></div></div><h3>Variație în puncte</h3><div class="scroll"><table><thead><tr><th>Domeniu</th><th>Actual</th>'+deltas.map(([m,x])=>'<th>'+m+(m===1?' lună':' luni')+(x?'<br>'+date(x.asOf):'')+'</th>').join('')+'</tr></thead><tbody>'+trend+'</tbody></table></div><p class="es-meta">Comparație cu ultimul raport din fiecare lună, pe aceeași versiune. — indică date insuficiente sau un indicator exclus. Zero este o valoare calculată.</p>'+historical+'<h2>Indicatori individuali</h2><p class="es-meta">ONRC · Schimbări de stare între ediții pentru identificatori prezenți în ambele. Echivalentul la 30 de zile folosește intervale întregi însumând cel puțin 90 de zile. Nu confirmă individual data unei hotărâri.</p><div class="si-grid">'+details+'</div><details><summary>Metodologie și limite</summary><p>Percentile istorice orientate spre valori nefavorabile. Pragul de acoperire este 75% la nivel de domeniu și de componentă. Ponderile se ajustează după acoperire. Pentru înmatriculările ONRC fără marcaj de finalizare, așteptăm patru luni calendaristice complete. Verificăm limita de 90 de zile atât pentru extras, cât și pentru timpul trecut după această așteptare. Data afișată indică luna de referință. Acoperirea de 100% înseamnă că toate componentele contribuie, chiar dacă perioadele diferă. Datele pot include valori provizorii și surse secundare. Activele băncilor nu reprezintă pierderi. Piața americană predomină în componenta externă.</p><p>Versiune '+esc(r.version)+' · <a href="stress-archive.json">Arhiva scorurilor</a></p></details></section>';
}
