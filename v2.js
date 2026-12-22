/* Maturatrainer v2: gemeinsame Bausteine für Startseite und Lernen (Fortschritt, Matura-Leiste, Gebietskacheln). */
(function(){
const KEY='maturatrainer.v1';
const load=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){return {}}};
const save=d=>{try{localStorage.setItem(KEY,JSON.stringify(d))}catch(e){}};
/* Bereich, Code, Name, Stationen, Aufgaben in Teil 1 der 17 Termine von Mai 2021 bis September 2026 */
const G=[['AG','AG 1','Grundbegriffe der Algebra',2,17],['AG','AG 2','(Un-)Gleichungen und Gleichungssysteme',5,28],['AG','AG 3','Vektoren',5,39],['AG','AG 4','Trigonometrie',2,18],
['FA','FA 1','Funktionsbegriff, Darstellungen, Eigenschaften',9,15],['FA','FA 2','Lineare Funktion',6,21],['FA','FA 3','Potenzfunktion',4,13],['FA','FA 4','Polynomfunktion',4,19],['FA','FA 5','Exponentialfunktion',6,23],['FA','FA 6','Sinus- und Cosinusfunktion',6,11],
['AN','AN 1','Änderungsmaße',3,35],['AN','AN 2','Regeln für das Differenzieren',1,7],['AN','AN 3','Ableitungs- und Stammfunktion',3,35],['AN','AN 4','Summation und Integral',3,25],
['WS','WS 1','Beschreibende Statistik',4,39],['WS','WS 2','Wahrscheinlichkeitsrechnung',4,29],['WS','WS 3','Wahrscheinlichkeitsverteilungen',5,33]].map(g=>({a:g[0],code:g[1],name:g[2],tot:g[3],n:g[4]}));
const NS=G.reduce((s,g)=>s+g.n,0);
const ORDER=['WS 1','AG 3','AN 1','AN 3','WS 2','WS 3','AG 2','AN 4','FA 5','FA 2','FA 4','AG 4','AG 1','FA 1','FA 3','FA 6','AN 2'].map(c=>G.find(g=>g.code===c));
const AREA={AG:['Algebra und Geometrie','Algebra','Aufgaben 1 bis 6'],FA:['Funktionale Abhängigkeiten','Funktionen','7 bis 12'],AN:['Analysis','Analysis','13 bis 18'],WS:['Wahrscheinlichkeit und Statistik','Statistik','19 bis 24']};
const slug=c=>c.toLowerCase().replace(' ','');
const nf=(x,dig)=>x.toFixed(dig==null?1:dig).replace('.',',');
const done=(d,g)=>{const k=(d&&d.gk)||{};let n=0;for(const key in k)if(k[key]&&key.indexOf(g.code+'.')===0)n++;return Math.min(n,g.tot)};
const doneAll=d=>G.reduce((s,g)=>s+done(d,g),0);
/* Stoff für wie viele der 24 Aufgaben von Teil 1 ist durch? Jedes Gebiet zählt mit seiner Häufigkeit. */
const cover=d=>G.reduce((s,g)=>s+g.n*done(d,g)/g.tot,0)*24/NS;
const IDX=()=>window.GKIDX||{};
/* Eine nächste Station für alle Seiten: die zuletzt geöffnete, dann die nächste offene im selben Gebiet, sonst nach Häufigkeit in der Matura */
function next(d){const gk=(d&&d.gk)||{},m=((d&&d.v2&&d.v2.last)||'').match(/^([a-z]{2}\d)-(\d+)$/);
  if(m){const g=G.find(x=>slug(x.code)===m[1]),I=IDX()[m[1]]||[];if(g)for(let i=0;i<I.length;i++){const j=(+m[2]-1+i)%I.length;if(!gk[I[j].gk])return {g,n:j+1,s:I[j]}}}
  for(const g of ORDER){const I=IDX()[slug(g.code)]||[];for(let i=0;i<I.length;i++)if(!gk[I[i].gk])return {g,n:i+1,s:I[i]}}
  return null}
const icon={check:'<svg class="ic" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 13l5 5L20 7"/></svg>',
  right:'<svg class="ic" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  left:'<svg class="ic" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>'};
/* Matura-Leiste: Teil 1 als 24 Einheiten. Breite eines Gebiets = wie oft es im Schnitt kommt, Füllung = abgeschlossene Stationen. */
function strip(d,o){o=o||{};const base=o.base||'',old=o.from?{gk:o.from}:null;
  const seg=g=>{const dn=done(d,g),p=dn/g.tot*100,p0=old?done(old,g)/g.tot*100:p,lab=g.code+' '+g.name+': '+dn+' von '+g.tot+' Stationen';
    return '<a class="sg2'+(o.hl===g.code?' hl':'')+'" href="'+base+'#'+slug(g.code)+'" style="flex:'+g.n+'" title="'+lab+'" aria-label="'+lab+'"><i style="width:'+p0.toFixed(1)+'%" data-w="'+p.toFixed(1)+'"></i></a>'};
  return '<div class="strip'+(o.mini?' mini':'')+'"><div class="strip-row">'+['AG','FA','AN','WS'].map(a=>'<div class="sa">'+G.filter(g=>g.a===a).map(seg).join('')+'</div>').join('')+'</div>'+
    '<div class="strip-ax" aria-hidden="true">'+['AG','FA','AN','WS'].map(a=>'<span><b class="l">'+AREA[a][0]+'</b><b class="s">'+AREA[a][1]+'</b><small>'+AREA[a][2]+'</small></span>').join('')+'</div></div>'}
function run(root){requestAnimationFrame(()=>requestAnimationFrame(()=>root.querySelectorAll('.sg2 i[data-w]').forEach(i=>{i.style.width=i.dataset.w+'%'})))}
/* Gebiete in drei Stufen nach Gewicht in der Matura */
function tiles(d,base){base=base||'';const nx=next(d);
  const T=[['Rund zwei Aufgaben pro Matura','Fünf Gebiete, zusammen rund 10 der 24 Aufgaben. Hier lohnt sich jede Minute.',g=>g.n>=33,'t1'],
    ['Eine bis zwei Aufgaben pro Matura','Acht Gebiete, zusammen wieder rund 10 Aufgaben.',g=>g.n>=17&&g.n<33,'t2'],
    ['Nicht jedes Mal dabei','Vier Gebiete, zusammen rund 3 Aufgaben. Kurz halten, aber nicht auslassen.',g=>g.n<17,'t3']];
  const tile=g=>{const dn=done(d,g),fin=dn>=g.tot,isN=!!nx&&nx.g===g;
    return '<a class="tile'+(fin?' fin':'')+(isN?' next':'')+'" href="'+base+'#'+slug(g.code)+'"><span class="tn">'+g.name+'</span><span class="tc">'+g.code+'</span><span class="pips" aria-hidden="true">'+Array.from({length:g.tot},(_,i)=>'<i'+(i<dn?' class="on"':'')+'></i>').join('')+'</span><span class="ts">'+(fin?'abgeschlossen':isN?'Hier geht es weiter':dn+' von '+g.tot+' Stationen')+'</span></a>'};
  return T.map(t=>'<section class="tier '+t[3]+'"><h2>'+t[0]+'</h2><p class="th">'+t[1]+'</p><div class="tgrid">'+ORDER.filter(t[2]).map(tile).join('')+'</div></section>').join('')}
window.MT2={KEY,load,save,G,ORDER,AREA,slug,nf,done,doneAll,cover,next,icon,strip,run,tiles};
})();
