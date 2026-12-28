/* Zusätze für alle Seiten: helle Ansicht, Beamer und GeoGebra auf Knopfdruck. */
(function(){
const OK=!/claude|anthropic/.test(location.hostname);
const get=k=>{try{return sessionStorage.getItem(k)}catch(e){return null}},put=(k,v)=>{try{sessionStorage.setItem(k,v)}catch(e){}};
/* Hell: bleibt gemerkt. Beamer: große Schrift auf hellem Grund, gilt bis das Fenster geschlossen wird. Beim Laden setzt der Kopf jeder Seite beides. */
const root=document.documentElement,hell=()=>root.classList.contains('hell'),merk=()=>{try{return localStorage.getItem('mt.hell')==='1'}catch(e){return false}},
mark=()=>{const tc=document.querySelector('meta[name=theme-color]');if(tc)tc.content=hell()?'#F2F6FF':'#050912';document.querySelectorAll('[data-beamer]').forEach(b=>b.setAttribute('aria-pressed',root.classList.contains('beamer')));document.querySelectorAll('[data-hell]').forEach(b=>{b.setAttribute('aria-label',hell()?'Dunkle Ansicht einschalten':'Helle Ansicht einschalten');b.title=hell()?'Dunkle Ansicht':'Helle Ansicht'});
  /* antippbar sind nur Befehle mit Zahlen, nicht Muster wie Länge(a) oder Löse(f''(t)=0) */
  if(OK)document.querySelectorAll('code.ggb:not([data-c])').forEach(c=>{c.dataset.c='';if(/\(.*\d.*\)/.test(c.textContent)&&!/['…]|\bt1\b|\bT\)|\{f/.test(c.textContent)){c.classList.add('run');c.tabIndex=0;c.setAttribute('role','button')}})};
document.addEventListener('click',e=>{if(!e.target.closest)return;const b=e.target.closest('[data-beamer]');if(b){const on=root.classList.toggle('beamer');put('mt.beamer',on?'1':'0');put('mt.hell',on?'1':'');root.classList.toggle('hell',on||merk());mark();window.dispatchEvent(new Event('resize'));return}
  if(e.target.closest('[data-hell]')){const on=root.classList.toggle('hell');put('mt.hell','');try{localStorage.setItem('mt.hell',on?'1':'0');/* gilt auch für die Klassen und die Startseite */localStorage.setItem('om-theme',on?'light':'dark')}catch(x){}mark();window.dispatchEvent(new Event('resize'));return}
  const c=e.target.closest('code.ggb.run');if(c&&OK){e.preventDefault();open(c.textContent)}});
/* GeoGebra: wird erst beim Antippen eines Befehls von geogebra.org geladen. In der Claude-Vorschau sind fremde Server gesperrt. */
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches&&e.target.matches('code.ggb.run'))open(e.target.textContent)});
let api=null,box=null,weg=false,nr=0;const WEG='GeoGebra ist gerade nicht erreichbar. Der Befehl funktioniert auch in der GeoGebra-App.';
/* Die Gewinnfunktion aus FA 4.3 ist im Befehl nur als G(x) genannt */
const DEF=c=>c.replace(/−/g,'-').replace(/G\(x\)/g,'(-0.0001x^3+0.2x^2-75x-10000)');
/* Das Rechenmodul (CAS) lädt etwas später als GeoGebra selbst: bei einer Fehlermeldung ein paarmal neu versuchen */
function run(cmd,rest){const o=box.querySelector('.gg-o'),n=++nr;if(!api){o.textContent=weg?WEG:'GeoGebra wird geladen …';return}
  let r='';try{r=String(api.evalCommandCAS('Numeric('+DEF(cmd)+',7)')||'')}catch(e){}
  const bad=!r||r==='?'||/sorry|wrong|error|fehler|leider/i.test(r)||r.replace(/\s/g,'')===('Numeric('+DEF(cmd)+',7)').replace(/\s/g,'');
  if(bad&&rest>0){o.textContent='GeoGebra rechnet …';setTimeout(()=>{if(n===nr)run(cmd,rest-1)},800);return}
  o.textContent=bad?'Diesen Befehl kann GeoGebra so nicht auswerten. Prüfen Sie Klammern und Beistriche oder setzen Sie Zahlen ein.':'= '+r}
function open(cmd){if(!box){box=document.createElement('div');box.className='gg';box.setAttribute('role','dialog');box.setAttribute('aria-label','GeoGebra');
    box.innerHTML='<div class="gg-h"><b>GeoGebra</b><input class="inp gg-i" aria-label="Befehl" autocapitalize="off" autocomplete="off" spellcheck="false"><button type="button" class="btn pri" data-gr>Ausführen</button><button type="button" class="btn" data-gx>Schließen</button></div><p class="gg-o" aria-live="polite"></p><p class="gg-n">Ändern Sie ruhig die Zahlen. Gerechnet wird mit GeoGebra (geogebra.org).</p><div class="gg-a" aria-hidden="true"><div id="ggbox"></div></div>';
    document.body.appendChild(box);box.querySelector('[data-gx]').onclick=()=>{box.hidden=true};box.querySelector('[data-gr]').onclick=()=>run(box.querySelector('.gg-i').value,3);
    box.querySelector('.gg-i').addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter')run(e.target.value,3)});
    const s=document.createElement('script');s.src='https://www.geogebra.org/apps/deployggb.js';s.onerror=()=>{weg=true;box.querySelector('.gg-o').textContent=WEG};
    s.onload=()=>{new window.GGBApplet({appName:'classic',perspective:'C',width:600,height:300,showToolBar:false,showMenuBar:false,showAlgebraInput:false,errorDialogsActive:false,showKeyboardOnFocus:false,language:'de',country:'AT',appletOnLoad:a=>{api=a;run(box.querySelector('.gg-i').value,25)}},true).inject('ggbox')};document.head.appendChild(s)}
  box.hidden=false;box.querySelector('.gg-i').value=cmd;run(cmd,8)}
addEventListener('DOMContentLoaded',()=>{/* Impressum von jeder Seite aus erreichbar */
  if(!document.querySelector('a[href^="impressum.html"]')&&!/impressum\.html$/.test(location.pathname)){const f=document.createElement('p');f.className='fussz';f.innerHTML='<a href="impressum.html">Impressum, Kontakt, Datenschutz</a>';document.body.appendChild(f)}
  mark();new MutationObserver(mark).observe(document.body,{childList:true,subtree:true})});
})();
/* Zeichnungen lesbar: Schrift in Diagrammen erreicht 12 px. Zuerst wird das Bild größer (bis zur Breite seines Platzes), dann die Schrift.
   Lägen dadurch zwei Beschriftungen übereinander oder ragte eine hinaus, wächst sie weniger. */
(function(){
const ZIEL=12,lage=s=>[...s.querySelectorAll('text')].filter(t=>t.textContent.trim()).map(t=>{const r=t.getBoundingClientRect();return [t,r]}).filter(x=>x[1].width);
/* wie viele Paare liegen übereinander, wie viele Texte stehen über den Rand */
const eng=(s,L)=>{let n=0;const b=s.getBoundingClientRect(),K=L.map(x=>{const r=x[0].getBoundingClientRect();return [r.left,r.top+r.height*.18,r.right,r.bottom-r.height*.18]});
  for(let i=0;i<K.length;i++){const a=K[i];if(a[0]<b.left-2||a[2]>b.right+2||a[1]<b.top-2||a[3]>b.bottom+2)n++;for(let j=i+1;j<K.length;j++){const c=K[j];if(a[0]<c[2]-.5&&c[0]<a[2]-.5&&a[1]<c[3]-.5&&c[1]<a[3]-.5)n++}}return n};
const px=t=>{const m=t.getScreenCTM();return m?parseFloat(getComputedStyle(t).fontSize)*Math.hypot(m.a,m.b):99};
function gross(s){const vb=s.viewBox&&s.viewBox.baseVal;if(!vb||!vb.width||s.closest('[aria-hidden=true],button,.nogross'))return;const L=lage(s);if(!L.length)return;
  const br=s.getBoundingClientRect().width;if(!br)return;
  if(!s._gr){const k=Math.min(...L.map(x=>px(x[0])));if(k<ZIEL-.2){const cs=getComputedStyle(s),mx=parseFloat(cs.maxWidth);const wl=Math.ceil(br*Math.min(1.7,ZIEL/k));s._gr=wl;if(!isNaN(mx)||s.style.width||s.getAttribute('width')){s.style.width='100%';s.style.maxWidth=wl+'px';if(s.hasAttribute('height')&&!s.style.height)s.style.height='auto'}}else s._gr=1}
  L.forEach(x=>{if(x[0].style.fontSize&&x[0]._gf){x[0].style.fontSize='';x[0]._gf=0}});
  const P=L.map(x=>[x[0],px(x[0]),parseFloat(getComputedStyle(x[0]).fontSize)]).filter(x=>x[1]<ZIEL-.2);if(!P.length)return;const vor=eng(s,L);
  for(const f of [1.75,1.5,1.35,1.2,1.1]){P.forEach(([t,k,g])=>{t.style.fontSize=(g*Math.min(f,ZIEL/k)).toFixed(2)+'px';t._gf=1});if(eng(s,L)<=vor)return}
  P.forEach(([t])=>{t.style.fontSize='';t._gf=0})}
/* Am Handy bleibt manches Diagramm trotzdem zu eng: Dann ist es breiter als die Karte und lässt sich schieben. */
function schieb(s){if(innerWidth>700||s._sv||s.onpointerdown||/crosshair|pointer/.test(s.style.cursor)||s.closest('.opt,.zurow,.sv,button,[aria-hidden=true]'))return;const L=lage(s),q=s.closest('.paperq,.ctx');if(!L.length||!q||s.parentElement!==q&&s.parentElement.parentElement!==q)return;const k=Math.min(...L.map(x=>px(x[0]))),br=s.getBoundingClientRect().width;if(k>=9.8)return;
  s._sv=1;const d=document.createElement('div');d.className='sv';d.style.cssText='overflow-x:auto;max-width:100%';d.tabIndex=0;s.before(d);d.append(s);const w=Math.ceil(br*10.6/k);s.style.width=w+'px';s.style.maxWidth='none';s.style.touchAction='pan-x pan-y'}
let an=0;const alle=()=>{an=0;document.querySelectorAll('main svg[viewBox],.wrap svg[viewBox]').forEach(s=>{try{gross(s);schieb(s)}catch(e){}})},los=()=>{if(!an)an=requestAnimationFrame(alle)};
new MutationObserver(M=>{if(M.some(m=>[...m.addedNodes].some(n=>n.nodeType===1)))los()}).observe(document.body,{childList:true,subtree:true});let rb=0;addEventListener('resize',()=>{clearTimeout(rb);rb=setTimeout(()=>{document.querySelectorAll('svg').forEach(s=>{if(s._gr>1)s._gr=0});los()},200)});los();window.MTGROSS=alle;
})();
