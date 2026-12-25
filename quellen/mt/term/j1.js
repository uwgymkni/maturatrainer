/* Maturatrainer · Probematura Nebentermin 13. Jänner 2026, Teil 1
   Aufgaben: SRP Mathematik AHS (BMB). Lösungswege, Erklärungen, Grafiken: OpenMath. */
(function(){
const {fr,sqrt,vec,X,P,num,expr,fmt,anim,fly,RM}=OM;
const {cv,ok,no,half,inr,IN,ARW,svgPt,dragOn,binom}=PK;
const INK='#1F2A44',PEN='#1F4FBF',RED='#B4532A',GRID='rgba(31,42,68,.18)';
const numP=s=>{const v=num(String(s||'').replace(/\.(?=\d{3}(\D|$))/g,''));return /%/.test(String(s||''))?v/100:v};
/* Formeln mit Indizes (e1, h₂, v_x …) lesbar machen */
const FN=['sin','cos','tan','sqrt','pi','arctan','atan','arcsin','asin','arccos','acos','ln','exp'];
function fexpr(s,vars,alias){s=PK.norm(String(s||'')).trim().replace(/^[A-Za-zα-ωΑ-Ω]\s*=(?!=)/,'');
  s=s.replace(/(tan|sin|cos)\s*(\^\s*\(?\s*-\s*1\s*\)?|⁻¹)/gi,'arc$1');
  Object.keys(alias||{}).sort((a,b)=>b.length-a.length).forEach(k=>{s=s.split(k).join(alias[k])});
  s=s.toLowerCase().replace(/ℯ/g,'e');if(!vars.includes('e'))s=s.replace(/(^|[^a-z])e(?=\s*\^)/g,'$1(2.718281828459045)');
  s=s.replace(/[a-z]+/g,w=>FN.includes(w)||vars.includes(w)?w:(w.split('').every(c=>vars.includes(c))?w.split('').join('*'):w));
  return expr(s,vars)}
window.JX={fexpr};
const T1=[];

/* 1 */
T1.push({nr:1,title:'Zahlenmengen',items:[{id:'A1',type:'zuord',gk:'AG 1.1*',pm:'[0 / ½ / 1 P.]',
 q:'<b>Aufgabenstellung:</b><br>Ordnen Sie den vier Zahlenmengen jeweils diejenige Zahl aus A bis F zu, die in dieser Zahlenmenge enthalten ist.',
 rows:[['ℕ','C'],['ℤ\\ℕ','D'],['ℚ\\ℤ','F'],['ℂ\\ℝ','E']],
 opts:[['A',sqrt(7)],['B',fr('π',4)],['C',fr(20,5)],['D','–'+sqrt(169)],['E','2 · i'],['F','1,<span style="text-decoration:overline">4</span>']],
 hints:['Rechnen Sie zuerst aus, was sich ausrechnen lässt: 20/5 und √169.','ℤ\\ℕ heißt: ganz, aber nicht natürlich, also negativ ganz.'],
 sol:'ℕ → C &nbsp; ℤ\\ℕ → D &nbsp; ℚ\\ℤ → F &nbsp; ℂ\\ℝ → E',
 expl:fr(20,5)+' = 4 ist natürlich. –'+sqrt(169)+' = –13 ist ganz, aber nicht natürlich. 1,<span style="text-decoration:overline">4</span> = '+fr(13,9)+' ist periodisch, also rational, aber nicht ganz. 2 · i ist komplex und nicht reell. '+sqrt(7)+' und '+fr('π',4)+' sind irrational und passen in keine der vier Mengen.'}]});

/* 2 */
T1.push({nr:2,title:'Küchenaktion',items:[{id:'A2',type:'input',gk:'AG 2.1*',
 q:'Im Rahmen einer Küchenaktion verringert ein Möbelhaus den Nettopreis N einer bestimmten Einbauküche um 25 %.<br><br>Der Verkaufspreis P setzt sich aus dem verringerten Nettopreis und einer Mehrwertsteuer von 20 % auf diesen verringerten Nettopreis zusammen.<br><br><b>Aufgabenstellung:</b><br>Stellen Sie mithilfe von P eine Formel zur Berechnung von N auf.',
 fields:[IN('<span class="b6">N =</span>','',240,'Formel für N',{text:1,ph:'z. B. P/…'})],preview:v=>v[0]?'<span class="lb">Vorschau</span>N = '+PK.pretty(v[0]):'',
 grade:a=>{const f=fexpr((a.v||[])[0],['p']);if(!f)return no('Die Formel kann ich nicht lesen. Beispiel: P/(0,75·1,2)');const t=f({p:9});
   if(Math.abs(t-10)<1e-6)return ok('Richtig: N = P / 0,9.');if(Math.abs(t-8.1)<1e-6)return no('Das ist die Rechnung von N zu P. Gesucht ist der Rückweg: durch 0,75 und durch 1,2.');
   if(Math.abs(t-9/0.95)<1e-6)return no('Prozente darf man nicht addieren: –25 % und +20 % sind die Faktoren 0,75 und 1,2, zusammen 0,9.');if(Math.abs(t-9*1.25/1.2)<1e-6||Math.abs(t-9*1.25*0.8)<1e-6)return no('–25 % macht man nicht mit +25 % rückgängig. Dividieren Sie durch 0,75.');return no('Noch nicht. Testen Sie: N = 100 € ergibt welches P?')},
 hints:['Schreiben Sie zuerst P mit N: Rabatt und Steuer sind Faktoren.','P = N · 0,75 · 1,2. Jetzt nach N umformen.'],
 sol:'N = '+fr('P','0,75 · 1,2')+' = '+fr('P','0,9'),
 expl:'Der verringerte Nettopreis ist N · 0,75, mit Steuer P = N · 0,75 · 1,2 = 0,9 · N. Umgeformt: N = P / 0,9. Probe: N = 100 € → P = 90 €.'}]});

/* 3 */
T1.push({nr:3,title:'Lineares Gleichungssystem mit unendlich vielen Lösungen',items:[{id:'A3',type:'input',gk:'AG 2.5*',
 q:'Gegeben ist das nachstehende lineare Gleichungssystem in den Variablen x und y mit a, c ∈ ℝ.<div class="formula">I: a · x + 4 · y = 8<br>II: 7 · x – 2 · y = c</div>Das Gleichungssystem hat unendlich viele reelle Lösungen.<br><br><b>Aufgabenstellung:</b><br>Geben Sie a und c an.',
 fields:[IN('<span class="b6">a =</span>','',100,'a'),IN('<span class="b6">c =</span>','',100,'c')],
 grade:a=>{const v=(a.v||[]).map(num);if(v.every(isNaN))return no('Noch nichts eingetragen.');const A=v[0]===-14,C=v[1]===-4;if(A&&C)return ok('Beides richtig.');
   if(v[0]===14||v[1]===4)return no('Vorzeichen prüfen: II wird mit –2 multipliziert, nicht mit 2.');if(A)return no('a stimmt. c ergibt sich aus –2 · c = 8.');if(C)return no('c stimmt. a ergibt sich aus –2 · 7.');return no('Noch nicht.')},
 hints:['Unendlich viele Lösungen: Die beiden Gleichungen sind Vielfache voneinander.','Mit welchem Faktor wird aus –2 · y die 4 · y?'],
 sol:'a = –14 &nbsp; c = –4',
 expl:'Aus –2 · y wird 4 · y durch den Faktor –2. Dann muss die ganze Gleichung II mal –2 die Gleichung I ergeben: –14 · x + 4 · y = –2 · c. Vergleich mit I: a = –14 und –2 · c = 8, also c = –4.'}]});

/* 4 */
const G4={cols:15,rows:11,U:24,A:[6,2],u:[1,3],v:[3,2]};
function fig4(tip,extra){const {cols,rows,U}=G4,ox=26,oy=12,Xp=x=>ox+x*U,Yp=y=>oy+(rows-y)*U;let s='<svg viewBox="0 0 '+(cols*U+46)+' '+(rows*U+40)+'" style="max-width:420px;margin:12px auto" role="img" aria-label="Gitter mit den Vektoren u und v und dem Punkt A">';
  for(let i=0;i<=cols;i++)s+='<line x1="'+Xp(i)+'" y1="'+Yp(0)+'" x2="'+Xp(i)+'" y2="'+Yp(rows)+'" stroke="'+GRID+'"/><text x="'+Xp(i)+'" y="'+(Yp(0)+15)+'" font-size="10" fill="'+INK+'" text-anchor="middle">'+i+'</text>';
  for(let j=0;j<=rows;j++)s+='<line x1="'+Xp(0)+'" y1="'+Yp(j)+'" x2="'+Xp(cols)+'" y2="'+Yp(j)+'" stroke="'+GRID+'"/>'+(j?'<text x="'+(Xp(0)-6)+'" y="'+(Yp(j)+4)+'" font-size="10" fill="'+INK+'" text-anchor="end">'+j+'</text>':'');
  s+=ARW(Xp(0),Yp(0),Xp(1),Yp(3),INK,2)+ARW(Xp(0),Yp(0),Xp(3),Yp(2),INK,2);
  s+='<text x="'+(Xp(0.35))+'" y="'+Yp(1.6)+'" font-size="12" font-style="italic" fill="'+INK+'">u</text><text x="'+Xp(2.2)+'" y="'+Yp(1.05)+'" font-size="12" font-style="italic" fill="'+INK+'">v</text>';
  if(extra)s+=extra(Xp,Yp);
  if(tip&&(tip[0]!==6||tip[1]!==2))s+=ARW(Xp(6),Yp(2),Xp(tip[0]),Yp(tip[1]),PEN,3)+'<text x="'+(Xp((6+tip[0])/2)+8)+'" y="'+(Yp((2+tip[1])/2))+'" font-size="13" font-style="italic" fill="'+PEN+'">w</text>';
  s+='<circle cx="'+Xp(6)+'" cy="'+Yp(2)+'" r="4" fill="'+INK+'"/><text x="'+(Xp(6)+6)+'" y="'+(Yp(2)+16)+'" font-size="13" font-style="italic" fill="'+INK+'">A</text></svg>';return {s,Xp,Yp,ox,oy}}
T1.push({nr:4,title:'Vektoren in der Ebene',items:[{id:'A4',gk:'AG 3.3*',
 q:'In der unten stehenden Abbildung sind die Vektoren '+vec('u')+' und '+vec('v')+' mit '+vec('u')+', '+vec('v')+' ∈ ℝ² sowie der Punkt A dargestellt.<br><br>Es gilt: '+vec('w')+' = 3 · '+vec('u')+' – 2 · '+vec('v')+'<br><br><b>Aufgabenstellung:</b><br>Zeichnen Sie in der nachstehenden Abbildung den Vektor '+vec('w')+' ausgehend vom Punkt A ein. <span style="opacity:.7">(Tippen oder ziehen: Die Pfeilspitze rastet an den Gitterpunkten ein.)</span>',
 widget(el,a,ch,lock){const draw=()=>{const f=fig4(a.set);el.innerHTML=f.s+(lock?'':'<div class="wbtns"><button type="button" data-r>Pfeil löschen</button></div>');const svg=el.querySelector('svg');
   dragOn(svg,lock,([x,y])=>{const gx=Math.round((x-f.ox)/G4.U),gy=Math.round(G4.rows-(y-f.oy)/G4.U);const t=[Math.max(0,Math.min(G4.cols,gx)),Math.max(0,Math.min(G4.rows,gy))];if(!a.set||t[0]!==a.set[0]||t[1]!==a.set[1]){a.set=t;ch();draw()}});
   const r=el.querySelector('[data-r]');if(r)r.onclick=()=>{a.set=null;ch();draw()}};draw()},
 grade:a=>{const t=a.set;if(!t||(t[0]===6&&t[1]===2))return no('Noch kein Pfeil gezeichnet.');if(t[0]===3&&t[1]===7)return ok('Richtig: 3 Kästchen nach links, 5 nach oben.');
   if(t[0]===9&&t[1]===7)return no('Die x-Komponente stimmt nicht: 3 · 1 – 2 · 3 = –3, also nach links.');if(t[0]===3&&t[1]!==7)return no('Die x-Richtung stimmt. Prüfen Sie die y-Komponente: 3 · 3 – 2 · 2 = 5.');return no('Noch nicht. Rechnen Sie zuerst w in Komponenten aus.')},
 hints:['Lesen Sie u und v in Kästchen ab: u = (1 | 3), v = (3 | 2).','3 · u – 2 · v komponentenweise rechnen, dann von A aus abtragen.'],
 sol:vec('w')+' = '+cv('–3',5)+': von A = (6 | 2) aus 3 Kästchen nach links und 5 nach oben, die Spitze liegt bei (3 | 7)',
 expl:vec('u')+' = '+cv(1,3)+', '+vec('v')+' = '+cv(3,2)+'. 3 · '+vec('u')+' = '+cv(3,9)+', 2 · '+vec('v')+' = '+cv(6,4)+', Differenz '+cv('–3',5)+'. Der Pfeil beginnt in A, nicht im Ursprung.',
 solFig(d){let k=0;const draw=()=>{const f=fig4(null,(Xp,Yp)=>{let s='';const e=Math.min(1,k*2),g=Math.max(0,k*2-1);s+=ARW(Xp(6),Yp(2),Xp(6+3*e),Yp(2+9*e),'#2E8B57',2)+'<text x="'+(Xp(9)+6)+'" y="'+Yp(11)+'" font-size="11" fill="#2E8B57">3·u</text>';
   if(g>0)s+=ARW(Xp(9),Yp(11),Xp(9-6*g),Yp(11-4*g),'#C2410C',2)+'<text x="'+Xp(6)+'" y="'+(Yp(9.6)-4)+'" font-size="11" fill="#C2410C">–2·v</text>';if(g>=1)s+=ARW(Xp(6),Yp(2),Xp(3),Yp(7),PEN,3);return s});d.style.background='var(--paper)';
   d.innerHTML=f.s+'<div class="figcap" style="color:#5C6478"><span>Zuerst 3 · u (grün) aneinanderhängen, dann 2 · v in Gegenrichtung (orange). Der blaue Pfeil ist w.</span><button class="btn sec sm" style="color:#1F2A44" data-rp>nochmal</button></div>';d.querySelector('[data-rp]').onclick=go};const go=()=>anim(2400,kk=>{k=kk;draw()});draw();go()}}]});

/* 5 */
T1.push({nr:5,title:'Lagebeziehung von Geraden',items:[{id:'A5',type:'open',gk:'AG 3.4',rows:4,sym:true,ph:'z. B. Richtungsvektoren vergleichen, dann einen Punkt prüfen …',
 q:'Gegeben sind Parameterdarstellungen der Geraden g und h.<div class="formula">g: X = '+cv(0,2)+' + r · '+cv('–1',3)+' &nbsp; mit r ∈ ℝ<br><br>h: X = '+cv(0,'–2')+' + s · '+cv('–2',6)+' &nbsp; mit s ∈ ℝ</div><b>Aufgabenstellung:</b><br>Begründen Sie mathematisch, warum g und h parallel, aber nicht identisch sind.',
 rub:{min:6,need:2,crit:[{t:'Die Richtungsvektoren sind Vielfache voneinander: (–2 | 6) = 2 · (–1 | 3).',any:[/vielfach|kollinear|linear abh|faktor\s*2|das doppelte|doppelt so/i,/2\s*\*\s*\(\s*-\s*1\s*[|,;]\s*3\s*\)/,/\(\s*-\s*2\s*[|,;]\s*6\s*\)\s*=\s*2/,/-?\s*2\s*\/\s*-?\s*1\s*=\s*6\s*\/\s*3/,/richtungsvektor\w*.{0,40}parallel|parallel\w*.{0,40}richtungsvektor/i]},
   {t:'Ein Punkt von g liegt nicht auf h, z. B. (0 | 2): s = 0 und s = 2/3 widersprechen sich.',any:[/(liegt|ist)\s+nicht\s+auf|nicht\s+auf\s+(der\s+)?(gerade|h|g)\b|kein\w*\s+gemeinsam|keinen\s+schnittpunkt|widerspruch|nicht\s+erfüllt|keine\s+lösung|unterschiedliche?\s+(werte|parameter)\s+für\s+s/i,/s\s*=\s*0.{0,80}s\s*=\s*2\s*\/\s*3|s\s*=\s*2\s*\/\s*3.{0,80}s\s*=\s*0/i,/0[.,]6+7?/]}],
  flags:[{re:/(verschieden|unterschiedlich|ungleich|anders)\w*\s+(aufpunkt|stützpunkt|startpunkt|anfangspunkt|ortsvektor)|(aufpunkt|stützpunkt|startpunkt|anfangspunkt|ortsvektor)\w*\s+(sind|ist)\s+(verschieden|unterschiedlich|ungleich|anders)/i,msg:'Verschiedene Aufpunkte allein beweisen nichts: Dieselbe Gerade hat unendlich viele Parameterdarstellungen. Prüfen Sie, ob ein Punkt von g auf h liegt.'}]},
 hints:['Parallel: Ist der eine Richtungsvektor ein Vielfaches des anderen?','Nicht identisch: Setzen Sie den Punkt (0 | 2) von g in h ein.'],
 sol:cv('–2',6)+' = 2 · '+cv('–1',3)+' → g und h sind parallel.<br>'+cv(0,2)+' = '+cv(0,'–2')+' + s · '+cv('–2',6)+' → I: s = 0, II: s = '+fr(2,3)+'. Widerspruch, der Punkt (0 | 2) liegt nicht auf h. Daher sind g und h nicht identisch.',
 expl:'Zwei Teile sind nötig. Gleiche Richtung zeigt nur „parallel oder identisch“. Erst ein Punkt von g, der nicht auf h liegt, schließt „identisch“ aus. Dass die Aufpunkte verschieden aussehen, genügt nicht.',
 kontext:'„Mathematisch begründen“ heißt hier: zwei Rechnungen mit je einem Satz. Die erste zeigt die Vielfachheit der Richtungsvektoren, die zweite die Punktprobe mit dem Widerspruch. Ein Satz wie „die Aufpunkte sind verschieden“ ist keine Begründung, weil man jeden Punkt einer Geraden als Aufpunkt nehmen darf.'}]});

/* 6 */
const M6={A:[48,200],B:[118,200],T:[300,200],S:[300,30]};
const SEG6=[['AS','A','S'],['BS','B','S'],['TS','T','S'],['AB','A','B'],['BT','B','T']];
function fig6(sel,hiCol){const L=(p,q,c,w)=>'<line x1="'+M6[p][0]+'" y1="'+M6[p][1]+'" x2="'+M6[q][0]+'" y2="'+M6[q][1]+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round"/>';
  let s='<svg viewBox="0 0 360 236" style="max-width:360px;margin:10px auto" role="img" aria-label="Sendemast mit den Seilen von A und B zur Spitze S"><line x1="20" y1="200" x2="340" y2="200" stroke="#9AA3B5" stroke-width="1"/>';
  SEG6.forEach(g=>{s+=L(g[1],g[2],g[0]===sel?(hiCol||PEN):INK,g[0]===sel?4.5:1.6)});
  s+='<path d="M76 200 A28 28 0 0 0 64 177" fill="none" stroke="'+INK+'"/><text x="80" y="195" font-size="11" fill="'+INK+'">55°</text><path d="M300 64 A34 34 0 0 1 287 61" fill="none" stroke="'+INK+'"/><text x="284" y="80" font-size="11" fill="'+INK+'">23°</text><path d="M288 200 L288 188 L300 188" fill="none" stroke="'+INK+'"/>';
  ['A','B','T','S'].forEach(k=>s+='<circle cx="'+M6[k][0]+'" cy="'+M6[k][1]+'" r="3.5" fill="'+INK+'"/><text x="'+(M6[k][0]+(k==='S'?6:-4))+'" y="'+(M6[k][1]+(k==='S'?-6:18))+'" font-size="13" font-style="italic" fill="'+INK+'">'+k+'</text>');
  if(sel)s+='<text x="'+((M6[SEG6.find(g=>g[0]===sel)[1]][0]+M6[SEG6.find(g=>g[0]===sel)[2]][0])/2+8)+'" y="'+((M6[SEG6.find(g=>g[0]===sel)[1]][1]+M6[SEG6.find(g=>g[0]===sel)[2]][1])/2+(sel==='AB'||sel==='BT'?-8:0))+'" font-size="14" font-style="italic" font-weight="700" fill="'+(hiCol||PEN)+'">x</text>';
  return s+'</svg>'}
function segDist(p,a,b){const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy)));return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy)}
T1.push({nr:6,title:'Sendemast',items:[{id:'A6',gk:'AG 4.1*',
 q:'Die Punkte A, B und T liegen in einer horizontalen Ebene auf einer Geraden. Im Punkt T steht ein Sendemast mit der Spitze S. Die Spitze S ist unter anderem durch straff gespannte Seile mit den Punkten A und B verbunden. Die Seile werden durch die Strecken AS und BS modelliert. (Siehe nachstehende nicht maßstabgetreue Abbildung.)<br><br>Die Strecke mit der Länge x kann mithilfe der nachstehenden Formel berechnet werden.<div class="formula"><span style="text-decoration:overline">AT</span> · tan(55°) = x · cos(23°)</div><b>Aufgabenstellung:</b><br>Markieren Sie die Strecke x in der obigen Abbildung. <span style="opacity:.7">(Tippen Sie auf eine Strecke.)</span>',
 widget(el,a,ch,lock){const draw=()=>{el.innerHTML=fig6(a.seg);const svg=el.querySelector('svg');if(lock)return;svg.style.cursor='pointer';
   svg.onclick=e=>{const p=svgPt(svg,e);let best=null,bd=22;SEG6.forEach(g=>{const d=segDist(p,M6[g[1]],M6[g[2]]);if(d<bd){bd=d;best=g[0]}});if(best){a.seg=a.seg===best?null:best;ch();draw()}}};draw()},
 grade:a=>{if(!a.seg)return no('Noch keine Strecke markiert.');if(a.seg==='BS')return ok('Richtig: x ist das Seil BS.');
   if(a.seg==='TS')return no('Die Höhe TS steht auf der linken Seite: AT · tan(55°) = TS. Rechts steht x · cos(23°), auch das ist TS.');if(a.seg==='AS')return no('Im Dreieck ATS gehört zu 55° die Höhe. x gehört zum Winkel 23° bei S, und der liegt im Dreieck BTS.');return no('Noch nicht. Welche Strecke ergibt mit cos(23°) multipliziert die Masthöhe?')},
 hints:['Was ergibt AT · tan(55°) im rechtwinkeligen Dreieck ATS?','cos(23°) = Ankathete / Hypotenuse. Die Ankathete von 23° bei S ist der Mast.'],
 sol:'x ist die Strecke BS.',
 expl:'Links: AT · tan(55°) = TS, die Masthöhe. Rechts muss also auch TS stehen. Im Dreieck BTS ist TS die Ankathete des Winkels 23° und BS die Hypotenuse: TS = BS · cos(23°). Damit ist x = BS.',
 solFig(d){let k=0;const draw=()=>{const sel=k<0.5?'TS':'BS';d.style.background='var(--paper)';d.innerHTML=fig6(sel,k<0.5?'#2E8B57':PEN).replace(/>x</g,'>'+(k<0.5?'TS':'x')+'<')+'<div class="figcap" style="color:#5C6478"><span>'+(k<0.5?'Grün: AT · tan(55°) = TS, die Masthöhe':'Blau: TS = x · cos(23°), also ist x die Hypotenuse BS')+'</span><button class="btn sec sm" style="color:#1F2A44" data-rp>nochmal</button></div>';d.querySelector('[data-rp]').onclick=go};const go=()=>anim(3000,kk=>{k=kk;draw()});draw();go()}}]});

/* 7 */
function fig7(){const pl=P({W:420,H:240,x0:0,x1:118,y0:0,y1:2.8,l:40,r:70,t:14,b:28});let s='<svg viewBox="0 0 420 240" style="max-width:420px;margin:10px auto" role="img" aria-label="Längenausdehnung von Aluminium, Kupfer und Eisen">';
  for(let y=0.1;y<2.75;y+=0.1)s+='<line x1="'+pl.sx(0)+'" y1="'+pl.sy(y)+'" x2="'+pl.sx(100)+'" y2="'+pl.sy(y)+'" stroke="'+GRID+'" stroke-width=".7"/>';
  for(let x=10;x<=100;x+=10)s+='<line x1="'+pl.sx(x)+'" y1="'+pl.sy(0)+'" x2="'+pl.sx(x)+'" y2="'+pl.sy(2.7)+'" stroke="'+GRID+'" stroke-width=".7"/>';
  s+=pl.axes([20,40,60,80,100],[0.5,1,1.5,2,2.5],'','',true);
  [['Aluminium',2.4],['Kupfer',1.7],['Eisen',1.2]].forEach(m=>{s+='<line x1="'+pl.sx(0)+'" y1="'+pl.sy(0)+'" x2="'+pl.sx(100)+'" y2="'+pl.sy(m[1])+'" stroke="'+INK+'" stroke-width="1.8"/><text x="'+(pl.sx(100)+5)+'" y="'+(pl.sy(m[1])+4)+'" font-size="11" fill="'+INK+'">'+m[0]+'</text>'});
  s+='<text x="'+(pl.sx(0)+6)+'" y="12" font-size="11" fill="'+INK+'">Δl in mm</text><text x="'+pl.sx(100)+'" y="'+(pl.sy(0)-6)+'" font-size="11" fill="'+INK+'" text-anchor="end">Temperatur in °C</text>';return s+'</svg>'}
T1.push({nr:7,title:'Längenausdehnung',items:[{id:'A7',type:'mc',gk:'FA 1.4*',
 q:'Stäbe aus verschiedenen Materialien, die bei einer Temperatur von 0 °C jeweils eine Länge von 1 m haben, werden von 0 °C auf 100 °C erwärmt. Dabei vergrößert sich die Länge der Stäbe (Längenausdehnung).<br>Die nachstehende Abbildung zeigt modellhaft diese Längenausdehnung Δl in mm.'+fig7()+'<b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden zutreffenden Aussagen an.',
 opts:['Der Stab aus Aluminium dehnt sich bei einer Erwärmung von 20 °C auf 100 °C um rund 1,9 mm aus.','Der Stab aus Eisen dehnt sich bei einer Erwärmung von 0 °C auf 100 °C auf eine Länge von rund 1,2 m aus.','Werden der Stab aus Kupfer und der Stab aus Eisen von 0 °C auf 40 °C erwärmt, so ist bei dieser Erwärmung die Längenausdehnung des Stabs aus Kupfer doppelt so groß wie die Längenausdehnung des Stabs aus Eisen.','Der Stab aus Aluminium dehnt sich bei einer Erwärmung um 10 °C um rund 0,24 mm aus.','Werden der Stab aus Aluminium und der Stab aus Eisen von 0 °C auf 100 °C erwärmt, so ist der Stab aus Aluminium nach der Erwärmung doppelt so lang wie der Stab aus Eisen.'],right:[0,3],
 hints:['Aluminium: 2,4 mm bei 100 °C. Wie viel ist das pro Grad?','Achtung bei den Einheiten: Δl ist in mm, die Stäbe sind 1 m lang.'],
 sol:'Aluminium 20 °C → 100 °C: rund 1,9 mm; Aluminium pro 10 °C: rund 0,24 mm',
 expl:'Aluminium: 2,4 mm pro 100 °C, also 0,024 mm pro Grad. 80 Grad ergeben 1,92 mm, 10 Grad 0,24 mm. Eisen wird nicht 1,2 m lang, sondern 1 m + 1,2 mm. Kupfer (1,7) ist nicht doppelt so stark wie Eisen (1,2). Und doppelt so lang wird kein Stab: Alle bleiben knapp über 1 m.'}]});

/* 8 */
const KV=x=>0.078333*x*x*x-0.488333*x*x+1.11*x,G8={U:26,cols:8,rows:10,a:6,F:2,ox:34,oy:12};
function fig8(stroke,showK,col){const {U,cols,rows,ox,oy}=G8,Xp=x=>ox+x*U,Yp=y=>oy+(rows-y)*U;let s='<svg viewBox="0 0 '+(cols*U+60)+' '+(rows*U+40)+'" style="max-width:300px;margin:10px auto;touch-action:none" role="img" aria-label="Graph der variablen Kosten und Fixkosten F">';
  for(let i=0;i<=cols;i++)s+='<line x1="'+Xp(i)+'" y1="'+Yp(0)+'" x2="'+Xp(i)+'" y2="'+Yp(rows)+'" stroke="'+GRID+'"/>';for(let j=0;j<=rows;j++)s+='<line x1="'+Xp(0)+'" y1="'+Yp(j)+'" x2="'+Xp(cols)+'" y2="'+Yp(j)+'" stroke="'+GRID+'"/>';
  s+='<line x1="'+Xp(0)+'" y1="'+Yp(0)+'" x2="'+(Xp(cols)+10)+'" y2="'+Yp(0)+'" stroke="'+INK+'" stroke-width="1.5"/><line x1="'+Xp(0)+'" y1="'+Yp(0)+'" x2="'+Xp(0)+'" y2="'+(Yp(rows)-6)+'" stroke="'+INK+'" stroke-width="1.5"/>';
  s+='<text x="'+(Xp(0)-6)+'" y="'+(Yp(0)+4)+'" font-size="11" text-anchor="end" fill="'+INK+'">0</text><text x="'+(Xp(0)-6)+'" y="'+(Yp(2)+4)+'" font-size="12" font-style="italic" text-anchor="end" fill="'+INK+'">F</text><line x1="'+(Xp(0)-3)+'" y1="'+Yp(2)+'" x2="'+(Xp(0)+3)+'" y2="'+Yp(2)+'" stroke="'+INK+'"/><text x="'+Xp(6)+'" y="'+(Yp(0)+16)+'" font-size="12" font-style="italic" text-anchor="middle" fill="'+INK+'">a</text><text x="'+Xp(0)+'" y="'+(Yp(0)+16)+'" font-size="11" text-anchor="middle" fill="'+INK+'">0</text>';
  s+='<text x="'+(Xp(0)+5)+'" y="'+(Yp(rows)+11)+'" font-size="10" fill="'+INK+'">K<tspan font-size="8" dy="2">v</tspan><tspan dy="-2">(x), K(x) in GE</tspan></text><text x="'+(Xp(cols)+8)+'" y="'+(Yp(0)-5)+'" font-size="10" text-anchor="end" fill="'+INK+'">x in ME</text>';
  let d='';for(let i=0;i<=60;i++){const x=6*i/60;d+=(i?'L':'M')+Xp(x).toFixed(1)+' '+Yp(KV(x)).toFixed(1)}s+='<path d="'+d+'" fill="none" stroke="'+INK+'" stroke-width="2"/><text x="'+(Xp(4.3))+'" y="'+(Yp(KV(4.3))+16)+'" font-size="12" font-style="italic" fill="'+INK+'">K<tspan font-size="9" dy="2">v</tspan></text>';
  if(showK){let e='';const m=Math.round(60*showK);for(let i=0;i<=m;i++){const x=6*i/60;e+=(i?'L':'M')+Xp(x).toFixed(1)+' '+Yp(KV(x)+2).toFixed(1)}s+='<path d="'+e+'" fill="none" stroke="'+(col||'#2E8B57')+'" stroke-width="2.6"/>'}
  if(stroke&&stroke.length>1)s+='<path id="old" d="M'+stroke.map(p=>Xp(p[0]).toFixed(1)+' '+Yp(p[1]).toFixed(1)).join(' L')+'" fill="none" stroke="'+PEN+'" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';
  return {s:s+'</svg>',Xp,Yp}}
T1.push({nr:8,title:'Kostenfunktion',items:[{id:'A8',gk:'FA 1.7*',
 q:'Gegeben ist die Kostenfunktion K: [0; a] → ℝ<sup>+</sup> mit K(x) = K<sub>v</sub>(x) + F.<br>x … produzierte Menge in ME<br>K(x) … Gesamtkosten für die produzierte Menge x in GE<br>K<sub>v</sub>(x) … variable Kosten für die produzierte Menge x in GE<br>F … Fixkosten in GE<br><br>In der nachstehenden Abbildung sind F und der Graph von K<sub>v</sub> dargestellt.<br><br><b>Aufgabenstellung:</b><br>Skizzieren Sie in der obigen Abbildung den Graphen der Kostenfunktion K im Intervall [0; a]. <span style="opacity:.7">(Mit dem Finger oder Stift in einem Zug zeichnen. Ein neuer Strich ersetzt den alten.)</span>',
 widget(el,a,ch,lock){const draw=()=>{const f=fig8(a.st);el.innerHTML=f.s+(lock?'':'<div class="wbtns"><button type="button" data-r>Skizze löschen</button></div>');const svg=el.querySelector('svg');
   if(!lock){svg.style.cursor='crosshair';const toG=p=>[(p[0]-G8.ox)/G8.U,G8.rows-(p[1]-G8.oy)/G8.U];let cur=null;
    svg.onpointerdown=e=>{e.preventDefault();svg.setPointerCapture(e.pointerId);cur=[toG(svgPt(svg,e))];const old=svg.querySelector('#old');if(old)old.remove();
     svg.onpointermove=ev=>{const g=toG(svgPt(svg,ev)),l=cur[cur.length-1];if(Math.hypot(g[0]-l[0],g[1]-l[1])>0.08){cur.push(g);const pth=svg.querySelector('#stk');if(pth)pth.setAttribute('d','M'+cur.map(p=>f.Xp(p[0]).toFixed(1)+' '+f.Yp(p[1]).toFixed(1)).join(' L'))}}};
    svg.onpointerup=()=>{svg.onpointermove=null;if(cur){a.st=cur.map(p=>[+p[0].toFixed(2),+p[1].toFixed(2)]);cur=null;ch();draw()}};
    svg.insertAdjacentHTML('beforeend','<path id="stk" fill="none" stroke="'+PEN+'" stroke-width="3" stroke-linecap="round"/>')}
   const r=el.querySelector('[data-r]');if(r)r.onclick=()=>{a.st=null;ch();draw()}};draw()},
 grade:a=>{const st=a.st;if(!st||st.length<5)return no('Noch keine Skizze.');const xs=st.map(p=>p[0]);if(Math.min(...xs)>0.6||Math.max(...xs)<5.4)return no('Die Skizze muss das ganze Intervall [0; a] abdecken.');
   const at=x=>{let b=null,bd=9;st.forEach(p=>{const d=Math.abs(p[0]-x);if(d<bd){bd=d;b=p}});return bd<0.5?b[1]:NaN};let n=0,good=0,kv=0,sh=[];
   for(let x=0.25;x<=5.8;x+=0.25){const y=at(x);if(isNaN(y))continue;n++;if(Math.abs(y-KV(x)-2)<=0.55)good++;if(Math.abs(y-KV(x))<=0.55)kv++;sh.push(y-KV(x))}
   if(n<15)return no('Die Skizze hat Lücken. Zeichnen Sie in einem Zug von x = 0 bis x = a.');if(good>=0.85*n)return ok('Richtig: K liegt überall um F über K<sub>v</sub>.');
   if(kv>=0.85*n)return no('Das ist K<sub>v</sub> selbst. K liegt um die Fixkosten F höher.');const m=sh.reduce((s,v)=>s+v,0)/sh.length,sd=Math.sqrt(sh.reduce((s,v)=>s+(v-m)**2,0)/sh.length);
   if(sd<0.45)return no('Die Form passt, aber die Verschiebung nicht: K startet bei F und liegt überall um genau F über K<sub>v</sub>.');return no('Noch nicht. K hat dieselbe Form wie K<sub>v</sub>, nur um F nach oben verschoben.')},
 hints:['K(0) = K<sub>v</sub>(0) + F. Wo startet der Graph von K?','Jeder Punkt von K<sub>v</sub> wird um dieselbe Strecke F nach oben gehoben.'],
 sol:'Der Graph von K ist der Graph von K<sub>v</sub>, um F (zwei Kästchen) nach oben verschoben. Er beginnt im Punkt (0 | F).',
 expl:'Zu jedem x kommt derselbe Betrag F dazu. Eine additive Konstante verschiebt den Graphen senkrecht, die Form bleibt gleich. Bei der Bewertung zählt: Start bei F, gleiche Form, überall derselbe Abstand.',
 solFig(d){const go=()=>anim(2200,k=>{const f=fig8(null,k);d.style.background='var(--paper)';d.innerHTML=f.s+'<div class="figcap" style="color:#5C6478"><span>Grün: K = K<sub>v</sub> + F, überall zwei Kästchen höher</span><button class="btn sec sm" style="color:#1F2A44" data-rp>nochmal</button></div>';d.querySelector('[data-rp]').onclick=go});go()}}]});

/* 9 */
T1.push({nr:9,title:'Erdgas',items:[{id:'A9',type:'input',gk:'FA 2.2*',
 q:'Die Kosten eines Haushalts für den Verbrauch von Erdgas setzen sich aus einer Grundgebühr und einem Geldbetrag für die Anzahl der verbrauchten Kilowattstunden (kWh) zusammen. Pro verbrauchter kWh ist jeweils der gleiche Geldbetrag zu zahlen.<br><br>In der nachstehenden Tabelle sind die jährlichen Kosten für zwei verschiedene Verbrauchswerte angegeben.<table class="tbl"><tr><th>Verbrauch (in kWh)</th><th>jährliche Kosten (in Euro)</th></tr><tr><td>12 500</td><td>598</td></tr><tr><td>15 000</td><td>708</td></tr></table><b>Aufgabenstellung:</b><br>Geben Sie die Grundgebühr (in Euro) und den Geldbetrag pro verbrauchter kWh (in Cent) an.',
 fields:[IN('Grundgebühr:','Euro',100,'Grundgebühr in Euro'),IN('Geldbetrag pro verbrauchter kWh:','Cent',100,'Cent pro kWh')],
 grade:a=>{const v=(a.v||[]).map(numP);if(v.every(isNaN))return no('Noch nichts eingetragen.');const g=Math.abs(v[0]-48)<0.01,c=Math.abs(v[1]-4.4)<0.001;if(g&&c)return ok('Beides richtig.');
   if(g&&Math.abs(v[1]-0.044)<1e-6)return no('0,044 sind Euro. Gefragt ist der Betrag in Cent.');if(c)return no('Der Preis pro kWh stimmt. Die Grundgebühr: 598 – 12 500 · 0,044.');return no('Noch nicht.')},
 hints:['2 500 kWh mehr kosten 110 € mehr.','Grundgebühr = Gesamtkosten – Verbrauch · Preis pro kWh.'],
 sol:'Grundgebühr: 48 Euro &nbsp; Geldbetrag pro kWh: 4,4 Cent',
 expl:'Steigung: '+fr('708 – 598','15 000 – 12 500')+' = '+fr(110,2500)+' = 0,044 € = 4,4 Cent pro kWh. Grundgebühr: 598 – 12 500 · 0,044 = 598 – 550 = 48 €.'}]});

/* 10 */
T1.push({nr:10,title:'Weintank',items:[{id:'A10',type:'lueck',both:true,gk:'FA 3.4*',
 q:'Ein bestimmter Weintank wird ausgepumpt.<br><br>Die Funktion D: ℝ<sup>+</sup> → ℝ<sup>+</sup> ordnet der konstanten Auspumprate v die Dauer D(v), die für das vollständige Auspumpen dieses Weintanks benötigt wird, zu (v in L/h, D(v) in h).<br><br>Bei der Auspumprate v = 200 L/h werden 10 h für das vollständige Auspumpen dieses Weintanks benötigt.<br><br><b>Aufgabenstellung:</b><br>Ergänzen Sie die Textlücken im nachstehenden Satz durch Ankreuzen des jeweils zutreffenden Satzteils so, dass eine richtige Aussage entsteht.',
 sentence:'Die Funktion D beschreibt {1} Proportionalität und es gilt: {2}.',g1:['eine direkte','keine','eine indirekte'],g2:['D(v) = '+fr('2 000','v'),'D(v) = '+fr('2 000','2 000 + v'),'D(v) = 2 000 · v'],ans:[2,0],
 hints:['Doppelte Pumprate, wie lange dauert es dann?','Im Tank sind 200 · 10 Liter.'],
 sol:'① eine indirekte &nbsp;&nbsp; ② D(v) = '+fr('2 000','v'),
 expl:'Im Tank sind 200 L/h · 10 h = 2 000 L. Dauer = Menge / Rate, also D(v) = 2 000 / v. Doppelte Rate, halbe Zeit: indirekt proportional.'}]});

/* 11 */
T1.push({nr:11,title:'Wirkstoff',items:[{id:'A11',type:'lueck',gk:'FA 5.3*',pm:'[0 / ½ / 1 P.]',
 q:'Lisa nimmt eine Tablette mit einem bestimmten Wirkstoff ein. Es wird angenommen, dass der Wirkstoff in Lisas Körper ab Beobachtungsbeginn exponentiell abgebaut wird.<br><br>Die Menge dieses Wirkstoffs in Lisas Körper in Abhängigkeit von der Zeit t kann modellhaft durch die Funktion d beschrieben werden.<div class="formula">d(t) = a · ℯ<sup>λ · t</sup> &nbsp; mit a ∈ ℝ und λ ∈ ℝ\\{0}</div>t … Zeit in h mit t = 0 für den Beobachtungsbeginn<br>d(t) … Menge des Wirkstoffs in Lisas Körper zum Zeitpunkt t in Mikrogramm<br><br><b>Aufgabenstellung:</b><br>Ergänzen Sie die Textlücken im nachstehenden Satz durch Ankreuzen des jeweils zutreffenden Satzteils so, dass eine richtige Aussage entsteht.',
 sentence:'Es gilt {1} und {2}.',g1:['a &lt; 0','a = 0','a &gt; 0'],g2:['λ &lt; 0','λ ∈ (0; 1)','λ &gt; 1'],ans:[2,0],
 hints:['a = d(0): Wie viel Wirkstoff ist am Anfang im Körper?','Abbau heißt: Die Funktion fällt. Welches Vorzeichen braucht dafür der Exponent?'],
 sol:'① a &gt; 0 &nbsp;&nbsp; ② λ &lt; 0',
 expl:'d(0) = a ist die Anfangsmenge, und die ist positiv. ℯ<sup>λ · t</sup> fällt nur für λ &lt; 0. Bei λ ∈ (0; 1) würde der Wirkstoff zunehmen, nur langsamer.'}]});

/* 12 */
T1.push({nr:12,title:'Sinusfunktion',items:[{id:'A12',type:'input',gk:'FA 6.3*',
 q:'Gegeben ist eine Sinusfunktion f mit f(x) = 5 · sin(b · x) mit b ∈ ℝ<sup>+</sup>. Die (kleinste) Periodenlänge von f wird mit T bezeichnet.<br><br><b>Aufgabenstellung:</b><br>Ermitteln Sie den Funktionswert f('+fr('3 · T',4)+').',
 fields:[IN('<span class="b6">f('+fr('3 · T',4)+') =</span>','',100,'Funktionswert')],
 grade:a=>{const v=num((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(v===-5)return ok('Richtig: Nach drei Viertel der Periode ist der Sinus am Tiefpunkt.');if(v===5)return no('Nach einem Viertel der Periode wäre es 5. Nach drei Vierteln ist es der Tiefpunkt.');if(v===0)return no('0 gilt nach einer halben und nach einer ganzen Periode.');return no('Noch nicht.')},
 hints:['Teilen Sie eine Periode in vier Viertel: 0, Hochpunkt, 0, Tiefpunkt, 0.'],
 sol:'f('+fr('3 · T',4)+') = –5',
 expl:'b · T = 2π, also b · '+fr('3 · T',4)+' = '+fr('3π',2)+'. sin('+fr('3π',2)+') = –1, mal 5 ergibt –5. Das gilt für jedes b.'}]});

/* 13 */
const F13=x=>-0.06*x*x*x-0.2*x*x+1.0*x+1.3,D13=x=>-0.18*x*x-0.4*x+1,XA=-0.9,XB=2.5,XP=1.0370;
function fig13(pt,extra){const pl=P({W:420,H:230,x0:-1.7,x1:3.9,y0:-0.6,y1:2.7,l:10,r:10,t:10,b:12});let s='<svg viewBox="0 0 420 230" style="max-width:420px;margin:10px auto" role="img" aria-label="Graph von f mit den Punkten A und B">';
  s+='<line x1="'+pl.sx(-1.7)+'" y1="'+pl.sy(0)+'" x2="'+pl.sx(3.85)+'" y2="'+pl.sy(0)+'" stroke="'+INK+'" stroke-width="1.3"/><line x1="'+pl.sx(0)+'" y1="'+pl.sy(-0.6)+'" x2="'+pl.sx(0)+'" y2="'+pl.sy(2.65)+'" stroke="'+INK+'" stroke-width="1.3"/><text x="'+(pl.sx(3.8))+'" y="'+(pl.sy(0)-6)+'" font-size="12" font-style="italic" fill="'+INK+'">x</text><text x="'+(pl.sx(0)+6)+'" y="'+(pl.sy(2.5))+'" font-size="11" fill="'+INK+'">f(x)</text><text x="'+(pl.sx(0)-12)+'" y="'+(pl.sy(0)+14)+'" font-size="11" fill="'+INK+'">O</text>';
  if(extra)s+=extra(pl);
  s+='<path d="'+pl.path(F13,-1.45,3.6)+'" fill="none" stroke="'+INK+'" stroke-width="2"/><text x="'+pl.sx(2.95)+'" y="'+pl.sy(1.2)+'" font-size="12" font-style="italic" fill="'+INK+'">f</text>';
  [['A',XA,-16,-6],['B',XB,8,-4]].forEach(q=>{s+='<line x1="'+pl.sx(q[1])+'" y1="'+pl.sy(0)+'" x2="'+pl.sx(q[1])+'" y2="'+pl.sy(F13(q[1]))+'" stroke="'+INK+'" stroke-width=".7"/><circle cx="'+pl.sx(q[1])+'" cy="'+pl.sy(F13(q[1]))+'" r="4" fill="'+INK+'"/><text x="'+(pl.sx(q[1])+q[2])+'" y="'+(pl.sy(F13(q[1]))+q[3])+'" font-size="12" font-style="italic" fill="'+INK+'">'+q[0]+'</text><text x="'+pl.sx(q[1])+'" y="'+(pl.sy(0)+14)+'" font-size="11" font-style="italic" fill="'+INK+'" text-anchor="middle">x<tspan font-size="8" dy="2">'+q[0]+'</tspan></text>'});
  if(pt!=null)s+='<circle cx="'+pl.sx(pt)+'" cy="'+pl.sy(F13(pt))+'" r="6" fill="'+PEN+'"/><text x="'+(pl.sx(pt)-4)+'" y="'+(pl.sy(F13(pt))-12)+'" font-size="13" font-weight="700" font-style="italic" fill="'+PEN+'">P</text>';
  return {s:s+'</svg>',pl}}
T1.push({nr:13,title:'Differenzen- und Differenzialquotient',items:[{id:'A13',gk:'AN 1.3*',
 q:'Gegeben sind der Graph einer Polynomfunktion f sowie die Punkte A = (x<sub>A</sub> | f(x<sub>A</sub>)) und B = (x<sub>B</sub> | f(x<sub>B</sub>)).<br><br>Für den Punkt P = (x<sub>P</sub> | f(x<sub>P</sub>)) gilt: f′(x<sub>P</sub>) = '+fr('f(x<sub>B</sub>) – f(x<sub>A</sub>)','x<sub>B</sub> – x<sub>A</sub>')+'<br><br><b>Aufgabenstellung:</b><br>Markieren Sie in der obigen Abbildung den Punkt P. <span style="opacity:.7">(Tippen oder ziehen: Der Punkt bleibt auf dem Graphen.)</span>',
 widget(el,a,ch,lock){const draw=()=>{const f=fig13(a.x);el.innerHTML=f.s;const svg=el.querySelector('svg');dragOn(svg,lock,([x])=>{const vx=Math.round(Math.max(-1.4,Math.min(3.5,(x-f.pl.l)/(420-f.pl.l-f.pl.r)*5.6-1.7))*20)/20;if(vx!==a.x){a.x=vx;ch();draw()}})};draw()},
 grade:a=>{if(a.x==null)return no('Noch kein Punkt markiert.');if(Math.abs(a.x-XP)<=0.2)return ok('Richtig: Dort ist die Tangente parallel zur Strecke AB.');
   if(Math.abs(a.x-1.5)<=0.15)return no('Das ist der Hochpunkt, dort ist die Tangente waagrecht. Die Sekante AB steigt aber.');if(Math.abs(a.x-(XA+XB)/2)<=0.15)return no('Die Mitte zwischen x<sub>A</sub> und x<sub>B</sub> passt nur bei Parabeln. Suchen Sie die Stelle, an der die Tangente parallel zu AB ist.');return no('Noch nicht. Legen Sie gedanklich das Lineal auf AB und schieben Sie es parallel, bis es den Graphen nur noch berührt.')},
 hints:['Links steht die Tangentensteigung, rechts die Steigung der Sekante AB.','Gesucht ist der Punkt, an dem die Tangente parallel zu AB verläuft.'],
 sol:'P liegt dort, wo die Tangente an f parallel zur Sekante AB ist: links vom Hochpunkt, bei x ≈ 1 in dieser Zeichnung.',
 expl:'Der Differenzenquotient ist die Steigung der Sekante AB, der Differenzialquotient f′(x<sub>P</sub>) die Steigung der Tangente in P. Gleiche Steigung heißt parallel. Man verschiebt die Sekante parallel, bis sie den Graphen berührt.',
 solFig(d){const kAB=(F13(XB)-F13(XA))/(XB-XA);const go=()=>anim(2600,k=>{const sh=Math.min(1,k*1.25),f=fig13(k>0.8?XP:null,pl=>{const yA=F13(XA),dy=(F13(XP)-kAB*(XP-XA)-yA)*sh,L=x=>yA+kAB*(x-XA);
    return '<line x1="'+pl.sx(-1.6)+'" y1="'+pl.sy(L(-1.6))+'" x2="'+pl.sx(3.8)+'" y2="'+pl.sy(L(3.8))+'" stroke="#C2410C" stroke-width="1.4"/><line x1="'+pl.sx(-1.6)+'" y1="'+pl.sy(L(-1.6)+dy)+'" x2="'+pl.sx(3.8)+'" y2="'+pl.sy(L(3.8)+dy)+'" stroke="#2E8B57" stroke-width="1.8" stroke-dasharray="6 4"/>'});
   d.style.background='var(--paper)';d.innerHTML=f.s+'<div class="figcap" style="color:#5C6478"><span>Sekante AB (orange) parallel verschieben, bis sie den Graphen berührt (grün)</span><button class="btn sec sm" style="color:#1F2A44" data-rp>nochmal</button></div>';d.querySelector('[data-rp]').onclick=go});go()}}]});

/* 14 */
T1.push({nr:14,title:'Temperaturverlauf',items:[{id:'A14',type:'input',gk:'AN 1.3*',
 q:'An einem bestimmten Tag wurde bei einer Messstation von 0 Uhr bis 24 Uhr die Temperatur der Luft gemessen.<br><br>Der Temperaturverlauf im Zeitraum von 0 Uhr bis 24 Uhr kann durch die Funktion T modelliert werden.<br>t … Zeit in h mit t = 0 für 0 Uhr<br>T(t) … Temperatur zum Zeitpunkt t in °C<br><br>Um 12 Uhr war die Temperatur um 9 °C höher als um 0 Uhr.<br>Der Differenzenquotient von T im gesamten Zeitintervall [0 h; 24 h] betrug 0,1 °C/h.<br><br><b>Aufgabenstellung:</b><br>Berechnen Sie den Differenzenquotienten von T für das Zeitintervall [12 h; 24 h].',
 fields:[IN('','°C/h',110,'Differenzenquotient')],
 grade:a=>{const v=num((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(Math.abs(v+0.55)<1e-9)return ok('Richtig: –0,55 °C/h.');if(Math.abs(v-0.55)<1e-9)return no('Vorzeichen: Am Nachmittag und in der Nacht fällt die Temperatur insgesamt um 6,6 °C.');if(Math.abs(v+6.6)<1e-9)return no('–6,6 °C ist die Änderung. Der Differenzenquotient teilt noch durch 12 h.');return no('Noch nicht.')},
 hints:['Aus dem Differenzenquotienten über den ganzen Tag: T(24) – T(0) = 0,1 · 24.','T(24) – T(12) = (T(24) – T(0)) – (T(12) – T(0)).'],
 sol:'–0,55 °C/h',
 expl:'T(24) – T(0) = 0,1 · 24 = 2,4 °C. Von 12 bis 24 Uhr: 2,4 – 9 = –6,6 °C. Geteilt durch 12 h: –0,55 °C/h.'}]});

/* 15 */
const P15=x=>0.6*(x*x-1.4*1.4);
function fig15(){const pl=P({W:300,H:200,x0:-2.6,x1:2.6,y0:-1.6,y1:3.4,l:10,r:10,t:8,b:10});let s='<svg viewBox="0 0 300 200" style="max-width:280px;margin:10px auto" role="img" aria-label="Nach oben offene Parabel mit Nullstellen minus a und a">';
  s+='<line x1="'+pl.sx(-2.6)+'" y1="'+pl.sy(0)+'" x2="'+pl.sx(2.55)+'" y2="'+pl.sy(0)+'" stroke="'+INK+'" stroke-width="1.3"/><line x1="'+pl.sx(0)+'" y1="'+pl.sy(-1.6)+'" x2="'+pl.sx(0)+'" y2="'+pl.sy(3.35)+'" stroke="'+INK+'" stroke-width="1.3"/>';
  s+='<path d="'+pl.path(P15,-2.55,2.55)+'" fill="none" stroke="'+INK+'" stroke-width="2"/><g font-size="11" font-style="italic" fill="'+INK+'"><text x="'+(pl.sx(-1.4)-14)+'" y="'+(pl.sy(0)+14)+'">–a</text><text x="'+(pl.sx(1.4)+3)+'" y="'+(pl.sy(0)+14)+'">a</text><text x="'+(pl.sx(0)-12)+'" y="'+(pl.sy(0)+14)+'" font-style="normal">O</text><text x="'+(pl.sx(-2.2))+'" y="'+pl.sy(2.6)+'">f</text><text x="'+(pl.sx(2.45))+'" y="'+(pl.sy(0)-6)+'">x</text><text x="'+(pl.sx(0)+5)+'" y="'+pl.sy(3.1)+'" font-style="normal">f(x)</text></g>';return s+'</svg>'}
T1.push({nr:15,title:'Stammfunktion',items:[{id:'A15',type:'input',gk:'AN 3.3*',pm:'[0 / ½ / 1 P.]',
 q:'In der nachstehenden Abbildung ist der Graph einer quadratischen Funktion f dargestellt.'+fig15()+'Die Funktion F ist eine Stammfunktion von f.<br><br>Im dargestellten Bereich liegen genau eine Maximumstelle x<sub>max</sub> und genau eine Wendestelle x<sub>W</sub> der Funktion F.<br><br><b>Aufgabenstellung:</b><br>Geben Sie x<sub>max</sub> und x<sub>W</sub> an.',
 fields:[IN('<span class="b6">x<sub>max</sub> =</span>','',100,'x max',{text:1}),IN('<span class="b6">x<sub>W</sub> =</span>','',100,'x W',{text:1})],
 grade:a=>{const c=s=>PK.norm(String(s||'')).replace(/\s|\*/g,'').toLowerCase().replace(/^1a$/,'a').replace(/^-1a$/,'-a');const v=(a.v||[]).map(c);if(!v[0]&&!v[1])return no('Noch nichts eingetragen.');
   const m=v[0]==='-a',w=v[1]==='0';if(m&&w)return ok('Beides richtig.');let msg=[];if(v[0]==='a')msg.push('Bei a wechselt f von – nach +: Dort hat F ein Minimum.');if(m)msg.push('x<sub>max</sub> stimmt.');if(w)msg.push('x<sub>W</sub> stimmt.');else if(v[1]&&v[1]!=='0')msg.push('Wendestelle von F = Extremstelle von f, also der Scheitel.');
   return [(m?.5:0)+(w?.5:0),msg.join(' ')||'Noch nicht.']},
 hints:['f ist die Ableitung von F. Eine Maximumstelle von F ist eine Nullstelle von f mit Vorzeichenwechsel von + nach –.','Eine Wendestelle von F ist eine Extremstelle von F′ = f.'],
 sol:'x<sub>max</sub> = –a &nbsp; x<sub>W</sub> = 0',
 expl:'Beim Ableiten rutscht alles eine Stufe weiter (Nullstelle, Extremstelle, Wendestelle). F′ = f. Bei –a wechselt f von + nach –: F steigt, dann fällt, also Maximum. Bei a ist es umgekehrt, das wäre ein Minimum. Der Scheitel von f bei 0 ist die Extremstelle von F′, also die Wendestelle von F.'}]});

/* 16 */
const F16=x=>0.1*x*x*x+0.645*x*x+0.36*x-2.6;
function fig16(){const pl=P({W:300,H:220,x0:-5.6,x1:3.6,y0:-3.5,y1:2.6,l:10,r:10,t:8,b:10});let s='<svg viewBox="0 0 300 220" style="max-width:300px;margin:10px auto" role="img" aria-label="Graph einer Polynomfunktion dritten Grades">';
  for(let x=-5;x<=3;x++)s+='<line x1="'+pl.sx(x)+'" y1="'+pl.sy(-3.4)+'" x2="'+pl.sx(x)+'" y2="'+pl.sy(2.5)+'" stroke="'+GRID+'"/>';for(let y=-3;y<=2;y++)s+='<line x1="'+pl.sx(-5.5)+'" y1="'+pl.sy(y)+'" x2="'+pl.sx(3.5)+'" y2="'+pl.sy(y)+'" stroke="'+GRID+'"/>';
  s+='<line x1="'+pl.sx(-5.6)+'" y1="'+pl.sy(0)+'" x2="'+pl.sx(3.55)+'" y2="'+pl.sy(0)+'" stroke="'+INK+'" stroke-width="1.3"/><line x1="'+pl.sx(0)+'" y1="'+pl.sy(-3.5)+'" x2="'+pl.sx(0)+'" y2="'+pl.sy(2.55)+'" stroke="'+INK+'" stroke-width="1.3"/>';
  for(let x=-5;x<=3;x++)if(x)s+='<text x="'+pl.sx(x)+'" y="'+(pl.sy(0)+12)+'" font-size="9" fill="'+INK+'" text-anchor="middle">'+(x<0?'–'+(-x):x)+'</text>';for(let y=-3;y<=2;y++)if(y)s+='<text x="'+(pl.sx(0)-4)+'" y="'+(pl.sy(y)+3)+'" font-size="9" fill="'+INK+'" text-anchor="end">'+(y<0?'–'+(-y):y)+'</text>';
  s+='<path d="'+pl.path(F16,-5.5,2.75)+'" fill="none" stroke="'+INK+'" stroke-width="2"/><text x="'+pl.sx(2.3)+'" y="'+pl.sy(2)+'" font-size="11" font-style="italic" fill="'+INK+'">f</text>';return s+'</svg>'}
T1.push({nr:16,title:'Ableitungen',items:[{id:'A16',type:'mc',gk:'AN 3.3*',
 q:'Nachstehend ist ein Ausschnitt des Graphen der Polynomfunktion f dargestellt.'+fig16()+'Die unten angeführten Aussagen betreffen Werte der 1. und 2. Ableitung von f.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden zutreffenden Aussagen an.',
 opts:['Für alle x aus dem Intervall [–5; –3] ist f′(x) negativ.','Für alle x aus dem Intervall [–5; –3] ist f″(x) negativ.','Es gibt ein x aus dem Intervall [–1; 1], für das f′(x) = 0 gilt.','Es gibt ein x aus dem Intervall [–1; 1], für das f″(x) = 0 gilt.','f′(1) ist negativ.'],right:[1,2],
 hints:['f′ &lt; 0 heißt: fallend. f″ &lt; 0 heißt: rechtsgekrümmt.','Wo liegen der Hochpunkt, der Tiefpunkt und der Wendepunkt?'],
 sol:'f″(x) &lt; 0 für alle x ∈ [–5; –3]; es gibt ein x ∈ [–1; 1] mit f′(x) = 0',
 expl:'Auf [–5; –3] steigt f zuerst bis zum Hochpunkt bei etwa –4 und fällt dann, f′ ist also nicht überall negativ. Der ganze Bogen ist dort rechtsgekrümmt, f″ &lt; 0. Der Tiefpunkt liegt bei etwa –0,3, dort ist f′ = 0. Der Wendepunkt liegt zwischen Hoch- und Tiefpunkt bei etwa –2, also nicht in [–1; 1]. Bei x = 1 steigt f, f′(1) &gt; 0.'}]});

/* 17 */
const I=(a,b)=>'∫<sub>'+a+'</sub><sup>'+b+'</sup> f(x) dx';
T1.push({nr:17,title:'Abschätzung eines bestimmten Integrals',items:[{id:'A17',type:'mc',gk:'AN 4.1*',
 q:'Nachstehend ist eine Wertetabelle der Polynomfunktion f gegeben.<table class="tbl"><tr><th>x</th><th>f(x)</th></tr>'+[[0,1],[1,3],[2,5],[3,8],[4,9],[5,11]].map(r=>'<tr><td>'+r[0]+'</td><td>'+r[1]+'</td></tr>').join('')+'</table>Im Intervall [0; 5] ist f streng monoton steigend.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden zutreffenden Aussagen an.',
 opts:['0 &lt; '+I(0,5)+' &lt; 5',I(0,5)+' &lt; 5 · f(5)','3 · f(3) + 2 · f(5) &lt; '+I(0,5),'1 &lt; '+I(0,5)+' &lt; 11','1 · (f(0) + f(1) + f(2) + f(3) + f(4)) &lt; '+I(0,5)],right:[1,4],
 hints:['Streng monoton steigend: Auf jedem Streifen der Breite 1 liegt f zwischen dem linken und dem rechten Tabellenwert.','Untersumme und Obersumme ausrechnen.'],
 sol:I(0,5)+' &lt; 5 · f(5); 1 · (f(0) + … + f(4)) &lt; '+I(0,5),
 expl:'Untersumme: 1 + 3 + 5 + 8 + 9 = 26. Obersumme: 3 + 5 + 8 + 9 + 11 = 36. Das Integral liegt zwischen 26 und 36. Damit ist es kleiner als 5 · 11 = 55 und größer als die Untersumme. 3 · f(3) + 2 · f(5) = 46 ist zu groß, 5 und 11 sind zu klein.'}]});

/* 18 */
const V18='0.0008*@^3-0.108*@^2+2.7*@';
T1.push({nr:18,title:'Zurückgelegter Weg',items:[{id:'A18',type:'input',gk:'AN 4.3',
 q:'Die Geschwindigkeit eines bestimmten Fahrzeugs wird durch die Funktion v modelliert.<div class="formula">v(t) = 0,0008 · t³ – 0,108 · t² + 2,7 · t &nbsp; mit 0 ≤ t ≤ 33</div>t … Zeit in s<br>v(t) … Geschwindigkeit zum Zeitpunkt t in m/s<br><br>Nach 15 s erreicht das Fahrzeug seine Höchstgeschwindigkeit.<br><br><b>Aufgabenstellung:</b><br>Berechnen Sie die Länge des Weges, den das Fahrzeug bis zum Erreichen der Höchstgeschwindigkeit zurückgelegt hat, in Metern.',
 fields:[IN('','m',150,'Weg in Metern')],
 grade:a=>{const s=(a.v||[])[0];const v=/[∫a-z]/i.test(String(s||''))?PK.fx(s,{v:V18}):num(s);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(Math.abs(v-192.375)<=0.6)return ok('Richtig: rund 192 m.');
   if(Math.abs(v-24.3)<0.2)return no('Das ist v(15), die Höchstgeschwindigkeit in m/s. Der Weg ist das Integral.');if(Math.abs(v-(0.0024*225-0.216*15+2.7))<0.05)return no('Das ist v′(15). Gesucht ist ∫ v.');return no('Noch nicht. Integrieren Sie v von 0 bis 15.')},
 hints:['Weg = Integral der Geschwindigkeit.','Grenzen: vom Start t = 0 bis t = 15.'],
 sol:'∫<sub>0</sub><sup>15</sup> v(t) dt = 192,375 … ≈ 192 m',
 expl:'Stammfunktion: 0,0002 · t<sup>4</sup> – 0,036 · t³ + 1,35 · t². Bei t = 15: 10,125 – 121,5 + 303,75 = 192,375. Bei t = 0 ist sie 0. Der Weg beträgt rund 192 m.'}]});

/* 19 */
function fig19(){const sx=x=>20+(x-117)*20;let s='<svg viewBox="0 0 420 120" style="max-width:440px;margin:10px auto" role="img" aria-label="Boxplot: Minimum 118, erstes Quartil 118, Median 120, drittes Quartil 127, Maximum 135">';
  for(let x=117;x<=135;x++)s+='<line x1="'+sx(x)+'" y1="10" x2="'+sx(x)+'" y2="88" stroke="'+GRID+'"/><text x="'+sx(x)+'" y="102" font-size="8.5" fill="'+INK+'" text-anchor="middle">'+x+'</text>';
  s+='<line x1="'+sx(116.6)+'" y1="88" x2="'+sx(135.6)+'" y2="88" stroke="'+INK+'"/><rect x="'+sx(118)+'" y="22" width="'+(sx(127)-sx(118))+'" height="44" fill="#BFC4CC" stroke="'+INK+'" stroke-width="1.5"/><line x1="'+sx(120)+'" y1="22" x2="'+sx(120)+'" y2="66" stroke="'+INK+'" stroke-width="1.5"/><line x1="'+sx(127)+'" y1="44" x2="'+sx(135)+'" y2="44" stroke="'+INK+'" stroke-width="1.5"/><line x1="'+sx(135)+'" y1="26" x2="'+sx(135)+'" y2="62" stroke="'+INK+'" stroke-width="2"/><text x="'+sx(135)+'" y="116" font-size="9" fill="'+INK+'" text-anchor="end">Körpergröße in cm</text>';return s+'</svg>'}
T1.push({nr:19,title:'Körpergröße',items:[{id:'A19',type:'mc',gk:'WS 1.3*',
 q:'Von 200 Kindern wurden die Körpergrößen auf Zentimeter genau ermittelt. Die ermittelten Messdaten sind im nachstehenden Boxplot dargestellt.'+fig19()+'<b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden Aussagen an, die auf jeden Fall zutreffen.',
 opts:['Mindestens 25 % der Kinder haben eine ermittelte Körpergröße von genau 118 cm.','Mindestens 75 % der Kinder haben eine ermittelte Körpergröße von höchstens 127 cm.','Mindestens 75 % der Kinder haben eine ermittelte Körpergröße von mindestens 120 cm.','Es gibt genau ein Kind, das eine ermittelte Körpergröße von 135 cm hat.','Es gibt Kinder, die eine ermittelte Körpergröße von genau 125 cm haben.'],right:[0,1],
 hints:['Ablesen: Minimum, Q<sub>1</sub>, Median, Q<sub>3</sub>, Maximum. Was fällt beim linken Rand auf?','Minimum und erstes Quartil sind beide 118.'],
 sol:'Mindestens 25 % genau 118 cm; mindestens 75 % höchstens 127 cm',
 expl:'Minimum = Q<sub>1</sub> = 118. Mindestens ein Viertel liegt also zwischen 118 und 118, ist genau 118 cm groß. Q<sub>3</sub> = 127: mindestens 75 % sind höchstens 127 cm. Ab dem Median 120 sind nur mindestens 50 % mindestens 120 cm. Wie viele Kinder genau 135 oder 125 cm haben, zeigt ein Boxplot nicht.'}]});

/* 20 */
T1.push({nr:20,title:'Statistische Kennzahlen',items:[{id:'A20',type:'lueck',gk:'WS 1.3*',pm:'[0 / ½ / 1 P.]',
 q:'Gegeben ist eine geordnete Datenliste mit 6 Zahlen (n &gt; 3).<table class="tbl"><tr><td>n</td><td>n + 1</td><td>n + 2</td><td>n + 3</td><td>2 · n</td><td>3 · n</td></tr></table><b>Aufgabenstellung:</b><br>Ergänzen Sie die Textlücken im nachstehenden Satz durch Ankreuzen der jeweils zutreffenden Satzteile so, dass eine richtige Aussage entsteht.',
 sentence:'Das arithmetische Mittel der Datenliste beträgt {1}; die Spannweite der Datenliste beträgt {2}.',g1:['9 · n + 6',fr('9 · n',6),fr('9 · n + 6',6)],g2:['n','2 · n','3 · n'],ans:[2,1],
 hints:['Alle sechs Werte addieren und durch 6 teilen.','Spannweite = größter Wert – kleinster Wert.'],
 sol:'① '+fr('9 · n + 6',6)+' &nbsp;&nbsp; ② 2 · n',
 expl:'Summe: 4 · n + 6 + 2 · n + 3 · n = 9 · n + 6, durch 6 geteilt ergibt das Mittel. Spannweite: 3 · n – n = 2 · n.'}]});

/* 21 */
T1.push({nr:21,title:'Vogelzählung',items:[{id:'A21',type:'input',gk:'WS 2.2*',
 q:'In einem bestimmten Gebiet wird von einer Tierschutzorganisation eine Vogelzählung durchgeführt.<br><br>Die bis zu einem bestimmten Zeitpunkt erhobenen Ergebnisse dieser Vogelzählung sind in der nachstehenden Tabelle angegeben.<table class="tbl"><tr><th>Vogelart</th><th>Anzahl</th></tr><tr><td>Kohlmeise</td><td>17 427</td></tr><tr><td>Amsel</td><td>9 958</td></tr><tr><td>sonstige Vögel</td><td>83 580</td></tr></table>Mithilfe der in der obigen Tabelle angegebenen Werte wird der Schätzwert p für die Wahrscheinlichkeit ermittelt, dass der nächste gesichtete Vogel eine Kohlmeise ist.<br><br><b>Aufgabenstellung:</b><br>Ermitteln Sie p.',
 fields:[IN('<span class="b6">p =</span>','',140,'p')],
 grade:a=>{const v=numP((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(inr(v,0.1565,0.1576))return ok('Richtig: p ≈ 0,157.');if(inr(v,0.63,0.64))return no('Die sonstigen Vögel gehören auch zur Gesamtzahl.');if(inr(v,0.205,0.21))return no('Geteilt wird durch alle Vögel, nicht nur durch die sonstigen.');return no('Noch nicht.')},
 hints:['Relative Häufigkeit: Kohlmeisen durch alle gezählten Vögel.'],
 sol:'p = '+fr('17 427','110 965')+' = 0,157…',
 expl:'Insgesamt wurden 17 427 + 9 958 + 83 580 = 110 965 Vögel gezählt. Die relative Häufigkeit der Kohlmeisen ist der Schätzwert: 17 427 / 110 965 ≈ 0,157, also rund 15,7 %.'}]});

/* 22 */
T1.push({nr:22,title:'Brettspiel',items:[{id:'A22',type:'zuord',gk:'WS 2.3*',pm:'[0 / ½ / 1 P.]',
 q:'Lisa spielt gegen Peter ein bestimmtes Brettspiel, bei dem man entweder gewinnt oder verliert. Erfahrungsgemäß gewinnt Lisa jede Partie unabhängig von den anderen Partien mit einer Wahrscheinlichkeit von 60 %.<br><br>An einem bestimmten Tag spielt Lisa n Partien dieses Brettspiels gegen Peter (n &gt; 2).<br><br><b>Aufgabenstellung:</b><br>Ordnen Sie den vier Wahrscheinlichkeiten jeweils das mit dieser Wahrscheinlichkeit eintretende Ereignis aus A bis F zu.',
 rows:[['1 – 0,6<sup>n</sup>','F'],['1 – 0,4<sup>n</sup>','C'],['n · 0,6<sup>n – 1</sup> · 0,4 + 0,6<sup>n</sup>','D'],['0,4<sup>n</sup>','B']],
 opts:[['A','Lisa gewinnt alle Partien.'],['B','Lisa verliert alle Partien.'],['C','Lisa gewinnt mindestens 1 Partie.'],['D','Lisa verliert höchstens 1 Partie.'],['E','Lisa gewinnt höchstens 1 Partie.'],['F','Lisa verliert mindestens 1 Partie.']],
 hints:['0,6<sup>n</sup>: alle gewonnen. 0,4<sup>n</sup>: alle verloren.','1 – P(alle gewonnen) ist das Gegenereignis „nicht alle gewonnen“.'],
 sol:'1 – 0,6<sup>n</sup> → F &nbsp; 1 – 0,4<sup>n</sup> → C &nbsp; n · 0,6<sup>n – 1</sup> · 0,4 + 0,6<sup>n</sup> → D &nbsp; 0,4<sup>n</sup> → B',
 expl:'„Nicht alle gewonnen“ heißt „mindestens eine verloren“ (F). „Nicht alle verloren“ heißt „mindestens eine gewonnen“ (C). Der dritte Term addiert „genau eine verloren“ und „keine verloren“, das ist „höchstens eine verloren“ (D). 0,4<sup>n</sup> heißt: jede Partie verloren (B).'}]});

/* 23 */
function fig23(){let s='<svg viewBox="0 0 200 200" style="max-width:190px;margin:10px auto" role="img" aria-label="Glücksrad mit sechs gleich großen Sektoren, fünf weiß mit 1 Euro, einer grau mit minus 5 Euro">';const c=100,r=86;
  for(let i=0;i<6;i++){const a0=(150+i*60)*Math.PI/180,a1=(210+i*60)*Math.PI/180,g=i===0;s+='<path d="M'+c+' '+c+' L'+(c+r*Math.cos(a0))+' '+(c+r*Math.sin(a0))+' A'+r+' '+r+' 0 0 1 '+(c+r*Math.cos(a1))+' '+(c+r*Math.sin(a1))+' Z" fill="'+(g?'#B9BCC2':'#fff')+'" stroke="'+INK+'"/>';
   const am=(180+i*60)*Math.PI/180;s+='<text x="'+(c+56*Math.cos(am))+'" y="'+(c+56*Math.sin(am)+4)+'" font-size="12" text-anchor="middle" fill="'+INK+'">'+(g?'€ –5':'€ 1')+'</text>'}
  return s+'<line x1="100" y1="100" x2="132" y2="74" stroke="'+INK+'" stroke-width="3"/><circle cx="100" cy="100" r="4" fill="'+INK+'"/></svg>'}
T1.push({nr:23,title:'Glücksrad',items:[{id:'A23',type:'lueck',both:true,gk:'WS 3.1*',
 q:'In der Mitte des unten abgebildeten Glücksrads ist ein drehbarer Zeiger montiert. Für jede Drehung des Zeigers gilt:<ul><li>Der Zeiger bleibt in jedem Sektor mit der Wahrscheinlichkeit '+fr(1,6)+' stehen.</li><li>Man gewinnt € 1, wenn der Zeiger nach dem Drehen in einem weißen Sektor stehen bleibt.</li><li>Man verliert € 5, wenn der Zeiger nach dem Drehen im grauen Sektor stehen bleibt.</li></ul>'+fig23()+'Der Zeiger wird 2-mal gedreht. Die beiden Drehungen sind unabhängig voneinander. Die Zufallsvariable X gibt den gesamten Gewinn bei diesen beiden Drehungen an.<br><br><b>Aufgabenstellung:</b><br>Ergänzen Sie die Textlücken im nachstehenden Satz durch Ankreuzen des jeweils zutreffenden Satzteils so, dass eine richtige Aussage entsteht.',
 sentence:'Die Menge {1} besteht ausschließlich aus allen möglichen Werten, die die Zufallsvariable X annehmen kann; für den Erwartungswert E(X) gilt: {2}.',g1:['{–10; –4; 2}','{–10; –5; –4; 1; 2}','{–10; 2}'],g2:['E(X) = 0','E(X) &lt; 0','E(X) &gt; 0'],ans:[0,0],
 hints:['Zwei Drehungen: zweimal weiß, einmal grau, zweimal grau.','Erwartungswert einer Drehung: '+fr(5,6)+' · 1 + '+fr(1,6)+' · (–5).'],
 sol:'① {–10; –4; 2} &nbsp;&nbsp; ② E(X) = 0',
 expl:'Mögliche Summen: 1 + 1 = 2, 1 – 5 = –4, –5 – 5 = –10. –5 und 1 sind Werte einer einzelnen Drehung. Pro Drehung ist der Erwartungswert '+fr(5,6)+' – '+fr(5,6)+' = 0, für zwei Drehungen ebenso.'}]});

/* 24 */
function fig24(){const b=(n,k,p)=>{let c=1;for(let i=0;i<k;i++)c=c*(n-i)/(i+1);return c*p**k*(1-p)**(n-k)};const one=(ox,lab,p)=>{const sx=k=>ox+30+k*11,sy=v=>120-v*400;let s='';
   for(let v=0;v<=0.25;v+=0.05)s+='<line x1="'+(ox+28)+'" y1="'+sy(v)+'" x2="'+(ox+172)+'" y2="'+sy(v)+'" stroke="'+GRID+'"/><text x="'+(ox+24)+'" y="'+(sy(v)+3)+'" font-size="8" text-anchor="end" fill="'+INK+'">'+Math.round(v*100)+' %</text>';
   for(let k=0;k<=12;k++){s+='<line x1="'+sx(k)+'" y1="120" x2="'+sx(k)+'" y2="'+sy(b(12,k,p))+'" stroke="'+INK+'" stroke-width="2.2"/>';if(k%2===0)s+='<text x="'+sx(k)+'" y="132" font-size="8" text-anchor="middle" fill="'+INK+'">'+k+'</text>'}
   return s+'<line x1="'+(ox+28)+'" y1="120" x2="'+(ox+176)+'" y2="120" stroke="'+INK+'"/><text x="'+(ox+30)+'" y="14" font-size="9" fill="'+INK+'">'+lab+'</text>'};
  return '<svg viewBox="0 0 380 140" style="max-width:420px;margin:10px auto" role="img" aria-label="Zwei gespiegelte Binomialverteilungen">'+one(0,'P(X = k)',0.25)+one(190,'P(Y = k)',0.75)+'</svg>'}
T1.push({nr:24,title:'Wahrscheinlichkeitsverteilungen',items:[{id:'A24',type:'lueck',gk:'WS 3.2*',pm:'[0 / ½ / 1 P.]',
 q:'Gegeben sind die zwei binomialverteilten Zufallsvariablen X und Y.<br><br>Die unten stehenden Abbildungen zeigen die Wahrscheinlichkeitsverteilungen von X und Y. Zu jedem Wert von X gibt es einen Wert von Y, der die gleiche Wahrscheinlichkeit hat wie X, und umgekehrt.<br><br>Es gilt: P(X = k) = P(Y = 12 – k) für alle k = 0, 1, 2, …, 12'+fig24()+'Der Erwartungswert von X wird mit E(X) und die Standardabweichung von X mit σ(X) bezeichnet. Der Erwartungswert von Y wird mit E(Y) und die Standardabweichung von Y mit σ(Y) bezeichnet.<br><br><b>Aufgabenstellung:</b><br>Ergänzen Sie die Textlücken im nachstehenden Satz durch Ankreuzen des jeweils zutreffenden Satzteils so, dass eine richtige Aussage entsteht.',
 sentence:'Bei den beiden binomialverteilten Zufallsvariablen gilt für die Erwartungswerte {1} und für die Standardabweichungen {2}.',g1:['E(X) &lt; E(Y)','E(X) = E(Y)','E(X) &gt; E(Y)'],g2:['σ(X) &lt; σ(Y)','σ(X) = σ(Y)','σ(X) &gt; σ(Y)'],ans:[0,1],
 hints:['Wo liegt jeweils der höchste Balken?','Die eine Verteilung ist das Spiegelbild der anderen. Ändert Spiegeln die Breite?'],
 sol:'① E(X) &lt; E(Y) &nbsp;&nbsp; ② σ(X) = σ(Y)',
 expl:'X liegt um 3, Y um 9: E(X) = 3 &lt; E(Y) = 9. Gespiegelt bleibt die Streuung gleich. Mit Formeln: n · p · (1 – p) ist für p = 0,25 und p = 0,75 derselbe Wert.'}]});

window.T1_2026_01=T1;
})();
