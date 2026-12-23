/* Maturatrainer Version 3: gemeinsame Bausteine für alle Seiten. Baut auf v2.js (MT2) auf: Städte der Kernroute, Flughöhe, Kopfzeile. */
(function(){
const M=window.MT2;
const STADT=['Knittelfeld','Bruck an der Mur','Graz','Leibnitz','Wolfsberg','Klagenfurt','Villach','Lienz','Innsbruck','Landeck','Bregenz','Reutte','Kufstein','Zell am See','Salzburg','Bad Ischl','Linz','Zwettl','St. Pölten','Mürzzuschlag','Oberwart','Eisenstadt','Wien'];
/* Durchsage nach der Landung */
const SPRUCH=['Heimvorteil genutzt.','Hier fließt die Mürz in die Mur, ganz ohne Gleichungssystem.','Am Uhrturm sind die Zeiger vertauscht. Bei k und d passiert Ihnen das nicht mehr.','Verwandt mit dem Mathematiker Leibniz? Nein, das t ist zu viel.','Im Mittel kein Wolf gesehen. Im Median auch nicht.',
 'Der Lindwurm hat Richtung und Betrag. Vor allem Betrag.','Im Fasching rufen sie hier „Lei Lei“, also zweimal denselben Vektor.','Zwischen Lienz und Linz liegen ein Buchstabe und ein ganzes Gebirge.','Die Nordkette steht so steil da, dass der Tangens ins Schwitzen kommt.','Der Fehlbetrag bis zur Matura ist gesunken. Absolut und relativ.',
 'Westlicher wird es heute nicht.','Vier Regeln im Gepäck, keine davon zollpflichtig.','Zur Festung geht es bergauf. Ganz oben ist die Steigung null.','Im See sieht man die Berge gespiegelt, an der x-Achse.','Eine Mozartkugel hat im Klassenzimmer eine Halbwertszeit von vier Sekunden.',
 'Der Kaiser kam jeden Sommer wieder. Immer dasselbe, plus C.','Wie viel Wasser fließt hier vorbei? Fragen Sie das Integral.','Zwei Pfade führten hierher. Sie haben beide multipliziert.','Erwartungswert übertroffen.','Zwei z hintereinander. Zufall oder Binomialverteilung?','Ringsum sanfte Hügel, fast alle glockenförmig.','Haydn hätte an dieser Stelle einen Paukenschlag gesetzt.',
 'Bitte bleiben Sie angeschnallt, bis die Matura vollständig zum Stillstand gekommen ist.'];
const S={i:gk=>M.KERN.indexOf(gk)};
/* Flughöhe: für wie viele der 36 Punkte sitzt der Stoff ungefähr?
   Teil 1 (24 Punkte): jede Grundkompetenz zählt so oft, wie sie in den 17 Terminen kam. Teil 2 (12 Punkte): fünf Muster zu gleichen Teilen.
   Eine geschaffte Station zählt 70 %, jede gelungene Wiederholung 15 % mehr. Eine offene falsche Aufgabe zieht 20 % ab. */
const NEU={'WS 3.4':8,'WS 3.5':8},wt=x=>NEU[x.gk]||x.n||0;
function kraft(d,gk){if(!(d.gk||{})[gk])return 0;const z=(d.gz||{})[gk],s=z?Math.min(2,(z.s||0)):0,offen=Object.keys(d.wv||{}).some(k=>k.indexOf(gk+':')===0);return Math.max(.3,.7+.15*s-(offen?.2:0))}
function hoehe(d){const A=M.all(),T1=A.filter(x=>x.g!==M.T2),sum=T1.reduce((s,x)=>s+wt(x),0)||1,t1=T1.reduce((s,x)=>s+wt(x)*kraft(d,x.gk),0)*24/sum,t2=A.filter(x=>x.g===M.T2).reduce((s,x)=>s+kraft(d,x.gk),0)*12/5;return {h:t1+t2,t1,t2}}
const STUFEN=[[17,'Genügend'],[22,'Befriedigend'],[27,'Gut'],[32,'Sehr gut']];
const note=p=>p>=32?'Sehr gut':p>=27?'Gut':p>=22?'Befriedigend':p>=17?'Genügend':'Nicht genügend';
/* Lichter und Lage des Flugzeugs */
function lage(d){const k=d.gk||{},on=M.KERN.map(g=>k[g]?1:0),t2=M.done(d,M.T2)/5,ex=M.all().filter(x=>x.g!==M.T2&&!M.KERN.includes(x.gk)),aus=ex.filter(x=>k[x.gk]).length/ex.length,nx=M.next(d),i=nx?(nx.g===M.T2?22:S.i(nx.s.gk)):22,cur=i<0?on.indexOf(0)<0?22:on.indexOf(0):i;return {on,wien:t2,aus,cur,pos:cur===0||(cur===22&&t2>=1)?cur:cur-.38,titel:M.KERN.map((g,j)=>STADT[j]+': '+g+' '+M.find(g).t+(k[g]?', geschafft':'')).concat('Wien: Teil 2 und Matura')}}
function letzte(d){let b=null;const pm=d.pm||{};Object.keys(pm).forEach(k=>{const r=pm[k];if(r&&typeof r.points==='number'&&(!b||(r.ts||0)>b.ts))b={id:k,p:r.points,ts:r.ts||0}});return b}
const FLUG='<svg class="ic" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2c.9 0 1.5 1.2 1.5 2.6v4.1l7.5 4.6v2l-7.5-2.3v4.4l2.3 1.7V21L12 19.8 8.2 21v-1.9l2.3-1.7V13L3 15.3v-2l7.5-4.6V4.6C10.500 3.200 11.100 2 12 2z"/></svg>';
const LOGO='<svg width="30" height="30" viewBox="0 0 34 34" aria-hidden="true"><circle cx="17" cy="17" r="15" fill="none" stroke="#FFB547" stroke-width="2"/><path d="M6 19 L17 13 L28 19" fill="none" stroke="#EAF0FA" stroke-width="2.5" stroke-linecap="round"/><circle cx="17" cy="13" r="2.5" fill="#FFB547"/></svg>';
const NAV=[['lernen','grundkompetenzen.html','Lernen'],['ueben','probematura.html#ueben','Üben'],['sim','simulator.html','Simulator'],['pm','probematura.html','Probematura'],['tipps','allgemeines.html','Prüfungstipps']];
const kopf=(akt,d)=>'<header class="top"><a class="brand" href="index.html">'+LOGO+'<span>Maturatrainer</span></a><nav class="main" aria-label="Bereiche">'+NAV.map(n=>'<a href="'+n[1]+'"'+(n[0]===akt?' aria-current="page"':'')+'>'+n[2]+'</a>').join('')+'</nav><button type="button" class="bm" data-beamer aria-pressed="false" title="Heller Hintergrund und größere Schrift für den Beamer">Beamer</button><a class="hh" href="grundkompetenzen.html#plan" title="Flughöhe: Stoff für so viele von 36 Punkten. Hier geht es zum Wochenplan.">'+FLUG+'<b>'+M.nf(hoehe(d||M.load()).h)+'</b><span>von 36 Punkten</span></a></header>';
window.V3={STADT,SPRUCH,i:S.i,hoehe,kraft,STUFEN,note,lage,letzte,kopf,FLUG,LOGO,wt};
})();
