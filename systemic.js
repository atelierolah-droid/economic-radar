'use strict';
const DAY=86400000;
const names={financial:'Sistem financiar',companies:'Companii',property:'Imobiliare',real:'Economie reală',households:'Populație',fiscalExternal:'Fiscal și extern',markets:'Piețe internaționale',banks:'Bănci SUA'};
const valid=n=>Number.isFinite(n)&&n>=0&&n<=100;
function evidence(p,t){
 let conflict=false;
 const hits=[],seen=new Set(),urls=new Set(),titles=new Set(),regions=new Set(),feeds=new Set();
 const normal=s=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
 const fresh=(d,h)=>Date.parse(d)<=t&&t-Date.parse(d)<=h*3600000;
 const todayYear=String(new Date(t).getUTCFullYear());
 const ok=fresh(p.updated,12);
 for(const a of p.items||[]){
  if(!ok||p.sources?.[a.source]?.ok!==true||!fresh(a.published,72)||!['romania','international'].includes(a.region)||!/^https:\/\//i.test(a.url)||typeof a.title!=='string')continue;
  const s=normal(a.title.replace(/\s+[-–|]\s+[^–|-]+$/,''));
  feeds.add(a.region);
  if(/\b(criza (bancara |financiara |economica )?sistemica|systemic (banking |financial |economic )?crisis)\b/.test(s)&&/\b(nu exista|nu a intrat|nu este|nu se confrunta|nu suntem|dezminte|infirma|no systemic|not facing|is not in|has not entered|denies|rules out)\b/.test(s))conflict=true;
  if(/[?？]/.test(a.title)||/\b(nu|fara|nici|evita\w*|evitat\w*|preveni\w*|posibil\w*|potential\w*|risc\w*|ar|putea|poate|daca|temeri|scenari\w*|simular\w*|test\w*|trecut\w*|incheiat\w*|istoric\w*|fost|depasit\w*|zvon\w*|neaga|fals\w*|no|not|never|isn|won|doesn|without|avoid\w*|prevent\w*|could|may|might|would|if|risk\w*|fear\w*|warn\w*|possible|potential|scenario\w*|simulation\w*|past|history|anniversary|over|ended|denies|false|rumou?rs?|(?:19|20)\d\d)\b/.test(s.replaceAll(todayYear,'')))continue;
  if(!/\b(criza (financiara |bancara |economica )?sistemica|systemic (banking |financial |economic )?crisis)\b/.test(s))continue;
  if(!/\b(romania|romaneasca|global\w*|mondial\w*|worldwide|europe\w*|europa|eurozone|zona euro|ue|eu)\b/.test(s))continue;
  if(!/\b(confirma|declara|anunta|a intrat|a izbucnit|se confrunta|in plina|a inceput|este in|confirms?|declares?|enters?|has entered|is facing|is in|erupts?|has begun|underway)\b/.test(s))continue;
  if(seen.has(a.source)||urls.has(a.url)||titles.has(s))continue;
  seen.add(a.source);urls.add(a.url);titles.add(s);regions.add(a.region);hits.push(a);
 }
 return {hits,conflict,ready:ok&&feeds.size===2,pass:!conflict&&hits.length>=3&&regions.size===2};
}
function assess(x,t){
 const {r,p,clifs,dev,legacy}=x, today=new Date(t).toLocaleDateString('sv-SE',{timeZone:'Europe/Bucharest'});
 const age=d=>(Date.parse(today)-Date.parse(d))/DAY;
 const recent=(d,n)=>age(d)>=0&&age(d)<=n;
 const score=r.general.score;
 const parts=Object.keys(names).map(k=>r.parts[k]);
 const all=parts.every(v=>v&&v.used===v.weight&&v.weight>0&&valid(v.score));
 const last=r.archive.at(-1);
 const good=!x.failed&&!x.provisional&&r.asOf===today&&r.general.coverage===1&&valid(score)&&all&&
  last?.asOf===today&&last.score===score&&last.version===r.version&&last.coverage===1&&
  Math.abs(parts.reduce((a,v)=>a+v.score*v.weight/100,0)-score)<1e-6&&Object.keys(r.errors).length===0;
 const history=new Map(r.archive.filter(a=>a.version===r.version&&recent(a.asOf,2)).map(a=>[a.asOf,a]));
 const persistent=history.size===3&&[...history.values()].every(a=>a.coverage===1&&valid(a.score)&&a.score>=80);
 const rows=Object.values(r.domesticSnapshot.domains).flatMap(d=>d.details);
 const markets=Object.values(r.market.indicators);
 const complete=r.domesticSnapshot.asOf===today&&rows.length===20&&new Set(rows.map(a=>a.id)).size===20&&rows.every(a=>valid(a.score)&&Number.isFinite(a.value)&&recent(a.period,210))&&
 markets.length===12&&Object.entries(r.market.indicators).every(([k,a])=>valid(a.score)&&recent(a.period,k==='STLFSI4'?14:7))&&recent(r.bank.indexDate,14);
 const series=Object.entries(clifs).filter(([k,v])=>/^\d{4}-\d\d$/.test(k)&&Number.isFinite(v)).sort(([a],[b])=>a.localeCompare(b));
 const [month,value]=series.pop()||[];
 const percentile=series.length?100*series.filter(([,v])=>v<=value).length/series.length:null;
 const cOk=!x.clifsFailed&&series.length>=60&&recent(month+'-01',120);
 const ratio=v=>v?.total_dezvoltatori_identificati>0&&[v.insolventa,v.faliment].every(n=>Number.isInteger(n)&&n>=0)?(v.insolventa+v.faliment)/v.total_dezvoltatori_identificati:null;
 const a=dev.at(-1),b=dev.at(-2);
 const dOk=!x.onrcError&&recent(a?.snapshot_date,62)&&recent(b?.snapshot_date,125)&&a.snapshot_date>b.snapshot_date&&[ratio(a),ratio(b)].every(v=>v!==null&&v<=1);
 const news=evidence(p,t);
 const n=parts.filter(v=>valid(v?.score)&&v.score>=70).length;
 const cross=valid(legacy.score)&&legacy.coverage>=75&&legacy.coverage<=100;
 const checks=[
 [good&&complete,score>=80,'Indice validat azi ≥ 80/100, acoperire integrală · '+r.asOf+(x.failed?' · actualizare incompletă':'')],
 [history.size===3,persistent,'Indice ≥ 80 în fiecare dintre ultimele 3 zile, inclusiv azi'],
 [all,n===8,n+'/8 domenii ≥ 70 la ultima validare'],
 [cOk,percentile>=90,'BCE CLIFS · percentila '+(cOk?percentile.toFixed(1):'—')+' din 100, prag 90 · '+(month||'—')],
 [dOk,ratio(a)>ratio(b),'ONRC · ponderea dezvoltatorilor în insolvență sau faliment în creștere față de ediția precedentă'],
 [cross,legacy.score>=70,'Metoda anterioară ≥ 70 · scor '+(valid(legacy.score)?legacy.score.toFixed(1):'—')+', acoperire '+legacy.coverage+'% (minim 75%)'],
 [news.ready,news.pass,'Buletin economic · '+news.hits.length+' surse cu titluri relevante, minim 3 din România și străinătate'+(news.conflict?' · contradicție detectată':'')]
 ];
 const incomplete=checks.some(([ready])=>!ready);
 const q=x.provisional;
 const partial=x.failed===true&&q?.asOf===today&&q.excluded==='FDIC'&&q.coverage===.95&&valid(q.score);
 const current=good&&complete?score:partial?q.score:null;
 const supporting=checks.slice(3,6).filter(([ready,pass])=>ready&&pass).length;
 const immediate=valid(current)&&current>=80&&news.ready&&news.pass&&supporting>=2;
 const sustained=!incomplete&&checks.every(([,pass])=>pass);
 return {monitoring:true,active:sustained||immediate,sustained,immediate,current,supporting,partial,assessed:today,incomplete,checks,hits:news.hits,domains:Object.keys(names).map(k=>[names[k],r.parts[k]?.score]),date:r.asOf};
}
module.exports={assess,evidence};
