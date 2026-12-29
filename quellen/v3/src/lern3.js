/* Maturatrainer Version 3, Lernen: Kernroute und Gebiete, Wochenplan, Gebietsauftakt und Stationen als Szenen.
   Aufbau nach den Klassenmodulen: Leitfrage, große Abbildung mit einem Auftrag, darunter Merke, Denkfalle, Vorgerechnet, Matura-Aufgabe. */
(function(){
const C=window.CORE,M=window.MT2,V=window.V3,{tex,md}=C,data=C.data,save=()=>C.save(data),I=M.icon;
data.gk=data.gk||{};if(M.rep.verteile(data))save();data.au=data.au||{};data.sd=data.sd||{};data.v2=data.v2||{};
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
const BEAM=V.KNOPF;
const head=()=>V.kopf('lernen',data);
data.v3=data.v3||{};
/* Karte erst laden, wenn sie gebraucht wird */
let KL=null;const karte=()=>KL||(KL=new Promise((ok,no)=>{if(window.KARTE){ok(KARTE);return}const e=document.createElement('script');e.src='v3/karte.js';e.onload=()=>ok(KARTE);e.onerror=no;document.head.appendChild(e)}));
let KA=null;const weg=()=>{if(KA){KA.ende();KA=null}};
const ort=gk=>{const i=M.KERN.indexOf(gk);return i<0?null:V.STADT[i]};

/* ---------- Übersicht: Kernroute, Teil 2 und alle Gebiete ---------- */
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
  const m=mon(heute),z=new Date(P.ziel+'T12:00'),n=Math.max(0,Math.round((mon(z)-m)/(7*TAG))),alt=Math.min(3,Math.floor(n/3));if(!P.le||P.le.z!==P.ziel){P.le={z:P.ziel,d:iso(plus(m,7*(n<9?n-alt:Math.max(6,Math.round(n*.45)))))};save()}
  const lw=Math.round((new Date(P.le.d+'T12:00')-m)/(7*TAG)),l=Math.max(1,lw>=1?Math.min(lw,n):n-alt),pm=Math.max(0,n-l);
  const Q=M.queue(data).filter(x=>P.alles||x.g===M.T2||M.KERN.includes(x.gk)),key=iso(m)+P.ziel+(P.alles?1:0)+'b';
  if(!P.wo||P.wo.k!==key){P.wo={k:key,l:n&&Q.length?verteile(Q,l)[0].map(x=>x.gk):[]};save()}
  const wo=P.wo.l.map(M.find).filter(Boolean),R=Q.filter(x=>!P.wo.l.includes(x.gk));
  return {P,m,z,n,pm,wo,rest:l>1?verteile(R,l-1):[],frei:n-pm,tage:Math.round((new Date(P.ziel+'T00:00')-new Date(h+'T00:00'))/TAG),offen:R.length+wo.filter(x=>!data.gk[x.gk]).length}}
const woche=()=>({l:plan().wo});
const min=L=>L.reduce((s,x)=>s+x.m,0);
function planSeite(){weg();ST=null;const p=plan(),P=p.P,f=M.rep.faellig(data),fn=f.res.length+f.wv.length+f.gz.length,sp=(i,e)=>dt(plus(p.m,7*i),{day:'numeric',month:'numeric'})+' bis '+dt(plus(p.m,7*i+6),{day:'numeric',month:'numeric'}),nx=M.next(data),fertig=p.wo.length&&p.wo.every(x=>data.gk[x.gk]);
  document.title='Wochenplan · Maturatrainer';
  const st=x=>'<li><a href="#'+x.s+'-'+x.i+'"'+(data.gk[x.gk]?' class="dn"':'')+' data-area="'+x.g.a+'"><span class="no">'+(data.gk[x.gk]?I.check:'')+'</span><span><strong>'+x.t+'</strong><small>'+wer(x)+'</small></span><em>'+(data.gk[x.gk]?'geschafft':x.m+' min')+'</em></a></li>';
  app.innerHTML='<div class="wrap">'+head()+'<a class="back" href="#">'+I.left+'<span>Alle Gebiete</span></a><section class="ovh"><h1>Wochenplan</h1><p>'+(p.tage>0?'Noch '+p.tage+' Tage bis zur schriftlichen Matura am '+dt(p.z,{day:'numeric',month:'long',year:'numeric'})+'.':'Heute ist es so weit. Viel Erfolg!')+' '+(p.offen?'Offen sind '+p.offen+' Stationen'+(P.alles?'.':' der Kernroute und von Teil 2.'):'Alle geplanten Stationen sind geschafft.')+'</p></section>'+
    '<div class="pl-e"><div class="seg" role="group" aria-label="Maturatermin">'+TERMINE.map(t=>'<button type="button" data-ziel="'+t[0]+'" aria-pressed="'+(P.ziel===t[0])+'">'+t[1]+'</button>').join('')+'</div><label>anderes Datum <input type="date" class="inp" value="'+P.ziel+'" min="'+iso(new Date())+'"></label><div class="seg" role="group" aria-label="Umfang"><button type="button" data-um="0" aria-pressed="'+!P.alles+'">Kern und Teil 2</button><button type="button" data-um="1" aria-pressed="'+!!P.alles+'">alle Stationen</button></div></div>'+
    '<section class="pl-w"><h2>Diese Woche <small>'+sp(0)+(p.wo.length?', rund '+min(p.wo)+' Minuten':'')+'</small></h2>'+(p.wo.length?'<ol class="pl-s">'+p.wo.map(st).join('')+'</ol>':'<p>'+(p.offen?'Die letzten Wochen gehören den Probematuren: eine im Ernstfall schreiben, dann die Fehler üben.':'Die geplanten Stationen sind geschafft. Schreiben Sie eine Probematura im Ernstfall und üben Sie danach die Fehler.')+'</p>')+
    '<div class="rw-nav">'+(nx?'<a class="btn pri" href="#'+nx.s.s+'-'+nx.n+'"><span>'+(fertig?'Wochenziel geschafft. Vorarbeiten: ':'Nächstes Ziel: ')+nx.s.t+'</span>'+I.right+'</a>':'')+(p.wo.length?'':'<a class="btn'+(nx?'':' pri')+'" href="probematura.html">Probematura wählen</a>')+'<a class="btn" href="probematura.html#ueben">'+(fn?fn+(fn===1?' Aufgabe':' Aufgaben')+' wiederholen':'Zum Üben')+'</a></div></section>'+
    (p.rest.length||p.pm?'<section class="pl-r"><h2>So geht es weiter</h2><ol>'+p.rest.map((L,i)=>L.length?'<li><time>'+sp(i+1)+'</time><span>'+L.map(x=>'<a href="#'+x.s+'-'+x.i+'">'+x.t+'</a>').join('')+'</span><em>'+min(L)+' min</em></li>':'').join('')+(p.frei-1>p.rest.length?'<li><time>ab '+dt(plus(p.m,7*(p.rest.length+1)),{day:'numeric',month:'numeric'})+'</time><span>Zeit für Zusatz-Stationen oder eine Probematura mit Hilfe</span><em></em></li>':'')+Array.from({length:p.pm},(_,i)=>p.pm>3&&i%2?'<li class="pm ue"><time>'+sp(p.n-p.pm+i)+'</time><span><a href="probematura.html#ueben">Fehler aus der Probematura üben</a>, dazu Zusatz-Stationen</span><em>rund 1 h</em></li>':'<li class="pm"><time>'+sp(p.n-p.pm+i)+'</time><span><a href="probematura.html">Probematura im Ernstfall</a>'+(p.pm>3&&i<p.pm-1?'':', danach die Fehler üben')+'</span><em>4,5 h</em></li>').join('')+'</ol><p class="mft">Jede Woche wird neu gerechnet: Was offen bleibt, verteilt sich auf die Wochen danach. Dazu kommen Aufgaben zum Wiederholen.</p></section>':'')+sichern()+'</div>';
  app.querySelectorAll('[data-ziel]').forEach(b=>b.onclick=()=>{P.ziel=b.dataset.ziel;save();planSeite()});app.querySelector('.pl-e input').onchange=e=>{if(e.target.value>=iso(new Date())){P.ziel=e.target.value;save();planSeite()}};
  app.querySelectorAll('[data-um]').forEach(b=>b.onclick=()=>{P.alles=b.dataset.um==='1';save();planSeite()});sichernInit();window.scrollTo(0,0)}

/* ---------- Stand sichern: derselbe Code wie in „Lernstand mitnehmen“ (/lern.js), er gilt für alle Klassen. Beim Einlesen wird zusammengeführt ---------- */
const mitLern=f=>{if(window.LERN){f(window.LERN);return}const s=document.createElement('script');s.src='/lern.js';s.onload=()=>f(window.LERN);document.head.appendChild(s)};
const sichern=()=>'<section class="sich" id="sichern"><h2>Stand sichern</h2><p>Der Fortschritt liegt nur in diesem Browser. Safari auf iPad und iPhone kann ihn löschen, wenn die Seite länger als eine Woche nicht geöffnet wird. Zwei Dinge helfen: die Seite über „Teilen“ zum Home-Bildschirm hinzufügen und ab und zu den Code sichern. Am Home-Bildschirm beginnt der Trainer leer: Kopieren Sie vorher hier den Code und lesen Sie ihn dort ein. Mit dem Code nehmen Sie den Stand auch auf ein anderes Gerät mit.</p>'+
  '<div class="si-g"><div><h3>Sichern</h3><div class="ctl"><button type="button" class="btn pri" data-si="copy">Code kopieren</button><button type="button" class="btn" data-si="file">Als Datei speichern</button></div><textarea class="inp" readonly rows="3" aria-label="Sicherungscode"></textarea><p class="fn" data-m="aus">Ein Code für alles: Er enthält auch die 5. bis 8. Klasse und „Heute“ und gilt dort ebenso. Ein laufender Ernstfall bleibt auf diesem Gerät.</p></div>'+
  '<div><h3>Einlesen</h3><textarea class="inp" rows="3" placeholder="Code hier einfügen" aria-label="Code zum Einlesen"></textarea><div class="ctl"><button type="button" class="btn" data-si="read">Code prüfen</button><label class="btn">Datei öffnen<input type="file" accept=".txt,text/plain" hidden></label></div><p class="fn" data-m="ein" aria-live="polite">Beide Stände werden zusammengeführt, nichts geht verloren. Alte Codes (MT1) gehen auch.</p></div></div></section>';
function sichernInit(){const B=app.querySelector('.sich'),[aus,ein]=B.querySelectorAll('textarea'),m=k=>B.querySelector('[data-m="'+k+'"]');mitLern(L=>{const neu=()=>{Object.keys(data).forEach(k=>delete data[k]);Object.assign(data,M.load());['gk','au','sd','v2','v3','ca','wv'].forEach(k=>{data[k]=data[k]||{}})},gesichert=()=>{L.gesichert();data.v3.sich=(M.load().v3||{}).sich};L.packe().then(c=>{aus.value=c});
  B.querySelector('[data-si="copy"]').onclick=()=>{const ok=()=>{gesichert();m('aus').textContent='Kopiert. Fügen Sie den Code in eine Notiz oder ein Mail an sich selbst ein.'},alt=()=>{aus.focus();aus.select();let k=false;try{k=document.execCommand('copy')}catch(e){}if(k)ok();else m('aus').textContent='Der Code ist markiert. Kopieren Sie ihn mit „Kopieren“ aus dem Menü.'};if(navigator.clipboard)navigator.clipboard.writeText(aus.value).then(ok,alt);else alt()};
  B.querySelector('[data-si="file"]').onclick=()=>{const a=document.createElement('a'),u=URL.createObjectURL(new Blob([aus.value],{type:'text/plain'}));a.href=u;a.download='mathe-lernstand-'+iso(new Date())+'.txt';a.click();gesichert();setTimeout(()=>URL.revokeObjectURL(u),2000)};
  const pruef=()=>L.lies(ein.value).then(o=>{const p=m('ein'),V=L.vergleich(o),H=V.find(v=>v.name==='Matura'),R=V.filter(v=>v!==H&&v.code);
    p.innerHTML=(H?'Hier: '+H.hier+(H.hier===1?' Station':' Stationen')+'. Im Code: '+H.code+'. Zusammen: '+H.neu+'.':'Im Code ist im Maturatrainer noch nichts geschafft.')+(R.length?' Dazu '+R.map(v=>v.name+': '+v.code+' '+(v.code===1?v.was.replace(/^Schritte/,'Schritt').replace(/^Stationen/,'Station').replace(/^Fragen/,'Frage'):v.was)).join(', ')+'.':'')+' <button type="button" class="btn pri">Zusammenführen</button>';
    p.querySelector('button').onclick=()=>{L.setze(o);neu();if(M.rep.verteile(data))save();planSeite();const x=app.querySelector('[data-m="ein"]');x.textContent='Zusammengeführt. '+(n=>n===1?'Hier ist jetzt 1 Station geschafft.':'Hier sind jetzt '+n+' Stationen geschafft.')(Object.keys(data.gk).filter(k=>data.gk[k]).length);x.scrollIntoView({block:'center'})}}).catch(e=>{m('ein').textContent=/MATHE/.test(e.message)?'Das ist kein gültiger Code. Er beginnt mit MATHE1 oder MT1.':'Der Code ist unvollständig. Kopieren Sie ihn noch einmal ganz.'});
  B.querySelector('[data-si="read"]').onclick=pruef;B.querySelector('input[type=file]').onchange=e=>{const f=e.target.files[0];if(f)f.text().then(t=>{ein.value=t.trim();pruef()})}})}

/* ---------- Gebiet: Auftakt und Stationen ---------- */
function gebiet(slug){load(slug,()=>{const G=GKDATA[slug],g=gOf(slug),W=(window.GKW||{})[slug]||{};document.title=G.title+' · Maturatrainer';ST=null;
  const L=G.stations,first=L.findIndex(s=>!data.gk[s.gk]),at=first<0?0:first,dn=M.done(data,g),fw=(L[at].blocks.find(b=>b.t==='widget'&&!b.heft)||L.flatMap(s=>s.blocks).find(b=>b.t==='widget'&&!b.heft)||{}).id;
  app.innerHTML='<div class="wrap">'+head()+'<section class="gh3"><div class="gh3-t"><a class="back" href="#">'+I.left+'<span>Alle Stationen</span></a><h1>'+G.title+'</h1><p class="intro">'+md(G.intro||'')+'</p>'+
    '<a class="btn pri big" href="#'+slug+'-'+(at+1)+'"><span>'+(dn>=L.length?'Noch einmal: ':dn?'Weiter: ':'Los: ')+L[at].title+'</span>'+I.right+'</a>'+
    '<p class="links"><a href="#'+slug+'-s">Spickzettel</a>'+(g===M.T2?'<a href="probematura.html#ueben-t2">Eine ganze Teil-2-Aufgabe üben</a>':'<a href="heft-'+slug+'.pdf" download>Lernheft als PDF</a><a href="probematura.html#ueben">Üben</a>')+'</p></div>'+(fw&&W[fw]?'<div class="gh3-f"><div class="fig"></div><div class="ctlw" hidden></div></div>':'')+'</section>'+
    '<ol class="sts3">'+L.map((s,i)=>{const d=!!data.gk[s.gk],x=M.find(s.gk),o=ort(s.gk);return '<li><a href="#'+slug+'-'+(i+1)+'" class="'+(d?'dn':'')+(i===at&&!d?' nx':'')+'"><span class="lp" aria-hidden="true"></span><strong>'+s.title+'</strong><span class="z">'+md(s.ziel||'')+'</span><small>'+(o?'<b>'+o+'</b>, ':'')+(g===M.T2?'':x?oft(x)+', ':'')+(d?'geschafft':x?'rund '+x.m+' Minuten':'')+'</small></a></li>'}).join('')+'</ol></div>';
  const fg=app.querySelector('.gh3-f .fig');if(fg){W[fw](fg,app.querySelector('.gh3-f .ctlw'),G);fit(fg)}window.scrollTo(0,0)})}
function spick(slug){load(slug,()=>{const G=GKDATA[slug],g=gOf(slug);ST=null;
  app.innerHTML='<div class="wrap" data-area="'+g.a+'">'+head()+'<a class="back" href="#'+slug+'">'+I.left+'<span>'+G.title+'</span></a><section class="ovh"><h1>Spickzettel</h1><p>Alle Formeln dieses Gebiets auf einen Blick.</p></section><div class="spw"><table class="spick"><thead><tr>'+(G.spickkopf||['Maß','Formel','Frage','Einheit']).map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+G.spick.map(r=>'<tr><td><b>'+r[0]+'</b></td><td class="f">'+tex('\\displaystyle '+r[1])+'</td><td>'+md(r[2])+'</td><td>'+md(r[3])+'</td></tr>').join('')+'</tbody></table></div></div>';window.scrollTo(0,0)})}

/* ---------- Abbildung so groß wie möglich: links Auftrag und Bedienung, rechts das Bild; sehr breite Bilder über die ganze Breite ---------- */
function grow(fig){const on=!!fig.closest('.scn-main');fig.querySelectorAll('svg text:not([transform])').forEach(t=>{let o=t.dataset.g;if(o===undefined){o=t.getAttribute('font-size');if(!o||isNaN(+o))return;t.dataset.g=o}t.setAttribute('font-size',(on?+o*(fig.__k||1):+o).toFixed(2))})}
function fit(fig){if(!fig.__mo){fig.__mo=new MutationObserver(()=>grow(fig));fig.__mo.observe(fig,{childList:true,subtree:true})}fit0(fig);grow(fig)}
function fit0(fig){const sv=fig.querySelector('svg');if(!sv){const m=fig.closest('.scn-main');if(!m||m.className.includes('hoch'))return;const t=fig.querySelector('canvas')?'':' textual',c=m.querySelector('.ctlw');m.className='scn-main side v3'+t;if(matchMedia('(max-width:900px),(orientation:portrait)').matches)m.className+=' hoch';else if(c.scrollHeight>c.clientHeight+4)m.className+=' mix';return}if(!sv.viewBox||!sv.viewBox.baseVal.width)return;const vw=sv.viewBox.baseVal.width,vh=sv.viewBox.baseVal.height,r=vw/vh;fig.style.setProperty('--r',r.toFixed(3));
  const m=fig.closest('.scn-main');if(!m)return;const key=r.toFixed(2)+'|'+innerWidth+'x'+innerHeight;if(fig.__fit===key)return;fig.__fit=key;
  const mass=()=>{const b=fig.getBoundingClientRect();return Math.min(b.width/vw,b.height/vh)},cw=m.querySelector('.ctlw');
  if(matchMedia('(max-width:900px),(orientation:portrait)').matches)m.className='scn-main side v3 hoch';
  else{let best='',bs=-1;['','mix','breit'].forEach(c=>{m.className='scn-main side v3 '+c;const eng=c==='breit'?0:Math.max(0,(c?0:cw.scrollHeight-cw.clientHeight),m.scrollHeight-m.clientHeight),k=mass(),v=k*(eng>120?.3:eng>4?.5:1)*(c===''?1.08:c==='mix'?1.03:1)*(fig.__best===c?1.1:1);if(v>bs){bs=v;best=c}});fig.__best=best;m.className='scn-main side v3 '+best}
  /* Beschriftungen auf dem Schirm mindestens etwa 13,5 px */
  const g=[...sv.querySelectorAll('text:not([transform])')].map(t=>+(t.dataset.g||t.getAttribute('font-size'))).filter(x=>x>4).sort((a,b)=>a-b),mn=g.length?g[Math.floor(g.length*.1)]:12;fig.__k=Math.max(.9,Math.min(1.42,13.5/(mn*mass())))}

/* ---------- Auftrag auf der Bühne ---------- */
/* TXT.VOR[key][i]=[Frage, Antworten, richtige Antwort, Auftrag]: zuerst tippen, dann an der Abbildung nachsehen */
/* Zeichnet neu, ohne das svg auszutauschen: Sonst reißt das Ziehen mit Finger oder Maus nach dem ersten Schritt ab. */
GKUTIL.bild=(fig,html)=>{const o=fig.querySelector('svg');if(!o){fig.innerHTML=html;return}
  const t=document.createElement('div');t.innerHTML=html;const n=t.firstElementChild;for(const a of n.attributes)o.setAttribute(a.name,a.value);o.replaceChildren(...n.childNodes)};
function auf(fig,list,key,box,onAll){let i=Math.min(data.au[key]||0,list.length),solved=false,tp=null;const n=list.length,V=TXT.VOR[key]||{},TP=TXT.TIP[key]||{};
  const dots=k=>'<span class="dots" aria-hidden="true">'+list.map((_,j)=>'<i class="'+(j<k?'on':'')+'"></i>').join('')+'</span>';
  const render=msg=>{if(i>=n){box.className='auf done';fig.closest('.scn').classList.remove('frage');box.innerHTML='<span class="auf-k">'+I.check+'Alle '+n+' Aufträge gelöst'+dots(n)+'</span><p class="auf-q">Probieren Sie ruhig weiter, oder gehen Sie zum Nächsten.</p><span class="auf-r"><button type="button" class="lnk" data-r>Noch einmal</button></span>';
      box.querySelector('[data-r]').onclick=()=>{i=0;solved=false;tp=null;data.au[key]=0;save();render()};onAll(true);return}
    const a=list[i],v=V[i],ask=v&&tp===null&&!solved,tip=a.tip||TP[i];box.className='auf'+(solved?' ok':ask?' ask':'');
    const head='<span class="auf-k">'+(solved?I.check:ask?I.bulb:TARGET)+(ask?'Erst tippen':'Auftrag '+(i+1)+' von '+n)+dots(i+(solved?1:0))+'</span>';
    if(ask){fig.closest('.scn').classList.add('frage');box.innerHTML=head+'<p class="auf-q">'+md(v[0])+'</p><div class="auf-t'+(v[1].every(o=>String(o).replace(/\\[a-zA-Z]+|[${}]/g,'').length<5)?' kurz':'')+'">'+v[1].map((o,k)=>'<button type="button" class="chip" data-tp="'+k+'">'+md(o)+'</button>').join('')+'</div>';
      box.querySelectorAll('[data-tp]').forEach(b=>b.onclick=()=>{tp=+b.dataset.tp;render();fig.__fit=null;fit(fig);if(fig.__s)fig.__au.chk()});return}
    const gu=v&&tp!==null?(solved?(tp===v[2]?'<b class="tr">Gut getippt.</b> ':'<b class="tf">Getippt war '+md(v[1][tp])+'.</b> '):''):'';
    requestAnimationFrame(()=>{const c=fig.closest('.scn-main'),w=c&&c.querySelector('.ctlw');if(w&&!/hoch|mix|breit/.test(c.className)&&w.scrollHeight>w.clientHeight+6){fig.__fit=null;fit(fig)}});fig.closest('.scn').classList.remove('frage');box.innerHTML=head+'<p class="auf-q">'+(solved?gu+md(msg||'Genau.'):md(v?v[3]:a.q))+'</p>'+(!solved&&v?'<p class="auf-h">Ihr Tipp: '+md(v[1][tp])+(msg?'. '+md(msg):'')+'</p>':!solved&&msg?'<p class="auf-h">'+md(msg)+'</p>':'')+
      '<span class="auf-r">'+(solved?'<button type="button" class="btn pri" data-n>'+(i+1<n?'Nächster Auftrag':'Fertig')+I.right+'</button>':(tip?'<button type="button" class="chip" data-t>'+I.bulb+'Tipp</button>':''))+'</span>';
    const bn=box.querySelector('[data-n]');if(bn)bn.onclick=()=>{i++;solved=false;tp=null;data.au[key]=i;save();render();if(V[i]){fig.__fit=null;fit(fig)}if(fig.__s)fig.__au.chk()};
    const bt=box.querySelector('[data-t]');if(bt)bt.onclick=()=>render(tip)};
  let lm='';
  fig.__au={chk(){fit(fig);if(solved||i>=n||(V[i]&&tp===null))return;const s=fig.__s,a=list[i];if(!s)return;let ok=false;try{ok=a.ok(s)}catch(e){}
    if(ok){solved=true;lm='';render(a.yes||'Genau.');const st=fig.closest('.scn');if(st){st.classList.remove('hit');void st.offsetWidth;st.classList.add('hit')}}
    else if(a.no){let m='';try{m=a.no(s)||''}catch(e){}if(m!==lm){lm=m;render(m)}}}};
  render()}

/* ---------- Station: ein Bildschirm, eine Sache ---------- */
let ST=null;
const ART={bild:'Ausprobieren',merke:'Merke',kurz:'Merke',falle:'Denkfalle',weg:'Vorgerechnet',zuord:'Zuordnen',check:'Aufgabe',kontext:'Im Kontext',text:'Lesen',land:'Landung'};
/* Flüge im Simulator, die zu einer Station passen */
const SIMF={'AN 3.3':['knueppel','Der Steuerknüppel'],'AG 3.3':['wind','Seitenwind'],'AG 3.5':['wind','Seitenwind'],'AN 4.3':['tank','Reicht der Sprit?'],'AN 4.2':['tank','Reicht der Sprit?'],'FA 5.5':['chips','Das Chipspackerl'],'FA 5.4':['chips','Das Chipspackerl'],'WS 3.2':['voll','Überbucht'],'WS 3.1':['voll','Überbucht']};
/* Seiten einer Station: je Abbildung und je Baustein eine, am Schluss die Landung */
function seiten(s){const P=[],has=s.blocks.some(b=>b.t==='widget'&&!b.heft);let j=-1,fi=0,vor=[];const mk=(b,k)=>{const x={t:b.t,b,k,j:Math.max(0,j)};if(b.t==='falle')x.fi=fi++;return x};
  s.blocks.forEach((b,k)=>{if(b.heft)return;if(b.t==='widget'){j++;P.push({t:'bild',b,k,j});if(vor.length){vor.forEach(x=>{x.j=0});P.push(...vor);vor=[]}}else if(has&&j<0)vor.push(mk(b,k));else P.push(mk(b,k))});
  if(!s.blocks.some(b=>b.t==='merke'&&!b.heft)&&s.kurz){const i=P.findIndex(x=>x.t==='bild');P.splice(i<0?0:i+1,0,{t:'kurz',j:0})}
  /* Die Aufgabe vom Check-in kommt in der Station zuletzt, damit nicht gleich dieselben Zahlen dastehen */
  const ci=(data.ci||{})[s.gk]&&!CIX[s.gk]?ciWahl(s)[1]:-1,CH=P.filter(x=>x.t==='check'),a=CH.find(x=>x.k===ci),z=CH[CH.length-1];if(a){a.ci=1;if(z!==a){const h=[a.b,a.k];a.b=z.b;a.k=z.k;z.b=h[0];z.k=h[1];delete a.ci;z.ci=1}}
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
  if(x.t==='check')return '<section class="blatt check">'+(x.ci?'<p class="ci-w">Diese Aufgabe kennen Sie aus dem Check-in.</p>':'')+AUFG.html(b,id)+'</section>';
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
  box.innerHTML='<section class="landung'+(neu?' neu':'')+'"><div class="kt" id="lk"></div><div class="ld"><h2>'+titel+'</h2><p class="spr">'+spr+'</p><p class="hoe">'+(V.letzte(data)?'Flughöhe <b data-h>'+M.nf(neu?T.hoeheVor:h)+'</b> von 36 Punkten'+(neu&&plus>.04?'<em>+'+M.nf(plus)+'</em>':''):'<b>'+(t2?dn:kern())+'</b> von '+(t2?'5 Mustern für Teil 2':KN+' Kernstationen'))+'<span>'+(V.kraft(data,s.gk)<.6?'Hier fehlt noch eine Abschlussaufgabe, die ohne Blick in die Lösung richtig ist.':!V.letzte(data)?'':h<17?'Über den Wolken ist man ab 17.':'Sie sind über den Wolken.')+'</span></p><div class="ld-b">'+(nk?'<a class="btn pri big" href="#'+nk.s+'-'+nk.i+'"><span>'+(ort(nk.gk)?'Weiter nach '+ort(nk.gk)+': ':'Weiter: ')+nk.t+'</span>'+I.right+'</a>':'<a class="btn pri big" href="probematura.html"><span>Zur Probematura</span>'+I.right+'</a>')+'<a class="btn big" href="probematura.html#'+mehr[0]+'">'+mehr[1]+'</a></div><p class="links"><a href="index.html">Zur Karte</a>'+(SIMF[s.gk]?'<a href="simulator.html#'+SIMF[s.gk][0]+'">Dazu im Simulator: '+SIMF[s.gk][1]+'</a>':'')+(off.length?'<button type="button" class="lnk" data-p="'+off[0]+'">'+(off.length===1?'Eine Aufgabe ist noch offen':off.length+' Aufgaben sind noch offen')+'</button>':'')+'<button type="button" class="lnk" data-xundo>Station zurücksetzen</button><a href="mailto:'+V.MAIL+'?subject='+encodeURIComponent('Maturatrainer: Fehler in '+s.gk+' '+s.title)+'">Fehler melden</a></p></div></section>';
  T.neu=false;const host=document.getElementById('lk'),ruhig=matchMedia('(prefers-reduced-motion: reduce)').matches;
  karte().then(()=>{if(!host.isConnected)return;KA=KARTE.create(host,{rand:innerWidth>innerHeight?{l:.05,r:.05,t:.03,b:.41}:innerWidth<760?{l:.03,r:.03,t:.05,b:.66}:{l:.03,r:.03,t:.12,b:.5},neigung:innerWidth>innerHeight?50:58,onReady(k){if(!neu)return;
      const zi=ki>=0?ki:22,von=ki>=0?Math.max(0,ki-.62):Math.max(0,A.pos),ziel=ki>=0?ki:t2?22:A.pos;
      const an=()=>{k.zeige({on:L.on,wien:L.wien,aus:L.aus});zaehle()};
      if(ruhig){an();return}if(ki>0||t2&&A.pos<22)k.fliege(von,ziel,2600,an,.55);else setTimeout(an,700)}});
    if(neu)KA.zeige({on:A.on,wien:A.wien,aus:A.aus,cur:ki>=0?ki:t2?22:A.cur,pos:ki>=0?Math.max(0,ki-.62):A.pos},true);else KA.zeige(Object.assign({},L,{cur:ki>=0?ki:t2?22:L.cur,pos:ki>=0?ki:t2?22:L.pos}),true)}).catch(()=>{});
  function zaehle(){const e=box.querySelector('[data-h]');box.querySelector('.landung').classList.add('an');if(!e)return;const t0=performance.now(),a=T.hoeheVor;const f=t=>{const u=Math.min(1,(t-t0)/900);e.textContent=M.nf(a+(h-a)*(1-Math.pow(1-u,3)));if(u<1&&e.isConnected)requestAnimationFrame(f);else T.hoeheVor=h};requestAnimationFrame(f)}
  data.v3.karte={on:L.on,wien:L.wien,aus:L.aus,pos:ki>=0?ki:L.pos,n:L.on.filter(Boolean).length};save()}

/* ---------- Check-in: eine echte Aufgabe je Kernstation. Was richtig ist, gilt als geschafft. ---------- */
/* Stationen mit nur einer Abschlussaufgabe bekommen im Check-in eine eigene mit anderen Zahlen, damit die Station danach neu bleibt */
const CIX={'AG 3.3':{src:'im Stil der SRP',q:'Berechnen Sie die Länge von $\\vec b=(2\\,|\\,-1\\,|\\,4)$ (auf zwei Dezimalstellen).',fields:[['|\\vec b|',Math.sqrt(21),.006]],a:'$|\\vec b|=\\sqrt{4+1+16}=\\sqrt{21}\\approx 4{,}58$.'},
 'AN 1.1':{src:'im Stil der SRP',q:'Für eine Funktion $g$ gilt im Intervall $[a;b]$: Die absolute Änderung ist 3, die relative Änderung ist 0,25. Ermitteln Sie $g(a)$ und $g(b)$.',fields:[['g(a)',12],['g(b)',15]],a:'Relativ: $\\frac{3}{g(a)}=0{,}25$, also $g(a)=12$. Dann $g(b)=12+3=15$.'},
 'AN 4.2':{src:'im Stil der SRP',q:'$G$ ist eine Stammfunktion der Polynomfunktion $g$. Es gilt $\\int_2^7 g(x)\\,\\mathrm{d}x=6$ und $G(7)=10$. Ermitteln Sie $G(2)$.',fields:[['G(2)',4]],a:'Hauptsatz: $G(7)-G(2)=6$, also $10-G(2)=6$ und $G(2)=4$.'},
 'WS 3.1':{src:'im Stil der SRP',q:'Bei einem Glücksspiel zahlt man $a$ Euro Einsatz. Die Auszahlung $X$ beträgt 0 € mit Wahrscheinlichkeit 0,6, 4 € mit 0,3 und 20 € mit 0,1. Der Erwartungswert des Reingewinns ist $-0{,}8$ €. Ermitteln Sie $a$.',fields:[['a',4,.001]],a:'$E(X)=0\\cdot 0{,}6+4\\cdot 0{,}3+20\\cdot 0{,}1=3{,}2$. Erwarteter Reingewinn $3{,}2-a=-0{,}8$, also $a=4$ €.'},
 'WS 3.4':{src:'im Stil der SRP ab 2027',q:'Die Füllmenge einer Packung ist normalverteilt mit $\\mu=250$ g. 10,6 % der Packungen enthalten höchstens 245 g. Wie viel Prozent enthalten zwischen 245 g und 255 g?',fields:[['P \\text{ in } \\%',78.8,.16]],a:'245 und 255 liegen gleich weit von $\\mu=250$ entfernt. Wegen der Symmetrie enthalten auch 10,6 % mindestens 255 g. Dazwischen liegen $100-2\\cdot 10{,}6=78{,}8$ Prozent.'},
 'WS 3.5':{src:'im Stil der SRP ab 2027',q:'Die Masse von Äpfeln ist normalverteilt mit $\\mu=180$ g und $\\sigma=15$ g. Ermitteln Sie die Masse, unter der 90 % der Äpfel liegen.',fields:[['x_{0{,}9}',199.22,.06]],a:'`InversNormal(180, 15, 0.9)` $\\approx 199{,}22$ g. 90 % der Äpfel sind leichter als rund 199 g.'}};
const ciZeile=i=>'<div class="ci-k" role="img" aria-label="Aufgabe '+(i+1)+' von '+KN+'">'+M.KERN.map((g,j)=>'<i class="'+(data.gk[g]?'an':(data.ci||{})[g]&&!data.ci[g].p?'nein':'')+(j===i?' cur':'')+'"></i>').join('')+'<b class="ci-n">'+(i+1)+' von '+KN+'</b></div>';
const ciWahl=s=>{const L=s.blocks.map((b,k)=>[b,k]).filter(y=>y[0].t==='check');return L.find(y=>/SRP/.test(y[0].src)&&(y[0].mc||y[0].zu||y[0].lu))||L.find(y=>y[0].kind!=='open')||L[0]};
function checkin(){weg();ST=null;data.ci=data.ci||{};const Z=data.v3,offen=M.KERN.filter(k=>!data.gk[k]);document.title='Check-in · Maturatrainer';
  if(Z.checkin==null){app.innerHTML='<div class="wrap">'+head()+'<section class="blatt ci"><h1>Check-in</h1><p>Zu jeder der '+KN+' Kernstationen kommt eine Aufgabe, die meisten aus echten Terminen. Was Sie richtig lösen, gilt vorerst als geschafft: Die Stadt leuchtet sofort. Nach einer Woche kommen zur Kontrolle neue Aufgaben dazu, höchstens sechs am Tag.</p><ul class="kz"><li>Ein Versuch pro Aufgabe. „Weiß ich nicht“ ist eine gute Antwort und spart Zeit.</li><li>Rund 25 Minuten. Sie können jederzeit aufhören und später weitermachen.</li><li>GeoGebra oder Taschenrechner sind erlaubt, wie bei der Matura.</li></ul><div class="ld-b"><button type="button" class="btn pri big" data-ci="0">Check-in beginnen'+I.right+'</button><a class="btn big" href="#'+M.find(M.KERN[0]).s+'-1">Lieber gleich losfliegen</a></div></section></div>';
    app.querySelector('[data-ci]').onclick=()=>{Z.checkin=0;save();checkin()};window.scrollTo(0,0);return}
  let i=Z.checkin;while(i<KN&&data.gk[M.KERN[i]])i++;
  if(i>=KN){weg();Z.checkinFertig=1;Z.checkin=KN;save();const n=KN-offen.length,nx=M.next(data);app.innerHTML='<div class="frame v3f"><main class="body3 land"><section class="landung an"><div class="kt" id="lk"></div><div class="ld"><h2>Check-in fertig</h2><p class="spr"><b>'+n+' von '+KN+' sitzen.</b> '+(n===KN?'Bleibt nur noch Wien.':(KN-n===1?'Die letzte liegt':'Die anderen '+(KN-n)+' liegen')+' auf Ihrer Route. Was falsch war, kommt in „Üben“ wieder.')+'</p><div class="ld-b">'+(nx?'<a class="btn pri big" href="#'+nx.s.s+'-'+nx.n+'"><span>'+(ort(nx.s.gk)?'Nächstes Ziel '+ort(nx.s.gk)+': ':'Weiter: ')+nx.s.t+'</span>'+I.right+'</a>':'')+'<a class="btn big" href="index.html">Zur Karte</a>'+(n<KN?'<button type="button" class="lnk" data-neu>Offene Aufgaben noch einmal</button>':'')+'</div></div></section></main></div>';
    const nb=app.querySelector('[data-neu]');if(nb)nb.onclick=()=>{Z.checkin=0;save();checkin()};karte().then(()=>{const h=document.getElementById('lk');if(!h)return;KA=KARTE.create(h,{rand:{l:.05,r:.05,t:.1,b:.36},neigung:50});KA.zeige(V.lage(data),true)});return}
  Z.checkin=i;save();const gk=M.KERN[i],x=M.find(gk);
  load(x.s,()=>{const G=GKDATA[x.s],s=G.stations[x.i-1],W=(window.GKW||{})[x.s]||{},p=ciWahl(s),b=CIX[gk]?Object.assign({t:'check'},CIX[gk]):p[0],key=gk+':'+(CIX[gk]?'ci':cn(s,p[1]));
    const vorher=data.ca[key]||null;delete data.ca[key];
    app.innerHTML='<div class="frame v3f cif"><header class="lbar3"><a class="back" href="index.html">'+I.left+'<span>Unterbrechen</span></a><div class="ttl"><strong>Check-in</strong></div></header>'+ciZeile(i)+'<main class="body3 check"></main><footer class="fuss"><button type="button" class="btn big" data-wn>Weiß ich nicht</button><p class="fuss-t" aria-live="polite"></p><button type="button" class="btn pri big" data-cw hidden>Weiter'+I.right+'</button></footer></div>';
    const bd=app.querySelector('.body3'),wn=app.querySelector('[data-wn]'),cw=app.querySelector('[data-cw]'),t=app.querySelector('.fuss-t'),id='ci-'+i;t.textContent=x.t;
    bd.innerHTML='<section class="blatt check">'+AUFG.html(b,id)+'</section>';const el=document.getElementById('b-'+id),sol=el.querySelector('[data-a="sol"]'),lk=el.querySelector('.src a');if(sol)sol.hidden=true;if(lk)lk.remove();if(!vorher)delete data.ca[key];window.scrollTo(0,0);
    const naechste=()=>{Z.checkin=i+1;save();checkin()};
    AUFG.init(b,el,W,{key,hash:x.s+'-'+x.i+'-1-a',name:gk+' '+x.t,onTry:sc=>{Z.checkin=i+1;const gut=sc>=1,inUe=/#\d{4}-\d\d-lern-\d/.test(b.link||'')?1:0;el.querySelector('[data-a="chk"]').disabled=true;wn.hidden=true;cw.hidden=false;
      if(gut){data.gk[gk]=true;M.rep.start(data,gk);data.ci[gk]={p:1,t:Date.now(),r:inUe};t.innerHTML='<b class="tr">Sitzt.</b> '+V.STADT[i]+' leuchtet.'}else{data.ci[gk]={p:0,t:Date.now(),r:inUe};if(vorher)data.ca[key]=vorher;else delete data.ca[key];el.querySelectorAll('.fn').forEach(f=>f.remove());t.textContent='Noch nicht. Die Station bleibt auf der Route, und die Aufgabe kommt in „Üben“ wieder.'}app.querySelector('.ci-k').outerHTML=ciZeile(i);save();cw.onclick=naechste;cw.focus({preventScroll:true})}});
    wn.onclick=()=>{data.ci[gk]={p:0,t:Date.now()};naechste()}})}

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
/* Griffe lassen sich in alle Richtungen ziehen: dort nicht scrollen (Safari beachtet touch-action in SVG nicht immer) */
document.addEventListener('touchstart',e=>{const t=e.target.closest&&e.target.closest('[style*="touch-action:none"],[style*="touch-action: none"]');if(t&&e.cancelable)e.preventDefault()},{passive:false});
window.addEventListener('hashchange',go);window.addEventListener('resize',()=>{document.querySelectorAll('.fig').forEach(f=>{f.__fit=null;fit(f)})});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
