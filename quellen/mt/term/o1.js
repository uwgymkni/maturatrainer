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
 fields:[IN('','',260,'Ungleichung',{text:1,ph:'z. B. U + O ≥ …  (≥ auch als >=)'})],
 grade:a=>{const s=(a.v||[])[0];const R=relP(s,['u','o','b']);if(!R)return no('Ich kann die Ungleichung nicht lesen. Verwenden Sie U, O, B und ≥ (oder >=).');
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
 grade:a=>{const x=num((a.v||[])[0]),y=num((a.v||[])[1]);if(Math.abs(x-45)<1e-9&&Math.abs(y-225)<1e-9)return ok('Richtig: [45°; 225°].');if(Math.abs(x-45)<1e-9)return no('Die linke Grenze stimmt. Wo schneiden sich Sinus und Cosinus das zweite Mal?');if(Math.abs(y-225)<1e-9)return no('Die rechte Grenze stimmt. Wo ist sin = cos zum ersten Mal?');return no('Noch nicht. sin(α) = cos(α) bei 45° und bei 225°.')},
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
T1.push({nr:9,title:'Wassermenge in einem Swimmingpool',items:[{id:'A9',type:'open',gk:'FA 2.4',rows:2,ph:'z. B. Pro Minute …',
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
T1.push({nr:11,title:'Gammastrahlung',items:[{id:'A11',type:'open',gk:'FA 5.6',rows:3,ph:'z. B. Faktor pro cm von 2 bis 5: …',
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
 fields:[IN('<span class="b6">h =</span>','',220,'Formel für h',{text:1,ph:'z. B. (x – y)/…'})],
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
 fields:[IN('<span class="b6">F(4) =</span>','',90,'F(4)',{text:1,ph:'16/3'}),IN('<span class="b6">F(6) =</span>','',90,'F(6)')],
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
 fields:[IN('<span class="b6">P<sub>1</sub> =</span>','',300,'Term für P1',{text:1,ph:'z. B. b^n + n·a·b^(n–1) + …'})],
 grade:a=>{const f=Ex((a.v||[])[0],['a','b','n']);if(!f)return no('Den Term kann ich nicht lesen. (n über 2) als n·(n – 1)/2 schreiben.');const T=[];[3,5,8].forEach(n=>[0.2,0.35,0.7].forEach(p=>T.push({n,a:p,b:1-p})));
   const P1=V=>V.b**V.n+V.n*V.a*V.b**(V.n-1)+V.n*(V.n-1)/2*V.a**2*V.b**(V.n-2);if(sameF(f,P1,T))return ok('Richtig: P(A tritt 0-, 1- oder 2-mal ein).');
   if(sameF(f,V=>V.b**V.n+V.n*V.a*V.b**(V.n-1),T))return no('Das ist „höchstens 1-mal“. Der Fall „genau 2-mal“ fehlt.');if(sameF(f,V=>V.b**V.n+V.n*V.a*V.b**(V.n-1)+V.a**2*V.b**(V.n-2),T))return no('Bei „genau 2-mal“ fehlt der Binomialkoeffizient n·(n – 1)/2.');if(sameF(f,V=>1-P1(V),T))return no('Das ist das Gegenereignis „mindestens 3-mal“.');return no('Noch nicht. Summe aus P(0-mal A), P(1-mal A) und P(2-mal A).')},
 hints:['Binomialverteilung mit Erfolgswahrscheinlichkeit a.','P(genau k-mal A) = (n über k) · a<sup>k</sup> · b<sup>n – k</sup>.'],sol:'P<sub>1</sub> = b<sup>n</sup> + n · a · b<sup>n – 1</sup> + '+fr('n · (n – 1)',2)+' · a<sup>2</sup> · b<sup>n – 2</sup>',
 expl:'„Höchstens 2-mal“ heißt 0-, 1- oder 2-mal. Die Wahrscheinlichkeiten sind b<sup>n</sup>, n · a · b<sup>n – 1</sup> und (n über 2) · a<sup>2</sup> · b<sup>n – 2</sup>. (n über 2) = '+fr('n · (n – 1)',2)+'.'}]});

window.T1_2024_09=T1;
})();
