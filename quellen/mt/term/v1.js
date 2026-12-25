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
T1.push({nr:1,title:'Summe und Produkt zweier Zahlen',items:[{id:'A1',type:'open',gk:'AG 1.1',rows:3,ph:'z. B. Wenn a und b negativ sind, dann …',
 q:'Für zwei Zahlen a und b mit a, b ∈ ℝ gilt: a + b = a · b<br><br><b>Aufgabenstellung:</b><br>Begründen Sie allgemein, warum es unter dieser Voraussetzung nicht möglich ist, dass sowohl a als auch b negativ sind.',
 rub:{min:20,need:2,crit:[{t:'Summe zweier negativer Zahlen ist negativ',any:[/summe[^.]{0,60}negativ|negativ[^.]{0,30}(addiert|plus|summe)[^.]{0,30}negativ|a\s*\+\s*b\s*<\s*0/i]},{t:'Produkt zweier negativer Zahlen ist positiv',any:[/produkt[^.]{0,60}positiv|(minus\s*mal\s*minus|negativ\w*\s*mal\s*negativ)[^.]{0,30}(plus|positiv)|a\s*[·*]\s*b\s*>\s*0/i]}],
  flags:[{re:/beispiel|z\.\s*b\.|-\s*2\s*\+\s*\(?-/i,msg:'Ein Zahlenbeispiel reicht nicht: „allgemein begründen“ verlangt eine Begründung für alle negativen Zahlen.'}]},
 hints:['Welches Vorzeichen hat a + b, wenn beide negativ sind?','Welches Vorzeichen hat a · b?'],sol:'Die Summe zweier negativer Zahlen ist negativ, ihr Produkt ist positiv. Eine negative Zahl kann nicht gleich einer positiven sein.',
 expl:'Sind a und b negativ, ist a + b &lt; 0 und a · b &gt; 0. Die beiden Seiten haben verschiedene Vorzeichen und können nicht gleich sein. Ein einzelnes Zahlenbeispiel wäre keine allgemeine Begründung.'}]});

/* 2 */
T1.push({nr:2,title:'Reines Wasser',items:[{id:'A2',type:'input',gk:'AG 2.1',
 q:'Reines Wasser besteht ausschließlich aus Wassermolekülen. Modellhaft wird angenommen, dass ein Wassermolekül eine Masse von 3 · 10<sup>–23</sup> g hat.<br><br><b>Aufgabenstellung:</b><br>Berechnen Sie die Anzahl der Wassermoleküle in 3 kg reinem Wasser.',
 fields:[IN('Anzahl:','Moleküle',140,'Anzahl',{text:1,ph:'z. B. 10^…'})],
 grade:a=>{const v=vF(String((a.v||[])[0]||'').replace(/x\s*10|×\s*10/g,'*10'));if(!isFinite(v))return no('Die Zahl kann ich nicht lesen. Schreiben Sie etwa 10^26.');const r=Math.log10(Math.abs(v));if(Math.abs(r-26)<0.01)return ok('Richtig: 3 000 g : (3 · 10⁻²³ g) = 10²⁶.');if(Math.abs(r-23)<0.01)return no('3 kg sind 3 000 g, nicht 3 g.');if(Math.abs(r+20)<0.01||Math.abs(r+26)<0.01)return no('Umgekehrt dividiert: Gesamtmasse durch Masse eines Moleküls.');return no('Noch nicht. 3 kg = 3 · 10³ g, dann durch 3 · 10⁻²³ g teilen.')},
 hints:['3 kg = 3 · 10<sup>3</sup> g.','Anzahl = Gesamtmasse : Masse eines Moleküls.'],sol:fr('3 · 10<sup>3</sup>','3 · 10<sup>–23</sup>')+' = 10<sup>26</sup>',
 expl:'In Gramm umrechnen: 3 kg = 3 · 10³ g. Durch die Masse eines Moleküls teilen: Die 3 kürzt sich, und 10³ : 10⁻²³ = 10²⁶.'}]});

/* 3 */
T1.push({nr:3,title:'Vermietung',items:[{id:'A3',type:'input',gk:'AG 3.1',
 q:'Alexander vermietet vier Wohnungen.<br>In der nachstehenden Tabelle sind die Bruttomieten und die Betriebskosten für ein bestimmtes Jahr angegeben.<table class="tbl"><tr><th></th><th>Bruttomiete (in €)</th><th>Betriebskosten (in €)</th></tr><tr><th>Wohnung 1</th><td>4 800</td><td>1 200</td></tr><tr><th>Wohnung 2</th><td>5 500</td><td>1 400</td></tr><tr><th>Wohnung 3</th><td>6 000</td><td>1 800</td></tr><tr><th>Wohnung 4</th><td>7 000</td><td>1 900</td></tr></table>Die Spalten der Tabelle können als Vektoren angeschrieben werden. Dabei gibt der Vektor B die jeweiligen Bruttomieten und der Vektor K die jeweiligen Betriebskosten an.<br>Die Bruttomieten sind die Summe aus Nettomieten und Betriebskosten. Der Gewinn (nach Abzug der Steuern) beträgt 60 % der Nettomieten.<br><br><b>Aufgabenstellung:</b><br>Berechnen Sie den Vektor G, dessen Komponenten Alexanders Gewinne aus der Vermietung der vier Wohnungen sind.',
 fields:[IN('<span class="b6">G = (</span>','',66,'G1'),IN('<span class="b6">|</span>','',66,'G2'),IN('<span class="b6">|</span>','',66,'G3'),IN('<span class="b6">|</span>','<span class="b6">)</span>',66,'G4')],
 grade:a=>{const v=(a.v||[]).map(nP),R=[2160,2460,2520,3060];if(v.length<4||v.some(isNaN))return no('Bitte alle vier Komponenten eintragen.');if(v.every((x,i)=>Math.abs(x-R[i])<0.01))return ok('Richtig: G = 0,6 · (B – K).');if(v.every((x,i)=>Math.abs(x-R[i]/0.6)<0.01))return no('Das sind die Nettomieten. Der Gewinn ist 60 % davon.');if(v.every((x,i)=>Math.abs(x-[2880,3300,3600,4200][i])<0.01))return no('60 % der Bruttomiete. Zuerst die Betriebskosten abziehen.');return no('Noch nicht. Nettomiete = B – K, Gewinn = 0,6 · (B – K).')},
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
 grade:a=>{const v=nP((a.v||[])[0]);if(Math.abs(v-500)<0.5)return ok('Richtig: V₀ = G · h(G) = 25 · 20 = 500 cm³.');if(Math.abs(v-45)<0.5)return no('Volumen eines Zylinders: Grundfläche mal Höhe, nicht plus.');return no('Noch nicht. Lesen Sie einen Gitterpunkt ab, etwa (25 | 20), und rechnen Sie G · h.')},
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
 grade:a=>{const v=nP((a.v||[])[0]);if(Math.abs(v-12)<0.01)return ok('Richtig: K(x) = 68 000 bei x = 12 t.');if(Math.abs(v-6.6)<0.3)return no('Die Fixkosten (20 000) gehören dazu: K(x) = 20 000 + 48 000 = 68 000.');return no('Noch nicht. Fixkosten K(0) = 20 000, also K(x) = 68 000 lösen.')},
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
 grade:a=>{const x=vF((a.v||[])[0]),y=vF((a.v||[])[1]),A=Math.abs(x-3)<1e-6,B=Math.abs(y-1.5)<1e-6;if(A&&B)return ok('Richtig: a = 3, b = 1,5.');if(A&&(Math.abs(y-0.5)<1e-6||Math.abs(y-0.25)<1e-6))return half('a stimmt. Zählen Sie die Schwingungen: Von 0 bis 4π sind es drei, die Periode ist 4π/3.');if(A)return half('a stimmt. Periode ablesen und b = 2π : Periode rechnen.');if(B)return half('b stimmt. a ist der höchste Funktionswert, also 3.');return no('Noch nicht. a = höchster Wert, b = 2π : Periode.')},
 hints:['Der Graph erreicht höchstens 3.','Von 0 bis 4π laufen genau drei Schwingungen ab. Periode = 4π : 3.'],sol:'a = 3, &nbsp; b = 1,5',
 expl:'Der höchste Funktionswert ist 3, also a = 3. Zwischen 0 und 4π liegen drei volle Schwingungen, die Periode ist 4π/3. b = 2π : (4π/3) = 1,5. Probe: f(3π) = 3 · sin(4,5π) = 3 und f(4π) = 3 · sin(6π) = 0.'}]});

/* 13 */
T1.push({nr:13,title:'Bevölkerungsentwicklung',items:[{id:'A13',type:'open',gk:'AN 1.1',rows:2,ph:'z. B. Die Bevölkerungszahl …',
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
 grade:a=>{const v=nP((a.v||[])[0]);if(v===10)return ok('Richtig: 6 · 12 = 72, 72 – 62 = 10.');if(v===12)return no('Dann wäre die Summe 74, das Mittel also über 12.');if(Math.abs(v-12.4)<0.01)return no('Es sind 6 Jahre, nicht 5.');return no('Noch nicht. Summe aller 6 Werte = 6 · 12 = 72.')},
 hints:['Summe = 6 · 12 = 72.','Die bekannten Werte ergeben 62.'],sol:'x = 72 – 62 = 10',
 expl:'Mittel 12 bei 6 Jahren heißt: zusammen 72 Personen. Ohne 2016 sind es 12 + 11 + 12 + 12 + 15 = 62. Also x = 10.'}]});

/* 20 */
T1.push({nr:20,title:'Erfolg und Misserfolg',items:[{id:'A20',type:'open',gk:'WS 2.1',rows:2,ph:'z. B. E = „…“',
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
