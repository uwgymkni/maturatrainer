/* Maturatrainer Version 2, Lernen im Flug-Design: Kernroute und Gebiete, Wochenplan, Gebietsauftakt und Stationen als Szenen.
   Aufbau nach den Klassenmodulen: Leitfrage, große Abbildung mit einem Auftrag, darunter Merke, Denkfalle, Vorgerechnet, Matura-Aufgabe. */
(function(){
const C=window.CORE,M=window.MT2,{tex,md}=C,data=C.data,save=()=>C.save(data),I=M.icon;
data.gk=data.gk||{};data.au=data.au||{};data.sd=data.sd||{};data.v2=data.v2||{};
const app=document.getElementById('app'),LERN='grundkompetenzen.html';
const AREAS=['AG','FA','AN','WS'],ANAME={AG:'Algebra und Geometrie',FA:'Funktionale Abhängigkeiten',AN:'Analysis',WS:'Wahrscheinlichkeit und Statistik',T2:'Muster für alle vier Aufgaben'},ARANGE={AG:'Aufgaben 1 bis 6',FA:'Aufgaben 7 bis 12',AN:'Aufgaben 13 bis 18',WS:'Aufgaben 19 bis 24'};
const PLANE='<path d="M21 3c1.2-1.2 3.2-.6 3.2-.6s.6 2-.6 3.2l-4.3 4.3 2.4 10.2-2.2 2.2-4.4-8.2-4.2 4.2.4 3.4-1.7 1.7-2.1-4.4-4.4-2.1 1.7-1.7 3.4.4 4.2-4.2-8.2-4.4 2.2-2.2 10.2 2.4z"/>';
const ic=(p,s)=>'<svg class="ic" width="'+(s||20)+'" height="'+(s||20)+'" viewBox="0 0 26 26" fill="currentColor" aria-hidden="true">'+p+'</svg>';
const TARGET='<svg class="ic" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/></svg>';
const PLAY='<svg class="ic" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg>';
const st=(d,w)=>'<svg class="ic" width="'+(w||18)+'" height="'+(w||18)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+'</svg>';
I.info=st('<path d="M4 9.5v5h3.5l5 4v-13l-5 4z"/><path d="M16 9a4.2 4.2 0 0 1 0 6M18.6 6.5a7.8 7.8 0 0 1 0 11"/>');
I.bulb=st('<path d="M9 18h6M10 21h4M8.2 14.5a6 6 0 1 1 7.6 0c-.6.6-.8 1.2-.8 2H9c0-.8-.2-1.4-.8-2z"/>',16);
I.down=st('<path d="M12 5v14M6 13l6 6 6-6"/>',16);
/* kleine Bilder der 17 Gebiete: .s Nebenlinie, .a Blickpunkt, .f Fläche */
const PIC={ag1:'<path d="M4 22h40M10 18v8M20 18v8M30 18v8M40 18v8"/><circle cx="25" cy="22" r="3.4" class="a"/>',
 ag2:'<path d="M6 30L42 8"/><path d="M6 10l36 14" class="s"/><circle cx="27" cy="17.4" r="3.4" class="a"/>',
 ag3:'<path d="M9 29L37 10"/><path d="M37 10l-10.5 1.2M37 10l-4.6 9.4"/><circle cx="9" cy="29" r="3.4" class="a"/>',
 ag4:'<path d="M6 30h34V8z" class="f"/><path d="M6 30h34V8z"/><path d="M18 30a12 12 0 0 0-2.6-7.4" class="s"/>',
 fa1:'<path d="M6 4v28h38" class="s"/><path d="M8 26c8-18 14-18 20-8s10 8 14-4"/>',
 fa2:'<path d="M6 4v28h38" class="s"/><path d="M8 28L42 8"/><circle cx="8" cy="28" r="3.2" class="a"/>',
 fa3:'<path d="M6 4v28h38" class="s"/><path d="M10 6c2 14 10 20 32 22"/>',
 fa4:'<path d="M4 18h40" class="s"/><path d="M6 33c6-36 12-22 18-14s12 20 18-16"/>',
 fa5:'<path d="M6 4v28h38" class="s"/><path d="M8 29c14-1 24-6 32-24"/>',
 fa6:'<path d="M4 18h40" class="s"/><path d="M4 18c4-13 9-13 13 0s9 13 13 0 9-13 13 0"/>',
 an1:'<path d="M6 31c12-1 24-8 36-26"/><path d="M6 34L44 4" class="s"/><circle cx="15.4" cy="26.6" r="3.2" class="a"/><circle cx="36" cy="10.4" r="3.2" class="a"/>',
 an2:'<path d="M6 30c10-2 20-8 34-24"/><path d="M12 33L40 12" class="s"/><circle cx="26" cy="22.4" r="3.4" class="a"/>',
 an3:'<path d="M4 12c8-10 14 8 20 0s12-8 20 2"/><path d="M4 28c8 6 14-10 20-2s12 8 20-4" class="s"/>',
 an4:'<path d="M14 32V17.4c6-4.4 12-5.6 20-4.2V32z" class="f"/><path d="M6 4v28h38" class="s"/><path d="M8 22c8-9.4 18-11.6 34-8"/>',
 ws1:'<rect x="14" y="8" width="20" height="20" class="f"/><path d="M5 18h9M34 18h9M5 12v12M43 12v12"/><rect x="14" y="8" width="20" height="20"/><path d="M22 8v20"/>',
 ws2:'<path d="M9 18l13-10M9 18l13 10M22 8l14-5M22 8l14 5M22 28l14-5M22 28l14 5"/><circle cx="9" cy="18" r="3.4" class="a"/>',
 t2:'<rect x="7" y="4" width="34" height="28" rx="3" class="s"/><path d="M13 11h22M13 17h22" class="s"/><path d="M13 25l5 4 9-9"/>',
 ws3:'<path d="M4 32h40" class="s"/><path d="M9 32v-6M16 32v-14M23 32v-24M30 32v-16M37 32v-7" class="w"/>'};
const pic=s=>'<svg class="pic" viewBox="0 0 48 36" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+PIC[s]+'</svg>';
const TN={'AG 2':'(Un\u2011)Glei\u00ADchungen,<br class="lg"> Glei\u00ADchungs\u00ADsysteme','FA 1':'Funktions\u00ADbegriff und Dar\u00ADstel\u00ADlungen','FA 3':'Potenz\u00ADfunktion','FA 4':'Polynom\u00ADfunktion','FA 5':'Expo\u00ADnential\u00ADfunktion','FA 6':'Sinus- und Cosinus\u00ADfunktion',
 'AN 1':'Änderungs\u00ADmaße','AN 3':'Ableitungs- und Stamm\u00ADfunktion','WS 2':'Wahrschein\u00ADlichkeits\u00ADrechnung','WS 3':'Wahrschein\u00ADlichkeits\u00ADverteilungen'};
/* Leitfragen und Schrittnamen für die ausgearbeiteten Gebiete; sonst gilt der Kontextsatz der Abbildung */
const LQ={'ag1:gleich':['Zwei Terme, derselbe Wert: immer oder nur manchmal?','Äquivalente Terme'],
 'fa1:formtyp':['Eine Formel, mehrere Größen: Welcher Funktionstyp ist das?','Welche Größe läuft?'],
 'fa1:detektiv':['Fünf Tabellen: Welcher Typ steckt dahinter?','Typ-Detektiv'],
 'fa2:zweip':['Zwei Rechnungen: Wie hoch ist die Grundgebühr?','Zwei Werte genügen'],
 'fa3:param':['Zwei Punkte: Welche Potenzfunktion geht hindurch?','a und z finden'],
 'fa4:gradtab':['Zwei gleiche Werte: Liegt der Tiefpunkt genau in der Mitte?','Tabelle und Graph'],
 'fa5:faktor':['90 Aufrufe an Tag 2, 810 an Tag 4: Wie hat es angefangen?','Faktor und Startwert'],
 'ws1:urliste':['Wie werden aus 20 Messwerten fünf Zahlen?','Von der Liste zum Boxplot'],'ws1:boxplot':['Was verraten fünf Marken über 20 Kinder?','Den Boxplot lesen'],'ws1:histo':['Warum ist das höchste Rechteck nicht die größte Gruppe?','Das Histogramm'],
 'ws1:achse':['Wie wird aus 9 % Zuwachs eine Sensation?','Die Achse'],'ws1:boxbau':['Wie werden aus elf Zahlen fünf Marken?','Boxplot bauen'],
 'ws1:kennzahlen':['Ein Wert reißt aus. Wer merkt es: Mittelwert oder Median?','Mittelwert und Median'],'ws1:streuung':['Beide Haltestellen: im Schnitt 10 Minuten. Welche nehmen Sie?','Die Streuung'],
 'ws1:gewogen':['32 Punkte und 27 Punkte. Warum ist das Klassenmittel nicht 29,5?','Gewogenes Mittel'],
 'ag3:tupel':['Was hat die Kassa einer Bäckerei mit Vektoren zu tun?','Listen, die rechnen'],'ag3:pfeil':['Welche zwei Zahlen beschreiben einen Flug?','Spitze minus Schaft'],
 'ag3:rechnen':['Was passiert, wenn zwei Pfeile gleichzeitig ziehen?','Pfeile addieren'],'ag3:gerade':['Wie passt eine ganze Route in eine Gleichung?','Punkt plus t mal Richtung'],
 'ag3:normal':['Woran erkennt man einen rechten Winkel, ohne zu messen?','Normalvektor'],
 'ag1:mengen':['Wo wohnt die Zahl: in $\\mathbb{N}$, $\\mathbb{Z}$, $\\mathbb{Q}$ oder $\\mathbb{R}$?','Zahlenmengen'],'ag1:defm':['Welche Zahlen darf man in den Term nicht einsetzen?','Definitionsmenge'],
 'ag2:formel':['Erst 30 % Rabatt, dann 20 % Steuer: Sind das zusammen 10 % Rabatt?','Faktoren verketten'],'ag2:linfall':['Jede Woche kommen $a$ Euro aufs Konto. Wann sind es $b$?','Drei Fälle'],
 'ag2:quadrat':['Wie oft berührt das Seil das Wasser?','Zwei, eine, keine'],'ag2:ungl':['Warum dreht sich das Zeichen, wenn man durch −3 teilt?','Zeichen drehen'],
 'ag2:lgs':['Zwei gerade Straßen: Kreuzen sie sich immer?','Zwei Geraden'],
 'ag4:dreieck':['Wie steil darf eine Rollstuhlrampe sein?','Sinus, Cosinus, Tangens'],'ag4:kreis':['Gleiche Höhe, zwei Gondeln: Wie kann das sein?','Einheitskreis'],
 'fa1:eindeutig':['Jedem x genau ein y: Hält der Graph das ein?','Funktion oder nicht?'],'fa1:eigensch':['Was erzählt eine Temperaturkurve über den Tag?','Eigenschaften lesen'],
 'fa1:schnitt':['Zwei Tarife: Ab wie vielen Minuten ist welcher günstiger?','Schnittpunkt'],
 'fa2:darst':['Zwei Punkte reichen. Wie werden daraus $k$, $d$ und die Gleichung?','Punkte, Tabelle, Gleichung'],'fa2:kd':['Was machen $k$ und $d$ mit der Geraden?','k und d'],
 'fa2:schritt':['Wie hoch steht das Wasser ein paar Stunden später?','Gleicher Schritt, gleicher Zuwachs'],'fa2:modell':['Kommt pro Schritt gleich viel dazu?','Differenzen prüfen'],'fa5:modell':['Wird pro Schritt mit derselben Zahl multipliziert?','Quotienten prüfen'],'fa2:prop':['Doppelt so viel vom einen. Was passiert mit dem anderen?','Direkt und indirekt'],
 'fa3:potenz':['Was macht die Hochzahl mit dem Graphen?','Fünf Grundformen'],
 'fa4:grad':['Was verraten Grad und Vorzeichen über den Graphen?','Grad und Verlauf'],'fa4:argument':['Der Wert ist bekannt. An welchen Stellen wird er erreicht?','Wert sucht Stelle'],
 'fa4:new':['Wie viele Nullstellen, Extremstellen und Wendestellen sind höchstens möglich?','N, E, W zählen'],
 'fa5:prozent':['Plus 50 %, minus 50 %: Alles wieder beim Alten?','Prozent als Faktor'],'fa5:expo':['Wachsen oder schrumpfen: Wer entscheidet das?','c und a'],
 'fa5:vergleich':['Taschengeld: plus 20 € oder plus 20 % im Monat?','Plus gegen mal'],'fa5:hwz':['Wie lange wirkt der Kaffee noch?','Halbwertszeit'],
 'fa1:tabgraph':['Wie wird aus einer Tabelle ein Graph?','Tabelle und Graph'],'fa1:ablesen':['Wie warm ist es um 12 Uhr, und wann hat es 16 °C?','Wert oder Argument'],'fa1:modell':['Wie lange stimmt ein Modell?','Gültigkeitsbereich'],'fa1:mehrvar':['Was passiert mit dem Volumen, wenn der Radius doppelt so groß wird?','Faktoren'],'fa3:potab':['Stärkere Lampe oder mehr Tageslicht: Was ändert den Graphen wie?','Strecken und verschieben'],'fa3:hyperbel':['Doppelt so viele Leute: Was zahlt dann jeder?','Das Produkt bleibt'],'fa6:viertel':['Wo ist der Sinus am höchsten?','Viertel der Periode'],'fa6:sinvgl':['Welcher Graph schlägt höher aus, welcher schwingt schneller?','Zwei Graphen vergleichen'],'fa6:versch':['Wie wird aus dem Sinus der Cosinus?','Verschieben'],'fa6:riesenrad':['Wann ist die Gondel wieder ganz oben?','Eine Periode'],'fa6:sinus':['Lauter oder höher: Was machen $a$ und $b$ mit einem Ton?','a und b'],'fa6:tangente':['Wie steil ist der Sinus an jeder Stelle?','Steigung abtasten'],
 'an1:bars':['Um wie viel ist das Kinoticket teurer geworden?','Absolut, relativ, Faktor'],'an1:secant':['Wie schnell ist man in einem einzigen Augenblick?','Sekante wird Tangente'],
 'an1:translate':['„Minus 15 Liter pro Minute“: Wie wird daraus ein ganzer Satz?','Sätze übersetzen'],
 'an2:werkstatt':['Welche Regel ist bei welchem Schritt dran?','Regeln anwenden'],'an2:stauch':['Der Graph wird gestaucht. Was macht das mit der Steigung?','Faktor k'],
 'an2:zahlen':['Gegeben sind nur $f^\\prime(2)$ und $g^\\prime(2)$. Wie groß ist $h^\\prime(2)$?','Mit Werten rechnen'],
 'an3:trace':['Was verrät die Steigung über die Radtour?','f und f′'],'an3:plusc':['Gleiche Steigung, andere Höhe: Woher kommt das $+C$?','Das + C'],
 'an3:new':['Zwei Graphen. Wer ist die Ableitung von wem?','N, E, W'],'an3:vz':['Bergauf und immer steiler: Was sagen die Vorzeichen?','Vorzeichen lesen'],
 'an4:streifen':['Wie misst man einen Weg, wenn der Tacho schwankt?','Streifen summieren'],'an4:flaeche':['Wie viel Wasser kommt zwischen $a$ und $b$ dazu?','Hauptsatz'],
 'an4:pendel':['Kontostand oder bewegtes Geld: Was zählt das Integral?','Saldo oder Fläche'],'an4:teich':['Wann ist am meisten Wasser im Teich?','Rate und Bestand'],
 'ws2:grundraum':['Zwei Würfel: Warum kommt die Summe 7 öfter als die 12?','Grundraum'],'ws2:haeufig':['Wie oft landet ein Reißnagel auf dem Rücken?','Schätzen durch Probieren'],
 'ws2:baum':['Wie wahrscheinlich sind zwei rote Kugeln hintereinander?','Baumdiagramm'],'ws2:binko':['Auf wie viele Arten kann man zweimal treffen?','Binomialkoeffizient'],
 'ws3:rad':['Lohnt sich dieses Glücksrad?','Erwartungswert'],'ws3:galton':['Wo landen die meisten Kugeln?','Galtonbrett'],
 'ws3:binom':['200 Tickets verkauft. Wie wahrscheinlich kommen mehr als 190 Fluggäste?','Grenzen setzen'],'ws3:glocke':['Wie wahrscheinlich sind genau 500,000 ml?','Glockenkurve'],

 't2:steil':['Wann wächst etwas am schnellsten?','Bestand und Änderungsrate'],'t2:rate':['Die Ladeleistung ist bekannt. Wie voll ist der Akku?','Rate und Menge'],'t2:steck':['Wie viele Angaben legen eine Parabel fest?','Bedingungen'],
 't2:zwei':['Zwei Volkszählungen: Wie viel Prozent pro Jahr?','Zwei Werte'],'t2:modell':['Vier Texte. Welches Modell steckt dahinter?','Modell wählen'],
 'ws3:intervall':['Ab wann ist ein Wert ungewöhnlich?','Intervalle und Quantile']};
const HL={ws1:['Daten lesen.','Nichts glauben.'],ag3:['Zahlen mit','Richtung'],ag1:['Wo wohnt','die Zahl?'],ag2:['Erst übersetzen,','dann rechnen.'],ag4:['Drei Seiten,','ein rechter Winkel'],
 fa1:['Jedem x','genau ein y'],fa2:['Pro Schritt','gleich viel dazu'],fa3:['Die Hochzahl','macht die Form'],fa4:['Hügel, Täler,','Nullstellen'],fa5:['Pro Schritt','mal dieselbe Zahl'],
 fa6:['Höhe a,','Tempo b'],an1:['Um wie viel?','Wie schnell?'],an2:['Vier Regeln,','dann Routine'],an3:['Bergauf, Gipfel,','bergab'],an4:['Viele Streifen,','ein Ganzes'],
 ws2:['Richtig zählen','statt raten'],ws3:['Viele Zufälle','haben eine Form'],t2:['Muster erkennen,','dann rechnen']};
const TXT=window.TXT,CLAIMS=TXT.CLAIMS;
const LBL={merke:'Merke',falle:'Denkfalle',weg:'Vorgerechnet',zuord:'Zuordnen',check:'Matura-Aufgabe',kontext:'Im Kontext',text:''};
const gOf=slug=>slug==='t2'?M.T2:M.G.find(g=>M.slug(g.code)===slug);
const KN=M.KERN.length,kern=()=>M.KERN.filter(k=>data.gk[k]).length;
/* In den Behauptungen stehen die Anführungszeichen schon außen */
const zit=t=>t.replace(/„/g,'‚').replace(/“/g,'‘');
const wer=x=>x.g===M.T2?'Teil 2, Muster '+x.i:x.gk+', '+oft(x);
const oft=x=>x.gk==='WS 3.4'||x.gk==='WS 3.5'?'neu ab Mai 2027':x.n?'kam '+x.n+'-mal in 17 Terminen':'kam seit 2021 nicht';
const per=g=>M.nf(g.n/17);
const hours=()=>M.doneAll(data);
const rank=h=>h>=72?'Kapitänsstreifen':h>=50?'Langstrecke':h>=20?'Linienflug':h>=5?'Erste Soloflüge':'Am Start';
function load(slug,cb){if(window.GKDATA&&GKDATA[slug]){cb();return}const sc=document.createElement('script');sc.src='gk-'+slug+'.js';
  sc.onload=()=>{let n=0;const go=()=>{if(window.katex||n++>30)cb();else setTimeout(go,100)};go()};sc.onerror=()=>{app.innerHTML='<p class="pad">Die Datei für dieses Gebiet fehlt.</p>'};document.head.appendChild(sc)}
const nextOf=()=>{const x=M.next(data);return x&&{g:x.g,s:M.slug(x.g.code),n:x.n,t:x.s.t}};
const BEAM='<button type="button" class="bm" data-beamer aria-pressed="false" title="Heller Hintergrund und größere Schrift für den Beamer">Beamer</button>';
const head=cur=>'<header class="top"><a class="brand" href="index.html"><svg width="30" height="30" viewBox="0 0 34 34" aria-hidden="true"><circle cx="17" cy="17" r="15" fill="none" stroke="#FFB547" stroke-width="2"/><path d="M6 19 L17 13 L28 19" fill="none" stroke="#5CE1E6" stroke-width="2.5" stroke-linecap="round"/><circle cx="17" cy="13" r="2.5" fill="#FFB547"/></svg>Maturatrainer</a>'+
  '<nav class="main" aria-label="Bereiche"><a href="grundkompetenzen.html"'+(cur?' aria-current="page"':'')+'>Lernen</a><a href="probematura.html#ueben">Üben</a><a href="probematura.html">Probematura</a><a href="allgemeines.html">Prüfungstipps</a></nav>'+
  BEAM+'<a class="hrs" href="grundkompetenzen.html#plan" title="Wochenplan ansehen und Stand sichern">'+ic(PLANE,18)+'<b>'+hours()+'</b> von 72 Stationen<i>'+rank(hours())+'</i></a></header>';

/* ---------- Übersicht: Kernroute und alle Gebiete ---------- */
function tile(g,nx){const s=M.slug(g.code),dn=M.done(data,g);
  return '<a class="tile'+(nx&&nx.s===s?' nx':'')+(dn>=g.tot?' all':'')+'" href="'+LERN+'#'+s+'" data-area="'+g.a+'" style="--n:'+g.n+';--k:'+g.tot+'">'+pic(s)+'<span class="tn">'+(TN[g.code]||g.name)+'</span>'+(HL[s]?'<span class="tg">'+HL[s].join(' ')+'</span>':'')+
    '<span class="bx" role="img" aria-label="'+dn+' von '+g.tot+' Stationen geschafft">'+Array.from({length:g.tot},(_,i)=>'<i'+(i<dn?' class="on"':'')+'></i>').join('')+'</span><span class="tc">'+g.code+'</span><span class="ts">rund '+per(g)+' pro Matura</span></a>'}
function columns(nx){return '<div class="mosaic">'+AREAS.map(a=>'<section class="mc" data-area="'+a+'"><h2><b>'+ANAME[a]+'</b><small>'+ARANGE[a]+'</small></h2><div class="mt">'+M.G.filter(g=>g.a===a).sort((x,y)=>y.n-x.n).map(g=>tile(g,nx)).join('')+'</div></section>').join('')+'</div>'}
function overview(){document.title='Lernen · Maturatrainer';ST=null;const nx=M.next(data),k=kern(),w=woche(),off=w.l.filter(x=>!data.gk[x.gk]).length,f=M.rep.faellig(data),fn=f.res.length+f.wv.length+f.gz.length;
  app.innerHTML='<div class="wrap">'+head(1)+'<section class="kern"><div class="kn-t"><h1>Kernroute</h1><p>Diese '+KN+' Stationen bringen rund zwei Drittel der Aufgaben von Teil 1, zwei davon sind der neue Stoff zur Normalverteilung. Danach kommen die Muster für Teil 2. Alles Übrige ist Zusatz.</p></div>'+
    '<ol class="kn-l">'+M.KERN.map(gk=>{const x=M.find(gk);if(!x)return '';const d=!!data.gk[gk],n=nx&&nx.s.gk===gk;return '<li><a href="#'+x.s+'-'+x.i+'" data-area="'+x.g.a+'" class="'+(d?'dn':'')+(n?' nx':'')+'" title="'+x.t+', '+oft(x)+'" aria-label="'+gk+' '+x.t+(d?', geschafft':'')+'">'+(d?I.check:'')+gk+'</a></li>'}).join('')+'</ol>'+
    '<div class="kn-g">'+(nx?'<a class="btn pri big" href="#'+nx.s.s+'-'+nx.n+'"><span>'+(k?'Weiter':'Los geht’s')+': '+nx.s.t+'</span>'+I.right+'</a><span class="kn-n">'+wer(nx.s)+', rund '+nx.s.m+' Minuten</span>':'<a class="btn pri big" href="probematura.html"><span>Zur Probematura</span>'+I.right+'</a><span class="kn-n">Alle Stationen sind geschafft.</span>')+'</div>'+
    '<a class="kn-w" href="#plan"><b>'+(w.l.length?off?'Diese Woche noch '+off+(off===1?' Station':' Stationen'):'Wochenziel geschafft':'Diese Woche: Probematura')+'</b><span>'+(fn?fn+(fn===1?' Aufgabe':' Aufgaben')+' zum Wiederholen fällig. ':'')+'Wochenplan bis zur Matura</span>'+I.right+'</a></section>'+
    '<section class="ovh"><h2>Alle Gebiete</h2><p>Vier Spalten, je sechs Aufgaben in Teil 1. Je höher ein Feld, desto öfter kommt das Gebiet.</p></section>'+columns(nextOf())+
    '<a class="t2k" href="#t2" data-area="T2">'+pic('t2')+'<span><b>Muster für Teil 2</b><small>Fünf Ansätze, die in den Teil-2-Aufgaben seit 2021 immer wieder vorkommen</small></span><span class="bx" role="img" aria-label="'+M.done(data,M.T2)+' von 5 geschafft">'+Array.from({length:5},(_,i)=>'<i'+(i<M.done(data,M.T2)?' class="on"':'')+'></i>').join('')+'</span>'+I.right+'</a></div>';window.scrollTo(0,0)}

/* ---------- Wochenplan ---------- */
const TERMINE=[['2027-05-10','Mai 2027'],['2027-09-21','September 2027'],['2028-01-13','Jänner 2028']],TAG=864e5;
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const dt=(d,o)=>d.toLocaleDateString('de-AT',o||{day:'numeric',month:'long'});
const mon=d=>{const x=new Date(d);x.setHours(0,0,0,0);x.setDate(x.getDate()-(x.getDay()+6)%7);return x};
const plus=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
/* Stationen der Reihe nach auf höchstens n Wochen verteilen, jede Woche ungefähr gleich viele Minuten, keine Woche dazwischen leer */
function verteile(L,n){n=Math.max(1,Math.min(n,L.length));const o=Array.from({length:n},()=>[]),S=L.reduce((s,x)=>s+x.m,0)||1;let c=0;L.forEach(x=>{o[Math.min(n-1,Math.floor((c+x.m/2)/S*n))].push(x);c+=x.m});return o.filter(w=>w.length)}
/* Plan ab dieser Woche. Die Stationen der laufenden Woche bleiben fest (data.plan.wo), der Rest verteilt sich jede Woche neu auf das, was noch offen ist. */
function plan(){const P=data.plan=data.plan||{},heute=new Date(),h=iso(heute);if(!P.ziel||P.ziel<h)P.ziel=(TERMINE.find(t=>t[0]>=h)||[iso(plus(heute,140))])[0];
  const m=mon(heute),z=new Date(P.ziel+'T12:00'),n=Math.max(0,Math.round((mon(z)-m)/(7*TAG))),pm=Math.min(3,Math.floor(n/3)),l=Math.max(1,n-pm);
  const Q=M.queue(data).filter(x=>P.alles||x.g===M.T2||M.KERN.includes(x.gk)),key=iso(m)+P.ziel+(P.alles?1:0);
  if(!P.wo||P.wo.k!==key){P.wo={k:key,l:n&&Q.length?verteile(Q,l)[0].map(x=>x.gk):[]};save()}
  const wo=P.wo.l.map(M.find).filter(Boolean),R=Q.filter(x=>!P.wo.l.includes(x.gk));
  return {P,m,z,n,pm,wo,rest:l>1?verteile(R,l-1):[],frei:n-pm,tage:Math.round((new Date(P.ziel+'T00:00')-new Date(h+'T00:00'))/TAG),offen:R.length+wo.filter(x=>!data.gk[x.gk]).length}}
const woche=()=>({l:plan().wo});
const min=L=>L.reduce((s,x)=>s+x.m,0);
function planSeite(){ST=null;const p=plan(),P=p.P,f=M.rep.faellig(data),fn=f.res.length+f.wv.length+f.gz.length,sp=(i,e)=>dt(plus(p.m,7*i),{day:'numeric',month:'numeric'})+' bis '+dt(plus(p.m,7*i+6),{day:'numeric',month:'numeric'}),nx=M.next(data),fertig=p.wo.length&&p.wo.every(x=>data.gk[x.gk]);
  document.title='Wochenplan · Maturatrainer';
  const st=x=>'<li><a href="#'+x.s+'-'+x.i+'"'+(data.gk[x.gk]?' class="dn"':'')+' data-area="'+x.g.a+'"><span class="no">'+(data.gk[x.gk]?I.check:'')+'</span><span><strong>'+x.t+'</strong><small>'+wer(x)+'</small></span><em>'+(data.gk[x.gk]?'geschafft':x.m+' min')+'</em></a></li>';
  app.innerHTML='<div class="wrap">'+head(1)+'<a class="back" href="#">'+I.left+'<span>Alle Gebiete</span></a><section class="ovh"><h1>Wochenplan</h1><p>'+(p.tage>0?'Noch '+p.tage+' Tage bis zur schriftlichen Matura am '+dt(p.z,{day:'numeric',month:'long',year:'numeric'})+'.':'Heute ist es so weit. Viel Erfolg!')+' '+(p.offen?'Offen sind '+p.offen+' Stationen'+(P.alles?'.':' der Kernroute und von Teil 2.'):'Alle geplanten Stationen sind geschafft.')+'</p></section>'+
    '<div class="pl-e"><div class="seg" role="group" aria-label="Maturatermin">'+TERMINE.map(t=>'<button type="button" data-ziel="'+t[0]+'" aria-pressed="'+(P.ziel===t[0])+'">'+t[1]+'</button>').join('')+'</div><label>anderes Datum <input type="date" class="inp" value="'+P.ziel+'" min="'+iso(new Date())+'"></label><div class="seg" role="group" aria-label="Umfang"><button type="button" data-um="0" aria-pressed="'+!P.alles+'">Kern und Teil 2</button><button type="button" data-um="1" aria-pressed="'+!!P.alles+'">alle Stationen</button></div></div>'+
    '<section class="pl-w"><h2>Diese Woche <small>'+sp(0)+(p.wo.length?', rund '+min(p.wo)+' Minuten':'')+'</small></h2>'+(p.wo.length?'<ol class="pl-s">'+p.wo.map(st).join('')+'</ol>':'<p>'+(p.offen?'Die letzten Wochen gehören den Probematuren: eine im Ernstfall schreiben, dann die Fehler üben.':'Die geplanten Stationen sind geschafft. Schreiben Sie eine Probematura im Ernstfall und üben Sie danach die Fehler.')+'</p>')+
    '<div class="rw-nav">'+(fertig&&nx?'<a class="btn pri" href="#'+nx.s.s+'-'+nx.n+'"><span>Wochenziel geschafft. Vorarbeiten: '+nx.s.t+'</span>'+I.right+'</a>':'')+(p.wo.length?'':'<a class="btn pri" href="probematura.html">Probematura wählen</a>')+'<a class="btn" href="probematura.html#ueben">'+(fn?fn+(fn===1?' Aufgabe':' Aufgaben')+' wiederholen':'Zum Üben')+'</a></div></section>'+
    (p.rest.length||p.pm?'<section class="pl-r"><h2>So geht es weiter</h2><ol>'+p.rest.map((L,i)=>L.length?'<li><time>'+sp(i+1)+'</time><span>'+L.map(x=>'<a href="#'+x.s+'-'+x.i+'">'+x.t+'</a>').join('')+'</span><em>'+min(L)+' min</em></li>':'').join('')+(p.frei-1>p.rest.length?'<li><time>ab '+dt(plus(p.m,7*(p.rest.length+1)),{day:'numeric',month:'numeric'})+'</time><span>Zeit für Zusatz-Stationen oder eine Probematura mit Hilfe</span><em></em></li>':'')+Array.from({length:p.pm},(_,i)=>'<li class="pm"><time>'+sp(p.n-p.pm+i)+'</time><span><a href="probematura.html">Probematura im Ernstfall</a>, danach die Fehler üben</span><em>4,5 h</em></li>').join('')+'</ol><p class="mft">Jede Woche wird neu gerechnet: Was offen bleibt, verteilt sich auf die Wochen danach. Dazu kommen Aufgaben zum Wiederholen.</p></section>':'')+sichern()+'</div>';
  app.querySelectorAll('[data-ziel]').forEach(b=>b.onclick=()=>{P.ziel=b.dataset.ziel;save();planSeite()});app.querySelector('.pl-e input').onchange=e=>{if(e.target.value>=iso(new Date())){P.ziel=e.target.value;save();planSeite()}};
  app.querySelectorAll('[data-um]').forEach(b=>b.onclick=()=>{P.alles=b.dataset.um==='1';save();planSeite()});sichernInit();window.scrollTo(0,0)}

/* ---------- Stand sichern: ein Code mit dem Wesentlichen (Stationen, Wiederholungen, Punkte), beim Einlesen wird nur ergänzt ---------- */
const tg=t=>Math.floor((t||0)/TAG),zt=n=>n*TAG+TAG/2;
function auszug(){const o={v:1,g:Object.keys(data.gk).filter(k=>data.gk[k]),z:{},w:{},r:{},p:{},l:(data.v2||{}).last||'',d:(data.plan||{}).ziel||''},U=(data.ue||{}).res||{};
  Object.keys(data.gz||{}).forEach(k=>{const x=data.gz[k];o.z[k]=x.d!=null?[x.s||0,tg(x.d)]:[x.s||0]});Object.keys(data.wv||{}).forEach(k=>{const x=data.wv[k],y=M.rep.an(x);o.w[k]=[x.h,x.n,tg(x.t),y.s,tg(y.d)]});
  Object.keys(U).forEach(k=>{const x=U[k],y=M.rep.an(x);o.r[k]=[x.p,tg(x.t),x.h||0].concat(y?[y.s,tg(y.d)]:[])});Object.keys(data.pm||{}).forEach(k=>{const x=data.pm[k];if(typeof x.points==='number')o.p[k]=[x.points,tg(x.ts)]});return o}
const b64=u=>{let s='';u.forEach(c=>{s+=String.fromCharCode(c)});return btoa(s)},un64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const strom=async(u,S)=>new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(S)).arrayBuffer());
async function packen(){const u=new TextEncoder().encode(JSON.stringify(auszug()));return window.CompressionStream?'MT1.'+b64(await strom(u,new CompressionStream('deflate-raw'))):'MT0.'+b64(u)}
async function lesen(t){const m=String(t).replace(/\s/g,'').match(/MT([01])\.([A-Za-z0-9+/=]+)/);if(!m)throw 0;let u=un64(m[2]);if(m[1]==='1')u=await strom(u,new DecompressionStream('deflate-raw'));const o=JSON.parse(new TextDecoder().decode(u));if(o.v!==1||!Array.isArray(o.g))throw 0;return o}
function ergaenze(o){o.g.forEach(k=>{if(M.find(k)&&!data.gk[k])data.gk[k]=true});data.gz=data.gz||{};data.wv=data.wv||{};data.pm=data.pm||{};const U=data.ue=data.ue||{};U.res=U.res||{};
  const neu=(a,t)=>!a||tg(a.t)<t;Object.keys(o.z||{}).forEach(k=>{const x=o.z[k];if(!data.gz[k])data.gz[k]=x.length>1?{s:x[0],d:zt(x[1])}:{s:x[0]}});
  Object.keys(o.w||{}).forEach(k=>{const x=o.w[k];if(neu(data.wv[k],x[2])&&/^[a-z]{1,2}\d-\d+-\d+-a$/.test(x[0]))data.wv[k]={h:x[0],n:String(x[1]).replace(/[<>&]/g,''),t:zt(x[2]),s:x[3],d:zt(x[4])}});
  Object.keys(o.r||{}).forEach(k=>{const x=o.r[k];if(neu(U.res[k],x[1]))U.res[k]=Object.assign({p:+x[0],t:zt(x[1]),h:+x[2]},x.length>3?{s:x[3],d:zt(x[4])}:{})});
  Object.keys(o.p||{}).forEach(k=>{const x=o.p[k],a=data.pm[k]=data.pm[k]||{};if(typeof a.points!=='number'||tg(a.ts)<x[1]){a.points=+x[0];a.ts=zt(x[1])}});
  if(!data.v2.last&&/^[a-z]{1,2}\d-\d+$/.test(o.l))data.v2.last=o.l;if(/^\d{4}-\d\d-\d\d$/.test(o.d)){data.plan=data.plan||{};data.plan.ziel=o.d}save()}
const sichern=()=>'<section class="sich" id="sichern"><h2>Stand sichern</h2><p>Der Fortschritt liegt nur in diesem Browser. Safari auf iPad und iPhone kann ihn löschen, wenn die Seite länger als eine Woche nicht geöffnet wird. Zwei Dinge helfen: die Seite über „Teilen“ zum Home-Bildschirm hinzufügen und ab und zu den Code sichern. Mit dem Code nehmen Sie den Stand auch auf ein anderes Gerät mit.</p>'+
  '<div class="si-g"><div><h3>Sichern</h3><div class="ctl"><button type="button" class="btn pri" data-si="copy">Code kopieren</button><button type="button" class="btn" data-si="file">Als Datei speichern</button></div><textarea class="inp" readonly rows="3" aria-label="Sicherungscode"></textarea><p class="fn" data-m="aus">Enthalten sind geschaffte Stationen, Wiederholungen und Punkte, nicht die einzelnen Antworten der Probematuren.</p></div>'+
  '<div><h3>Einlesen</h3><textarea class="inp" rows="3" placeholder="Code hier einfügen" aria-label="Code zum Einlesen"></textarea><div class="ctl"><button type="button" class="btn" data-si="read">Code prüfen</button><label class="btn">Datei öffnen<input type="file" accept=".txt,text/plain" hidden></label></div><p class="fn" data-m="ein" aria-live="polite">Beim Einlesen geht nichts verloren, der Stand wird nur ergänzt.</p></div></div></section>';
function sichernInit(){const B=app.querySelector('.sich'),[aus,ein]=B.querySelectorAll('textarea'),m=k=>B.querySelector('[data-m="'+k+'"]');packen().then(c=>{aus.value=c});
  B.querySelector('[data-si="copy"]').onclick=()=>{const ok=()=>{m('aus').textContent='Kopiert. Fügen Sie den Code in eine Notiz oder ein Mail an sich selbst ein.'},alt=()=>{aus.focus();aus.select();let k=false;try{k=document.execCommand('copy')}catch(e){}if(k)ok();else m('aus').textContent='Der Code ist markiert. Kopieren Sie ihn mit „Kopieren“ aus dem Menü.'};if(navigator.clipboard)navigator.clipboard.writeText(aus.value).then(ok,alt);else alt()};
  B.querySelector('[data-si="file"]').onclick=()=>{const a=document.createElement('a'),u=URL.createObjectURL(new Blob([aus.value],{type:'text/plain'}));a.href=u;a.download='maturatrainer-stand-'+iso(new Date())+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(u),2000)};
  const pruef=()=>lesen(ein.value).then(o=>{const p=m('ein'),n=o.g.length,q=Object.keys(o.p||{}).length;p.innerHTML='Der Code enthält '+n+(n===1?' geschaffte Station':' geschaffte Stationen')+(q?' und '+q+(q===1?' Probematura':' Probematuren'):'')+'. <button type="button" class="btn pri">Übernehmen</button>';p.querySelector('button').onclick=()=>{ergaenze(o);planSeite();const x=app.querySelector('[data-m="ein"]');x.textContent='Übernommen. Hier sind jetzt '+Object.keys(data.gk).filter(k=>data.gk[k]).length+' Stationen geschafft.';x.scrollIntoView({block:'center'})}}).catch(()=>{m('ein').textContent='Das ist kein gültiger Code. Er beginnt mit MT1 und muss vollständig eingefügt sein.'});
  B.querySelector('[data-si="read"]').onclick=pruef;B.querySelector('input[type=file]').onchange=e=>{const f=e.target.files[0];if(f)f.text().then(t=>{ein.value=t.trim();pruef()})}}

/* ---------- Gebiet: Auftakt und Stationen ---------- */
const same=(a,b)=>{const w=t=>t.toLowerCase().replace(/[^a-zäöüß ]/g,'').split(/\s+/).filter(x=>x.length>2),A=w(a),B=new Set(w(b));return A.length&&A.filter(x=>B.has(x)||[...B].some(y=>y.slice(0,5)===x.slice(0,5))).length>=A.length*.6};
function gebiet(slug){load(slug,()=>{const G=GKDATA[slug],g=gOf(slug),W=(window.GKW||{})[slug]||{};document.title=G.title+' · Maturatrainer';ST=null;
  const L=G.stations,first=L.findIndex(s=>!data.gk[s.gk]),at=first<0?0:first,dn=M.done(data,g),hl=HL[slug];
  const fw=(L[0].blocks.find(b=>b.t==='widget'&&!b.heft)||{}).id;
  app.innerHTML='<div class="wrap" data-area="'+g.a+'">'+head(1)+'<a class="back" href="#">'+I.left+'<span>Alle Gebiete</span></a>'+
    '<section class="gh"><div class="gh-t"><p class="kick">'+(g===M.T2?'Teil 2':G.code)+' · '+ANAME[g.a]+'</p><h1>'+(hl?hl[0]+' <em>'+hl[1]+'</em>':G.title)+'</h1>'+(hl?'<p class="gh-n">'+G.title+'</p>':'')+(hl&&same(hl.join(' '),G.motto||'')?'':'<p class="motto">'+md(G.motto||'')+'</p>')+'<p class="intro">'+md(G.intro||'')+'</p>'+
    '<p class="facts">'+(g===M.T2?'<span>vier Aufgaben, 12 von 36 Punkten</span>':'<span>rund <b>'+per(g)+'</b> Aufgaben pro Matura</span>')+'<span><b>'+L.length+'</b> Stationen</span></p></div><div class="gh-f">'+(fw&&W[fw]?'<div class="fig"></div><div class="ctlw"></div><p class="gh-c">Zum Anfassen: probieren Sie es gleich aus.</p>':pic(slug))+'</div>'+
    '<div class="go"><div><b>'+(dn>=L.length?'Alles geschafft. Noch eine Runde?':dn?'Weiter, wo Sie aufgehört haben':'Bereit für den ersten Schritt?')+'</b><span>Station '+(at+1)+': '+L[at].title+'</span></div><a class="btn pri big" href="#'+slug+'-'+(at+1)+'"><span>'+(dn?'Weiter':'Los geht’s')+'</span>'+I.right+'</a></div></section>'+
    '<ol class="sts">'+L.map((s,i)=>{const d=!!data.gk[s.gk],x=M.find(s.gk);return '<li><a href="#'+slug+'-'+(i+1)+'"'+(d?' class="dn"':'')+'><span class="no">'+(d?I.check:i+1)+'</span><span class="st-t"><strong>'+s.title+'</strong><span class="z">'+md(s.ziel||'')+'</span>'+(x&&g!==M.T2?'<span class="kq">'+(M.KERN.includes(s.gk)?'<b>Kern</b>':'')+oft(x)+'</span>':'')+'</span><span class="stt">'+(d?'geschafft':x?'rund '+x.m+' min':'')+'</span></a></li>'}).join('')+'</ol>'+
    '<p class="links"><a href="#'+slug+'-s">Spickzettel: alle Formeln auf einen Blick</a>'+(g===M.T2?'<a href="probematura.html#ueben-t2">Eine ganze Teil-2-Aufgabe üben</a>':'<a href="heft-'+slug+'.pdf" download>Lernheft als PDF</a>')+'</p></div>';
  const fg=app.querySelector('.gh-f .fig');if(fg){W[fw](fg,app.querySelector('.gh-f .ctlw'),G);fit(fg)}window.scrollTo(0,0)})}
function spick(slug){load(slug,()=>{const G=GKDATA[slug],g=gOf(slug);ST=null;
  app.innerHTML='<div class="wrap" data-area="'+g.a+'">'+head(1)+'<a class="back" href="#'+slug+'">'+I.left+'<span>'+G.title+'</span></a><section class="ovh"><h1>Spickzettel</h1><p>Alle Formeln dieses Gebiets auf einen Blick.</p></section><div class="spw"><table class="spick"><thead><tr>'+(G.spickkopf||['Maß','Formel','Frage','Einheit']).map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+G.spick.map(r=>'<tr><td><b>'+r[0]+'</b></td><td class="f">'+tex('\\displaystyle '+r[1])+'</td><td>'+md(r[2])+'</td><td>'+md(r[3])+'</td></tr>').join('')+'</tbody></table></div></div>';window.scrollTo(0,0)})}

/* ---------- Abbildung so groß wie möglich ---------- */
/* Probiert beide Anordnungen (Bedienung daneben oder darüber und darunter) und nimmt die mit der größeren Abbildung, die noch auf den Bildschirm passt. */
/* Beschriftungen in schmaleren Anordnungen um 12 % größer: über font-size, weil Safari ein CSS-scale an SVG-Text um den Nullpunkt der Grafik rechnet und alles verschiebt */
function grow(fig){const m=fig.closest('.scn-main'),on=!!m&&/\b(side|mix)\b/.test(m.className);fig.querySelectorAll('svg text:not([transform])').forEach(t=>{let o=t.dataset.g;if(o===undefined){o=t.getAttribute('font-size');if(!o||isNaN(+o))return;t.dataset.g=o}t.setAttribute('font-size',(on?+o*1.12:+o).toFixed(2))})}
function fit(fig){if(!fig.__mo){fig.__mo=new MutationObserver(()=>grow(fig));fig.__mo.observe(fig,{childList:true,subtree:true})}fit0(fig);grow(fig)}
function fit0(fig){const sv=fig.querySelector('svg');if(!sv||!sv.viewBox||!sv.viewBox.baseVal.width)return;const r=sv.viewBox.baseVal.width/sv.viewBox.baseVal.height;fig.style.setProperty('--r',r.toFixed(3));
  const m=fig.closest('.scn-main');if(!m)return;const key=r.toFixed(2)+'|'+innerWidth+'x'+innerHeight;if(fig.__fit===key)return;fig.__fit=key;
  if(matchMedia('(max-width:900px),(orientation:portrait)').matches){m.className='scn-main side';return}
  const cw=m.querySelector('.ctlw'),kids=cw?[...cw.children]:[],tabs=kids.filter(e=>e.classList.contains('ctl')&&e.querySelector('.seg')).length;
  fig.style.gridRow=(tabs+1)+' / 25';
  const scn=m.closest('.scn'),lim=innerHeight-56-70-62,sc=c=>{m.className='scn-main '+c;const b=fig.getBoundingClientRect(),w=Math.min(b.width,b.height*r),h=Math.min(b.height,b.width/r),o=scn.getBoundingClientRect().height-lim,cut=kids.some(e=>e.scrollWidth>e.clientWidth+6);return w*h*(o<=10?1:Math.max(.15,.7-o/200))*(cut?.5:1)};
  /* drei Anordnungen: Bedienung darüber und darunter, daneben, oder Reiter oben und der Rest daneben */
  if(fig.dataset.lay){m.className='scn-main '+fig.dataset.lay;return}
  const cand=['wide','side'].concat(tabs&&kids.length>tabs?['mix']:[]);let best='side',bs=-1;cand.forEach(c=>{const v=sc(c)*(c==='wide'?1:1.04);if(v>bs){bs=v;best=c}});m.className='scn-main '+best}

/* ---------- Auftrag auf der Bühne ---------- */
/* TXT.VOR[key][i]=[Frage, Antworten, richtige Antwort, Auftrag]: zuerst tippen, dann an der Abbildung nachsehen */
/* Zeichnet neu, ohne das svg auszutauschen: Sonst reißt das Ziehen mit Finger oder Maus nach dem ersten Schritt ab. */
GKUTIL.bild=(fig,html)=>{const o=fig.querySelector('svg');if(!o){fig.innerHTML=html;return}
  const t=document.createElement('div');t.innerHTML=html;const n=t.firstElementChild;for(const a of n.attributes)o.setAttribute(a.name,a.value);o.replaceChildren(...n.childNodes)};
function auf(fig,list,key,box,onAll){let i=Math.min(data.au[key]||0,list.length),solved=false,tp=null;const n=list.length,V=TXT.VOR[key]||{},TP=TXT.TIP[key]||{};
  const dots=k=>'<span class="dots" aria-hidden="true">'+list.map((_,j)=>'<i class="'+(j<k?'on':'')+'"></i>').join('')+'</span>';
  const render=msg=>{if(i>=n){box.className='auf done';box.innerHTML='<span class="auf-k">'+I.check+'Alle '+n+' Aufträge gelöst'+dots(n)+'</span><p class="auf-q">Probieren Sie ruhig weiter. Darunter wartet der Merkstoff.</p><span class="auf-r"><button type="button" class="lnk" data-r>Noch einmal</button></span>';
      box.querySelector('[data-r]').onclick=()=>{i=0;solved=false;tp=null;data.au[key]=0;save();render()};onAll(true);return}
    const a=list[i],v=V[i],ask=v&&tp===null&&!solved,tip=a.tip||TP[i];box.className='auf'+(solved?' ok':ask?' ask':'');
    const head='<span class="auf-k">'+(solved?I.check:ask?I.bulb:TARGET)+(ask?'Erst tippen':'Auftrag '+(i+1)+' von '+n)+dots(i+(solved?1:0))+'</span>';
    if(ask){box.innerHTML=head+'<p class="auf-q">'+md(v[0])+'</p><div class="auf-t">'+v[1].map((o,k)=>'<button type="button" class="chip" data-tp="'+k+'">'+md(o)+'</button>').join('')+'</div>';
      box.querySelectorAll('[data-tp]').forEach(b=>b.onclick=()=>{tp=+b.dataset.tp;render();if(fig.__s)fig.__au.chk()});return}
    const gu=v&&tp!==null?(solved?(tp===v[2]?'<b class="tr">Gut getippt.</b> ':'<b class="tf">Getippt war '+md(v[1][tp])+'.</b> '):''):'';
    box.innerHTML=head+'<p class="auf-q">'+(solved?gu+md(msg||'Genau.'):md(v?v[3]:a.q))+'</p>'+(!solved&&v?'<p class="auf-h">Ihr Tipp: '+md(v[1][tp])+(msg?'. '+md(msg):'')+'</p>':!solved&&msg?'<p class="auf-h">'+md(msg)+'</p>':'')+
      '<span class="auf-r">'+(solved?'<button type="button" class="btn pri" data-n>'+(i+1<n?'Nächster Auftrag':'Fertig')+I.right+'</button>':(tip?'<button type="button" class="chip" data-t>'+I.bulb+'Tipp</button>':''))+'</span>';
    const bn=box.querySelector('[data-n]');if(bn)bn.onclick=()=>{i++;solved=false;tp=null;data.au[key]=i;save();render();if(fig.__s)fig.__au.chk()};
    const bt=box.querySelector('[data-t]');if(bt)bt.onclick=()=>render(tip)};
  let lm='';
  fig.__au={chk(){fit(fig);if(solved||i>=n||(V[i]&&tp===null))return;const s=fig.__s,a=list[i];if(!s)return;let ok=false;try{ok=a.ok(s)}catch(e){}
    if(ok){solved=true;lm='';render(a.yes||'Genau.');const st=fig.closest('.scn');if(st){st.classList.remove('hit');void st.offsetWidth;st.classList.add('hit')}}
    else if(a.no){let m='';try{m=a.no(s)||''}catch(e){}if(m!==lm){lm=m;render(m)}}}};
  render()}

/* ---------- Station: Schritte als Szenen ---------- */
let ST=null;
function steps(s){const out=[];let cur=null,lead=[];const has=s.blocks.some(b=>b.t==='widget'&&!b.heft);
  s.blocks.forEach((b,k)=>{if(b.heft)return;if(b.t==='widget'){cur={w:b,rest:lead,k};lead=[];out.push(cur)}else if(!cur&&has)lead.push({b,k});else{if(!cur){cur={w:null,rest:[],k};out.push(cur)}cur.rest.push({b,k})}});return out}
const sname=(T,j)=>{const x=T.steps[j];if(x.w){const q=LQ[T.slug+':'+x.w.id];if(q)return q[1]}return T.steps.length>1?'Schritt '+(j+1):T.s.title};
function station(slug,n,k,then){load(slug,()=>{const G=GKDATA[slug],W=(window.GKW||{})[slug]||{},s=G.stations[n-1];if(!s){gebiet(slug);return}
  ST={G,W,slug,n,s,steps:steps(s),k:0,g:gOf(slug)};document.title=s.title+' · '+G.title;data.v2.last=slug+'-'+n;save();
  app.innerHTML='<div class="frame" data-area="'+ST.g.a+'"><header class="lbar"><a class="back" href="#'+slug+'">'+I.left+'<span>'+G.title+'</span></a><div class="ttl"><span class="no">Station '+n+' von '+G.stations.length+'</span><strong>'+s.title+'</strong></div><nav class="tns" aria-label="Schritte dieser Station"></nav>'+BEAM+'</header>'+
    '<main class="body"></main><footer class="nbar"><a class="nb prev"></a><div class="nmid"></div><a class="nb next"></a></footer></div>';
  show(k||0);if(then)setTimeout(then,60)})}
const cn=(s,k)=>s.blocks[k].nr!=null?s.blocks[k].nr:s.blocks.slice(0,k).filter(b=>b.t==='check').length;
const sdKey=(T,j)=>T.s.gk+':'+j;
function stepDone(j){const T=ST;if(!data.sd[sdKey(T,j)]){data.sd[sdKey(T,j)]=1;save()}bars()}
/* Eine Station ist geschafft, sobald eine Matura-Aufgabe ernsthaft versucht wurde (auch falsch) */
function tried(){const T=ST,neu=!data.gk[T.s.gk];data.gk[T.s.gk]=true;if(neu){if(T.g!==M.T2)M.rep.start(data,T.s.gk);if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{})}data.sd[sdKey(T,T.k)]=1;save();finish(neu);bars()}
function bars(){const T=ST,k=T.k,N=T.G.stations.length,L=T.steps.length,dn=T.steps.filter((_,i)=>data.sd[sdKey(T,i)]).length;
  app.querySelector('.tns').innerHTML=L>1?T.steps.map((_,j)=>'<a href="#'+T.slug+'-'+T.n+'-'+(j+1)+'" class="'+(j===k?'cur':'')+(data.sd[sdKey(T,j)]?' ok':'')+'"'+(j===k?' aria-current="step"':'')+' aria-label="Schritt '+(j+1)+': '+sname(T,j)+'">'+(j+1)+'</a>').join(''):'';
  const gd=!!data.gk[T.s.gk],mid=app.querySelector('.nmid');mid.classList.toggle('gd',gd);
  mid.innerHTML=gd?'<b>'+I.check+'</b><span>Station geschafft</span>':k<L-1?'<b>'+dn+' / '+(L+1)+'</b><span>dann die Matura-Aufgabe</span>':'<button type="button" class="chip" data-zuma>Matura-Aufgabe'+I.down+'</button>';
  const pv=app.querySelector('.nb.prev'),nx=app.querySelector('.nb.next');
  if(k>0){pv.href='#'+T.slug+'-'+T.n+'-'+k;pv.innerHTML='<small>'+I.left+'Zurück zu Schritt '+k+'</small><b>'+sname(T,k-1)+'</b>'}
  else if(T.n>1){pv.href='#'+T.slug+'-'+(T.n-1);pv.innerHTML='<small>'+I.left+'Vorige Station</small><b>'+T.G.stations[T.n-2].title+'</b>'}
  else{pv.href='#'+T.slug;pv.innerHTML='<small>'+I.left+'Zurück</small><b>Zum Überblick</b>'}
  if(k<L-1){nx.href='#'+T.slug+'-'+T.n+'-'+(k+2);nx.innerHTML='<small>Weiter zu Schritt '+(k+2)+I.right+'</small><b>'+sname(T,k+1)+'</b>'}
  else if(T.n<N){nx.href='#'+T.slug+'-'+(T.n+1);nx.innerHTML='<small>Nächste Station'+I.right+'</small><b>'+T.G.stations[T.n].title+'</b>'}
  else{nx.href='#'+T.slug;nx.innerHTML='<small>Gebiet fertig'+I.right+'</small><b>Zum Überblick</b>'}
  nx.classList.toggle('rdy',k<L-1?!!data.sd[sdKey(T,k)]:gd)}
/* Merkformeln mit \\quad in Teile zerlegen, damit sie zwischen den Teilen umbrechen und nicht mitten in der Rechnung */
const mfx=f=>{const P=f.split(/\\q?quad(?![a-zA-Z])/),bal=p=>(p.match(/\{/g)||[]).length===(p.match(/\}/g)||[]).length;return P.length>1&&P.every(bal)?P.map(p=>'<span class="mfp">'+tex('\\displaystyle '+p)+'</span>').join(' '):tex('\\displaystyle '+f)};
function wk(x,id,fi){const b=x.b,T=ST;
  if(b.t==='merke')return '<section class="wk merke" id="w-'+x.k+'"><p class="wl">Merke</p>'+(b.title?'<h3>'+md(b.title)+'</h3>':'')+'<div class="mrows">'+b.rows.map(r=>'<div class="mr"><span class="mn">'+md(r[0])+'</span>'+(r[1]?'<span class="mf">'+mfx(r[1])+'</span>':'')+'<span class="md">'+md(r[2])+(r[3]?' <i>'+md(r[3])+'</i>':'')+'</span></div>').join('')+'</div>'+(b.foot?'<p class="mft">'+md(b.foot)+'</p>':'')+'</section>';
  if(b.t==='falle'){const cl=(CLAIMS[T.s.gk]||[])[fi];
    return '<section class="wk falle" id="w-'+x.k+'" data-fi="'+fi+'"><p class="wl">Denkfalle</p><blockquote>'+md(zit(cl?cl[0]:b.title))+'</blockquote><div class="yn">'+(cl?'<span>Stimmt das?</span><button type="button" class="btn" data-xyn="1">Stimmt</button><button type="button" class="btn" data-xyn="0">Stimmt nicht</button>':'<button type="button" class="btn" data-xyn="x">Auflösen</button>')+'</div><div class="sol" hidden><p class="verdict"></p>'+(cl?'<h3>'+md(b.title)+'</h3>':'')+b.p.map(p=>'<p>'+md(p)+'</p>').join('')+'</div></section>'}
  if(b.t==='check')return '<section class="wk check" id="w-'+x.k+'">'+AUFG.html(b,id)+'</section>';
  return '<section class="wk '+b.t+'" id="w-'+x.k+'">'+(b.t==='zuord'?'<p class="wl">Zuordnen</p>':'')+C.block(b,id)+'</section>'}
function show(k){const T=ST;k=Math.max(0,Math.min(T.steps.length-1,k));T.k=k;const x=T.steps[k],body=app.querySelector('.body'),b=x.w,last=k===T.steps.length-1;let fi=0;
  for(let j=0;j<k;j++)fi+=T.steps[j].rest.filter(y=>y.b.t==='falle').length;
  const q=b?(LQ[T.slug+':'+b.id]||[b.ctx||T.s.title])[0]:T.s.title,sub=b?(LQ[T.slug+':'+b.id]&&b.ctx?b.ctx:(!b.ctx?T.s.ziel:'')):T.s.ziel;
  const vo=k===0&&M.VOR[T.s.gk],vx=vo&&!data.gk[vo]&&M.find(vo),vh=vx?'<p class="vor">Vorher hilfreich: <a href="#'+vx.s+'-'+vx.i+'">'+vx.t+'</a></p>':'';
  const nt=t=>x.rest.filter(y=>y.b.t===t).length,ML={falle:'Denkfallen',check:'Matura-Aufgaben'},jump=x.rest.filter((y,i)=>LBL[y.b.t]&&x.rest.findIndex(z=>z.b.t===y.b.t)===i).map(y=>{const n=nt(y.b.t);return '<a href="#w-'+y.k+'" data-j="w-'+y.k+'">'+(n>1&&ML[y.b.t]?n+' '+ML[y.b.t]:LBL[y.b.t])+'</a>'}).join('');
  /* Stationen ohne Merke-Block bekommen die Kurzfassung als Merke */
  const kz=!T.s.blocks.some(y=>y.t==='merke'&&!y.heft)&&T.s.kurz&&k===0?'<section class="wk merke"><p class="wl">Merke</p><ul class="kz">'+T.s.kurz.map(z=>'<li>'+md(z)+'</li>').join('')+'</ul></section>':'';
  const rest=kz+x.rest.map(y=>{const h=wk(y,T.slug+'-'+(T.n-1)+'-'+y.k,fi);if(y.b.t==='falle')fi++;return h}).join('');
  body.innerHTML=(b?'<section class="scn"><header class="scn-h"><div><h2 class="scn-q">'+md(q)+'</h2>'+(sub?'<p class="scn-s">'+md(sub)+'</p>':'')+vh+'</div><div class="scn-x"></div></header><div class="auf" aria-live="polite"></div><div class="scn-main side"><div class="fig"></div><div class="ctlw"></div></div></section>'
      :'<section class="scn plain"><header class="scn-h"><div><h2 class="scn-q">'+md(q)+'</h2>'+(sub?'<p class="scn-s">'+md(sub)+'</p>':'')+vh+'</div></header></section>')+
    (jump?'<nav class="jump" aria-label="Darunter"><span>Darunter</span>'+jump+I.down+'</nav>':'')+'<div class="work">'+rest+(last?'<div class="reward" id="w-fin"></div>':'')+'</div>';
  body.scrollTop=0;window.scrollTo(0,0);
  if(b){const fg=body.querySelector('.fig'),bx=body.querySelector('.auf'),ctl=body.querySelector('.ctlw');if(b.lay)fg.dataset.lay=b.lay;if(T.W[b.id])T.W[b.id](fg,ctl,T.G);fit(fg);if(!fg.querySelector('svg,canvas')){fg.closest('.scn-main').className='scn-main flow';fg.closest('.scn').classList.add('textual')}
    const dm=ctl.querySelector('.lnk.demo');if(dm){dm.className='xplain';dm.innerHTML='<i>'+PLAY+'</i>'+dm.textContent;body.querySelector('.scn-x').appendChild(dm)}
    fg.addEventListener('pointerdown',()=>fg.classList.add('touched'));
    if(T.W.auf&&T.W.auf[b.id])auf(fg,T.W.auf[b.id],T.slug+':'+b.id,bx,ok=>{if(ok)stepDone(k)});else{bx.remove();new MutationObserver(()=>fit(fg)).observe(fg,{childList:true})}
    fg.__fit=null;fit(fg)}
  x.rest.forEach(y=>{const el=document.getElementById('b-'+T.slug+'-'+(T.n-1)+'-'+y.k);if(!el)return;if(y.b.t==='weg')C.wegInit(el);if(y.b.t==='zuord')C.zuordInit(y.b,el);if(y.b.t==='check')AUFG.init(y.b,el,T.W,{key:T.s.gk+':'+cn(T.s,y.k),hash:T.slug+'-'+T.n+'-'+(k+1)+'-a',name:T.s.gk+' '+T.s.title,onTry:tried})});
  if(last)finish(false);bars()}
function finish(fresh){const T=ST,box=app.querySelector('.reward');if(!box)return;const s=T.s;
  if(!data.gk[s.gk]){box.innerHTML='<div class="rw wait"><div><strong>Ein ernsthafter Versuch genügt.</strong><span>Sobald Sie eine Matura-Aufgabe dieser Station geprüft haben, zählt sie als geschafft. Was noch nicht stimmt, kommt in „Üben“ wieder.</span></div></div>';return}
  const dn=M.done(data,T.g),off=s.blocks.map((b,k)=>b.t==='check'&&!AUFG.versucht(s.gk+':'+cn(s,k))?k:-1).filter(k=>k>=0),ne=nextOf(),nx=ne?{h:'#'+ne.s+'-'+ne.n,t:ne.t}:{h:'probematura.html',t:'Zur Probematura'},x=M.find(s.gk)||{},t2=T.g===M.T2;
  const mehr=t2?['ueben-t2','Eine ganze Teil-2-Aufgabe']:['ueben-'+T.slug+'-'+T.n,x.p>=5?'5 weitere Aufgaben dazu':'5 Aufgaben aus dem Gebiet'];
  box.innerHTML='<div class="rw'+(fresh?' in':'')+'"><span class="badge">'+ic(PLANE,34)+'</span><div><strong>'+(dn>=T.g.tot?'Gebiet komplett.':'Station '+T.n+' geschafft.')+'</strong><span class="bx big" aria-hidden="true">'+Array.from({length:T.g.tot},(_,i)=>'<i class="'+(i<dn?'on':'')+(fresh&&i===dn-1?' new':'')+'"></i>').join('')+'</span><span>'+(t2?dn+' von 5 Mustern für Teil 2 geschafft.':hours()+' von 72 Stationen, '+kern()+' von '+KN+' auf der Kernroute. Stoff für '+M.nf(M.cover(data))+' von 24 Aufgaben in Teil 1 ist durch.')+'</span></div></div>'+
    '<div class="rw-nav"><a class="btn pri big" href="'+nx.h+'"><span>Weiter: '+nx.t+'</span>'+I.right+'</a><a class="btn big" href="probematura.html#'+mehr[0]+'">'+mehr[1]+'</a>'+(off.length?'<button type="button" class="btn" data-off="'+off[0]+'">'+(off.length===1?'Eine Aufgabe ist noch offen':off.length+' Aufgaben sind noch offen')+'</button>':'')+'<button type="button" class="lnk" data-xundo>Zurücksetzen</button></div>'+(t2||!fresh?'':'<p class="mft">In einer Woche kommt zu dieser Station eine neue Aufgabe in „Üben“.</p>');
  if(fresh){const hb=app.querySelector('.nmid');if(hb)hb.classList.add('pop')}}
const zuma=()=>{const el=app.querySelector('.wk.check');if(el)el.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'})};
app.addEventListener('click',e=>{const j=e.target.closest('[data-j]');if(j){e.preventDefault();const el=document.getElementById(j.dataset.j);if(el)el.scrollIntoView({behavior:'smooth',block:'start'});return}
  const nb=e.target.closest('.nb.next');if(nb&&ST){const x=ST.steps[ST.k];if(!(x.w&&ST.W.auf&&ST.W.auf[x.w.id]))stepDone(ST.k);return}
  const b=e.target.closest('button');if(!b||!ST)return;const T=ST,D=b.dataset;
  if(D.xyn!=null){const sec=b.closest('.falle'),cl=(CLAIMS[T.s.gk]||[])[+sec.dataset.fi],v=sec.querySelector('.verdict');if(cl){const right=(D.xyn==='1')===cl[1];v.className='verdict '+(right?'ok':'no');v.innerHTML='<b>'+(right?'Richtig.':'Leider nein.')+'</b> Die Behauptung '+(cl[1]?'stimmt.':'stimmt nicht.');sec.querySelectorAll('[data-xyn]').forEach(y=>{y.disabled=true;y.classList.toggle('pick',y===b);y.classList.toggle('true',(y.dataset.xyn==='1')===cl[1])})}else{v.remove();b.hidden=true}
    sec.querySelector('.sol').hidden=false}
  else if(D.zuma!=null)zuma();
  else if(D.off!=null){const el=document.getElementById('w-'+D.off);if(el)el.scrollIntoView({behavior:'smooth',block:'start'})}
  else if(D.xundo!=null){delete data.gk[T.s.gk];if(data.gz)delete data.gz[T.s.gk];T.steps.forEach((_,i)=>{delete data.sd[sdKey(T,i)]});Object.keys(data.ca).forEach(k=>{if(k.indexOf(T.s.gk+':')===0)delete data.ca[k]});save();show(T.k)}});
document.addEventListener('keydown',e=>{if(!ST||e.altKey||e.ctrlKey||e.metaKey)return;const t=e.target.tagName;if(t==='INPUT'||t==='TEXTAREA'||t==='SELECT')return;const a=app.querySelector(e.key==='ArrowRight'?'.nb.next':e.key==='ArrowLeft'?'.nb.prev':'x');if(a)a.click()});
function go(){const h=location.hash.slice(1);let m;
  if(h==='plan'){planSeite();return}
  if((m=h.match(/^([a-z]{1,2}\d)-(\d+)(?:-(\d+))?(-a)?$/))&&gOf(m[1])){const j=m[3]?+m[3]-1:0;if(ST&&ST.slug===m[1]&&ST.n===+m[2]&&app.querySelector('.frame'))show(j);else station(m[1],+m[2],j,m[4]?zuma:null)}
  else if((m=h.match(/^([a-z]{1,2}\d)-s$/))&&gOf(m[1]))spick(m[1]);
  else if(gOf(h))gebiet(h);else overview()}
/* Griffe lassen sich in alle Richtungen ziehen: dort nicht scrollen (Safari beachtet touch-action in SVG nicht immer) */
document.addEventListener('touchstart',e=>{const t=e.target.closest&&e.target.closest('[style*="touch-action:none"],[style*="touch-action: none"]');if(t&&e.cancelable)e.preventDefault()},{passive:false});
window.addEventListener('hashchange',go);window.addEventListener('resize',()=>{document.querySelectorAll('.fig').forEach(f=>{f.__fit=null;fit(f)})});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
