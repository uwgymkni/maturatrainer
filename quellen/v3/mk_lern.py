#!/usr/bin/env python3
"""lern3.js aus v4/lern.js: Übersicht, Gebiet, Station (ein Bildschirm, eine Sache), Landung und Check-in neu; Wochenplan, Sicherung, Leitfragen bleiben."""
import re
s=open('/home/claude/mt/v4/lern.js',encoding='utf-8').read()
def cut(a,b,neu):
    global s
    i=s.index(a);j=s.index(b,i+len(a)) if b else len(s);s=s[:i]+neu+s[j:]
def one(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:70],s.count(a));s=s.replace(a,b)
one("/* Maturatrainer Version 2, Lernen im Flug-Design:","/* Maturatrainer Version 3, Lernen:")
one("const C=window.CORE,M=window.MT2,","const C=window.CORE,M=window.MT2,V=window.V3,")
cut("const head=cur=>","\n\n/* ---------- Übersicht","const head=()=>V.kopf('lernen',data);\ndata.v3=data.v3||{};\n/* Karte erst laden, wenn sie gebraucht wird */\nlet KL=null;const karte=()=>KL||(KL=new Promise((ok,no)=>{if(window.KARTE){ok(KARTE);return}const e=document.createElement('script');e.src='v3/karte.js';e.onload=()=>ok(KARTE);e.onerror=no;document.head.appendChild(e)}));\nlet KA=null;const weg=()=>{if(KA){KA.ende();KA=null}};\nconst ort=gk=>{const i=M.KERN.indexOf(gk);return i<0?null:V.STADT[i]};")
over=r'''/* ---------- Übersicht: Kernroute, Teil 2 und alle Gebiete ---------- */
function tile(g,nx){const s=M.slug(g.code),dn=M.done(data,g);
  return '<a class="gf'+(nx&&nx.s===s?' nx':'')+(dn>=g.tot?' all':'')+'" href="'+LERN+'#'+s+'" style="--n:'+g.n+';--k:'+g.tot+'">'+pic(s)+'<span class="gn">'+(TN[g.code]||g.name)+'</span><span class="gh2" hidden>rund '+per(g)+' pro Matura</span><span class="pt" role="img" aria-label="'+dn+' von '+g.tot+' Stationen geschafft">'+Array.from({length:g.tot},(_,i)=>'<i'+(i<dn?' class="on"':'')+'></i>').join('')+'</span></a>'}
function columns(nx){return '<div class="gs">'+AREAS.map(a=>'<section class="gc"><h3><b>'+ANAME[a]+'</b><small>'+ARANGE[a]+'</small></h3><div class="gt">'+M.G.filter(g=>g.a===a).sort((x,y)=>y.n-x.n).map(g=>tile(g,nx)).join('')+'</div></section>').join('')+'</div>'}
function overview(zu){document.title='Lernen · Maturatrainer';ST=null;const nx=M.next(data),k=kern(),t2=M.all().filter(x=>x.g===M.T2);
  const halt=(x,i,name)=>{const d=!!data.gk[x.gk],n=nx&&nx.s.gk===x.gk;return '<li><a href="#'+x.s+'-'+x.i+'" class="'+(d?'dn':'')+(n?' nx':'')+'" aria-label="'+(name?name+': ':'')+x.t+(d?', geschafft':'')+'"><span class="lp" aria-hidden="true"></span><span class="ho">'+(name||'Anflug '+i)+'</span><strong>'+x.t+'</strong><small>'+(x.g===M.T2?'Teil 2':x.gk+', '+(oft(x).replace('kam ','').replace(' in 17 Terminen','')))+'</small></a></li>'};
  app.innerHTML='<div class="wrap">'+head()+'<section class="kr"><header><div><h1>Kernroute</h1><p>Diese '+KN+' Stationen bringen rund zwei Drittel der Aufgaben von Teil 1. Jede schaltet eine Stadt ein.</p></div>'+
    (nx?'<a class="btn pri big" href="#'+nx.s.s+'-'+nx.n+'"><span>'+(k?'Weiter':'Los')+': '+nx.s.t+'</span>'+I.right+'</a>':'<a class="btn pri big" href="probematura.html"><span>Zur Probematura</span>'+I.right+'</a>')+'</header>'+
    '<ol class="halte">'+M.KERN.map((gk,i)=>halt(M.find(gk),i+1,V.STADT[i])).join('')+'</ol>'+
    '<h2>Anflug auf Wien: Muster für Teil 2</h2><ol class="halte t2">'+t2.map((x,i)=>halt(x,i+1)).join('')+'</ol>'+
    '<p class="links"><a href="#checkin">Check-in: Was kann ich schon?</a><a href="#plan">Wochenplan bis zur Matura</a><a href="#sichern">Stand sichern</a></p></section>'+
    '<section class="ovh" id="gebiete"><h2>Alle Gebiete</h2><p>Alle 72 Grundkompetenzen. Je höher ein Feld, desto öfter kommt das Gebiet. Was hier über die Kernroute hinausgeht, macht Licht bei den Nachbarn.</p></section>'+columns(nextOf())+'</div>';
  if(zu){const e=document.getElementById(zu);if(e){e.scrollIntoView();return}}window.scrollTo(0,0)}

'''
cut("/* ---------- Übersicht","/* ---------- Wochenplan ---------- */",over)
s=s.replace("head(1)","head()")
one("function planSeite(){ST=null;","function planSeite(){weg();ST=null;")
# Gebiet
geb=r'''function gebiet(slug){load(slug,()=>{const G=GKDATA[slug],g=gOf(slug),W=(window.GKW||{})[slug]||{};document.title=G.title+' · Maturatrainer';ST=null;
  const L=G.stations,first=L.findIndex(s=>!data.gk[s.gk]),at=first<0?0:first,dn=M.done(data,g),fw=(L[at].blocks.find(b=>b.t==='widget'&&!b.heft)||L.flatMap(s=>s.blocks).find(b=>b.t==='widget'&&!b.heft)||{}).id;
  app.innerHTML='<div class="wrap">'+head()+'<section class="gh3"><div class="gh3-t"><a class="back" href="#">'+I.left+'<span>Alle Stationen</span></a><h1>'+G.title+'</h1><p class="intro">'+md(G.intro||'')+'</p>'+
    '<a class="btn pri big" href="#'+slug+'-'+(at+1)+'"><span>'+(dn>=L.length?'Noch einmal: ':dn?'Weiter: ':'Los: ')+L[at].title+'</span>'+I.right+'</a>'+
    '<p class="links"><a href="#'+slug+'-s">Spickzettel</a>'+(g===M.T2?'<a href="probematura.html#ueben-t2">Eine ganze Teil-2-Aufgabe üben</a>':'<a href="heft-'+slug+'.pdf" download>Lernheft als PDF</a><a href="probematura.html#ueben">Üben</a>')+'</p></div>'+(fw&&W[fw]?'<div class="gh3-f"><div class="fig"></div><div class="ctlw" hidden></div></div>':'')+'</section>'+
    '<ol class="sts3">'+L.map((s,i)=>{const d=!!data.gk[s.gk],x=M.find(s.gk),o=ort(s.gk);return '<li><a href="#'+slug+'-'+(i+1)+'" class="'+(d?'dn':'')+(i===at&&!d?' nx':'')+'"><span class="lp" aria-hidden="true"></span><strong>'+s.title+'</strong><span class="z">'+md(s.ziel||'')+'</span><small>'+(o?'<b>'+o+'</b>, ':'')+(g===M.T2?'':x?oft(x)+', ':'')+(d?'geschafft':x?'rund '+x.m+' Minuten':'')+'</small></a></li>'}).join('')+'</ol></div>';
  const fg=app.querySelector('.gh3-f .fig');if(fg){W[fw](fg,app.querySelector('.gh3-f .ctlw'),G);fit(fg)}window.scrollTo(0,0)})}
'''
cut("const same=(a,b)=>","function spick(slug)",geb)
# Abbildung
fit=r'''/* ---------- Abbildung so groß wie möglich: links Auftrag und Bedienung, rechts das Bild; sehr breite Bilder über die ganze Breite ---------- */
function grow(fig){const on=!!fig.closest('.scn-main');fig.querySelectorAll('svg text:not([transform])').forEach(t=>{let o=t.dataset.g;if(o===undefined){o=t.getAttribute('font-size');if(!o||isNaN(+o))return;t.dataset.g=o}t.setAttribute('font-size',(on?+o*(fig.__k||1):+o).toFixed(2))})}
function fit(fig){if(!fig.__mo){fig.__mo=new MutationObserver(()=>grow(fig));fig.__mo.observe(fig,{childList:true,subtree:true})}fit0(fig);grow(fig)}
function fit0(fig){const sv=fig.querySelector('svg');if(!sv){const m=fig.closest('.scn-main');if(!m||m.className.includes('hoch'))return;const t=fig.querySelector('canvas')?'':' textual',c=m.querySelector('.ctlw');m.className='scn-main side v3'+t;if(matchMedia('(max-width:900px),(orientation:portrait)').matches)m.className+=' hoch';else if(c.scrollHeight>c.clientHeight+4)m.className+=' mix';return}if(!sv.viewBox||!sv.viewBox.baseVal.width)return;const vw=sv.viewBox.baseVal.width,vh=sv.viewBox.baseVal.height,r=vw/vh;fig.style.setProperty('--r',r.toFixed(3));
  const m=fig.closest('.scn-main');if(!m)return;const key=r.toFixed(2)+'|'+innerWidth+'x'+innerHeight;if(fig.__fit===key)return;fig.__fit=key;
  const mass=()=>{const b=fig.getBoundingClientRect();return Math.min(b.width/vw,b.height/vh)},cw=m.querySelector('.ctlw');
  if(matchMedia('(max-width:900px),(orientation:portrait)').matches)m.className='scn-main side v3 hoch';
  else{let best='',bs=-1;['','mix','breit'].forEach(c=>{m.className='scn-main side v3 '+c;const eng=c==='breit'?0:Math.max(0,(c?0:cw.scrollHeight-cw.clientHeight),m.scrollHeight-m.clientHeight),k=mass(),v=k*(eng>120?.3:eng>4?.5:1)*(c===''?1.08:c==='mix'?1.03:1)*(fig.__best===c?1.1:1);if(v>bs){bs=v;best=c}});fig.__best=best;m.className='scn-main side v3 '+best}
  /* Beschriftungen auf dem Schirm mindestens etwa 13,5 px */
  const g=[...sv.querySelectorAll('text:not([transform])')].map(t=>+(t.dataset.g||t.getAttribute('font-size'))).filter(x=>x>4).sort((a,b)=>a-b),mn=g.length?g[Math.floor(g.length*.1)]:12;fig.__k=Math.max(.9,Math.min(1.42,13.5/(mn*mass())))}

'''
cut("/* ---------- Abbildung so groß wie möglich","/* ---------- Auftrag auf der Bühne",fit)
one("box.innerHTML=head+'<p class=\"auf-q\">'+(solved?","requestAnimationFrame(()=>{const c=fig.closest('.scn-main'),w=c&&c.querySelector('.ctlw');if(w&&!/hoch|mix|breit/.test(c.className)&&w.scrollHeight>w.clientHeight+6){fig.__fit=null;fit(fig)}});fig.closest('.scn').classList.remove('frage');box.innerHTML=head+'<p class=\"auf-q\">'+(solved?")
one("if(ask){box.innerHTML=head+","if(ask){fig.closest('.scn').classList.add('frage');box.innerHTML=head+")
one("""'</p><div class="auf-t">'+v[1].map((o,k)=>""",r"""'</p><div class="auf-t'+(v[1].every(o=>String(o).replace(/\\[a-zA-Z]+|[${}]/g,'').length<5)?' kurz':'')+'">'+v[1].map((o,k)=>""")
one("tp=+b.dataset.tp;render();","tp=+b.dataset.tp;render();fig.__fit=null;fit(fig);")
one("i++;solved=false;tp=null;data.au[key]=i;save();render();","i++;solved=false;tp=null;data.au[key]=i;save();render();if(V[i]){fig.__fit=null;fit(fig)}")
one("box.className='auf done';","box.className='auf done';fig.closest('.scn').classList.remove('frage');")
one("Probieren Sie ruhig weiter. Darunter wartet der Merkstoff.","Probieren Sie ruhig weiter, oder gehen Sie zum Nächsten.")
# Station
stat=r'''/* ---------- Station: ein Bildschirm, eine Sache ---------- */
let ST=null;
const ART={bild:'Ausprobieren',merke:'Merke',kurz:'Merke',falle:'Denkfalle',weg:'Vorgerechnet',zuord:'Zuordnen',check:'Aufgabe',kontext:'Im Kontext',text:'Lesen',land:'Landung'};
/* Flüge im Simulator, die zu einer Station passen */
const SIMF={'AN 3.3':['knueppel','Der Steuerknüppel'],'AG 3.3':['wind','Seitenwind'],'AG 3.5':['wind','Seitenwind'],'AN 4.3':['tank','Reicht der Sprit?'],'AN 4.2':['tank','Reicht der Sprit?'],'FA 5.5':['chips','Das Chipspackerl'],'FA 5.4':['chips','Das Chipspackerl'],'WS 3.2':['voll','Überbucht'],'WS 3.1':['voll','Überbucht']};
/* Seiten einer Station: je Abbildung und je Baustein eine, am Schluss die Landung */
function seiten(s){const P=[],has=s.blocks.some(b=>b.t==='widget'&&!b.heft);let j=-1,fi=0,vor=[];const mk=(b,k)=>{const x={t:b.t,b,k,j:Math.max(0,j)};if(b.t==='falle')x.fi=fi++;return x};
  s.blocks.forEach((b,k)=>{if(b.heft)return;if(b.t==='widget'){j++;P.push({t:'bild',b,k,j});if(vor.length){vor.forEach(x=>{x.j=0});P.push(...vor);vor=[]}}else if(has&&j<0)vor.push(mk(b,k));else P.push(mk(b,k))});
  if(!s.blocks.some(b=>b.t==='merke'&&!b.heft)&&s.kurz){const i=P.findIndex(x=>x.t==='bild');P.splice(i<0?0:i+1,0,{t:'kurz',j:0})}
  P.push({t:'land',j:Math.max(0,j)});return P}
const cn=(s,k)=>s.blocks[k].nr!=null?s.blocks[k].nr:s.blocks.slice(0,k).filter(b=>b.t==='check').length;
const pkey=(T,i)=>T.s.gk+'.'+i;
const mfx=f=>{const P=f.split(/\\q?quad(?![a-zA-Z])/),bal=p=>(p.match(/\{/g)||[]).length===(p.match(/\}/g)||[]).length;return P.length>1&&P.every(bal)?P.map(p=>'<span class="mfp">'+tex('\\displaystyle '+p)+'</span>').join(' '):tex('\\displaystyle '+f)};
function station(slug,n,wo){load(slug,()=>{const G=GKDATA[slug],W=(window.GKW||{})[slug]||{},s=G.stations[n-1];if(!s){gebiet(slug);return}
  const g=gOf(slug),P=seiten(s);ST={G,W,slug,n,s,P,k:0,g,hoeheVor:V.hoehe(data).h,lageVor:V.lage(data)};document.title=s.title+' · '+G.title;data.v2.last=slug+'-'+n;save();
  app.innerHTML='<div class="frame v3f"><header class="lbar3"><a class="back" href="#'+slug+'" aria-label="Zurück zum Gebiet '+G.title+'">'+I.left+'<span>'+G.title+'</span></a><div class="ttl"><strong>'+s.title+'</strong></div>'+BEAM+'<nav class="strecke" aria-label="Seiten dieser Station"></nav></header><main class="body3"></main><footer class="fuss"><button type="button" class="btn" data-z>'+I.left+'<span>Zurück</span></button><p class="fuss-t"></p><button type="button" class="btn pri big" data-vor></button></footer></div>';
  let k=0;if(wo){if(wo.p!=null)k=wo.p;else if(wo.a){const i=P.findIndex(x=>x.t==='check'&&x.j>=(wo.j||0));k=i<0?P.findIndex(x=>x.t==='check'):i}else if(wo.j){k=P.findIndex(x=>x.t==='bild'&&x.j===wo.j)}}
  show(Math.max(0,k))})}
const gemacht=(T,i)=>{const x=T.P[i];return x.t==='check'?AUFG.versucht(T.s.gk+':'+cn(T.s,x.k)):x.t==='land'?!!data.gk[T.s.gk]:!!data.sd[pkey(T,i)]};
function done1(i){const T=ST;if(!data.sd[pkey(T,i)]){data.sd[pkey(T,i)]=1;save()}bars()}
/* Eine Station ist geschafft, sobald eine Aufgabe ernsthaft versucht wurde (auch falsch) */
/* Beschriftungen der Leiste, die aneinanderstoßen: die aktuelle bleibt, die andere weicht */
function luft(){let r=-1e9,vor=null;app.querySelectorAll('.strecke button').forEach(b=>{const e=b.querySelector('span');if(!e.textContent)return;const q=e.getBoundingClientRect();if(q.left<r+8){if(b.classList.contains('cur')&&vor)vor.style.visibility='hidden';else{e.style.visibility='hidden';return}}r=q.right;vor=e})}
function tried(){const T=ST,neu=!data.gk[T.s.gk];data.gk[T.s.gk]=true;if(neu){T.neu=true;if(T.g!==M.T2)M.rep.start(data,T.s.gk);if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});karte().catch(()=>{})}save();bars()}
function bars(){const T=ST,N=T.P.length,k=T.k,x=T.P[k],nx=T.P[k+1],nach=T.P.filter((y,i)=>i<k&&y.t===x.t).length,von=T.P.filter(y=>y.t===x.t).length;
  app.querySelector('.strecke').innerHTML='<span class="linie"><i style="width:'+(k/(N-1)*100).toFixed(1)+'%"></i></span>'+T.P.map((y,i)=>'<button type="button" data-p="'+i+'" class="'+(i===k?'cur':'')+(gemacht(T,i)?' ok':'')+(y.t==='check'?' ma':'')+(y.t==='land'?' la':'')+'" style="left:'+(i/(N-1)*100).toFixed(2)+'%"'+(i===k?' aria-current="step"':'')+' aria-label="'+ART[y.t]+', Seite '+(i+1)+' von '+N+'"><i>'+(i===k?V.FLUG:'')+'</i><span>'+(i===k||i===0||T.P[i-1].t!==y.t?ART[y.t]:'')+'</span></button>').join('');luft();
  const z=app.querySelector('.fuss [data-z]'),w=app.querySelector('.fuss [data-vor]'),t=app.querySelector('.fuss-t');z.disabled=!k;
  if(x.t==='land'){w.hidden=true;t.textContent='';return}w.hidden=false;
  const fert=gemacht(T,k)||(x.t!=='bild'&&x.t!=='check'&&x.t!=='falle'),auff=x.t==='bild'&&T.W.auf&&T.W.auf[x.b.id];
  w.classList.toggle('pri',fert);w.innerHTML='<span>'+(nx.t==='land'?(data.gk[T.s.gk]?'Landen':'Zur Landung'):'Weiter: '+(nx.t==='bild'?'Nächste Abbildung':nx.t===x.t?(nx.t==='check'?'Nächste Aufgabe':'Noch eine '+ART[nx.t]):ART[nx.t]))+'</span>'+I.right;
  t.textContent=x.t==='bild'?(auff?'':'Probieren Sie die Abbildung aus.'):x.t==='check'?(gemacht(T,k)?'':'Ein ernsthafter Versuch genügt.')+(von>1?' Aufgabe '+(nach+1)+' von '+von:''):x.t==='falle'&&!fert?'':von>1?(nach+1)+' von '+von:''}
function seite(T,x,id){const b=x.b;
  if(x.t==='kurz')return '<section class="blatt merke"><h2>Merke</h2><ul class="kz">'+T.s.kurz.map(z=>'<li>'+md(z)+'</li>').join('')+'</ul></section>';
  if(x.t==='merke')return '<section class="blatt merke"><h2>'+(b.title?md(b.title):'Merke')+'</h2><div class="mrows n'+b.rows.length+'">'+b.rows.map(r=>'<div class="mr"><span class="mn">'+md(r[0])+'</span>'+(r[1]?'<span class="mf">'+mfx(r[1])+'</span>':'')+(r[2]||r[3]?'<span class="md">'+md(r[2])+(r[3]?' <i>'+md(r[3])+'</i>':'')+'</span>':'')+'</div>').join('')+'</div>'+(b.foot?'<p class="mft">'+md(b.foot)+'</p>':'')+'</section>';
  if(x.t==='falle'){const cl=(CLAIMS[T.s.gk]||[])[x.fi];return '<section class="blatt falle" data-fi="'+x.fi+'"><p class="fr">'+(cl?'Stimmt das?':'Wo steckt hier die Falle?')+'</p><blockquote>'+md(cl?cl[0]:b.title)+'</blockquote><div class="yn">'+(cl?'<button type="button" class="btn big" data-xyn="1">Stimmt</button><button type="button" class="btn big" data-xyn="0">Stimmt nicht</button>':'<button type="button" class="btn big" data-xyn="x">Auflösen</button>')+'</div><div class="sol" hidden><p class="verdict"></p>'+(cl?'<h3>'+md(b.title)+'</h3>':'')+b.p.map(p=>'<p>'+md(p)+'</p>').join('')+'</div></section>'}
  if(x.t==='check')return '<section class="blatt check">'+AUFG.html(b,id)+'</section>';
  return '<section class="blatt '+x.t+'">'+(x.t==='zuord'?'<h2>Zuordnen</h2>':'')+C.block(b,id).replace(/Vorgerechnet: /,'')+'</section>'}
function show(k){weg();const T=ST;T.k=k=Math.max(0,Math.min(T.P.length-1,k));const x=T.P[k],b=x.b,body=app.querySelector('.body3'),id=T.slug+'-'+(T.n-1)+'-'+x.k,fr=app.querySelector('.frame');
  history.replaceState(null,'','#'+T.slug+'-'+T.n+(k?'.'+k:''));fr.dataset.art=x.t;body.className='body3 '+x.t;window.scrollTo(0,0);
  if(x.t==='land'){landung(body);bars();return}
  if(x.t==='bild'){const lq=LQ[T.slug+':'+b.id],q=(lq||[b.ctx||T.s.title])[0],sub=lq&&b.ctx?b.ctx:(!b.ctx?T.s.ziel:''),vo=k===0&&M.VOR[T.s.gk],vx=vo&&!data.gk[vo]&&M.find(vo);
    body.innerHTML='<section class="scn"><div class="scn-main side v3"><div class="lk"><header class="fk"><h2>'+md(q)+'</h2>'+(sub?'<p>'+md(sub)+'</p>':'')+(vx?'<p class="vor">Vorher hilfreich: <a href="#'+vx.s+'-'+vx.i+'">'+vx.t+'</a></p>':'')+'</header><div class="auf" aria-live="polite"></div><div class="ctlw"></div></div><div class="fig"></div></div></section>';
    const fg=body.querySelector('.fig'),bx=body.querySelector('.auf'),ctl=body.querySelector('.ctlw');if(T.W[b.id])T.W[b.id](fg,ctl,T.G);fit(fg);
    
    const dm=ctl.querySelector('.lnk.demo');if(dm){dm.className='xplain';dm.innerHTML='<i>'+PLAY+'</i>'+dm.textContent;body.querySelector('.fk').appendChild(dm)}
    fg.addEventListener('pointerdown',()=>fg.classList.add('touched'));
    if(T.W.auf&&T.W.auf[b.id])auf(fg,T.W.auf[b.id],T.slug+':'+b.id,bx,ok=>{if(ok)done1(k)});else{bx.remove();new MutationObserver(()=>fit(fg)).observe(fg,{childList:true})}
    fg.__fit=null;fit(fg)}
  else{body.innerHTML=seite(T,x,id);const el=document.getElementById('b-'+id);if(el){if(x.t==='weg')C.wegInit(el);if(x.t==='zuord')C.zuordInit(b,el);if(x.t==='check')AUFG.init(b,el,T.W,{key:T.s.gk+':'+cn(T.s,x.k),hash:T.slug+'-'+T.n+'-'+(x.j+1)+'-a',name:T.s.gk+' '+T.s.title,onTry:tried})}
    if(x.t!=='check'&&x.t!=='falle'&&!data.sd[pkey(T,k)]){data.sd[pkey(T,k)]=1;save()}}
  bars()}

/* ---------- Landung: das Licht geht an ---------- */
function landung(box){const T=ST,s=T.s,da=!!data.gk[s.gk],ki=M.KERN.indexOf(s.gk),t2=T.g===M.T2,L=V.lage(data),A=T.lageVor;
  if(!da){const i=T.P.findIndex(x=>x.t==='check');box.innerHTML='<section class="blatt warte"><h2>Die Landeerlaubnis fehlt noch</h2><p>Ein ernsthafter Versuch bei einer Aufgabe genügt, auch wenn er falsch ist. Was noch nicht stimmt, kommt in „Üben“ wieder.</p><button type="button" class="btn pri big" data-p="'+i+'">Zur Aufgabe</button></section>';return}
  const neu=!!T.neu,h=V.hoehe(data).h,plus=h-T.hoeheVor,ne=nextOf(),nk=ne&&M.all().find(y=>y.s===ne.s&&y.i===ne.n),x=M.find(s.gk)||{},off=T.P.map((y,i)=>y.t==='check'&&!gemacht(T,i)?i:-1).filter(i=>i>=0),dn=M.done(data,M.T2),stadt=ki>=0?V.STADT[ki]:t2?'Wien':null;
  const mehr=t2?['ueben-t2','Eine ganze Teil-2-Aufgabe üben']:['ueben-'+T.slug+'-'+T.n,x.p>=5?'5 weitere Aufgaben dazu':'5 Aufgaben aus dem Gebiet'];
  const titel=ki>=0?stadt+' leuchtet':t2?(dn>=5?'Ganz Wien leuchtet':'Wien leuchtet zu '+['','einem Fünftel','zwei Fünfteln','drei Fünfteln','vier Fünfteln'][dn]):'Licht bei den Nachbarn',spr=ki>=0?V.SPRUCH[ki]:t2?(dn>=5?V.SPRUCH[22]:'Der Anflug läuft. Noch '+(5-dn)+(5-dn===1?' Muster':' Muster')+' bis zur Landebahn.'):'„'+s.title+'“ gehört nicht zur Kernroute'+(x.n?', bringt aber Höhe.':' und kam seit 2021 nicht vor. Jetzt können Sie es trotzdem.');
  box.innerHTML='<section class="landung'+(neu?' neu':'')+'"><div class="kt" id="lk"></div><div class="ld"><h2>'+titel+'</h2><p class="spr">'+spr+'</p><p class="hoe">Flughöhe <b data-h>'+M.nf(neu?T.hoeheVor:h)+'</b> von 36 Punkten'+(neu&&plus>.04?'<em>+'+M.nf(plus)+'</em>':'')+'<span>'+(V.kraft(data,s.gk)<.6?'Die Station zählt erst halb. Ist eine Abschlussaufgabe ohne Blick in die Lösung richtig, zählt sie doppelt.':h<17?'Über den Wolken ist man ab 17.':'Sie sind über den Wolken.')+'</span></p><div class="ld-b">'+(nk?'<a class="btn pri big" href="#'+nk.s+'-'+nk.i+'"><span>'+(ort(nk.gk)?'Weiter nach '+ort(nk.gk)+': ':'Weiter: ')+nk.t+'</span>'+I.right+'</a>':'<a class="btn pri big" href="probematura.html"><span>Zur Probematura</span>'+I.right+'</a>')+'<a class="btn big" href="probematura.html#'+mehr[0]+'">'+mehr[1]+'</a></div><p class="links"><a href="index.html">Zur Karte</a>'+(SIMF[s.gk]?'<a href="simulator.html#'+SIMF[s.gk][0]+'">Dazu im Simulator: '+SIMF[s.gk][1]+'</a>':'')+(off.length?'<button type="button" class="lnk" data-p="'+off[0]+'">'+(off.length===1?'Eine Aufgabe ist noch offen':off.length+' Aufgaben sind noch offen')+'</button>':'')+'<button type="button" class="lnk" data-xundo>Station zurücksetzen</button><a href="mailto:'+V.MAIL+'?subject='+encodeURIComponent('Maturatrainer: Fehler in '+s.gk+' '+s.title)+'">Fehler melden</a></p></div></section>';
  T.neu=false;const host=document.getElementById('lk'),ruhig=matchMedia('(prefers-reduced-motion: reduce)').matches;
  karte().then(()=>{if(!host.isConnected)return;KA=KARTE.create(host,{rand:innerWidth>innerHeight?{l:.05,r:.05,t:.03,b:.41}:{l:.03,r:.03,t:.12,b:.5},neigung:innerWidth>innerHeight?50:58,onReady(k){if(!neu)return;
      const zi=ki>=0?ki:22,von=ki>=0?Math.max(0,ki-.62):Math.max(0,A.pos),ziel=ki>=0?ki:t2?22:A.pos;
      const an=()=>{k.zeige({on:L.on,wien:L.wien,aus:L.aus});zaehle()};
      if(ruhig){an();return}if(ki>0||t2&&A.pos<22)k.fliege(von,ziel,2600,an,.55);else setTimeout(an,700)}});
    if(neu)KA.zeige({on:A.on,wien:A.wien,aus:A.aus,cur:ki>=0?ki:t2?22:A.cur,pos:ki>=0?Math.max(0,ki-.62):A.pos},true);else KA.zeige(Object.assign({},L,{cur:ki>=0?ki:t2?22:L.cur,pos:ki>=0?ki:t2?22:L.pos}),true)}).catch(()=>{});
  function zaehle(){const e=box.querySelector('[data-h]');if(!e)return;box.querySelector('.landung').classList.add('an');const t0=performance.now(),a=T.hoeheVor;const f=t=>{const u=Math.min(1,(t-t0)/900);e.textContent=M.nf(a+(h-a)*(1-Math.pow(1-u,3)));if(u<1&&e.isConnected)requestAnimationFrame(f);else T.hoeheVor=h};requestAnimationFrame(f)}
  data.v3.karte={on:L.on,wien:L.wien,aus:L.aus,pos:ki>=0?ki:L.pos,n:L.on.filter(Boolean).length};save()}

/* ---------- Check-in: eine echte Aufgabe je Kernstation. Was richtig ist, gilt als geschafft. ---------- */
function checkin(){if(!app.querySelector('.ci-k'))weg();ST=null;const Z=data.v3,offen=M.KERN.filter(k=>!data.gk[k]);document.title='Check-in · Maturatrainer';
  if(Z.checkin==null){app.innerHTML='<div class="wrap">'+head()+'<section class="blatt ci"><h1>Check-in</h1><p>Zu jeder der '+KN+' Kernstationen kommt eine Aufgabe, die meisten aus echten Terminen. Was Sie richtig lösen, gilt vorerst als geschafft: Die Stadt leuchtet sofort, und nach einer Woche kommt zur Kontrolle eine neue Aufgabe dazu.</p><ul class="kz"><li>Ein Versuch pro Aufgabe. „Weiß ich nicht“ ist eine gute Antwort und spart Zeit.</li><li>Rund 25 Minuten. Sie können jederzeit aufhören und später weitermachen.</li><li>GeoGebra oder Taschenrechner sind erlaubt, wie bei der Matura.</li></ul><div class="ld-b"><button type="button" class="btn pri big" data-ci="0">Check-in beginnen'+I.right+'</button><a class="btn big" href="#'+M.find(M.KERN[0]).s+'-1">Lieber gleich losfliegen</a></div></section></div>';
    app.querySelector('[data-ci]').onclick=()=>{Z.checkin=0;save();checkin()};window.scrollTo(0,0);return}
  let i=Z.checkin;while(i<KN&&data.gk[M.KERN[i]])i++;
  if(i>=KN){weg();Z.checkinFertig=1;Z.checkin=KN;save();const n=KN-offen.length,nx=M.next(data);app.innerHTML='<div class="frame v3f"><main class="body3 land"><section class="landung an"><div class="kt" id="lk"></div><div class="ld"><h2>Check-in fertig</h2><p class="spr">'+n+' von '+KN+' Städten leuchten. '+(n===KN?'Bleibt nur noch Wien.':'Der Rest liegt auf Ihrer Route.')+'</p><p class="hoe">Flughöhe <b>'+M.nf(V.hoehe(data).h)+'</b> von 36 Punkten</p><div class="ld-b">'+(nx?'<a class="btn pri big" href="#'+nx.s.s+'-'+nx.n+'"><span>'+(ort(nx.s.gk)?'Nächstes Ziel '+ort(nx.s.gk)+': ':'Weiter: ')+nx.s.t+'</span>'+I.right+'</a>':'')+'<a class="btn big" href="index.html">Zur Karte</a><button type="button" class="lnk" data-neu>Check-in wiederholen</button></div></div></section></main></div>';
    app.querySelector('[data-neu]').onclick=()=>{Z.checkin=0;save();checkin()};karte().then(()=>{const h=document.getElementById('lk');if(!h)return;KA=KARTE.create(h,{rand:{l:.05,r:.05,t:.1,b:.36},neigung:50});KA.zeige(V.lage(data),true)});return}
  Z.checkin=i;save();const gk=M.KERN[i],x=M.find(gk);
  load(x.s,()=>{const G=GKDATA[x.s],s=G.stations[x.i-1],W=(window.GKW||{})[x.s]||{},C1=s.blocks.map((b,k)=>[b,k]).filter(y=>y[0].t==='check'),p=C1.find(y=>/SRP/.test(y[0].src)&&(y[0].mc||y[0].zu||y[0].lu))||C1.find(y=>y[0].kind!=='open')||C1[0],b=p[0],key=gk+':'+cn(s,p[1]);
    const kopie=JSON.stringify([data.ue&&data.ue.res||{},data.wv||{},data.ca[key]||null]);if(data.ca[key])delete data.ca[key];
    if(!app.querySelector('.ci-k')){app.innerHTML='<div class="frame v3f cif"><header class="lbar3"><a class="back" href="index.html">'+I.left+'<span>Unterbrechen</span></a><div class="ttl"><strong>Check-in</strong></div><span class="ci-n"></span></header><div class="kt ci-k" id="ck"></div><main class="body3 check"></main><footer class="fuss"><button type="button" class="btn big" data-wn>Weiß ich nicht</button><p class="fuss-t" aria-live="polite"></p><button type="button" class="btn pri big" data-cw hidden>Weiter'+I.right+'</button></footer></div>';
      karte().then(()=>{const h=document.getElementById('ck');if(!h)return;KA=KARTE.create(h,{rand:{l:.12,r:.12,t:.04,b:.04},neigung:52,onPick:null});KA.zeige({on:V.lage(data).on,wien:0,aus:0,cur:i,pos:i},true)}).catch(()=>{})}
    else if(KA)KA.zeige({on:V.lage(data).on,cur:i,pos:i});
    app.querySelector('.ci-n').textContent=(i+1)+' von '+KN;const bd=app.querySelector('.body3'),wn=app.querySelector('[data-wn]'),cw=app.querySelector('[data-cw]'),t=app.querySelector('.fuss-t'),id='ci-'+i;wn.hidden=false;cw.hidden=true;t.textContent=V.STADT[i]+': '+x.t;
    bd.innerHTML='<section class="blatt check">'+AUFG.html(b,id)+'</section>';const el=document.getElementById('b-'+id),sol=el.querySelector('[data-a="sol"]'),lk=el.querySelector('.src a');if(sol)sol.hidden=true;if(lk)lk.remove();window.scrollTo(0,0);
    const naechste=()=>{Z.checkin=i+1;save();checkin()};
    AUFG.init(b,el,W,{key,hash:x.s+'-'+x.i+'-1-a',name:gk+' '+x.t,onTry:sc=>{const gut=sc>=1;el.querySelector('[data-a="chk"]').disabled=true;wn.hidden=true;cw.hidden=false;
      if(gut){data.gk[gk]=true;M.rep.start(data,gk);if(KA)KA.licht(i,1);t.innerHTML='<b class="tr">Sitzt.</b> '+V.STADT[i]+' leuchtet.'}else{const o=JSON.parse(kopie);if(data.ue)data.ue.res=o[0];data.wv=o[1];if(o[2])data.ca[key]=o[2];else delete data.ca[key];el.querySelectorAll('.fn').forEach(f=>f.remove());t.textContent='Noch nicht. '+V.STADT[i]+' bleibt auf der Route.'}save();cw.onclick=naechste;cw.focus({preventScroll:true})}});
    wn.onclick=naechste})}

/* Nur die Knöpfe der Station selbst. Abbildungen haben eigene Knöpfe, zum Teil mit denselben Attributen (data-z, data-p):
   Bis 25.12.2026 hat ein Tipp auf eine Zahl in AG 1.1 deshalb die Seite neu geladen. */
app.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!ST||b.closest('.scn,.paper'))return;const T=ST,D=b.dataset;
  if(D.p!=null)show(+D.p);
  else if(D.z!=null)show(T.k-1);
  else if(D.vor!=null){const x=T.P[T.k];if(x.t==='bild'&&!(T.W.auf&&T.W.auf[x.b.id])||x.t==='falle')done1(T.k);show(T.k+1)}
  else if(D.xyn!=null){const sec=b.closest('.falle'),cl=(CLAIMS[T.s.gk]||[])[+sec.dataset.fi],v=sec.querySelector('.verdict');if(cl){const right=(D.xyn==='1')===cl[1];v.className='verdict '+(right?'ok':'no');v.innerHTML='<b>'+(right?'Richtig.':'Leider nein.')+'</b> Die Behauptung '+(cl[1]?'stimmt.':'stimmt nicht.');sec.querySelectorAll('[data-xyn]').forEach(y=>{y.disabled=true;y.classList.toggle('pick',y===b);y.classList.toggle('true',(y.dataset.xyn==='1')===cl[1])})}else{v.remove();b.hidden=true}
    sec.querySelector('.sol').hidden=false;done1(T.k)}
  else if(D.xundo!=null){delete data.gk[T.s.gk];if(data.gz)delete data.gz[T.s.gk];T.P.forEach((_,i)=>{delete data.sd[pkey(T,i)]});Object.keys(data.ca).forEach(k=>{if(k.indexOf(T.s.gk+':')===0)delete data.ca[k]});save();T.hoeheVor=V.hoehe(data).h;T.lageVor=V.lage(data);show(0)}});
document.addEventListener('keydown',e=>{if(!ST||e.altKey||e.ctrlKey||e.metaKey)return;const t=e.target.tagName;if(t==='INPUT'||t==='TEXTAREA'||t==='SELECT')return;if(e.key==='ArrowRight'&&ST.k<ST.P.length-1)show(ST.k+1);else if(e.key==='ArrowLeft'&&ST.k)show(ST.k-1)});
function go(){const h=location.hash.slice(1);let m;weg();
  if(h==='plan'||h==='sichern'){planSeite();if(h==='sichern'){const e=document.getElementById('sichern');if(e)e.scrollIntoView()}return}if(h==='checkin'){checkin();return}
  if((m=h.match(/^([a-z]{1,2}\d)-(\d+)(?:\.(\d+)|(?:-(\d+))?(-a)?)$/))&&gOf(m[1]))station(m[1],+m[2],m[3]!=null?{p:+m[3]}:{j:m[4]?+m[4]-1:0,a:!!m[5]});
  else if((m=h.match(/^([a-z]{1,2}\d)-s$/))&&gOf(m[1]))spick(m[1]);
  else if(gOf(h))gebiet(h);else overview(h==='gebiete'?h:'')}
'''
cut("/* ---------- Station: Schritte als Szenen","/* Griffe lassen sich in alle Richtungen",stat)
s=re.sub(r'(\d\.\d*[1-9])0+(?=[\/*)])',r'\1',s)
one("d:(data.plan||{}).ziel||''}","d:(data.plan||{}).ziel||'',s:data.sim||{}}")
one("function ergaenze(o){","function ergaenze(o){Object.keys(o.s||{}).forEach(k=>{if(/^[a-z]+$/.test(k)){data.sim=data.sim||{};data.sim[k]=Math.max(data.sim[k]||0,Math.min(9,+o.s[k]||0))}});")
# Wochenplan (25.12.2026): Die Lernphase endet an einem festen Tag (rund 45 % der Zeit), danach wechseln Probematura und Fehlerwoche ab.
one("pm=Math.min(3,Math.floor(n/3)),l=Math.max(1,n-pm);","alt=Math.min(3,Math.floor(n/3));if(!P.le||P.le.z!==P.ziel){P.le={z:P.ziel,d:iso(plus(m,7*(n<9?n-alt:Math.max(6,Math.round(n*.45)))))};save()}\n  const lw=Math.round((new Date(P.le.d+'T12:00')-m)/(7*TAG)),l=Math.max(1,lw>=1?Math.min(lw,n):n-alt),pm=Math.max(0,n-l);")
one("key=iso(m)+P.ziel+(P.alles?1:0);","key=iso(m)+P.ziel+(P.alles?1:0)+'b';")
one("""Array.from({length:p.pm},(_,i)=>'<li class="pm"><time>'+sp(p.n-p.pm+i)+'</time><span><a href="probematura.html">Probematura im Ernstfall</a>, danach die Fehler üben</span><em>4,5 h</em></li>').join('')""","""Array.from({length:p.pm},(_,i)=>p.pm>3&&i%2?'<li class="pm ue"><time>'+sp(p.n-p.pm+i)+'</time><span><a href="probematura.html#ueben">Fehler aus der Probematura üben</a>, dazu Zusatz-Stationen</span><em>rund 1 h</em></li>':'<li class="pm"><time>'+sp(p.n-p.pm+i)+'</time><span><a href="probematura.html">Probematura im Ernstfall</a>'+(p.pm>3&&i<p.pm-1?'':', danach die Fehler üben')+'</span><em>4,5 h</em></li>').join('')""")
# Sicherung: merken, wann zuletzt gesichert wurde (die Startseite erinnert daran)
one("function sichernInit(){const B=app.querySelector('.sich'),","function sichernInit(){const gesichert=()=>{data.v3=data.v3||{};data.v3.sich={t:Date.now(),n:Object.keys(data.gk).filter(k=>data.gk[k]).length};save()},B=app.querySelector('.sich'),")
one("const ok=()=>{m('aus').textContent='Kopiert.","const ok=()=>{gesichert();m('aus').textContent='Kopiert.")
one("a.download='maturatrainer-stand-'+iso(new Date())+'.txt';a.click();","a.download='maturatrainer-stand-'+iso(new Date())+'.txt';a.click();gesichert();")
one("und ab und zu den Code sichern. Mit dem Code","und ab und zu den Code sichern. Am Home-Bildschirm beginnt der Trainer leer: Kopieren Sie vorher hier den Code und lesen Sie ihn dort ein. Mit dem Code")
s,n=re.subn(r"const BEAM='[^\n]*';\n","const BEAM=V.KNOPF;\n",s);assert n==1
open('src/lern3.js','w',encoding='utf-8').write(s)
