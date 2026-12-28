/* Maturatrainer · Probematura Nebentermin 18. September 2024, Teil 1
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

/* 1 */
const g1a=['natürliche Zahl','rationale, aber keine natürliche Zahl','rationale, aber keine ganze Zahl'],g1b=['natürliche Zahl','ganze, aber keine natürliche Zahl','rationale, aber keine natürliche Zahl'];
T1.push({nr:1,title:'Wissen über Zahlenmengen',items:[{id:'A1',type:'lueck',gk:'AG 1.1*',pm:'[0 / ½ / 1 P.]',
 q:'Gegeben sind zwei natürliche Zahlen, a und b, mit b &gt; a.<br><br><b>Aufgabenstellung:</b><br>Ergänzen Sie die Textlücken im nachstehenden Satz durch Ankreuzen des jeweils zutreffenden Satzteils so, dass eine richtige Aussage entsteht.',
 sentence:'In jedem Fall ist a – b eine {1} und b – a eine {2}.',g1:g1a,g2:g1b,ans:[1,0],
 hints:['Probieren Sie a = 2 und b = 5.','2 – 5 = –3 ist negativ, 5 – 2 = 3 ist positiv.'],sol:'① rationale, aber keine natürliche Zahl &nbsp; ② natürliche Zahl',
 expl:'Wegen b &gt; a ist a – b eine negative ganze Zahl. Sie ist rational, aber nicht natürlich. „Ganze, aber keine natürliche Zahl“ stünde nur in Lücke ②. b – a ist positiv und ganz, also natürlich.'}]});

/* 2 */
T1.push({nr:2,title:'Kugelvolumen',items:[{id:'A2',type:'input',gk:'AG 2.1*',
 q:'Eine bestimmte Kugel hat den Radius r und das Volumen V, wobei r, V ∈ ℝ<sup>+</sup>.<br>Eine andere Kugel hat den Radius 2 · r und das Volumen k · V.<br><br><b>Aufgabenstellung:</b><br>Ermitteln Sie k.',
 fields:[IN('<span class="b6">k =</span>','',90,'k')],
 grade:a=>{const v=num((a.v||[])[0]);if(Math.abs(v-8)<1e-9)return ok('Richtig: k = 2³ = 8.');if(Math.abs(v-2)<1e-9)return no('Der Radius steht hoch 3 in der Formel.');if(Math.abs(v-4)<1e-9)return no('4 wäre der Faktor für die Oberfläche (r²). Das Volumen hängt von r³ ab.');return no('Noch nicht. V = 4/3 · π · r³.')},
 hints:['V = '+fr(4,3)+' · π · r<sup>3</sup>.','Setzen Sie 2r ein.'],sol:'k = 8',expl:''+fr(4,3)+' · π · (2r)<sup>3</sup> = 8 · '+fr(4,3)+' · π · r<sup>3</sup> = 8 · V. Doppelter Radius heißt achtfaches Volumen.'}]});

/* 3 */
T1.push({nr:3,title:'Sprachreise',items:[{id:'A3',type:'input',gk:'AG 2.4',
 q:'An einer Sprachreise nehmen U Schüler/innen der Unterstufe, O Schüler/innen der Oberstufe und B Begleitpersonen teil. Die Gesamtanzahl der Schüler/innen (Unterstufe und Oberstufe) ist mindestens so groß wie das 5-Fache der Anzahl der Begleitpersonen.<br><br><b>Aufgabenstellung:</b><br>Stellen Sie eine Ungleichung auf, die den oben angegebenen Zusammenhang zwischen U, O und B beschreibt.',
 fields:[IN('','',260,'Ungleichung',{text:1,ph:'mit U, O und B'})],
 grade:a=>{const s=(a.v||[])[0];const R=relP(s,['u','o','b']);if(!R)return no('Ich kann die Ungleichung nicht lesen. Verwenden Sie U, O und B. Das Zeichen finden Sie unter dem Feld.');
   const T=[];[0,1,4,5,6,9,10,15].forEach(u=>[0,3,5,10].forEach(o=>[1,2,3].forEach(b=>T.push({u,o,b}))));const ref=V=>V.u+V.o>=5*V.b;
   if(T.every(V=>R(V)===ref(V)))return ok('Richtig: U + O ≥ 5 · B.');if(T.every(V=>R(V)===(V.u+V.o>5*V.b)))return no('„Mindestens so groß“ schließt Gleichheit ein: ≥ statt &gt;.');if(T.every(V=>R(V)===(5*(V.u+V.o)>=V.b)))return no('Das 5-Fache gehört zu B, nicht zu den Schüler/innen.');return no('Noch nicht. Schüler/innen zusammen auf die eine Seite, 5 · B auf die andere.')},
 hints:['Gesamtanzahl der Schüler/innen: U + O.','„mindestens so groß wie“ bedeutet ≥.'],sol:'U + O ≥ 5 · B',expl:'Die Schüler/innen zusammen sind U + O. Sie sollen mindestens das 5-Fache von B sein, also U + O ≥ 5 · B. Gleichwertig: B ≤ (U + O) : 5.'}]});

/* 4 */
T1.push({nr:4,title:'Vektoren in ℝ³',items:[{id:'A4',type:'mc',gk:'AG 3.5*',
 q:'Gegeben sind die drei Vektoren '+vec('a')+' = '+cv('a<sub>1</sub>','a<sub>2</sub>','a<sub>3</sub>')+', '+vec('b')+' = '+cv('b<sub>1</sub>','b<sub>2</sub>','b<sub>3</sub>')+' und '+vec('n')+' = '+cv('n<sub>1</sub>','n<sub>2</sub>','n<sub>3</sub>')+' in ℝ<sup>3</sup>, die sich vom Nullvektor unterscheiden.<br>Es gilt:<br>Der Vektor '+vec('n')+' steht sowohl auf den Vektor '+vec('a')+' als auch auf den Vektor '+vec('b')+' normal.<br>Die Vektoren '+vec('a')+' und '+vec('b')+' stehen nicht aufeinander normal.<br>Die Vektoren '+vec('a')+' und '+vec('b')+' sind nicht zueinander parallel.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden Aussagen an, die auf jeden Fall zutreffen.',
 opts:[vec('a')+' · '+vec('b')+' = '+vec('b')+' · '+vec('n'),'('+vec('a')+' + '+vec('b')+') · '+vec('n')+' = 0','a<sub>1</sub> · n<sub>1</sub> + a<sub>2</sub> · n<sub>2</sub> + a<sub>3</sub> · n<sub>3</sub> = 0','Es gibt eine Zahl k ∈ ℝ so, dass gilt: '+vec('a')+' + '+vec('b')+' = k · '+vec('n'),'Es gibt eine Zahl k ∈ ℝ so, dass gilt: '+vec('a')+' = k · '+vec('b')],right:[1,2],
 hints:['Normal stehen heißt: Skalarprodukt 0.',''+vec('b')+' · '+vec('n')+' = 0, aber '+vec('a')+' · '+vec('b')+' ≠ 0.'],sol:'('+vec('a')+' + '+vec('b')+') · '+vec('n')+' = 0 und a<sub>1</sub>n<sub>1</sub> + a<sub>2</sub>n<sub>2</sub> + a<sub>3</sub>n<sub>3</sub> = 0',
 expl:''+vec('a')+' · '+vec('n')+' = 0 ist genau die Summe a<sub>1</sub>n<sub>1</sub> + a<sub>2</sub>n<sub>2</sub> + a<sub>3</sub>n<sub>3</sub>. Mit '+vec('b')+' · '+vec('n')+' = 0 ist auch die Summe ('+vec('a')+' + '+vec('b')+') · '+vec('n')+' null. '+vec('a')+' · '+vec('b')+' ist nicht 0, '+vec('b')+' · '+vec('n')+' schon. '+vec('a')+' + '+vec('b')+' liegt in der Ebene von '+vec('a')+' und '+vec('b')+', ist also kein Vielfaches von '+vec('n')+'. Parallel sind '+vec('a')+' und '+vec('b')+' laut Angabe nicht.'}]});

/* 5 */
function fig5(sol){const pl=P({W:380,H:240,x0:-5.6,x1:9.6,y0:-2.6,y1:6.8,l:8,r:8,t:8,b:8});let s=grid(pl,-5,9,-2,6)+pl.axes([-5,-4,-3,-2,-1,1,2,3,4,5,6,7,8,9],[-2,-1,1,2,3,4,5,6],'x','y',true);
 s+=ARW(pl.sx(1),pl.sy(1),pl.sx(4),pl.sy(3),INK,2.2)+'<circle cx="'+pl.sx(1)+'" cy="'+pl.sy(1)+'" r="3" fill="'+INK+'"/>'+tx(pl.sx(1)-14,pl.sy(1)-6,'A',{it:1,fs:12})+tx(pl.sx(4)+4,pl.sy(3)-6,'B',{it:1,fs:12});
 if(sol)s+=ARW(pl.sx(4),pl.sy(3),pl.sx(6),pl.sy(0),OKC,2.4)+tx(pl.sx(5.3),pl.sy(1.8),'C',{it:1,fs:12,c:OKC});return box(380,240,s,'Weg von A nach B')}
T1.push({nr:5,title:'Wegbeschreibung',items:[{id:'A5',type:'input',gk:'AG 3.5*',
 q:'Ein Weg geht von einem Punkt A über einen Punkt B zu einem Punkt C. Im Punkt B zweigt der Weg im rechten Winkel nach rechts ab. Zwischen den Punkten B und C verläuft der Weg geradlinig.<br>Der Weg AB ist im nachstehenden Koordinatensystem modellhaft dargestellt.'+fig5()+'<b>Aufgabenstellung:</b><br>Geben Sie einen Vektor '+vec('a')+' an, der die Richtung des Weges BC beschreibt.',
 fields:[IN('<span class="b6">'+vec('a')+' = (</span>','',70,'erste Koordinate'),IN('<span class="b6">|</span>','<span class="b6">)</span>',70,'zweite Koordinate')],
 grade:a=>{const x=num((a.v||[])[0]),y=num((a.v||[])[1]);if(isNaN(x)||isNaN(y))return no('Bitte beide Koordinaten eintragen.');const c=x*3+y*2,k=x/2;if(Math.abs(c)<1e-9&&k>0&&Math.abs(y+3*k)<1e-9)return ok('Richtig: ein positives Vielfaches von (2 | –3).');if(Math.abs(c)<1e-9&&(x!==0||y!==0))return no('Der Vektor steht normal auf AB, zeigt aber nach links. Rechts abbiegen heißt (2 | –3).');return no('Noch nicht. Richtung AB ist (3 | 2). Normal dazu: Koordinaten tauschen, ein Vorzeichen ändern.')},
 hints:['Richtung von A nach B: (3 | 2).','Normalvektoren: (2 | –3) und (–2 | 3). Welcher zeigt nach rechts?'],sol:''+vec('a')+' = (2 | –3) oder ein positives Vielfaches',solFig(d){d.innerHTML=fig5(true)},
 expl:'A = (1 | 1), B = (4 | 3), also '+vec('AB')+' = (3 | 2). Normalvektoren entstehen durch Tauschen der Koordinaten und einen Vorzeichenwechsel: (2 | –3) oder (–2 | 3). Wer in Richtung (3 | 2) geht und rechts abbiegt, geht nach rechts unten: (2 | –3).'}]});

/* 6 */
T1.push({nr:6,title:'Sinus und Cosinus',items:[{id:'A6',type:'input',gk:'AG 4.2*',
 q:'Für bestimmte Winkel α ∈ [0°; 360°) gilt die Beziehung sin(α) ≥ cos(α).<br><br><b>Aufgabenstellung:</b><br>Geben Sie das größtmögliche Intervall für α an, in dem diese Beziehung gilt.',
 fields:[IN('<span class="b6">α ∈ [</span>','<span class="b6">°;</span>',70,'linke Grenze'),IN('','<span class="b6">°]</span>',70,'rechte Grenze')],
 grade:a=>{const x=num((a.v||[])[0]),y=num((a.v||[])[1]);if(Math.abs(x-45)<1e-9&&Math.abs(y-225)<1e-9)return ok('Richtig: [45°; 225°].');if(Math.abs(x-45)<1e-9)return no('Die linke Grenze stimmt. Wo schneiden sich Sinus und Cosinus das zweite Mal?');if(Math.abs(y-225)<1e-9)return no('Die rechte Grenze stimmt. Wo ist sin = cos zum ersten Mal?');return no('Noch nicht. Suchen Sie am Einheitskreis die Winkel, bei denen Sinus und Cosinus gleich groß sind.')},
 hints:['sin(α) = cos(α) gilt bei 45°.','Am Einheitskreis: Der Punkt liegt auf oder über der Geraden y = x.'],sol:'α ∈ [45°; 225°]',
 expl:'Am Einheitskreis ist cos(α) die x- und sin(α) die y-Koordinate. sin(α) ≥ cos(α) heißt: Der Punkt liegt auf oder über der Geraden y = x. Das ist von 45° bis 225° der Fall.'}]});

/* 7 */
const E7=x=>0.6777143*x-0.0007771*x*x,K7=HM([[0,20,0.45],[100,60,0.3],[250,90,E7(250+1e-6)*0+0.6777143-2*0.0007771*250],[335,E7(335),1],[350,E7(335)+15,1]]);
function fig7(sol){const pl=P({W:400,H:300,x0:-8,x1:360,y0:-8,y1:158,l:34,r:10,t:10,b:22});let s='';
 for(let x=0;x<=350;x+=25)s+='<line x1="'+pl.sx(x)+'" y1="'+pl.sy(0)+'" x2="'+pl.sx(x)+'" y2="'+pl.sy(150)+'" stroke="'+GRID+'"/>'+tx(pl.sx(x),pl.sy(0)+13,x,{a:'middle',fs:8});
 for(let y=0;y<=150;y+=10)s+='<line x1="'+pl.sx(0)+'" y1="'+pl.sy(y)+'" x2="'+pl.sx(350)+'" y2="'+pl.sy(y)+'" stroke="'+GRID+'"/>'+tx(pl.sx(0)-4,pl.sy(y)+3,y,{a:'end',fs:8});
 s+='<line x1="'+pl.sx(0)+'" y1="'+pl.sy(0)+'" x2="'+pl.sx(356)+'" y2="'+pl.sy(0)+'" stroke="'+INK+'"/><line x1="'+pl.sx(0)+'" y1="'+pl.sy(0)+'" x2="'+pl.sx(0)+'" y2="'+pl.sy(155)+'" stroke="'+INK+'"/>';
 s+='<path d="'+pl.path(E7,0,350)+'" fill="none" stroke="'+INK+'" stroke-width="2"/><path d="'+pl.path(K7,0,350)+'" fill="none" stroke="'+INK+'" stroke-width="2"/>'+tx(pl.sx(222),pl.sy(E7(222))-6,'E',{it:1,fs:12})+tx(pl.sx(290),pl.sy(K7(290))+16,'K',{it:1,fs:12});
 s+=tx(pl.sx(0)+5,pl.sy(150)+4,'E(x), K(x) in Geldeinheiten',{fs:9})+tx(pl.sx(350),pl.sy(0)-5,'x in Mengeneinheiten',{fs:9,a:'end'});
 if(sol){s+='<line x1="'+pl.sx(100)+'" y1="'+pl.sy(0)+'" x2="'+pl.sx(100)+'" y2="'+pl.sy(60)+'" stroke="'+OKC+'" stroke-width="2" stroke-dasharray="4 3"/><line x1="'+pl.sx(250)+'" y1="'+pl.sy(K7(250))+'" x2="'+pl.sx(250)+'" y2="'+pl.sy(E7(250))+'" stroke="'+OKC+'" stroke-width="3"/>'+tx(pl.sx(100)+4,pl.sy(8),'x₁',{c:OKC,fs:11})+tx(pl.sx(250)+4,pl.sy(105),'x₂',{c:OKC,fs:11})}
 return box(400,300,s,'Kosten- und Erlösfunktion')}
T1.push({nr:7,title:'Gewinn',items:[{id:'A7',type:'input',gk:'FA 1.7*',pm:'[0 / ½ / 1 P.]',
 q:'Die nachstehende Abbildung zeigt den Graphen der Kostenfunktion K: x ↦ K(x) und den Graphen der Erlösfunktion E: x ↦ E(x) für ein bestimmtes Produkt (x in Mengeneinheiten, E(x), K(x) in Geldeinheiten).'+fig7()+'Im Folgenden wird angenommen, dass alle produzierten Mengeneinheiten dieses Produkts auch verkauft werden.<br>Ein positiver Gewinn wird erstmals bei mehr als x<sub>1</sub> produzierten und verkauften Mengeneinheiten dieses Produkts erzielt.<br>Der Gewinn ist bei x<sub>2</sub> produzierten und verkauften Mengeneinheiten dieses Produkts maximal.<br><br><b>Aufgabenstellung:</b><br>Ermitteln Sie mithilfe der obigen Abbildung x<sub>1</sub> und x<sub>2</sub>.',
 fields:[IN('<span class="b6">x<sub>1</sub> =</span>','Mengeneinheiten',80,'x1'),IN('<span class="b6">x<sub>2</sub> =</span>','Mengeneinheiten',80,'x2')],
 grade:a=>{const x=num((a.v||[])[0]),y=num((a.v||[])[1]),A=x>=90&&x<=110,B=y>=225&&y<=275;if(A&&B)return ok('Richtig: x₁ ≈ 100, x₂ ≈ 250.');if(A)return half('x₁ stimmt. x₂: Wo ist der senkrechte Abstand zwischen E und K am größten?');if(B)return half('x₂ stimmt. x₁: Wo schneidet E den Graphen von K das erste Mal?');if(y>=320)return no('Bei etwa 335 ist der Gewinn wieder null. Gesucht ist der größte Abstand dazwischen.');return no('Noch nicht. Gewinn = E – K: Abstand der Graphen.')},
 hints:['Gewinn G(x) = E(x) – K(x): E liegt über K.','Größter Gewinn: Dort, wo die Tangenten an E und K parallel sind.'],sol:'x<sub>1</sub> ≈ 100, x<sub>2</sub> ≈ 250 (Toleranz [90; 110] bzw. [225; 275])',solFig(d){d.innerHTML=fig7(true)},
 expl:'Gewinn gibt es, solange E über K liegt. Der erste Schnittpunkt ist bei etwa 100. Der Gewinn ist der senkrechte Abstand zwischen den Graphen. Er wird bei etwa 250 am größten, dort verlaufen E und K gleich steil.'}]});

/* 8 */
T1.push({nr:8,title:'Parameter einer linearen Funktion',items:[{id:'A8',type:'lueck',gk:'FA 2.3*',
 q:'Gegeben ist eine lineare Funktion f: ℝ → ℝ mit f(x) = k · x + d mit k, d ∈ ℝ. Der Graph dieser linearen Funktion verläuft durch die Punkte A = (a | a) und B = (3 · a | 2 · a), wobei a ∈ ℝ\\{0}.<br><br><b>Aufgabenstellung:</b><br>Ergänzen Sie die Textlücken im nachstehenden Satz durch Ankreuzen des jeweils zutreffenden Satzteils so, dass in jedem Fall eine richtige Aussage entsteht.',
 sentence:'Für den Parameter k gilt {1} und für den Parameter d gilt {2}.',g1:['k = '+fr('a',2),'k = '+fr(1,2),'k = 2 · a'],g2:['d = '+fr('a',2),'d = '+fr(1,2),'d = 2 · a'],ans:[1,0],
 hints:['k = (2a – a) : (3a – a).','d = f(a) – k · a.'],sol:'① k = '+fr(1,2)+' &nbsp; ② d = '+fr('a',2),
 expl:'k = '+fr('2a – a','3a – a')+' = '+fr('a','2a')+' = '+fr(1,2)+'. Aus a = '+fr(1,2)+' · a + d folgt d = '+fr('a',2)+'.'}]});

/* 9 */
T1.push({nr:9,title:'Wassermenge in einem Swimmingpool',items:[{id:'A9',type:'open',gk:'FA 2.4',rows:2,ph:'Ein ganzer Satz …',
 q:'Die lineare Funktion V: [0; 10] → ℝ<sub>0</sub><sup>+</sup> beschreibt modellhaft die Wassermenge in einem Swimmingpool in Abhängigkeit von der Zeit t (t in min, V(t) in L).<br>Für alle t ∈ [0; 9] gilt:<div class="formula">V(t + 1) – V(t) = –10</div><b>Aufgabenstellung:</b><br>Interpretieren Sie die obige Gleichung im gegebenen Sachzusammenhang unter Angabe der zugehörigen Einheiten.',
 rub:{min:6,need:2,crit:[{t:'Abnahme um 10 L',any:[/(nimmt|sinkt|verringert|weniger|abnahme|ab|fließt|verliert|abgelassen)[^.]*10\s*(l\b|liter)|10\s*(l\b|liter)[^.]*(weniger|ab|abnahme|verringert|verliert|abgelassen|fließ)/i]},{t:'pro Minute',any:[/(pro|je|jede|in\s*einer|innerhalb\s*einer|nach\s*einer)\s*(minute|min\b)/i,/l\s*\/\s*min/i]}],
  flags:[{re:/10\s*(l\b|liter)[^.]*(mehr|zu(?!r))/i,msg:'Das Minus heißt: Die Wassermenge nimmt ab.'}]},
 hints:['V(t + 1) – V(t): Änderung in einer Minute.','Das Vorzeichen sagt, ob Wasser dazukommt oder abfließt.'],sol:'Pro Minute verringert sich die Wassermenge im Pool um 10 L.',
 expl:'V(t + 1) – V(t) ist die Änderung der Wassermenge von einer Minute zur nächsten. –10 bedeutet: Pro Minute sind es 10 L weniger. Ohne Einheiten L und Minute gibt es den Punkt nicht.'}]});

/* 10 */
T1.push({nr:10,title:'Sauerstoff',items:[{id:'A10',type:'input',gk:'FA 5.5',
 q:'Die Funktion S ordnet der Temperatur T von Wasser die maximale Aufnahmefähigkeit S(T) von reinem Sauerstoff zu (T in °C, S(T) in mg/L). Nachstehend ist eine Wertetabelle von S gegeben.<table class="tbl"><tr><th>Temperatur T (in °C)</th><th>maximale Aufnahmefähigkeit S(T) (in mg/L)</th></tr><tr><td>0</td><td>14,6</td></tr><tr><td>20</td><td>9,1</td></tr></table>Es wird angenommen, dass S eine Exponentialfunktion ist.<br><br><b>Aufgabenstellung:</b><br>Berechnen Sie die Temperatur T<sub>1</sub>, bei der S(T<sub>1</sub>) nur mehr halb so groß wie S(0) ist.',
 fields:[IN('<span class="b6">T<sub>1</sub> ≈</span>','°C',90,'T1')],
 grade:a=>{const v=num((a.v||[])[0]);if(Math.abs(v-29.32)<=0.15)return ok('Richtig: T₁ ≈ 29,3 °C.');if(Math.abs(v-27.08)<=0.2)return no('Das wäre linear gerechnet. S ist exponentiell.');return no('Noch nicht. S(T) = 14,6 · a^T mit a<sup>20</sup> = 9,1/14,6.')},
 hints:['S(T) = 14,6 · a<sup>T</sup>, a<sup>20</sup> = '+fr('9,1','14,6')+'.','Gesucht: a<sup>T</sup> = 0,5.'],sol:'T<sub>1</sub> ≈ 29,3 °C',
 expl:'a = ('+fr('9,1','14,6')+')<sup>1/20</sup> ≈ 0,97663. Halbwertszeit (hier: Halbwertstemperatur): a<sup>T</sup> = 0,5, also T = ln(0,5) : ln(a) ≈ 29,3.'}]});

/* 11 */
T1.push({nr:11,title:'Gammastrahlung',items:[{id:'A11',type:'open',gk:'FA 5.6',rows:3,ph:'Rechnung und Schluss …',
 q:'Bei einem Experiment mit einem radioaktiven Präparat wurde die Intensität der Gammastrahlung nach der Durchdringung durch drei Bleiplatten unterschiedlicher Dicke (2 cm, 5 cm bzw. 7 cm) gemessen. Die Ergebnisse sind in der nachstehenden Tabelle ersichtlich.<table class="tbl"><tr><th>Plattendicke (in cm)</th><td>2</td><td>5</td><td>7</td></tr><tr><th>Intensität (in %)</th><td>38,94</td><td>9,46</td><td>3,69</td></tr></table>Julian behauptet: „Die Daten lassen darauf schließen, dass die Intensität in Abhängigkeit von der Plattendicke annähernd exponentiell abnimmt.“<br><br><b>Aufgabenstellung:</b><br>Weisen Sie rechnerisch nach, dass Julians Behauptung richtig ist.',
 rub:{min:10,need:2,crit:[{t:'Faktor pro cm berechnet (≈ 0,62)',any:[/0[,.]62/,/38\s*%/,/0[,.]47/,/-?0[,.]23[67]/]},{t:'In beiden Intervallen (annähernd) gleich',any:[/(gleich|beide|ident|übereinstimm|konstant|annähernd|fast|ungefähr|etwa|rund|≈|jeweils|stimmt)/i]}]},
 hints:['Von 2 auf 5 cm: 3 cm Unterschied. Faktor pro cm: dritte Wurzel aus 9,46 : 38,94.','Von 5 auf 7 cm: Quadratwurzel aus 3,69 : 9,46.'],sol:'Pro cm wird von 2 bis 5 cm mit ∛(9,46 : 38,94) ≈ 0,624 und von 5 bis 7 cm mit √(3,69 : 9,46) ≈ 0,625 multipliziert. Der Faktor ist praktisch gleich, die Intensität nimmt also annähernd exponentiell ab (rund 38 % pro cm).',
 expl:'Exponentiell heißt: gleicher Faktor bei gleichem Zuwachs der Dicke. Die Abstände sind verschieden lang (3 cm und 2 cm), deshalb rechnet man auf 1 cm um. Beide Faktoren sind ≈ 0,62. Andere Wege sind auch richtig, etwa eine Exponentialfunktion durch zwei Punkte aufstellen und den dritten prüfen.'}]});

/* 12 */
T1.push({nr:12,title:'Periodenlängen',items:[{id:'A12',type:'lueck',gk:'FA 6.3*',
 q:'Gegeben sind die Funktionen f: ℝ → ℝ mit f(x) = sin(a · x) und g: ℝ → ℝ mit g(x) = sin('+fr(1,'a')+' · x).<br>Dabei gilt: a ∈ ℝ und a &gt; 1<br>Die (kleinste) Periodenlänge von f wird mit p<sub>f</sub> bezeichnet, die (kleinste) Periodenlänge von g wird mit p<sub>g</sub> bezeichnet.<br><br><b>Aufgabenstellung:</b><br>Ergänzen Sie die Textlücken im nachstehenden Satz durch Ankreuzen des jeweils zutreffenden Satzteils so, dass eine richtige Aussage entsteht.',
 sentence:'Für p<sub>g</sub> gilt: {1}; für '+fr('p<sub>f</sub>','p<sub>g</sub>')+' gilt: {2}.',g1:['p<sub>g</sub> = 2 · π','p<sub>g</sub> = '+fr('2 · π','a'),'p<sub>g</sub> = 2 · π · a'],g2:[fr('p<sub>f</sub>','p<sub>g</sub>')+' = a<sup>2</sup>',fr('p<sub>f</sub>','p<sub>g</sub>')+' = '+fr(1,'a<sup>2</sup>'),fr('p<sub>f</sub>','p<sub>g</sub>')+' = 2 · π · a<sup>2</sup>'],ans:[2,1],
 hints:['sin(b · x) hat die Periode 2π : b.','g: b = 1/a. f: b = a.'],sol:'① p<sub>g</sub> = 2 · π · a &nbsp; ② '+fr('p<sub>f</sub>','p<sub>g</sub>')+' = '+fr(1,'a<sup>2</sup>'),
 expl:'p<sub>g</sub> = 2π : '+fr(1,'a')+' = 2πa, p<sub>f</sub> = '+fr('2π','a')+'. Der Quotient: '+fr('2π','a')+' : 2πa = '+fr(1,'a<sup>2</sup>')+'.'}]});

/* 13 */
T1.push({nr:13,title:'Preisunterschied',items:[{id:'A13',type:'input',gk:'AN 1.1*',
 q:'Ein bestimmtes Produkt kostet im örtlichen Geschäft x Euro, im Onlinehandel kostet es y Euro.<br>Es gilt: x &gt; y &gt; 0<br>Der relative Anteil, um den das Produkt im örtlichen Geschäft teurer als im Onlinehandel ist, wird mit h bezeichnet.<br><br><b>Aufgabenstellung:</b><br>Stellen Sie mithilfe von x und y eine Formel zur Berechnung von h auf.',
 fields:[IN('<span class="b6">h =</span>','',220,'Formel für h',{text:1,ph:'mit x und y'})],
 grade:a=>{const f=Ex((a.v||[])[0],['x','y']);if(!f)return no('Die Formel kann ich nicht lesen.');const T=[{x:5,y:4},{x:9,y:2},{x:3.5,y:3}];if(sameF(f,V=>(V.x-V.y)/V.y,T))return ok('Richtig: h = (x – y) : y.');if(sameF(f,V=>(V.x-V.y)/V.x,T))return no('Teurer als im Onlinehandel: Bezugswert ist y, nicht x.');if(sameF(f,V=>V.x-V.y,T))return no('Das ist der absolute Unterschied in Euro. Gesucht ist der relative Anteil.');if(sameF(f,V=>V.x/V.y,T))return no('Das ist der Faktor. Davon fehlt noch – 1.');return no('Noch nicht. Unterschied durch den Bezugswert.')},
 hints:['Relativ: absoluter Unterschied durch Bezugswert.','„teurer als im Onlinehandel“: Der Onlinepreis ist die Basis.'],sol:'h = '+fr('x – y','y')+' (gleichwertig: '+fr('x','y')+' – 1)',
 expl:'Der Preisunterschied ist x – y. Er wird auf den Onlinepreis y bezogen, weil das Geschäft teurer als der Onlinehandel ist.'}]});

/* 14 */
const f14=x=>-0.13*(x+4.2)*(x+2.2)*(x-2.2),A14=-3.75,B14=-2.2,C14=0.49,D14=2.2;
function fig14(){const pl=P({W:340,H:240,x0:-5.2,x1:3.2,y0:-1.95,y1:3.3,l:10,r:10,t:10,b:10});let s=pl.axes([],[],'x','f(x)',true);
 s+='<path d="'+pl.path(f14,-4.62,2.6)+'" fill="none" stroke="'+INK+'" stroke-width="2"/>'+tx(pl.sx(1.75)+6,pl.sy(f14(1.75)),'f',{it:1,fs:12});
 [[A14,'a',-1],[B14,'b',-1],[C14,'c',1],[D14,'d',1]].forEach(([x,l,u])=>{s+='<line x1="'+pl.sx(x)+'" y1="'+pl.sy(0)+'" x2="'+pl.sx(x)+'" y2="'+pl.sy(f14(x))+'" stroke="'+INK+'" stroke-width=".8"/><line x1="'+pl.sx(x)+'" y1="'+(pl.sy(0)-4)+'" x2="'+pl.sx(x)+'" y2="'+(pl.sy(0)+4)+'" stroke="'+INK+'"/>'+tx(pl.sx(x),pl.sy(0)+(u>0?15:-7),l,{a:'middle',it:1,fs:11})});
 return s=box(340,240,s+tx(pl.sx(0)-4,pl.sy(0)+13,'O',{a:'end',it:1,fs:10}),'Polynomfunktion 3. Grades')}
T1.push({nr:14,title:'Differenzen- und Differenzialquotient',items:[{id:'A14',type:'mc',gk:'AN 1.3*',
 q:'In der nachstehenden Abbildung ist der Graph einer Polynomfunktion 3. Grades f dargestellt.'+fig14()+'<b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden auf die Funktion f zutreffenden Aussagen an.',
 opts:[fr('f(b) – f(a)','b – a')+' &gt; 0',fr('f(d) – f(c)','d – c')+' &gt; f′(c)','f′(b) &lt; 0',fr('f(c) – f(b)','c – b')+' &lt; 0','f′(d) &lt; f′(c)'],right:[0,4],
 hints:['Bei c hat f ein Maximum: f′(c) = 0.','Differenzenquotient = Steigung der Sekante.'],sol:''+fr('f(b) – f(a)','b – a')+' &gt; 0 und f′(d) &lt; f′(c)',
 expl:'Die Sekante von a nach b steigt, weil f(b) höher liegt als f(a). Bei c liegt das Maximum, also f′(c) = 0, bei d fällt f, also f′(d) &lt; 0. Die Sekante von c nach d fällt, ihre Steigung ist kleiner als 0 = f′(c). Bei b steigt f, und die Sekante von b nach c steigt auch.'}]});

/* 15 */
const f15=x=>-0.5*x*x+2*x;
function fig15(){const pl=P({W:300,H:300,x0:-0.8,x1:6.8,y0:-6.5,y1:6.5,l:24,r:10,t:8,b:8});let s=pl.axes([1,2,3,4,5,6],[-6,-5,-4,-3,-2,-1,1,2,3,4,5,6],'x','f(x)',true);
 let d='M'+pl.sx(0)+' '+pl.sy(0);for(let i=0;i<=60;i++){const x=6*i/60;d+='L'+pl.sx(x).toFixed(1)+' '+pl.sy(f15(x)).toFixed(1)}d+='L'+pl.sx(6)+' '+pl.sy(0)+'Z';
 s+='<path d="'+d+'" fill="rgba(31,42,68,.28)" stroke="none"/><path d="'+pl.path(f15,-0.4,6)+'" fill="none" stroke="'+INK+'" stroke-width="2"/>'+tx(pl.sx(0.3),pl.sy(1.8),'f',{it:1,fs:12})+tx(pl.sx(1.8),pl.sy(0.6),'A₁',{fs:11})+tx(pl.sx(4.8),pl.sy(-1.4),'A₂',{fs:11});
 return box(300,300,s,'Graph von f mit den Flächen A1 und A2')}
T1.push({nr:15,title:'Funktionswerte einer Stammfunktion',items:[{id:'A15',type:'input',gk:'AN 4.3*',pm:'[0 / ½ / 1 P.]',
 q:'In der nachstehenden Abbildung ist der Graph der Polynomfunktion f dargestellt.'+fig15()+'A<sub>1</sub> … Inhalt der Fläche zwischen dem Graphen von f und der x-Achse im Intervall [0; 4]<br>A<sub>2</sub> … Inhalt der Fläche zwischen dem Graphen von f und der x-Achse im Intervall [4; 6]<br>Es gilt: A<sub>1</sub> = A<sub>2</sub> = '+fr(16,3)+'<br>Für eine Stammfunktion F von f gilt: F(0) = 0<br><br><b>Aufgabenstellung:</b><br>Geben Sie die Werte von F(4) und F(6) an.',
 fields:[IN('<span class="b6">F(4) =</span>','',90,'F(4)',{text:1,ph:'z. B. 7/4'}),IN('<span class="b6">F(6) =</span>','',90,'F(6)')],
 grade:a=>{const r=s=>{const f=Ex(s,[]);return f?f({}):NaN};const x=r((a.v||[])[0]),y=r((a.v||[])[1]),A=Math.abs(x-16/3)<0.01,B=Math.abs(y)<0.01;if(A&&B)return ok('Richtig: F(4) = 16/3, F(6) = 0.');if(A)return half('F(4) stimmt. A₂ liegt unter der x-Achse und wird abgezogen.');if(B)return half('F(6) stimmt. F(4) = F(0) + A₁.');if(Math.abs(y-32/3)<0.01)return no('A₂ liegt unter der x-Achse. Das Integral von 4 bis 6 ist –16/3.');return no('Noch nicht. F(4) – F(0) = ∫₀⁴ f(x) dx.')},
 hints:['F(4) – F(0) = ∫<sub>0</sub><sup>4</sup> f(x) dx = A<sub>1</sub>.','∫<sub>4</sub><sup>6</sup> f(x) dx = –A<sub>2</sub>, weil die Fläche unter der x-Achse liegt.'],sol:'F(4) = '+fr(16,3)+', F(6) = 0',
 expl:'F(4) = F(0) + ∫<sub>0</sub><sup>4</sup> f(x) dx = 0 + '+fr(16,3)+'. Von 4 bis 6 liegt f unter der x-Achse, das Integral ist –'+fr(16,3)+'. Also F(6) = '+fr(16,3)+' – '+fr(16,3)+' = 0.'}]});

/* 16 */
const f16=HM([[0,0.4,5],[0.8,2.25,0],[3.2,-1.5,0],[5.1,0.4,0],[7.3,-2,0],[7.6,-1.98,0.1]]),g16=HM([[0,-0.5,-0.4],[0.8,-0.62,0],[2.3,-0.05,0],[4.3,-2.6,0],[6.0,-0.75,0],[6.9,-2.2,0],[7.6,-0.6,4]]);
function fig16(){const pl=P({W:360,H:260,x0:-0.3,x1:7.7,y0:-3.4,y1:3.4,l:22,r:10,t:10,b:8});let s=pl.axes([1,2,3,4,5,6,7],[-3,-2,-1,1,2,3],'x','f(x), g(x)',true);
 s+='<path d="'+pl.path(f16,0,7.6,240)+'" fill="none" stroke="'+INK+'" stroke-width="2"/><path d="'+pl.path(g16,0,7.6,240)+'" fill="none" stroke="'+INK+'" stroke-width="2" stroke-dasharray="6 4"/>'+tx(pl.sx(4.6),pl.sy(0.45),'f',{it:1,fs:12})+tx(pl.sx(4.4),pl.sy(-2.95),'g',{it:1,fs:12});
 return box(360,260,s,'Graphen von f und g')}
T1.push({nr:16,title:'Ableitungen zweier Funktionen',items:[{id:'A16',type:'mc',gk:'AN 3.3*',
 q:'Nachstehend sind die Graphen der zwei zweimal differenzierbaren reellen Funktionen f und g dargestellt.'+fig16()+'<b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden zutreffenden Aussagen an.',
 opts:['g′(1) &gt; 1','f′(3) &gt; g′(3)','f′(5) &gt; g′(5)','f″(1) &gt; g″(1)','f″(3) &gt; g″(3)'],right:[1,4],
 hints:['f′: Steigung. f″: Krümmung (links = positiv, rechts = negativ).','Bei x = 3 liegt f nahe einem Tiefpunkt, g fällt steil.'],sol:'f′(3) &gt; g′(3) und f″(3) &gt; g″(3)',
 expl:'Bei x = 3 ist f fast waagrecht (f′ ≈ 0), g fällt steil (g′ &lt; 0). f ist dort linksgekrümmt (f″ &gt; 0), g rechtsgekrümmt (g″ &lt; 0). Bei x = 1 steigt g kaum, f ist rechts-, g linksgekrümmt. Bei x = 5 steigt g steiler als f.'}]});

/* 17 */
T1.push({nr:17,title:'Bestimmtes Integral',items:[{id:'A17',type:'input',gk:'AN 4.2*',
 q:'Gegeben ist die lineare Funktion f mit f(x) = –0,5 · x + a mit a &gt; 0.<br>Es gilt: ∫<sub>0</sub><sup>x<sub>1</sub></sup> f(x) dx = 0 mit x<sub>1</sub> &gt; 0<br><br><b>Aufgabenstellung:</b><br>Tragen Sie in der nachstehenden Gleichung die fehlende Zahl in das dafür vorgesehene Kästchen ein.',
 fields:[IN('<span class="b6">x<sub>1</sub> =</span>','<span class="b6">· a</span>',70,'Zahl im Kästchen')],
 grade:a=>{const v=num((a.v||[])[0]);if(Math.abs(v-4)<1e-9)return ok('Richtig: x₁ = 4 · a.');if(Math.abs(v-2)<1e-9)return no('Bei 2a ist die Nullstelle. Dort ist erst die positive Fläche fertig, die negative fehlt noch.');return no('Noch nicht. Stammfunktion –x²/4 + a·x gleich 0 setzen.')},
 hints:['Stammfunktion: F(x) = –'+fr('x<sup>2</sup>',4)+' + a · x.','F(x<sub>1</sub>) – F(0) = 0.'],sol:'x<sub>1</sub> = 4 · a',
 expl:'–'+fr('x<sub>1</sub><sup>2</sup>',4)+' + a · x<sub>1</sub> = 0 ⇒ x<sub>1</sub> · (a – '+fr('x<sub>1</sub>',4)+') = 0 ⇒ x<sub>1</sub> = 4a. Anschaulich: Die Nullstelle liegt bei 2a, und das Dreieck über der Achse (0 bis 2a) ist gleich groß wie das darunter (2a bis 4a).'}]});

/* 18 */
const g18=HM([[2,5.25,-0.1],[5,3.3,0],[6,5.1,3.6]]);
function fig18(sel,sol){const pl=P({W:340,H:260,x0:-0.4,x1:7.4,y0:-0.4,y1:5.9,l:22,r:10,t:8,b:20});let s=pl.axes([],[1,2,3,4,5],'x','g(x)',true);
 [1,2,3,4,5,6,7].forEach(x=>s+='<line x1="'+pl.sx(x)+'" y1="'+(pl.sy(0)-3)+'" x2="'+pl.sx(x)+'" y2="'+(pl.sy(0)+3)+'" stroke="'+INK+'"/>');s+=tx(pl.sx(2),pl.sy(0)+15,'a',{a:'middle',it:1})+tx(pl.sx(6),pl.sy(0)+15,'b',{a:'middle',it:1});
 const reg=(lo,hi)=>{let d='M'+pl.sx(2)+' '+pl.sy(lo(2));for(let i=0;i<=60;i++){const x=2+4*i/60;d+='L'+pl.sx(x).toFixed(1)+' '+pl.sy(hi(x)).toFixed(1)}for(let i=60;i>=0;i--){const x=2+4*i/60;d+='L'+pl.sx(x).toFixed(1)+' '+pl.sy(lo(x)).toFixed(1)}return d+'Z'};
 const up=reg(()=>2,g18),dn=reg(()=>0,()=>2),c=k=>sol?(k==='u'?'rgba(46,139,87,.45)':'rgba(255,255,255,0)'):(sel&&sel[k]?'rgba(31,79,191,.42)':'rgba(255,255,255,0)');
 s+='<path data-r="u" d="'+up+'" fill="'+c('u')+'" stroke="none" style="cursor:pointer"/><path data-r="d" d="'+dn+'" fill="'+c('d')+'" stroke="none" style="cursor:pointer"/>';
 s+='<line x1="'+pl.sx(2)+'" y1="'+pl.sy(2)+'" x2="'+pl.sx(6)+'" y2="'+pl.sy(2)+'" stroke="'+(sol?OKC:'rgba(31,42,68,.45)')+'" stroke-dasharray="5 4"/>';
 s+='<line x1="'+pl.sx(2)+'" y1="'+pl.sy(0)+'" x2="'+pl.sx(2)+'" y2="'+pl.sy(g18(2))+'" stroke="'+INK+'"/><line x1="'+pl.sx(6)+'" y1="'+pl.sy(0)+'" x2="'+pl.sx(6)+'" y2="'+pl.sy(g18(6))+'" stroke="'+INK+'"/><path d="'+pl.path(g18,2,6)+'" fill="none" stroke="'+INK+'" stroke-width="2"/>'+tx(pl.sx(5.7),pl.sy(4.9),'g',{it:1,fs:12});
 if(sol)s+='<path d="'+pl.path(x=>g18(x)-2,2,6)+'" fill="none" stroke="'+INK+'" stroke-width="1.4" stroke-dasharray="3 3"/>'+tx(pl.sx(4.6),pl.sy(1.15),'f',{it:1,fs:12});
 return box(340,260,s,'Graph von g zwischen a und b')}
T1.push({nr:18,title:'Geometrische Deutung der Summenregel',items:[{id:'A18',gk:'AN 4.2*',
 q:'Gegeben sind die Polynomfunktionen f und g mit g(x) = f(x) + 2 mit x ∈ [a; b].<br>Die Fläche zwischen dem Graphen von g und der x-Achse im Intervall [a; b] teilt sich in eine Teilfläche mit dem Flächeninhalt A und eine Teilfläche mit dem Flächeninhalt B.<br>Es gilt:<div class="formula">A = ∫<sub>a</sub><sup>b</sup> f(x) dx &nbsp; und &nbsp; B = ∫<sub>a</sub><sup>b</sup> 2 dx</div><b>Aufgabenstellung:</b><br>Zeichnen Sie in der nachstehenden Abbildung die Teilfläche mit dem Flächeninhalt A ein. <span style="opacity:.7">(Tippen Sie auf den Teil der Fläche, der A ist. Die Fläche ist an der Höhe 2 geteilt.)</span>',
 widget(el,a,ch,lock){const draw=()=>{el.innerHTML=fig18(a.s||{});if(lock)return;el.querySelectorAll('[data-r]').forEach(p=>p.onclick=()=>{const k=p.getAttribute('data-r');a.s=Object.assign({},a.s||{});a.s[k]=!a.s[k];ch();draw()})};draw()},
 grade:a=>{const s=a.s||{};if(s.u&&!s.d)return ok('Richtig: Der Streifen über der Höhe 2 ist ∫ f(x) dx.');if(s.d&&!s.u)return no('Das ist das Rechteck mit Höhe 2 und Breite b – a, also B = ∫ 2 dx.');if(s.u&&s.d)return no('Beides zusammen ist ∫ g(x) dx = A + B. Nur ein Teil ist A.');return no('Tippen Sie eine Teilfläche an.')},
 hints:['B = ∫ 2 dx ist ein Rechteck der Höhe 2.','Was über dem Rechteck bleibt, hat die Höhe g(x) – 2 = f(x).'],sol:'Die Teilfläche zwischen der Höhe 2 und dem Graphen von g. (Gleichwertig: die Fläche zwischen f = g – 2 und der x-Achse.)',solFig(d){d.innerHTML=fig18(null,true)},
 expl:'∫ g(x) dx = ∫ f(x) dx + ∫ 2 dx. Der Teil ∫ 2 dx ist das Rechteck mit der Höhe 2 unten. Der Rest oben hat an jeder Stelle die Höhe g(x) – 2 = f(x). Laut Lösungsschlüssel zählt auch die Fläche zwischen dem nach unten verschobenen Graphen f und der x-Achse.'}]});

/* 19 */
T1.push({nr:19,title:'Mailadressen',items:[{id:'A19',type:'input',gk:'WS 1.1*',pm:'[0 / ½ / 1 P.]',
 q:'Bei einer Umfrage wurden Jugendliche und Erwachsene dazu befragt, wie viele Mailadressen sie verwenden. Die Antworten sind in der nachstehenden Tabelle zusammengefasst.<table class="tbl"><tr><th></th><th>höchstens 2 Mailadressen</th><th>mehr als 2 Mailadressen</th></tr><tr><th>Jugendliche</th><td>205</td><td>295</td></tr><tr><th>Erwachsene</th><td>935</td><td>565</td></tr></table>Der relative Anteil aller befragten Personen (Jugendliche und Erwachsene), die mehr als 2 Mailadressen verwenden, wird mit p bezeichnet.<br>Der relative Anteil der befragten Jugendlichen, die mehr als 2 Mailadressen verwenden, wird mit q bezeichnet.<br><br><b>Aufgabenstellung:</b><br>Ermitteln Sie p und q.',
 fields:[IN('<span class="b6">p =</span>','',90,'p'),IN('<span class="b6">q =</span>','',90,'q')],
 grade:a=>{const x=numP((a.v||[])[0]),y=numP((a.v||[])[1]),A=Math.abs(x-0.43)<=0.002,B=Math.abs(y-0.59)<=0.002;if(A&&B)return ok('Richtig: p = 0,43, q = 0,59.');if(Math.abs(x-0.295)<0.003)return no('p bezieht sich auf alle 2 000 Befragten, nicht nur auf die Jugendlichen.');if(A)return half('p stimmt. q: 295 von 500 Jugendlichen.');if(B)return half('q stimmt. p: 860 von 2 000 Befragten.');if(Math.abs(y-295/860)<0.003)return no('q: Anteil unter den Jugendlichen, also 295 : 500.');return no('Noch nicht. Zuerst die Summen bilden.')},
 hints:['Alle Befragten: 205 + 295 + 935 + 565 = 2 000.','Mehr als 2 Adressen: 295 + 565 = 860.'],sol:'p = 0,43 (43 %), q = 0,59 (59 %)',
 expl:'p = '+fr('295 + 565','2 000')+' = '+fr(860,'2 000')+' = 0,43. q = '+fr(295,'205 + 295')+' = '+fr(295,500)+' = 0,59.'}]});

/* 20 */
T1.push({nr:20,title:'Statistische Kennzahlen',items:[{id:'A20',type:'mc',gk:'WS 1.3*',
 q:'Die Datenliste x<sub>1</sub>, x<sub>2</sub>, …, x<sub>10</sub> besteht aus 10 verschiedenen Zahlen und ist aufsteigend geordnet.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden zutreffenden Aussagen an.',
 opts:['Die Zahl x<sub>7</sub> ist das 3. Quartil q<sub>3</sub> der Datenliste.','Die Zahl x<sub>3</sub> ist das 1. Quartil q<sub>1</sub> der Datenliste.','Die Summe der Zahlen x<sub>1</sub>, …, x<sub>10</sub> ist 10-mal so groß wie das arithmetische Mittel der Datenliste.','Das arithmetische Mittel der Datenliste ist in jedem Fall kleiner als x<sub>9</sub>.','Die Zahl x<sub>5</sub> ist der Median der Datenliste.'],right:[1,2],
 hints:['q<sub>1</sub>: kleinster Wert, bis zu dem mindestens 25 % der Daten reichen. 25 % von 10 sind 2,5.','Mittel = Summe : 10.'],sol:'x<sub>3</sub> ist q<sub>1</sub>; die Summe ist 10-mal das Mittel.',
 expl:'25 % von 10 sind 2,5, also ist x<sub>3</sub> das 1. Quartil; 75 % sind 7,5, also ist q<sub>3</sub> = x<sub>8</sub>. Der Median ist (x<sub>5</sub> + x<sub>6</sub>) : 2. Ist x<sub>10</sub> sehr groß, kann das Mittel über x<sub>9</sub> liegen. Summe = 10 · Mittel gilt immer.'}]});

/* 21 */
T1.push({nr:21,title:'Fußballmannschaft',items:[{id:'A21',type:'mc',gk:'WS 1.3*',
 q:'Die Körpergrößen der 11 Spieler der Fußballmannschaft einer Schule werden erhoben.<br>Die erhobenen Daten werden der Größe nach geordnet.<ul><li>Der kleinste Spieler ist 1,40 m groß.</li><li>Genau 2 Spieler sind 1,45 m groß.</li><li>Die übrigen Spieler sind größer als 1,70 m.</li><li>Der größte Spieler ist 1,80 m groß.</li></ul><b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden zutreffenden Aussagen an.',
 opts:['Die Spannweite der erhobenen Daten beträgt 0,5 m.','Der Median der erhobenen Daten ist größer als 1,70 m.','Das arithmetische Mittel der erhobenen Daten ist größer als 1,75 m.','Mehr als 60 % der Spieler sind größer als 1,70 m.','Weniger als 20 % der Spieler sind kleiner als 1,50 m.'],right:[1,3],
 hints:['Drei Spieler sind klein (1,40 und zweimal 1,45), acht sind größer als 1,70.','Der Median ist der 6. von 11 Werten.'],sol:'Median größer als 1,70 m; mehr als 60 % größer als 1,70 m.',
 expl:'8 von 11 sind größer als 1,70 m, das sind rund 73 %. Der 6. Wert gehört zu ihnen, also ist der Median größer als 1,70 m. Spannweite: 1,80 – 1,40 = 0,40 m. Das Mittel ist höchstens (1,40 + 2 · 1,45 + 8 · 1,80) : 11 ≈ 1,70 m. 3 von 11 (27 %) sind kleiner als 1,50 m.'}]});

/* 22 */
T1.push({nr:22,title:'Kugeln in einem Gefäß',items:[{id:'A22',type:'mc',gk:'WS 2.3*',
 q:'In einem Gefäß befinden sich 12 rote und 15 weiße Kugeln. Aus diesem Gefäß werden 3 Kugeln ohne Zurücklegen nach dem Zufallsprinzip gezogen.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie das Ereignis E an, dessen Wahrscheinlichkeit durch P(E) = 1 – '+fr(15,27)+' · '+fr(14,26)+' · '+fr(13,25)+' gegeben ist.',
 opts:['Es wird höchstens 1 weiße Kugel gezogen.','Es wird mindestens 1 rote Kugel gezogen.','Es wird mindestens 1 weiße Kugel gezogen.','Es wird keine weiße Kugel gezogen.','Es wird höchstens 1 rote Kugel gezogen.','Es werden mindestens 2 weiße Kugeln gezogen.'],right:[1],
 hints:[''+fr(15,27)+' · '+fr(14,26)+' · '+fr(13,25)+': dreimal weiß.','1 minus „dreimal weiß“ ist das Gegenereignis.'],sol:'Es wird mindestens 1 rote Kugel gezogen.',
 expl:'Das Produkt ist die Wahrscheinlichkeit, dreimal hintereinander eine weiße Kugel zu ziehen. Das Gegenereignis von „nur weiße“ ist „mindestens eine rote“.'}]});

/* 23 */
T1.push({nr:23,title:'Erwartungswerte und Standardabweichungen',items:[{id:'A23',type:'lueck',gk:'WS 3.1*',pm:'[0 / ½ / 1 P.]',
 q:'Die nachstehenden Tabellen geben die jeweilige Wahrscheinlichkeitsverteilung der Zufallsvariablen X und Y mit a ∈ ℝ an.<br>Zufallsvariable X:<table class="tbl"><tr><th>k</th><td>a – 2</td><td>a</td><td>a + 2</td></tr><tr><th>P(X = k)</th><td>0,1</td><td>0,8</td><td>0,1</td></tr></table>Zufallsvariable Y:<table class="tbl"><tr><th>k</th><td>a</td><td>a + 2</td><td>a + 4</td></tr><tr><th>P(Y = k)</th><td>0,4</td><td>0,2</td><td>0,4</td></tr></table><b>Aufgabenstellung:</b><br>Ergänzen Sie die Textlücken im nachstehenden Satz durch Ankreuzen des jeweils zutreffenden Satzteils so, dass eine richtige Aussage entsteht.',
 sentence:'Für die Erwartungswerte gilt {1} und für die Standardabweichungen gilt {2}.',g1:['E(X) &lt; E(Y)','E(X) = E(Y)','E(X) &gt; E(Y)'],g2:['σ(X) &lt; σ(Y)','σ(X) = σ(Y)','σ(X) &gt; σ(Y)'],ans:[0,0],
 hints:['Beide Verteilungen sind symmetrisch. Wo liegt jeweils die Mitte?','Y legt mehr Gewicht auf die Ränder.'],sol:'① E(X) &lt; E(Y) &nbsp; ② σ(X) &lt; σ(Y)',
 expl:'Wegen der Symmetrie ist E(X) = a und E(Y) = a + 2. Beide haben Abstand 2 zur Mitte, X aber nur mit 20 %, Y mit 80 %: V(X) = 0,2 · 4 = 0,8, V(Y) = 0,8 · 4 = 3,2.'}]});

/* 24 */
T1.push({nr:24,title:'Experiment',items:[{id:'A24',type:'input',gk:'WS 3.2*',
 q:'Ein Experiment besteht aus n unabhängigen Durchführungen eines bestimmten Versuchs (n ∈ ℕ, n ≥ 2). Jede Durchführung dieses Versuchs läuft unter den gleichen Bedingungen ab und hat ausschließlich die zwei möglichen Versuchsausgänge A und B mit den Wahrscheinlichkeiten P(A) = a und P(B) = b.<br>Die Wahrscheinlichkeit P<sub>1</sub> gibt an, dass der Versuchsausgang A dabei höchstens 2-mal eintritt.<br><br><b>Aufgabenstellung:</b><br>Geben Sie einen Term zur Berechnung von P<sub>1</sub> an.',
 fields:[IN('<span class="b6">P<sub>1</sub> =</span>','',300,'Term für P1',{text:1,ph:'mit a, b und n'})],
 grade:a=>{const f=Ex((a.v||[])[0],['a','b','n']);if(!f)return no('Den Term kann ich nicht lesen. Verwenden Sie a, b und n. Binomialkoeffizienten bitte ausschreiben.');const T=[];[3,5,8].forEach(n=>[0.2,0.35,0.7].forEach(p=>T.push({n,a:p,b:1-p})));
   const P1=V=>V.b**V.n+V.n*V.a*V.b**(V.n-1)+V.n*(V.n-1)/2*V.a**2*V.b**(V.n-2);if(sameF(f,P1,T))return ok('Richtig: P(A tritt 0-, 1- oder 2-mal ein).');
   if(sameF(f,V=>V.b**V.n+V.n*V.a*V.b**(V.n-1),T))return no('Das ist „höchstens 1-mal“. Der Fall „genau 2-mal“ fehlt.');if(sameF(f,V=>V.b**V.n+V.n*V.a*V.b**(V.n-1)+V.a**2*V.b**(V.n-2),T))return no('Bei „genau 2-mal“ fehlt der Binomialkoeffizient n·(n – 1)/2.');if(sameF(f,V=>1-P1(V),T))return no('Das ist das Gegenereignis „mindestens 3-mal“.');return no('Noch nicht. Summe aus P(0-mal A), P(1-mal A) und P(2-mal A).')},
 hints:['Binomialverteilung mit Erfolgswahrscheinlichkeit a.','P(genau k-mal A) = (n über k) · a<sup>k</sup> · b<sup>n – k</sup>.'],sol:'P<sub>1</sub> = b<sup>n</sup> + n · a · b<sup>n – 1</sup> + '+fr('n · (n – 1)',2)+' · a<sup>2</sup> · b<sup>n – 2</sup>',
 expl:'„Höchstens 2-mal“ heißt 0-, 1- oder 2-mal. Die Wahrscheinlichkeiten sind b<sup>n</sup>, n · a · b<sup>n – 1</sup> und (n über 2) · a<sup>2</sup> · b<sup>n – 2</sup>. (n über 2) = '+fr('n · (n – 1)',2)+'.'}]});

window.T1_2024_09=T1;
})();
/* Maturatrainer · Probematura Nebentermin 18. September 2024, Teil 2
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

/* ================= 25 Containerschiffe ================= */
function fig25a(p,sol){const pl=P({W:340,H:340,x0:-6.6,x1:16.6,y0:-3.6,y1:22.6,l:8,r:8,t:8,b:8});let s='';
 for(let x=-6;x<=16;x++)s+=ln(pl.sx(x),pl.sy(-3),pl.sx(x),pl.sy(22),GRID,1);for(let y=-3;y<=22;y++)s+=ln(pl.sx(-6),pl.sy(y),pl.sx(16),pl.sy(y),GRID,1);
 s+=pl.axes([-5,5,10,15],[5,10,15,20],'x in kn','y in kn',true);
 s+=ARW(pl.sx(0),pl.sy(0),pl.sx(5),pl.sy(16),INK,2.2)+VL(pl.sx(2.2),pl.sy(8.6),'k',INK)+ARW(pl.sx(0),pl.sy(0),pl.sx(-5),pl.sy(-2),INK,2.2)+VL(pl.sx(-3),pl.sy(-2.4)+14,'a',INK);
 if(p)s+=ARW(pl.sx(0),pl.sy(0),pl.sx(p[0]),pl.sy(p[1]),PEN,2.4)+'<circle cx="'+pl.sx(p[0])+'" cy="'+pl.sy(p[1])+'" r="4" fill="'+PEN+'"/>';
 if(sol)s+=ARW(pl.sx(0),pl.sy(0),pl.sx(10),pl.sy(18),OKC,2.6)+ln(pl.sx(10),pl.sy(18),pl.sx(5),pl.sy(16),OKC,1.4,'4 3')+VL(pl.sx(7.4),pl.sy(12),'s',OKC);
 return {s:box(340,340,s,'Geschwindigkeitsvektoren k und a'),pl}}
function fig25b(){let s='<path d="M40 150 L520 150" stroke="#7FA8D9" stroke-width="2"/><path d="M300 95 L520 95 L520 150 L340 150 Z" fill="rgba(31,42,68,.18)"/><path d="M340 95 L460 95 L460 70 L490 70 L490 45 L520 45 L520 95" fill="rgba(31,42,68,.30)" stroke="'+INK+'"/>';
 s+=ln(70,150,512,22,INK,1.4)+ln(340,95,340,150,INK,1.4)+ln(70,150,340,150,INK,1.4)+ln(340,95,512,95,INK,1,'3 3')+ln(512,22,512,95,INK,1.4);
 s+='<circle cx="70" cy="150" r="3" fill="'+INK+'"/><circle cx="340" cy="150" r="3" fill="'+INK+'"/><circle cx="340" cy="95" r="3" fill="'+INK+'"/><circle cx="512" cy="22" r="3" fill="'+INK+'"/>';
 s+=tx(62,166,'W',{it:1,fs:12})+tx(336,168,'B',{it:1,fs:12})+tx(324,92,'C',{it:1,fs:12})+tx(516,20,'S',{it:1,fs:12})+tx(346,126,'39 m',{fs:11})+tx(420,110,'133 m',{fs:11,a:'middle'})+tx(498,62,'11 m',{fs:10,a:'end'})+tx(118,146,'α',{it:1,fs:12})+tx(392,90,'α',{it:1,fs:12});
 return box(560,180,s,'Containerschiff in Seitenansicht')}
const T25=[[1,6800,1200],[2,7100,1000],[3,7600,500],[4,6900,1200],[5,7000,1500],[6,6800,1300],[7,6600,1100],[8,7800,300],[9,8000,200]];
T2.push({nr:25,teil:2,title:'Containerschiffe',intro:'Containerschiffe ermöglichen den kostengünstigen Transport großer Mengen verschiedenster Güter auf dem Seeweg.<br>In der Schifffahrt werden Entfernungen in Seemeilen (sm) und Geschwindigkeiten in Knoten (kn) angegeben.',items:[
{id:'25a1',label:'a1',gk:'AG 3.3*',
 q:'Der Kurs eines Containerschiffs wird modellhaft durch die Geschwindigkeitsvektoren '+OM.vec('k')+', '+OM.vec('a')+' und '+OM.vec('s')+' beschrieben.<br>Der Zielkurs '+OM.vec('k')+' ergibt sich aus dem angesteuerten Kurs '+OM.vec('s')+' und der sogenannten Abdrift '+OM.vec('a')+'.<br>Es gilt: '+OM.vec('k')+' = '+OM.vec('s')+' + '+OM.vec('a')+'<br>Für einen bestimmten Zeitpunkt sind die Geschwindigkeitsvektoren '+OM.vec('k')+' und '+OM.vec('a')+' in der nachstehenden Abbildung dargestellt.<br><br><b>1)</b> Zeichnen Sie in der obigen Abbildung den Vektor '+OM.vec('s')+' als Pfeil ausgehend vom Koordinatenursprung ein. <span style="opacity:.7">(Tippen Sie auf die Pfeilspitze.)</span>',
 widget(el,a,ch,lock){const draw=()=>{const F=fig25a(a.p);el.innerHTML=F.s;if(lock)return;const svg=el.querySelector('svg');svg.style.cursor='crosshair';svg.onpointerdown=e=>{const q=svgPt(svg,e),x=Math.round(-6.6+(q[0]-8)/(324/23.2)),y=Math.round(22.6-(q[1]-8)/(324/26.2));if(x<-6||x>16||y<-3||y>22)return;a.p=[x,y];ch();draw()}};draw()},
 grade:a=>{const p=a.p;if(!p)return no('Tippen Sie den Endpunkt des Pfeils an.');if(p[0]===10&&p[1]===18)return ok('Richtig: '+OM.vec('s')+' = (10 | 18).');if(p[0]===0&&p[1]===14)return no('Das ist '+OM.vec('k')+' + '+OM.vec('a')+'. Gesucht ist '+OM.vec('k')+' – '+OM.vec('a')+'.');return no('Noch nicht. '+OM.vec('s')+' = '+OM.vec('k')+' – '+OM.vec('a')+'.')},
 hints:[''+OM.vec('s')+' = '+OM.vec('k')+' – '+OM.vec('a')+'.',''+OM.vec('k')+' = (5 | 16), '+OM.vec('a')+' = (–5 | –2).'],sol:''+OM.vec('s')+' = (10 | 18), Pfeil vom Ursprung zum Punkt (10 | 18)',solFig(d){d.innerHTML=fig25a(null,true).s},
 expl:'Aus '+OM.vec('k')+' = '+OM.vec('s')+' + '+OM.vec('a')+' folgt '+OM.vec('s')+' = '+OM.vec('k')+' – '+OM.vec('a')+' = (5 | 16) – (–5 | –2) = (10 | 18). Zeichnerisch: an die Spitze von '+OM.vec('s')+' gehängt, führt '+OM.vec('a')+' genau zur Spitze von '+OM.vec('k')+'.',
 walk:()=>[{t:'Ablesen',html:'<h3>Koordinaten ablesen</h3><p>'+OM.vec('k')+' endet bei (5 | 16), '+OM.vec('a')+' bei (–5 | –2).</p>',fig:handStep([[OM.vec('k')+' = (5 | 16)','Spitze von '+OM.vec('k')],[OM.vec('a')+' = (–5 | –2)','Spitze von '+OM.vec('a')]])},
  {t:'Umformen',html:'<h3>'+OM.vec('s')+' = '+OM.vec('k')+' – '+OM.vec('a')+'</h3><p>Ziehen Sie '+OM.vec('a')+' ab: Das ist dasselbe wie –'+OM.vec('a')+' = (5 | 2) an die Spitze von '+OM.vec('k')+' hängen.</p><button class="btn sec sm" data-replay>Nochmal</button>',
  fig:el=>{const pl=P({W:640,H:300,x0:-7,x1:17,y0:-3,y1:20,l:40,r:16,t:12,b:20});const go=()=>anim(1800,k=>{let s=pl.axes([-5,5,10,15],[5,10,15],'x','y');const A=(x1,y1,x2,y2,c)=>arD(pl.sx(x1),pl.sy(y1),pl.sx(x2),pl.sy(y2),c);
   s+=A(0,0,5,16,NE)+A(0,0,-5,-2,NE)+VL(pl.sx(5)+8,pl.sy(16),'k',NE,13,1)+VL(pl.sx(-5),pl.sy(-2)+20,'a',NE,13,1);if(k>.2){const e=Math.min(1,(k-.2)/.4);s+=A(5,16,5+5*e,16+2*e,AM)+T(pl.sx(7.5)-10,pl.sy(17.5)-8,'–',AM)+VL(pl.sx(7.5),pl.sy(17.5)-8,'a',AM,13,1)}if(k>.65)s+=A(0,0,10,18,CY)+VL(pl.sx(10)+8,pl.sy(18),'s',CY,13,1)+T(pl.sx(10)+24,pl.sy(18),'= (10 | 18)',CY);el.innerHTML=SV('s = k – a',s)});go();return go}}]},
{id:'25b1',label:'b1',type:'input',gk:'AG 4.1*',
 q:'In der nachstehenden Abbildung ist ein bestimmtes Containerschiff modellhaft in der Ansicht von der Seite dargestellt. Die Sicht vom Punkt S auf die Wasseroberfläche ist durch Container eingeschränkt.'+fig25b()+'<b>1)</b> Berechnen Sie die Länge der Strecke BW.',
 fields:[IN('<span class="b6">BW ≈</span>','m',100,'Länge BW')],
 grade:a=>{const v=numP((a.v||[])[0]);if(tol(v,471.5,0.6))return ok('Richtig: BW ≈ 471,5 m.');if(tol(v,39*11/133,0.05))return no('Umgekehrt: tan(α) = 11/133 = 39/BW, also BW = 39 · 133 : 11.');if(tol(v,432.5,0.6))return no('Das wäre WC bis unter C. Gefragt ist BW: dort steht C genau über B.');return no('Noch nicht. Ähnliche Dreiecke: 11 : 133 = 39 : BW.')},
 hints:['Beide Dreiecke haben den Winkel α.','tan(α) = '+fr(11,133)+' = '+fr(39,'BW')+'.'],sol:'BW = '+fr('39 · 133',11)+' ≈ 471,5 m',expl:'Die Sichtlinie von S über C nach W hat überall dieselbe Neigung α. Oben: tan(α) = 11 : 133. Unten: tan(α) = 39 : BW. Gleichsetzen und auflösen.',
 walk:()=>[{t:'Ähnliche Dreiecke',html:'<h3>Gleiche Neigung</h3><p>Oben und unten liegt derselbe Winkel α an der Sichtlinie.</p><button class="btn sec sm" data-replay>Nochmal</button>',
  fig:el=>{const go=()=>anim(1600,k=>{let s=ln(70,250,580,40,NE,2)+ln(70,250,360,250,NE,2)+ln(360,130,360,250,NE,2)+ln(360,130,580,130,NE,1.5,'4 4')+ln(580,40,580,130,NE,2);
   if(k>.15)s+='<path d="M70 250 L360 250 L360 130 Z" fill="rgba(92,225,230,'+(.25*Math.min(1,(k-.15)*3))+')" stroke="'+CY+'" stroke-width="2"/>'+T(200,272,'BW = ?',CY)+T(368,196,'39 m',CY);
   if(k>.55)s+='<path d="M360 130 L580 130 L580 40 Z" fill="rgba(255,181,71,'+(.25*Math.min(1,(k-.55)*3))+')" stroke="'+AM+'" stroke-width="2"/>'+T(470,152,'133 m',AM,{a:'middle'})+T(588,92,'11 m',AM);
   el.innerHTML=SV('Ähnliche Dreiecke',s,290)});go();return go}},
  {t:'Händisch',html:'<h3>Gleichsetzen</h3>'+HANDBTNS,fig:handStep([['tan(α) = 11 : 133','oberes Dreieck'],['tan(α) = 39 : BW','unteres Dreieck'],['BW = 39 · 133 : 11','auflösen'],['BW = 471,5… m','']])},
  {t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['α := arctan(11/133)',''],['NLöse(tan(α) = 39/x, x)','{x = 471.55}']],['Winkel aus dem oberen Dreieck.','x steht für BW.'])}]},
{id:'25c1',label:'c1',type:'input',gk:'AG 2.5*',
 q:'Für Geschwindigkeiten von 10 kn bis 30 kn kann der Treibstoffverbrauch eines bestimmten Containerschiffs in Abhängigkeit von der Geschwindigkeit durch die Funktion f modelliert werden.<div class="formula">f(v) = a · v<sup>3</sup> + b</div>v … Geschwindigkeit in kn<br>f(v) … Treibstoffverbrauch bei der Geschwindigkeit v in kg/sm<br>a, b … reelle Parameter<br>Es gilt:<ul><li>Bei einer Geschwindigkeit von 10 kn beträgt der Treibstoffverbrauch 90 kg/sm.</li><li>Bei einer Geschwindigkeit von 25 kn beträgt der Treibstoffverbrauch 260 kg/sm.</li></ul><b>1)</b> Berechnen Sie die Koeffizienten a und b.',
 fields:[IN('<span class="b6">a ≈</span>','',110,'a'),IN('<span class="b6">b ≈</span>','',110,'b')],
 grade:a=>{const x=numP((a.v||[])[0]),y=numP((a.v||[])[1]);if(tol(x,0.011624,0.00005)&&tol(y,78.376,0.05))return ok('Richtig: a ≈ 0,01162, b ≈ 78,38.');if(tol(x,0.011624,0.00005))return no('a stimmt. b = 90 – a · 1 000.');return no('Noch nicht. Zwei Gleichungen: 1 000a + b = 90 und 15 625a + b = 260.')},
 hints:['f(10) = 90 und f(25) = 260.','Subtrahieren: 14 625 · a = 170.'],sol:'a = '+fr(170,'14 625')+' ≈ 0,01162, b ≈ 78,38',expl:'Zwei Bedingungen, zwei Unbekannte. Die zweite Gleichung minus die erste gibt 14 625 · a = 170. Dann b aus der ersten Gleichung.',
 walk:()=>[{t:'Händisch',html:'<h3>Gleichungssystem</h3>'+HANDBTNS,fig:handStep([['a · 10<sup>3</sup> + b = 90','f(10) = 90'],['a · 25<sup>3</sup> + b = 260','f(25) = 260'],['14 625 · a = 170','zweite minus erste'],['a = 0,01162…','b = 90 – 11,62… = 78,37…']])},
  {t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['f(v) := a*v^3 + b',''],['NLöse({f(10) = 90, f(25) = 260}, {a, b})','{{a = 0.0116, b = 78.38}}']],['Funktion mit Parametern definieren.','Beide Bedingungen gleichzeitig.'])}]},
{id:'25d1',label:'d1',type:'input',gk:'WS 1.3*',pm:'[0 / ½ / 1 P.]',
 q:'Bei jeder Fahrt eines bestimmten Containerschiffs werden sowohl befüllte als auch leere Container transportiert.<br>Die jeweilige Anzahl an befüllten sowie leeren Containern ist für 10 bestimmte Fahrten in der nachstehenden Tabelle angegeben.<table class="tbl"><tr><th>Fahrt</th>'+T25.map(r=>'<td>'+r[0]+'</td>').join('')+'<td>10</td></tr><tr><th>befüllte Container</th>'+T25.map(r=>'<td>'+fmt(r[1]).replace('.',' ')+'</td>').join('')+'<td>c</td></tr><tr><th>leere Container</th>'+T25.map(r=>'<td>'+fmt(r[2]).replace('.',' ')+'</td>').join('')+'<td>d</td></tr></table>Das arithmetische Mittel der Anzahl an befüllten Containern dieser 10 Fahrten zusammen beträgt 7 200.<br>Der Median der Anzahl an leeren Containern dieser 10 Fahrten ist gleich dem Median der Anzahl an leeren Containern der ersten 9 dieser 10 Fahrten.<br><br><b>1)</b> Ermitteln Sie c und d.',
 fields:[IN('<span class="b6">c =</span>','',100,'c'),IN('<span class="b6">d =</span>','',100,'d')],
 grade:a=>{const x=numP((a.v||[])[0]),y=numP((a.v||[])[1]),A=x===7400,B=y===1100;if(A&&B)return ok('Richtig: c = 7 400, d = 1 100.');if(A)return half('c stimmt. Median der ersten 9 leeren: 1 100. Mit 10 Werten wird gemittelt.');if(B)return half('d stimmt. Summe aller 10 befüllten: 72 000.');return no('Noch nicht. c: 10 · 7 200 – Summe der ersten 9.')},
 hints:['Summe der 10 befüllten: 10 · 7 200 = 72 000.','Ordnen Sie die 9 leeren der Größe nach. Bei 10 Werten ist der Median der Mittelwert von 5. und 6. Wert.'],sol:'c = 7 400, d = 1 100',
 expl:'Die ersten 9 befüllten ergeben 64 600, also c = 72 000 – 64 600 = 7 400. Geordnet lauten die 9 leeren 200, 300, 500, 1 000, 1 100, 1 200, 1 200, 1 300, 1 500, Median 1 100. Bei 10 Werten bleibt der Median nur dann 1 100, wenn der 5. und 6. Wert zusammen 2 200 ergeben. Das klappt nur mit d = 1 100.',
 walk:()=>[{t:'c',html:'<h3>Mittelwert rückwärts</h3>'+HANDBTNS,fig:handStep([['Summe = 10 · 7 200 = 72 000','alle 10 Fahrten'],['6 800 + 7 100 + … + 8 000 = 64 600','erste 9 Fahrten'],['c = 72 000 – 64 600 = 7 400','']])},
  {t:'d',html:'<h3>Median festhalten</h3><p>Die Reihe wird um einen Wert länger. Nur wenn d genau in die Mitte fällt, bleibt der Median gleich.</p><button class="btn sec sm" data-replay>Nochmal</button>',
  fig:el=>{const v=[200,300,500,1000,1100,1200,1200,1300,1500];const go=()=>anim(2000,k=>{let s='';const w=58;v.forEach((x,i)=>{const X=30+i*w+(k>.5&&i>=5?w:0);s+='<rect x="'+X+'" y="90" width="50" height="40" rx="6" fill="none" stroke="'+(i===4?CY:NE)+'" stroke-width="2"/>'+T(X+25,116,fmt(x).replace('.',' '),i===4?CY:TX,{a:'middle',fs:12})});
   if(k>.5){const X=30+5*w;s+='<rect x="'+X+'" y="90" width="50" height="40" rx="6" fill="rgba(255,181,71,.18)" stroke="'+AM+'" stroke-width="2"/>'+T(X+25,116,'d',AM,{a:'middle'})+T(30+4.5*w+25,170,'(1 100 + d) : 2 = 1 100',WH,{a:'middle'})+T(30+4.5*w+25,200,'⇒ d = 1 100',AM,{a:'middle'})}else s+=T(30+4*w+25,170,'Median der 9 Werte: 1 100',CY,{a:'middle'});el.innerHTML=SV('Median der leeren Container',s,230)});go();return go}}]}
]});

/* ================= 26 Slackline ================= */
function fig26a(){let s=ln(60,30,60,190,INK,3)+ln(560,30,560,190,INK,3)+ln(60,40,560,40,INK,1,'4 4')+ln(60,40,310,108,INK,2)+ln(310,108,560,40,INK,2)+ln(310,40,310,108,INK,1)+ln(250,124,310,108,INK,1.2)+ln(370,124,310,108,INK,1.2);
 s+='<path d="M290 113 A 22 22 0 0 0 330 113" fill="none" stroke="'+INK+'"/>'+tx(310,136,'β',{it:1,fs:12,a:'middle'})+tx(316,80,'d',{it:1,fs:12})+tx(52,34,'A',{it:1,fs:12,a:'end'})+tx(568,34,'B',{it:1,fs:12})+tx(52,120,'Mast 1',{fs:10,a:'end'})+tx(568,120,'Mast 2',{fs:10})+'<circle cx="60" cy="40" r="3" fill="'+INK+'"/><circle cx="560" cy="40" r="3" fill="'+INK+'"/>';
 return box(620,200,s,'Slackline mit Durchhang d')}
const f26=x=>0.03*x*x+0.4;
function fig26b(){const pl=P({W:420,H:220,x0:-7.6,x1:7.6,y0:-0.3,y1:2.6,l:8,r:8,t:8,b:20});let s=pl.axes([-7,-6,-5,-4,-3,-2,-1,1,2,3,4,5,6,7],[],'x in m','f(x) in m',true);
 s+=ln(pl.sx(-6),pl.sy(0),pl.sx(-6),pl.sy(f26(-6)),INK,3)+ln(pl.sx(6),pl.sy(0),pl.sx(6),pl.sy(2.4),INK,3)+'<path d="'+pl.path(f26,-6,6)+'" fill="none" stroke="'+INK+'" stroke-width="2"/>';
 const m=0.36;s+=ln(pl.sx(3.6),pl.sy(f26(6)+m*(3.6-6)),pl.sx(7.4),pl.sy(f26(6)+m*1.4),INK,1.2)+tx(pl.sx(7.3),pl.sy(f26(6)+m*1.4)-6,'t',{it:1,fs:12});
 const Bx=pl.sx(6),By=pl.sy(f26(6)),dx=pl.sx(7)-Bx,dy=pl.sy(f26(6)+m)-By,L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L,bx=ux,by=uy-1,bl=Math.hypot(bx,by);s+='<path d="M'+Bx+' '+(By-28)+' A 28 28 0 0 1 '+(Bx+28*ux).toFixed(1)+' '+(By+28*uy).toFixed(1)+'" fill="none" stroke="'+INK+'"/>'+tx(Bx+40*bx/bl-4,By+40*by/bl+4,'φ',{it:1,fs:12})+tx(pl.sx(-6)+4,pl.sy(f26(-6))-6,'A',{it:1,fs:12})+tx(pl.sx(6)-16,pl.sy(f26(6))+4,'B',{it:1,fs:12})+tx(pl.sx(-2),pl.sy(f26(-2))+16,'f',{it:1,fs:12})+tx(pl.sx(-6)-4,pl.sy(0.8),'Mast 1',{fs:9,a:'end'})+tx(pl.sx(6)+6,pl.sy(0.8),'Mast 2',{fs:9});
 return box(420,220,s,'Rodeoline als Graph von f')}
const Fpar=['direkt proportionalen','indirekt proportionalen','nicht proportionalen'];
const eqP=s=>{const t=String(s||'').replace(/f\s*[′'’]\s*\(\s*6\s*\)/gi,'m').replace(/[φϕ]/g,'w').replace(/°/g,'*pi/180').replace(/cot\s*\(/gi,'1/tan(').split('=');if(t.length!==2)return null;const L=Ex(t[0],['m','w']),R=Ex(t[1],['m','w']);if(!L||!R)return null;return V=>L(V)-R(V)};
T2.push({nr:26,teil:2,title:'Slackline',intro:'Slacklinen ist eine Sportart, bei der man auf einem Band balanciert.<br>Zwei für diese Sportart geeignete vertikale Masten stehen 12 m voneinander entfernt. Das Band wird an zwei Aufhängungspunkten dieser Masten, A und B, befestigt, die sich auf gleicher Höhe befinden (siehe unten stehende Abbildungen).',items:[
{id:'26a1',label:'a1',type:'lueck',gk:'FA 3.4*',pm:'[0 / ½ / 1 P.]',
 q:'Beim Slacklinen wird ein elastisches Band horizontal über dem Boden befestigt.<br>Theo steht exakt in der Mitte des Bandes, wodurch ein bestimmter Durchhang d entsteht.<br>Die Situation ist in der nachstehenden Abbildung dargestellt.'+fig26a()+'Für die Größe der auftretenden Kraft F (in N) in einem Aufhängungspunkt gilt:<div class="formula">F = '+fr('10 · e · m','4 · d')+'</div>e … horizontale Entfernung der Aufhängungspunkte A und B (in m)<br>m … Körpermasse (in kg)<br>d … Durchhang (in m)<br>Die Funktion d: ℝ<sup>+</sup> → ℝ<sup>+</sup>, m ↦ d(m) bei konstantem F und e sowie die Funktion F: ℝ<sup>+</sup> → ℝ<sup>+</sup>, d ↦ F(d) bei konstantem m und konstantem e beschreiben jeweils einen bestimmten Zusammenhang.<br><br><b>1)</b> Ergänzen Sie die Textlücken im nachstehenden Satz durch Ankreuzen des jeweils zutreffenden Satzteils so, dass eine richtige Aussage entsteht.',
 sentence:'Die Funktion d beschreibt einen {1} Zusammenhang, die Funktion F beschreibt einen {2} Zusammenhang.',g1:Fpar,g2:Fpar,ans:[0,1],
 hints:['Formel nach d umformen: d = '+fr('10 · e · m','4 · F')+'.','d steht bei F im Nenner.'],sol:'① direkt proportionalen &nbsp; ② indirekt proportionalen',
 expl:'d = '+fr('10 · e','4 · F')+' · m: konstanter Faktor mal m, also direkt proportional. F = '+fr('10 · e · m',4)+' · '+fr(1,'d')+': doppelter Durchhang, halbe Kraft. Das ist indirekt proportional.',
 walk:()=>[{t:'Umformen',html:'<h3>Wo steht die Variable?</h3>'+HANDBTNS,fig:handStep([['d(m) = (10 · e : (4 · F)) · m','Konstante mal m'],['→ direkt proportional',''],['F(d) = (10 · e · m : 4) · 1/d','Konstante durch d'],['→ indirekt proportional','']])}]},
{id:'26a2',label:'a2',type:'input',gk:'AG 4.1*',
 q:'Theo hat eine Körpermasse m von m = 80 kg.<br><br><b>2)</b> Ermitteln Sie für β = 160° die Größe der auftretenden Kraft F (in N) in einem Aufhängungspunkt.',
 fields:[IN('<span class="b6">F ≈</span>','N',110,'F')],
 grade:a=>{const v=numP((a.v||[])[0]);if(tol(v,2268.5,1.5))return ok('Richtig: F ≈ 2 268,5 N.');if(tol(v,9600/(4*6*Math.tan(10*Math.PI/180)),2))return no('Im rechtwinkeligen Dreieck liegt 80° an der Spitze, nicht 10°: tan(80°) = 6/d.');if(tol(v,9600/(4*12/Math.tan(80*Math.PI/180)),2))return no('Die halbe Spannweite ist 6 m, nicht 12 m.');return no('Noch nicht. Zuerst d: tan(80°) = 6 : d.')},
 hints:['Halber Winkel: β : 2 = 80°, halbe Spannweite 6 m.','tan(80°) = '+fr(6,'d')+', dann F = '+fr('10 · 12 · 80','4 · d')+'.'],sol:'d = '+fr(6,'tan(80°)')+' ≈ 1,057 m, F ≈ 2 268,5 N',expl:'Die Mittellinie teilt die Situation in zwei rechtwinkelige Dreiecke mit 80° an der Spitze, Gegenkathete 6 m und Ankathete d. Damit d ≈ 1,057 m. Einsetzen mit e = 12 und m = 80.',
 walk:()=>[{t:'Dreieck',html:'<h3>Halbieren</h3><p>Die Senkrechte unter Theo halbiert β und die Spannweite.</p><button class="btn sec sm" data-replay>Nochmal</button>',
  fig:el=>{const go=()=>anim(1600,k=>{let s=ln(60,50,580,50,NE,1.5,'4 4')+ln(60,50,320,150,NE,2)+ln(320,150,580,50,NE,2);if(k>.2)s+='<path d="M320 150 L320 50 L580 50 Z" fill="rgba(92,225,230,.18)" stroke="'+CY+'" stroke-width="2.4"/>'+T(450,38,'6 m',CY,{a:'middle'})+T(300,104,'d',CY,{a:'end'});
   if(k>.55)s+='<path d="M320 122 A 28 28 0 0 0 344 140" fill="none" stroke="'+AM+'" stroke-width="2"/>'+T(350,130,'80°',AM);el.innerHTML=SV('Halbes Dreieck',s,200)});go();return go}},
  {t:'Händisch',html:'<h3>Erst d, dann F</h3>'+HANDBTNS,fig:handStep([['tan(80°) = 6 : d','Gegen- durch Ankathete'],['d = 6 : tan(80°) = 1,057… m',''],['F = 10 · 12 · 80 : (4 · 1,057…)','einsetzen'],['F = 2 268,5… N','']])},
  {t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['d := 6/tan(80°)','1.06'],['10*12*80/(4*d)','2268.55']],['Gradzeichen mit Alt+O.','Kraft in N.'])}]},
{id:'26a3',label:'a3',type:'input',gk:'WS 3.2*',
 q:'Theo versucht mehrfach, das Band zu überqueren. Er schafft die Überquerung jeweils mit der Wahrscheinlichkeit p.<br>Es wird modellhaft angenommen, dass die Versuche voneinander unabhängig sind und die Erfolgswahrscheinlichkeit p bei jedem Versuch gleich hoch ist.<br>Die Wahrscheinlichkeit, dass Theo bei 10 Versuchen mindestens 2-mal das Band erfolgreich überquert, beträgt 99 %.<br><br><b>3)</b> Ermitteln Sie p.',
 fields:[IN('<span class="b6">p ≈</span>','',100,'p')],
 grade:a=>{const v=numP((a.v||[])[0]);if(tol(v,0.5044,0.0015))return ok('Richtig: p ≈ 0,504.');if(tol(v,1-Math.pow(0.01,0.1),0.002))return no('Das ist „mindestens 1-mal“. Bei „mindestens 2-mal“ fehlt noch der Fall „genau 1-mal“.');return no('Noch nicht. 1 – P(X = 0) – P(X = 1) = 0,99 nach p lösen.')},
 hints:['X … Anzahl der erfolgreichen Überquerungen, binomialverteilt mit n = 10.','P(X ≥ 2) = 1 – (1 – p)<sup>10</sup> – 10 · p · (1 – p)<sup>9</sup>.'],sol:'p ≈ 0,504',expl:'Die Gleichung 1 – (1 – p)<sup>10</sup> – 10p(1 – p)<sup>9</sup> = 0,99 lässt sich nur mit Technologie lösen. Die Lösung im Intervall (0; 1) ist p ≈ 0,504.',
 walk:()=>[{t:'Ansatz',html:'<h3>Gegenereignis</h3>'+HANDBTNS,fig:handStep([['P(X ≥ 2) = 1 – P(X = 0) – P(X = 1)','Gegenereignis'],['1 – (1 – p)<sup>10</sup> – 10 · p · (1 – p)<sup>9</sup> = 0,99','Gleichung'],['p = 0,504…','mit Technologie']])},
  {t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['NLöse(1 - (1 - p)^10 - 10*p*(1 - p)^9 = 0.99, p = 0.5)','{p = 0.5044}']],['Startwert 0,5 im sinnvollen Bereich angeben.'])},
  {t:'GeoGebra Grafik',html:'<h3>Schnittpunkt</h3><p>Funktion von p zeichnen und mit y = 0,99 schneiden.</p><button class="btn sec sm" data-replay>Nochmal</button>',
  fig:el=>{const pl=P({W:640,H:300,x0:0,x1:1,y0:0,y1:1.05,l:50,r:16,t:16,b:30}),g=p=>1-Math.pow(1-p,10)-10*p*Math.pow(1-p,9);const go=()=>anim(1600,k=>{let s=pl.axes([0.2,0.4,0.6,0.8,1],[0.2,0.4,0.6,0.8,1],'p','P(X ≥ 2)');s+='<path d="'+pl.path(g,0,Math.max(0.01,k))+'" fill="none" stroke="'+CY+'" stroke-width="3"/>'+'<line x1="'+pl.sx(0)+'" y1="'+pl.sy(0.99)+'" x2="'+pl.sx(1)+'" y2="'+pl.sy(0.99)+'" stroke="'+NE+'" stroke-dasharray="5 4"/>';if(k>.6)s+='<circle cx="'+pl.sx(0.5044)+'" cy="'+pl.sy(0.99)+'" r="7" fill="'+AM+'"/>'+T(pl.sx(0.5044)+10,pl.sy(0.99)+22,'p ≈ 0,504',AM);el.innerHTML=SV('Schnitt mit 0,99',s)});go();return go}}]},
{id:'26b1',label:'b1',type:'input',gk:'AN 1.3*',
 q:'Eine Variante des Slacklinens ist das <i>Rodeolinen</i>, bei dem das Band nicht gespannt ist.<br>Die Funktion f: [–6; 6] → ℝ<sup>+</sup>, x ↦ f(x) gibt modellhaft die Höhe des Bandes über dem Boden an der Stelle x an (x in m, f(x) in m).<br>Der Graph von f ist in der nachstehenden Abbildung dargestellt.'+fig26b()+'Der Mast 2 schließt mit der Tangente t an den Graphen von f im Aufhängungspunkt B den Winkel φ ein.<br><br><b>1)</b> Stellen Sie eine Gleichung auf, die den Zusammenhang zwischen f′(6) und φ beschreibt.',
 fields:[IN('','',280,'Gleichung',{text:1,ph:'mit f′(6) und φ'})],
 grade:a=>{const g=eqP((a.v||[])[0]);if(!g)return no('Die Gleichung kann ich nicht lesen. Schreiben Sie f′(6) oder f\'(6), φ und ein Gleichheitszeichen.');const W=[0.4,0.9,1.2],good=W.every(w=>Math.abs(g({w,m:1/Math.tan(w)}))<1e-6),bad=W.every(w=>Math.abs(g({w,m:Math.tan(w)}))<1e-6);
   if(good&&!W.every(w=>Math.abs(g({w,m:2/Math.tan(w)}))<1e-6))return ok('Richtig: tan(90° – φ) = f′(6), gleichwertig tan(φ) = 1 : f′(6).');if(bad)return no('φ liegt am senkrechten Mast. tan(φ) = f′(6) gälte für den Winkel zur Waagrechten.');return no('Noch nicht. Die Tangente hat zur Waagrechten den Winkel 90° – φ.')},
 hints:['f′(6) ist der Tangens des Steigungswinkels, gemessen von der Waagrechten.','Mast senkrecht, Waagrechte: zusammen 90°.'],sol:'tan(90° – φ) = f′(6) &nbsp; oder &nbsp; tan(φ) = '+fr(1,'f′(6)'),expl:'Die Steigung f′(6) ist tan des Winkels zwischen Tangente und Waagrechter. φ wird aber am senkrechten Mast gemessen, beide Winkel ergänzen sich auf 90°.',
 walk:()=>[{t:'Zwei Winkel',html:'<h3>Waagrecht oder senkrecht?</h3><p>Die Steigung gehört zum Winkel mit der Waagrechten. φ hängt am Mast.</p><button class="btn sec sm" data-replay>Nochmal</button>',
  fig:el=>{const go=()=>anim(1800,k=>{const B=[400,170],m=0.55,a=Math.atan(m);let s=ln(B[0],270,B[0],40,NE,4)+ln(B[0]-260,B[1]+260*m,B[0]+140,B[1]-140*m,CY,2.5)+ln(B[0]-200,B[1],B[0]+140,B[1],NE,1.2,'4 4');
   if(k>.25)s+='<path d="M'+(B[0]+80)+' '+B[1]+' A 80 80 0 0 0 '+(B[0]+80*Math.cos(a))+' '+(B[1]-80*Math.sin(a))+'" fill="none" stroke="'+CY+'" stroke-width="2"/>'+T(B[0]+90,B[1]-14,'90° – φ',CY);
   if(k>.6)s+='<path d="M'+B[0]+' '+(B[1]-60)+' A 60 60 0 0 1 '+(B[0]+60*Math.cos(a))+' '+(B[1]-60*Math.sin(a))+'" fill="none" stroke="'+AM+'" stroke-width="2.4"/>'+T(B[0]+14,B[1]-72,'φ',AM);s+=T(B[0]-8,280,'Mast 2',TX,{a:'end'});el.innerHTML=SV('Winkel an der Tangente',s,300)});go();return go}},
  {t:'Händisch',html:'<h3>Gleichung</h3>'+HANDBTNS,fig:handStep([['f′(6) = tan(Steigungswinkel)','Winkel zur Waagrechten'],['Steigungswinkel = 90° – φ','Mast steht senkrecht'],['tan(90° – φ) = f′(6)','oder tan(φ) = 1 : f′(6)']])}]}
]});

/* ================= 27 Tauchen im Grundlsee ================= */
const v27=t=>-12*t*(t-2);
function fig27(){const pl=P({W:360,H:200,x0:-0.1,x1:2.3,y0:-1,y1:14,l:14,r:10,t:10,b:20});let d='M'+pl.sx(0)+' '+pl.sy(0);for(let i=0;i<=60;i++){const t=1.5*i/60;d+='L'+pl.sx(t).toFixed(1)+' '+pl.sy(v27(t)).toFixed(1)}d+='L'+pl.sx(1.5)+' '+pl.sy(0)+'Z';
 let s='<path d="'+d+'" fill="rgba(31,42,68,.25)"/>'+ln(pl.sx(0),pl.sy(0),pl.sx(2.25),pl.sy(0),INK,1.2)+ln(pl.sx(0),pl.sy(0),pl.sx(0),pl.sy(13.8),INK,1.2)+'<path d="'+pl.path(v27,0,2)+'" fill="none" stroke="'+INK+'" stroke-width="2"/>'+ln(pl.sx(1.5),pl.sy(0),pl.sx(1.5),pl.sy(v27(1.5)),INK,1,'3 3');
 s+=tx(pl.sx(1.5),pl.sy(0)+14,'1,5',{a:'middle',fs:10})+tx(pl.sx(2),pl.sy(0)+14,'2',{a:'middle',fs:10})+tx(pl.sx(0)-4,pl.sy(0)+4,'0',{a:'end',fs:10})+tx(pl.sx(0)+4,pl.sy(13.4),'v(t) in m/min',{fs:9})+tx(pl.sx(2.25),pl.sy(0)-5,'t in min',{fs:9,a:'end'})+tx(pl.sx(1.62),pl.sy(10.6),'v',{it:1,fs:12});return box(360,200,s,'Graph von v mit grauer Fläche von 0 bis 1,5')}
T2.push({nr:27,teil:2,title:'Tauchen im Grundlsee',intro:'Mia und Laurin machen Urlaub am Grundlsee, um im See zu tauchen.',items:[
{id:'27a1',label:'a1',type:'input',gk:'FA 2.2*',
 q:'Der auf eine Taucherin bzw. einen Taucher einwirkende Gesamtdruck ist die Summe des Luftdrucks an der Wasseroberfläche und des Wasserdrucks.<br>Mia macht einen Tauchgang. Der dabei auf Mia einwirkende Gesamtdruck in Abhängigkeit von der Tauchtiefe d wird modellhaft durch die lineare Funktion p beschrieben.<br>d … Tauchtiefe in m<br>p(d) … Gesamtdruck bei der Tauchtiefe d in Millibar (mbar)<br>Es gilt:<ul><li>Der auf Mia einwirkende Gesamtdruck nimmt pro Meter Tauchtiefe um 98 mbar zu.</li><li>Der Luftdruck an der Wasseroberfläche des Grundlsees beträgt 930 mbar.</li></ul><b>1)</b> Stellen Sie eine Funktionsgleichung von p auf.',
 fields:[IN('<span class="b6">p(d) =</span>','',220,'Term für p(d)',{text:1,ph:'mit d'})],
 grade:a=>{const f=Ex((a.v||[])[0],['d']);if(!f)return no('Den Term kann ich nicht lesen.');const T=[{d:0},{d:3},{d:10}];if(T.every(V=>Math.abs(f(V)-(98*V.d+930))<1e-6))return ok('Richtig: p(d) = 98 · d + 930.');if(T.every(V=>Math.abs(f(V)-98*V.d)<1e-6))return no('Der Luftdruck an der Oberfläche fehlt: p(0) = 930.');if(T.every(V=>Math.abs(f(V)-(930*V.d+98))<1e-6))return no('k und d vertauscht: Die Zunahme pro Meter ist die Steigung.');return no('Noch nicht. Steigung 98, Startwert 930.')},
 hints:['Zunahme pro Meter = Steigung.','An der Oberfläche (d = 0) herrscht nur der Luftdruck.'],sol:'p(d) = 98 · d + 930',expl:'Pro Meter kommen 98 mbar dazu, das ist die Steigung. Bei d = 0 wirkt nur der Luftdruck von 930 mbar, das ist der Achsenabschnitt.',
 walk:()=>[{t:'Händisch',html:'<h3>k und d ablesen</h3>'+HANDBTNS,fig:handStep([['k = 98','+98 mbar pro Meter'],['p(0) = 930','Luftdruck an der Oberfläche'],['p(d) = 98 · d + 930','']])}]},
{id:'27b1',label:'b1',type:'open',gk:'AN 4.3*',rows:3,ph:'z. B. Der Flächeninhalt entspricht …',
 q:'Laurin macht einen Tauchgang und taucht dabei schräg nach unten. Seine Geschwindigkeit in vertikaler Richtung beim Abtauchen wird dabei modellhaft durch die quadratische Funktion v: [0; 2] → ℝ beschrieben.<br>Dabei gilt: v(t) = c · t · (t – 2) mit c ∈ ℝ\\{0}<br>t … Zeit ab Beginn des Abtauchens in min<br>v(t) … Geschwindigkeit in vertikaler Richtung zum Zeitpunkt t in m/min<br>Der Graph von v ist in der nachstehenden Abbildung dargestellt.'+fig27()+'<b>1)</b> Interpretieren Sie den Flächeninhalt des in der obigen Abbildung grau markierten Bereichs im gegebenen Sachzusammenhang.',
 rub:{min:8,need:2,crit:[{t:'Tauchtiefe bzw. in vertikaler Richtung zurückgelegter Weg',any:[/tauchtiefe|tiefe|vertikal\w*\s*(richtung\s*)?(zurückgelegt|weg|strecke)|(zurückgelegt|weg|strecke)\w*\s*(in\s*)?vertikal|abgetaucht|gesunken|nach\s*unten/i]},{t:'nach 1,5 Minuten (ab Beginn)',any:[/1[,.]5\s*(min|minuten)|ersten\s*1[,.]5|eineinhalb|anderthalb|90\s*s/i]}],
  flags:[{re:/(länge\s*des\s*(zurückgelegten\s*)?weg|gesamte\s*strecke|geschwommen)(?![^.]*vertikal)/i,msg:'Achtung: Laurin taucht schräg. v beschreibt nur die vertikale Richtung, die Fläche ist also nicht die Länge seines Weges.'}]},
 hints:['Fläche unter einer Geschwindigkeit = zurückgelegter Weg.','Hier nur in vertikaler Richtung.'],sol:'Der Flächeninhalt entspricht der Tauchtiefe, die Laurin 1,5 Minuten nach Beginn des Abtauchens erreicht hat (dem in vertikaler Richtung zurückgelegten Weg).',expl:'Das Integral der Geschwindigkeit über die Zeit ist der Weg. v ist die vertikale Geschwindigkeit, also ergibt die Fläche den Höhenunterschied, die Tauchtiefe. „Länge des zurückgelegten Weges“ zählt nicht, weil Laurin schräg taucht.',
 walk:()=>[{t:'Einheiten',html:'<h3>m/min mal min</h3><p>Höhe in m/min, Breite in min: Die Fläche hat die Einheit m.</p><button class="btn sec sm" data-replay>Nochmal</button>',
  fig:el=>{const pl=P({W:640,H:300,x0:-0.1,x1:2.2,y0:-1,y1:14,l:50,r:16,t:16,b:30});const go=()=>anim(1800,k=>{let s=pl.axes([0.5,1,1.5,2],[4,8,12],'t in min','v in m/min')+'<path d="'+pl.path(v27,0,2)+'" fill="none" stroke="'+CY+'" stroke-width="3"/>';s+='<path d="'+pl.area(v27,0,Math.max(0.01,1.5*k))+'" fill="rgba(255,181,71,.3)"/>';if(k>.9)s+=T(pl.sx(0.75),pl.sy(4),'Tauchtiefe in m',AM,{a:'middle'});el.innerHTML=SV('Fläche unter v',s)});go();return go}}]},
{id:'27b2',label:'b2',type:'input',gk:'AN 4.2*',
 q:'Laurin erreicht 2 min nach Beginn des Abtauchens eine Tauchtiefe von 16 m.<br><br><b>2)</b> Ermitteln Sie c.',
 fields:[IN('<span class="b6">c =</span>','',90,'c')],
 grade:a=>{const v=numP((a.v||[])[0]);if(tol(v,-12,1e-6))return ok('Richtig: c = –12.');if(tol(v,12,1e-6))return no('Das Vorzeichen stimmt nicht. t · (t – 2) ist auf (0; 2) negativ.');return no('Noch nicht. ∫₀² c · t · (t – 2) dt = 16.')},
 hints:['∫<sub>0</sub><sup>2</sup> v(t) dt = 16.','∫<sub>0</sub><sup>2</sup> t · (t – 2) dt = –'+fr(4,3)+'.'],sol:'c = –12',expl:'∫<sub>0</sub><sup>2</sup> (t<sup>2</sup> – 2t) dt = '+fr(8,3)+' – 4 = –'+fr(4,3)+'. Also c · (–'+fr(4,3)+') = 16, c = –12.',
 walk:()=>[{t:'Händisch',html:'<h3>Integral = 16</h3>'+HANDBTNS,fig:handStep([['∫<sub>0</sub><sup>2</sup> c · (t<sup>2</sup> – 2t) dt = 16','Tauchtiefe nach 2 min'],['c · [t<sup>3</sup>/3 – t<sup>2</sup>]<sub>0</sub><sup>2</sup> = c · (8/3 – 4)',''],['c · (–4/3) = 16','c = –12']])},
  {t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['v(t) := c*t*(t - 2)',''],['Löse(Integral(v(t), t, 0, 2) = 16, c)','{c = -12}']],['c als Parameter stehen lassen.','Integral gleich 16 setzen.'])}]},
{id:'27b3',label:'b3',type:'input',gk:'AG 2.3*',
 q:'<b>3)</b> Ermitteln Sie dasjenige Zeitintervall, in dem Laurins Geschwindigkeit in vertikaler Richtung mindestens 9 m/min beträgt.',
 fields:[IN('<span class="b6">[</span>','<span class="b6">;</span>',70,'linke Grenze'),IN('','<span class="b6">] min</span>',70,'rechte Grenze')],
 grade:a=>{const x=numP((a.v||[])[0]),y=numP((a.v||[])[1]);if(tol(x,0.5,0.01)&&tol(y,1.5,0.01))return ok('Richtig: [0,5; 1,5].');return no('Noch nicht. –12t(t – 2) = 9 lösen.')},
 hints:['Mit c = –12: v(t) = –12t(t – 2).','v(t) = 9 hat zwei Lösungen. Dazwischen ist v größer.'],sol:'[0,5; 1,5]',expl:'–12t<sup>2</sup> + 24t = 9 ⇒ t<sup>2</sup> – 2t + 0,75 = 0 ⇒ t = 0,5 oder t = 1,5. Die Parabel ist nach unten offen, dazwischen liegt v über 9.',
 walk:()=>[{t:'Händisch',html:'<h3>Quadratische Gleichung</h3>'+HANDBTNS,fig:handStep([['–12t<sup>2</sup> + 24t = 9','v(t) = 9'],['t<sup>2</sup> – 2t + 0,75 = 0','durch –12'],['t = 1 ± √(1 – 0,75) = 1 ± 0,5','kleine Lösungsformel'],['t ∈ [0,5; 1,5]','dazwischen v ≥ 9']])},
  {t:'GeoGebra Grafik',html:'<h3>Graph und Gerade</h3><button class="btn sec sm" data-replay>Nochmal</button>',
  fig:el=>{const pl=P({W:640,H:300,x0:-0.1,x1:2.2,y0:-1,y1:14,l:50,r:16,t:16,b:30});const go=()=>anim(1600,k=>{let s=pl.axes([0.5,1,1.5,2],[3,6,9,12],'t','v(t)')+'<path d="'+pl.path(v27,0,2)+'" fill="none" stroke="'+CY+'" stroke-width="3"/><line x1="'+pl.sx(0)+'" y1="'+pl.sy(9)+'" x2="'+pl.sx(2.1)+'" y2="'+pl.sy(9)+'" stroke="'+NE+'" stroke-dasharray="5 4"/>';if(k>.4)s+='<line x1="'+pl.sx(0.5)+'" y1="'+pl.sy(0)+'" x2="'+pl.sx(1.5)+'" y2="'+pl.sy(0)+'" stroke="'+AM+'" stroke-width="6"/>'+[0.5,1.5].map(t=>'<circle cx="'+pl.sx(t)+'" cy="'+pl.sy(9)+'" r="6" fill="'+AM+'"/>').join('')+T(pl.sx(1),pl.sy(0)-12,'[0,5; 1,5]',AM,{a:'middle'});el.innerHTML=SV('v größer gleich 9',s)});go();return go}}]}
]});

/* ================= 28 Hausdach ================= */
const f28=t=>719*t*Math.exp(-t/1.4);
function fig28a(){const pl=P({W:380,H:240,x0:-0.3,x1:6.3,y0:-15,y1:470,l:34,r:10,t:10,b:20});let s='';for(let y=50;y<=450;y+=50)s+=ln(pl.sx(0)-3,pl.sy(y),pl.sx(0),pl.sy(y),INK,1)+tx(pl.sx(0)-5,pl.sy(y)+3,y,{a:'end',fs:8});for(let t=1;t<=6;t++)s+=ln(pl.sx(t),pl.sy(0),pl.sx(t),pl.sy(0)+3,INK,1)+tx(pl.sx(t),pl.sy(0)+13,t,{a:'middle',fs:9});
 s+=ln(pl.sx(0),pl.sy(0),pl.sx(6.2),pl.sy(0),INK,1.2)+ln(pl.sx(0),pl.sy(0),pl.sx(0),pl.sy(465),INK,1.2)+'<path d="'+pl.path(f28,0,6)+'" fill="none" stroke="'+INK+'" stroke-width="2"/>'+tx(pl.sx(3.3),pl.sy(f28(3.3))-8,'f',{it:1,fs:12})+tx(pl.sx(0)+5,pl.sy(460),'f(t) in L/h',{fs:9})+tx(pl.sx(6.2),pl.sy(0)-5,'t in h',{fs:9,a:'end'});return box(380,240,s,'Graph der Änderungsrate f')}
function fig28b(){const O=[300,120],ex=[-0.55,0.38],ey=[1,0],ez=[0,-1],S=26,p=(x,y,z)=>[O[0]+S*(x*ex[0]+y*ey[0]+z*ez[0])/ (x||y||z?1:1),O[1]+S*(x*ex[1]+y*ey[1]+z*ez[1])];const L=(a,b,c,w,da)=>{const P1=p(...a),P2=p(...b);return ln(P1[0].toFixed(1),P1[1].toFixed(1),P2[0].toFixed(1),P2[1].toFixed(1),c||INK,w||1.4,da)};
 const sc=(x,y,z)=>[x/1.6,y/1.6*0.85,z/1.6];let s='';const q=(x,y,z)=>sc(x,y,z);
 s+=L(q(0,0,0),q(9,0,0),INK,1)+L(q(0,0,0),q(0,17,0),INK,1)+L(q(0,0,0),q(0,0,7),INK,1);
 s+=L(q(5,0,0),q(5,12,0))+L(q(5,12,0),q(-5,12,0),INK,1.4,'4 3')+L(q(5,0,0),q(0,0,3))+L(q(0,0,3),q(0,12,3))+L(q(5,12,0),q(0,12,3),PEN,2.4)+L(q(0,12,3),q(-5,12,0))+L(q(-5,0,0),q(0,0,3),INK,1,'3 3')+L(q(-5,0,0),q(-5,12,0),INK,1,'3 3');
 s+=L(q(8.3,12,-5),q(-4.3,12,7.6),INK,1.2);const lab=(v,t,dx,dy,o)=>{const P1=p(...q(...v));return tx(P1[0]+(dx||0),P1[1]+(dy||0),t,o||{it:1,fs:12})};
 s+=lab([9,0,0],'x in m',-6,12,{fs:10})+lab([0,17,0],'y in m',-30,-6,{fs:10})+lab([0,0,7],'z in m',6,0,{fs:10})+lab([0,0,0],'O',-12,-4)+lab([5,12,0],'A',-14,10)+lab([0,12,3],'B',6,-6)+lab([-4.3,12,7.6],'e',6,0)+lab([5,6,0],'12 m',-30,14,{fs:10})+lab([5,12,0],'5 m',20,16,{fs:10})+lab([0,12,1.5],'3 m',6,4,{fs:10});
 return box(560,300,s,'Hausdach mit Dachkante AB')}
const vecIn=(lab,id)=>[IN('<span class="b6">'+lab+' (</span>','',56,id+'1'),IN('<span class="b6">|</span>','',56,id+'2'),IN('<span class="b6">|</span>','<span class="b6">)</span>',56,id+'3')];
T2.push({nr:28,teil:2,title:'Hausdach',intro:'',items:[
{id:'28a1',label:'a1',type:'open',gk:'AN 4.3*',rows:3,ph:'z. B. Mit dem Ausdruck kann man …',
 q:'Eine Regenwassertonne fängt das von einem Hausdach herabfließende Regenwasser auf.<br>Ab Beginn eines mehrstündigen Regens kann die momentane Änderungsrate der Wassermenge in der Regenwassertonne modellhaft durch die Funktion f: [0; 6] → ℝ<sub>0</sub><sup>+</sup>, t ↦ f(t) beschrieben werden (t seit Beginn des Regens in h, f(t) in L/h). Zu Beginn des Regens sind bereits 400 L Wasser in der Regenwassertonne.<br><br><b>1)</b> Interpretieren Sie 400 + ∫<sub>0</sub><sup>6</sup> f(t) dt im gegebenen Sachzusammenhang unter Angabe der zugehörigen Einheit.',
 rub:{min:8,need:3,crit:[{t:'gesamte Wassermenge in der Tonne',any:[/(wasser\s*menge|wasser|menge|inhalt)[^.]*(tonne|regenwassertonne|insgesamt|gesamt)|(tonne)[^.]*(wasser|menge)/i]},{t:'nach 6 Stunden',any:[/6\s*(h\b|stunden)|sechs\s*stunden/i]},{t:'Einheit L',any:[/\bl\b|liter/i]}],
  flags:[{re:/(zugeflossen|dazugekommen|hinzugekommen)(?![^.]*(insgesamt|gesamt|400))/i,msg:'Mit den 400 L ist es die gesamte Menge in der Tonne, nicht nur das neu zugeflossene Wasser.'},{re:/l\s*\/\s*h/i,msg:'Die Einheit des Ausdrucks ist L, nicht L/h.'}]},
 hints:['∫ f(t) dt ist das in 6 Stunden zugeflossene Wasser.','Die 400 L waren schon vorher drin.'],sol:'Der Ausdruck gibt die gesamte Wassermenge in L an, die sich 6 Stunden nach Beginn des Regens in der Regenwassertonne befindet.',expl:'Das Integral der Änderungsrate über [0; 6] ist die in 6 h zugeflossene Menge in Litern. Dazu kommt der Anfangsbestand von 400 L.',
 walk:()=>[{t:'Bausteine',html:'<h3>Bestand + Zufluss</h3>'+HANDBTNS,fig:handStep([['400','Anfangsbestand in L'],['∫<sub>0</sub><sup>6</sup> f(t) dt','Zufluss in den ersten 6 h, in L'],['400 + ∫<sub>0</sub><sup>6</sup> f(t) dt','Wassermenge nach 6 h, in L']])}]},
{id:'28a2',label:'a2',type:'mc',gk:'AN 3.3*',
 q:'Der Graph der Funktion f ist in der nachstehenden Abbildung dargestellt. Die Funktion f hat bei t<sub>1</sub> = 1,4 eine lokale Maximumstelle und bei t<sub>2</sub> = 2,9 eine Wendestelle.'+fig28a()+'Die Funktion F: [0; 6] → ℝ<sub>0</sub><sup>+</sup>, t ↦ F(t) mit F(0) = 400 ist eine Stammfunktion von f (t in h, F(t) in L).<br><br><b>2)</b> Kreuzen Sie die beiden zutreffenden Aussagen an.',
 opts:['F ist streng monoton steigend.','F hat bei t<sub>1</sub> = 1,4 den Funktionswert 370.','Der Graph von F ändert bei t<sub>1</sub> = 1,4 das Krümmungsverhalten.','Der Graph von F hat bei t<sub>1</sub> = 1,4 eine horizontale Tangente.','F hat bei t<sub>2</sub> = 2,9 eine lokale Maximumstelle.'],right:[0,2],
 hints:['F′ = f. Wo ist f positiv?','Ein Extremum von F′ ist eine Wendestelle von F.'],sol:'F ist streng monoton steigend; F wechselt bei 1,4 das Krümmungsverhalten.',
 expl:'f ist auf (0; 6] positiv, also steigt F streng. Bei 1,4 hat F′ = f ein Maximum, dort hat F eine Wendestelle. 370 ist der Wert von f, nicht von F. Eine horizontale Tangente bräuchte f(1,4) = 0. Bei 2,9 wendet f, F hat dort kein Extremum.',
 walk:()=>[{t:'NEW-Kette',html:'<h3>f ist F′</h3><p>Nullstelle – Extremstelle – Wendestelle: Was f macht, macht F eine Ableitung höher.</p>',fig:handStep([['f(t) &gt; 0','F streng monoton steigend'],['f hat Maximum bei 1,4','F hat Wendestelle bei 1,4'],['f(1,4) ≈ 370 ≠ 0','keine waagrechte Tangente von F']])}]},
{id:'28b1',label:'b1',type:'input',gk:'AG 3.4*',
 q:'In der nachstehenden Abbildung ist ein Hausdach modellhaft in einem kartesischen Koordinatensystem dargestellt. Das Dach wird durch Dachkanten begrenzt.'+fig28b()+'Die Dachkante AB liegt auf der Geraden e.<br>Der Punkt A liegt in der xy-Ebene, der Punkt B liegt in der yz-Ebene.<br><br><b>1)</b> Geben Sie eine Parameterdarstellung von e an.',
 fields:[...vecIn('e: X =','p'),...vecIn('+ r ·','v')],
 grade:a=>{const v=(a.v||[]).map(numP);if(v.some(isNaN))return no('Bitte alle sechs Koordinaten eintragen.');const P0=v.slice(0,3),D=v.slice(3);const cr=[D[1]*-3-D[2]*0,D[2]*5-D[0]*-3,D[0]*0-D[1]*5],par=cr.every(c=>Math.abs(c)<1e-9)&&D.some(c=>c),w=[P0[0]-0,P0[1]-12,P0[2]-3],on=[w[1]*-3-w[2]*0,w[2]*5-w[0]*-3,w[0]*0-w[1]*5].every(c=>Math.abs(c)<1e-9);
   if(par&&on)return ok('Richtig: e: X = (0 | 12 | 3) + r · (5 | 0 | –3) oder gleichwertig.');if(par)return no('Die Richtung stimmt. Der Punkt liegt nicht auf e: A = (5 | 12 | 0) oder B = (0 | 12 | 3).');if(on)return no('Der Punkt stimmt. Richtung: '+OM.vec('AB')+' = B – A.');return no('Noch nicht. A = (5 | 12 | 0), B = (0 | 12 | 3).')},
 hints:['A liegt in der xy-Ebene: z = 0. B liegt in der yz-Ebene: x = 0.','A = (5 | 12 | 0), B = (0 | 12 | 3).'],sol:'e: X = (0 | 12 | 3) + r · (5 | 0 | –3) mit r ∈ ℝ',expl:'Aus den Maßen: A = (5 | 12 | 0) und B = (0 | 12 | 3). Richtungsvektor '+OM.vec('BA')+' = (5 | 0 | –3), Aufpunkt B. Jede andere Darstellung mit Punkt auf e und parallelem Richtungsvektor ist auch richtig.',
 walk:()=>[{t:'Punkte ablesen',html:'<h3>A und B</h3>'+HANDBTNS,fig:handStep([['A = (5 | 12 | 0)','xy-Ebene, 5 m und 12 m'],['B = (0 | 12 | 3)','yz-Ebene, 3 m hoch'],['B – A = (–5 | 0 | 3)','Richtung, auch (5 | 0 | –3)'],['e: X = (0 | 12 | 3) + r · (5 | 0 | –3)','']])}]},
{id:'28b2',label:'b2',type:'lueck',gk:'AG 3.4*',pm:'[0 / ½ / 1 P.]',
 q:'Zwei andere Dachkanten liegen auf den Geraden g und h. Es gilt:<div class="formula">g: X = '+cv(5,0,0)+' + s · '+cv('–5',0,3)+' &nbsp; und &nbsp; h: X = '+cv('–5',12,0)+' + t · '+cv(0,1,0)+' &nbsp; mit s, t ∈ ℝ</div><b>2)</b> Ergänzen Sie die Textlücken im nachstehenden Satz durch Ankreuzen des jeweils zutreffenden Satzteils so, dass eine richtige Aussage entsteht.',
 sentence:'Die beiden Geraden sind {1} und {2}.',g1:['zueinander parallel','schneidend','zueinander windschief'],g2:['g verläuft parallel zur x-Achse','h verläuft parallel zur y-Achse','h verläuft durch den Punkt (0 | 0 | 3)'],ans:[2,1],
 hints:['Richtungsvektoren vergleichen: kein Vielfaches.','Schnitt: z-Koordinate von h ist immer 0.'],sol:'① zueinander windschief &nbsp; ② h verläuft parallel zur y-Achse',
 expl:'Die Richtungen (–5 | 0 | 3) und (0 | 1 | 0) sind nicht parallel. Für einen Schnittpunkt müsste 3s = 0 gelten, also s = 0 und x = 5, h hat aber immer x = –5. Kein Schnittpunkt, nicht parallel: windschief. h hat die Richtung (0 | 1 | 0), also parallel zur y-Achse.',
 walk:()=>[{t:'Händisch',html:'<h3>Lagebeziehung</h3>'+HANDBTNS,fig:handStep([['(–5 | 0 | 3) ≠ k · (0 | 1 | 0)','nicht parallel'],['z: 3s = 0 ⇒ s = 0','h hat immer z = 0'],['x: 5 – 5s = 5 ≠ –5','Widerspruch'],['→ windschief; h ∥ y-Achse','Richtung (0 | 1 | 0)']])}]}
]});

window.T2_2024_09=T2;
window.TERMDATA=window.TERMDATA||{};
window.TERMDATA['2024-09']={id:'2024-09',date:'18.09.2024',kind:'Nebentermin',tasks:[].concat(window.T1_2024_09.map(t=>Object.assign(t,{teil:1})),T2)};
})();
/* Maturatrainer · Erklärungen mit animierter Abbildung, Teil 1, Nebentermin 18.09.2024 (OpenMath). Aufbau wie n3.js. */
(function(){
const {cv}=PK,vec=OM.vec,B=VZ.board,fr=OM.fr,INK='#1F2A44',PEN='#1F4FBF',HI='#B4532A',GR='rgba(31,42,68,.38)';
const HM=K=>x=>{let i=0;while(i<K.length-2&&x>K[i+1][0])i++;const [x0,y0,m0]=K[i],[x1,y1,m1]=K[i+1],h=x1-x0,t=(x-x0)/h,t2=t*t,t3=t2*t;return (2*t3-3*t2+1)*y0+(t3-2*t2+t)*h*m0+(-2*t3+3*t2)*y1+(t3-t2)*h*m1};
const E7=x=>0.6777143*x-0.0007771*x*x,K7=HM([[0,20,0.45],[100,60,0.3],[250,90,0.6777143-2*0.0007771*250],[335,E7(335),1],[350,E7(335)+15,1]]);
const f14=x=>-0.13*(x+4.2)*(x+2.2)*(x-2.2),f15=x=>-0.5*x*x+2*x;
const f16=HM([[0,0.4,5],[0.8,2.25,0],[3.2,-1.5,0],[5.1,0.4,0],[7.3,-2,0],[7.6,-1.98,0.1]]),g16=HM([[0,-0.5,-0.4],[0.8,-0.62,0],[2.3,-0.05,0],[4.3,-2.6,0],[6.0,-0.75,0],[6.9,-2.2,0],[7.6,-0.6,4]]);
const TG=(V,f,x,h,c)=>{const m=(f(x+1e-4)-f(x-1e-4))/2e-4;V.line(x-h,f(x)-m*h,x+h,f(x)+m*h,{c,w:3});V.pt(x,f(x),{c,r:3.5})};
const g18=HM([[2,5.25,-0.1],[5,3.3,0],[6,5.1,3.6]]);
const E={
A1:{viz:h=>B(h,{W:440,H:110,x0:-5.5,x1:5.5,y0:0,y1:2,l:10,r:10,t:6,b:6,label:'Zahlengerade',init:V=>{V.line(-5.3,1,5.3,1,{an:'',w:1.4,c:GR});[-4,-2,0,2,4].forEach(x=>V.text(x,1,String(x).replace('-','–'),{a:'middle',dy:16,fs:11,an:''}))}}),steps:[
 {t:'Beispiel',x:'a = 2, b = 5. Dann a – b = –3 und b – a = 3.',a:V=>{V.pt(-3,1,{c:HI,lab:'a – b',dy:-10,a:'middle',dx:0});V.pt(3,1,{c:PEN,lab:'b – a',dy:-10,a:'middle',dx:0})}},
 {t:'Lücke ①',x:'a – b ist immer negativ und ganz: rational, aber nicht natürlich.'},
 {t:'Lücke ②',x:'b – a ist immer positiv und ganz: eine natürliche Zahl.'}]},
A2:{steps:[{t:'Formel',m:'V = '+fr(4,3)+' · π · r<sup>3</sup>'},{t:'Doppelter Radius',m:''+fr(4,3)+' · π · (2r)<sup>3</sup> = 2<sup>3</sup> · '+fr(4,3)+' · π · r<sup>3</sup> = 8 · V',x:'Der Radius steht hoch 3, also k = 8.'}]},
A3:{steps:[{t:'Schüler/innen',m:'U + O'},{t:'mindestens das 5-Fache',m:'U + O ≥ 5 · B',x:'„Mindestens so groß wie“ schließt Gleichheit mit ein.'}]},
A4:{steps:[{t:'Normal = Skalarprodukt 0',m:vec('a')+' · '+vec('n')+' = 0, &nbsp; '+vec('b')+' · '+vec('n')+' = 0'},{t:'Ausgeschrieben',m:'a<sub>1</sub>n<sub>1</sub> + a<sub>2</sub>n<sub>2</sub> + a<sub>3</sub>n<sub>3</sub> = 0'},{t:'Summe',m:'('+vec('a')+' + '+vec('b')+') · '+vec('n')+' = 0 + 0 = 0',x:'Das Skalarprodukt verteilt sich auf die Summe.'}]},
A5:{viz:h=>B(h,{W:420,H:260,x0:-1,x1:8,y0:-1.5,y1:6.5,label:'Rechts abbiegen',init:V=>{V.axes([1,2,3,4,5,6,7],[-1,1,2,3,4],'x','y');V.arrow(1,1,4,3,{c:INK,an:''});V.pt(1,1,{lab:'A',it:1,an:''});V.text(4,3,'B',{it:1,dx:6,dy:-6,an:''})}}),steps:[
 {t:'Richtung AB',m:vec('AB')+' = (3 | 2)',a:V=>{V.line(1,1,4,1,{c:PEN,d:'4 3'});V.line(4,1,4,3,{c:PEN,d:'4 3'});V.text(2.5,1,'3',{dy:14,c:PEN});V.text(4,2,'2',{dx:6,c:PEN})}},
 {t:'Normal dazu',m:'(2 | –3) oder (–2 | 3)',x:'Koordinaten tauschen, ein Vorzeichen wechseln.',a:V=>{V.arrow(4,3,6,0,{c:HI});V.arrow(4,3,2,6,{c:GR})}},
 {t:'Nach rechts',x:'Wer in Richtung (3 | 2) geht und rechts abbiegt, geht nach rechts unten: '+vec('a')+' = (2 | –3).'}]},
A6:{viz:h=>B(h,{W:300,H:280,x0:-1.4,x1:1.4,y0:-1.3,y1:1.3,l:10,r:10,t:10,b:10,label:'Einheitskreis',init:V=>{V.axes([],[],'cos','sin');V.circ(0,0,1,{an:''})}}),steps:[
 {t:'Gerade y = x',x:'sin(α) ≥ cos(α): Der Punkt am Einheitskreis liegt auf oder über der Geraden y = x.',a:V=>V.line(-1.25,-1.25,1.25,1.25,{c:GR,d:'5 4'})},
 {t:'Schnittpunkte',x:'Die Gerade schneidet den Kreis bei 45° und 225°.',a:V=>{V.pt(Math.SQRT1_2,Math.SQRT1_2,{c:PEN,lab:'45°'});V.pt(-Math.SQRT1_2,-Math.SQRT1_2,{c:PEN,lab:'225°',dy:16})}},
 {t:'Bogen darüber',m:'α ∈ [45°; 225°]',a:V=>V.arc(0,0,1,45,225,{c:HI,w:5})}]},
A7:{viz:h=>B(h,{W:440,H:290,x0:0,x1:360,y0:0,y1:160,l:34,b:24,label:'Kosten und Erlös',init:V=>{V.axes([50,100,150,200,250,300,350],[25,50,75,100,125,150]);V.path(E7,0,350,{an:''});V.path(K7,0,350,{an:''});V.text(222,E7(222),'E',{it:1,dy:-8,an:''});V.text(290,K7(290),'K',{it:1,dy:16,an:''})}}),steps:[
 {t:'Gewinnzone',x:'Gewinn gibt es dort, wo E über K liegt. Erster Schnittpunkt: x₁ ≈ 100.',a:V=>{V.pt(100,60,{c:HI,lab:'x₁ ≈ 100',dy:18,dx:4})}},
 {t:'Größter Abstand',x:'Der Gewinn E – K ist der senkrechte Abstand. Am größten bei x₂ ≈ 250.',a:V=>{[150,200,250,300].forEach(x=>V.line(x,K7(x),x,E7(x),{c:x===250?PEN:GR,w:x===250?4:2}));V.text(250,E7(250),'x₂ ≈ 250',{c:PEN,dy:-10,a:'middle'})}}]},
A8:{steps:[{t:'Steigung',m:'k = '+fr('2a – a','3a – a')+' = '+fr(1,2)},{t:'Achsenabschnitt',m:'a = '+fr(1,2)+' · a + d &nbsp;⇒&nbsp; d = '+fr('a',2)}]},
A9:{steps:[{t:'Differenz',m:'V(t + 1) – V(t)',x:'Änderung der Wassermenge innerhalb einer Minute.'},{t:'Vorzeichen',m:'= –10 L',x:'Pro Minute verringert sich die Wassermenge um 10 L.'}]},
A10:{steps:[{t:'Faktor',m:'a<sup>20</sup> = '+fr('9,1','14,6')+' &nbsp;⇒&nbsp; a ≈ 0,97663'},{t:'Halbieren',m:'a<sup>T</sup> = 0,5 &nbsp;⇒&nbsp; T = '+fr('ln(0,5)','ln(a)')+' ≈ 29,3 °C'}]},
A11:{viz:h=>B(h,{W:420,H:240,x0:0,x1:8,y0:0,y1:45,label:'Messwerte',init:V=>{V.axes([1,2,3,4,5,6,7],[10,20,30,40],'cm','%');[[2,38.94],[5,9.46],[7,3.69]].forEach(p=>V.pt(p[0],p[1],{an:''}))}}),steps:[
 {t:'2 bis 5 cm',m:'∛(9,46 : 38,94) ≈ 0,624',a:V=>V.path(x=>38.94*Math.pow(0.6243,x-2),2,5,{c:PEN})},
 {t:'5 bis 7 cm',m:'√(3,69 : 9,46) ≈ 0,625',a:V=>V.path(x=>9.46*Math.pow(0.6246,x-5),5,7,{c:HI})},
 {t:'Gleicher Faktor',x:'Pro cm bleiben in beiden Abschnitten rund 62 % übrig. Gleicher Faktor bei gleichem Schritt: exponentiell.'}]},
A12:{steps:[{t:'Periode',m:'sin(b · x) hat die Periode '+fr('2π','b')},{t:'Für g',m:'b = '+fr(1,'a')+' &nbsp;⇒&nbsp; p<sub>g</sub> = 2πa'},{t:'Quotient',m:fr('2π / a','2πa')+' = '+fr(1,'a<sup>2</sup>')}]},
A13:{steps:[{t:'Unterschied',m:'x – y'},{t:'Bezug',m:'h = '+fr('x – y','y'),x:'Teurer als im Onlinehandel: y ist die Basis.'}]},
A14:{viz:h=>B(h,{W:420,H:260,x0:-5,x1:3,y0:-1.9,y1:3.2,label:'Polynom 3. Grades',init:V=>{V.axes([],[],'x','f(x)');V.path(f14,-4.62,2.6,{an:''});[[-3.75,'a'],[-2.2,'b'],[0.49,'c'],[2.2,'d']].forEach(([x,l])=>V.text(x,0,l,{it:1,a:'middle',dy:x<0?-8:15,an:''}))}}),steps:[
 {t:'Sekante a–b',x:'Von a nach b steigt die Sekante: Differenzenquotient positiv.',a:V=>V.line(-3.75,f14(-3.75),-2.2,0,{c:PEN,w:3})},
 {t:'Bei c und d',x:'c ist die Maximumstelle: f′(c) = 0. Bei d fällt f: f′(d) &lt; 0.',a:V=>{V.line(-0.5,f14(0.49),1.5,f14(0.49),{c:HI,w:3});{const m=(f14(2.2001)-f14(2.1999))/0.0002;V.line(1.95,-0.25*m,2.45,0.25*m,{c:HI,w:3})}}}]},
A15:{viz:h=>B(h,{W:320,H:300,x0:-0.5,x1:6.5,y0:-6.5,y1:3,label:'Fläche und Stammfunktion',init:V=>{V.axes([1,2,3,4,5,6],[-6,-4,-2,2]);V.path(f15,0,6,{an:''})}}),steps:[
 {t:'0 bis 4',m:'F(4) = F(0) + A<sub>1</sub> = '+fr(16,3),a:V=>V.area(f15,0,4,{fill:'rgba(31,79,191,.25)'})},
 {t:'4 bis 6',m:'F(6) = '+fr(16,3)+' – '+fr(16,3)+' = 0',x:'Die Fläche unter der Achse zählt negativ.',a:V=>V.area(f15,4,6,{fill:'rgba(180,83,42,.3)'})}]},
A16:{viz:h=>B(h,{W:420,H:270,x0:-0.2,x1:7.7,y0:-3.2,y1:3,label:'f und g',init:V=>{V.axes([1,2,3,4,5,6,7],[-3,-2,-1,1,2]);V.path(f16,0,7.6,{an:''});V.path(g16,0,7.6,{an:'',d:'6 4'})}}),steps:[
 {t:'Bei x = 3: Steigung',x:'f ist fast waagrecht, g fällt steil: f′(3) &gt; g′(3).',a:V=>{TG(V,f16,3,0.6,PEN);TG(V,g16,3,0.4,HI)}},
 {t:'Bei x = 3: Krümmung',x:'f ist linksgekrümmt (f″ &gt; 0), g rechtsgekrümmt (g″ &lt; 0): f″(3) &gt; g″(3).'},
 {t:'Die anderen',x:'g′(1) ist klein, bei x = 5 steigt g steiler als f, bei x = 1 ist f rechts- und g linksgekrümmt.'}]},
A17:{viz:h=>B(h,{W:420,H:220,x0:-0.5,x1:9,y0:-2.6,y1:2.6,label:'Lineare Funktion mit a = 2',init:V=>{V.axes([2,4,6,8],[-2,-1,1,2],'x','f(x)');V.path(x=>-0.5*x+2,0,8.6,{an:''})}}),steps:[
 {t:'Zwei Dreiecke',x:'Beispiel a = 2: Nullstelle bei 2a = 4. Das Dreieck darüber hebt das darunter genau bei x = 4a = 8 auf.',a:V=>{V.area(x=>-0.5*x+2,0,4,{fill:'rgba(31,79,191,.25)'});V.area(x=>-0.5*x+2,4,8,{fill:'rgba(180,83,42,.3)'})}},
 {t:'Rechnung',m:'–'+fr('x<sub>1</sub><sup>2</sup>',4)+' + a · x<sub>1</sub> = 0 &nbsp;⇒&nbsp; x<sub>1</sub> = 4 · a'}]},
A18:{viz:h=>B(h,{W:360,H:260,x0:0,x1:7,y0:0,y1:5.8,label:'Summenregel',init:V=>{V.axes([],[1,2,3,4,5]);V.line(2,0,2,g18(2),{an:'',w:1.2});V.line(6,0,6,g18(6),{an:'',w:1.2});V.path(g18,2,6,{an:''})}}),steps:[
 {t:'B: Rechteck',m:'B = ∫ 2 dx',a:V=>V.poly([[2,0],[6,0],[6,2],[2,2]],{fill:'rgba(31,42,68,.12)',c:GR})},
 {t:'A: der Rest oben',x:'Über der Höhe 2 bleibt an jeder Stelle g(x) – 2 = f(x). Das ist A.',a:V=>{const pts=[[2,2]];for(let i=0;i<=40;i++){const x=2+4*i/40;pts.push([x,g18(x)])}pts.push([6,2]);V.poly(pts,{fill:'rgba(31,79,191,.3)',c:PEN})}}]},
A19:{steps:[{t:'p',m:'p = '+fr('295 + 565','2 000')+' = 0,43'},{t:'q',m:'q = '+fr(295,500)+' = 0,59',x:'Bei q zählen nur die Jugendlichen.'}]},
A20:{steps:[{t:'Quartile',x:'25 % von 10 sind 2,5 → q₁ = x₃. 75 % sind 7,5 → q₃ = x₈.'},{t:'Mittel',m:'Summe = 10 · Mittel',x:'Der Median ist (x₅ + x₆) : 2.'}]},
A21:{viz:h=>B(h,{W:440,H:90,x0:0.5,x1:11.5,y0:0,y1:2,l:6,r:6,t:6,b:6,label:'11 Spieler',init:V=>{}}),steps:[
 {t:'Geordnet',x:'3 Spieler sind klein, 8 sind größer als 1,70 m.',a:V=>{for(let i=1;i<=11;i++)V.add('<rect x="'+(V.sx(i)-15)+'" y="'+(V.sy(1.6))+'" width="30" height="40" rx="5" fill="'+(i<=3?'rgba(180,83,42,.25)':'rgba(31,79,191,.22)')+'" stroke="'+INK+'"/>')}},
 {t:'Median',x:'Der 6. Wert gehört zu den großen. 8 von 11 ≈ 73 % &gt; 60 %.',a:V=>V.text(6,0.2,'Median',{a:'middle',c:HI})}]},
A22:{steps:[{t:'Produkt',m:fr(15,27)+' · '+fr(14,26)+' · '+fr(13,25)+' = P(dreimal weiß)'},{t:'Gegenereignis',x:'1 minus „nur weiß“ = mindestens eine rote Kugel.'}]},
A23:{steps:[{t:'Mitte',m:'E(X) = a, &nbsp; E(Y) = a + 2'},{t:'Streuung',m:'V(X) = 0,2 · 4 = 0,8, &nbsp; V(Y) = 0,8 · 4 = 3,2',x:'Y legt mehr Gewicht auf die Ränder.'}]},
A24:{steps:[{t:'Drei Fälle',x:'Höchstens 2-mal A: 0-mal, 1-mal oder 2-mal.'},{t:'Binomial',m:'b<sup>n</sup> + n · a · b<sup>n – 1</sup> + '+fr('n(n – 1)',2)+' · a<sup>2</sup> · b<sup>n – 2</sup>'}]}
};
const TD=window.TERMDATA&&window.TERMDATA['2024-09'];
if(TD)TD.tasks.forEach(t=>t.items.forEach(it=>{if(E[it.id])it.erk=E[it.id]}));
})();
