/* Maturatrainer · Probematura Nebentermin 11. Jänner 2023, Teil 1
   Aufgaben: SRP Mathematik AHS (BMB). Lösungswege, Erklärungen, Grafiken: OpenMath. Abbildungen nach der Angabe neu gezeichnet. */
(function(){
const {fr,sqrt,vec,P,num,expr,fmt}=OM;
const {cv,ok,no,half,IN,ARW,svgPt,binom}=PK;
const INK='#1F2A44',PEN='#1F4FBF',GRID='rgba(31,42,68,.16)',OKC='#2E8B57';
const T1=[];
const sameF=(f,g,pts)=>pts.every(p=>{const a=f(p),b=g(p);return isFinite(a)&&Math.abs(a-b)<1e-6*Math.max(1,Math.abs(b))});
const tx=(x,y,s,o)=>'<text x="'+x+'" y="'+y+'" font-size="'+((o&&o.fs)||11)+'"'+(o&&o.a?' text-anchor="'+o.a+'"':'')+(o&&o.it?' font-style="italic"':'')+(o&&o.w?' font-weight="'+o.w+'"':'')+' fill="'+((o&&o.c)||INK)+'">'+s+'</text>';
const numP=s=>{const t=String(s||'').replace(/\s/g,'');const v=num(t.replace('%',''));return isNaN(v)?NaN:(/%/.test(t)||Math.abs(v)>1.5?v/100:v)};
const Ex=(s,v)=>expr(String(s||'').replace(/(\d),(\d)/g,'$1.$2').replace(/√/g,'sqrt').replace(/\be\s*\^\s*\(/g,'exp(').replace(/\be\s*\^\s*([a-zA-Z0-9.]+)/g,'exp($1)').replace(/ℯ/g,'e'),v);
const grid=(pl,x0,x1,y0,y1,st)=>{let s='';for(let x=x0;x<=x1+1e-9;x+=(st||1))s+='<line x1="'+pl.sx(x)+'" y1="'+pl.sy(y0)+'" x2="'+pl.sx(x)+'" y2="'+pl.sy(y1)+'" stroke="'+GRID+'"/>';for(let y=y0;y<=y1+1e-9;y+=(st||1))s+='<line x1="'+pl.sx(x0)+'" y1="'+pl.sy(y)+'" x2="'+pl.sx(x1)+'" y2="'+pl.sy(y)+'" stroke="'+GRID+'"/>';return s};
const box=(w,h,inner,lab)=>'<svg viewBox="0 0 '+w+' '+h+'" style="max-width:'+w+'px;margin:10px auto;display:block;touch-action:none" role="img" aria-label="'+(lab||'Abbildung')+'">'+inner+'</svg>';
/* Hermite-Kurve durch Knoten [x, y, Steigung] */
const HM=K=>x=>{let i=0;while(i<K.length-2&&x>K[i+1][0])i++;const [x0,y0,m0]=K[i],[x1,y1,m1]=K[i+1],h=x1-x0,t=(x-x0)/h,t2=t*t,t3=t2*t;return (2*t3-3*t2+1)*y0+(t3-2*t2+t)*h*m0+(-2*t3+3*t2)*y1+(t3-t2)*h*m1};
const relP=(s,vars)=>{const t=String(s||'').replace(/≥|>=|=>/g,'≥').replace(/≤|<=|=</g,'≤');const m=t.match(/^(.*?)(≥|≤|>|<)(.*)$/);if(!m||/[≥≤<>]/.test(m[3]))return null;const L=Ex(m[1],vars),R=Ex(m[3],vars);if(!L||!R)return null;const op=m[2];return V=>{const a=L(V),b=R(V),e=1e-9;return op==='≥'?a>=b-e:op==='≤'?a<=b+e:op==='>'?a>b+e:a<b-e}};
const sv=(w,h,inner)=>'<svg viewBox="0 0 '+w+' '+h+'" style="width:100%;max-width:'+w+'px;display:block;margin:auto">'+inner+'</svg>';
const ln=(x1,y1,x2,y2,c,w,da)=>'<line x1="'+(+x1).toFixed(1)+'" y1="'+(+y1).toFixed(1)+'" x2="'+(+x2).toFixed(1)+'" y2="'+(+y2).toFixed(1)+'" stroke="'+(c||INK)+'" stroke-width="'+(w||1.4)+'"'+(da?' stroke-dasharray="'+da+'"':'')+'/>';
const VL=(x,y,l,c)=>tx(x,y,l,{it:1,fs:12,c})+'<path d="M'+(x+1)+' '+(y-13)+'h7m-3 -2.5l3 2.5l-3 2.5" fill="none" stroke="'+(c||INK)+'" stroke-width="1.1"/>';

const nP=s=>num(String(s||'').replace(/\s/g,'').replace(/\.(?=\d{3}(\D|$))/g,'').replace(/€|euro/gi,''));
const vF=s=>{let v=nP(String(s||'').replace(/·|\*\s*10\s*\^/g,m=>m.includes('^')?'*10^':'*'));if(isNaN(v)){const f=Ex(s,[]);v=f?f({}):NaN}return v};
const PI=Math.PI;
const I=(a,b)=>'∫<sub>'+a+'</sub><sup>'+b+'</sup> f(x) dx';

/* 1 */
T1.push({nr:1,title:'Summe und Produkt zweier Zahlen',items:[{id:'A1',type:'open',gk:'AG 1.1',rows:3,ph:'Begründung …',
 q:'Für zwei Zahlen a und b mit a, b ∈ ℝ gilt: a + b = a · b<br><br><b>Aufgabenstellung:</b><br>Begründen Sie allgemein, warum es unter dieser Voraussetzung nicht möglich ist, dass sowohl a als auch b negativ sind.',
 rub:{min:20,need:2,crit:[{t:'Summe zweier negativer Zahlen ist negativ',any:[/summe[^.]{0,60}negativ|negativ[^.]{0,30}(addiert|plus|summe)[^.]{0,30}negativ|a\s*\+\s*b\s*<\s*0/i]},{t:'Produkt zweier negativer Zahlen ist positiv',any:[/produkt[^.]{0,60}positiv|(minus\s*mal\s*minus|negativ\w*\s*mal\s*negativ)[^.]{0,30}(plus|positiv)|a\s*[·*]\s*b\s*>\s*0/i]}],
  flags:[{re:/beispiel|z\.\s*b\.|-\s*2\s*\+\s*\(?-/i,msg:'Ein Zahlenbeispiel reicht nicht: „allgemein begründen“ verlangt eine Begründung für alle negativen Zahlen.'}]},
 hints:['Welches Vorzeichen hat a + b, wenn beide negativ sind?','Welches Vorzeichen hat a · b?'],sol:'Die Summe zweier negativer Zahlen ist negativ, ihr Produkt ist positiv. Eine negative Zahl kann nicht gleich einer positiven sein.',
 expl:'Sind a und b negativ, ist a + b &lt; 0 und a · b &gt; 0. Die beiden Seiten haben verschiedene Vorzeichen und können nicht gleich sein. Ein einzelnes Zahlenbeispiel wäre keine allgemeine Begründung.'}]});

/* 2 */
T1.push({nr:2,title:'Reines Wasser',items:[{id:'A2',type:'input',gk:'AG 2.1',
 q:'Reines Wasser besteht ausschließlich aus Wassermolekülen. Modellhaft wird angenommen, dass ein Wassermolekül eine Masse von 3 · 10<sup>–23</sup> g hat.<br><br><b>Aufgabenstellung:</b><br>Berechnen Sie die Anzahl der Wassermoleküle in 3 kg reinem Wasser.',
 fields:[IN('Anzahl:','Moleküle',140,'Anzahl',{text:1,ph:'z. B. 4,2·10^8'})],
 grade:a=>{const v=vF(String((a.v||[])[0]||'').replace(/x\s*10|×\s*10/g,'*10'));if(!isFinite(v))return no('Die Zahl kann ich nicht lesen. Hoch schreiben Sie mit ^, zum Beispiel 4,2·10^8.');const r=Math.log10(Math.abs(v));if(Math.abs(r-26)<0.01)return ok('Richtig: 3 000 g : (3 · 10⁻²³ g) = 10²⁶.');if(Math.abs(r-23)<0.01)return no('3 kg sind 3 000 g, nicht 3 g.');if(Math.abs(r+20)<0.01||Math.abs(r+26)<0.01)return no('Umgekehrt dividiert: Gesamtmasse durch Masse eines Moleküls.');return no('Noch nicht. 3 kg = 3 · 10³ g, dann durch 3 · 10⁻²³ g teilen.')},
 hints:['3 kg = 3 · 10<sup>3</sup> g.','Anzahl = Gesamtmasse : Masse eines Moleküls.'],sol:fr('3 · 10<sup>3</sup>','3 · 10<sup>–23</sup>')+' = 10<sup>26</sup>',
 expl:'In Gramm umrechnen: 3 kg = 3 · 10³ g. Durch die Masse eines Moleküls teilen: Die 3 kürzt sich, und 10³ : 10⁻²³ = 10²⁶.'}]});

/* 3 */
T1.push({nr:3,title:'Vermietung',items:[{id:'A3',type:'input',gk:'AG 3.1',
 q:'Alexander vermietet vier Wohnungen.<br>In der nachstehenden Tabelle sind die Bruttomieten und die Betriebskosten für ein bestimmtes Jahr angegeben.<table class="tbl"><tr><th></th><th>Bruttomiete (in €)</th><th>Betriebskosten (in €)</th></tr><tr><th>Wohnung 1</th><td>4 800</td><td>1 200</td></tr><tr><th>Wohnung 2</th><td>5 500</td><td>1 400</td></tr><tr><th>Wohnung 3</th><td>6 000</td><td>1 800</td></tr><tr><th>Wohnung 4</th><td>7 000</td><td>1 900</td></tr></table>Die Spalten der Tabelle können als Vektoren angeschrieben werden. Dabei gibt der Vektor B die jeweiligen Bruttomieten und der Vektor K die jeweiligen Betriebskosten an.<br>Die Bruttomieten sind die Summe aus Nettomieten und Betriebskosten. Der Gewinn (nach Abzug der Steuern) beträgt 60 % der Nettomieten.<br><br><b>Aufgabenstellung:</b><br>Berechnen Sie den Vektor G, dessen Komponenten Alexanders Gewinne aus der Vermietung der vier Wohnungen sind.',
 fields:[IN('<span class="b6">G = (</span>','',66,'G1'),IN('<span class="b6">|</span>','',66,'G2'),IN('<span class="b6">|</span>','',66,'G3'),IN('<span class="b6">|</span>','<span class="b6">)</span>',66,'G4')],
 grade:a=>{const v=(a.v||[]).map(nP),R=[2160,2460,2520,3060];if(v.length<4||v.some(isNaN))return no('Bitte alle vier Komponenten eintragen.');if(v.every((x,i)=>Math.abs(x-R[i])<0.01))return ok('Richtig: G = 0,6 · (B – K).');if(v.every((x,i)=>Math.abs(x-R[i]/0.6)<0.01))return no('Das sind die Nettomieten. Der Gewinn ist 60 % davon.');if(v.every((x,i)=>Math.abs(x-[2880,3300,3600,4200][i])<0.01))return no('60 % der Bruttomiete. Zuerst die Betriebskosten abziehen.');return no('Noch nicht. Nettomiete = B – K, der Gewinn ist ein Anteil davon.')},
 hints:['Nettomiete = Bruttomiete – Betriebskosten.','G = 0,6 · (B – K), komponentenweise.'],sol:'G = 0,6 · (B – K) = (2 160 | 2 460 | 2 520 | 3 060)',
 expl:'B – K = (3 600 | 4 100 | 4 200 | 5 100) sind die Nettomieten. 60 % davon: (2 160 | 2 460 | 2 520 | 3 060).'}]});

/* 4 */
function fig4(sol){let s='<rect x="40" y="30" width="240" height="120" fill="none" stroke="'+INK+'" stroke-width="1.8"/>'+[[40,150,'A',-14,14],[280,150,'B',6,14],[280,30,'C',6,-4],[40,30,'D',-14,-4]].map(([x,y,l,dx,dy])=>tx(x+dx,y+dy,l,{it:1})).join('')+'<circle cx="100" cy="30" r="4" fill="'+INK+'"/>'+tx(96,22,'T',{it:1});
 if(sol)s+='<line x1="40" y1="150" x2="100" y2="150" stroke="'+OKC+'" stroke-width="3"/><line x1="100" y1="150" x2="100" y2="30" stroke="'+OKC+'" stroke-width="3" stroke-dasharray="5 4"/>'+tx(70,168,'¼ · AB',{c:OKC,a:'middle',fs:11})+tx(106,96,'–DA',{c:OKC,fs:11});
 return box(320,180,s,'Rechteck ABCD mit Teilungspunkt T')}
T1.push({nr:4,title:'Teilungspunkt einer Rechteckseite',items:[{id:'A4',type:'input',gk:'AG 3.3*',pm:'[0 / ½ / 1 P.]',
 q:'Nachstehend ist ein Rechteck mit den Eckpunkten A, B, C und D dargestellt. Der Punkt T teilt die Strecke CD im Verhältnis 3 : 1 (siehe nachstehende Abbildung).'+fig4()+'Für den Punkt T gilt:<div class="formula">T = A + r · '+vec('AB')+' + s · '+vec('DA')+' mit r, s ∈ ℝ</div><b>Aufgabenstellung:</b><br>Ermitteln Sie r und s.',
 fields:[IN('<span class="b6">r =</span>','',70,'r',{text:1}),IN('<span class="b6">s =</span>','',70,'s',{text:1})],
 grade:a=>{const r=vF((a.v||[])[0]),s=vF((a.v||[])[1]),A=Math.abs(r-0.25)<1e-9,B=Math.abs(s+1)<1e-9;if(A&&B)return ok('Richtig: r = 1/4, s = –1.');if(A)return half('r stimmt. '+vec('DA')+' zeigt nach unten, wir müssen nach oben: s = –1.');if(B)return half('s stimmt. T liegt näher bei D: ein Viertel der Breite, r = 1/4.');if(Math.abs(r-0.75)<1e-9)return no('T liegt nahe bei D, nicht bei C: r = 1/4.');return no('Noch nicht. Von A nach rechts bis unter T, dann hinauf.')},
 hints:['DT : TC = 1 : 3, also liegt T ein Viertel der Breite von D entfernt.',''+vec('DA')+' zeigt von oben nach unten. Für den Weg nach oben braucht man das Gegenteil.'],sol:'r = '+fr(1,4)+', &nbsp; s = –1',solFig(d){d.innerHTML=fig4(true)},
 expl:'Von A geht es ein Viertel der Strecke AB nach rechts, also r = 1/4. Dann muss man bis zur oberen Seite: Das ist der Vektor '+vec('AD')+' = –'+vec('DA')+', also s = –1.'}]});

/* 5 */
T1.push({nr:5,title:'Zwei Geraden im Raum',items:[{id:'A5',type:'lueck',gk:'AG 3.4*',
 q:'Gegeben sind zwei Geraden g und h in ℝ<sup>3</sup>.<br>• g: X = A + t · '+vec('a')+' mit t ∈ ℝ<br>• h: X = B + s · '+vec('b')+' mit s ∈ ℝ<br><br><b>Aufgabenstellung:</b><br>Ergänzen Sie die Textlücken im nachstehenden Satz durch Ankreuzen des jeweils zutreffenden Satzteils so, dass eine richtige Aussage entsteht.',
 sentence:'Falls {1} gilt, sind die Geraden g und h auf jeden Fall {2}.',
 g1:['A ∉ h und '+vec('a')+' = '+vec('b'),'B ∈ g und '+vec('a')+' · '+vec('b')+' = 0',vec('a')+' = r · '+vec('b')+' mit r ∈ ℝ\\{0} und B ∉ g'],g2:['schneidend','identisch','windschief'],ans:[1,0],
 hints:['B ∈ g heißt: Die Geraden haben einen gemeinsamen Punkt.','Skalarprodukt 0: Die Richtungen stehen normal, sind also nicht parallel.'],sol:'① B ∈ g und '+vec('a')+' · '+vec('b')+' = 0 &nbsp; ② schneidend',
 expl:'Ein gemeinsamer Punkt und nicht parallele Richtungen bedeuten: Die Geraden schneiden einander (sogar im rechten Winkel). Bei gleicher Richtung und A ∉ h sind sie parallel, ebenso bei '+vec('a')+' = r · '+vec('b')+' und B ∉ g.'}]});

/* 6 */
function fig6(){let s='<path d="M50 160 L250 160 L140 40 L50 40 Z" fill="none" stroke="'+INK+'" stroke-width="1.8"/>'+'<path d="M50 146 h14 v14" fill="none" stroke="'+INK+'"/><circle cx="57" cy="153" r="1.3" fill="'+INK+'"/><path d="M50 54 h14 v-14" fill="none" stroke="'+INK+'"/><circle cx="57" cy="47" r="1.3" fill="'+INK+'"/>';
 s+='<path d="M222 160 A 28 28 0 0 1 231 139" fill="none" stroke="'+INK+'"/>'+tx(212,152,'β',{it:1,fs:13})+tx(150,178,'a',{it:1,a:'middle',fs:13})+tx(95,32,'c',{it:1,a:'middle',fs:13})+tx(36,104,'d',{it:1,fs:13,a:'end'})+tx(204,96,'b',{it:1,fs:13});return box(290,190,s,'Viereck mit zwei rechten Winkeln')}
T1.push({nr:6,title:'Viereck',items:[{id:'A6',type:'input',gk:'AG 4.1*',
 q:'In der nachstehenden Abbildung ist ein Viereck dargestellt.'+fig6()+'<b>Aufgabenstellung:</b><br>Stellen Sie unter Verwendung der dafür erforderlichen Seitenlängen eine Formel zur Berechnung von tan(β) auf.',
 fields:[IN('<span class="b6">tan(β) =</span>','',180,'Formel',{text:1,ph:'mit a, b, c, d'})],
 grade:a=>{const f=Ex((a.v||[])[0],['a','b','c','d']);if(!f)return no('Die Formel kann ich nicht lesen. Verwenden Sie a, b, c und d.');const T=[{a:10,b:6,c:4,d:4.8},{a:8,b:5,c:3,d:4},{a:12,b:9,c:5,d:6}],ch=g=>sameF(f,g,T);
   if(ch(V=>V.d/(V.a-V.c)))return ok('Richtig: tan(β) = d : (a – c).');if(ch(V=>V.d/V.a))return no('Die Ankathete von β ist nur das Stück a – c.');if(ch(V=>(V.a-V.c)/V.d))return no('Gegen- und Ankathete vertauscht.');if(ch(V=>V.d/V.b))return no('d : b ist der Sinus von β.');return no('Noch nicht. Zeichnen Sie die Höhe von der Ecke oben rechts ein: Gegenkathete d, Ankathete a – c.')},
 hints:['Die Höhe von der oberen rechten Ecke ist d lang.','Unten bleibt neben der Höhe das Stück a – c.'],sol:'tan(β) = '+fr('d','a – c'),
 expl:'Fällt man von der oberen rechten Ecke das Lot auf a, entsteht ein rechtwinkeliges Dreieck mit β. Gegenkathete ist die Höhe d, Ankathete das Reststück a – c. Die Seite b ist die Hypotenuse und wird nicht gebraucht.'}]});

/* 7 */
const h7=G=>500/G;
function fig7(sol){const pl=P({W:340,H:240,x0:-2,x1:58,y0:-1.5,y1:27,l:30,r:10,t:10,b:22});let s='';for(let x=0;x<=55;x+=5)s+=ln(pl.sx(x),pl.sy(0),pl.sx(x),pl.sy(25),GRID,1);for(let y=0;y<=25;y+=2.5)s+=ln(pl.sx(0),pl.sy(y),pl.sx(55),pl.sy(y),GRID,1);
 s+=pl.axes([5,10,15,20,25,30,35,40,45,50,55],[5,10,15,20,25],'G in cm²','h(G) in cm',true).replace(/font-size="11"/g,'font-size="9"')+'<path d="'+pl.path(h7,20,55)+'" fill="none" stroke="'+INK+'" stroke-width="2.2"/>'+tx(pl.sx(21),pl.sy(24),'h',{it:1,fs:13});
 if(sol)s+='<circle cx="'+pl.sx(25)+'" cy="'+pl.sy(20)+'" r="4.5" fill="'+OKC+'"/>'+ln(pl.sx(25),pl.sy(0),pl.sx(25),pl.sy(20),OKC,1.6,'4 3')+ln(pl.sx(0),pl.sy(20),pl.sx(25),pl.sy(20),OKC,1.6,'4 3');
 return box(340,240,s,'Graph der Funktion h')}
T1.push({nr:7,title:'Behälter',items:[{id:'A7',type:'input',gk:'FA 1.4',
 q:'Es werden zylindrische Behälter, die alle das gleiche Volumen V<sub>0</sub> haben, produziert.<br>Die Funktion h beschreibt die Höhe eines solchen Behälters in Abhängigkeit vom Inhalt G seiner Grundfläche (G in cm<sup>2</sup>, h(G) in cm). Der Graph der Funktion h ist in der nachstehenden Abbildung dargestellt.'+fig7()+'<b>Aufgabenstellung:</b><br>Berechnen Sie V<sub>0</sub>.',
 fields:[IN('<span class="b6">V<sub>0</sub> =</span>','cm³',90,'V0')],
 grade:a=>{const v=nP((a.v||[])[0]);if(Math.abs(v-500)<0.5)return ok('Richtig: V₀ = G · h(G) = 25 · 20 = 500 cm³.');if(Math.abs(v-45)<0.5)return no('Volumen eines Zylinders: Grundfläche mal Höhe, nicht plus.');return no('Noch nicht. Lesen Sie einen Punkt ab, der genau auf dem Gitter liegt. Was ergibt Grundfläche mal Höhe?')},
 hints:['Zylinder: V = G · h.','Der Graph geht genau durch (25 | 20).'],sol:'V<sub>0</sub> = 25 · 20 = 500 cm³',solFig(d){d.innerHTML=fig7(true)},
 expl:'Jeder Punkt des Graphen gehört zu einem Behälter mit Volumen V<sub>0</sub> = G · h(G). Ein gut ablesbarer Punkt ist (25 | 20). Auch (50 | 10) passt: 50 · 10 = 500.'}]});

/* 8 */
T1.push({nr:8,title:'Funktionseigenschaften',items:[{id:'A8',type:'zuord',gk:'FA 1.6*',pm:'[0 / ½ / 1 P.]',
 q:'Gegeben sind reelle Funktionen sowie die Parameter a ∈ ℝ<sup>+</sup> und b ∈ (0; 1).<br><br><b>Aufgabenstellung:</b><br>Ordnen Sie den vier angegebenen Funktionsgleichungen jeweils die zutreffende Funktionseigenschaft aus A bis F zu.',
 rows:[['f(x) = a · x + b','F'],['f(x) = a · x<sup>2</sup> + b','A'],['f(x) = a · b<sup>x</sup>','C'],['f(x) = a · sin(b · x)','B']],
 opts:[['A','Es gilt f(x) = f(–x) für alle x ∈ ℝ.'],['B','Es gilt f(x) = –f(–x) für alle x ∈ ℝ.'],['C','f ist streng monoton fallend in ℝ.'],['D','f hat genau zwei Nullstellen.'],['E','f ist für alle x ∈ ℝ rechtsgekrümmt (negativ gekrümmt).'],['F','f hat genau eine Nullstelle.']],
 hints:['a &gt; 0 und 0 &lt; b &lt; 1: a · b<sup>x</sup> nimmt ab.','f(–x) = f(x): spiegelbildlich zur senkrechten Achse. f(–x) = –f(x): punktsymmetrisch zum Ursprung.'],sol:'a · x + b → F &nbsp; a · x² + b → A &nbsp; a · b<sup>x</sup> → C &nbsp; a · sin(b · x) → B',
 expl:'Eine steigende Gerade hat genau eine Nullstelle. a · x² + b ist spiegelbildlich zur senkrechten Achse (und hat wegen b &gt; 0 gar keine Nullstelle, D fällt weg). a · b<sup>x</sup> mit 0 &lt; b &lt; 1 fällt. Der Sinus ist punktsymmetrisch: sin(–x) = –sin(x).'}]});

/* 9 */
T1.push({nr:9,title:'Fallender Ball',items:[{id:'A9',type:'input',gk:'FA 3.2',
 q:'Ein Ball fällt von einer Aussichtsplattform. Die Funktion h beschreibt modellhaft die Höhe des fallenden Balles über dem Boden in Abhängigkeit von der Zeit t.<br>Dabei gilt: h: ℝ<sub>0</sub><sup>+</sup> → ℝ, h(t) = 30 – 4,9 · t<sup>2</sup> (t in s, h(t) in m).<br><br><b>Aufgabenstellung:</b><br>Berechnen Sie denjenigen Zeitpunkt, zu dem sich der Ball 4 m über dem Boden befindet.',
 fields:[IN('<span class="b6">t ≈</span>','s',80,'t')],
 grade:a=>{const v=nP((a.v||[])[0]);if(Math.abs(v-2.3035)<0.01)return ok('Richtig: 4,9t² = 26, t ≈ 2,30 s.');if(Math.abs(v+2.3035)<0.01)return no('Die negative Lösung passt nicht: Die Zeit beginnt bei 0.');if(Math.abs(v-2.474)<0.01)return no('Das ist der Aufprall (h = 0). Gesucht ist h = 4.');if(Math.abs(v-5.31)<0.02)return no('Wurzel vergessen: t² = 26 : 4,9.');return no('Noch nicht. 30 – 4,9t² = 4 nach t auflösen.')},
 hints:['h(t) = 4 setzen.','4,9 · t<sup>2</sup> = 26.'],sol:'t = √('+fr(26,'4,9')+') ≈ 2,3 s',
 expl:'30 – 4,9t² = 4 ergibt t² = 26 : 4,9 ≈ 5,31 und t ≈ 2,30 s. Die negative Wurzel fällt weg, weil t ≥ 0.'}]});

/* 10 */
T1.push({nr:10,title:'Kosten eines Betriebs',items:[{id:'A10',type:'input',gk:'FA 4.3',
 q:'Die Funktion K mit K(x) = 100 · x<sup>3</sup> – 1 800 · x<sup>2</sup> + 11 200 · x + 20 000 gibt die Gesamtkosten in Euro an, die für einen Betrieb bei der Erzeugung von x (in Tonnen) eines bestimmten Produkts entstehen.<br><br><b>Aufgabenstellung:</b><br>Berechnen Sie diejenige Produktionsmenge (in Tonnen), bei der die Gesamtkosten um € 48.000 höher als die Fixkosten sind.',
 fields:[IN('<span class="b6">x =</span>','t',80,'x')],
 grade:a=>{const v=nP((a.v||[])[0]);if(Math.abs(v-12)<0.01)return ok('Richtig: K(x) = 68 000 bei x = 12 t.');if(Math.abs(v-6.6)<0.3)return no('Die Fixkosten (20 000) gehören dazu: K(x) = 20 000 + 48 000 = 68 000.');return no('Noch nicht. Die Gesamtkosten setzen sich aus Fixkosten und variablen Kosten zusammen. Fehlen die Fixkosten?')},
 hints:['Fixkosten = K(0) = 20 000.','K(x) = 68 000 mit Technologie lösen.'],sol:'K(x) = 68 000 &nbsp;⇒&nbsp; x = 12 Tonnen',
 expl:'Die Fixkosten sind K(0) = 20 000 €. Gesucht ist die Menge mit K(x) = 68 000. Technologie liefert x = 12 (die einzige reelle Lösung).'}]});

/* 11 */
T1.push({nr:11,title:'Baumhöhe',items:[{id:'A11',type:'input',gk:'FA 5.1',
 q:'Die Höhe eines bestimmten Baumes kann in den ersten 15 Jahren nach dem Einpflanzen durch eine Exponentialfunktion modelliert werden.<br>Dieser Baum hat 10 Jahre nach dem Einpflanzen eine Höhe von 2,2 m und 15 Jahre nach dem Einpflanzen eine Höhe von 2,7 m.<br><br><b>Aufgabenstellung:</b><br>Berechnen Sie die Höhe dieses Baumes zum Zeitpunkt des Einpflanzens.',
 fields:[IN('Höhe beim Einpflanzen ≈','m',80,'Höhe')],
 grade:a=>{const v=nP((a.v||[])[0]);if(Math.abs(v-1.4607)<0.02)return ok('Richtig: rund 1,46 m.');if(Math.abs(v-1.2)<0.02)return no('Linear zurückgerechnet. Das Modell ist exponentiell: Faktor statt Differenz.');return no('Noch nicht. Aus f(10) = 2,2 und f(15) = 2,7 den Faktor b⁵ = 2,7 : 2,2 bestimmen, dann zurückrechnen.')},
 hints:['In 5 Jahren wächst der Baum um den Faktor 2,7 : 2,2.','f(0) = 2,2 : b<sup>10</sup> = 2,2 · (2,2 : 2,7)<sup>2</sup>.'],sol:'f(0) = 2,2 · ('+fr('2,2','2,7')+')<sup>2</sup> ≈ 1,46 m',
 expl:'In 5 Jahren wächst der Baum mit dem Faktor 2,7/2,2 ≈ 1,227. Zehn Jahre zurück heißt zweimal durch diesen Faktor teilen: 2,2 : 1,227² ≈ 1,46 m.'}]});

/* 12 */
const f12=x=>3*Math.sin(1.5*x);
function fig12(){const pl=P({W:360,H:220,x0:-3.9,x1:14.6,y0:-4.4,y1:4.4,l:10,r:10,t:10,b:10});let s='';[-PI,PI,2*PI,3*PI,4*PI].forEach(x=>s+=ln(pl.sx(x),pl.sy(-4),pl.sx(x),pl.sy(4),GRID,1));for(let y=-4;y<=4;y++)s+=ln(pl.sx(-3.8),pl.sy(y),pl.sx(14.4),pl.sy(y),GRID,1);
 s+=ln(pl.sx(-3.9),pl.sy(0),pl.sx(14.5),pl.sy(0),INK,1.2)+ln(pl.sx(0),pl.sy(-4.3),pl.sx(0),pl.sy(4.3),INK,1.2)+[[-PI,'–π'],[PI,'π'],[2*PI,'2π'],[3*PI,'3π'],[4*PI,'4π']].map(([x,l])=>tx(pl.sx(x),pl.sy(0)+12,l,{a:'middle',fs:9})).join('')+[-4,-3,-2,-1,1,2,3,4].map(y=>tx(pl.sx(0)-4,pl.sy(y)+3,String(y).replace('-','–'),{a:'end',fs:9})).join('');
 s+='<path d="'+pl.path(f12,-3.8,14.4,500)+'" fill="none" stroke="'+INK+'" stroke-width="2.2"/>'+'<circle cx="'+pl.sx(3*PI)+'" cy="'+pl.sy(3)+'" r="4" fill="'+INK+'"/>'+tx(pl.sx(3*PI)+6,pl.sy(3)-6,'P₁',{it:1})+'<circle cx="'+pl.sx(4*PI)+'" cy="'+pl.sy(0)+'" r="4" fill="'+INK+'"/>'+tx(pl.sx(4*PI)+5,pl.sy(0)-8,'P₂',{it:1})+tx(pl.sx(14.4),pl.sy(0)-6,'x',{it:1,a:'end'})+tx(pl.sx(0)+5,pl.sy(4.1),'f(x)',{it:1,fs:10});
 return box(360,220,s,'Graph einer Sinusfunktion')}
T1.push({nr:12,title:'Graph einer Sinusfunktion',items:[{id:'A12',type:'input',gk:'FA 6.2*',pm:'[0 / ½ / 1 P.]',
 q:'Die nachstehende Abbildung zeigt den Graphen der Sinusfunktion f mit f(x) = a · sin(b · x) mit a, b ∈ ℝ<sup>+</sup>.<br>Der Graph von f verläuft durch die Punkte P<sub>1</sub> = (3π | 3) und P<sub>2</sub> = (4π | 0).'+fig12()+'<b>Aufgabenstellung:</b><br>Geben Sie a und b an.',
 fields:[IN('<span class="b6">a =</span>','',70,'a',{text:1}),IN('<span class="b6">b =</span>','',70,'b',{text:1})],
 grade:a=>{const x=vF((a.v||[])[0]),y=vF((a.v||[])[1]),A=Math.abs(x-3)<1e-6,B=Math.abs(y-1.5)<1e-6;if(A&&B)return ok('Richtig: a = 3, b = 1,5.');if(A&&(Math.abs(y-0.5)<1e-6||Math.abs(y-0.25)<1e-6))return half('a stimmt. Zählen Sie die Schwingungen: Von 0 bis 4π sind es drei, die Periode ist 4π/3.');if(A)return half('a stimmt. Periode ablesen und b = 2π : Periode rechnen.');if(B)return half('b stimmt. a ist der höchste Funktionswert.');return no('Noch nicht. a = höchster Wert, b = 2π : Periode.')},
 hints:['Der Graph erreicht höchstens 3.','Von 0 bis 4π laufen genau drei Schwingungen ab. Periode = 4π : 3.'],sol:'a = 3, &nbsp; b = 1,5',
 expl:'Der höchste Funktionswert ist 3, also a = 3. Zwischen 0 und 4π liegen drei volle Schwingungen, die Periode ist 4π/3. b = 2π : (4π/3) = 1,5. Probe: f(3π) = 3 · sin(4,5π) = 3 und f(4π) = 3 · sin(6π) = 0.'}]});

/* 13 */
T1.push({nr:13,title:'Bevölkerungsentwicklung',items:[{id:'A13',type:'open',gk:'AN 1.1',rows:2,ph:'Ein ganzer Satz …',
 q:'In einem bestimmten Land hat die Bevölkerungszahl seit 1960 stark zugenommen.<br>Mit B(t) wird die Bevölkerungszahl dieses Landes im Jahr t bezeichnet.<br><br><b>Aufgabenstellung:</b><br>Interpretieren Sie <span class="formula" style="display:inline-block">'+fr('B(2017) – B(1960)','B(1960)')+' = 3,23</span> im gegebenen Sachzusammenhang.',
 rub:{min:15,need:2,crit:[{t:'Zunahme um 323 % (relative Änderung)',any:[/(um|zunahme\s*von|zuwachs\s*von|wachstum\s*von)\s*323\s*%/i,/323\s*%[^.]{0,40}(zugenommen|gestiegen|gewachsen|mehr|zunahme|höher)/i,/relative\s*(änderung|zunahme)[^.]{0,40}3[,.]23/i]},{t:'von 1960 bis 2017',any:[/1960[^.]{0,30}2017|2017[^.]{0,30}1960/]}],
  flags:[{re:/auf\s*323\s*%|3[,.]23-?fache/i,msg:'Achtung: Die Bevölkerung ist um 323 % gestiegen, also auf 423 % bzw. das 4,23-Fache.'},{re:/(pro|je)\s*jahr/i,msg:'Es ist die Änderung über den ganzen Zeitraum, nicht pro Jahr.'}]},
 hints:['Zähler: absolute Zunahme. Nenner: Ausgangswert 1960.','3,23 = 323 %.'],sol:'Die Bevölkerungszahl dieses Landes hat im Zeitraum von 1960 bis 2017 um 323 % zugenommen.',
 expl:'Der Ausdruck ist die relative Änderung: Zunahme bezogen auf den Wert von 1960. 3,23 bedeutet 323 % mehr. 2017 lebten also 4,23-mal so viele Menschen dort wie 1960.'}]});

/* 14 */
T1.push({nr:14,title:'Treibstoffverbrauch',items:[{id:'A14',type:'input',gk:'AN 1.3',
 q:'Die Funktion V beschreibt die Treibstoffmenge im Tank eines Autos in Abhängigkeit von der zurückgelegten Wegstrecke x. Nach x Kilometern Fahrt befinden sich V(x) Liter Treibstoff im Tank.<br>Das Auto hat eine Wegstrecke von 180 km ohne Tanken zurückgelegt.<br><br><b>Aufgabenstellung:</b><br>Stellen Sie unter Verwendung der Funktion V einen Term zur Berechnung des mittleren Treibstoffverbrauchs (in Litern pro Kilometer) für diese Wegstrecke auf.',
 fields:[IN('mittlerer Verbrauch =','L/km',220,'Term',{text:1,ph:'mit V(0) und V(180)'})],
 grade:a=>{const s=String((a.v||[])[0]||'').replace(/v\s*\(\s*0\s*\)/gi,' p ').replace(/v\s*\(\s*180\s*\)/gi,' q ');const f=Ex(s,['p','q']);if(!f)return no('Den Term kann ich nicht lesen. Schreiben Sie V(0) und V(180).');const T=[{p:50,q:38},{p:40,q:31},{p:60,q:45}],ch=g=>sameF(f,g,T);
   if(ch(V=>(V.p-V.q)/180))return ok('Richtig: (V(0) – V(180)) : 180.');if(ch(V=>(V.q-V.p)/180))return no('Das ist die mittlere Änderungsrate der Tankfüllung, sie ist negativ. Verbrauch: Anfang minus Ende.');if(ch(V=>V.p-V.q))return no('Das ist der Verbrauch in Litern. Pro Kilometer: durch 180.');return no('Noch nicht. Verbrauchte Liter durch gefahrene Kilometer.')},
 hints:['Verbraucht wurde V(0) – V(180) Liter.','Pro Kilometer: durch 180.'],sol:fr('V(0) – V(180)',180),
 expl:'Im Tank waren am Anfang V(0) Liter, nach 180 km noch V(180). Die Differenz ist verbraucht. Durch 180 km geteilt ergibt das den mittleren Verbrauch in L/km. (V(180) – V(0)) : 180 ist dasselbe mit negativem Vorzeichen.'}]});

/* 15 */
T1.push({nr:15,title:'Ableitungsregeln',items:[{id:'A15',type:'mc',gk:'AN 2.1*',
 q:'Gegeben sind die zwei differenzierbaren Funktionen g: ℝ → ℝ und h: ℝ → ℝ sowie k ∈ ℝ.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden Aussagen an, die auf jeden Fall zutreffen.',
 opts:['Für f(x) = g(x) – h(x) gilt: f′(x) = g′(x) – h′(x)','Für f(x) = h(k · x) gilt: f′(x) = h′(k · x)','Für f(x) = k · g(x) gilt: f′(x) = k · g′(x)','Für f(x) = g(x) + k gilt: f′(x) = g′(x) + k · x','Für f(x) = g(x) + h(x) gilt: f′(x) = g′(x) · h′(x)'],right:[0,2],
 hints:['Summen und Differenzen werden gliedweise abgeleitet.','Eine Konstante als Summand fällt weg, ein konstanter Faktor bleibt stehen.'],sol:'Differenzregel und Faktorregel',
 expl:'Differenzregel und Faktorregel stimmen. Bei h(k · x) fehlt die innere Ableitung k. Die Konstante k als Summand fällt beim Ableiten weg, es kommt nicht k · x dazu. Die Ableitung einer Summe ist die Summe der Ableitungen, nicht ihr Produkt.'}]});

/* 16 */
T1.push({nr:16,title:'Überholvorgang',items:[{id:'A16',type:'input',gk:'AN 3.1',
 q:'Die Beschleunigung eines bestimmten Fahrzeugs während eines Überholvorgangs wird durch die Funktion a beschrieben.<br>Es gilt:<div class="formula">a(t) = –t<sup>3</sup> + 3 · t<sup>2</sup> mit 0 ≤ t ≤ 3</div>t … Zeit ab Beginn des Überholvorgangs in s<br>a(t) … Beschleunigung des Fahrzeugs zur Zeit t in m/s<sup>2</sup><br>Die Funktion v ordnet dabei jeder Zeit t die Geschwindigkeit des Fahrzeugs v(t) (in m/s) zu.<br>Zu Beginn des Überholvorgangs hat das Fahrzeug die Geschwindigkeit v(0) = 20 m/s.<br><br><b>Aufgabenstellung:</b><br>Stellen Sie eine Funktionsgleichung von v auf.',
 fields:[IN('<span class="b6">v(t) =</span>','',220,'Term für v(t)',{text:1})],
 grade:a=>{const f=Ex((a.v||[])[0],['t']);if(!f)return no('Den Term kann ich nicht lesen. Verwenden Sie t.');const T=[{t:0},{t:1},{t:2.5}],ch=g=>sameF(f,g,T),V=t=>-(t**4)/4+t**3+20;
   if(ch(W=>V(W.t)))return ok('Richtig: v(t) = –t⁴/4 + t³ + 20.');if(ch(W=>V(W.t)-20))return no('Die Integrationskonstante ist v(0) = 20.');if(ch(W=>-3*W.t**2+6*W.t))return no('Das ist die Ableitung von a. v ist eine Stammfunktion von a.');return no('Noch nicht. Stammfunktion von a, dann v(0) = 20 einsetzen.')},
 hints:['v′ = a: v ist eine Stammfunktion von a.','Die Konstante bestimmen Sie mit v(0) = 20.'],sol:'v(t) = –'+fr(1,4)+' · t<sup>4</sup> + t<sup>3</sup> + 20',
 expl:'Gliedweise integrieren: –t³ wird –t⁴/4, 3t² wird t³. Die Konstante ist die Startgeschwindigkeit 20 m/s.'}]});

/* 17 */
const C17=[x=>0.22*x*x*x-1.1*x+0.35,x=>-0.08*(x+1.6)**3-0.25*(x+1.6)-0.4+0.5,x=>-0.35*(x-0.6)**3+0.6,x=>-0.2*x*x*x+1.1*x,x=>0.12*x*x*x+0.35*x+0.35];
function fig17opt(i){const pl=P({W:220,H:100,x0:-3,x1:3,y0:-2,y1:2,l:6,r:6,t:6,b:6});return sv(220,100,ln(pl.sx(-2.9),pl.sy(0),pl.sx(2.9),pl.sy(0),INK,1)+ln(pl.sx(0),pl.sy(-1.95),pl.sx(0),pl.sy(1.95),INK,1)+'<path d="'+pl.path(C17[i],-2.9,2.9,160).replace(/NaN/g,'0')+'" fill="none" stroke="'+INK+'" stroke-width="2"/>'+tx(pl.sx(2.8),pl.sy(0)-4,'x',{it:1,fs:9,a:'end'})+tx(pl.sx(0)+4,pl.sy(1.75),'f(x)',{it:1,fs:9}))}
function fig17(){const pl=P({W:300,H:110,x0:-3,x1:3,y0:-1.4,y1:1.4,l:10,r:10,t:8,b:8});return box(300,110,ln(pl.sx(-2.9),pl.sy(0),pl.sx(2.9),pl.sy(0),INK,1.2)+ln(pl.sx(0),pl.sy(-1.35),pl.sx(0),pl.sy(1.35),INK,1.2)+ln(pl.sx(-2.8),pl.sy(-0.75),pl.sx(2.8),pl.sy(0.75),INK,2.2)+tx(pl.sx(1.8),pl.sy(0.75),'f″',{it:1,fs:12})+tx(pl.sx(2.8),pl.sy(0)-5,'x',{it:1,a:'end'})+tx(pl.sx(0)+5,pl.sy(1.2),'f″(x)',{it:1,fs:10}),'Graph von f″, Gerade durch den Ursprung mit positiver Steigung')}
T1.push({nr:17,title:'Zweite Ableitung',items:[{id:'A17',type:'mc',gk:'AN 3.3*',grid:true,
 q:'Die unten stehende Abbildung zeigt den Graphen der 2. Ableitung f″ einer Polynomfunktion 3. Grades f. Der Graph von f″ ist eine Gerade, die durch den Koordinatenursprung verläuft.'+fig17()+'<b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden Abbildungen an, die den Graphen einer solchen Polynomfunktion f darstellen können.',
 opts:[0,1,2,3,4].map(fig17opt),right:[0,4],
 hints:['f″(0) = 0 mit Vorzeichenwechsel: Wendestelle bei x = 0.','Links negativ, rechts positiv: f ist erst rechts-, dann linksgekrümmt.'],sol:'die beiden Graphen mit Wendestelle bei x = 0, die links rechtsgekrümmt und rechts linksgekrümmt sind',
 expl:'f″ ist links von 0 negativ und rechts positiv. Also hat f bei 0 eine Wendestelle und wechselt von rechts- zu linksgekrümmt. Das passt zu einem „N“, das bei 0 wendet, und zu einer steigenden Kurve, die bei 0 wendet. Die anderen drei Graphen sind erst links-, dann rechtsgekrümmt oder wenden nicht bei 0.'}]});

/* 18 */
const f18=x=>x*x-x-2;
function fig18(a,b,c){const pl=P({W:170,H:150,x0:-4.4,x1:4.4,y0:-4.4,y1:4.4,l:4,r:4,t:4,b:4});let s='';for(let k=-4;k<=4;k++)s+=ln(pl.sx(k),pl.sy(-4.2),pl.sx(k),pl.sy(4.2),GRID,0.8)+ln(pl.sx(-4.2),pl.sy(k),pl.sx(4.2),pl.sy(k),GRID,0.8);
 const sh=(p,q)=>{let d='M'+pl.sx(p)+' '+pl.sy(0);for(let i=0;i<=40;i++){const x=p+(q-p)*i/40;d+=' L'+pl.sx(x).toFixed(1)+' '+pl.sy(f18(x)).toFixed(1)}return '<path d="'+d+' L'+pl.sx(q)+' '+pl.sy(0)+' Z" fill="rgba(31,42,68,.3)"/>'};
 s+=sh(a,b)+(c!=null?sh(b,c):'')+ln(pl.sx(-4.3),pl.sy(0),pl.sx(4.3),pl.sy(0),INK,1)+ln(pl.sx(0),pl.sy(-4.3),pl.sx(0),pl.sy(4.3),INK,1)+'<path d="'+pl.path(f18,-1.9,2.9)+'" fill="none" stroke="'+INK+'" stroke-width="1.8"/>'+[-4,-2,2,4].map(k=>tx(pl.sx(k),pl.sy(0)+9,String(k).replace('-','–'),{a:'middle',fs:7})+tx(pl.sx(0)-3,pl.sy(k)+3,String(k).replace('-','–'),{a:'end',fs:7})).join('')+tx(pl.sx(-1.6),pl.sy(3.6),'f',{it:1,fs:9});
 return sv(170,150,s)}
T1.push({nr:18,title:'Bestimmte Integrale',items:[{id:'A18',type:'zuord',gk:'AN 4.3*',pm:'[0 / ½ / 1 P.]',
 q:'Die vier unten stehenden Abbildungen zeigen jeweils den Graphen der quadratischen Funktion f.<br>Der Graph von f schneidet die x-Achse an den Stellen x = –1 und x = 2. Die lokale Minimumstelle von f liegt bei x = 0,5.<br><br><b>Aufgabenstellung:</b><br>Ordnen Sie den grau markierten Flächen in den vier Abbildungen jeweils den entsprechenden Ausdruck zur Berechnung ihres Flächeninhalts aus A bis F zu.',
 rows:[[fig18(0.5,2,3),'B'],[fig18(-2,-1,2),'D'],[fig18(-1,2),'F'],[fig18(0.5,2),'A']],
 opts:[['A','–'+I('0,5',2)],['B','–'+I('0,5',2)+' + '+I(2,3)],['C',I(-2,-1)+' + '+I(-1,2)],['D',I(-2,-1)+' – '+I(-1,2)],['E',I(-2,'0,5')],['F','–2 · '+I('0,5',2)]],
 hints:['Unter der x-Achse ist das Integral negativ, für die Fläche braucht es ein Minus.','Die Parabel ist symmetrisch zu x = 0,5: Die Fläche von –1 bis 2 ist doppelt so groß wie die von 0,5 bis 2.'],sol:'1 → B &nbsp; 2 → D &nbsp; 3 → F &nbsp; 4 → A',
 expl:'Bild 1: unter der Achse von 0,5 bis 2 (Minus), über der Achse von 2 bis 3 (Plus). Bild 2: über der Achse von –2 bis –1, unter der Achse von –1 bis 2. Bild 3: die ganze Fläche unter der Achse, wegen der Symmetrie das Doppelte von 0,5 bis 2. Bild 4: nur die rechte Hälfte.'}]});

/* 19 */
T1.push({nr:19,title:'Kursbesuche',items:[{id:'A19',type:'input',gk:'WS 1.3',
 q:'Im Zeitraum von 2015 bis 2020 wurde an einer Bildungseinrichtung jedes Jahr ein bestimmter Kurs angeboten. Die nachstehende Tabelle zeigt für jedes Jahr in diesem Zeitraum die Anzahl der Kursbesucher/innen. Die Anzahl der Kursbesucher/innen im Jahr 2016 wird mit x bezeichnet.<table class="tbl"><tr><th>Jahr</th><th>Anzahl der Kursbesucher/innen</th></tr><tr><td>2015</td><td>12</td></tr><tr><td>2016</td><td>x</td></tr><tr><td>2017</td><td>11</td></tr><tr><td>2018</td><td>12</td></tr><tr><td>2019</td><td>12</td></tr><tr><td>2020</td><td>15</td></tr></table>Das arithmetische Mittel der Anzahl der Kursbesucher/innen im Zeitraum von 2015 bis 2020 beträgt 12.<br><br><b>Aufgabenstellung:</b><br>Berechnen Sie x.',
 fields:[IN('<span class="b6">x =</span>','',70,'x')],
 grade:a=>{const v=nP((a.v||[])[0]);if(v===10)return ok('Richtig: 6 · 12 = 72, 72 – 62 = 10.');if(v===12)return no('Dann wäre die Summe 74, das Mittel also über 12.');if(Math.abs(v-12.4)<0.01)return no('Es sind 6 Jahre, nicht 5.');return no('Noch nicht. Aus dem Mittel und der Zahl der Jahre folgt die Summe aller Werte.')},
 hints:['Summe = 6 · 12 = 72.','Die bekannten Werte ergeben 62.'],sol:'x = 72 – 62 = 10',
 expl:'Mittel 12 bei 6 Jahren heißt: zusammen 72 Personen. Ohne 2016 sind es 12 + 11 + 12 + 12 + 15 = 62. Also x = 10.'}]});

/* 20 */
T1.push({nr:20,title:'Erfolg und Misserfolg',items:[{id:'A20',type:'open',gk:'WS 2.1',rows:2,ph:'Ereignis in Worten …',
 q:'Ein bestimmtes Zufallsexperiment besteht aus n unabhängigen Durchführungen eines Versuchs (n ∈ ℕ\\{0}). Bei jedem Versuch tritt „Erfolg“ mit der Wahrscheinlichkeit p ein, ansonsten „Misserfolg“.<br><br><b>Aufgabenstellung:</b><br>Beschreiben Sie ein mögliches Ereignis E bei diesem Zufallsexperiment, das mit der Wahrscheinlichkeit 1 – (1 – p)<sup>n</sup> eintritt.',
 rub:{min:8,need:1,crit:[{t:'mindestens einmal Erfolg',any:[/mindestens\s*(1|ein)\w*[^.]{0,20}erfolg/i,/nicht\s*(jedes\s*mal|immer|nur)\s*(ein\s*)?misserfolg|nicht\s*n-?mal\s*misserfolg/i,/wenigstens\s*(1|ein)\w*\s*erfolg/i]}],
  flags:[{re:/genau\s*(1|ein)\w*\s*(mal\s*)?erfolg/i,msg:'„Genau einmal“ wäre n · p · (1 – p)ⁿ⁻¹.'},{re:/höchstens/i,msg:'1 – (1 – p)ⁿ ist das Gegenereignis von „nur Misserfolge“, also „mindestens einmal Erfolg“.'}]},
 hints:['(1 – p)<sup>n</sup>: n-mal hintereinander Misserfolg.','1 minus: das Gegenereignis.'],sol:'E … „Es tritt mindestens 1-mal ‚Erfolg‘ ein.“',
 expl:'(1 – p)<sup>n</sup> ist die Wahrscheinlichkeit, dass alle n Versuche misslingen. 1 minus diesen Wert ist das Gegenereignis: mindestens ein Erfolg.'}]});

/* 21 */
T1.push({nr:21,title:'Münzwurf',items:[{id:'A21',type:'input',gk:'WS 2.3',
 q:'Ein Zufallsexperiment besteht aus dem mehrmaligen Werfen einer Münze. Die Münze zeigt nach einem Wurf entweder „Kopf“ oder „Zahl“. Die Wahrscheinlichkeit, dass die Münze „Kopf“ zeigt, ist bei jedem Wurf genauso hoch wie die Wahrscheinlichkeit, dass sie „Zahl“ zeigt. Die Ergebnisse der Würfe sind voneinander unabhängig. Die Münze wird so oft geworfen, bis sie zum zweiten Mal „Kopf“ oder zum zweiten Mal „Zahl“ zeigt.<br>Die Zufallsvariable X beschreibt die Anzahl der dafür benötigten Münzwürfe.<br><br><b>Aufgabenstellung:</b><br>Berechnen Sie die Wahrscheinlichkeit P(X = 3).',
 fields:[IN('<span class="b6">P(X = 3) =</span>','',80,'P',{text:1})],
 grade:a=>{const v=vF((a.v||[])[0]);if(Math.abs(v-0.5)<1e-6)return ok('Richtig: Die ersten beiden Würfe sind verschieden, das passiert mit 0,5.');if(Math.abs(v-0.25)<1e-6)return no('Es gibt zwei passende Anfänge: KZ und ZK.');if(Math.abs(v-0.125)<1e-6)return no('Der 3. Wurf ist egal: Er beendet das Spiel in jedem Fall.');return no('Noch nicht. Wann braucht man genau 3 Würfe?')},
 hints:['Bei zwei gleichen ersten Würfen ist nach 2 Würfen Schluss.','Bei zwei verschiedenen ersten Würfen beendet der 3. Wurf das Spiel sicher.'],sol:'P(X = 3) = P(KZ oder ZK) = 0,5',
 expl:'X = 3 genau dann, wenn die ersten beiden Würfe verschieden sind: KZ oder ZK, je 0,25. Der dritte Wurf bringt dann sicher ein zweites K oder ein zweites Z. Zusammen 0,5.'}]});

/* 22 */
T1.push({nr:22,title:'Binomialkoeffizient',items:[{id:'A22',type:'mc',gk:'WS 2.4*',
 q:'Gegeben ist der Binomialkoeffizient '+binom(10,2)+'.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden Anzahlen an, die mit dem Binomialkoeffizienten '+binom(10,2)+' übereinstimmen.',
 opts:['die Anzahl der zweielementigen Teilmengen einer zehnelementigen Menge','die Anzahl derjenigen Zahlen, die mit zwei Ziffern gebildet werden können','die Anzahl der Möglichkeiten, zwei Personen aus einer Gruppe von zehn Personen auszuwählen','die Anzahl der möglichen Versuchsausgänge beim zehnmaligen Werfen einer Münze','die Anzahl der möglichen Versuchsausgänge beim Werfen zweier Würfel, die jeweils zehn mit den Ziffern 1 bis 10 beschriftete Seitenflächen haben'],right:[0,2],
 hints:[binom(10,2)+' = 45: auswählen ohne Reihenfolge.','Münze 10-mal: 2<sup>10</sup>. Zwei Würfel: 10 · 10.'],sol:'zweielementige Teilmengen einer zehnelementigen Menge; zwei Personen aus zehn auswählen',
 expl:'(10 über 2) = 45 zählt, wie viele Paare man aus 10 Elementen ohne Reihenfolge bilden kann. Zweistellige Zahlen gibt es 90, die Münze hat 2¹⁰ = 1 024 Ausgänge, zwei Zehnerwürfel 100.'}]});

/* 23 */
function fig23(){const X=k=>40+k*60,Y=v=>170-v*280;let s='';[0.1,0.2,0.3,0.4,0.5].forEach(v=>s+=ln(36,Y(v),300,Y(v),GRID,1)+tx(32,Y(v)+3,String(v).replace('.',','),{a:'end',fs:9}));s+=ln(36,Y(0),310,Y(0),INK,1.2)+ln(40,Y(0),40,14,INK,1.2)+tx(32,Y(0)+3,'0',{a:'end',fs:9});
 [[1,0.2],[2,0.5],[4,0.3]].forEach(([k,p])=>s+=ln(X(k),Y(0),X(k),Y(p),INK,3));[1,2,3,4].forEach(k=>s+=tx(X(k),Y(0)+13,k,{a:'middle',fs:10}));s+=tx(46,18,'P(X = k)',{it:1,fs:10})+tx(306,Y(0)-6,'k',{it:1,a:'end',fs:10});return box(320,190,s,'Wahrscheinlichkeitsverteilung von X')}
T1.push({nr:23,title:'Wahrscheinlichkeitsverteilung',items:[{id:'A23',type:'input',gk:'WS 3.1',
 q:'In der nachstehenden Abbildung ist die Wahrscheinlichkeitsverteilung der Zufallsvariablen X dargestellt.'+fig23()+'Die Zufallsvariable X nimmt nur die Werte 1, 2 und 4 mit einer positiven Wahrscheinlichkeit an.<br><br><b>Aufgabenstellung:</b><br>Ermitteln Sie den Erwartungswert E(X).',
 fields:[IN('<span class="b6">E(X) =</span>','',80,'E(X)')],
 grade:a=>{const v=nP((a.v||[])[0]);if(Math.abs(v-2.4)<1e-6)return ok('Richtig: 1 · 0,2 + 2 · 0,5 + 4 · 0,3 = 2,4.');if(Math.abs(v-7/3)<0.01)return no('Die Werte müssen mit ihren Wahrscheinlichkeiten gewichtet werden.');if(Math.abs(v-2.5)<1e-6)return no('Hier wurde k = 3 statt k = 4 genommen.');return no('Noch nicht. E(X) = Summe aus Wert mal Wahrscheinlichkeit.')},
 hints:['Ablesen: P(X = 1) = 0,2, P(X = 2) = 0,5, P(X = 4) = 0,3.','E(X) = Σ k · P(X = k).'],sol:'E(X) = 1 · 0,2 + 2 · 0,5 + 4 · 0,3 = 2,4',
 expl:'Jeder Wert zählt so stark, wie wahrscheinlich er ist. 0,2 + 1,0 + 1,2 = 2,4.'}]});

/* 24 */
T1.push({nr:24,title:'Glücksrad',items:[{id:'A24',type:'input',gk:'WS 3.2',
 q:'Bei einem Gewinnspiel wird ein Glücksrad gedreht, das in 24 gleich große Sektoren unterteilt ist. Zwei der Sektoren sind grün, alle anderen rot.<br>Für jede Drehung gilt:<br>• Der Zeiger des Glücksrads zeigt auf jeden Sektor mit der gleichen Wahrscheinlichkeit.<br>• Zeigt der Zeiger nach der Drehung auf einen grünen Sektor, gewinnt man einen Preis.<br>• Zeigt der Zeiger nach der Drehung auf einen roten Sektor, gewinnt man keinen Preis.<br>Das Glücksrad wird n-mal gedreht. Die Ergebnisse der Drehungen sind voneinander unabhängig.<br><br><b>Aufgabenstellung:</b><br>Geben Sie den Erwartungswert für die Anzahl der gewonnenen Preise in Abhängigkeit von n an.',
 fields:[IN('Erwartungswert:','',160,'Term',{text:1,ph:'mit n'})],
 grade:a=>{const f=Ex((a.v||[])[0],['n']);if(!f)return no('Den Term kann ich nicht lesen. Verwenden Sie n.');const T=[{n:12},{n:30},{n:7}],ch=g=>sameF(f,g,T);if(ch(V=>V.n/12))return ok('Richtig: E = n · 1/12.');if(ch(V=>V.n/24))return no('Es sind zwei grüne Sektoren: p = 2/24.');if(ch(V=>V.n*11/12))return no('Das ist die erwartete Anzahl der Nieten.');return no('Noch nicht. E = n · p mit p = 2/24.')},
 hints:['p = '+fr(2,24)+' = '+fr(1,12)+'.','Binomialverteilung: E = n · p.'],sol:'E = n · '+fr(1,12),
 expl:'Die Anzahl der Preise ist binomialverteilt mit p = 2/24 = 1/12. Der Erwartungswert ist n · p = n/12. Bei 12 Drehungen erwartet man einen Preis.'}]});

window.T1_2023_01=T1;
})();
/* Maturatrainer · Probematura Nebentermin 11. Jänner 2023, Teil 2
   Aufgaben: SRP Mathematik AHS (BMB). Lösungswege, Erklärungen, Grafiken: OpenMath. Abbildungen nach der Angabe neu gezeichnet. */
(function(){
const {fr,P,num,expr,fmt,anim}=OM;
const {ok,no,half,IN,svgPt,casStep,handStep,HANDBTNS,CASBTN}=PK;
const INK='#1F2A44',PEN='#1F4FBF',OKC='#2E8B57',CY='#5CE1E6',AM='var(--am)',NE='#C9D2E0',TX='#AEB9CC',WH='#E6ECF5';
const T2=[];
const numP=s=>{const t=String(s||'').replace(/\s/g,'').replace(/\.(?=\d{3}(\D|$))/g,'');const v=num(t.replace(/[%€]/g,''));return /%/.test(t)?v/100:v};
const tol=(v,x,e)=>!isNaN(v)&&Math.abs(v-x)<=e;
const Ex=(s,v)=>expr(String(s||'').replace(/(\d),(\d)/g,'$1.$2').replace(/√/g,'sqrt').replace(/\be\s*\^\s*\(/g,'exp(').replace(/\be\s*\^\s*([a-zA-Z0-9.]+)/g,'exp($1)').replace(/ℯ/g,'e'),v);
const T=(x,y,s,c,o)=>'<text x="'+x+'" y="'+y+'" fill="'+(c||TX)+'" font-family="Schibsted Grotesk" font-size="'+((o&&o.fs)||13)+'"'+(o&&o.a?' text-anchor="'+o.a+'"':'')+(o&&o.w?' font-weight="'+o.w+'"':'')+'>'+s+'</text>';
const SV=(lab,inner,h)=>'<svg viewBox="0 0 640 '+(h||300)+'" role="img" aria-label="'+lab+'">'+inner+'</svg>';
const tx=(x,y,s,o)=>'<text x="'+x+'" y="'+y+'" font-size="'+((o&&o.fs)||11)+'"'+(o&&o.a?' text-anchor="'+o.a+'"':'')+(o&&o.it?' font-style="italic"':'')+' fill="'+((o&&o.c)||INK)+'">'+s+'</text>';
const {cv,ARW}=PK,GRID='rgba(31,42,68,.16)';
const VL=(x,y,l,c,fs,dark)=>{fs=fs||13;const w=fs*0.62;return (dark?T(x,y,l,c,{fs}):tx(x,y,l,{it:1,fs,c}))+'<path d="M'+(x+1)+' '+(y-fs-1)+'h'+w+'m-3 -2.5l3 2.5l-3 2.5" fill="none" stroke="'+(c||INK)+'" stroke-width="1.1"/>'};
const box=(w,h,inner,lab)=>'<svg viewBox="0 0 '+w+' '+h+'" style="max-width:'+w+'px;margin:10px auto;display:block;touch-action:none" role="img" aria-label="'+(lab||'Abbildung')+'">'+inner+'</svg>';
const ln=(x1,y1,x2,y2,c,w,da)=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+c+'" stroke-width="'+(w||1.4)+'"'+(da?' stroke-dasharray="'+da+'"':'')+'/>';
const arD=(x1,y1,x2,y2,c,w)=>{const a=Math.atan2(y2-y1,x2-x1),L=12;return ln(x1,y1,x2-8*Math.cos(a),y2-8*Math.sin(a),c,w||3)+'<path d="M'+x2+' '+y2+'L'+(x2-L*Math.cos(a-.4))+' '+(y2-L*Math.sin(a-.4))+'L'+(x2-L*Math.cos(a+.4))+' '+(y2-L*Math.sin(a+.4))+'Z" fill="'+c+'"/>'};
const {binom}=PK;
const gdark=(W,H,o)=>P(Object.assign({W:640,H:300,l:50,r:16,t:16,b:30},o));
const sameF=(f,g,pts)=>pts.every(p=>{const a=f(p),b=g(p);return isFinite(a)&&Math.abs(a-b)<1e-6*Math.max(1,Math.abs(b))});
const RP='<button class="btn sec sm" data-replay>Nochmal</button>';
const vF=s=>{let v=numP(s);if(isNaN(v)){const f=Ex(s,[]);v=f?f({}):NaN}return v};
const {svgPt:sP}=PK;
/* Gleichung "l = r" als Nullstellenausdruck */
const FN=['sin','cos','tan','ln','exp','sqrt','arctan','arcsin','arccos','log','pi'];
const EQ=(s,vars)=>{const p=String(s||'').replace(/[a-zA-Z]+/g,w=>FN.includes(w.toLowerCase())?w:w.split('').join('*')).split('=');if(p.length!==2)return null;const f=Ex('('+p[0]+')-('+p[1]+')',vars);return f};

/* ================= 25 Sonnenblumen ================= */
const f25=t=>t*t/15+0.2*t+5,g25=t=>-t*t/15+5.8*t-53.8;
function fig25(sol){const pl=P({W:380,H:240,x0:-3,x1:46,y0:-4,y1:80,l:40,r:10,t:10,b:20});let s=ln(pl.sx(0),pl.sy(0),pl.sx(45),pl.sy(0),INK,1.3)+ln(pl.sx(0),pl.sy(0),pl.sx(0),pl.sy(80),INK,1.3)+tx(pl.sx(44),pl.sy(0)-6,'t in Tagen',{a:'end',fs:10})+tx(pl.sx(0)+5,pl.sy(78),'f(t), g(t) in cm',{fs:10});
 [[21,'21'],[42,'42']].forEach(([x,l])=>s+=ln(pl.sx(x),pl.sy(0),pl.sx(x),pl.sy(x===21?38.6:72.2),GRID,1,'3 3')+tx(pl.sx(x),pl.sy(0)+13,l,{a:'middle',fs:10}));[[38.6,'38,6'],[72.2,'72,2']].forEach(([y,l])=>s+=ln(pl.sx(0),pl.sy(y),pl.sx(y>50?42:21),pl.sy(y),GRID,1,'3 3')+tx(pl.sx(0)-4,pl.sy(y)+3,l,{a:'end',fs:10}));s+=tx(pl.sx(0)-4,pl.sy(0)+13,'0',{a:'end',fs:10});
 s+='<path d="'+pl.path(f25,0,21)+'" fill="none" stroke="'+INK+'" stroke-width="2.2"/><path d="'+pl.path(g25,21,42)+'" fill="none" stroke="'+INK+'" stroke-width="2.2" stroke-dasharray="7 4"/><circle cx="'+pl.sx(21)+'" cy="'+pl.sy(38.6)+'" r="3.5" fill="'+INK+'"/>'+tx(pl.sx(21)-4,pl.sy(38.6)-8,'P',{it:1,a:'end'})+tx(pl.sx(12),pl.sy(f25(12))-8,'f',{it:1,fs:13})+tx(pl.sx(32),pl.sy(g25(32))-8,'g',{it:1,fs:13});
 s+='<rect x="'+(pl.sx(0)-30)+'" y="'+(pl.sy(5)-9)+'" width="24" height="18" fill="'+(sol?'rgba(46,139,87,.15)':'none')+'" stroke="'+(sol?OKC:INK)+'"/>'+(sol?tx(pl.sx(0)-18,pl.sy(5)+4,'5',{a:'middle',c:OKC,fs:11}):'')+ln(pl.sx(0)-3,pl.sy(5),pl.sx(0)+3,pl.sy(5),INK,1);
 return box(380,240,s,'Höhe der Sonnenblume, f bis Tag 21, g ab Tag 21')}
const SYS25=['441a+21b+c=38.6','1764a+42b+c=72.2','42a+b=3'].map(e=>PK.linEq(e,{},['a','b','c']));
T2.push({nr:25,teil:2,title:'Sonnenblumen',intro:'',items:[
{id:'25a1',label:'a1',type:'input',gk:'FA 1.4*',
 q:'Die Höhe einer bestimmten Sonnenblume lässt sich in Abhängigkeit von der Zeit t näherungsweise durch die zwei quadratischen Funktionen f und g beschreiben. Die Graphen dieser beiden Funktionen gehen im Punkt P mit gleicher Steigung ineinander über. (Siehe unten stehende Abbildung.)<div class="formula">f(t) = '+fr(1,15)+' · t<sup>2</sup> + 0,2 · t + 5 &nbsp; mit 0 ≤ t ≤ 21<br>g(t) = a · t<sup>2</sup> + b · t + c &nbsp; mit 21 ≤ t ≤ 42</div>t ∈ [0; 42] … Zeit ab dem Beobachtungsbeginn in Tagen<br>f(t), g(t) … Höhe der Sonnenblume zum Zeitpunkt t in cm'+fig25()+'<b>1)</b> Tragen Sie in der obigen Abbildung den fehlenden Wert der Achsenbeschriftung in das dafür vorgesehene Kästchen ein.',
 fields:[IN('Wert im Kästchen:','cm',70,'Wert')],
 grade:a=>{const v=vF((a.v||[])[0]);if(Math.abs(v-5)<1e-6)return ok('Richtig: f(0) = 5.');if(Math.abs(v-0.2)<1e-6)return no('0,2 ist die Steigung in t = 0. Das Kästchen zeigt die Höhe f(0).');return no('Noch nicht. Das Kästchen sitzt dort, wo f die senkrechte Achse schneidet: f(0).')},
 hints:['Das Kästchen markiert den Startwert des Graphen von f.','f(0) = 0 + 0 + 5.'],sol:'5',solFig(d){d.innerHTML=fig25(true)},expl:'Der Graph von f beginnt bei t = 0. f(0) = 5, die Sonnenblume ist zu Beobachtungsbeginn 5 cm hoch.',
 walk:()=>[{t:'Händisch',html:'<h3>Startwert</h3>'+HANDBTNS,fig:handStep([['f(0) = '+fr(1,15)+' · 0 + 0,2 · 0 + 5 = 5','']])}]},
{id:'25a2',label:'a2',type:'input',gk:'AN 3.3*',pm:'[0 / ½ / 1 P.]',
 q:'<b>2)</b> Erstellen Sie ein Gleichungssystem zur Berechnung der Koeffizienten a, b und c der Funktion g.',
 fields:[IN('<span class="b6">I:</span>','',220,'Gleichung I',{text:1,ph:'mit a, b, c'}),IN('<span class="b6">II:</span>','',220,'Gleichung II',{text:1,ph:'mit a, b, c'}),IN('<span class="b6">III:</span>','',220,'Gleichung III',{text:1,ph:'mit a, b, c'})],
 grade:a=>{const V=(a.v||[]).map(s=>PK.linEq(String(s||'').replace(/(\d+)\s*\^\s*2/g,(m,n)=>String(n*n)),{},['a','b','c']));if(V.every(v=>!v))return no('Die Gleichungen kann ich nicht lesen. Je ein Gleichheitszeichen, Unbekannte a, b, c.');const n=SYS25.filter(e=>V.some(v=>v&&PK.sameEq(v,e))).length;
   if(n===3)return ok('Richtig: g(21) = 38,6, g(42) = 72,2 und g′(21) = f′(21) = 3.');if(n===2)return half('Zwei Gleichungen stimmen. Denken Sie an alle drei: Punkt P, Endpunkt bei 42 und gleiche Steigung in P.');if(V.some(v=>v&&PK.sameEq(v,PK.linEq('42a+b=0.2',{},['a','b','c']))))return no('f′(21) ist nicht 0,2: f′(t) = 2t/15 + 0,2, also f′(21) = 3.');return no('Noch nicht. Drei Bedingungen: g(21) = 38,6, g(42) = 72,2, g′(21) = f′(21).')},
 hints:['Zwei Punkte von g sind aus der Abbildung ablesbar: (21 | 38,6) und (42 | 72,2).','Gleiche Steigung in P: g′(21) = f′(21) = '+fr('2 · 21',15)+' + 0,2 = 3.'],sol:'I: 21<sup>2</sup> · a + 21 · b + c = 38,6<br>II: 42<sup>2</sup> · a + 42 · b + c = 72,2<br>III: 42 · a + b = 3',expl:'g geht durch P = (21 | 38,6) und durch (42 | 72,2). Außerdem gehen die Graphen in P ohne Knick ineinander über: g′(21) = f′(21). Mit f′(t) = 2t/15 + 0,2 ist f′(21) = 3.',
 walk:()=>[{t:'Händisch',html:'<h3>Drei Bedingungen</h3>'+HANDBTNS,fig:handStep([['g(21) = 38,6 ⇒ 441a + 21b + c = 38,6','P'],['g(42) = 72,2 ⇒ 1 764a + 42b + c = 72,2','Endpunkt'],['f′(t) = '+fr('2t',15)+' + 0,2 ⇒ f′(21) = 3',''],['g′(21) = 42a + b = 3','gleiche Steigung']])},
  {t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['g(t) := a t^2 + b t + c',''],['f(t) := 1/15 t^2 + 0.2t + 5',''],['Löse({g(21) = 38.6, g(42) = 72.2, g\'(21) = f\'(21)}, {a, b, c})','{{a = -1/15, b = 5.8, c = -53.8}}']],['','','Gefragt ist nur das System, die Lösung dient als Probe.'])}]},
{id:'25a3',label:'a3',type:'open',gk:'AN 1.3*',rows:2,ph:'z. B. Der Term beschreibt …',
 q:'<b>3)</b> Interpretieren Sie den nachstehenden Term im gegebenen Sachzusammenhang unter Angabe der zugehörigen Einheit.<br>Es gilt: t<sub>1</sub> = 2 Tage, t<sub>2</sub> = 42 Tage<div class="formula">'+fr('g(t<sub>2</sub>) – f(t<sub>1</sub>)','t<sub>2</sub> – t<sub>1</sub>')+'</div>',
 rub:{min:15,need:3,crit:[{t:'mittlere Änderungsrate / durchschnittliches Wachstum der Höhe',any:[/mittler\w*\s*(änderungsrate|wachstum|zunahme)|durchschnittlich\w*\s*(wachstum|zunahme|wächst|änderung)|im\s*(mittel|schnitt)\s*(um|pro)/i]},{t:'im Zeitintervall [2; 42]',any:[/\[\s*2\s*;\s*42\s*\]|2\.?\s*(bis|und)\s*(zum\s*)?42|tag\s*2[^.]{0,20}42/i]},{t:'Einheit cm/Tag',any:[/cm\s*(\/|pro|je)\s*tag/i]}],
  flags:[{re:/momentan/i,msg:'Ein Differenzenquotient beschreibt die mittlere, keine momentane Änderung.'},{re:/cm\b(?!\s*(\/|pro|je))/i,msg:'Einheit: Es ist eine Änderung pro Tag, also cm/Tag.'}]},
 hints:['Zähler: Höhenunterschied in cm. Nenner: 40 Tage.','Differenzenquotient = mittlere Änderungsrate.'],sol:'Der Term beschreibt die mittlere Änderungsrate der Höhe dieser Sonnenblume (das durchschnittliche Wachstum) im Zeitintervall [2; 42] in cm/Tag.',expl:'f gilt bis Tag 21, g ab Tag 21. Deshalb steht oben g(42) und f(2). Der Bruch ist der Höhenzuwachs von Tag 2 bis Tag 42 pro Tag.',
 walk:()=>[{t:'Bedeutung',html:'<h3>Zuwachs pro Tag</h3>'+HANDBTNS,fig:handStep([['g(42) – f(2)','Höhenzuwachs in cm'],['42 – 2 = 40','Tage'],['Quotient','mittleres Wachstum in cm/Tag']])}]},
{id:'25b1',label:'b1',type:'input',gk:'FA 5.2*',
 q:'Die Höhe einer anderen Sonnenblume lässt sich in Abhängigkeit von der Zeit t in einem bestimmten Zeitintervall näherungsweise durch die Funktion h beschreiben.<div class="formula">h(t) = 6,2 · a<sup>t</sup></div>t … Zeit ab dem Beobachtungsbeginn in Tagen<br>h(t) … Höhe der Sonnenblume zum Zeitpunkt t in cm<br>Zum Zeitpunkt t = 17 beträgt die Höhe dieser Sonnenblume 38,6 cm.<br><br><b>1)</b> Berechnen Sie a.',
 fields:[IN('<span class="b6">a ≈</span>','',90,'a')],
 grade:a=>{const v=numP((a.v||[])[0]);if(tol(v,1.1135,0.0005))return ok('Richtig: a = (38,6 : 6,2)^(1/17) ≈ 1,1135.');if(tol(v,6.226,0.01))return no('Das ist der Faktor über 17 Tage. Gesucht ist der Tagesfaktor: 17. Wurzel.');if(tol(v,1.9,0.05))return no('Linear gerechnet. Die Funktion ist exponentiell.');return no('Noch nicht. 6,2 · a¹⁷ = 38,6.')},
 hints:['6,2 · a<sup>17</sup> = 38,6.','a<sup>17</sup> = 38,6 : 6,2, dann die 17. Wurzel.'],sol:'a = ('+fr('38,6','6,2')+')<sup>1/17</sup> ≈ 1,1135',expl:'38,6 : 6,2 ≈ 6,23 ist der Faktor für 17 Tage. Pro Tag: 6,23<sup>1/17</sup> ≈ 1,1135, rund 11 % Wachstum täglich.',
 walk:()=>[{t:'Händisch',html:'<h3>Wurzel ziehen</h3>'+HANDBTNS,fig:handStep([['6,2 · a<sup>17</sup> = 38,6',''],['a<sup>17</sup> = '+fr('38,6','6,2')+' ≈ 6,226',''],['a ≈ 1,1135','']])}]}
]});

/* ================= 26 Schwimmkurs ================= */
const BP26=[1.5,2,3,4,7],LB26=['Minimum','q₁','Median','q₃','Maximum'];
function fig26(v,showOK){const W=360,sx=t=>24+t*31,Y=60;let s='<line x1="'+sx(0)+'" y1="110" x2="'+sx(10.3)+'" y2="110" stroke="'+INK+'"/>';for(let t=0;t<=10;t++)s+='<line x1="'+sx(t)+'" y1="20" x2="'+sx(t)+'" y2="114" stroke="'+GRID+'"/>'+tx(sx(t),126,t,{a:'middle',fs:10});for(let t=0.5;t<10;t+=1)s+='<line x1="'+sx(t)+'" y1="106" x2="'+sx(t)+'" y2="114" stroke="'+GRID+'"/>';s+=tx(sx(10),142,'Distanz in m',{a:'end',fs:10});
 const V=showOK?BP26:v;if(V){const c=showOK?OKC:PEN;s+='<line x1="'+sx(V[0])+'" y1="'+Y+'" x2="'+sx(V[1])+'" y2="'+Y+'" stroke="'+c+'" stroke-width="2"/><line x1="'+sx(V[3])+'" y1="'+Y+'" x2="'+sx(V[4])+'" y2="'+Y+'" stroke="'+c+'" stroke-width="2"/><rect x="'+sx(V[1])+'" y="'+(Y-20)+'" width="'+Math.max(0,sx(V[3])-sx(V[1]))+'" height="40" fill="rgba(31,79,191,.08)" stroke="'+c+'" stroke-width="2"/><line x1="'+sx(V[2])+'" y1="'+(Y-20)+'" x2="'+sx(V[2])+'" y2="'+(Y+20)+'" stroke="'+c+'" stroke-width="2.4"/>';[0,4].forEach(i=>s+='<line x1="'+sx(V[i])+'" y1="'+(Y-10)+'" x2="'+sx(V[i])+'" y2="'+(Y+10)+'" stroke="'+c+'" stroke-width="2"/>')}
 return box(W,150,s,'Boxplot der Distanzen')}
T2.push({nr:26,teil:2,title:'Schwimmkurs',intro:'',items:[
{id:'26a1',label:'a1',gk:'WS 1.1*',
 q:'Eine Schwimmlehrerin notiert bei einem ihrer Kinder-Schwimmkurse die Distanzen, die jedes Kind beim ersten freien Schwimmen zurücklegt. Sie ermittelt daraus die folgenden Werte:<br>Minimum: 1,5 m<br>Median: 3 m<br>3. Quartil: 4 m<br>Spannweite: 5,5 m<br>Interquartilsabstand (Differenz von 3. und 1. Quartil): 2 m<br><br><b>1)</b> Erstellen Sie in der nachstehenden Abbildung den dadurch festgelegten Boxplot. <span style="opacity:.7">(Kennzahl wählen, dann auf die Achse tippen.)</span>',
 widget(el,a,ch,lock){let k=a.k||0;const draw=()=>{el.innerHTML=fig26(a.b||[1,2.5,4,5.5,7])+(lock?'':'<div class="wbtns">'+LB26.map((l,i)=>'<button type="button" data-k="'+i+'" aria-pressed="'+(i===k)+'">'+l+'</button>').join('')+'</div>');const svg=el.querySelector('svg');
   if(!lock){svg.style.cursor='pointer';el.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{k=+b.dataset.k;draw()});svg.onpointerdown=e=>{const p=sP(svg,e),t=Math.round((p[0]-24)/31*2)/2;if(t<0||t>10)return;const B=(a.b||[1,2.5,4,5.5,7]).slice();B[k]=t;a.b=B;ch();draw()}}};draw()},
 grade:a=>{const b=a.b;if(!b)return no('Noch kein Boxplot.');if(b.every((v,i)=>v===BP26[i]))return ok('Richtig: 1,5 | 2 | 3 | 4 | 7.');const w=LB26.filter((l,i)=>b[i]!==BP26[i]);return no('Noch nicht richtig: '+w.join(', ')+'. Tipp: q₁ = q₃ – 2, Maximum = Minimum + 5,5.')},
 hints:['q₁ = q₃ – Interquartilsabstand = 4 – 2.','Maximum = Minimum + Spannweite = 1,5 + 5,5.'],sol:'Minimum 1,5 | q₁ 2 | Median 3 | q₃ 4 | Maximum 7',solFig(d){d.innerHTML=fig26(null,true)},expl:'Zwei Werte muss man ausrechnen: q₁ = 4 – 2 = 2 und das Maximum 1,5 + 5,5 = 7. Die Box reicht von 2 bis 4, der Strich in der Box liegt bei 3.',
 walk:()=>[{t:'Händisch',html:'<h3>Fehlende Kennzahlen</h3>'+HANDBTNS,fig:handStep([['q₁ = 4 – 2 = 2','Interquartilsabstand'],['Maximum = 1,5 + 5,5 = 7','Spannweite'],['Boxplot: 1,5 | 2 | 3 | 4 | 7','']])}]},
{id:'26a2',label:'a2',type:'open',gk:'WS 1.3*',rows:3,ph:'Begründung …',
 q:'Bei einem anderen Kinder-Schwimmkurs wurden die geschwommenen Distanzen für 17 Kinder notiert.<br>Der Median dieser geschwommenen Distanzen beträgt 12 m.<br>Jemand behauptet, dass 10 Kinder eine Distanz von weniger als 12 m geschwommen sind.<br><br><b>2)</b> Begründen Sie, warum diese Behauptung nicht richtig ist.',
 rub:{min:20,need:2,crit:[{t:'Median = 9. Wert bzw. mindestens 9 Kinder mit mindestens 12 m',any:[/9\.?\s*(wert|kind|stelle|platz)|mindestens\s*9|neunte/i]},{t:'also höchstens 8 Kinder unter 12 m',any:[/höchstens\s*8|maximal\s*8|nur\s*8|8\s*kinder/i]}],
  flags:[{re:/genau\s*8/i,msg:'Es können auch weniger als 8 sein, wenn mehrere Kinder genau 12 m geschwommen sind: „höchstens 8“.'}]},
 hints:['Bei 17 Werten ist der Median der 9. Wert der geordneten Liste.','Ab dem 9. Wert sind alle mindestens 12 m.'],sol:'Bei 17 Distanzen ist der Median der 9. Wert. Also sind mindestens 9 Kinder mindestens 12 m geschwommen, höchstens 8 Kinder weniger als 12 m.',expl:'Ordnet man die 17 Werte, steht der Median 12 m auf Platz 9. Die Plätze 9 bis 17 haben mindestens 12 m. Unter 12 m können höchstens die Plätze 1 bis 8 liegen. 10 Kinder sind unmöglich.',
 walk:()=>[{t:'Plätze zählen',html:'<h3>Platz 9 von 17</h3>'+HANDBTNS,fig:handStep([['Median bei 17 Werten: 9. Wert = 12 m',''],['Plätze 9 – 17: mindestens 12 m','9 Kinder'],['unter 12 m: höchstens Plätze 1 – 8','nicht 10']])}]},
{id:'26b1',label:'b1',type:'input',gk:'WS 1.1*',
 q:'Man kann die Kinder einer bestimmten Schwimmgruppe hinsichtlich ihres Verhaltens beim ersten Versuch eines Sprunges vom Beckenrand ins Wasser in 3 Kategorien einteilen:<table class="tbl"><tr><th></th><th>absolute Häufigkeit</th><th>relative Häufigkeit</th></tr><tr><th>Kinder, die sofort springen</th><td>20</td><td>①</td></tr><tr><th>Kinder, die zögerlich springen</th><td>②</td><td>0,4</td></tr><tr><th>Kinder, die das Springen verweigern</th><td>10</td><td>③</td></tr></table><b>1)</b> Ergänzen Sie in der obigen Tabelle die 3 fehlenden Werte.',
 fields:[IN('① relative Häufigkeit:','',70,'1'),IN('② absolute Häufigkeit:','',70,'2'),IN('③ relative Häufigkeit:','',70,'3')],
 grade:a=>{const v=(a.v||[]).map(s=>vF(s)),R=[0.4,20,0.2];if(v.length<3||v.some(isNaN))return no('Bitte alle drei Werte eintragen.');const n=v.filter((x,i)=>Math.abs(x-R[i])<1e-6||(i!==1&&Math.abs(x-R[i]*100)<1e-6)).length;if(n===3)return ok('Richtig: 0,4 | 20 | 0,2 bei 50 Kindern.');return no(n+' von 3 Werten stimmen. Tipp: Sofort und Verweigern sind zusammen 30 Kinder = 60 %.')},
 hints:['Die zögerlichen Kinder sind 40 %, die anderen beiden zusammen 60 %.','20 + 10 = 30 Kinder sind 60 %, also gibt es 50 Kinder.'],sol:'① 0,4 &nbsp; ② 20 &nbsp; ③ 0,2',expl:'Zögerlich sind 40 %, also sind sofort und verweigernd zusammen 60 %. Das sind 30 Kinder, insgesamt also 50. Damit: 20/50 = 0,4, 0,4 · 50 = 20, 10/50 = 0,2.',
 walk:()=>[{t:'Händisch',html:'<h3>Gesamtzahl zuerst</h3>'+HANDBTNS,fig:handStep([['20 + 10 = 30 Kinder = 60 %','1 – 0,4'],['gesamt: 30 : 0,6 = 50',''],[fr(20,50)+' = 0,4; 0,4 · 50 = 20; '+fr(10,50)+' = 0,2','']])}]},
{id:'26c1',label:'c1',type:'mc',gk:'WS 2.3*',
 q:'In einer Kiste befinden sich 12 rote, 10 gelbe und 8 blaue Schwimmscheiben. Ein Schwimmlehrer zieht zufällig und ohne Zurücklegen nacheinander 3 Schwimmscheiben aus dieser Kiste. (Bei jeder Ziehung hat jede Schwimmscheibe, die sich noch in der Kiste befindet, die gleiche Wahrscheinlichkeit, gezogen zu werden.)<br>Es soll die Wahrscheinlichkeit berechnet werden, dass der Schwimmlehrer dabei Schwimmscheiben in 3 unterschiedlichen Farben zieht.<br><br><b>1)</b> Kreuzen Sie denjenigen Ausdruck an, der gleich der Wahrscheinlichkeit ist, die berechnet werden soll.',
 opts:[fr(12,30)+' · '+fr(10,30)+' · '+fr(8,30),fr(12,30)+' · '+fr(10,30)+' · '+fr(8,30)+' · 3',fr(12,30)+' · '+fr(10,29)+' · '+fr(8,28),fr(12,30)+' · '+fr(10,29)+' · '+fr(8,28)+' · 3',fr(12,30)+' · '+fr(10,29)+' · '+fr(8,28)+' · 6','('+fr(12,30)+' · '+fr(10,29)+' · '+fr(8,28)+')<sup>3</sup>'],right:[4],
 hints:['Ohne Zurücklegen: Nenner 30, 29, 28.','Wie viele Reihenfolgen gibt es für drei verschiedene Farben?'],sol:fr(12,30)+' · '+fr(10,29)+' · '+fr(8,28)+' · 6',expl:'Ein Pfad, etwa rot – gelb – blau, hat 12/30 · 10/29 · 8/28. Die drei Farben können in 3! = 6 Reihenfolgen gezogen werden, jeder Pfad hat dasselbe Produkt. Also mal 6.',
 walk:()=>[{t:'Händisch',html:'<h3>Ein Pfad mal Reihenfolgen</h3>'+HANDBTNS,fig:handStep([['rot – gelb – blau: '+fr(12,30)+' · '+fr(10,29)+' · '+fr(8,28),'ohne Zurücklegen'],['Reihenfolgen: 3! = 6','RGB, RBG, GRB, GBR, BRG, BGR'],['P = '+fr(12,30)+' · '+fr(10,29)+' · '+fr(8,28)+' · 6 ≈ 0,236','']])}]}
]});

/* ================= 27 Spezielle Polynomfunktionen vierten Grades ================= */
T2.push({nr:27,teil:2,title:'Spezielle Polynomfunktionen vierten Grades',intro:'Gegeben ist eine Polynomfunktion f mit f(x) = a · x<sup>4</sup> + b · x<sup>2</sup> + c mit a, b, c ∈ ℝ\\{0}.',items:[
{id:'27a1',label:'a1',type:'input',gk:'AN 3.3*',
 q:'<b>1)</b> Stellen Sie unter Verwendung von a und b eine Gleichung zur Berechnung der Wendestellen von f auf.',
 fields:[IN('Gleichung:','',240,'Gleichung',{text:1,ph:'mit a, b und x'})],
 grade:a=>{const f=EQ((a.v||[])[0],['a','b','x']);if(!f)return no('Ich brauche eine Gleichung mit einem Gleichheitszeichen, mit a, b und x.');const P=[[1,-6],[2,-3],[-1,3],[0.5,-6]];let good=true;
   P.forEach(([A,B])=>{const x0=Math.sqrt(-B/(6*A)),v0=f({a:A,b:B,x:x0}),v1=f({a:A,b:B,x:-x0}),w=f({a:A,b:B,x:x0+0.7}),w2=f({a:A,b:B,x:0.3*x0});if(!(Math.abs(v0)<1e-6&&Math.abs(v1)<1e-6&&Math.abs(w)>1e-4&&Math.abs(w2)>1e-4))good=false});
   if(good)return ok('Richtig: f″(x) = 12ax² + 2b = 0.');const P2=[[1,-6],[2,-3]].every(([A,B])=>{const x1=Math.sqrt(-B/(2*A));return Math.abs(f({a:A,b:B,x:x1}))<1e-6});if(P2)return no('Das ist f′(x) = 0, also die Extremstellen. Wendestellen: f″(x) = 0.');return no('Noch nicht. Zweimal ableiten und f″(x) = 0 setzen.')},
 hints:['f′(x) = 4ax³ + 2bx.','f″(x) = 12ax² + 2b = 0.'],sol:'12 · a · x<sup>2</sup> + 2 · b = 0',expl:'Wendestellen sind Nullstellen von f″ (mit Vorzeichenwechsel). f″(x) = 12ax² + 2b. Die Konstante c fällt beim Ableiten weg.',
 walk:()=>[{t:'Händisch',html:'<h3>Zweimal ableiten</h3>'+HANDBTNS,fig:handStep([['f′(x) = 4ax<sup>3</sup> + 2bx',''],['f″(x) = 12ax<sup>2</sup> + 2b',''],['12ax<sup>2</sup> + 2b = 0','Wendestellen']])}]},
{id:'27b1',label:'b1',type:'open',gk:'AN 3.3*',rows:4,ph:'Rechnung und Schluss …',
 q:'<b>1)</b> Weisen Sie rechnerisch mithilfe der 1. und 2. Ableitung von f nach, dass auf der senkrechten Achse ein Extrempunkt P des Graphen von f liegt.',
 rub:{min:15,need:2,crit:[{t:'f′(0) = 0',any:[/f\s*['′]\s*\(\s*0\s*\)\s*=\s*0/i]},{t:'f″(0) = 2b ≠ 0',any:[/f\s*(″|''|"|′′)\s*\(\s*0\s*\)\s*=\s*2\s*[·*]?\s*b/i,/2\s*[·*]?\s*b\s*(≠|!=|ungleich)\s*0/i]}],
  flags:[{re:/f\s*\(\s*0\s*\)\s*=\s*c/i,msg:'f(0) = c gibt nur die Höhe des Punktes. Für den Nachweis brauchen Sie f′(0) und f″(0).'}]},
 hints:['Extremstelle: f′(x) = 0 und f″(x) ≠ 0.','Auf der senkrechten Achse ist x = 0.'],sol:'f′(x) = 4ax³ + 2bx, f′(0) = 0; f″(x) = 12ax² + 2b, f″(0) = 2b ≠ 0 (wegen b ≠ 0). Also ist P = (0 | c) ein Extrempunkt.',expl:'Bei x = 0 verschwindet die erste Ableitung. Die zweite Ableitung ist dort 2b, wegen b ≠ 0 nicht null. Das hinreichende Kriterium ist damit erfüllt.',
 walk:()=>[{t:'Nachweis',html:'<h3>Notwendig und hinreichend</h3>'+HANDBTNS,fig:handStep([['f′(0) = 4a · 0 + 2b · 0 = 0','notwendig'],['f″(0) = 12a · 0 + 2b = 2b','b ≠ 0'],['⇒ Extrempunkt P = (0 | c)','']])}]},
{id:'27b2',label:'b2',type:'lueck',gk:'AN 3.3*',
 q:'Genau einer der Koeffizienten a, b und c ist ausschlaggebend dafür, ob es sich beim ermittelten Extrempunkt P um einen Hochpunkt handelt.<br><br><b>2)</b> Ergänzen Sie die Textlücken im nachstehenden Satz durch Ankreuzen des jeweils zutreffenden Satzteils so, dass eine richtige Aussage entsteht.',
 sentence:'Damit dieser Extrempunkt P ein Hochpunkt ist, muss für den Koeffizienten {1} gelten, dass dieser {2} ist.',g1:['a','b','c'],g2:['kleiner als 0','gleich 1','größer als 0'],ans:[1,0],
 hints:['f″(0) = 2b entscheidet.','Hochpunkt: f″ &lt; 0.'],sol:'① b &nbsp; ② kleiner als 0',expl:'f″(0) = 2b. Für einen Hochpunkt muss f″(0) &lt; 0 sein, also b &lt; 0. a bestimmt nur das Verhalten weit draußen, c nur die Höhe.',
 walk:()=>[{t:'Vorzeichen',html:'<h3>Krümmung bei 0</h3>'+HANDBTNS,fig:handStep([['f″(0) = 2b',''],['Hochpunkt ⇔ f″(0) &lt; 0 ⇔ b &lt; 0','']])}]},
{id:'27c1',label:'c1',type:'input',gk:'FA 4.3*',
 q:'Gegeben ist eine Polynomfunktion g mit g(x) = d · (x + e)<sup>2</sup> · (x – e)<sup>2</sup> mit d ≠ 0 und e ∈ ℝ.<br>Der Graph von g verläuft durch den Punkt N = (2 | 0).<br><br><b>1)</b> Ermitteln Sie unter diesen Voraussetzungen alle möglichen Werte von e.',
 fields:[IN('<span class="b6">e =</span>','',160,'Werte von e',{text:1,ph:'alle Werte'})],
 grade:a=>{const s=String((a.v||[])[0]||'').replace(/±\s*(\d)/,'$1 -$1').replace(/[–−]/g,'-');const ns=(s.match(/-?\d+(?:[.,]\d+)?/g)||[]).map(x=>+x.replace(',','.'));const S=new Set(ns);if(S.has(2)&&S.has(-2)&&S.size===2)return ok('Richtig: e = –2 oder e = 2.');if(S.has(2)&&S.size===1)return no('Es gibt noch einen Wert: Auch e = –2 macht g(2) = 0.');if(S.has(-2)&&S.size===1)return no('Auch e = 2 macht g(2) = 0.');return no('Noch nicht. Setzen Sie N ein: d · (2 + e)² · (2 – e)² = 0.')},
 hints:['g(2) = 0: d · (2 + e)<sup>2</sup> · (2 – e)<sup>2</sup> = 0.','d ≠ 0, also muss einer der Faktoren null sein.'],sol:'e = –2 oder e = 2',expl:'Ein Produkt ist null, wenn ein Faktor null ist. d ≠ 0, also 2 + e = 0 oder 2 – e = 0. Beide Werte liefern denselben Graphen, weil e nur im Quadrat vorkommt.',
 walk:()=>[{t:'Händisch',html:'<h3>Produkt null</h3>'+HANDBTNS,fig:handStep([['g(2) = d · (2 + e)<sup>2</sup> · (2 – e)<sup>2</sup> = 0',''],['2 + e = 0 oder 2 – e = 0','d ≠ 0'],['e = –2 oder e = 2','']])}]}
]});

/* ================= 28 Bremsvorgänge ================= */
function fig28a(){const pl=P({W:320,H:220,x0:-0.3,x1:5.6,y0:-1.2,y1:22,l:30,r:10,t:10,b:20});let s='';for(let x=0;x<=5;x++)s+=ln(pl.sx(x),pl.sy(0),pl.sx(x),pl.sy(20),GRID,1);for(let y=0;y<=20;y+=5)s+=ln(pl.sx(0),pl.sy(y),pl.sx(5),pl.sy(y),GRID,1);s+=pl.axes([1,2,3,4,5],[5,10,15,20],'t in s','v(t) in m/s',true)+ln(pl.sx(0),pl.sy(20),pl.sx(5),pl.sy(0),INK,2.2)+tx(pl.sx(2.2),pl.sy(11.8),'v',{it:1,fs:13});return box(320,220,s,'Zeit-Geschwindigkeit-Diagramm der Vollbremsung')}
const T1x=3,T2x=8;
function fig28b(p,sol){const X=t=>40+t*34,Y=v=>170-v*5.6;let s='<line x1="'+X(0)+'" y1="'+Y(0)+'" x2="'+X(9.6)+'" y2="'+Y(0)+'" stroke="'+INK+'" stroke-width="1.3"/><line x1="'+X(0)+'" y1="'+Y(0)+'" x2="'+X(0)+'" y2="'+Y(28)+'" stroke="'+INK+'" stroke-width="1.3"/>';for(let t=0;t<=9;t++)s+='<line x1="'+X(t)+'" y1="'+Y(0)+'" x2="'+X(t)+'" y2="'+Y(27)+'" stroke="rgba(31,42,68,.08)"/>';for(let v=5;v<=25;v+=5)s+='<line x1="'+X(0)+'" y1="'+Y(v)+'" x2="'+X(9.4)+'" y2="'+Y(v)+'" stroke="rgba(31,42,68,.08)"/>';
 s+=tx(X(0)-4,Y(25)+4,'25',{a:'end',fs:10})+tx(X(0)-4,Y(0)+4,'0',{a:'end',fs:10})+tx(X(T1x),Y(0)+14,'t₁',{it:1,a:'middle'})+tx(X(T2x),Y(0)+14,'t₂',{it:1,a:'middle'})+tx(X(9.5),Y(0)-6,'t in s',{a:'end',fs:10})+tx(X(0)+6,Y(27.5),'v₁(t) in m/s',{fs:10})+ln(X(T1x),Y(0)-3,X(T1x),Y(0)+3,INK,1)+ln(X(T2x),Y(0)-3,X(T2x),Y(0)+3,INK,1)+ln(X(0)-3,Y(25),X(0)+3,Y(25),INK,1);
 if(sol)s+='<polyline points="'+X(0)+','+Y(25)+' '+X(T1x)+','+Y(25)+' '+X(T2x)+','+Y(0)+'" fill="none" stroke="'+OKC+'" stroke-width="2.6"/>';
 if(p&&p.length){s+='<polyline points="'+p.map(q=>X(q[0])+','+Y(q[1])).join(' ')+'" fill="none" stroke="'+PEN+'" stroke-width="2.6"/>'+p.map(q=>'<circle cx="'+X(q[0])+'" cy="'+Y(q[1])+'" r="4.5" fill="'+PEN+'"/>').join('')}
 return {s:box(380,200,s,'Diagramm für den Anhalteweg'),X,Y}}
T2.push({nr:28,teil:2,title:'Bremsvorgänge',intro:'Durch das Einwirken einer Bremskraft und der damit verbundenen negativen Beschleunigung verringert sich die Geschwindigkeit eines fahrenden Fahrzeugs.',items:[
{id:'28a1',label:'a1',type:'open',gk:'FA 2.3*',rows:3,pm:'[0 / ½ / 1 P.]',ph:'–4: …   20: …',
 q:'Ein bestimmtes Fahrzeug wird durch eine Vollbremsung bis zum Stillstand abgebremst. Der Weg, den ein Fahrzeug während der Vollbremsung zurücklegt, wird als Bremsweg bezeichnet.<br>In der nachstehenden Abbildung ist das Zeit-Geschwindigkeit-Diagramm für eine 5 s dauernde Vollbremsung dargestellt.'+fig28a()+'Für die Zeit-Geschwindigkeit-Funktion v gilt:<div class="formula">v(t) = –4 · t + 20 mit t ∈ [0; 5]</div>t … Zeit in s<br>v(t) … Geschwindigkeit zum Zeitpunkt t in m/s<br><br><b>1)</b> Interpretieren Sie die Koeffizienten –4 und 20 aus der obigen Funktionsgleichung von v im gegebenen Sachzusammenhang.',
 rub:{min:15,need:2,crit:[{t:'–4: Geschwindigkeit nimmt pro Sekunde um 4 m/s ab',any:[/4[^.]{0,50}(pro|je|jede)\s*sekunde|(pro|je|jede)\s*sekunde[^.]{0,50}4|4\s*m\s*\/\s*s\s*(²|2|\^2)|bremsverzögerung[^.]{0,20}4|beschleunigung[^.]{0,20}-\s*4/i]},{t:'20: Anfangsgeschwindigkeit 20 m/s',any:[/20[^.]{0,50}(anfang|beginn|start|t\s*=\s*0|zu\s*beginn)|(anfangs|start|ausgangs)geschwindigkeit[^.]{0,20}20/i]}],
  flags:[{re:/(4|vier)\s*(m\b|meter)(?!\s*\/)/i,msg:'–4 ist keine Strecke, sondern eine Änderung der Geschwindigkeit pro Sekunde (m/s²).'}]},
 hints:['Die Steigung ist die Änderung von v pro Sekunde.','v(0) = 20.'],sol:'–4: Die Geschwindigkeit nimmt pro Sekunde um 4 m/s ab. 20: Die Anfangsgeschwindigkeit beträgt 20 m/s.',expl:'Die Steigung einer v-t-Geraden ist die Beschleunigung, hier –4 m/s²: Pro Sekunde werden 4 m/s weniger. Der Achsenabschnitt ist die Geschwindigkeit bei Bremsbeginn. Pro richtig gedeutetem Koeffizienten gibt es einen halben Punkt.',
 walk:()=>[{t:'Bedeutung',html:'<h3>Steigung und Startwert</h3>'+HANDBTNS,fig:handStep([['–4','pro Sekunde 4 m/s langsamer'],['20','Geschwindigkeit bei t = 0: 20 m/s']])}]},
{id:'28a2',label:'a2',type:'input',gk:'AN 4.3*',
 q:'Die Länge des Bremswegs des Fahrzeugs bei dieser Vollbremsung wird mit s<sub>B</sub> bezeichnet.<br>Wird die Anfangsgeschwindigkeit halbiert, so beträgt bei gleichbleibender negativer Beschleunigung die Länge des Bremswegs k · s<sub>B</sub> mit k ∈ ℝ.<br><br><b>2)</b> Ermitteln Sie k.',
 fields:[IN('<span class="b6">k =</span>','',70,'k',{text:1})],
 grade:a=>{const v=vF((a.v||[])[0]);if(Math.abs(v-0.25)<1e-6)return ok('Richtig: 12,5 m statt 50 m, k = 1/4.');if(Math.abs(v-0.5)<1e-6)return no('Halbe Geschwindigkeit, aber auch halbe Bremszeit: Das Dreieck wird in beide Richtungen halbiert.');return no('Noch nicht. s_B = 5 · 20 : 2 = 50 m. Mit 10 m/s dauert das Bremsen 2,5 s.')},
 hints:['Bremsweg = Fläche unter v: Dreieck 5 · 20 : 2 = 50 m.','Mit 10 m/s Startgeschwindigkeit dauert das Bremsen nur 2,5 s.'],sol:'k = '+fr(1,4),expl:'s<sub>B</sub> = 5 · 20 : 2 = 50 m. Bei 10 m/s und gleicher Verzögerung 4 m/s² dauert das Bremsen 2,5 s, der Weg ist 2,5 · 10 : 2 = 12,5 m. 12,5 : 50 = 1/4. Halbe Geschwindigkeit, viertel Bremsweg.',
 walk:()=>[{t:'Grafik',html:'<h3>Zwei Dreiecke</h3>'+RP,fig:el=>{const pl=gdark(0,0,{x0:0,x1:5.5,y0:0,y1:22});const go=()=>anim(1800,k=>{let s=pl.axes([1,2,3,4,5],[5,10,15,20],'t in s','v in m/s');s+='<path d="M'+pl.sx(0)+' '+pl.sy(0)+' L'+pl.sx(0)+' '+pl.sy(20)+' L'+pl.sx(5)+' '+pl.sy(0)+' Z" fill="rgba(92,225,230,.18)" stroke="'+CY+'" stroke-width="2.5"/>'+T(pl.sx(3.2),pl.sy(12),'50 m',CY);if(k>.4)s+='<path d="M'+pl.sx(0)+' '+pl.sy(0)+' L'+pl.sx(0)+' '+pl.sy(10)+' L'+pl.sx(2.5)+' '+pl.sy(0)+' Z" fill="rgba(255,181,71,.35)" stroke="'+AM+'" stroke-width="2.5"/>'+T(pl.sx(0.7),pl.sy(3),'12,5 m',AM);if(k>.8)s+=T(pl.sx(3.4),pl.sy(19),'k = 12,5 : 50 = 1/4',AM);el.innerHTML=SV('Bremswege',s)});go();return go}},
  {t:'Händisch',html:'<h3>Flächen vergleichen</h3>'+HANDBTNS,fig:handStep([['s<sub>B</sub> = '+fr('5 · 20',2)+' = 50 m',''],['10 m/s: Bremszeit 10 : 4 = 2,5 s',''],[''+fr('2,5 · 10',2)+' = 12,5 m = '+fr(1,4)+' · 50','k = '+fr(1,4)]])}]},
{id:'28b1',label:'b1',gk:'FA 2.2*',
 q:'Ein Fahrzeug fährt mit einer konstanten Geschwindigkeit von 25 m/s. Zum Zeitpunkt t = 0 sieht der Fahrzeuglenker ein Hindernis auf der Straße.<br>Es gilt:<br>• Der Fahrzeuglenker benötigt eine bestimmte Zeit, um zu reagieren. Während dieser Zeit fährt das Fahrzeug mit der konstanten Geschwindigkeit von 25 m/s weiter.<br>• Der Bremsvorgang beginnt zum Zeitpunkt t<sub>1</sub> mit einer konstanten Bremsverzögerung (negative Beschleunigung).<br>• Zum Zeitpunkt t<sub>2</sub> kommt das Fahrzeug zum Stillstand.<br><br><b>1)</b> Zeichnen Sie im nachstehenden Zeit-Geschwindigkeit-Diagramm den Geschwindigkeitsverlauf für den beschriebenen Vorgang ein. <span style="opacity:.7">(Eckpunkte der Reihe nach antippen, höchstens 4.)</span>',
 widget(el,a,ch,lock){const draw=()=>{const F=fig28b(a.p);el.innerHTML=F.s+(lock?'':'<div class="wbtns"><button type="button" data-r>Linie löschen</button></div>');const svg=el.querySelector('svg');
   if(!lock){svg.style.cursor='crosshair';svg.onpointerdown=e=>{const p=sP(svg,e),t=Math.round((p[0]-40)/34*2)/2,v=Math.round((170-p[1])/5.6/2.5)*2.5;if(t<0||t>9.5||v<0||v>27.5)return;let q=(a.p||[]).slice();if(q.length>=4)q=[];q.push([t,v]);a.p=q;ch();draw()}}
   const r=el.querySelector('[data-r]');if(r)r.onclick=()=>{a.p=null;ch();draw()}};draw()},
 grade:a=>{const p=a.p||[];if(p.length<2)return no('Tippen Sie die Eckpunkte des Verlaufs an.');const k=p.map(q=>q[0]+'|'+q[1]).join(' ');if(k==='0|25 '+T1x+'|25 '+T2x+'|0')return ok('Richtig: waagrecht bis t₁, dann gerade hinunter bis t₂.');
   if(p.length===2&&p[0][0]===0&&p[0][1]===25&&p[1][0]===T2x&&p[1][1]===0)return no('Die Reaktionszeit fehlt: Bis t₁ fährt das Fahrzeug unverändert 25 m/s.');if(p[0][1]!==25||p[0][0]!==0)return no('Der Verlauf beginnt bei t = 0 mit 25 m/s.');return no('Noch nicht. Drei Eckpunkte: (0 | 25), (t₁ | 25), (t₂ | 0).')},
 hints:['Bis t₁ ändert sich die Geschwindigkeit nicht.','Konstante Verzögerung: von t₁ bis t₂ eine gerade Linie bis 0.'],sol:'Waagrechte Strecke von (0 | 25) bis (t<sub>1</sub> | 25), dann Strecke bis (t<sub>2</sub> | 0)',solFig(d){d.innerHTML=fig28b(null,true).s},expl:'Während der Reaktionszeit fährt das Auto weiter 25 m/s: ein waagrechtes Stück. Ab t<sub>1</sub> nimmt die Geschwindigkeit gleichmäßig ab, das ist eine fallende Gerade, die bei t<sub>2</sub> die Achse erreicht. Im Korrekturheft muss der Knick bei (t<sub>1</sub> | 25) klar erkennbar sein.',
 walk:()=>[{t:'Zwei Phasen',html:'<h3>Reagieren, dann bremsen</h3>'+HANDBTNS,fig:handStep([['0 bis t₁: v = 25','Reaktionszeit, waagrecht'],['t₁ bis t₂: linear auf 0','konstante Verzögerung']])}]},
{id:'28b2',label:'b2',type:'input',gk:'AN 4.3*',
 q:'Der Weg, den das Fahrzeug im Zeitintervall [0; t<sub>2</sub>] zurücklegt, wird Anhalteweg s<sub>A</sub> genannt (s<sub>A</sub> in m).<br><br><b>2)</b> Stellen Sie unter Verwendung von t<sub>1</sub> und t<sub>2</sub> eine Formel zur Berechnung von s<sub>A</sub> auf.',
 fields:[IN('<span class="b6">s<sub>A</sub> =</span>','',240,'Formel',{text:1,ph:'mit t1 und t2'})],
 grade:a=>{const s=String((a.v||[])[0]||'').replace(/t\s*_?\s*1\b|t₁/gi,' p ').replace(/t\s*_?\s*2\b|t₂/gi,' q ');const f=Ex(s,['p','q']);if(!f)return no('Die Formel kann ich nicht lesen. Schreiben Sie t1 und t2.');const T=[{p:1,q:4},{p:0.8,q:5},{p:1.5,q:3}],ch=g=>sameF(f,g,T);
   if(ch(V=>25*V.p+25*(V.q-V.p)/2))return ok('Richtig: Rechteck 25 · t₁ plus Dreieck 25 · (t₂ – t₁) : 2.');if(ch(V=>25*V.q/2))return no('Das wäre ohne Reaktionszeit. Bis t₁ ist die Fläche ein Rechteck.');if(ch(V=>25*V.p+25*(V.q-V.p)))return no('Der Bremsteil ist ein Dreieck: durch 2.');return no('Noch nicht. Fläche unter dem Graphen: Rechteck plus Dreieck.')},
 hints:['Weg = Fläche unter dem v-t-Graphen.','Rechteck bis t<sub>1</sub>, Dreieck von t<sub>1</sub> bis t<sub>2</sub>.'],sol:'s<sub>A</sub> = 25 · t<sub>1</sub> + '+fr('25 · (t<sub>2</sub> – t<sub>1</sub>)',2),expl:'Der Anhalteweg ist die Fläche unter dem Geschwindigkeitsgraphen. Reaktionsweg: Rechteck 25 · t<sub>1</sub>. Bremsweg: Dreieck mit Breite t<sub>2</sub> – t<sub>1</sub> und Höhe 25.',
 walk:()=>[{t:'Grafik',html:'<h3>Rechteck plus Dreieck</h3>'+RP,fig:el=>{const go=()=>anim(1600,k=>{const X=t=>70+t*60,Y=v=>250-v*8;let s=ln(X(0),Y(0),X(9),Y(0),NE,1.2)+ln(X(0),Y(0),X(0),Y(28),NE,1.2);s+='<rect x="'+X(0)+'" y="'+Y(25)+'" width="'+(X(T1x)-X(0))*Math.min(1,k*2)+'" height="'+(Y(0)-Y(25))+'" fill="rgba(92,225,230,.22)"/>';if(k>.5)s+='<path d="M'+X(T1x)+' '+Y(0)+' L'+X(T1x)+' '+Y(25)+' L'+X(T2x)+' '+Y(0)+' Z" fill="rgba(255,181,71,.3)"/>';s+='<polyline points="'+X(0)+','+Y(25)+' '+X(T1x)+','+Y(25)+' '+X(T2x)+','+Y(0)+'" fill="none" stroke="'+CY+'" stroke-width="3"/>'+T(X(1.5),Y(12),'25 · t₁',CY,{a:'middle'});if(k>.6)s+=T(X(4.6),Y(7),'25 · (t₂ – t₁) : 2',AM);el.innerHTML=SV('Anhalteweg',s)});go();return go}}]}
]});

window.TERMDATA=window.TERMDATA||{};
window.TERMDATA['2023-01']={id:'2023-01',date:'11.01.2023',kind:'Nebentermin',tasks:[].concat(window.T1_2023_01.map(t=>Object.assign(t,{teil:1})),T2)};
})();
/* Maturatrainer · Erklärungen mit animierter Abbildung, Teil 1, Nebentermin 11.01.2023 (OpenMath). Aufbau wie q3.js. */
(function(){
const vec=OM.vec,B=VZ.board,fr=OM.fr,INK='#1F2A44',PEN='#1F4FBF',HI='#B4532A',GR='rgba(31,42,68,.38)',PI=Math.PI;
const f18=x=>x*x-x-2;
const E={
A1:{steps:[{t:'Summe',m:'a &lt; 0, b &lt; 0 ⇒ a + b &lt; 0'},{t:'Produkt',m:'a &lt; 0, b &lt; 0 ⇒ a · b &gt; 0'},{t:'Widerspruch',x:'Eine negative Zahl kann nicht gleich einer positiven sein.'}]},
A2:{steps:[{t:'In Gramm',m:'3 kg = 3 · 10<sup>3</sup> g'},{t:'Teilen',m:fr('3 · 10<sup>3</sup>','3 · 10<sup>–23</sup>')+' = 10<sup>3 – (–23)</sup> = 10<sup>26</sup>'}]},
A3:{steps:[{t:'Nettomieten',m:'B – K = (3 600 | 4 100 | 4 200 | 5 100)'},{t:'60 %',m:'G = 0,6 · (B – K) = (2 160 | 2 460 | 2 520 | 3 060)'}]},
A4:{viz:h=>B(h,{W:320,H:190,x0:-0.3,x1:4.3,y0:-0.3,y1:2.3,label:'Rechteck',init:V=>{V.poly([[0,0],[4,0],[4,2],[0,2]],{an:''});V.pt(0,0,{lab:'A',an:''});V.pt(4,0,{lab:'B',an:''});V.pt(4,2,{lab:'C',an:''});V.pt(0,2,{lab:'D',an:''});V.pt(1,2,{lab:'T',an:'',c:HI})}}),steps:[
 {t:'Nach rechts',m:'r = '+fr(1,4),x:'DT : TC = 1 : 3, T liegt ein Viertel der Breite rechts von D.',a:V=>V.arrow(0,0,1,0,{c:PEN,w:3})},
 {t:'Nach oben',m:'s = –1',x:vec('DA')+' zeigt nach unten. Hinauf geht es mit –'+vec('DA')+'.',a:V=>V.arrow(1,0,1,2,{c:HI,w:3})}]},
A5:{steps:[{t:'B ∈ g',x:'Ein gemeinsamer Punkt: identisch oder schneidend.'},{t:vec('a')+' · '+vec('b')+' = 0',x:'Die Richtungen stehen normal, also nicht parallel. Damit nicht identisch, sondern schneidend.'}]},
A6:{viz:h=>B(h,{W:300,H:190,x0:-0.3,x1:6.4,y0:-0.4,y1:3.6,label:'Viereck mit Höhe',init:V=>V.poly([[0,0],[6,0],[2.5,3],[0,3]],{an:''})}),steps:[
 {t:'Höhe einzeichnen',x:'Von der Ecke oben rechts senkrecht nach unten: Länge d.',a:V=>V.line(2.5,3,2.5,0,{c:PEN,w:3})},
 {t:'Dreieck bei β',m:'tan(β) = '+fr('d','a – c'),x:'Die Ankathete ist a minus das obere Stück c.',a:V=>V.line(2.5,0,6,0,{c:HI,w:4})}]},
A7:{viz:h=>B(h,{W:320,H:220,x0:0,x1:56,y0:0,y1:26,label:'h(G) = V₀ : G',init:V=>{V.axes([10,20,30,40,50],[5,10,15,20,25],'G','h');V.path(G=>500/G,20,55,{an:''})}}),steps:[
 {t:'Punkt ablesen',m:'(25 | 20)',a:V=>V.pt(25,20,{c:PEN})},
 {t:'Volumen',m:'V<sub>0</sub> = 25 · 20 = 500 cm³',x:'Probe mit (50 | 10): ebenfalls 500.',a:V=>V.pt(50,10,{c:HI})}]},
A8:{steps:[{t:'Gerade und Parabel',x:'a · x + b mit a &gt; 0 steigt: genau eine Nullstelle (F). a · x² + b ist achsensymmetrisch (A).'},{t:'Exponential und Sinus',x:'a · b<sup>x</sup> mit 0 &lt; b &lt; 1 fällt (C). sin ist punktsymmetrisch: f(–x) = –f(x) (B).'}]},
A9:{viz:h=>B(h,{W:300,H:220,x0:0,x1:2.8,y0:0,y1:32,label:'Fallhöhe',init:V=>{V.axes([0.5,1,1.5,2,2.5],[10,20,30],'t in s','h in m');V.path(t=>30-4.9*t*t,0,2.47,{an:''})}}),steps:[
 {t:'Gleichung',m:'30 – 4,9 · t<sup>2</sup> = 4',a:V=>V.line(0,4,2.8,4,{c:GR})},
 {t:'Lösen',m:'t = √('+fr(26,'4,9')+') ≈ 2,30 s',a:V=>V.pt(2.3035,4,{c:HI,lab:'t ≈ 2,3'})}]},
A10:{steps:[{t:'Fixkosten',m:'K(0) = 20 000'},{t:'Gleichung',m:'K(x) = 68 000 &nbsp;⇒&nbsp; x = 12',x:'Mit Technologie.'}]},
A11:{steps:[{t:'Faktor für 5 Jahre',m:fr('2,7','2,2')+' ≈ 1,227'},{t:'Zurückrechnen',m:'f(0) = 2,2 : 1,227<sup>2</sup> ≈ 1,46 m',x:'Zehn Jahre zurück: zweimal durch den Fünfjahresfaktor.'}]},
A12:{viz:h=>B(h,{W:360,H:200,x0:-0.5,x1:13.2,y0:-3.6,y1:3.6,label:'3 · sin(1,5 · x)',init:V=>{V.axes([],[-3,3],'x','');V.path(x=>3*Math.sin(1.5*x),0,13,{an:''})}}),steps:[
 {t:'a',m:'a = 3',x:'Höchster Funktionswert.',a:V=>V.pt(3*PI,3,{c:PEN,lab:'P₁'})},
 {t:'Periode',m:'drei Schwingungen bis 4π ⇒ Periode '+fr('4π',3),a:V=>{V.line(0,-3.3,4*PI/3,-3.3,{c:HI,w:3});V.pt(4*PI,0,{c:HI,lab:'P₂'})}},
 {t:'b',m:'b = 2π : '+fr('4π',3)+' = 1,5'}]},
A13:{steps:[{t:'Relative Änderung',m:fr('B(2017) – B(1960)','B(1960)'),x:'Zunahme bezogen auf den Wert von 1960.'},{t:'Bedeutung',m:'3,23 = 323 % Zunahme',x:'2017 lebten 4,23-mal so viele Menschen dort.'}]},
A14:{steps:[{t:'Verbrauch',m:'V(0) – V(180) Liter'},{t:'Pro Kilometer',m:fr('V(0) – V(180)',180)+' L/km'}]},
A15:{steps:[{t:'Gilt',m:'(g – h)′ = g′ – h′, &nbsp; (k · g)′ = k · g′'},{t:'Gilt nicht',x:'h(k · x) braucht die innere Ableitung k. Eine additive Konstante fällt weg. (g + h)′ ist g′ + h′, kein Produkt.'}]},
A16:{steps:[{t:'Integrieren',m:'v(t) = –'+fr(1,4)+' · t<sup>4</sup> + t<sup>3</sup> + C'},{t:'Startwert',m:'v(0) = C = 20'}]},
A17:{viz:h=>B(h,{W:320,H:200,x0:-2.6,x1:2.6,y0:-2,y1:2,label:'f und f″',init:V=>{V.axes([],[],'x','');V.line(-2.5,-1.3,2.5,1.3,{an:'',c:GR})}}),steps:[
 {t:'Vorzeichen von f″',x:'Links negativ (rechtsgekrümmt), rechts positiv (linksgekrümmt). Wendestelle bei 0.'},
 {t:'Passende Graphen',a:V=>{V.path(x=>0.22*x*x*x-1.1*x+0.35,-2.5,2.5,{c:PEN});V.path(x=>0.12*x*x*x+0.35*x+0.35,-2.5,2.5,{c:HI})}}]},
A18:{viz:h=>B(h,{W:320,H:220,x0:-2.6,x1:3.6,y0:-2.6,y1:4.2,label:'f(x) = x² – x – 2',init:V=>{V.axes([-2,-1,1,2,3],[-2,2,4],'x','');V.path(f18,-2.2,3.1,{an:''})}}),steps:[
 {t:'Unter der Achse',x:'Von –1 bis 2 ist das Integral negativ. Symmetrie zu 0,5: beide Hälften gleich groß.',a:V=>{V.area(f18,-1,0.5,{fill:'rgba(31,79,191,.25)'});V.area(f18,0.5,2,{fill:'rgba(31,79,191,.4)'})}},
 {t:'Über der Achse',x:'Links von –1 und rechts von 2 ist das Integral positiv.',a:V=>{V.area(f18,-2,-1,{fill:'rgba(180,83,42,.3)'});V.area(f18,2,3,{fill:'rgba(180,83,42,.3)'})}}]},
A19:{steps:[{t:'Summe',m:'6 · 12 = 72'},{t:'Rest',m:'x = 72 – (12 + 11 + 12 + 12 + 15) = 10'}]},
A20:{steps:[{t:'(1 – p)<sup>n</sup>',x:'n-mal Misserfolg.'},{t:'Gegenereignis',x:'E: mindestens einmal Erfolg.'}]},
A21:{steps:[{t:'Wann 3 Würfe?',x:'Nur wenn die ersten beiden Würfe verschieden sind: KZ oder ZK.'},{t:'Wahrscheinlichkeit',m:'0,25 + 0,25 = 0,5',x:'Der dritte Wurf beendet das Spiel sicher.'}]},
A22:{steps:[{t:'Wert',m:PK.binom(10,2)+' = 45'},{t:'Bedeutung',x:'Paare aus 10 ohne Reihenfolge: Teilmengen mit 2 Elementen, 2 Personen aus 10.'}]},
A23:{viz:h=>B(h,{W:300,H:200,x0:0,x1:5,y0:0,y1:0.55,l:36,label:'Verteilung von X',init:V=>V.axes([1,2,3,4],[0.1,0.2,0.3,0.4,0.5],'k','')}),steps:[
 {t:'Ablesen',x:'0,2 bei 1, 0,5 bei 2, 0,3 bei 4.',a:V=>{V.bar(1,0.3,0.2,{c:PEN});V.bar(2,0.3,0.5,{c:PEN});V.bar(4,0.3,0.3,{c:PEN})}},
 {t:'Gewichten',m:'E(X) = 0,2 + 1,0 + 1,2 = 2,4',a:V=>V.line(2.4,0,2.4,0.52,{c:HI,w:3})}]},
A24:{steps:[{t:'Gewinnwahrscheinlichkeit',m:'p = '+fr(2,24)+' = '+fr(1,12)},{t:'Erwartungswert',m:'E = n · '+fr(1,12)}]}
};
const TD=window.TERMDATA&&window.TERMDATA['2023-01'];
if(TD)TD.tasks.forEach(t=>t.items.forEach(it=>{if(E[it.id])it.erk=E[it.id]}));
})();
