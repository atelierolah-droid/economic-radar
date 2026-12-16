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
 const stamp=date(r.asOf),meta=level(score)+' · '+stamp+(globalThis.radarRefreshFailed?' · Actualizare eșuată':'');
 const card=document.querySelector('a[href="#stres-economic"]');
 card.querySelector('.value').textContent=fmt(score)+' / 100';
 card.querySelector('small').textContent=meta;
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
 const warning=globalThis.radarRefreshFailed?'<p role="status">Actualizarea a eșuat. Se afișează ultimul raport validat.</p>':'';
 const top=parts.filter(([,v])=>v.used).sort((a,b)=>b[1].score-a[1].score).slice(0,2);
 panel.innerHTML=warning+'<section id="scor-v6"><div class="es-head"><div><div class="es-meta">INDICE GENERAL · '+stamp+'</div><h2>Stres economic</h2><span class="es-total" style="color:'+color(score)+'">'+fmt(score)+'</span> / 100 · '+level(score)+'<div class="es-scale"><i style="left:'+score+'%"></i></div><p>Acoperire '+fmt(100*r.general.coverage)+'% · '+parts.filter(([,v])=>v.used).length+' din 8 domenii</p><p>România <b>'+fmt(r.domestic.score)+'</b> · Internațional <b>'+fmt(r.international.score)+'</b></p></div><div><h3>Cele mai ridicate scoruri</h3>'+top.map(([k,v])=>'<p class="es-row">'+labels[k]+' <b>'+fmt(v.score)+'</b></p>').join('')+'<p>Indice experimental. Scorul nu exprimă probabilitatea unei recesiuni.</p><a href="stress-v6.html">Raport și testare retrospectivă →</a></div></div><h3>Variație în puncte</h3><div class="scroll"><table><thead><tr><th>Domeniu</th><th>Actual</th>'+deltas.map(([m,x])=>'<th>'+m+(m===1?' lună':' luni')+(x?'<br>'+date(x.asOf):'')+'</th>').join('')+'</tr></thead><tbody>'+trend+'</tbody></table></div><p class="es-meta">Comparație cu ultimul raport din fiecare lună, pe aceeași versiune. — indică date insuficiente sau un indicator exclus. Zero este o valoare calculată.</p><h2>Indicatori individuali</h2><p class="es-meta">ONRC · Schimbări de stare între ediții pentru identificatori prezenți în ambele. Echivalentul la 30 de zile folosește intervale întregi însumând cel puțin 90 de zile. Nu confirmă individual data unei hotărâri.</p><div class="si-grid">'+details+'</div><details><summary>Metodologie și limite</summary><p>Percentile istorice orientate spre valori nefavorabile. Pragul de acoperire este 75% la nivel de domeniu și de componentă. Ponderile se ajustează după acoperire. Pentru înmatriculările ONRC fără marcaj de finalizare, așteptăm patru luni calendaristice complete. Verificăm limita de 90 de zile atât pentru extras, cât și pentru timpul trecut după această așteptare. Data afișată indică luna de referință. Acoperirea de 100% înseamnă că toate componentele contribuie, chiar dacă perioadele diferă. Datele pot include valori provizorii și surse secundare. Activele băncilor nu reprezintă pierderi. Piața americană predomină în componenta externă.</p><p>Versiune '+esc(r.version)+' · <a href="stress-archive.json">Arhiva scorurilor</a></p></details></section>';
}
