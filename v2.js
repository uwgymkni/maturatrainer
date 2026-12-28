/* Maturatrainer v2: gemeinsame Bausteine für Startseite und Lernen (Fortschritt, Kernroute, nächste Station, Wiederholen). */
(function(){
const KEY='maturatrainer.v1';
const load=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){return {}}};
const save=d=>{try{localStorage.setItem(KEY,JSON.stringify(d))}catch(e){}};
/* Bereich, Code, Name, Stationen, Aufgaben in Teil 1 der 17 Termine von Mai 2021 bis September 2026 */
const G=[['AG','AG 1','Grundbegriffe der Algebra',2,17],['AG','AG 2','(Un-)Gleichungen und Gleichungssysteme',5,28],['AG','AG 3','Vektoren',5,39],['AG','AG 4','Trigonometrie',2,18],
['FA','FA 1','Funktionsbegriff, Darstellungen, Eigenschaften',9,15],['FA','FA 2','Lineare Funktion',6,21],['FA','FA 3','Potenzfunktion',4,13],['FA','FA 4','Polynomfunktion',4,19],['FA','FA 5','Exponentialfunktion',6,23],['FA','FA 6','Sinus- und Cosinusfunktion',6,11],
['AN','AN 1','Änderungsmaße',3,35],['AN','AN 2','Regeln für das Differenzieren',1,7],['AN','AN 3','Ableitungs- und Stammfunktion',3,35],['AN','AN 4','Summation und Integral',3,25],
['WS','WS 1','Beschreibende Statistik',4,39],['WS','WS 2','Wahrscheinlichkeitsrechnung',4,29],['WS','WS 3','Wahrscheinlichkeitsverteilungen',5,33]].map(g=>({a:g[0],code:g[1],name:g[2],tot:g[3],n:g[4]}));
const ORDER=['WS 1','AG 3','AN 1','AN 3','WS 2','WS 3','AG 2','AN 4','FA 5','FA 2','FA 4','AG 4','AG 1','FA 1','FA 3','FA 6','AN 2'].map(c=>G.find(g=>g.code===c));
const slug=c=>c.toLowerCase().replace(' ','');
const nf=(x,dig)=>x.toFixed(dig==null?1:dig).replace('.',',');
const done=(d,g)=>{const k=(d&&d.gk)||{};let n=0;for(const key in k)if(k[key]&&key.indexOf(g.code+'.')===0)n++;return Math.min(n,g.tot)};
const doneAll=d=>G.reduce((s,g)=>s+done(d,g),0);
const IDX=()=>window.GKIDX||{};
/* Die fünf Stationen für Teil 2 zählen getrennt von den 72 Grundkompetenzen. */
const T2={a:'T2',code:'T2',name:'Muster für Teil 2',tot:5,n:0};
/* Kernroute: die 20 Kompetenzen, die in Teil 1 am öftesten kamen oder die man dafür braucht (AN 2.1, AN 4.2), dazu die neue Normalverteilung. Reihenfolge zum Lernen. */
const KERN=['AG 1.1','AG 2.1','FA 2.2','WS 1.1','WS 1.3','AG 3.3','AG 3.4','AG 3.5','AG 4.1','AN 1.1','AN 1.3','AN 2.1','AN 3.3','FA 3.2','FA 5.5','AN 4.2','AN 4.3','WS 2.3','WS 3.1','WS 3.2','WS 3.4','WS 3.5'];
/* Was vorher hilft */
const VOR={'AG 3.4':'AG 3.3','AN 1.3':'AN 1.2','AN 3.3':'AN 3.1','AN 4.2':'AN 3.1','AN 4.3':'AN 4.2','WS 3.2':'WS 2.4','WS 3.5':'WS 3.4'};
const NEU={'WS 3.4':8,'WS 3.5':8};/* ab Mai 2027 neu: angenommen, dass jede in etwa jeder zweiten Matura kommt */
let AL=null;
/* alle Stationen der Reihe nach: {gk,t,z,n,p,m} aus gk-index.js, dazu g (Gebiet), s (slug), i (Nummer) */
const all=()=>AL||(AL=G.concat(T2).flatMap(g=>(IDX()[slug(g.code)]||[]).map((x,i)=>Object.assign({g,s:slug(g.code),i:i+1},x))));
const find=gk=>all().find(x=>x.gk===gk);
const wt=x=>NEU[x.gk]||x.n||0;
/* Stoff für wie viele der 24 Aufgaben von Teil 1 ist durch? Jede Station zählt so oft, wie ihre Kompetenz in den 17 Terminen kam. */
const cover=d=>{const A=all().filter(x=>x.g!==T2),S=A.reduce((s,x)=>s+wt(x),0),k=(d&&d.gk)||{};return S?A.reduce((s,x)=>s+(k[x.gk]?wt(x):0),0)*24/S:0};
/* Reihenfolge, in der offene Stationen drankommen: Kernroute, Teil 2, dann der Rest nach Häufigkeit */
const queue=d=>{const k=(d&&d.gk)||{},A=all(),R=A.filter(x=>x.g!==T2&&!KERN.includes(x.gk)).sort((a,b)=>b.n-a.n);return [...KERN.map(find),...A.filter(x=>x.g===T2),...R].filter(x=>x&&!k[x.gk])};
/* Eine nächste Station für alle Seiten (die Startseite aller Klassen rechnet gleich: quellen/stand.js, M): die zuletzt geöffnete, solange sie offen ist, dann eine offene Kernstation im selben Gebiet, sonst die nächste der Reihe */
function next(d){const m=((d&&d.v2&&d.v2.last)||'').match(/^([a-z]{1,2}\d)-(\d+)$/),Q=queue(d);if(!Q.length)return null;
  const o=x=>({g:x.g,n:x.i,s:x});if(m){const c=Q.find(x=>x.s===m[1]&&x.i===+m[2]);if(c)return o(c);const k=Q.find(x=>x.s===m[1]&&KERN.includes(x.gk));if(k)return o(k)}return o(Q[0])}
/* Wiederholen auf einer Leiter: Falsches (oder nur mit Lösung Geschafftes) kommt nach 2 Tagen wieder, richtig gelöst nach 7, dann nach 21 Tagen, dann ist es erledigt.
   Ein Eintrag hat s (Stufe) und d (fällig ab). Geschaffte Stationen (data.gz) kommen nach 7 und 21 Tagen mit einer neuen Aufgabe. */
const TAG=864e5,STUFE=[2,7,21],AMTAG=6,tagNr=t=>Math.floor((t-new Date(t).getTimezoneOffset()*6e4)/TAG);
const rep={TAG,
  an:a=>!a?null:a.d!=null?{s:a.s||0,d:a.d}:a.p==null||a.p<1||(a.h||0)>=3?{s:0,d:(a.t||0)+2*TAG}:null,
  weiter(a,gut,now){now=now||Date.now();if(!gut)return {s:0,d:now+2*TAG};const x=rep.an(a);if(!x)return {};if(now<x.d)return x;return x.s>=2?{}:{s:x.s+1,d:now+STUFE[x.s+1]*TAG}},
  start(d,gk){d.gz=d.gz||{};if(d.gz[gk])return;let t=Date.now()+7*TAG;const v=rep.voll(d);while((v[tagNr(t)]||0)>=AMTAG)t+=TAG;d.gz[gk]={s:0,d:t}},
  /* Alles, was wiederkommt, als Gruppen: eine Teil-2-Aufgabe mit mehreren Teilaufgaben zählt einmal */
  liste(d){const E={},add=(art,k,x,g)=>{(E[g]=E[g]||[]).push({art,k,d:x.d,s:x.s})},r=(d.ue||{}).res||{};
    Object.keys(r).forEach(k=>{const x=rep.an(r[k]);if(x)add('res',k,x,'r'+k.replace(/(:2[5-8]).*$/,'$1'))});Object.keys(d.wv||{}).forEach(k=>{const x=rep.an(d.wv[k]);if(x)add('wv',k,x,'w'+k)});
    Object.keys(d.gz||{}).forEach(k=>{const x=d.gz[k];if(x.d!=null&&(find(k)||{}).p)add('gz',k,x,'g'+k)});return Object.values(E)},
  voll(d){const v={};rep.liste(d).forEach(L=>{const t=tagNr(Math.min(...L.map(x=>x.d)));v[t]=(v[t]||0)+1});return v},
  /* Höchstens AMTAG Wiederholungen am Tag: Zuerst kommt, was falsch war, der Rest rückt auf die nächsten Tage. true, wenn sich etwas verschoben hat */
  verteile(d,now){now=now||Date.now();const h=tagNr(now),F=rep.liste(d).filter(L=>L.some(x=>x.d<=now)).map(L=>({L,g:L[0].art==='gz'?1:0,d:Math.min(...L.map(x=>x.d))})).sort((a,b)=>a.g-b.g||a.d-b.d),v=rep.voll(d);
    F.slice(AMTAG).forEach(({L})=>{let t=1;while((v[h+t]||0)>=AMTAG)t++;v[h+t]=(v[h+t]||0)+1;L.filter(x=>x.d<=now).forEach(x=>{const o=x.art==='res'?d.ue.res:d[x.art];o[x.k]=Object.assign({},o[x.k],{s:x.s||0,d:now+t*TAG})})});return F.length>AMTAG},
  zug(d,gk,gut){const z=(d.gz||{})[gk],now=Date.now();if(!z||z.d==null)return;if(!gut)d.gz[gk]={s:0,d:now+7*TAG};else if(now>=z.d)d.gz[gk]=z.s?{s:2}:{s:1,d:now+21*TAG}},
  faellig(d,now){now=now||Date.now();const f=o=>Object.keys(o||{}).filter(k=>{const x=rep.an(o[k]);return x&&x.d<=now});
    return {res:f((d.ue||{}).res),wv:f(d.wv),gz:Object.keys(d.gz||{}).filter(k=>d.gz[k].d!=null&&d.gz[k].d<=now&&(find(k)||{}).p)}}};
const icon={check:'<svg class="ic" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 13l5 5L20 7"/></svg>',
  right:'<svg class="ic" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  left:'<svg class="ic" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>'};
window.MT2={KEY,load,save,G,T2,KERN,VOR,ORDER,slug,nf,done,doneAll,cover,next,queue,all,find,rep,icon};
})();
