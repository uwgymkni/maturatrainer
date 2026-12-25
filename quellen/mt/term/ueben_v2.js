/* ---------- Üben ---------- */
const UEG=[['ws1','Beschreibende Statistik',2.4],['ag3','Vektoren',2.3],['an1','Änderungsmaße',2.1],['an3','Ableitungs- und Stammfunktion',2.0],['ws3','Wahrscheinlichkeitsverteilungen',1.9],['ag2','(Un-)Gleichungen, Gleichungssysteme',1.6],['ws2','Wahrscheinlichkeitsrechnung',1.6],['an4','Summation und Integral',1.5],['fa2','Lineare Funktion',1.3],['fa5','Exponentialfunktion',1.3],['fa4','Polynomfunktion',1.1],['ag4','Trigonometrie',1.1],['ag1','Grundbegriffe der Algebra',1.0],['fa1','Funktionsbegriff',0.8],['fa3','Potenzfunktion',0.7],['fa6','Sinusfunktion',0.7],['an2','Regeln für das Differenzieren',0.4]];
const UE={on:false,term:null,hs:{}};
const ueData=()=>{data.ue=data.ue||{};data.ue.ans=data.ue.ans||{};data.ue.res=data.ue.res||{};return data.ue};
const gkGroup=g=>{const m=String(g||'').match(/^([A-Z]{2}) (\d)/);return m?(m[1]+m[2]).toLowerCase():''};
const gkKey=g=>{const m=String(g||'').match(/^([A-Z]{2}) (\d)\.(\d)/);return m?m[1]+' '+m[2]+'.'+m[3]:''};
const UH=()=>window.UEHILFE||{groups:{},st:{}};
const fq=v=>(+v).toFixed(1).replace('.',',');
let KTX=0;
function ensureKatex(cb){if(window.katex||KTX===2){cb();return}
  if(KTX===1){const w=setInterval(()=>{if(window.katex||KTX===2){clearInterval(w);cb()}},80);return}
  KTX=1;document.head.insertAdjacentHTML('beforeend','<link rel="stylesheet" href="vendor/katex/katex.min.css">');
  const s=document.createElement('script');s.src='vendor/katex/katex.min.js';s.onload=()=>{KTX=2;cb()};s.onerror=()=>{KTX=2;cb()};document.head.appendChild(s)}
const mdk=t=>String(t).split(/(\$[^$]+\$)/).map(p=>{if(p[0]==='$'&&p.length>1){const s=p.slice(1,-1);if(window.katex){try{return katex.renderToString(s,{throwOnError:false})}catch(e){}}return '<span class="b6">'+s+'</span>'}
  return p.replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>').replace(/`([^`]+)`/g,'<code class="ggb">$1</code>')}).join('');
function loadAll(cb){ensureKatex(()=>{let i=0;const nx=()=>{if(i>=AVAIL.length){cb();return}const id=AVAIL[i++];app.innerHTML='<p class="lead" style="padding:56px 0">Aufgaben werden geladen … '+i+' von '+AVAIL.length+'</p>';loadTerm(id,nx)};nx()})}
function uePool(){const P=[];AVAIL.forEach(id=>{const TD=window.TERMDATA[id];if(!TD)return;TD.tasks.forEach(t=>{const its=t.items.map(it=>({id:it.id,k:gkKey(it.gk)}));
  P.push({term:id,nr:t.nr,teil:t.teil,gs:[...new Set(its.map(x=>gkGroup(x.k)).filter(Boolean))],ks:[...new Set(its.map(x=>x.k).filter(Boolean))],its,items:t.items.map(it=>it.id),date:TD.date})})});return P}
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const ueRes=(term,id)=>ueData().res[term+':'+id];
const ueWeakR=r=>r&&(r.p<1||(r.h||0)>=3);
function ueStatI(its){let n=0,ok=0;its.forEach(x=>{const r=ueRes(x.term,x.id);if(r){n++;ok+=r.p}});return {n,ok,all:its.length}}
function ueItems(P,pred){const o=[];P.forEach(t=>t.its.forEach(x=>{if(pred(x.k))o.push({term:t.term,id:x.id})}));return o}
function ueStart(list,title){const U=ueData();U.sess={list:list.map(t=>[t.term,t.nr]),i:0,title};UE.hs={};save(data);location.hash='ueben-run'}
function ueRing(s,size){const r=size/2-3,c=2*Math.PI*r,f=s.n?s.ok/s.n:0;return '<svg class="ue-ring" width="'+size+'" height="'+size+'" viewBox="0 0 '+size+' '+size+'" aria-hidden="true"><circle cx="'+size/2+'" cy="'+size/2+'" r="'+r+'" fill="none" stroke="rgba(201,210,224,.14)" stroke-width="4"/>'+(s.n?'<circle cx="'+size/2+'" cy="'+size/2+'" r="'+r+'" fill="none" stroke="var(--green)" stroke-width="4" stroke-linecap="round" stroke-dasharray="'+(c*f).toFixed(1)+' '+c.toFixed(1)+'" transform="rotate(-90 '+size/2+' '+size/2+')"/>':'')+'</svg>'}
const ueAcc=s=>s.n?Math.round(100*s.ok/s.n)+' %':'–';
function uePick(P,pred,n1){const t1=P.filter(t=>t.teil===1&&t.ks.some(pred)),t2=P.filter(t=>t.teil===2&&t.ks.some(pred));
  const fresh=t=>!t.items.some(id=>ueRes(t.term,id));const s1=shuffle(t1.slice()).sort((a,b)=>fresh(b)-fresh(a));
  return [...s1.slice(0,n1),...shuffle(t2.slice()).slice(0,1)]}
function renderUeben(){const P=uePool(),U=ueData(),H=UH();
  const t1=P.filter(t=>t.teil===1),t2=P.filter(t=>t.teil===2);
  const weak=P.filter(t=>t.items.some(id=>ueWeakR(ueRes(t.term,id))));
  const G=UEG.map(([g,name,f])=>{const its=ueItems(P,k=>gkGroup(k)===g),s=ueStatI(its),acc=(s.ok+1)/(s.n+2);
    const sts=Object.keys(H.st).filter(k=>H.st[k].g===g).map(k=>{const si=ueItems(P,x=>x===k);return {k,t:H.st[k].t,id:H.st[k].id,its:si,s:ueStatI(si),n:P.filter(t=>t.ks.includes(k)).length}});
    return {g,name,f,its,s,pr:f*(1-acc),sts}});
  const rec=G.slice().sort((a,b)=>b.pr-a.pr)[0],rg=H.groups[rec.g]||{};
  const why=rec.s.n?'Bisher '+fmt(rec.s.ok)+' von '+rec.s.n+' geprüften Teilaufgaben richtig. In jeder Matura kommen etwa '+fq(rec.f)+' Aufgaben dazu.':'In jeder Matura kommen etwa '+fq(rec.f)+' Aufgaben dazu, und Sie haben hier noch nichts geprüft.';
  let h='<section style="padding:56px 0 8px"><h1>Üben</h1><p class="lead">Echte Maturaaufgaben ohne Uhr. Wenn es hakt, gibt es Hilfe in Stufen: erst das Werkzeug, dann Tipps, zuletzt den Lösungsweg zum Mitdenken.</p></section>';
  h+='<div class="ue-top"><div class="ue-rec"><span class="ue-tag">Empfehlung für jetzt</span><div class="ue-rech"><span class="b6">'+rec.g.toUpperCase().replace(/(\d)/,' $1')+'</span> '+rec.name+'</div><p>'+why+'</p>'+(rg.m?'<p class="ue-motto">„'+mdk(rg.m)+'“</p>':'')+'<button class="btn pri" data-ue="g:'+rec.g+'">8 Aufgaben starten</button></div>'+
    '<div class="ue-modes"><button class="ue-tile" data-ue="mix"><span class="ue-tag">Mischung</span><span class="ue-h">Wie in der Matura</span><span class="ue-p">12 Teil-1-Aufgaben nach Häufigkeit, dazu eine Teil-2-Aufgabe</span></button>'+
    '<button class="ue-tile" data-ue="weak"'+(weak.length?'':' disabled')+'><span class="ue-tag">Schwachstellen</span><span class="ue-h">'+(weak.length?weak.length+' Aufgaben':'Noch keine')+'</span><span class="ue-p">'+(weak.length?'Nicht ganz richtig oder nur mit Lösungsweg geschafft':'Was Sie falsch prüfen oder nur mit Lösungsweg schaffen, landet hier')+'</span></button>'+
    '<button class="ue-tile" data-ue="t2"><span class="ue-tag">Teil 2</span><span class="ue-h">Eine ganze Aufgabe</span><span class="ue-p">Zufällig aus '+t2.length+' Teil-2-Aufgaben</span></button></div></div>';
  h+='<h2 class="ue-sub">Was in der Matura zählt</h2><p class="ue-note">Aufgaben pro Matura im Teil 1, ausgezählt aus den Terminen 2021 bis 2026. Die ersten acht Gruppen liefern etwa zwei Drittel der Teil-1-Aufgaben. Antippen zeigt die einzelnen Grundkompetenzen.</p><div class="ue-rank">';
  G.forEach((x,i)=>{const code=x.g.toUpperCase().replace(/(\d)/,' $1'),gm=H.groups[x.g]||{};
    if(i===8)h+='<div class="ue-cut"><span>bis hier Kernstoff</span><span>seltener</span></div>';
    h+='<div class="ue-g'+(i<8?' core':'')+'"><button class="ue-gh" aria-expanded="false" data-tg="'+x.g+'"><span class="ue-code">'+code+'</span><span class="ue-nm">'+x.name+'</span><span class="ue-fq" title="etwa '+fq(x.f)+' Aufgaben pro Matura"><b><i style="width:'+(100*x.f/2.4).toFixed(0)+'%"></i></b><em>'+fq(x.f)+'</em></span><span class="ue-ms">'+ueRing(x.s,30)+'<span>'+ueAcc(x.s)+'</span></span><span class="ue-chev" aria-hidden="true"></span></button>'+
      '<div class="ue-gb" id="gb_'+x.g+'" hidden>'+(gm.m?'<p class="ue-motto">„'+mdk(gm.m)+'“</p>':'')+'<div class="ue-sts">'+x.sts.map(st=>'<div class="ue-st"><span class="ue-code">'+st.k+'</span><span class="ue-stt">'+st.t+'</span><span class="ue-stn">'+(st.n?st.n+(st.n===1?' Aufgabe':' Aufgaben'):'keine Aufgabe')+(st.s.n?' · '+ueAcc(st.s)+' richtig':'')+'</span>'+(st.n?'<button class="btn sec sm" data-ue="k:'+st.k+'">Üben</button>':'<span></span>')+'</div>').join('')+'</div>'+
      '<div class="ue-gf"><button class="btn pri sm" data-ue="g:'+x.g+'">Ganze Gruppe üben</button><a class="btn sec sm" href="grundkompetenzen.html#'+x.g+'">Zum Erklärmodul</a></div></div></div>'});
  h+='</div><p style="color:var(--tx3);font-size:13px;margin-top:28px">Aufgaben aus '+AVAIL.length+' Maturaterminen (SRP Mathematik AHS, BMB). <button class="btn sec sm" id="ueReset">Fortschritt löschen</button></p>';
  app.innerHTML=h;window.scrollTo(0,0);
  app.querySelectorAll('[data-tg]').forEach(b=>b.onclick=()=>{const g=b.dataset.tg,bx=$('gb_'+g),o=b.getAttribute('aria-expanded')==='true';b.setAttribute('aria-expanded',!o);bx.hidden=o});
  app.querySelectorAll('[data-ue]').forEach(b=>b.onclick=()=>{const k=b.dataset.ue;
    if(k==='mix'){const tot=UEG.reduce((s,x)=>s+x[2],0),pick=[];const byG={};UEG.forEach(([g])=>byG[g]=shuffle(t1.filter(t=>t.gs.includes(g))));let guard=0;while(pick.length<12&&guard++<500){let r=Math.random()*tot,g=UEG[0][0];for(const x of UEG){r-=x[2];if(r<=0){g=x[0];break}}const c=byG[g].find(t=>!pick.includes(t));if(c)pick.push(c)}ueStart([...pick,shuffle(t2.slice())[0]],'Mischung wie in der Matura')}
    else if(k==='weak')ueStart(shuffle(weak.slice()).slice(0,10),'Schwachstellen');
    else if(k==='t2')ueStart([shuffle(t2.slice())[0]],'Teil 2');
    else if(k.startsWith('k:')){const key=k.slice(2),st=H.st[key];ueStart(uePick(P,x=>x===key,8),key+' '+(st?st.t:''))}
    else{const g=k.slice(2),nm=UEG.find(x=>x[0]===g)[1];ueStart(uePick(P,x=>gkGroup(x)===g,8),nm)}});
  const rb=$('ueReset');let arm=0;rb.onclick=()=>{if(!arm){arm=1;rb.textContent='Wirklich alles löschen?';setTimeout(()=>{arm=0;rb.textContent='Fortschritt löschen'},4000);return}data.ue={};save(data);renderUeben()}}

/* Hilfe in Stufen */
const ueHS=it=>{const k=UE.term+':'+it.id;return UE.hs[k]=UE.hs[k]||{o:0,tried:false}};
function ueRungs(it,task){const R=[];if(task.teil===2&&BR(it))R.push({k:'mb',t:'Angabe lesen',lv:1});const st=UH().st[gkKey(it.gk)];if(st)R.push({k:'wz',t:'Werkzeug',lv:1,st});
  (it.hints||[]).forEach((x,i)=>R.push({k:'tip',t:'Tipp '+(i+1),lv:2,x}));R.push({k:'lw',t:'Lösungsweg',lv:3});return R}
function ueLevel(it,task){const R=ueRungs(it,task),s=ueHS(it);return R.slice(0,s.o).reduce((m,r)=>Math.max(m,r.lv),0)}
function wzHTML(key,st,full){return '<div class="uh wz"><div class="uhh"><span class="uhk">Werkzeug</span><b><span class="b6">'+key+'</span> '+st.t+'</b><a href="grundkompetenzen.html#'+st.id+'">Zur Station</a></div><ul>'+st.k.map(x=>'<li>'+mdk(x)+'</li>').join('')+'</ul>'+(st.f?(full?'<div class="uhf"><b>Typischer Fehler: '+mdk(st.f[0])+'</b><div>'+mdk(st.f[1])+'</div></div>':'<details class="uhf"><summary>Typischer Fehler: '+mdk(st.f[0])+'</summary><div>'+mdk(st.f[1])+'</div></details>'):'')+'</div>'}
function ueTools(it,A,task,tl){const R=ueRungs(it,task),s=ueHS(it),A0=A;tl.classList.add('uet');
  const draw=()=>{tl.innerHTML='<button class="btn pri sm" data-a="check">Prüfen</button><div class="ul"><div class="ull">Hilfe in Stufen</div><ol>'+R.map((r,j)=>'<li class="'+(j<s.o?'on':'')+(r.k==='lw'?' lw':'')+'"><button type="button" data-r="'+j+'" aria-pressed="'+(j<s.o)+'"><i></i>'+r.t+'</button></li>').join('')+'</ol>'+(s.o<R.length?'<button class="btn sec sm ulnx" data-a="nh">'+(s.o===R.length-1?'Lösungsweg zeigen':'Nächste Hilfe')+'</button>':'')+(it.kontext?'<button class="btn sec sm ulnx" data-a="ktx">Was heißt „im Kontext“?</button>':'')+'</div>';
    tl.querySelector('[data-a="check"]').onclick=()=>{s.tried=true;showFb(it,A0)};
    tl.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{const j=+b.dataset.r;if(j<s.o&&j===s.o-1&&R[j].k!=='lw'){s.o=j;show();draw();return}open(j+1)});
    const nb=tl.querySelector('[data-a="nh"]');if(nb)nb.onclick=()=>open(s.o+1);
    const kb=tl.querySelector('[data-a="ktx"]');if(kb)kb.onclick=()=>{s.k=!s.k;show()}};
  const show=()=>{const hb=$('hint_'+it.id);let h=s.k&&it.kontext?'<div class="ktx"><div class="kh">Im Kontext heißt hier</div>'+it.kontext+'</div>':'';R.slice(0,s.o).forEach(r=>{if(r.k==='wz')h+=wzHTML(gkKey(it.gk),r.st);else if(r.k==='tip')h+='<div class="uh tp"><span class="uhk">'+r.t+'</span><div>'+r.x+'</div></div>'});hb.innerHTML=h;
    const mbOn=R.slice(0,s.o).some(r=>r.k==='mb'),mbx=$('mb_'+it.id);if(mbOn&&!mbx.innerHTML)toggleBrille(it);if(!mbOn&&mbx.innerHTML)toggleBrille(it);
    const lwOn=R.slice(0,s.o).some(r=>r.k==='lw');
    if(task.teil===2&&it.walk){const w=$('walk_'+it.id);if(lwOn&&!w.innerHTML)toggleWalk(it);if(!lwOn&&w.innerHTML)toggleWalk(it)}
    else{const b=$('sol_'+it.id);if(lwOn&&!b.innerHTML)toggleSol(it,A0);if(!lwOn&&b.innerHTML)b.innerHTML=''}};
  const open=n=>{const was=s.o;s.o=Math.max(s.o,Math.min(R.length,n));show();draw();if(s.o>was){const last=R[s.o-1];const tgt=last.k==='lw'?($('walk_'+it.id).innerHTML?$('walk_'+it.id):$('sol_'+it.id)):last.k==='mb'?$('mb_'+it.id):$('hint_'+it.id).lastElementChild;if(tgt&&tgt.scrollIntoView)tgt.scrollIntoView({behavior:RM?'auto':'smooth',block:'nearest'})}};
  draw();if(s.o)show()}

function renderUeRun(){const U=ueData(),S=U.sess;if(!S||!S.list.length){location.hash='ueben';return}
  if(S.i>=S.list.length){return renderUeSum()}
  const [term,nr]=S.list[S.i];useTerm(term);UE.on=true;UE.term=term;const task=T.tasks.find(t=>t.nr===nr);U.ans[term]=U.ans[term]||{};
  app.innerHTML='<div class="bar"><a class="btn sec sm" href="#ueben">Übersicht</a><span class="sg" style="font-weight:700;font-size:18px">'+S.title+'</span><span style="flex:1"></span><span class="b6" style="font-size:13px;color:var(--tx3)">Aufgabe '+(S.i+1)+' von '+S.list.length+'</span></div>'+
    '<div class="ue-prog">'+S.list.map((x,i)=>'<i class="'+(i<S.i?'d':i===S.i?'c':'')+'"></i>').join('')+'</div>'+
    '<p class="b6" style="font-size:12px;color:var(--tx3);margin:14px 0 0">aus SRP '+T.date+', Aufgabe '+nr+'</p><div id="taskView"></div><div id="resultBox"></div>'+
    '<div class="pager"><button class="btn sec" id="prev"'+(S.i?'':' disabled')+'>Zurück</button><button class="btn pri" id="next">'+(S.i===S.list.length-1?'Fertig':'Nächste Aufgabe')+'</button></div>';
  renderTask(task,U.ans[term],false,false,false);
  $('prev').onclick=()=>{S.i--;save(data);renderUeRun()};$('next').onclick=()=>{S.i++;save(data);renderUeRun()};window.scrollTo(0,0)}
const UEHL=['ohne Hilfe','mit Werkzeug','mit Tipp','mit Lösungsweg'];
function renderUeSum(){const U=ueData(),S=U.sess,H=UH();UE.on=false;let n=0,ok=0,half=0,bad=0,miss=0;const rep={};
  const rows=S.list.map(([term,nr])=>{const TD=window.TERMDATA[term],t=TD.tasks.find(x=>x.nr===nr);const rs=t.items.map(it=>ueRes(term,it.id));const chk=rs.filter(Boolean);
    n+=chk.length;ok+=chk.reduce((s,r)=>s+r.p,0);chk.forEach(r=>{if(r.p>=1)half+=0;else if(r.p>0)half++;else bad++});miss+=rs.length-chk.length;
    t.items.forEach((it,j)=>{const r=rs[j];if(ueWeakR(r)){const k=gkKey(it.gk);if(H.st[k])rep[k]=(rep[k]||0)+1}});
    const p=chk.length?chk.reduce((s,r)=>s+r.p,0)/t.items.length:null,hl=chk.reduce((m,r)=>Math.max(m,r.h||0),0);
    return '<div class="ue-row"><span class="ue-dot '+(p==null?'':p>=1?'ok':p>0?'half':'no')+'"></span><span style="flex:1">'+t.title+'</span>'+(chk.length?'<span class="ue-hb h'+hl+'">'+UEHL[hl]+'</span>':'<span class="ue-hb">nicht geprüft</span>')+'<span class="b6" style="font-size:12px;color:var(--tx3)">'+TD.date+', Aufgabe '+nr+'</span></div>'}).join('');
  const tot=n+miss,seg=(v,c)=>tot&&v?'<i class="'+c+'" style="flex:'+v+'"></i>':'';
  const okN=n-half-bad,repK=Object.keys(rep).sort((a,b)=>rep[b]-rep[a]).slice(0,3);
  app.innerHTML='<section style="padding:48px 0 8px"><h1>Geschafft</h1><p class="lead">'+(n?fmt(ok)+' von '+n+' geprüften Punkten richtig.':'Sie haben keine Aufgabe geprüft.')+(miss?' '+miss+' Teilaufgaben haben Sie nicht geprüft.':'')+'</p></section>'+
    (tot?'<div class="ue-stack" aria-hidden="true">'+seg(okN,'ok')+seg(half,'half')+seg(bad,'no')+seg(miss,'mi')+'</div><div class="ue-leg"><span><i class="ok"></i>richtig '+okN+'</span><span><i class="half"></i>halb '+half+'</span><span><i class="no"></i>falsch '+bad+'</span><span><i class="mi"></i>nicht geprüft '+miss+'</span></div>':'')+
    '<div class="ue-list">'+rows+'</div>'+
    (repK.length?'<h2 class="ue-sub">Das lohnt sich noch einmal</h2><p class="ue-note">Hier hat es gehakt oder ging nur mit dem Lösungsweg.</p><div class="ue-rep">'+repK.map(k=>wzHTML(k,H.st[k],true)).join('')+'</div>':'')+
    '<div class="pager"><a class="btn sec" href="#ueben">Zur Übersicht</a><button class="btn pri" id="again">Gleiche Aufgaben nochmal</button></div>';
  $('again').onclick=()=>{S.i=0;UE.hs={};save(data);renderUeRun()};window.scrollTo(0,0)}

