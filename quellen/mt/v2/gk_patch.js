/*@@OVERVIEW*/
function overview(){CUR=null;document.title='Lernen · Maturatrainer Mathematik';
  app.innerHTML='<section class="hero"><h1>Lernen</h1><p>17 Gebiete, 72 kurze Stationen. Jede Station beginnt mit Ausprobieren, fasst dann das Wichtigste zusammen und endet mit einer echten Matura-Aufgabe. Ganz oben steht, was am öftesten kommt.</p></section>'+MT2.tiles(data,'');window.scrollTo(0,0)}

/*@@RENDERGROUP*/
let CUR=null;
document.addEventListener('keydown',e=>{if(!CUR||e.altKey||e.ctrlKey||e.metaKey)return;const t=e.target.tagName;if(t==='INPUT'||t==='TEXTAREA'||t==='SELECT')return;if(e.key==='ArrowRight')CUR.step(1);else if(e.key==='ArrowLeft')CUR.step(-1)});
function renderGroup(G,st){const W=(window.GKW||{})[G.slug]||{},N=G.stations.length,gm=MT2.G.find(g=>MT2.slug(g.code)===G.slug);
  const KIND={widget:'Ausprobieren',merke:'Merken',falle:'Achtung, Falle',weg:'Vorgerechnet',zuord:'Zuordnen',check:'Matura-Aufgabe',text:'Erklärung',final:'Abschluss'};
  const tick=on=>'<span class="tick'+(on?' on':'')+'">'+(on?MT2.icon.check:'')+'</span>';
  const side='<aside><a class="back" href="#">'+MT2.icon.left+'Alle Gebiete</a><div class="gh"><span class="code">'+G.code+'</span><strong>'+G.title+'</strong></div>'+
    '<details class="snav"><summary><span id="snavlab"></span></summary><ul class="slist">'+G.stations.map((s,i)=>'<li><a href="#'+G.slug+'-'+(i+1)+'" data-st="'+(i+1)+'">'+tick(data.gk[s.gk])+'<span>'+s.title+'</span></a></li>').join('')+
    '<li><a href="#'+G.slug+'-'+(N+1)+'" data-st="'+(N+1)+'"><span class="tick" style="border-style:dashed"></span><span>Spickzettel</span></a></li></ul>'+
    '<div class="pdfs"><div class="h">Lieber auf Papier? Das Lernheft zum Gebiet:</div><a href="heft-'+G.slug+'.pdf" download>PDF zum Lesen und Drucken</a><a href="heft-'+G.slug+'-animiert.pdf" download>PDF mit Animationen<small>läuft in Acrobat Reader am Computer</small></a></div>'+
    '<details class="katd"><summary>Worum es in diesem Gebiet geht</summary><p style="font-size:15px;color:var(--tx2)">'+md(G.intro)+'</p></details></details></aside>';
  const stHtml=G.stations.map((s,i)=>{const parts=[];let cur=null,pre='';
    s.blocks.forEach((b,k)=>{if(b.heft)return;const h=block(b,G.slug+'-'+i+'-'+k);if(!h)return;const kind=b.t==='kontext'?'falle':b.t;
      if(kind==='text'){pre+=h;return}
      if(cur&&(kind==='falle'||(kind==='check'&&cur.kind==='check'))){cur.html+=pre+h;pre='';return}
      cur={kind,html:pre+h};pre='';parts.push(cur)});
    if(pre)parts.push({kind:'text',html:pre});
    parts.push({kind:'final',html:'<div>'+(s.kurz?'<h3 class="fin-h">Das Wichtigste in Kürze</h3><ul class="fin-l">'+s.kurz.map(k=>'<li>'+md(k)+'</li>').join('')+'</ul>':'')+'<div class="reward" data-rw="'+i+'"></div><div class="extra">'+
      (s.aufgaben?'<details class="mehr"><summary>Mehr Aufgaben zum Üben ('+s.aufgaben.length+')</summary>'+s.aufgaben.map((a,k)=>'<div class="paper ueb"><div class="src"><span>Aufgabe '+(i+1)+'.'+(k+1)+'</span></div><p style="margin:8px 0 0">'+md(a.q)+'</p><div class="ctl"><button type="button" class="btn sec" data-ueb style="color:var(--ink);border-color:rgba(31,42,68,.3)">Lösung zeigen</button></div><div class="ans" hidden>'+md(a.a)+'</div></div>').join('')+'</details>':'')+
      '<details class="katd"><summary>So steht es im Grundkompetenzkatalog</summary><p class="kat" style="margin-top:8px">„'+md(s.katalog)+'“</p></details></div></div>'});
    return '<article class="station" id="st-'+(i+1)+'" data-n="'+(i+1)+'" hidden><h2>'+s.title+'</h2><p class="lead2">'+md(s.ziel)+'</p>'+
      '<nav class="stepbar" aria-label="Schritte dieser Station">'+parts.map((p,k)=>'<button type="button" data-go="'+k+'" aria-label="Schritt '+(k+1)+': '+KIND[p.kind]+'"></button>').join('')+'</nav><p class="steplab" aria-live="polite"></p>'+
      parts.map((p,k)=>'<section class="step" data-kind="'+p.kind+'" data-lab="'+KIND[p.kind]+'" hidden>'+p.html+'</section>').join('')+
      '<div class="stepnav"><button type="button" class="btn sec" data-prev>'+MT2.icon.left+'Zurück</button><button type="button" class="btn pri" data-next>Weiter</button></div></article>'}).join('');
  const spick='<article class="station" id="st-'+(N+1)+'" data-n="'+(N+1)+'" hidden><h2>Spickzettel</h2><p class="lead2">Alle Formeln dieses Gebiets auf einen Blick.</p><div style="overflow-x:auto;margin-top:18px"><table class="spick"><thead><tr>'+(G.spickkopf||['Maß','Formel','Frage','Einheit']).map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+G.spick.map(r=>'<tr><td><b>'+r[0]+'</b></td><td class="f">'+tex('\\displaystyle '+r[1])+'</td><td>'+md(r[2])+'</td><td style="color:var(--tx3)">'+md(r[3])+'</td></tr>').join('')+'</tbody></table></div></article>';
  app.innerHTML='<div class="layout">'+side+'<main>'+stHtml+spick+'</main></div>';
  const root=app.firstElementChild,S={};let now=1;
  /* Abbildungen und Bausteine beleben */
  G.stations.forEach((s,i)=>s.blocks.forEach((b,k)=>{const id=G.slug+'-'+i+'-'+k,el=$('b-'+id);if(!el)return;
    if(b.t==='widget'&&W[b.id]){const fg=el.querySelector('.fig');W[b.id](fg,el.querySelector('.ctlw'),G);if(W.auf&&W.auf[b.id]){auf(fg,W.auf[b.id],G.slug+':'+b.id);const cp=el.querySelector('.cap');if(cp)cp.hidden=true}else fg.addEventListener('pointerdown',()=>fg.classList.add('touched'))}
    if(b.t==='zuord')zuordInit(b,el);if(b.t==='check')checkInit(b,el,W);if(b.t==='weg')wegInit(el)}));
  const stEl=n=>$('st-'+n);
  const solved=step=>{const k=step.dataset.kind;
    if(k==='widget')return [...step.querySelectorAll('.fig')].filter(f=>f.__au).every(f=>f.__auDone);
    if(k==='check'||k==='zuord')return [...step.querySelectorAll('.fb')].some(f=>f.classList.contains('ok')||f.querySelector('.ans,.vv.ok,.vv.half'));
    return true};
  const syncNext=el=>{const step=el.querySelector(':scope>.step:not([hidden])'),nx=el.querySelector('[data-next]');if(!step||!nx)return;const ok=solved(step);nx.className='btn '+(ok?'pri':'sec');nx.innerHTML=(ok?'Weiter':'Überspringen')+MT2.icon.right};
  function showStep(n,k,scroll){const el=stEl(n),steps=[...el.querySelectorAll(':scope>.step')];if(!steps.length)return;k=Math.max(0,Math.min(steps.length-1,k));S[n]=k;el.dataset.step=k;
    steps.forEach((x,j)=>{x.hidden=j!==k});
    el.querySelectorAll('.stepbar button').forEach((b,j)=>{b.className=j===k?'cur':j<k?'seen':'';if(j===k)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')});
    el.querySelector('.steplab').innerHTML='Schritt '+(k+1)+' von '+steps.length+': <b>'+steps[k].dataset.lab+'</b>';
    el.querySelector('[data-prev]').disabled=k===0;el.querySelector('[data-next]').hidden=k===steps.length-1;
    if(steps[k].dataset.kind==='final')reward(n,null);syncNext(el);
    if(scroll)window.scrollTo(0,el.querySelector('.stepbar').getBoundingClientRect().top+scrollY-10)}
  const syncTicks=()=>root.querySelectorAll('.slist a').forEach(a=>{const s=G.stations[a.dataset.st-1];if(!s)return;const t=a.querySelector('.tick'),on=!!data.gk[s.gk];t.className='tick'+(on?' on':'');t.innerHTML=on?MT2.icon.check:''});
  function nextTarget(n){if(n<N)return {href:'#'+G.slug+'-'+(n+1),title:G.stations[n].title};
    const nx=MT2.next({gk:data.gk});if(nx)return {href:'#'+MT2.slug(nx.g.code)+'-'+nx.n,title:nx.g===gm?nx.s.t:nx.g.name};
    return {href:'probematura.html#ueben',title:'Üben mit echten Matura-Aufgaben'}}
  function reward(n,prev){const s=G.stations[n-1],box=root.querySelector('[data-rw="'+(n-1)+'"]');if(!box)return;
    if(!data.gk[s.gk]){box.innerHTML='<button type="button" class="btn pri" data-done="'+n+'">'+MT2.icon.check+'Station abschließen</button><p class="rw-hint">Schließen Sie ab, wenn die Matura-Aufgabe geklappt hat. Jede abgeschlossene Station lässt ein Stück der Matura-Leiste aufleuchten.</p>';return}
    const cov=MT2.cover(data),full=MT2.done(data,gm)>=gm.tot,t=nextTarget(n),P=['Sitzt.','Punktlandung.','Sauber gelandet.','Abgehakt.'];
    box.innerHTML='<div class="rw'+(prev?' in':'')+'"><span class="badge">'+MT2.icon.check+'</span><div class="rw-t"><strong>'+(full?'Gebiet komplett.':P[(n-1)%4])+'</strong><span>'+(full?G.title+' bringt im Schnitt '+MT2.nf(gm.n/17)+' Aufgaben pro Matura. ':'')+'Stoff für '+MT2.nf(cov)+' von 24 Aufgaben durch.</span></div></div>'+MT2.strip(data,{base:'',hl:G.code,mini:true,from:prev})+
      '<div class="rw-nav"><a class="btn pri" href="'+t.href+'">Weiter mit: '+t.title+MT2.icon.right+'</a><button type="button" class="btn sec" data-again="'+n+'">Noch einmal von vorn</button><button type="button" class="lnk" data-undo="'+n+'">Abschluss zurücknehmen</button></div>';
    if(prev)MT2.run(box)}
  function showStation(n,step){n=Math.max(1,Math.min(N+1,n||1));now=n;root.querySelectorAll('.station').forEach(x=>{x.hidden=x.id!=='st-'+n});
    root.querySelectorAll('.slist a').forEach(a=>a.classList.toggle('cur',+a.dataset.st===n));
    $('snavlab').textContent=n<=N?'Station '+n+' von '+N+': '+G.stations[n-1].title:'Spickzettel';
    root.querySelector('.snav').open=window.matchMedia('(min-width:901px)').matches;
    if(n<=N){showStep(n,step!=null?step:(S[n]||0),false);data.v2=data.v2||{};data.v2.last=G.slug+'-'+n;save(data)}
    const h='#'+G.slug+'-'+n;if(location.hash!==h)history.replaceState(null,'',h);
    document.title=(n<=N?G.stations[n-1].title:'Spickzettel')+' · '+G.title+' · Maturatrainer';window.scrollTo(0,0)}
  root.addEventListener('click',e=>{const b=e.target.closest('button,a');if(!b)return;const stn=b.closest('.station'),n=stn?+stn.dataset.n:0;
    if(b.dataset.next!=null)showStep(n,S[n]+1,true);
    else if(b.dataset.prev!=null)showStep(n,S[n]-1,true);
    else if(b.dataset.go!=null)showStep(n,+b.dataset.go,false);
    else if(b.dataset.done){const prev=Object.assign({},data.gk);data.gk[G.stations[n-1].gk]=true;save(data);reward(n,prev);syncTicks()}
    else if(b.dataset.undo){delete data.gk[G.stations[n-1].gk];save(data);reward(n,null);syncTicks()}
    else if(b.dataset.again)showStep(n,0,true);
    else if(b.dataset.ueb!=null){const a=b.closest('.paper').querySelector('.ans');a.hidden=!a.hidden;b.textContent=a.hidden?'Lösung zeigen':'Lösung ausblenden'}
    if(stn)setTimeout(()=>syncNext(stn),0)});
  root.addEventListener('aufdone',e=>{const stn=e.target.closest('.station');if(stn)syncNext(stn)});
  const firstOpen=()=>{const i=G.stations.findIndex(s=>!data.gk[s.gk]);return i<0?1:i+1};
  CUR={slug:G.slug,show:n=>showStation(n!=null?n:firstOpen()),step:d=>{if(now<=N)showStep(now,(S[now]||0)+d,true)}};
  showStation(st?+st:firstOpen())}

