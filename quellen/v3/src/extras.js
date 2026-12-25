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
  if(e.target.closest('[data-hell]')){const on=root.classList.toggle('hell');put('mt.hell','');try{localStorage.setItem('mt.hell',on?'1':'0')}catch(x){}mark();window.dispatchEvent(new Event('resize'));return}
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
