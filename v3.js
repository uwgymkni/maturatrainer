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
   Eine bearbeitete Station zählt 30 %. War eine Abschlussaufgabe ohne Blick in die Lösung richtig, sind es 60 %. Jede gelungene Wiederholung bringt 20 % dazu.
   Teil 2 zählt nur zur Hälfte, bis eine ganze Teil-2-Aufgabe geübt oder eine Probematura abgegeben ist: Fünf Muster zu kennen ist noch keine gelöste Aufgabe. */
const NEU={'WS 3.4':8,'WS 3.5':8},wt=x=>NEU[x.gk]||x.n||0;
function kraft(d,gk){if(!(d.gk||{})[gk])return 0;const ca=d.ca||{},gut=Object.keys(ca).some(k=>k.indexOf(gk+':')===0&&ca[k].s>=1&&!ca[k].l),z=(d.gz||{})[gk],s=z?Math.min(2,(z.s||0)):0;return Math.min(1,(gut?.6:.3)+.2*s)}
/* Ganze Teil-2-Aufgabe: in „Üben“ mindestens zwei Teilaufgaben derselben Aufgabe richtig, oder eine abgegebene Probematura */
function ganzT2(d){if(letzte(d))return true;const n={},r=((d.ue||{}).res)||{};return Object.keys(r).some(k=>{const m=k.match(/^(.+:2[5-8])[a-z]\d*$/);return m&&r[k].p>=1&&(n[m[1]]=(n[m[1]]||0)+1)>=2})}
function hoehe(d){const A=M.all(),T1=A.filter(x=>x.g!==M.T2),sum=T1.reduce((s,x)=>s+wt(x),0)||1,t1=T1.reduce((s,x)=>s+wt(x)*kraft(d,x.gk),0)*24/sum,halb=!ganzT2(d),t2=A.filter(x=>x.g===M.T2).reduce((s,x)=>s+kraft(d,x.gk),0)*12/5*(halb?.5:1);/* Wer bei der letzten Probematura schon mehr Punkte hatte, steht nicht wegen offener Stationen tiefer */const s=t1+t2,p=(letzte(d)||{p:0}).p;return {h:Math.max(s,p),s,t1,t2,halb}}
const STUFEN=[[17,'Genügend'],[22,'Befriedigend'],[27,'Gut'],[32,'Sehr gut']];
const note=p=>p>=32?'Sehr gut':p>=27?'Gut':p>=22?'Befriedigend':p>=17?'Genügend':'Nicht genügend';
/* Lichter und Lage des Flugzeugs */
function lage(d){const k=d.gk||{},on=M.KERN.map(g=>k[g]?1:0),t2=M.done(d,M.T2)/5,ex=M.all().filter(x=>x.g!==M.T2&&!M.KERN.includes(x.gk)),aus=ex.filter(x=>k[x.gk]).length/ex.length,nx=M.next(d),i=nx?(nx.g===M.T2?22:S.i(nx.s.gk)):22,cur=i<0?on.indexOf(0)<0?22:on.indexOf(0):i;return {on,wien:t2,aus,cur,pos:cur===0||(cur===22&&t2>=1)?cur:cur-.38,titel:M.KERN.map((g,j)=>STADT[j]+': '+g+' '+M.find(g).t+(k[g]?', geschafft':'')).concat('Wien: Teil 2 und Matura')}}
function letzte(d){let b=null;const pm=d.pm||{};Object.keys(pm).forEach(k=>{const r=pm[k];if(r&&typeof r.points==='number'&&(!b||(r.ts||0)>b.ts))b={id:k,p:r.points,ts:r.ts||0}});return b}
/* Punkte erst nach einer abgegebenen Probematura. Vorher zählt, wie viele Kernstationen sitzen: Eine Punktzahl aus dem Check-in allein sähe viel zu niedrig aus. */
const kern=d=>M.KERN.filter(k=>(d.gk||{})[k]).length,stand=d=>letzte(d)?'<b>'+M.nf(hoehe(d).h)+'</b><span>von 36 Punkten</span>':'<b>'+kern(d)+' von '+M.KERN.length+'</b><span>Kernstationen</span>';
const FLUG='<svg class="ic" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2c.9 0 1.5 1.2 1.5 2.6v4.1l7.5 4.6v2l-7.5-2.3v4.4l2.3 1.7V21L12 19.8 8.2 21v-1.9l2.3-1.7V13L3 15.3v-2l7.5-4.6V4.6C10.500 3.200 11.100 2 12 2z"/></svg>';
const LOGO='<svg width="30" height="30" viewBox="0 0 34 34" aria-hidden="true"><circle cx="17" cy="17" r="15" fill="none" stroke="var(--am)" stroke-width="2"/><path d="M6 19 L17 13 L28 19" fill="none" stroke="#EAF0FA" stroke-width="2.5" stroke-linecap="round"/><circle cx="17" cy="13" r="2.5" fill="var(--am)"/></svg>';
const NAV=[['lernen','grundkompetenzen.html','Lernen'],['ueben','probematura.html#ueben','Üben'],['sim','simulator.html','Simulator'],['pm','probematura.html','Probematura'],['tipps','allgemeines.html','Prüfungstipps']];
/* Hell/Dunkel und Beamer: die Klicks behandelt extras.js */
const SO='<svg class="ic" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.8v2M12 19.2v2M2.8 12h2M19.2 12h2M5.5 5.5l1.4 1.4M17.1 17.1l1.4 1.4M5.5 18.5l1.4-1.4M17.1 6.9l1.4-1.4"/></svg>',MO='<svg class="ic" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>';
const KNOPF='<span class="mod"><button type="button" class="bm hd" data-hell aria-label="Helle Ansicht"><span class="so">'+SO+'<b>Hell</b></span><span class="mo">'+MO+'<b>Dunkel</b></span></button><button type="button" class="bm bw" data-beamer aria-pressed="false" title="Große Schrift auf hellem Grund, bis das Fenster geschlossen wird">Beamer</button></span>';
const kopf=(akt,d)=>'<header class="top"><a class="brand" href="index.html">'+LOGO+'<span>Maturatrainer</span></a><nav class="main" aria-label="Bereiche">'+NAV.map(n=>'<a href="'+n[1]+'"'+(n[0]===akt?' aria-current="page"':'')+'>'+n[2]+'</a>').join('')+'</nav>'+KNOPF+'<a class="hh" href="grundkompetenzen.html#plan" title="So weit sind Sie. Hier geht es zum Wochenplan.">'+FLUG+stand(d||M.load())+'</a></header>';
window.V3={MAIL:'url.wolfgang@gym-knittelfeld.at',STADT,SPRUCH,i:S.i,hoehe,kraft,STUFEN,note,lage,letzte,kern,kopf,KNOPF,FLUG,LOGO,wt};
})();
