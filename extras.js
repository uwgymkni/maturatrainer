/* Zusätze für alle Seiten: Beamer-Ansicht und GeoGebra auf Knopfdruck. */
(function(){
const get=k=>{try{return sessionStorage.getItem(k)}catch(e){return null}},put=(k,v)=>{try{sessionStorage.setItem(k,v)}catch(e){}};
/* Beamer: heller Hintergrund und größere Schrift, gilt bis das Fenster geschlossen wird */
const root=document.documentElement,mark=()=>document.querySelectorAll('[data-beamer]').forEach(b=>b.setAttribute('aria-pressed',root.classList.contains('beamer')));
if(get('mt.beamer')==='1')root.classList.add('beamer');
document.addEventListener('click',e=>{if(!e.target.closest)return;const b=e.target.closest('[data-beamer]');if(b){const on=root.classList.toggle('beamer');put('mt.beamer',on?'1':'0');mark();window.dispatchEvent(new Event('resize'));return}
  const c=e.target.closest('code.ggb');if(c&&OK){e.preventDefault();open(c.textContent)}});
/* GeoGebra: wird erst beim Antippen eines Befehls von geogebra.org geladen. In der Claude-Vorschau sind fremde Server gesperrt. */
const OK=!/claude|anthropic/.test(location.hostname);if(OK)root.classList.add('ggb');
let api=null,box=null,weg=false;const WEG='GeoGebra ist gerade nicht erreichbar. Der Befehl funktioniert auch in der GeoGebra-App.';
function run(cmd){const o=box.querySelector('.gg-o');if(!api){o.textContent=weg?WEG:'GeoGebra wird geladen …';return}
  let r='';try{r=api.evalCommandCAS(cmd.replace(/−/g,'-'))||''}catch(e){}
  o.textContent=r&&r!=='?'?'Ergebnis: '+r:'Diesen Befehl kann GeoGebra so nicht auswerten. Setzen Sie Zahlen ein.'}
function open(cmd){if(!box){box=document.createElement('div');box.className='gg';box.setAttribute('role','dialog');box.setAttribute('aria-label','GeoGebra');
    box.innerHTML='<div class="gg-h"><b>GeoGebra</b><input class="inp gg-i" aria-label="Befehl" autocapitalize="off" autocomplete="off" spellcheck="false"><button type="button" class="btn pri" data-gr>Ausführen</button><button type="button" class="btn" data-gx>Schließen</button></div><p class="gg-o" aria-live="polite"></p><div class="gg-a"><div id="ggbox"></div></div><p class="gg-n">Wird von geogebra.org geladen.</p>';
    document.body.appendChild(box);box.querySelector('[data-gx]').onclick=()=>{box.hidden=true};box.querySelector('[data-gr]').onclick=()=>run(box.querySelector('.gg-i').value);
    box.querySelector('.gg-i').addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter')run(e.target.value)});
    const s=document.createElement('script');s.src='https://www.geogebra.org/apps/deployggb.js';s.onerror=()=>{weg=true;box.querySelector('.gg-o').textContent=WEG};
    s.onload=()=>{const w=Math.min(920,box.clientWidth-32);new window.GGBApplet({appName:'classic',perspective:'C',width:w,height:Math.max(260,Math.min(420,innerHeight*.42)),showToolBar:false,showMenuBar:false,showAlgebraInput:false,enableRightClick:false,language:'de',country:'AT',borderColor:'#2A3650',appletOnLoad:a=>{api=a;run(box.querySelector('.gg-i').value)}},true).inject('ggbox')};document.head.appendChild(s)}
  box.hidden=false;box.querySelector('.gg-i').value=cmd;run(cmd)}
/* Knopf auf den Seiten ohne eigene Kopfzeile aus lern.js */
addEventListener('DOMContentLoaded',()=>{const h=document.querySelector('header.top');if(h&&!h.querySelector('[data-beamer]')&&document.body.dataset.page!=='lernen'){const b=document.createElement('button');b.type='button';b.className='bm';b.dataset.beamer='';b.textContent='Beamer';b.title='Heller Hintergrund und größere Schrift für den Beamer';h.appendChild(b)}mark();new MutationObserver(mark).observe(document.body,{childList:true,subtree:true})});
})();
