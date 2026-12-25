/* Zusätze für alle Seiten: Beamer-Ansicht und GeoGebra auf Knopfdruck. */
(function(){
const OK=!/claude|anthropic/.test(location.hostname);
const get=k=>{try{return sessionStorage.getItem(k)}catch(e){return null}},put=(k,v)=>{try{sessionStorage.setItem(k,v)}catch(e){}};
/* Beamer: heller Hintergrund und größere Schrift, gilt bis das Fenster geschlossen wird */
const root=document.documentElement,mark=()=>{document.querySelectorAll('[data-beamer]').forEach(b=>b.setAttribute('aria-pressed',root.classList.contains('beamer')));
  /* antippbar sind nur Befehle mit Zahlen, nicht Muster wie Länge(a) oder Löse(f''(t)=0) */
  if(OK)document.querySelectorAll('code.ggb:not([data-c])').forEach(c=>{c.dataset.c='';if(/\(.*\d.*\)/.test(c.textContent)&&!/['…]|\bt1\b|\bT\)|\{f/.test(c.textContent)){c.classList.add('run');c.tabIndex=0;c.setAttribute('role','button')}})};
if(get('mt.beamer')==='1')root.classList.add('beamer');
document.addEventListener('click',e=>{if(!e.target.closest)return;const b=e.target.closest('[data-beamer]');if(b){const on=root.classList.toggle('beamer');put('mt.beamer',on?'1':'0');mark();window.dispatchEvent(new Event('resize'));return}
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
/* Knopf auf den Seiten ohne eigene Kopfzeile aus lern.js */
addEventListener('DOMContentLoaded',()=>{const h=document.querySelector('header.top');if(h&&!h.querySelector('[data-beamer]')&&document.body.dataset.page!=='lernen'){const b=document.createElement('button');b.type='button';b.className='bm';b.dataset.beamer='';b.textContent='Beamer';b.title='Heller Hintergrund und größere Schrift für den Beamer';h.appendChild(b)}mark();new MutationObserver(mark).observe(document.body,{childList:true,subtree:true})});
})();
