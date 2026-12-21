/* Maturatrainer Version 2, Lernen im Flug-Design: Startseite, Gebietsauftakt und Stationen als Szenen.
   Aufbau nach den Klassenmodulen: Leitfrage, große Abbildung mit einem Auftrag, darunter Merke, Denkfalle, Vorgerechnet, Matura-Aufgabe. */
(function(){
const C=window.CORE,M=window.MT2,{tex,md}=C,data=C.data,save=()=>C.save(data),I=M.icon;
data.gk=data.gk||{};data.au=data.au||{};data.sd=data.sd||{};data.v2=data.v2||{};
const PAGE=document.body.dataset.page,app=document.getElementById('app'),LERN='grundkompetenzen.html';
const AREAS=['AG','FA','AN','WS'],ANAME={AG:'Algebra und Geometrie',FA:'Funktionale Abhängigkeiten',AN:'Analysis',WS:'Wahrscheinlichkeit und Statistik'},ARANGE={AG:'Aufgaben 1 bis 6',FA:'Aufgaben 7 bis 12',AN:'Aufgaben 13 bis 18',WS:'Aufgaben 19 bis 24'};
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
 ws3:'<path d="M4 32h40" class="s"/><path d="M9 32v-6M16 32v-14M23 32v-24M30 32v-16M37 32v-7" class="w"/>'};
const pic=s=>'<svg class="pic" viewBox="0 0 48 36" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+PIC[s]+'</svg>';
const TN={'AG 2':'(Un\u2011)Glei\u00ADchungen,<br class="lg"> Glei\u00ADchungs\u00ADsysteme','FA 1':'Funktions\u00ADbegriff und Dar\u00ADstel\u00ADlungen','FA 3':'Potenz\u00ADfunktion','FA 4':'Polynom\u00ADfunktion','FA 5':'Expo\u00ADnential\u00ADfunktion','FA 6':'Sinus- und Cosinus\u00ADfunktion',
 'AN 1':'Änderungs\u00ADmaße','AN 3':'Ableitungs- und Stamm\u00ADfunktion','WS 2':'Wahrschein\u00ADlichkeits\u00ADrechnung','WS 3':'Wahrschein\u00ADlichkeits\u00ADverteilungen'};
/* Leitfragen und Schrittnamen für die ausgearbeiteten Gebiete; sonst gilt der Kontextsatz der Abbildung */
const LQ={'ws1:urliste':['Wie werden aus 20 Messwerten fünf Zahlen?','Von der Liste zum Boxplot'],'ws1:boxplot':['Was verraten fünf Marken über 20 Kinder?','Den Boxplot lesen'],'ws1:histo':['Warum ist das höchste Rechteck nicht die größte Gruppe?','Das Histogramm'],
 'ws1:achse':['Wie wird aus 9 % Zuwachs eine Sensation?','Die Achse'],'ws1:boxbau':['Wie werden aus elf Zahlen fünf Marken?','Boxplot bauen'],
 'ws1:kennzahlen':['Ein Wert reißt aus. Wer merkt es: Mittelwert oder Median?','Mittelwert und Median'],'ws1:streuung':['Beide Haltestellen: im Schnitt 10 Minuten. Welche nehmen Sie?','Die Streuung'],
 'ws1:gewogen':['32 Punkte und 27 Punkte. Warum ist das Klassenmittel nicht 29,5?','Gewogenes Mittel'],
 'ag3:tupel':['Was hat die Kassa einer Bäckerei mit Vektoren zu tun?','Listen, die rechnen'],'ag3:pfeil':['Welche zwei Zahlen beschreiben einen Flug?','Spitze minus Schaft'],
 'ag3:rechnen':['Was passiert, wenn zwei Pfeile gleichzeitig ziehen?','Pfeile addieren'],'ag3:gerade':['Wie passt eine ganze Route in eine Gleichung?','Punkt plus t mal Richtung'],
 'ag3:normal':['Woran erkennt man einen rechten Winkel, ohne zu messen?','Normalvektor'],
 'ag1:mengen':['Wo wohnt die Zahl: in $\\mathbb{N}$, $\\mathbb{Z}$, $\\mathbb{Q}$ oder $\\mathbb{R}$?','Zahlenmengen'],'ag1:defm':['Welche Zahlen darf man in den Term nicht einsetzen?','Definitionsmenge'],
 'ag2:formel':['Erst 25 % Rabatt, dann 20 % Steuer: Ist das dasselbe wie 5 % Rabatt?','Faktoren verketten'],'ag2:linfall':['Kann eine Gleichung keine Lösung haben? Oder unendlich viele?','Drei Fälle'],
 'ag2:quadrat':['Wie oft trifft die Parabel die x-Achse?','Zwei, eine, keine'],'ag2:ungl':['Warum dreht sich das Zeichen, wenn man durch −3 teilt?','Zeichen drehen'],
 'ag2:lgs':['Zwei Geraden: ein Schnittpunkt, keiner oder unendlich viele?','Zwei Geraden'],
 'ag4:dreieck':['Wie steil darf eine Rollstuhlrampe sein?','Sinus, Cosinus, Tangens'],'ag4:kreis':['Gleiche Höhe, zwei Gondeln: Wie kann das sein?','Einheitskreis'],
 'fa1:eindeutig':['Jedem x genau ein y: Hält der Graph das ein?','Funktion oder nicht?'],'fa1:eigensch':['Was erzählt eine Temperaturkurve über den Tag?','Eigenschaften lesen'],
 'fa1:schnitt':['Zwei Tarife: Ab wie vielen Minuten ist welcher günstiger?','Schnittpunkt'],
 'fa2:darst':['Zwei Punkte reichen. Wie werden daraus $k$, $d$ und die Gleichung?','Punkte, Tabelle, Gleichung'],'fa2:kd':['Was machen $k$ und $d$ mit der Geraden?','k und d'],
 'fa2:schritt':['Woran erkennt man lineares Wachstum?','Gleicher Schritt, gleicher Zuwachs'],'fa2:modell':['Kommt pro Schritt gleich viel dazu?','Differenzen prüfen'],'fa5:modell':['Wird pro Schritt mit derselben Zahl multipliziert?','Quotienten prüfen'],'fa2:prop':['Doppelt so viel vom einen. Was passiert mit dem anderen?','Direkt und indirekt'],
 'fa3:potenz':['Was macht die Hochzahl mit dem Graphen?','Fünf Grundformen'],
 'fa4:grad':['Wie viele Hügel schafft eine Achterbahn vom Grad $n$?','Grad und Verlauf'],'fa4:argument':['Der Wert ist bekannt. An welchen Stellen wird er erreicht?','Wert sucht Stelle'],
 'fa4:new':['Wie viele Nullstellen, Extremstellen und Wendestellen sind höchstens möglich?','N, E, W zählen'],
 'fa5:prozent':['Plus 50 %, minus 50 %: Alles wieder beim Alten?','Prozent als Faktor'],'fa5:expo':['Wachsen oder schrumpfen: Wer entscheidet das?','c und a'],
 'fa5:vergleich':['Immer plus 20 oder immer mal 1,2: Wer liegt nach acht Schritten vorn?','Plus gegen mal'],'fa5:hwz':['Wie lange wirkt der Kaffee noch?','Halbwertszeit'],
 'fa1:tabgraph':['Wie wird aus einer Tabelle ein Graph?','Tabelle und Graph'],'fa1:ablesen':['Wie warm ist es um 12 Uhr, und wann hat es 16 °C?','Wert oder Argument'],'fa1:modell':['Wie lange stimmt ein Modell?','Gültigkeitsbereich'],'fa1:mehrvar':['Was passiert mit dem Volumen, wenn der Radius doppelt so groß wird?','Faktoren'],'fa3:potab':['Was machen a und b mit dem Graphen?','Strecken und verschieben'],'fa3:hyperbel':['Doppeltes x, halber Wert?','Das Produkt bleibt'],'fa6:viertel':['Wo ist der Sinus am höchsten?','Viertel der Periode'],'fa6:sinvgl':['Welcher Graph schlägt höher aus, welcher schwingt schneller?','Zwei Graphen vergleichen'],'fa6:versch':['Wie wird aus dem Sinus der Cosinus?','Verschieben'],'fa6:riesenrad':['Wann ist die Gondel wieder ganz oben?','Eine Periode'],'fa6:sinus':['Was haben ein Riesenrad und die Gezeiten gemeinsam?','a und b'],'fa6:tangente':['Wie steil ist der Sinus an jeder Stelle?','Steigung abtasten'],
 'an1:bars':['Um wie viel ist das Kinoticket teurer geworden?','Absolut, relativ, Faktor'],'an1:secant':['Wie schnell ist man in einem einzigen Augenblick?','Sekante wird Tangente'],
 'an1:translate':['Tacho oder Navi: Wer misst was?','Sätze übersetzen'],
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
 'ws3:intervall':['Ab wann ist ein Wert ungewöhnlich?','Intervalle und Quantile']};
const HL={ws1:['Daten lesen.','Nichts glauben.'],ag3:['Zahlen mit','Richtung'],ag1:['Wo wohnt','die Zahl?'],ag2:['Erst übersetzen,','dann rechnen.'],ag4:['Drei Seiten,','ein rechter Winkel'],
 fa1:['Jedem x','genau ein y'],fa2:['Pro Schritt','gleich viel dazu'],fa3:['Die Hochzahl','macht die Form'],fa4:['Hügel, Täler,','Nullstellen'],fa5:['Pro Schritt','mal dieselbe Zahl'],
 fa6:['Höhe a,','Tempo b'],an1:['Um wie viel?','Wie schnell?'],an2:['Vier Regeln,','dann Routine'],an3:['Bergauf, Gipfel,','bergab'],an4:['Viele Streifen,','ein Ganzes'],
 ws2:['Richtig zählen','statt raten'],ws3:['Viele Zufälle','haben eine Form']};
/* Fallen als Behauptung: [Satz, stimmt?] in der Reihenfolge der Fallen einer Station */
const CLAIMS={'WS 1.1':[['Wie viele Kinder genau 125 cm groß sind, verrät ein Boxplot nicht.',true],['Im Histogramm zeigt das höchste Rechteck immer die Klasse mit den meisten Werten.',false]],
 'WS 1.2':[['Ein Säulendiagramm, dessen Achse erst bei 1 000 beginnt, ist nicht falsch. Nur das Verhältnis der Säulenhöhen sagt dann nichts mehr.',true]],
 'WS 1.3':[['Der Median von 7, 2, 9 ist 2, weil die 2 in der Mitte steht.',false]],
 'WS 1.4':[['Gruppe A hat das Mittel 32, Gruppe B das Mittel 27. Zusammen ist das Mittel sicher 29,5.',false]],
 'AG 3.1':[['Ein Gesamtpreis ist eine Zahl und kein Vektor.',true]],
 'AG 3.2':[['Den Vektor von $A$ nach $B$ erhält man mit $A-B$.',false]],
 'AG 3.3':[['$(-2\\,|\\,-4\\,|\\,-6)$ ist parallel zu $(1\\,|\\,-2\\,|\\,3)$.',false]],
 'AG 3.4':[['Haben zwei Geraden verschiedene Startpunkte, sind es sicher verschiedene Geraden.',false]],
 'AG 3.5':[['$(2\\,|\\,3)$ und $(3\\,|\\,2)$ stehen normal aufeinander.',false]],
 'AG 1.1':[['$-\\sqrt{169}$ ist eine irrationale Zahl.',false]],
 'AG 1.2':[['Der Term $\\sqrt{x}-1$ ist für alle $x\\geq 0$ definiert.',true]],
 'AG 2.1':[['Minus 25 % und danach plus 20 % ergibt insgesamt minus 5 %.',false]],
 'AG 2.2':[['Die Gleichung $a\\cdot x=15$ hat für jedes $a$ genau eine Lösung, nämlich $x=\\frac{15}{a}$.',false]],
 'AG 2.3':[['Die Gleichung $x^2+4=0$ hat keine reelle Lösung.',true]],
 'AG 2.4':[['Aus $-3x\\leq 6$ folgt $x\\leq -2$.',false]],
 'AG 2.5':[['Sind die linken Seiten zweier Gleichungen Vielfache voneinander, hat das System unendlich viele Lösungen.',false]],
 'AG 4.1':[['Die Seite, die für $\\alpha$ die Gegenkathete ist, ist für den anderen spitzen Winkel die Ankathete.',true]],
 'AG 4.2':[['$\\sin\\alpha=0{,}5$ hat zwischen 0° und 360° nur die Lösung 30°.',false]],
 'AN 1.1':[['Steigt ein Preis um 25 % und fällt danach um 25 %, ist er wieder beim Anfangswert.',false],['Steigt ein Zinssatz von 2 % auf 3 %, ist er um 50 % gestiegen.',true]],
 'AN 1.2':[['$\\frac{f(5)-f(2)}{3}$ ist die momentane Änderungsrate an der Stelle 3,5.',false],['$f(b)-f(a)$ ist eine mittlere Änderungsrate.',false]],
 'AN 1.3':[['$N^\\prime(2)=500$ Bakterien pro Stunde heißt: In der dritten Stunde kommen genau 500 Bakterien dazu.',false],['„Die Steigung von $V$ bei 3 ist $-12$“ ist eine vollständige Deutung im Kontext.',false]],
 'AN 2.1':[['$(x+7)^\\prime=1$, weil die 7 beim Ableiten wegfällt.',true],['$[\\sin(3x)]^\\prime=\\cos(3x)$.',false]],
 'AN 3.1':[['Heißt es „zu Beginn 35 m/s“, darf man für die Konstante trotzdem einfach $C=0$ nehmen.',false]],
 'AN 3.2':[['Wo $f^\\prime$ einen Hochpunkt hat, hat auch $f$ einen Hochpunkt.',false],['Liegt der Graph von $f^\\prime$ weit unter der $x$-Achse, fällt $f$ dort steil.',true]],
 'AN 3.3':[['Ist $f^\\prime(x_0)=0$, hat $f$ an der Stelle $x_0$ sicher einen Hoch- oder Tiefpunkt.',false],['Ein steigender Graph ist immer linksgekrümmt.',false]],
 'AN 4.1':[['Mit den linken Randwerten der Streifen erhält man immer die Untersumme.',false]],
 'AN 4.2':[['$\\int x^3\\,\\mathrm{d}x=\\frac{x^4}{4}+C$.',true],['$\\int\\mathrm{e}^{2x}\\,\\mathrm{d}x=2\\,\\mathrm{e}^{2x}+C$.',false]],
 'AN 4.3':[['$\\int_a^b f(x)\\,\\mathrm{d}x$ ist immer der Flächeninhalt zwischen Graph und $x$-Achse.',false],['$\\int_0^{10} r(t)\\,\\mathrm{d}t$ gibt an, wie viel Wasser nach 10 Minuten im Teich ist.',false]],
 'FA 1.1':[['Jede Gleichung mit $x$ und $y$ beschreibt eine Funktion $y=f(x)$.',false]],'FA 1.3':[['Ein Punkt drei Kästchen über der $x$-Achse hat immer den $y$-Wert 3.',false]],
 'FA 1.5':[['Wo eine Funktion am größten ist, steigt sie auch am stärksten.',false]],
 'FA 2.3':[['„Der Preis steigt um 1,80 €“ ist eine vollständige Deutung von $k=1{,}8$.',false]],
 'FA 2.4':[['Für $f(x)=a\\cdot x+b$ gilt $f(x+2)=f(x)+2\\cdot a$.',true]],
 'FA 2.5':[['„Jeden Tag 2 % weniger“ beschreibt eine lineare Abnahme.',false]],
 'FA 2.6':[['Jede lineare Funktion ist direkt proportional.',false]],
 'FA 3.3':[['Bei $f(x)=3\\cdot x^{-1}+2$ ist 2 der Funktionswert an der Stelle 0.',false]],
 'FA 3.4':[['$f(x)=10-x$ ist indirekt proportional, weil der Wert kleiner wird, wenn $x$ größer wird.',false]],
 'FA 4.1':[['Ein Graph mit zwei Bögen kann Grad 3 haben, aber nicht Grad 2.',true]],
 'FA 4.2':[['Gilt $f(0)=f(4)$, liegt bei jeder Polynomfunktion eine Extremstelle bei 2.',false]],
 'FA 4.4':[['Eine Polynomfunktion vom Grad 4 hat mindestens 2 Nullstellen.',false]],
 'FA 5.1':[['„Erhöht sich jede Stunde um 100 %“ heißt Faktor 2 pro Stunde.',true]],
 'FA 5.3':[['Bei $N(t)=N_0\\cdot\\mathrm{e}^{0{,}5t}$ nimmt $N$ ab, weil $\\lambda=0{,}5$ kleiner als 1 ist.',false]],
 'FA 5.4':[['Verneunfacht sich ein Bestand in 2 Stunden, wird er pro Stunde mit 4,5 multipliziert.',false]],
 'FA 5.5':[['Nach einer halben Halbwertszeit sind noch 75 % da.',false]],
 'FA 5.6':[['„Jedes Jahr 5 % des aktuellen Werts dazu“ ist exponentielles Wachstum.',true]],
 'FA 6.3':[['Je größer $b$ in $a\\cdot\\sin(b\\cdot x)$, desto länger die Periode.',false]],
 'FA 6.5':[['$\\sin\\left(x+\\frac{\\pi}{2}\\right)$ ist der Sinusgraph, um $\\frac{\\pi}{2}$ nach rechts verschoben.',false]],
 'WS 2.1':[['Bei zwei gezogenen Karten ist das Gegenteil von „höchstens eine rote“ das Ereignis „keine rote“.',false]],
 'WS 2.2':[['Bei der relativen Häufigkeit stehen im Nenner alle Beobachtungen, die Treffer selbst eingeschlossen.',true]],
 'WS 2.3':[['Die Wahrscheinlichkeit für genau eine gerade Zahl bei drei Würfen ist $\\frac{1}{8}$.',false]],
 'WS 2.4':[['Für Gold, Silber und Bronze unter $n$ Personen gibt es $\\binom{n}{3}$ Möglichkeiten.',false]],
 'WS 3.1':[['Der Erwartungswert ist der Wert, der am häufigsten vorkommt.',false]],
 'WS 3.2':[['„Weniger als 3 Treffer“ heißt $X\\le 2$.',true]],
 'WS 3.3':[['Zieht man aus 20 Karten 5 ohne Zurücklegen, ist die Anzahl der Herzkarten binomialverteilt.',false]],
 'WS 3.4':[['$f(\\mu)$ ist die Wahrscheinlichkeit, genau den Wert $\\mu$ zu erhalten.',false],['Wird $\\sigma$ größer, wird die Glockenkurve breiter und niedriger.',true]],
 'WS 3.5':[['Für ein symmetrisches 95-%-Intervall sucht man die Grenze $b$ mit $P(X\\le b)=0{,}95$.',false]],
 'FA 1.2':[['$V=\\frac{1}{3}r^2\\pi h$ ist als Funktion von $h$ eine quadratische Funktion.',false]],
 'FA 1.4':[['Die Frage „Wann ist $f(x)=w$?“ hat immer genau eine Antwort.',false]],
 'FA 1.6':[['Mit der Lösung von $f(x)=g(x)$ ist der Schnittpunkt vollständig angegeben.',false]],
 'FA 1.7':[['Liefert ein Modell für eine Menge einen negativen Wert, ist die Menge dort negativ.',false]],
 'FA 1.8':[['Verdreifacht man in $V=\\pi r^2h$ den Radius, wird das Volumen verdreifacht.',false]],
 'FA 1.9':[['Bei exponentiellem Wachstum kommt pro Schritt derselbe Betrag dazu.',false]],
 'FA 6.2':[['Ob der Taschenrechner in Grad oder im Bogenmaß rechnet, ist für $\\sin(2x)$ egal.',false]],
 'FA 6.4':[['Zwischen zwei Zeitpunkten mit derselben Höhe liegt immer genau eine Periode.',false]],'FA 6.6':[['$(\\cos x)^\\prime=\\sin x$.',false]]};
const LBL={merke:'Merke',falle:'Denkfalle',weg:'Vorgerechnet',zuord:'Zuordnen',check:'Matura-Aufgabe',kontext:'Im Kontext',text:''};
const gOf=slug=>M.G.find(g=>M.slug(g.code)===slug);
const per=g=>M.nf(g.n/17);
const hours=()=>M.doneAll(data);
const rank=h=>h>=72?'Kapitänsstreifen':h>=50?'Langstrecke':h>=20?'Linienflug':h>=5?'Erste Soloflüge':'Flugschule';
function load(slug,cb){if(window.GKDATA&&GKDATA[slug]){cb();return}const sc=document.createElement('script');sc.src='gk-'+slug+'.js';
  sc.onload=()=>{let n=0;const go=()=>{if(window.katex||n++>30)cb();else setTimeout(go,100)};go()};sc.onerror=()=>{app.innerHTML='<p class="pad">Die Datei für dieses Gebiet fehlt.</p>'};document.head.appendChild(sc)}
function nextOf(){const last=data.v2.last;if(last){const m=last.match(/^([a-z]{2}\d)-(\d+)$/);if(m){const L=(window.GKIDX||{})[m[1]]||[],x=L[+m[2]-1];if(x&&!data.gk[x.gk])return {g:gOf(m[1]),s:m[1],n:+m[2],t:x.t}}}
  for(const g of M.ORDER){const s=M.slug(g.code),L=(window.GKIDX||{})[s]||[];for(let i=0;i<L.length;i++)if(!data.gk[L[i].gk])return {g,s,n:i+1,t:L[i].t}}return null}
const head=cur=>'<header class="top"><a class="brand" href="index.html"><svg width="30" height="30" viewBox="0 0 34 34" aria-hidden="true"><circle cx="17" cy="17" r="15" fill="none" stroke="#FFB547" stroke-width="2"/><path d="M6 19 L17 13 L28 19" fill="none" stroke="#5CE1E6" stroke-width="2.5" stroke-linecap="round"/><circle cx="17" cy="13" r="2.5" fill="#FFB547"/></svg>Maturatrainer</a>'+
  '<nav class="main" aria-label="Bereiche"><a href="grundkompetenzen.html"'+(cur?' aria-current="page"':'')+'>Lernen</a><a href="probematura.html#ueben">Üben</a><a href="probematura.html">Probematura</a><a href="allgemeines.html">Prüfungstipps</a></nav>'+
  '<a class="hrs" href="index.html" title="Jede abgeschlossene Station zählt als Flugstunde">'+ic(PLANE,18)+'<b>'+hours()+'</b> Flugstunden<i>'+rank(hours())+'</i></a></header>';

/* ---------- Startseite: Flugroute und Gebiete ---------- */
function route(){const W=1100,H=116,x0=46,x1=1054,P=t=>{const x=x0+(x1-x0)*t,y=84-50*Math.sin(Math.PI*t);return [x,y]},d=[];
  for(let i=0;i<=60;i++){const p=P(i/60);d.push((i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1))}
  const cov=M.cover(data),covA={};AREAS.forEach(a=>{covA[a]=M.G.filter(g=>g.a===a).reduce((s,g)=>s+g.n*M.done(data,g)/g.tot,0)/17});
  let ticks='',labs='';for(let i=0;i<24;i++){const a=AREAS[Math.floor(i/6)],t=(i+1)/25,p=P(t),on=(i%6)<Math.round(covA[a]);
    ticks+='<circle cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="'+(on?6.5:5)+'" class="tk'+(on?' on':'')+'" data-area="'+a+'"/>'+(i%6===0?'<text x="'+p[0].toFixed(1)+'" y="'+(p[1]+24).toFixed(1)+'" class="tn" text-anchor="middle">'+(i+1)+'</text>':'')}
  AREAS.forEach((a,j)=>{const p=P((j*6+3.5)/25);labs+='<text x="'+p[0].toFixed(1)+'" y="'+(p[1]-20).toFixed(1)+'" class="tl" data-area="'+a+'" text-anchor="middle">'+a+'</text>'});
  const t=Math.min(24,cov)/25,p=P(t),q=P(Math.min(1,t+.01)),ang=Math.atan2(q[1]-p[1],q[0]-p[0])*180/Math.PI+45;
  return '<svg class="route" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Flugroute durch Teil 1: 24 Aufgaben in vier Abschnitten. Stoff für '+M.nf(cov)+' von 24 Aufgaben ist durch."><path d="'+d.join(' ')+'" class="rp"/>'+
    '<text x="'+x0+'" y="110" class="te" text-anchor="middle">Start</text><text x="'+x1+'" y="110" class="te end" text-anchor="middle">Matura</text><circle cx="'+x0+'" cy="84" r="5" class="rs"/><path d="M'+(x1-1)+' 84v-26l16 6.5-16 6.5" class="flag"/>'+ticks+labs+
    '<g class="pl" transform="translate('+p[0].toFixed(1)+' '+(p[1]-1).toFixed(1)+') rotate('+ang.toFixed(1)+') translate(-15 -15) scale(1.15)">'+PLANE+'</g></svg>'}
function tile(g,nx){const s=M.slug(g.code),dn=M.done(data,g);
  return '<a class="tile'+(nx&&nx.s===s?' nx':'')+(dn>=g.tot?' all':'')+'" href="'+LERN+'#'+s+'" data-area="'+g.a+'" style="--n:'+g.n+';--k:'+g.tot+'">'+pic(s)+'<span class="tn">'+(TN[g.code]||g.name)+'</span>'+(HL[s]?'<span class="tg">'+HL[s].join(' ')+'</span>':'')+
    '<span class="bx" role="img" aria-label="'+dn+' von '+g.tot+' Stationen abgeschlossen">'+Array.from({length:g.tot},(_,i)=>'<i'+(i<dn?' class="on"':'')+'></i>').join('')+'</span><span class="tc">'+g.code+'</span><span class="ts">rund '+per(g)+' pro Matura</span></a>'}
function columns(nx){return '<div class="mosaic">'+AREAS.map(a=>'<section class="mc" data-area="'+a+'"><h2><b>'+ANAME[a]+'</b><small>'+ARANGE[a]+'</small></h2><div class="mt">'+M.G.filter(g=>g.a===a).sort((x,y)=>y.n-x.n).map(g=>tile(g,nx)).join('')+'</div></section>').join('')+'</div>'}
function home(){document.title='Maturatrainer Mathematik';const nx=nextOf(),cov=M.cover(data),any=hours()>0;
  const cta=nx?'<a class="btn pri big" href="'+LERN+'#'+nx.s+'-'+nx.n+'"><span>'+(any?'Weiterfliegen':'Boarding')+'</span>'+I.right+'</a><small>'+nx.g.name+', Station '+nx.n+': '+nx.t+'</small>':'<a class="btn pri big" href="probematura.html"><span>Zur Probematura</span>'+I.right+'</a><small>Alle 72 Stationen sind abgeschlossen.</small>';
  app.innerHTML='<div class="wrap">'+head(1)+'<section class="hero"><div class="hero-t"><h1>Flugziel: <em>Matura.</em></h1><p>Teil 1 dauert 24 Aufgaben. Hier lernen Sie den Stoff dafür, Gebiet für Gebiet. '+(any?'Stoff für <b>'+M.nf(cov)+' von 24</b> Aufgaben ist durch.':'Je höher ein Feld, desto öfter kommt das Gebiet.')+'</p></div><div class="cta">'+cta+'</div>'+route()+
    '<p class="ansage">'+I.info+'<span>Durchsage: Bitte bleiben Sie angeschnallt, bis die Formel vollständig zum Stillstand gekommen ist.</span></p></section>'+columns(nx)+
    '<section class="more"><h2>Wenn der Stoff sitzt</h2><div class="mg"><a class="mtile" href="probematura.html#ueben"><small>Üben</small><b>Einzelne Aufgaben</b><span>Nach Gebiet, als Test oder gezielt die Schwachstellen.</span></a>'+
    '<a class="mtile hot" href="probematura.html"><small>Prüfen</small><b>Probematura</b><span>Alle echten Termine seit 2021, mit Zeit und Lösungswegen.</span></a>'+
    '<a class="mtile" href="allgemeines.html"><small>Wissen</small><b>Prüfungstipps</b><span>Aufgabenformate, Rechenweg zeigen, falsch angekreuzt: was tun.</span></a></div></section></div>'}
function overview(){document.title='Lernen · Maturatrainer';app.innerHTML='<div class="wrap">'+head(1)+'<section class="ovh"><h1>Alle Gebiete</h1><p>Vier Spalten, je sechs Aufgaben in Teil 1. Je höher ein Feld, desto öfter kommt das Gebiet.</p></section>'+columns(nextOf())+'</div>';window.scrollTo(0,0)}

/* ---------- Gebiet: Auftakt und Stationen ---------- */
const same=(a,b)=>{const w=t=>t.toLowerCase().replace(/[^a-zäöüß ]/g,'').split(/\s+/).filter(x=>x.length>2),A=w(a),B=new Set(w(b));return A.length&&A.filter(x=>B.has(x)||[...B].some(y=>y.slice(0,5)===x.slice(0,5))).length>=A.length*.6};
function gebiet(slug){load(slug,()=>{const G=GKDATA[slug],g=gOf(slug),W=(window.GKW||{})[slug]||{};document.title=G.title+' · Maturatrainer';ST=null;
  const L=G.stations,first=L.findIndex(s=>!data.gk[s.gk]),at=first<0?0:first,dn=M.done(data,g),hl=HL[slug];
  const fw=(L[0].blocks.find(b=>b.t==='widget'&&!b.heft)||{}).id;
  app.innerHTML='<div class="wrap" data-area="'+g.a+'">'+head(1)+'<a class="back" href="#">'+I.left+'<span>Alle Gebiete</span></a>'+
    '<section class="gh"><div class="gh-t"><p class="kick">'+G.code+' · '+ANAME[g.a]+'</p><h1>'+(hl?hl[0]+' <em>'+hl[1]+'</em>':G.title)+'</h1>'+(hl?'<p class="gh-n">'+G.title+'</p>':'')+(hl&&same(hl.join(' '),G.motto||'')?'':'<p class="motto">'+md(G.motto||'')+'</p>')+'<p class="intro">'+md(G.intro||'')+'</p>'+
    '<p class="facts"><span>rund <b>'+per(g)+'</b> Aufgaben pro Matura</span><span><b>'+L.length+'</b> Stationen</span></p></div><div class="gh-f">'+(fw&&W[fw]?'<div class="fig"></div><div class="ctlw"></div><p class="gh-c">Zum Anfassen: probieren Sie es gleich aus.</p>':pic(slug))+'</div>'+
    '<div class="go"><div><b>'+(dn>=L.length?'Alles abgeschlossen. Noch eine Runde?':dn?'Weiter, wo Sie aufgehört haben':'Bereit für den ersten Schritt?')+'</b><span>Station '+(at+1)+': '+L[at].title+'</span></div><a class="btn pri big" href="#'+slug+'-'+(at+1)+'"><span>'+(dn?'Weiter':'Los geht’s')+'</span>'+I.right+'</a></div></section>'+
    '<ol class="sts">'+L.map((s,i)=>{const d=!!data.gk[s.gk],n=steps(s).length;return '<li><a href="#'+slug+'-'+(i+1)+'"'+(d?' class="dn"':'')+'><span class="no">'+(d?I.check:i+1)+'</span><span class="st-t"><strong>'+s.title+'</strong><span class="z">'+md(s.ziel||'')+'</span></span><span class="stt">'+(d?'erledigt':n+(n===1?' Schritt':' Schritte'))+'</span></a></li>'}).join('')+'</ol>'+
    '<p class="links"><a href="#'+slug+'-s">Spickzettel: alle Formeln auf einen Blick</a><a href="heft-'+slug+'.pdf" download>Lernheft als PDF</a></p></div>';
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
function auf(fig,list,key,box,onAll){let i=Math.min(data.au[key]||0,list.length),solved=false;const n=list.length;
  const dots=k=>'<span class="dots" aria-hidden="true">'+list.map((_,j)=>'<i class="'+(j<k?'on':'')+'"></i>').join('')+'</span>';
  const render=msg=>{if(i>=n){box.className='auf done';box.innerHTML='<span class="auf-k">'+I.check+'Alle '+n+' Aufträge gelöst'+dots(n)+'</span><p class="auf-q">Probieren Sie ruhig weiter. Unter der Abbildung geht es mit dem Merkstoff weiter.</p><span class="auf-r"><button type="button" class="lnk" data-r>Noch einmal</button></span>';
      box.querySelector('[data-r]').onclick=()=>{i=0;solved=false;data.au[key]=0;save();render()};onAll(true);return}
    const a=list[i];box.className='auf'+(solved?' ok':'');
    box.innerHTML='<span class="auf-k">'+(solved?I.check:TARGET)+'Auftrag '+(i+1)+' von '+n+dots(i+(solved?1:0))+'</span><p class="auf-q">'+md(solved?(msg||'Genau.'):a.q)+'</p>'+(!solved&&msg?'<p class="auf-h">'+md(msg)+'</p>':'')+
      '<span class="auf-r">'+(solved?'<button type="button" class="btn pri" data-n>'+(i+1<n?'Nächster Auftrag':'Fertig')+I.right+'</button>':(a.tip?'<button type="button" class="chip" data-t>'+I.bulb+'Tipp</button>':''))+'</span>';
    const bn=box.querySelector('[data-n]');if(bn)bn.onclick=()=>{i++;solved=false;data.au[key]=i;save();render();if(fig.__s)fig.__au.chk()};
    const bt=box.querySelector('[data-t]');if(bt)bt.onclick=()=>render(a.tip)};
  fig.__au={chk(){fit(fig);if(solved||i>=n)return;const s=fig.__s,a=list[i];if(!s)return;let ok=false;try{ok=a.ok(s)}catch(e){}
    if(ok){solved=true;render(a.yes||'Genau.');const st=fig.closest('.scn');if(st){st.classList.remove('hit');void st.offsetWidth;st.classList.add('hit')}}
    else if(a.no){let m='';try{m=a.no(s)||''}catch(e){}const cur=box.querySelector('.auf-h');if((cur?cur.innerHTML:'')!==(m?md(m):''))render(m)}}};
  render()}

/* ---------- Station: Schritte als Szenen ---------- */
let ST=null;
function steps(s){const out=[];let cur=null,lead=[];const has=s.blocks.some(b=>b.t==='widget'&&!b.heft);
  s.blocks.forEach((b,k)=>{if(b.heft)return;if(b.t==='widget'){cur={w:b,rest:lead,k};lead=[];out.push(cur)}else if(!cur&&has)lead.push({b,k});else{if(!cur){cur={w:null,rest:[],k};out.push(cur)}cur.rest.push({b,k})}});return out}
const sname=(T,j)=>{const x=T.steps[j];if(x.w){const q=LQ[T.slug+':'+x.w.id];if(q)return q[1]}return T.steps.length>1?'Schritt '+(j+1):T.s.title};
function station(slug,n,k){load(slug,()=>{const G=GKDATA[slug],W=(window.GKW||{})[slug]||{},s=G.stations[n-1];if(!s){gebiet(slug);return}
  ST={G,W,slug,n,s,steps:steps(s),k:0,g:gOf(slug)};document.title=s.title+' · '+G.title;data.v2.last=slug+'-'+n;save();
  app.innerHTML='<div class="frame" data-area="'+ST.g.a+'"><header class="lbar"><a class="back" href="#'+slug+'">'+I.left+'<span>'+G.title+'</span></a><div class="ttl"><span class="no">Station '+n+' von '+G.stations.length+'</span><strong>'+s.title+'</strong></div><nav class="tns" aria-label="Schritte dieser Station"></nav></header>'+
    '<main class="body"></main><footer class="nbar"><a class="nb prev"></a><div class="nmid"></div><a class="nb next"></a></footer></div>';
  show(k||0)})}
const sdKey=(T,j)=>T.s.gk+':'+j;
function stepDone(j){const T=ST;if(!data.sd[sdKey(T,j)]){data.sd[sdKey(T,j)]=1;save()}if(T.steps.every((_,i)=>data.sd[sdKey(T,i)])&&!data.gk[T.s.gk]){data.gk[T.s.gk]=true;save();finish(true)}bars()}
function bars(){const T=ST,k=T.k,N=T.G.stations.length,L=T.steps.length,dn=T.steps.filter((_,i)=>data.sd[sdKey(T,i)]).length;
  app.querySelector('.tns').innerHTML=L>1?T.steps.map((_,j)=>'<a href="#'+T.slug+'-'+T.n+'-'+(j+1)+'" class="'+(j===k?'cur':'')+(data.sd[sdKey(T,j)]?' ok':'')+'"'+(j===k?' aria-current="step"':'')+' aria-label="Schritt '+(j+1)+': '+sname(T,j)+'">'+(j+1)+'</a>').join(''):'';
  app.querySelector('.nmid').innerHTML='<b>'+dn+' / '+L+'</b><span>'+(L===1?'Schritt':'Schritte')+' erledigt</span>';
  const pv=app.querySelector('.nb.prev'),nx=app.querySelector('.nb.next');
  if(k>0){pv.href='#'+T.slug+'-'+T.n+'-'+k;pv.innerHTML='<small>'+I.left+'Zurück zu Schritt '+k+'</small><b>'+sname(T,k-1)+'</b>'}
  else if(T.n>1){pv.href='#'+T.slug+'-'+(T.n-1);pv.innerHTML='<small>'+I.left+'Vorige Station</small><b>'+T.G.stations[T.n-2].title+'</b>'}
  else{pv.href='#'+T.slug;pv.innerHTML='<small>'+I.left+'Zurück</small><b>Zum Überblick</b>'}
  if(k<L-1){nx.href='#'+T.slug+'-'+T.n+'-'+(k+2);nx.innerHTML='<small>Weiter zu Schritt '+(k+2)+I.right+'</small><b>'+sname(T,k+1)+'</b>'}
  else if(T.n<N){nx.href='#'+T.slug+'-'+(T.n+1);nx.innerHTML='<small>Nächste Station'+I.right+'</small><b>'+T.G.stations[T.n].title+'</b>'}
  else{nx.href='#'+T.slug;nx.innerHTML='<small>Gebiet fertig'+I.right+'</small><b>Zum Überblick</b>'}
  nx.classList.toggle('rdy',!!data.sd[sdKey(T,k)])}
function wk(x,id,fi){const b=x.b,T=ST;
  if(b.t==='merke')return '<section class="wk merke" id="w-'+x.k+'"><p class="wl">Merke</p>'+(b.title?'<h3>'+md(b.title)+'</h3>':'')+'<div class="mrows">'+b.rows.map(r=>'<div class="mr"><span class="mn">'+md(r[0])+'</span>'+(r[1]?'<span class="mf">'+tex('\\displaystyle '+r[1])+'</span>':'')+'<span class="md">'+md(r[2])+(r[3]?' <i>'+md(r[3])+'</i>':'')+'</span></div>').join('')+'</div>'+(b.foot?'<p class="mft">'+md(b.foot)+'</p>':'')+'</section>';
  if(b.t==='falle'){const cl=(CLAIMS[T.s.gk]||[])[fi];
    return '<section class="wk falle" id="w-'+x.k+'" data-fi="'+fi+'"><p class="wl">Denkfalle</p><blockquote>'+md(cl?cl[0]:b.title)+'</blockquote><div class="yn">'+(cl?'<span>Stimmt das?</span><button type="button" class="btn" data-xyn="1">Stimmt</button><button type="button" class="btn" data-xyn="0">Stimmt nicht</button>':'<button type="button" class="btn" data-xyn="x">Auflösen</button>')+'</div><div class="sol" hidden><p class="verdict"></p>'+(cl?'<h3>'+md(b.title)+'</h3>':'')+b.p.map(p=>'<p>'+md(p)+'</p>').join('')+'</div></section>'}
  return '<section class="wk '+b.t+'" id="w-'+x.k+'">'+(b.t==='zuord'?'<p class="wl">Zuordnen</p>':'')+C.block(b,id)+'</section>'}
function show(k){const T=ST;k=Math.max(0,Math.min(T.steps.length-1,k));T.k=k;const x=T.steps[k],body=app.querySelector('.body'),b=x.w,last=k===T.steps.length-1;let fi=0;
  for(let j=0;j<k;j++)fi+=T.steps[j].rest.filter(y=>y.b.t==='falle').length;
  const q=b?(LQ[T.slug+':'+b.id]||[b.ctx||T.s.title])[0]:T.s.title,sub=b?(LQ[T.slug+':'+b.id]&&b.ctx?b.ctx:(!b.ctx?T.s.ziel:'')):T.s.ziel;
  const jump=x.rest.filter(y=>LBL[y.b.t]).map(y=>'<a href="#w-'+y.k+'" data-j="w-'+y.k+'">'+LBL[y.b.t]+'</a>').join('');
  const rest=x.rest.map(y=>{const h=wk(y,T.slug+'-'+(T.n-1)+'-'+y.k,fi);if(y.b.t==='falle')fi++;return h}).join('');
  body.innerHTML=(b?'<section class="scn"><header class="scn-h"><div><h2 class="scn-q">'+md(q)+'</h2>'+(sub?'<p class="scn-s">'+md(sub)+'</p>':'')+'</div><div class="scn-x"></div></header><div class="auf" aria-live="polite"></div><div class="scn-main side"><div class="fig"></div><div class="ctlw"></div></div></section>'
      :'<section class="scn plain"><header class="scn-h"><div><h2 class="scn-q">'+md(q)+'</h2>'+(sub?'<p class="scn-s">'+md(sub)+'</p>':'')+'</div></header></section>')+
    (jump?'<nav class="jump" aria-label="Darunter"><span>Darunter</span>'+jump+I.down+'</nav>':'')+'<div class="work">'+rest+(last?'<section class="wk fin" id="w-fin"><p class="wl">Kurz gefasst</p>'+(T.s.kurz?'<ul class="kz">'+T.s.kurz.map(z=>'<li>'+md(z)+'</li>').join('')+'</ul>':'')+'<div class="reward"></div></section>':'')+'</div>';
  body.scrollTop=0;window.scrollTo(0,0);
  if(b){const fg=body.querySelector('.fig'),bx=body.querySelector('.auf'),ctl=body.querySelector('.ctlw');if(b.lay)fg.dataset.lay=b.lay;if(T.W[b.id])T.W[b.id](fg,ctl,T.G);fit(fg);if(!fg.querySelector('svg,canvas')){fg.closest('.scn-main').className='scn-main flow';fg.closest('.scn').classList.add('textual')}
    const dm=ctl.querySelector('.lnk.demo');if(dm){dm.className='xplain';dm.innerHTML='<i>'+PLAY+'</i>'+dm.textContent;body.querySelector('.scn-x').appendChild(dm)}
    fg.addEventListener('pointerdown',()=>fg.classList.add('touched'));
    if(T.W.auf&&T.W.auf[b.id])auf(fg,T.W.auf[b.id],T.slug+':'+b.id,bx,ok=>{if(ok)stepDone(k)});else{bx.remove();new MutationObserver(()=>fit(fg)).observe(fg,{childList:true})}
    fg.__fit=null;fit(fg)}
  x.rest.forEach(y=>{const el=document.getElementById('b-'+T.slug+'-'+(T.n-1)+'-'+y.k);if(!el)return;if(y.b.t==='weg')C.wegInit(el);if(y.b.t==='zuord')C.zuordInit(y.b,el);if(y.b.t==='check')C.checkInit(y.b,el,T.W)});
  if(last)finish(false);bars()}
function finish(fresh){const T=ST,box=app.querySelector('.reward');if(!box)return;const s=T.s,N=T.G.stations.length;
  if(!data.gk[s.gk]){box.innerHTML='<button type="button" class="btn pri big" data-xdone>'+I.check+'Station abschließen</button>';return}
  const dn=M.done(data,T.g),nx=T.n<N?{h:'#'+T.slug+'-'+(T.n+1),t:T.G.stations[T.n].title}:{h:'#',t:'Alle Gebiete'},h=hours();
  box.innerHTML='<div class="rw'+(fresh?' in':'')+'"><span class="badge">'+ic(PLANE,34)+'</span><div><strong>'+(dn>=T.g.tot?'Gebiet komplett. ':'Station '+T.n+' sitzt. ')+'Flugstunde '+h+' im Logbuch.</strong><span class="bx big" aria-hidden="true">'+Array.from({length:T.g.tot},(_,i)=>'<i class="'+(i<dn?'on':'')+(fresh&&i===dn-1?' new':'')+'"></i>').join('')+'</span><span>'+dn+' von '+T.g.tot+' Stationen in diesem Gebiet. Stoff für '+M.nf(M.cover(data))+' von 24 Aufgaben ist durch.</span></div></div>'+
    '<div class="rw-nav"><a class="btn pri big" href="'+nx.h+'"><span>Weiter: '+nx.t+'</span>'+I.right+'</a><button type="button" class="lnk" data-xundo>Abschluss zurücknehmen</button></div>';
  if(fresh){const hb=app.querySelector('.nmid');if(hb)hb.classList.add('pop')}}
app.addEventListener('click',e=>{const j=e.target.closest('[data-j]');if(j){e.preventDefault();const el=document.getElementById(j.dataset.j);if(el)el.scrollIntoView({behavior:'smooth',block:'start'});return}
  const nb=e.target.closest('.nb.next');if(nb&&ST){const x=ST.steps[ST.k];if(!(x.w&&ST.W.auf&&ST.W.auf[x.w.id]))stepDone(ST.k);return}
  const b=e.target.closest('button');if(!b||!ST)return;const T=ST,D=b.dataset;
  if(D.xyn!=null){const sec=b.closest('.falle'),cl=(CLAIMS[T.s.gk]||[])[+sec.dataset.fi],v=sec.querySelector('.verdict');if(cl){const right=(D.xyn==='1')===cl[1];v.className='verdict '+(right?'ok':'no');v.innerHTML='<b>'+(right?'Richtig.':'Leider nein.')+'</b> Die Behauptung '+(cl[1]?'stimmt.':'stimmt nicht.');sec.querySelectorAll('[data-xyn]').forEach(y=>{y.disabled=true;y.classList.toggle('pick',y===b);y.classList.toggle('true',(y.dataset.xyn==='1')===cl[1])})}else{v.remove();b.hidden=true}
    sec.querySelector('.sol').hidden=false}
  else if(D.xdone!=null){T.steps.forEach((_,i)=>{data.sd[sdKey(T,i)]=1});data.gk[T.s.gk]=true;save();finish(true);bars()}
  else if(D.xundo!=null){delete data.gk[T.s.gk];T.steps.forEach((_,i)=>{delete data.sd[sdKey(T,i)]});save();finish(false);bars()}});
document.addEventListener('keydown',e=>{if(!ST||e.altKey||e.ctrlKey||e.metaKey)return;const t=e.target.tagName;if(t==='INPUT'||t==='TEXTAREA'||t==='SELECT')return;const a=app.querySelector(e.key==='ArrowRight'?'.nb.next':e.key==='ArrowLeft'?'.nb.prev':'x');if(a)a.click()});
function go(){const h=location.hash.slice(1);let m;
  if(PAGE==='start'){ST=null;home();return}
  if((m=h.match(/^([a-z]{2}\d)-(\d+)(?:-(\d+))?$/))&&gOf(m[1])){if(ST&&ST.slug===m[1]&&ST.n===+m[2]&&app.querySelector('.frame'))show(m[3]?+m[3]-1:0);else station(m[1],+m[2],m[3]?+m[3]-1:0)}
  else if((m=h.match(/^([a-z]{2}\d)-s$/))&&gOf(m[1]))spick(m[1]);
  else if(gOf(h))gebiet(h);else{ST=null;overview()}}
window.addEventListener('hashchange',go);window.addEventListener('resize',()=>{document.querySelectorAll('.fig').forEach(f=>{f.__fit=null;fit(f)})});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
