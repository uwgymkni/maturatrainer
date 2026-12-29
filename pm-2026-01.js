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
 fields:[IN('<span class="b6">N =</span>','',240,'Formel für N',{text:1,ph:'mit P'})],preview:v=>v[0]?'<span class="lb">Vorschau</span>N = '+PK.pretty(v[0]):'',
 grade:a=>{const f=fexpr((a.v||[])[0],['p']);if(!f)return no('Die Formel kann ich nicht lesen. Verwenden Sie P. Nenner gehören in Klammern.');const t=f({p:9});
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
T1.push({nr:5,title:'Lagebeziehung von Geraden',items:[{id:'A5',type:'open',gk:'AG 3.4',rows:4,sym:true,ph:'Begründung …',
 q:'Gegeben sind Parameterdarstellungen der Geraden g und h.<div class="formula">g: X = '+cv(0,2)+' + r · '+cv('–1',3)+' &nbsp; mit r ∈ ℝ<br><br>h: X = '+cv(0,'–2')+' + s · '+cv('–2',6)+' &nbsp; mit s ∈ ℝ</div><b>Aufgabenstellung:</b><br>Begründen Sie mathematisch, warum g und h parallel, aber nicht identisch sind.',
 rub:{min:6,need:2,crit:[{t:'Die Richtungsvektoren sind Vielfache voneinander: (–2 | 6) = 2 · (–1 | 3).',any:[/vielfach|\b(2|zwei)\s*-?\s*fach|kollinear|linear abh|faktor\s*2|das doppelte|doppelt so/i,/2\s*\*\s*\(\s*-\s*1\s*[|,;]\s*3\s*\)/,/\(\s*-\s*2\s*[|,;]\s*6\s*\)\s*=\s*2/,/-?\s*2\s*\/\s*-?\s*1\s*=\s*6\s*\/\s*3/,/richtungsvektor\w*.{0,40}parallel|parallel\w*.{0,40}richtungsvektor/i]},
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
/* Maturatrainer · Probematura Nebentermin 13. Jänner 2026, Teil 2 */
(function(){
const {fr,sqrt,vec,X,P,num,expr,fmt,anim,fly,RM}=OM;
const {cv,ok,no,half,inr,IN,ARW,dragOn,casStep,handStep,HANDBTNS,CASBTN,binom}=PK;
const {fexpr}=window.JX;
const INK='#1F2A44',CY='#5CE1E6',AM='var(--am)',GR='#5BD38A',CO='#FF7A59',MA='#C9D2E0',TX='#AEB9CC',LN='#2A3650',WH='#E6ECF5',DIM='#5D6B85';
const T2=[];
const range=(id,lab,min,max,step,val)=>'<label for="'+id+'" class="b6" style="font-size:13px;color:var(--tx3)">'+lab+'</label><input type="range" id="'+id+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+val+'">';
const f2=(v,d)=>fmt(Math.round(v*10**(d==null?2:d))/10**(d==null?2:d));
const T=(x,y,s,c,o)=>'<text x="'+x+'" y="'+y+'" fill="'+(c||TX)+'" font-family="Schibsted Grotesk" font-size="'+((o&&o.fs)||13)+'"'+(o&&o.a?' text-anchor="'+o.a+'"':'')+'>'+s+'</text>';
const SV=(lab,inner,h)=>'<svg viewBox="0 0 640 '+(h||280)+'" role="img" aria-label="'+lab+'">'+inner+'</svg>';
const L=(x1,y1,x2,y2,c,w,da)=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+c+'" stroke-width="'+(w||2)+'"'+(da?' stroke-dasharray="'+da+'"':'')+'/>';
const near=(a,b,e)=>Math.abs(a-b)<=(e||1e-6)*(1+Math.abs(b));
const same=(f,g,pts)=>pts.every(V=>near(f(V),g(V),1e-6));
const deg=r=>r*180/Math.PI;

/* ================= 25 Hallenbad ================= */
const AL25={'e_1':'a','e₁':'a','e1':'a','E1':'a','e_2':'b','e₂':'b','e2':'b','E2':'b','k_1':'c','k₁':'c','k1':'c','K1':'c','k_2':'d','k₂':'d','k2':'d','K2':'d','P':'p'};
const E25=V=>V.p*(V.a+0.7*V.b+0.6*V.c+0.42*V.d),PTS25=[{p:10,a:3,b:5,c:7,d:11},{p:7,a:13,b:2,c:4,d:9},{p:3.5,a:1,b:8,c:6,d:2}];
const AL25b={'h_1':'c','h₁':'c','h1':'c','H1':'c','h_2':'d','h₂':'d','h2':'d','H2':'d','A':'a','X':'x'};
const A25=V=>Math.atan((V.d-V.c)/(V.a-2*V.x)),PTSb=[{a:25,x:5,c:1.2,d:3.5},{a:30,x:8,c:0.8,d:4},{a:18,x:3,c:1,d:2.2}];
const F25=x=>-4*(x-1)*Math.exp(-x);
function pool(o){o=o||{};const a=o.a||25,x=o.x||5,h1=o.h1||1.2,h2=o.h2||3.5,k=500/a,X0=70,Y0=40,sx=v=>X0+v*k,sy=v=>Y0+v*42;
  let s='<path d="M'+sx(0)+' '+sy(0)+' L'+sx(0)+' '+sy(h1)+' L'+sx(x)+' '+sy(h1)+' L'+sx(a-x)+' '+sy(h2)+' L'+sx(a)+' '+sy(h2)+' L'+sx(a)+' '+sy(0)+'" fill="rgba(92,225,230,.07)" stroke="'+WH+'" stroke-width="2.4"/>'+L(sx(0),sy(0),sx(a),sy(0),DIM,1.2,'4 4');
  if(o.tri){const t=o.tri;s+='<path d="M'+sx(x)+' '+sy(h1)+' L'+(sx(x)+(sx(a-x)-sx(x))*t)+' '+sy(h1)+' L'+(sx(x)+(sx(a-x)-sx(x))*t)+' '+(sy(h1)+(sy(h2)-sy(h1))*t)+' Z" fill="rgba(255,181,71,.18)" stroke="'+AM+'" stroke-width="2"/>';
   if(t>=1)s+=L(sx(x),sy(h1),sx(a-x),sy(h1),GR,3)+L(sx(a-x),sy(h1),sx(a-x),sy(h2),CO,3)+T((sx(x)+sx(a-x))/2,sy(h1)-8,'a – 2·x',GR,{a:'middle'})+T(sx(a-x)+8,(sy(h1)+sy(h2))/2+4,'h₂ – h₁',CO)}
  else s+=L(sx(x),sy(h1),sx(x)+60,sy(h1),DIM,1.4,'5 4');
  s+='<path d="M'+(sx(x)+46)+' '+sy(h1)+' A46 46 0 0 1 '+(sx(x)+46*Math.cos(Math.atan2(sy(h2)-sy(h1),sx(a-x)-sx(x))))+' '+(sy(h1)+46*Math.sin(Math.atan2(sy(h2)-sy(h1),sx(a-x)-sx(x))))+'" fill="none" stroke="'+AM+'" stroke-width="2"/>'+T(sx(x)+52,sy(h1)+16,'α',AM);
  s+=T((sx(0)+sx(a))/2,sy(0)-10,'a',WH,{a:'middle'})+T(sx(x)/2+sx(0)/2,sy(h1)+18,'x',WH,{a:'middle'})+T((sx(a-x)+sx(a))/2,sy(h2)+18,'x',WH,{a:'middle'})+T(sx(0)-26,(sy(0)+sy(h1))/2+4,'h₁',WH)+T(sx(a)+8,(sy(0)+sy(h2))/2+4,'h₂',WH);return s}
T2.push({nr:25,teil:2,title:'Hallenbad',intro:'Ein neues Hallenbad wurde eröffnet.',items:[
{id:'25a1',label:'a1',type:'input',gk:'AG 2.1*',
 q:'In diesem Hallenbad werden nur Tageskarten und Abendkarten für Erwachsene sowie Kinder verkauft.<br>Die Tageskarte für Erwachsene kostet p Euro.<br>Die Abendkarte für Erwachsene kostet um 30 % weniger als die Tageskarte für Erwachsene.<br>Die Tages- bzw. Abendkarte für Kinder kostet jeweils nur 60 % der Tages- bzw. Abendkarte für Erwachsene.<br><br>In der nachstehenden Tabelle sind die Anzahlen der an einem bestimmten Tag verkauften Tageskarten und Abendkarten angegeben.<table class="tbl"><tr><th></th><th>Anzahl der Tageskarten</th><th>Anzahl der Abendkarten</th></tr><tr><td>Erwachsene</td><td>e<sub>1</sub></td><td>e<sub>2</sub></td></tr><tr><td>Kinder</td><td>k<sub>1</sub></td><td>k<sub>2</sub></td></tr></table><b>1)</b> Stellen Sie eine Formel zur Berechnung der Einnahmen E des Hallenbads an diesem Tag auf. Verwenden Sie dabei e<sub>1</sub>, e<sub>2</sub>, k<sub>1</sub>, k<sub>2</sub> und p.',
 fields:[IN('<span class="b6">E =</span>','',380,'Formel für E',{text:1,ph:'mit p, e1, e2, k1 und k2'})],preview:v=>v[0]?'<span class="lb">Vorschau</span>E = '+PK.pretty(String(v[0]).replace(/([ek])_?([12])/g,'$1<sub>$2</sub>')):'',
 grade:a=>{const f=fexpr((a.v||[])[0],['p','a','b','c','d'],AL25);if(!f)return no('Die Formel kann ich nicht lesen. Schreiben Sie die Indizes als e1, e2, k1, k2 und setzen Sie Malpunkte.');
   if(same(f,E25,PTS25))return ok('Richtig.');const alt=(w2,w3,w4)=>V=>V.p*(V.a+w2*V.b+w3*V.c+w4*V.d);
   if(same(f,alt(0.3,0.6,0.18),PTS25)||same(f,alt(0.3,0.6,0.42),PTS25))return no('„Um 30 % weniger“ heißt Faktor 0,7, nicht 0,3.');if(same(f,alt(0.7,0.4,0.28),PTS25)||same(f,alt(0.7,0.4,0.42),PTS25))return no('„Nur 60 % von“ heißt Faktor 0,6. 0,4 wäre „um 60 % weniger“.');
   if(same(f,alt(0.7,0.6,0.6),PTS25))return no('Die Kinder-Abendkarte kostet 60 % der Erwachsenen-Abendkarte, also 0,6 · 0,7 · p.');if(same(f,alt(0.7,0.6,0.1),PTS25)||same(f,alt(0.7,0.6,0.3),PTS25))return no('Prozentsätze werden nicht subtrahiert: 0,6 · 0,7 = 0,42.');return no('Noch nicht. Bestimmen Sie zuerst den Preis jeder der vier Karten.')},
 hints:['Schreiben Sie zuerst die vier Preise auf: Erwachsene Tag, Erwachsene Abend, Kind Tag, Kind Abend.','Einnahmen = Summe aus Anzahl mal Preis.'],
 sol:'E = p · e<sub>1</sub> + 0,7 · p · e<sub>2</sub> + 0,6 · p · k<sub>1</sub> + 0,6 · 0,7 · p · k<sub>2</sub>',
 expl:'Die vier Preise: p, 0,7 · p, 0,6 · p und 0,6 · 0,7 · p = 0,42 · p. Jeder Preis wird mit der passenden Anzahl multipliziert, dann wird addiert. Ausklammern ist erlaubt: E = p · (e<sub>1</sub> + 0,7 · e<sub>2</sub> + 0,6 · k<sub>1</sub> + 0,42 · k<sub>2</sub>).',
 walk:()=>[
 {t:'Vier Preise',html:'<h3>Zuerst die Preise</h3><p>Prozentangaben werden zu Faktoren. „Um 30 % weniger“ bedeutet 70 % übrig.</p><div class="eq" style="font-size:16px;display:flex;flex-direction:column;gap:6px"><span>Erwachsene Tag: p</span><span>Erwachsene Abend: 0,7 · p</span><span>Kind Tag: 0,6 · p</span><span>Kind Abend: 0,6 · 0,7 · p = 0,42 · p</span></div><button class="btn sec sm" data-replay>Nochmal</button>',
  fig:el=>{const cell=(x,y,t,pr,c,k)=>'<g opacity="'+Math.min(1,Math.max(0,k))+'"><rect x="'+x+'" y="'+y+'" width="250" height="96" rx="14" fill="rgba(255,255,255,.03)" stroke="'+c+'" stroke-width="2"/>'+T(x+18,y+32,t,TX)+T(x+18,y+70,pr,c,{fs:22})+'</g>';
   const go=()=>anim(2400,k=>{el.innerHTML=SV('Die vier Kartenpreise',T(160,30,'Tageskarte',WH,{a:'middle'})+T(460,30,'Abendkarte',WH,{a:'middle'})+cell(36,46,'Erwachsene','p',CY,k*4)+cell(336,46,'Erwachsene','0,7 · p',AM,k*4-1)+cell(36,162,'Kind','0,6 · p',GR,k*4-2)+cell(336,162,'Kind','0,42 · p',MA,k*4-3)+(k>0.85?L(290,94,330,94,DIM,1.5,'4 4')+T(310,86,'× 0,7',AM,{a:'middle',fs:11})+L(161,142,161,160,DIM,1.5,'4 4')+T(172,155,'× 0,6',GR,{fs:11})+L(461,142,461,160,DIM,1.5,'4 4')+T(472,155,'× 0,6',MA,{fs:11}):''))});go();return go}},
 {t:'Mit Zahlen prüfen',html:'<h3>Ein Beispieltag</h3><p>p = 12 €. Ziehen Sie an den Anzahlen. Die Balken zeigen, was jede Kartenart einbringt.</p>'+range('ka','Erwachsene Tag e₁','0','200','5','120')+range('kb','Erwachsene Abend e₂','0','200','5','40')+range('kc','Kinder Tag k₁','0','200','5','80')+range('kd','Kinder Abend k₂','0','200','5','30')+'<div class="readout" id="kr"></div>',
  fig:(el,root)=>{const draw=()=>{const v=['ka','kb','kc','kd'].map(i=>+root.querySelector('#'+i).value),pr=[12,8.4,7.2,5.04],c=[CY,AM,GR,MA],E=v.reduce((s,n,i)=>s+n*pr[i],0);let s='';
    v.forEach((n,i)=>{const w=n*pr[i]/4.5;s+='<rect x="140" y="'+(40+i*52)+'" width="'+w+'" height="30" rx="5" fill="'+c[i]+'"/>'+T(130,60+i*52,n+' × '+fmt(pr[i]),TX,{a:'end'})+T(148+w,60+i*52,fmt(Math.round(n*pr[i]*100)/100)+' €',c[i])});
    el.innerHTML=SV('Einnahmen nach Kartenart',s+T(140,264,'E = '+fmt(Math.round(E*100)/100)+' €',WH,{fs:17}));root.querySelector('#kr').innerHTML='<span>E = 12·e₁ + 8,4·e₂ + 7,2·k₁ + 5,04·k₂</span>'};['ka','kb','kc','kd'].forEach(i=>root.querySelector('#'+i).oninput=draw);draw()}},
 {t:'Typische Fehler',html:'<h3>Was oft schiefgeht</h3><div class="opt3"><div class="y">0,6 · 0,7 · p <small>Kinder-Abend: 60 % vom Abendpreis</small></div><div class="n">0,3 · p <small>das wäre „kostet nur 30 %“</small></div><div class="n">0,4 · p <small>das wäre „um 60 % weniger“</small></div><div class="n">0,1 · p <small>Prozente subtrahiert statt multipliziert</small></div></div><div class="key">Jede Prozentangabe wird zu einem Faktor. Hintereinander ausgeführt werden Faktoren multipliziert.</div>',
  fig:el=>{el.innerHTML=SV('Faktorkette vom Tagespreis zum Kinder-Abendpreis','<g font-family="Schibsted Grotesk">'+['p','0,7·p','0,42·p'].map((t,i)=>'<rect x="'+(40+i*210)+'" y="100" width="150" height="70" rx="12" fill="none" stroke="'+[CY,AM,MA][i]+'" stroke-width="2"/>'+T(115+i*210,142,t,[CY,AM,MA][i],{a:'middle',fs:18})).join('')+ARW(192,135,248,135,TX,2)+ARW(402,135,458,135,TX,2)+T(220,124,'× 0,7',AM,{a:'middle'})+T(430,124,'× 0,6',MA,{a:'middle'})+'</g>')}}]},
{id:'25b1',label:'b1',type:'input',gk:'AG 4.1*',
 q:'In der nachstehenden Abbildung ist der Querschnitt des Schwimmbeckens im neuen Hallenbad modellhaft dargestellt.<svg viewBox="40 20 600 200" style="max-width:460px;margin:10px auto;background:#fff;border-radius:8px" role="img" aria-label="Querschnitt des Beckens mit a, x, h1, h2 und Winkel alpha">'+pool().replace(/font-size="13"/g,'font-size="19"').replace(/#E6ECF5/g,INK).replace(/#5D6B85/g,'#888').replace(/rgba\(92,225,230,\.07\)/,'none').replace(/var\(--am\)/g,INK)+'</svg><b>1)</b> Stellen Sie eine Formel zur Berechnung des Winkels α auf. Verwenden Sie dabei a, x, h<sub>1</sub> und h<sub>2</sub>.',
 fields:[IN('<span class="b6">α =</span>','',320,'Formel für alpha',{text:1,ph:'z. B. arccos(p/q)'})],preview:v=>v[0]?'<span class="lb">Vorschau</span>α = '+PK.pretty(String(v[0]).replace(/h_?([12])/g,'h<sub>$1</sub>')):'',
 grade:a=>{const f=fexpr((a.v||[])[0],['a','x','c','d'],AL25b);if(!f)return no('Die Formel kann ich nicht lesen. Verwenden Sie a, x, h1 und h2. Schreibweise wie bei arccos(p/q).');if(same(f,A25,PTSb))return ok('Richtig.');
   if(same(f,V=>Math.tan((V.d-V.c)/(V.a-2*V.x)),PTSb)||same(f,V=>(V.d-V.c)/(V.a-2*V.x),PTSb))return no('Das ist der Tangens des Winkels. Für α selbst braucht man arctan.');
   if(same(f,V=>Math.atan((V.d-V.c)/(V.a-V.x)),PTSb))return no('Die waagrechte Strecke unter der Schräge ist a – 2 · x: Links und rechts liegt je ein Stück der Länge x.');
   if(same(f,V=>Math.atan((V.a-2*V.x)/(V.d-V.c)),PTSb))return no('Gegenkathete und Ankathete sind vertauscht.');if(same(f,V=>Math.atan((V.d+V.c)/(V.a-2*V.x)),PTSb))return no('Der Höhenunterschied ist h₂ – h₁.');return no('Noch nicht. Suchen Sie das rechtwinkelige Dreieck unter der Schräge.')},
 hints:['Ergänzen Sie unter der schrägen Linie ein rechtwinkeliges Dreieck.','Waagrechte Kathete: a – 2 · x. Senkrechte Kathete: h₂ – h₁.'],
 sol:'α = arctan('+fr('h<sub>2</sub> – h<sub>1</sub>','a – 2 · x')+')',
 expl:'Unter der Schräge entsteht ein rechtwinkeliges Dreieck. Die waagrechte Kathete ist die ganze Breite a minus die beiden ebenen Stücke x. Die senkrechte Kathete ist der Unterschied der Tiefen. α liegt am waagrechten Rand, also tan(α) = Gegenkathete / Ankathete.',
 walk:()=>[
 {t:'Das Dreieck',html:'<h3>Rechter Winkel gesucht</h3><p>Die Schräge allein reicht nicht. Ein waagrechter und ein senkrechter Strich ergänzen sie zum rechtwinkeligen Dreieck.</p><button class="btn sec sm" data-replay>Nochmal</button>',fig:el=>{const go=()=>anim(1800,k=>{el.innerHTML=SV('Querschnitt mit Hilfsdreieck',pool({tri:Math.max(0.01,k)}))});go();return go}},
 {t:'Tangens',html:'<h3>Gegenkathete durch Ankathete</h3><div class="eq" style="font-size:16px;display:flex;flex-direction:column;gap:8px"><span>tan(α) = '+fr('h₂ – h₁','a – 2 · x')+'</span><span>α = arctan('+fr('h₂ – h₁','a – 2 · x')+')</span></div><p>Ziehen Sie am Regler: Breitere ebene Stücke machen die Schräge kürzer und steiler.</p>'+range('bx','x in m','1','11','0.5','5')+'<div class="readout" id="bxr"></div>',
  fig:(el,root)=>{const draw=()=>{const x=+root.querySelector('#bx').value;el.innerHTML=SV('Becken mit veränderlichem x',pool({x,tri:1}));root.querySelector('#bxr').innerHTML='<span>a = 25 m, h₁ = 1,2 m, h₂ = 3,5 m</span><span style="color:var(--amber)">α = arctan('+fmt(2.3)+' / '+fmt(25-2*x)+') ≈ '+f2(deg(Math.atan(2.3/(25-2*x))),1)+'°</span>'};root.querySelector('#bx').oninput=draw;draw()}},
 {t:'Typische Fehler',html:'<h3>Woran es meist scheitert</h3><div class="opt3"><div class="y">a – 2 · x <small>beide ebenen Stücke abziehen</small></div><div class="n">a – x <small>nur ein Stück abgezogen</small></div><div class="n">tan(…) statt arctan(…) <small>das wäre der Tangenswert, kein Winkel</small></div><div class="n">'+fr('a – 2 · x','h₂ – h₁')+' <small>Gegen- und Ankathete vertauscht</small></div></div><div class="key">Probe mit Zahlen: a = 25, x = 5, h₁ = 1,2, h₂ = 3,5 ergibt rund 8,7°. Ein flaches Becken, das passt.</div>',fig:el=>{el.innerHTML=SV('Hilfsdreieck',pool({tri:1}))}}]},
{id:'25b2',label:'b2',type:'lueck',gk:'AN 1.1*',pm:'[0 / ½ / 1 P.]',
 q:'Das leere Schwimmbecken wird mit Wasser befüllt. Der Wasserstand nach 3 Stunden beträgt W<sub>3</sub>, der Wasserstand nach 7 Stunden beträgt W<sub>7</sub> (W<sub>3</sub>, W<sub>7</sub> in cm).<br><br><b>2)</b> Ergänzen Sie die Textlücken im nachstehenden Satz durch Ankreuzen des jeweils zutreffenden Satzteils so, dass in jedem Fall eine richtige Aussage entsteht.',
 sentence:'Der Term {1} gibt die relative Änderung des Wasserstands im Zeitintervall [3 h; 7 h] an; der Term {2} gibt die absolute Änderung des Wasserstands im Zeitintervall [3 h; 7 h] an.',
 g1:[fr('W<sub>7</sub>','W<sub>3</sub>'),fr('W<sub>7</sub>','W<sub>3</sub>')+' – 1','1 – '+fr('W<sub>3</sub>','W<sub>7</sub>')],g2:[fr('W<sub>3</sub>','W<sub>7</sub>'),fr('W<sub>7</sub> – W<sub>3</sub>',4),'W<sub>7</sub> – W<sub>3</sub>'],ans:[1,2],
 kontext:'Absolute Änderung: um wie viele Zentimeter der Wasserstand gestiegen ist, W<sub>7</sub> – W<sub>3</sub>. Relative Änderung: diese Zentimeter im Verhältnis zum Anfangswert, (W<sub>7</sub> – W<sub>3</sub>) / W<sub>3</sub>. Das Verhältnis W<sub>7</sub> / W<sub>3</sub> allein ist der Änderungsfaktor, und (W<sub>7</sub> – W<sub>3</sub>) / 4 ist die mittlere Änderungsrate in cm pro Stunde.',
 hints:['Relative Änderung = absolute Änderung durch Anfangswert.','Bringen Sie (W₇ – W₃) / W₃ auf eine andere Form.'],
 sol:'① '+fr('W<sub>7</sub>','W<sub>3</sub>')+' – 1 &nbsp;&nbsp; ② W<sub>7</sub> – W<sub>3</sub>',
 expl:'Relativ: '+fr('W<sub>7</sub> – W<sub>3</sub>','W<sub>3</sub>')+' = '+fr('W<sub>7</sub>','W<sub>3</sub>')+' – 1. Absolut: W<sub>7</sub> – W<sub>3</sub> in cm. W<sub>7</sub>/W<sub>3</sub> ist der Faktor (z. B. 1,5 statt 50 %). 1 – W<sub>3</sub>/W<sub>7</sub> bezieht sich auf W<sub>7</sub>, gefragt ist der Anfangswert. Durch 4 geteilt ergibt die mittlere Änderungsrate pro Stunde.',
 walk:()=>[
 {t:'Mit Zahlen',html:'<h3>Sechs Terme, ein Beispiel</h3><p>Stellen Sie die beiden Wasserstände ein und vergleichen Sie die Werte.</p>'+range('w3','W₃ in cm','20','150','5','60')+range('w7','W₇ in cm','20','200','5','90')+'<div class="readout" id="wr"></div>',
  fig:(el,root)=>{const draw=()=>{const a=+root.querySelector('#w3').value,b=+root.querySelector('#w7').value;const rows=[['W₇/W₃',b/a,'Faktor',DIM],['W₇/W₃ – 1',b/a-1,'relative Änderung',CY],['1 – W₃/W₇',1-a/b,'relativ zu W₇',DIM],['W₃/W₇',a/b,'Faktor rückwärts',DIM],['(W₇ – W₃)/4',(b-a)/4,'cm pro Stunde',DIM],['W₇ – W₃',b-a,'absolute Änderung',AM]];
    let s='<rect x="40" y="'+(250-a)+'" width="60" height="'+a+'" fill="rgba(92,225,230,.25)" stroke="'+CY+'"/>'+T(70,270,'3 h',TX,{a:'middle'})+'<rect x="130" y="'+(250-b)+'" width="60" height="'+b+'" fill="rgba(92,225,230,.4)" stroke="'+CY+'"/>'+T(160,270,'7 h',TX,{a:'middle'});
    rows.forEach((r,i)=>{s+=T(240,40+i*36,r[0],r[3]===DIM?TX:r[3])+T(400,40+i*36,f2(r[1],3),r[3]===DIM?TX:r[3])+T(480,40+i*36,r[2],r[3]===DIM?DIM:r[3],{fs:11})});el.innerHTML=SV('Wasserstände und sechs Terme',s);root.querySelector('#wr').innerHTML='<span style="color:var(--cyan)">relativ: +'+f2((b/a-1)*100,1)+' %</span><span style="color:var(--amber)">absolut: '+(b-a)+' cm</span>'};['w3','w7'].forEach(i=>root.querySelector('#'+i).oninput=draw);draw()}},
 {t:'Die Lücken',html:'<h3>Umformen zeigt es</h3><div class="eq" style="font-size:16px">'+fr('W₇ – W₃','W₃')+' = '+fr('W₇','W₃')+' – '+fr('W₃','W₃')+' = '+fr('W₇','W₃')+' – 1</div><div class="key">Relativ heißt: bezogen auf den Anfangswert W₃. Absolut heißt: in der Einheit der Größe, hier cm.</div>',fig:el=>{el.innerHTML=SV('Bruch aufspalten',T(320,120,'(W₇ – W₃) / W₃',WH,{a:'middle',fs:24})+T(320,180,'= W₇/W₃ – 1',CY,{a:'middle',fs:24}))}}]},
{id:'25c1',label:'c1',type:'input',gk:'AN 4.3*',
 q:'In diesem Hallenbad gibt es auch einen Whirlpool. In der nachstehenden Abbildung ist die Grundfläche dieses Whirlpools als grau markierte Fläche modellhaft dargestellt.'+(()=>{const pl=P({W:360,H:220,x0:-0.4,x1:6.8,y0:-1,y1:4.6,l:30,r:20,t:10,b:20});return '<svg viewBox="0 0 360 220" style="max-width:340px;margin:10px auto" role="img" aria-label="Fläche zwischen der Geraden y gleich 4 und dem Graphen von f"><path d="M'+pl.sx(0)+' '+pl.sy(4)+' L'+pl.sx(6)+' '+pl.sy(4)+' L'+pl.path(F25,6,0).slice(1)+' Z" fill="#BFC4CC"/>'+pl.axes([6],[4],'x in m','f(x) in m',true)+'<path d="'+pl.path(F25,0,6)+'" fill="none" stroke="'+INK+'" stroke-width="2"/>'+L(pl.sx(0),pl.sy(4),pl.sx(6),pl.sy(4),INK,1.6)+L(pl.sx(6),pl.sy(4),pl.sx(6),pl.sy(F25(6)),INK,1.6)+'<text x="'+pl.sx(1.3)+'" y="'+pl.sy(1.1)+'" font-size="12" font-style="italic" fill="'+INK+'">f</text></svg>'})()+'Die grau markierte Fläche wird durch zwei achsenparallele Seiten und durch den Graphen der Funktion f: [0; 6] → ℝ mit f(x) = –4 · (x – 1) · ℯ<sup>–x</sup> begrenzt (x in m, f(x) in m).<br><br><b>1)</b> Berechnen Sie den Flächeninhalt der grau markierten Fläche.',
 fields:[IN('','m²',150,'Flächeninhalt')],
 grade:a=>{let s=String((a.v||[])[0]||'');let v;if(/[∫a-zℯ]/i.test(s)){s=s.replace(/ℯ/g,'e').replace(/(^|[^a-zA-Z])e\s*\^\s*\(([^()]*)\)/g,'$1exp($2)');v=PK.fx(s,{f:'-4*(@-1)*exp(-@)'})}else v=num(s);if(isNaN(v))return no('Noch keine Zahl eingetragen.');
   if(inr(v,23.85,24.0))return ok('Richtig: rund 23,9 m².');if(Math.abs(v-0.0595)<0.01||Math.abs(v+0.0595)<0.01)return no('Das ist das Integral über f allein. Die Fläche liegt zwischen der Geraden y = 4 und f.');if(Math.abs(v-24)<0.01)return no('Das ist das Rechteck 6 · 4. Der Teil unter der x-Achse kommt dazu, der Teil über f fällt weg.');return no('Noch nicht. Integrieren Sie (4 – f(x)) von 0 bis 6.')},
 hints:['Oben ist die Gerade y = 4, unten der Graph von f.','Fläche = ∫ (obere – untere Begrenzung) dx, hier von 0 bis 6.'],
 sol:'∫<sub>0</sub><sup>6</sup> (4 – f(x)) dx = 23,94… ≈ 23,9 m²',
 expl:'Die Fläche liegt zwischen der Geraden y = 4 und dem Graphen von f. Wo f negativ ist, wird 4 – f größer als 4, die Fläche reicht dort unter die x-Achse. Das Ergebnis ist etwas kleiner als 24, weil die Fläche oben bei x &lt; 1 abgeschnitten wird und unten nur wenig dazukommt.',
 walk:()=>{const pl=P({W:640,H:280,x0:-0.3,x1:6.6,y0:-1,y1:4.6});const shade=k=>{const xe=6*k;return '<path d="M'+pl.sx(0)+' '+pl.sy(4)+' L'+pl.sx(xe)+' '+pl.sy(4)+' L'+pl.path(F25,xe,0).slice(1)+' Z" fill="rgba(92,225,230,.22)"/>'};return [
 {t:'Welche Fläche?',html:'<h3>Oben 4, unten f</h3><p>Die Fläche wird von links nach rechts in dünne Streifen zerlegt. Jeder Streifen hat die Höhe 4 – f(x).</p><div class="key">Wo f unter der x-Achse liegt, ist f(x) negativ und 4 – f(x) größer als 4. Die Formel stimmt also überall.</div><button class="btn sec sm" data-replay>Nochmal</button>',
  fig:el=>{const go=()=>anim(2400,k=>{const xs=0.2+5.6*k;el.innerHTML=SV('Fläche zwischen y = 4 und f',shade(k)+pl.axes([1,2,3,4,5,6],[1,2,3,4],'x','y')+'<path d="'+pl.path(F25,0,6)+'" fill="none" stroke="'+CY+'" stroke-width="3"/>'+L(pl.sx(0),pl.sy(4),pl.sx(6),pl.sy(4),AM,2.5)+L(pl.sx(xs),pl.sy(4),pl.sx(xs),pl.sy(F25(xs)),MA,4)+T(pl.sx(xs)+8,(pl.sy(4)+pl.sy(F25(xs)))/2,'4 – f(x) = '+f2(4-F25(xs)),MA)+T(pl.sx(5.2),pl.sy(4)-8,'y = 4',AM))});go();return go}},
 {t:'Händisch',html:'<h3>Mit einer Stammfunktion</h3><p>Für Neugierige: Eine Stammfunktion von f lässt sich erraten und mit der Produktregel prüfen. In der Prüfung darf die Technologie rechnen.</p>'+HANDBTNS,
  fig:handStep([['F(x) = 4 · x · ℯ<sup>–x</sup>','Vorschlag'],['F′(x) = 4 · ℯ<sup>–x</sup> – 4 · x · ℯ<sup>–x</sup>','Produktregel'],['= –4 · (x – 1) · ℯ<sup>–x</sup> = f(x)','passt'],['∫<sub>0</sub><sup>6</sup> f(x) dx = F(6) – F(0) = 24 · ℯ<sup>–6</sup> ≈ 0,0595',''],['∫<sub>0</sub><sup>6</sup> (4 – f(x)) dx = 24 – 0,0595 = 23,94…','Rechteck minus Integral von f']])},
 {t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['f(x):=-4(x-1)exp(-x)',''],['Integral(4-f(x),0,6)','23.94']],['Funktion definieren. ℯ hoch etwas schreibt man als exp(…).','Integral(Term, untere Grenze, obere Grenze).','Ergebnis: rund 23,9 m².'])}]}}
]});

/* ================= 26 Polynomfunktionen dritten Grades ================= */
const F26=x=>3*x*x*x-9*x*x+2*x-1,T26=x=>2-7*x;
T2.push({nr:26,teil:2,title:'Polynomfunktionen dritten Grades',intro:'Gegeben ist eine Polynomfunktion 3. Grades f mit f(x) = a · x³ + b · x² + c · x + d mit a, b, c, d ∈ ℝ und a ≠ 0.<br><br>Der Graph der Funktion f hat den Wendepunkt W. Die Tangente an den Graphen von f im Wendepunkt W wird mit t<sub>W</sub> bezeichnet.<br><br>Es gilt: t<sub>W</sub>: 7 · x + y = 2',items:[
{id:'26a1',label:'a1',type:'input',gk:'AG 4.1*',
 q:'Die Tangente t<sub>W</sub> schließt mit der x-Achse den Winkel α mit 0° &lt; α &lt; 90° ein.<br><br><b>1)</b> Berechnen Sie α.',
 fields:[IN('<span class="b6">α =</span>','°',110,'alpha in Grad')],
 grade:a=>{const v=num(String((a.v||[])[0]||'').replace('°',''));if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(inr(v,81.8,81.95))return ok('Richtig: α ≈ 81,87°.');if(inr(v,-81.95,-81.8))return no('arctan(–7) ist negativ. Der Winkel mit der x-Achse ist der Betrag: 81,87°.');
   if(inr(v,98.05,98.2))return no('98,13° ist der stumpfe Nebenwinkel. Gesucht ist der Winkel zwischen 0° und 90°.');if(inr(v,1.42,1.44))return no('Das ist das Bogenmaß. Stellen Sie den Rechner auf Grad.');if(inr(v,8.1,8.2))return no('Die Steigung ist –7, nicht 1/7. Formen Sie nach y um.');return no('Noch nicht.')},
 hints:['Formen Sie die Gleichung nach y um und lesen Sie die Steigung ab.','tan(α) = |k|.'],
 sol:'y = 2 – 7 · x, arctan(–7) = –81,86…° → α = 81,86…°',
 expl:'Steigung k = –7. Der Steigungswinkel ist arctan(–7) ≈ –81,87°, die Gerade fällt steil. Der Winkel mit der x-Achse zwischen 0° und 90° ist der Betrag davon.',
 walk:()=>{const pl=P({W:640,H:280,x0:-1.5,x1:2.5,y0:-6,y1:9});return [
 {t:'Steigung',html:'<h3>Nach y umformen</h3><div class="eq" style="font-size:17px">7 · x + y = 2 &nbsp;→&nbsp; y = –7 · x + 2</div><p>Ein Schritt nach rechts, sieben nach unten.</p><button class="btn sec sm" data-replay>Nochmal</button>',
  fig:el=>{const go=()=>anim(1800,k=>{let s=pl.axes([-1,1,2],[-5,5],'x','y')+'<path d="'+pl.path(T26,-1,1.2)+'" fill="none" stroke="'+CY+'" stroke-width="3"/>';if(k>0.3)s+=L(pl.sx(0),pl.sy(2),pl.sx(1),pl.sy(2),GR,3)+T(pl.sx(0.5),pl.sy(2)-8,'1',GR,{a:'middle'});if(k>0.6)s+=L(pl.sx(1),pl.sy(2),pl.sx(1),pl.sy(2-7*Math.min(1,(k-0.6)/0.4)),CO,3)+T(pl.sx(1)+10,pl.sy(-1.5),'–7',CO);el.innerHTML=SV('Gerade mit Steigungsdreieck',s)});go();return go}},
 {t:'Winkel',html:'<h3>arctan und Betrag</h3><div class="eq" style="font-size:17px;display:flex;flex-direction:column;gap:6px"><span>arctan(–7) = –81,87°</span><span>α = 81,87°</span></div><div class="key">Der Steigungswinkel ist negativ, weil die Gerade fällt. Der Winkel mit der x-Achse wird als positiver spitzer Winkel angegeben.</div>',
  fig:el=>{const c=[320,130],d=[Math.cos(Math.atan(7)),Math.sin(Math.atan(7))],R=58,th=Math.atan(7);el.innerHTML=SV('Winkel zwischen Gerade und x-Achse, gleiche Achsenskalierung',L(80,c[1],560,c[1],TX,1.6)+L(c[0]-130*d[0],c[1]-130*d[1],c[0]+130*d[0],c[1]+130*d[1],CY,3)+'<path d="M'+(c[0]+R)+' '+c[1]+' A'+R+' '+R+' 0 0 1 '+(c[0]+R*Math.cos(th))+' '+(c[1]+R*Math.sin(th))+'" fill="none" stroke="'+AM+'" stroke-width="2.5"/>'+T(c[0]+R+8,c[1]+40,'81,87°',AM)+T(560,c[1]-8,'x-Achse',TX,{a:'end'})+T(c[0]+130*d[0]+8,c[1]+130*d[1],'t<tspan font-size="10" dy="3">W</tspan>',CY)+T(80,262,'gleich skaliert, damit der Winkel stimmt',DIM,{fs:11}))}},
 {t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['atand(-7)','-81.87°']],['atand rechnet direkt in Grad. Mit arctan(-7) kommt das Bogenmaß.','Betrag nehmen: α ≈ 81,87°.'])}]}},
{id:'26a2',label:'a2',gk:'AG 3.5*',
 q:'Die Tangente an den Graphen von f im Punkt P wird mit t<sub>P</sub> bezeichnet.<br><br>Das Skalarprodukt eines Richtungsvektors der Tangente t<sub>P</sub> mit einem Richtungsvektor der Tangente t<sub>W</sub> ergibt 0.<br><br><b>2)</b> Tragen Sie in der nachstehenden Parameterdarstellung die fehlenden Zahlen in die dafür vorgesehenen Kästchen ein.',
 widget(el,a,ch,lock){a.v=a.v||[];const box=i=>'<input class="inp" data-i="'+i+'" style="width:64px;text-align:center" inputmode="decimal" aria-label="'+['obere Komponente','untere Komponente'][i]+'"'+(lock?' disabled':'')+'>';
   el.innerHTML='<div class="ans"><span class="b6" style="display:inline-flex;align-items:center;gap:8px">t<sub>P</sub>: X = P + λ · '+cv(box(0),box(1))+' &nbsp;mit λ ∈ ℝ</span></div>';el.querySelectorAll('input').forEach(inp=>{inp.value=a.v[+inp.dataset.i]||'';inp.oninput=()=>{a.v[+inp.dataset.i]=inp.value;ch()}})},
 grade:a=>{const v=(a.v||[]).map(num);if(v.some(isNaN))return no('Bitte beide Kästchen ausfüllen.');if(v[0]===0&&v[1]===0)return no('Der Nullvektor ist kein Richtungsvektor.');if(Math.abs(v[0]-7*v[1])<1e-9)return ok('Richtig: ein Vielfaches von (7 | 1).');
   if(Math.abs(v[1]+7*v[0])<1e-9)return no('Das ist ein Richtungsvektor von t<sub>W</sub> selbst. Gesucht ist einer, der normal darauf steht.');return no('Noch nicht. Prüfen Sie: Ihr Vektor mal (1 | –7) muss 0 ergeben.')},
 hints:['Ein Richtungsvektor von t<sub>W</sub>: ein Schritt nach rechts, die Steigung nach oben, also (1 | –7).','Normalvektor: Komponenten tauschen, bei einer das Vorzeichen ändern.'],
 sol:'t<sub>P</sub>: X = P + λ · '+cv(7,1)+' (jedes Vielfache k · '+cv(7,1)+' mit k ≠ 0 zählt ebenfalls)',
 expl:'t<sub>W</sub> hat die Steigung –7, also den Richtungsvektor '+cv(1,'–7')+'. Ein Vektor mit Skalarprodukt 0 dazu ist '+cv(7,1)+': 1 · 7 + (–7) · 1 = 0. Abkürzung: Die Koeffizienten von 7 · x + 1 · y = 2 bilden schon einen Normalvektor von t<sub>W</sub>.',
 walk:()=>{const pl=P({W:640,H:280,x0:-3,x1:9,y0:-7,y1:4});return [
 {t:'Richtungsvektor',html:'<h3>Aus der Steigung</h3><p>Steigung –7: Geht man 1 nach rechts, geht es 7 nach unten. Das ist der Richtungsvektor (1 | –7).</p><button class="btn sec sm" data-replay>Nochmal</button>',
  fig:el=>{const go=()=>anim(1500,k=>{el.innerHTML=SV('Richtungsvektor von tW',pl.axes([-2,2,4,6,8],[-6,-4,-2,2],'x','y')+ARW(pl.sx(0),pl.sy(0),pl.sx(1*k),pl.sy(-7*k),CY,3)+T(pl.sx(1)+10,pl.sy(-6),'(1 | –7)',CY))});go();return go}},
 {t:'Normal dazu',html:'<h3>Tauschen und ein Vorzeichen ändern</h3><div class="eq" style="font-size:17px;display:flex;flex-direction:column;gap:6px"><span>(1 | –7) → (7 | 1)</span><span>1 · 7 + (–7) · 1 = 0 ✓</span></div><div class="key">Jedes Vielfache, etwa (14 | 2) oder (–7 | –1), ist genauso richtig.</div>',
  fig:el=>{const go=()=>anim(1500,k=>{el.innerHTML=SV('Zwei normale Richtungsvektoren',pl.axes([-2,2,4,6,8],[-6,-4,-2,2],'x','y')+ARW(pl.sx(0),pl.sy(0),pl.sx(1),pl.sy(-7),CY,3)+ARW(pl.sx(0),pl.sy(0),pl.sx(7*k),pl.sy(1*k),AM,3)+T(pl.sx(1)+10,pl.sy(-6),'(1 | –7)',CY)+T(pl.sx(7*k)-10,pl.sy(1*k)-12,'(7 | 1)',AM,{a:'end'}))});go();return go}}]}},
{id:'26b1',label:'b1',type:'input',gk:'AN 3.3*',
 q:'Für die 2. Ableitungsfunktion f″ der Funktion f gilt:<div class="formula">f″(x) = 18 · x – 18</div><b>1)</b> Ermitteln Sie die Koordinaten des Wendepunkts W des Graphen von f.',
 fields:[IN('<span class="b6">W = (</span>','',80,'x-Koordinate'),IN('<span class="b6">|</span>','<span class="b6">)</span>',80,'y-Koordinate')],
 grade:a=>{const v=(a.v||[]).map(num);if(v.every(isNaN))return no('Noch nichts eingetragen.');if(v[0]===1&&v[1]===-5)return ok('Richtig: W = (1 | –5).');if(v[0]===1&&v[1]===9)return no('x stimmt. Vorzeichen: 7 · 1 + y = 2 ergibt y = –5.');if(v[0]===1)return no('x = 1 stimmt. Die y-Koordinate liefert die Tangente: W liegt auf t<sub>W</sub>.');return no('Noch nicht. Die Wendestelle ist die Nullstelle von f″.')},
 hints:['Wendestelle von f = Nullstelle von f″ (Ableiten verschiebt alles um eine Stufe).','f selbst kennen Sie nicht. Aber W liegt auf der Tangente t<sub>W</sub>.'],
 sol:'f″(x) = 0 → x = 1; 7 · 1 + y = 2 → y = –5; W = (1 | –5)',
 expl:'Die Wendestelle ist die Nullstelle von f″: 18 · x – 18 = 0, also x = 1. Die Funktion f ist nicht vollständig bekannt. Der Wendepunkt liegt aber auf seiner eigenen Tangente, also 7 · 1 + y = 2 und y = –5.',
 walk:()=>{const pl=P({W:640,H:280,x0:-1,x1:3.4,y0:-12,y1:8});return [
 {t:'x-Koordinate',html:'<h3>Nullstelle von f″</h3><div class="eq" style="font-size:17px">18 · x – 18 = 0 → x = 1</div><div class="key">Nullstelle – Extremstelle – Wendestelle: Was bei f die Wendestelle ist, ist bei f″ die Nullstelle.</div>',
  fig:el=>{const p2=P({W:640,H:280,x0:-1,x1:3,y0:-40,y1:40});el.innerHTML=SV('Gerade f zweistrich mit Nullstelle bei 1',p2.axes([1,2],[-20,20],'x','f″(x)')+'<path d="'+p2.path(x=>18*x-18,-1,3)+'" fill="none" stroke="'+MA+'" stroke-width="3"/><circle cx="'+p2.sx(1)+'" cy="'+p2.sy(0)+'" r="8" fill="'+AM+'"/>'+T(p2.sx(1)+12,p2.sy(0)+22,'x = 1',AM))}},
 {t:'y-Koordinate',html:'<h3>W liegt auf t<sub>W</sub></h3><div class="eq" style="font-size:17px">7 · 1 + y = 2 → y = –5</div><p>Zur Veranschaulichung eine Funktion, die alle Angaben erfüllt: f(x) = 3x³ – 9x² + 2x – 1. Für die Aufgabe braucht man sie nicht.</p><button class="btn sec sm" data-replay>Nochmal</button>',
  fig:el=>{const go=()=>anim(2000,k=>{el.innerHTML=SV('Graph mit Wendetangente',pl.axes([1,2,3],[-10,-5,5],'x','y')+'<path d="'+pl.path(F26,-0.6,-0.6+3.8*k)+'" fill="none" stroke="'+CY+'" stroke-width="3"/>'+(k>0.5?'<path d="'+pl.path(T26,-0.6,2)+'" fill="none" stroke="'+AM+'" stroke-width="2" stroke-dasharray="7 5"/><circle cx="'+pl.sx(1)+'" cy="'+pl.sy(-5)+'" r="8" fill="'+AM+'"/>'+T(pl.sx(1)+12,pl.sy(-5)-10,'W = (1 | –5)',AM)+T(pl.sx(-0.2),pl.sy(5),'t<tspan font-size="10" dy="3">W</tspan>',AM):''))});go();return go}}]}},
{id:'26c1',label:'c1',type:'lueck',gk:'AN 3.3*',pm:'[0 / ½ / 1 P.]',
 q:'Gegeben ist eine Polynomfunktion 3. Grades g mit g(x) = a<sub>1</sub> · x³ + b<sub>1</sub> · x² + c<sub>1</sub> · x + d<sub>1</sub> mit a<sub>1</sub>, b<sub>1</sub>, c<sub>1</sub>, d<sub>1</sub> ∈ ℝ und a<sub>1</sub> ≠ 0.<br><br><b>1)</b> Ergänzen Sie die Textlücken im nachstehenden Satz durch Ankreuzen des jeweils zutreffenden Satzteils so, dass eine richtige Aussage entsteht.',
 sentence:'Die Polynomfunktion 3. Grades g hat {1}; das Krümmungsverhalten des Graphen von g ist unabhängig von der Wahl der Parameter {2}.',
 g1:['entweder keine oder genau eine Extremstelle','entweder keine oder genau zwei Extremstellen','in jedem Fall genau zwei Extremstellen'],g2:['a<sub>1</sub> und c<sub>1</sub>','b<sub>1</sub> und c<sub>1</sub>','c<sub>1</sub> und d<sub>1</sub>'],ans:[1,2],
 hints:['g′ ist eine quadratische Funktion. Wie viele Nullstellen mit Vorzeichenwechsel kann sie haben?','Das Krümmungsverhalten steht in g″. Welche Parameter kommen dort noch vor?'],
 sol:'① entweder keine oder genau zwei Extremstellen &nbsp;&nbsp; ② c<sub>1</sub> und d<sub>1</sub>',
 expl:'g′(x) = 3a<sub>1</sub>x² + 2b<sub>1</sub>x + c<sub>1</sub> hat keine, eine doppelte oder zwei Nullstellen. Bei der doppelten Nullstelle wechselt g′ das Vorzeichen nicht, das ist ein Sattelpunkt und keine Extremstelle. Also keine oder zwei. g″(x) = 6a<sub>1</sub>x + 2b<sub>1</sub>: c<sub>1</sub> und d<sub>1</sub> sind beim zweiten Ableiten verschwunden.',
 walk:()=>{const pl=P({W:640,H:280,x0:-4,x1:4,y0:-8,y1:8});return [
 {t:'Ausprobieren',html:'<h3>Vier Regler</h3><p>Beobachten Sie die Zahl der Extremstellen und die Lage des Wendepunkts. c₁ und d₁ verschieben ihn nur senkrecht oder kippen den Graphen, die Wendestelle bleibt.</p>'+range('ga','a₁','-1','1','0.1','0.5')+range('gb','b₁','-2','2','0.1','0')+range('gc','c₁','-4','4','0.1','-2')+range('gd','d₁','-4','4','0.1','0')+'<div class="readout" id="gr"></div>',
  fig:(el,root)=>{const draw=()=>{let [a,b,c,d]=['ga','gb','gc','gd'].map(i=>+root.querySelector('#'+i).value);if(Math.abs(a)<0.05)a=0.1;const g=x=>a*x**3+b*x*x+c*x+d,D=4*b*b-12*a*c,xw=-b/(3*a);
    let s=pl.axes([-3,-2,-1,1,2,3],[-6,-3,3,6],'x','y')+'<path d="'+pl.path(g,-4,4,240)+'" fill="none" stroke="'+CY+'" stroke-width="3"/>';const ex=[];if(D>1e-9){[(-2*b+Math.sqrt(D))/(6*a),(-2*b-Math.sqrt(D))/(6*a)].forEach(x=>{ex.push(x);if(Math.abs(x)<4&&Math.abs(g(x))<8)s+='<circle cx="'+pl.sx(x)+'" cy="'+pl.sy(g(x))+'" r="7" fill="'+GR+'"/>'})}
    if(Math.abs(xw)<4&&Math.abs(g(xw))<8)s+='<circle cx="'+pl.sx(xw)+'" cy="'+pl.sy(g(xw))+'" r="7" fill="'+AM+'"/>';el.innerHTML=SV('Polynomfunktion dritten Grades mit Extrem- und Wendepunkten',s);
    root.querySelector('#gr').innerHTML='<span style="color:var(--green)">Extremstellen: '+ex.length+'</span><span style="color:var(--amber)">Wendestelle x = '+f2(xw)+'</span>'};['ga','gb','gc','gd'].forEach(i=>root.querySelector('#'+i).oninput=draw);draw()}},
 {t:'Begründung',html:'<h3>Ableiten zeigt es</h3>'+HANDBTNS,fig:handStep([['g′(x) = 3a₁x² + 2b₁x + c₁','quadratisch'],['0, 1 (doppelt) oder 2 Nullstellen','doppelte Nullstelle: kein Vorzeichenwechsel'],['→ keine oder genau zwei Extremstellen',''],['g″(x) = 6a₁x + 2b₁','c₁ und d₁ sind weg'],['→ Krümmung hängt nicht von c₁ und d₁ ab','']])}]}}
]});

/* ================= 27 Siebenkampf der Frauen ================= */
const BP27=[5959,6143.5,6452,6713.5,6947];
function box27(k,dark){const sx=v=>40+(v-5900)*0.5,c=dark?WH:INK,tx=dark?TX:INK;k=k==null?1:k;let s='';
  for(let v=5900;v<=7000;v+=100)s+=L(sx(v),30,sx(v),120,dark?LN:'rgba(31,42,68,.18)',1)+'<text x="'+sx(v)+'" y="138" font-size="10" fill="'+tx+'" text-anchor="middle" font-family="'+(dark?'Schibsted Grotesk':'inherit')+'">'+(v/1000).toFixed(3).replace('.',' ')+'</text>';
  s+=L(sx(BP27[0]),70,sx(BP27[1]),70,c,2)+L(sx(BP27[3]),70,sx(BP27[4]),70,c,2)+L(sx(BP27[0]),52,sx(BP27[0]),88,c,2)+L(sx(BP27[4]),52,sx(BP27[4]),88,c,2)+'<rect x="'+sx(BP27[1])+'" y="44" width="'+(sx(BP27[3])-sx(BP27[1]))+'" height="52" fill="'+(dark?'rgba(92,225,230,.15)':'#BFC4CC')+'" stroke="'+c+'" stroke-width="2"/>'+L(sx(BP27[2]),44,sx(BP27[2]),96,c,2);
  BP27.forEach((v,i)=>{if(k*5>i)s+='<text x="'+sx(v)+'" y="22" font-size="11" text-anchor="middle" fill="'+(dark?[CY,AM,GR,AM,CY][i]:INK)+'" font-family="'+(dark?'Schibsted Grotesk':'inherit')+'">'+fmt(v).replace(/^(\d)(\d{3})/,'$1 $2')+'</text>'});return s}
T2.push({nr:27,teil:2,title:'Siebenkampf der Frauen',intro:'Beim <i>Siebenkampf der Frauen</i> müssen Sportlerinnen die sieben Disziplinen Kugelstoßen, Speerwurf, Hochsprung, Weitsprung, 100-m-Hürdenlauf, 200-m-Lauf und 800-m-Lauf absolvieren.<br><br>Die Leistung einer Sportlerin wird in jeder Disziplin mit Punkten bewertet. Diese Punkte werden mit einer für die jeweilige Disziplin entwickelten Formel berechnet und auf ganze Zahlen abgerundet.<br><br>Die Gesamtpunktzahl für eine Sportlerin ergibt sich als Summe der auf ganze Zahlen abgerundeten erhaltenen Punkte aus allen sieben Disziplinen.',items:[
{id:'27a1',label:'a1',type:'mc',gk:'WS 1.3*',
 q:'Die Verteilung der Gesamtpunktzahlen der Sportlerinnen im Finale des Siebenkampfs der Frauen bei den Leichtathletik-Weltmeisterschaften 2022 ist im nachstehenden Boxplot dargestellt.<svg viewBox="0 0 640 150" style="max-width:560px;margin:10px auto" role="img" aria-label="Boxplot der Gesamtpunktzahlen">'+box27(1,false)+'</svg><b>1)</b> Kreuzen Sie die beiden zutreffenden Aussagen an.',
 opts:['Die Gesamtpunktzahl der Sportlerin mit den wenigsten Punkten ist um 20 % niedriger als die Gesamtpunktzahl der Sportlerin mit den meisten Punkten.','Die Spannweite der Gesamtpunktzahlen beträgt mehr als 1 000.','Es gibt zumindest eine Sportlerin, die eine Gesamtpunktzahl von 6 947 erreicht hat.','Mehr als 50 % der Sportlerinnen haben eine Gesamtpunktzahl von mehr als 6 713,5 erreicht.','Mindestens 75 % der Sportlerinnen haben eine Gesamtpunktzahl von mindestens 6 143,5 erreicht.'],right:[2,4],
 hints:['Lesen Sie die fünf Kennzahlen ab: Minimum, Q₁, Median, Q₃, Maximum.','Das Maximum ist ein tatsächlich erreichter Wert.'],
 sol:'Zumindest eine Sportlerin hat 6 947 Punkte; mindestens 75 % haben mindestens 6 143,5 Punkte.',
 expl:'5 959 / 6 947 ≈ 0,858, also rund 14 % weniger, nicht 20 %. Spannweite: 6 947 – 5 959 = 988. Das Maximum 6 947 hat jemand erreicht. Über Q<sub>3</sub> liegen höchstens 25 %. Ab Q<sub>1</sub> = 6 143,5 liegen mindestens 75 %.',
 walk:()=>[
 {t:'Ablesen',html:'<h3>Fünf Zahlen</h3><div class="eq" style="font-size:15px;display:flex;flex-direction:column;gap:4px"><span style="color:var(--cyan)">Min 5 959 · Max 6 947</span><span style="color:var(--amber)">Q₁ 6 143,5 · Q₃ 6 713,5</span><span style="color:var(--green)">Median 6 452</span></div><button class="btn sec sm" data-replay>Nochmal</button>',fig:el=>{const go=()=>anim(1600,k=>{el.innerHTML=SV('Boxplot mit Kennzahlen',box27(k,true),160)});go();return go}},
 {t:'Aussagen prüfen',html:'<h3>Eine nach der anderen</h3><div class="opt3"><div class="n">um 20 % niedriger <small>5 959 / 6 947 = 0,858 → 14,2 %</small></div><div class="n">Spannweite &gt; 1 000 <small>6 947 – 5 959 = 988</small></div><div class="y">6 947 erreicht <small>das Maximum ist ein Datenwert</small></div><div class="n">mehr als 50 % über 6 713,5 <small>über Q₃ liegen höchstens 25 %</small></div><div class="y">mindestens 75 % ab 6 143,5 <small>Q₁ und alles darüber</small></div></div>',fig:el=>{el.innerHTML=SV('Boxplot',box27(1,true),160)}}]},
{id:'27b1',label:'b1',type:'input',gk:'FA 3.1*',
 q:'Die Punkte, die eine Sportlerin beim Speerwurf erhält, hängen von der Wurfweite x (in m) ab. Um die Punkte zu ermitteln, wird die Wurfweite x in die nachstehende Funktion S eingesetzt und der Funktionswert S(x) auf eine ganze Zahl abgerundet.<div class="formula">S(x) = 15,9803 · (x – 3,8)<sup>b</sup> &nbsp; mit x ≥ 3,8 und b ∈ ℝ<sup>+</sup></div>Für die Wurfweite 58,29 m ergibt sich der Funktionswert S(58,29) = 1 021,77.<br><br><b>1)</b> Berechnen Sie mithilfe des obigen Verfahrens die Punkte für die Wurfweite 43,80 m.',
 fields:[IN('','Punkte',120,'Punkte')],
 grade:a=>{const v=num(String((a.v||[])[0]||'').replace(/\.(?=\d{3})/g,''));if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(v===740)return ok('Richtig: 740 Punkte.');if(v===741)return no('741 ist laut Lösungsschlüssel falsch: Das Verfahren rundet ab.');if(inr(v,740.5,741))return no('Der Funktionswert stimmt. Das Verfahren verlangt noch das Abrunden auf eine ganze Zahl.');return no('Noch nicht. Bestimmen Sie zuerst b.')},
 hints:['Setzen Sie 58,29 und 1 021,77 ein und lösen Sie nach b.','Danach S(43,8) berechnen und abrunden.'],
 sol:'b = 1,0399…; S(43,8) = 740,8… → 740 Punkte (741 ist falsch)',
 expl:'1 021,77 = 15,9803 · 54,49<sup>b</sup> liefert b ≈ 1,0400. Dann S(43,8) = 15,9803 · 40<sup>b</sup> ≈ 740,8. Laut Angabe wird abgerundet: 740 Punkte. Wer kaufmännisch rundet, verliert den Punkt.',
 walk:()=>[
 {t:'b berechnen',html:'<h3>Mit Logarithmus</h3>'+HANDBTNS,fig:handStep([['1 021,77 = 15,9803 · 54,49<sup>b</sup>','58,29 – 3,8 = 54,49'],['54,49<sup>b</sup> = 63,939…','durch 15,9803'],['b · ln(54,49) = ln(63,939…)','logarithmieren'],['b = '+fr('4,1580…','3,9980…')+' = 1,0399…','']])},
 {t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['NLöse(15.9803*(58.29-3.8)^b=1021.77, b)','{b = 1.04}'],['S(x):=15.9803*(x-3.8)^1.0399993',''],['S(43.8)','740.84']],['Gleichung für b numerisch lösen.','Mit dem genauen b die Funktion definieren.','S(43,8) ≈ 740,84, davon der ganzzahlige Teil.'])},
 {t:'Abrunden',html:'<h3>740, nicht 741</h3><div class="key">Die Angabe sagt: auf eine ganze Zahl abrunden. 740,84 wird zu 740. Der Lösungsschlüssel wertet 741 ausdrücklich als falsch.</div>',
  fig:el=>{const sx=v=>80+(v-739.5)*240;el.innerHTML=SV('Zahlenstrahl zwischen 740 und 741',L(40,140,600,140,TX,2)+[740,741].map(v=>L(sx(v),128,sx(v),152,WH,2)+T(sx(v),180,String(v),WH,{a:'middle',fs:16})).join('')+'<circle cx="'+sx(740.84)+'" cy="140" r="8" fill="'+AM+'"/>'+T(sx(740.84),116,'740,84',AM,{a:'middle'})+ARW(sx(740.84)-6,150,sx(740)+8,150,GR,3)+T((sx(740)+sx(740.84))/2,212,'abrunden',GR,{a:'middle'}))}}]},
{id:'27b2',label:'b2',type:'input',gk:'AG 4.1*',
 q:'Die Geschwindigkeit eines Speers beim Abwurf kann durch den Vektor '+vec('v')+' = '+cv('v<sub>x</sub>','v<sub>y</sub>')+' mit v<sub>x</sub>, v<sub>y</sub> &gt; 0 beschrieben werden (siehe nebenstehende Abbildung).<svg viewBox="0 0 260 120" style="max-width:240px;margin:10px auto" role="img" aria-label="Rechtwinkeliges Dreieck aus v x, v y und v mit Winkel alpha"><path d="M20 100 L220 100 L220 30 Z" fill="none" stroke="'+INK+'" stroke-width="1.4"/>'+ARW(20,100,220,30,INK,2)+'<path d="M58 100 A38 38 0 0 0 55.8 87.4" fill="none" stroke="'+INK+'"/><text x="64" y="96" font-size="11" font-style="italic" fill="'+INK+'">α</text><path d="M208 100 L208 88 L220 88" fill="none" stroke="'+INK+'"/><text x="120" y="116" font-size="12" font-style="italic" fill="'+INK+'">v<tspan font-size="8" dy="2">x</tspan></text><text x="228" y="70" font-size="12" font-style="italic" fill="'+INK+'">v<tspan font-size="8" dy="2">y</tspan></text><text x="110" y="56" font-size="12" font-style="italic" fill="'+INK+'">v</text></svg><b>2)</b> Stellen Sie mithilfe von v<sub>x</sub> und v<sub>y</sub> eine Formel zur Berechnung von α auf.',
 fields:[IN('<span class="b6">α =</span>','',260,'Formel für alpha',{text:1,ph:'z. B. arccos(p/q), Indizes als vx, vy'})],preview:v=>v[0]?'<span class="lb">Vorschau</span>α = '+PK.pretty(String(v[0]).replace(/v_?([xy])/g,'v<sub>$1</sub>')):'',
 grade:a=>{const AL={'v_x':'u','vₓ':'u','vx':'u','Vx':'u','v_y':'w','vy':'w','Vy':'w'};const f=fexpr((a.v||[])[0],['u','w'],AL),P3=[{u:3,w:2},{u:5,w:7},{u:1,w:4}];if(!f)return no('Die Formel kann ich nicht lesen. Schreiben Sie vx und vy.');
   if(same(f,V=>Math.atan(V.w/V.u),P3))return ok('Richtig.');if(same(f,V=>Math.atan(V.u/V.w),P3))return no('Gegenkathete ist v<sub>y</sub>, Ankathete v<sub>x</sub>.');if(same(f,V=>V.w/V.u,P3)||same(f,V=>Math.tan(V.w/V.u),P3))return no('Das ist tan(α). Für den Winkel braucht man arctan.');return no('Noch nicht.')},
 hints:['Im rechtwinkeligen Dreieck liegt v<sub>y</sub> gegenüber von α, v<sub>x</sub> daneben.'],
 sol:'α = arctan('+fr('v<sub>y</sub>','v<sub>x</sub>')+')',
 expl:'tan(α) = Gegenkathete / Ankathete = v<sub>y</sub> / v<sub>x</sub>. Gleichwertig und ebenfalls richtig: α = arcsin(v<sub>y</sub> / |'+vec('v')+'|) mit |'+vec('v')+'| = '+sqrt('v<sub>x</sub>² + v<sub>y</sub>²')+'.',
 walk:()=>[
 {t:'Ausprobieren',html:'<h3>Steiler oder flacher</h3><p>Ziehen Sie an den Komponenten. Je größer v<sub>y</sub> im Vergleich zu v<sub>x</sub>, desto steiler der Abwurf.</p>'+range('vx','vₓ in m/s','5','30','1','24')+range('vy','v<sub>y</sub> in m/s','2','25','1','14')+'<div class="readout" id="vr"></div>',
  fig:(el,root)=>{const draw=()=>{const u=+root.querySelector('#vx').value,w=+root.querySelector('#vy').value,k=15,x0=60,y0=240,al=Math.atan(w/u);
    el.innerHTML=SV('Geschwindigkeitsvektor mit Komponenten',L(x0,y0,x0+u*k,y0,GR,3)+L(x0+u*k,y0,x0+u*k,y0-w*k,CO,3)+ARW(x0,y0,x0+u*k,y0-w*k,CY,3.5)+'<path d="M'+(x0+50)+' '+y0+' A50 50 0 0 0 '+(x0+50*Math.cos(al))+' '+(y0-50*Math.sin(al))+'" fill="none" stroke="'+AM+'" stroke-width="2.5"/>'+T(x0+56,y0-8,'α',AM)+T(x0+u*k/2,y0+22,'vₓ',GR,{a:'middle'})+T(x0+u*k+8,y0-w*k/2,'v<tspan font-size="10" dy="3">y</tspan>',CO));
    root.querySelector('#vr').innerHTML='<span>tan(α) = '+w+' / '+u+'</span><span style="color:var(--amber)">α = '+f2(deg(al),1)+'°</span>'};['vx','vy'].forEach(i=>root.querySelector('#'+i).oninput=draw);draw()}}]},
{id:'27c1',label:'c1',type:'input',gk:'AG 4.1*',
 q:'Die Laufbewerbe werden auf einer sogenannten <i>400-m-Bahn</i> ausgetragen, die aus mehreren nebeneinander liegenden und unterschiedlich langen Laufbahnen besteht (siehe nachstehende Abbildung).'+(()=>{let s='<svg viewBox="0 0 420 262" style="max-width:440px;margin:10px auto" role="img" aria-label="Laufbahn mit zwei Halbkreisen, Punkten A1, A2, B1, B2, C und Bogen z">';const cx=270,cy=134,r1=84,r2=98;
   s+='<path d="M'+cx+' '+(cy-r1)+' A'+r1+' '+r1+' 0 0 1 '+cx+' '+(cy+r1)+'" fill="none" stroke="'+INK+'" stroke-width="2" stroke-dasharray="6 4"/><path d="M'+cx+' '+(cy-r2)+' A'+r2+' '+r2+' 0 0 1 '+(cx+r2*Math.cos(1.5))+' '+(cy+r2*Math.sin(1.5))+'" fill="none" stroke="'+INK+'" stroke-width="2"/>';
   s+=L(60,cy-r1,cx,cy-r1,INK,1.4,'6 4')+L(60,cy+r1,cx,cy+r1,'#888',1,'6 4')+L(80,cy-r1,cx,cy-r2,INK,1.6)+'<path d="M60 '+(cy-r1)+' A84 84 0 0 0 60 '+(cy+r1)+'" fill="none" stroke="#888" stroke-dasharray="6 4"/>';
   s+='<g font-size="11" font-style="italic" fill="'+INK+'"><text x="76" y="'+(cy-r1+16)+'">C</text><text x="'+(cx-6)+'" y="'+(cy-r1+16)+'">B<tspan font-size="8" dy="2">1</tspan></text><text x="'+(cx-6)+'" y="'+(cy-r2-6)+'">B<tspan font-size="8" dy="2">2</tspan></text><text x="'+(cx-16)+'" y="'+(cy+r1-6)+'">A<tspan font-size="8" dy="2">1</tspan></text><text x="'+(cx+r2*Math.cos(1.5)+4)+'" y="'+(cy+r2*Math.sin(1.5)+12)+'">A<tspan font-size="8" dy="2">2</tspan></text><text x="'+(cx-6)+'" y="'+(cy+r2+16)+'">z</text></g>';
   s+='<path d="M'+cx+' '+(cy+r2)+' A'+r2+' '+r2+' 0 0 0 '+(cx+r2*Math.cos(1.5))+' '+(cy+r2*Math.sin(1.5))+'" fill="none" stroke="'+INK+'" stroke-width="3"/>'+[[80,cy-r1],[cx,cy-r1],[cx,cy-r2],[cx,cy+r1],[cx+r2*Math.cos(1.5),cy+r2*Math.sin(1.5)]].map(p=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="3" fill="'+INK+'"/>').join('');
   s+='<text x="175" y="12" font-size="11" fill="'+INK+'" text-anchor="middle">84,39 m</text>'+L(80,18,cx,18,INK,0.8)+'<text x="'+(cx+r2+16)+'" y="'+(cy-r1-4)+'" font-size="10" fill="'+INK+'">1,12 m</text>'+L(cx+4,cy-r1,cx+r2+12,cy-r1,'#888',0.8)+L(cx+4,cy-r2,cx+r2+12,cy-r2,'#888',0.8)+'<text x="24" y="'+(cy+4)+'" font-size="10" fill="'+INK+'">73,60 m</text>'+L(50,cy-r1,50,cy+r1,INK,0.8);return s+'</svg>'})()+'Um die unterschiedlichen Längen der Laufbahnen auszugleichen, starten die Sportlerinnen an verschiedenen Stellen.<br><br>Sportlerin 1 startet im Punkt A<sub>1</sub> und läuft entlang des inneren Halbkreises nach B<sub>1</sub> und weiter zu C.<br>Sportlerin 2 startet im Punkt A<sub>2</sub> und läuft entlang des benachbarten Halbkreises nach B<sub>2</sub> und weiter zu C.<br><br>Die dabei von den beiden Sportlerinnen zurückgelegten Wege sind gleich lang.<br><br><b>1)</b> Berechnen Sie mithilfe der obigen Abbildung die Länge des Kreisbogens z.',
 fields:[IN('<span class="b6">z ≈</span>','m',120,'Länge von z')],
 grade:a=>{const v=num((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(inr(v,3.45,3.6))return ok('Richtig: z ≈ 3,5 m.');if(inr(v,7.0,7.1))return no('Der Bogen beim Start ist nur ein Stück des Halbkreises. Rechnen Sie mit dem Radius, nicht mit dem Durchmesser als Umfangsanteil.');if(inr(v,0.005,0.01))return no('Das ist nur der Unterschied der Geraden. Auch der Halbkreis außen ist länger.');return no('Noch nicht. Stellen Sie die beiden Weglängen gleich.')},
 hints:['Innerer Radius: 73,60 / 2 = 36,80 m. Äußerer Radius: 36,80 + 1,12 = 37,92 m.','Sportlerin 2 läuft den äußeren Halbkreis ohne das Stück z und dann schräg zu C.'],
 sol:'Sportlerin 1: 36,80 · π + 84,39 = 200,00…<br>Sportlerin 2: (36,80 + 1,12) · π – z + '+sqrt('1,12² + 84,39²')+'<br>gleichsetzen: z = 3,52… ≈ 3,5 m',
 expl:'Der Weg von Sportlerin 2 ist der äußere Halbkreis minus z plus die schräge Strecke von B<sub>2</sub> nach C. Die schräge Strecke ist nur 7 mm länger als 84,39 m. Fast der ganze Vorsprung kommt vom größeren Radius: 1,12 · π ≈ 3,52 m.',
 walk:()=>{const cx=380,cy=140,r1=100,r2=118,arc=(r,a0,a1)=>'M'+(cx+r*Math.cos(a0))+' '+(cy+r*Math.sin(a0))+' A'+r+' '+r+' 0 0 '+(a1<a0?0:1)+' '+(cx+r*Math.cos(a1))+' '+(cy+r*Math.sin(a1));return [
 {t:'Zwei Wege',html:'<h3>Innen und außen</h3><p>Cyan: Sportlerin 1, Halbkreis innen und gerade zu C. Bernstein: Sportlerin 2, startet um z weiter vorne, läuft außen und dann schräg zu C.</p><button class="btn sec sm" data-replay>Nochmal</button>',
  fig:el=>{const zA=Math.PI/2-3.526/37.92;const go=()=>anim(3000,k=>{const t=Math.min(1,k*1.4);let s='<path d="'+arc(r1,Math.PI/2,-Math.PI/2)+'" fill="none" stroke="'+LN+'" stroke-width="10"/><path d="'+arc(r2,Math.PI/2,-Math.PI/2)+'" fill="none" stroke="'+LN+'" stroke-width="10"/>'+L(120,cy-r1,cx,cy-r1,LN,10);
    s+='<path d="'+arc(r1,Math.PI/2,Math.PI/2-Math.PI*t)+'" fill="none" stroke="'+CY+'" stroke-width="4"/><path d="'+arc(r2,zA,zA-(zA+Math.PI/2)*t)+'" fill="none" stroke="'+AM+'" stroke-width="4"/>';
    if(k>0.72){const u=(k-0.72)/0.28;s+=L(cx,cy-r1,cx-(cx-120)*u,cy-r1,CY,4)+L(cx,cy-r2,cx-(cx-120)*u,cy-r2+(r2-r1)*u,AM,4)}
    s+='<path d="'+arc(r2,Math.PI/2,zA)+'" fill="none" stroke="'+MA+'" stroke-width="6"/>'+T(cx+8,cy+r2+22,'z',MA,{fs:15})+T(120,cy-r1-26,'C',WH)+'<circle cx="120" cy="'+(cy-r1)+'" r="5" fill="'+WH+'"/>';el.innerHTML=SV('Zwei Laufwege auf der Bahn',s,290)});go();return go}},
 {t:'Gleichung',html:'<h3>Gleich lange Wege</h3>'+HANDBTNS,fig:handStep([['36,80 · π + 84,39 = 200,00…','Sportlerin 1'],['37,92 · π – z + '+sqrt('1,12² + 84,39²')+'','Sportlerin 2'],['119,13… – z + 84,397… = 200,00…','ausgerechnet'],['z = 3,52… m','']])},
 {t:'Probe mit Gefühl',html:'<h3>Woher kommen die 3,5 m?</h3><div class="eq" style="font-size:16px;display:flex;flex-direction:column;gap:6px"><span>Halbkreis-Unterschied: 1,12 · π = 3,519 m</span><span>Schräge statt gerade: + 0,007 m</span></div><div class="key">Ein Halbkreis mit 1,12 m mehr Radius ist um 1,12 · π länger. Die schräge Strecke fällt kaum ins Gewicht.</div>',fig:el=>{el.innerHTML=SV('Zerlegung von z',L(60,140,60+3.519*150,140,AM,14)+L(60+3.519*150,140,60+3.526*150+6,140,CO,14)+T(60,118,'1,12 · π = 3,519 m',AM)+T(60+3.526*150,176,'+ 7 mm',CO,{a:'end'}))}}]}}
]});

/* ================= 28 Bevölkerungsentwicklung der USA ================= */
const DATA28=[[0,76],[20,106],[40,132],[60,179],[80,227],[100,281]],B28b=Math.pow(132/76,1/40),f28=t=>76*Math.pow(B28b,t);
const B28=t=>3.9/(0.01977+0.98023*Math.exp(-0.03134*t)),dB28=t=>(B28(t+1e-4)-B28(t-1e-4))/2e-4;
T2.push({nr:28,teil:2,title:'Bevölkerungsentwicklung der USA',intro:'Die nachstehende Tabelle beschreibt die Bevölkerungsentwicklung der USA im Zeitraum von 1900 bis 2000.<table class="tbl"><tr><th>Jahr</th><th>Einwohnerzahl der USA in Mio.</th></tr>'+[[1900,76],[1920,106],[1940,132],[1960,179],[1980,227],[2000,281]].map(r=>'<tr><td>'+r[0]+'</td><td>'+r[1]+'</td></tr>').join('')+'</table>',items:[
{id:'28a1',label:'a1',type:'input',gk:'FA 5.1*',
 q:'Für den Zeitraum von 1900 bis 2000 soll die Bevölkerungsentwicklung der USA durch eine Exponentialfunktion f mit f(t) = a · b<sup>t</sup> in Abhängigkeit von der Zeit t modelliert werden.<br>t … Zeit in Jahren mit t = 0 für das Jahr 1900<br>f(t) … Einwohnerzahl der USA zur Zeit t in Mio.<br>a, b ∈ ℝ<sup>+</sup><br><br><b>1)</b> Stellen Sie eine Funktionsgleichung von f auf. Verwenden Sie dafür die in der obigen Tabelle angegebenen Werte für 1900 und 1940.',
 fields:[IN('<span class="b6">f(t) =</span>','',260,'Funktionsgleichung',{text:1,ph:'z. B. 250·1,3^t'})],preview:v=>v[0]?'<span class="lb">Vorschau</span>f(t) = '+PK.pretty(String(v[0]).replace(/^\s*f\s*\(\s*t\s*\)\s*=/i,'')):'',
 grade:a=>{const s=String((a.v||[])[0]||'').replace(/^\s*f\s*\(\s*t\s*\)\s*=/i,'');const f=fexpr(s,['t']);if(!f)return no('Die Gleichung kann ich nicht lesen. Hoch schreiben Sie mit ^, zum Beispiel 250·1,3^t.');const y0=f({t:0}),y20=f({t:20}),y40=f({t:40});
   if(near(y0,76,0.005)&&near(y40,132,0.008)&&near(y20,Math.sqrt(76*132),0.008))return ok('Richtig: f(t) = 76 · 1,0138…<sup>t</sup>.');if(near(y0,76,0.005)&&near(y20,Math.sqrt(76*132),0.03))return no('Der Ansatz stimmt, aber b ist zu stark gerundet. Mindestens vier Nachkommastellen.');
   if(near(y0,76,0.005)&&near(y40,132,0.01))return no('Durch beide Punkte, aber keine Exponentialfunktion. Gefragt ist a · b<sup>t</sup>.');if(near(y0,76,0.005))return no('a = 76 stimmt. b aus 76 · b<sup>40</sup> = 132.');return no('Noch nicht. a ist der Wert bei t = 0.')},
 hints:['a = f(0): der Wert für 1900.','76 · b<sup>40</sup> = 132 nach b lösen: 40. Wurzel ziehen.'],
 sol:'a = 76, b = '+fr(132,76)+'<sup>1/40</sup> = 1,0138…; f(t) = 76 · 1,0138…<sup>t</sup>',
 expl:'Für t = 0 ist b<sup>0</sup> = 1, also a = 76. 1940 ist t = 40: 76 · b<sup>40</sup> = 132, b<sup>40</sup> = 1,7368…, b = 1,01389… Pro Jahr wächst die Bevölkerung im Modell um rund 1,39 %.',
 walk:()=>{const pl=P({W:640,H:280,x0:-5,x1:105,y0:0,y1:320});return [
 {t:'a und b',html:'<h3>Zwei Punkte, zwei Parameter</h3>'+HANDBTNS,fig:handStep([['f(0) = a · b<sup>0</sup> = a = 76','1900 → t = 0'],['f(40) = 76 · b<sup>40</sup> = 132','1940 → t = 40'],['b<sup>40</sup> = '+fr(132,76)+' = 1,7368…',''],['b = 1,7368…<sup>1/40</sup> = 1,01389…','40. Wurzel'],['f(t) = 76 · 1,0139<sup>t</sup>','']])},
 {t:'Graph und Daten',html:'<h3>Wie gut passt das Modell?</h3><p>Die Kurve geht genau durch 1900 und 1940. Später liegt sie über den Daten.</p><button class="btn sec sm" data-replay>Nochmal</button>',
  fig:el=>{const go=()=>anim(2000,k=>{let s=pl.axes([20,40,60,80,100],[100,200,300],'t','Mio.')+'<path d="'+pl.path(f28,0,100*k)+'" fill="none" stroke="'+CY+'" stroke-width="3"/>';DATA28.forEach(([t,v],i)=>{s+='<circle cx="'+pl.sx(t)+'" cy="'+pl.sy(v)+'" r="'+(i===0||i===2?8:6)+'" fill="'+(i===0||i===2?AM:WH)+'"/>'});el.innerHTML=SV('Exponentialmodell und Tabellenwerte',s)});go();return go}},
 {t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['NLöse(76*b^40=132, b)','{b = 1.0139}'],['f(t):=76*1.0138974^t','']],['Gleichung für b, positive Lösung.','Mit genügend Stellen definieren, für a2 wird f(100) gebraucht.'])}]}},
{id:'28a2',label:'a2',type:'input',gk:'AN 1.1*',
 q:'<b>2)</b> Berechnen Sie, um wie viel Prozent f(100) von dem zugehörigen Wert in der Tabelle abweicht.',
 fields:[IN('','%',110,'Abweichung in Prozent')],
 grade:a=>{const s=String((a.v||[])[0]||'');let v=num(s);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(!/%/.test(s)&&Math.abs(v)<1)v*=100;v=Math.abs(v);if(inr(v,7.4,7.6))return ok('Richtig: rund 7,5 %.');if(inr(v,6.9,7.1))return no('Bezugswert ist der Tabellenwert 281, nicht f(100).');if(inr(v,107.4,107.6))return no('107,5 % ist das Verhältnis. Gefragt ist die Abweichung.');if(inr(v,21,21.2))return no('21,1 Mio. ist die absolute Abweichung. Gefragt sind Prozent.');return no('Noch nicht.')},
 hints:['f(100) mit dem genauen b berechnen.','Relative Abweichung: (f(100) – 281) / 281.'],
 sol:'f(100) = 302,14…; '+fr('302,14… – 281',281)+' = 0,0752… → rund 7,5 %',
 expl:'Das Modell liefert für 2000 rund 302,1 Mio., tatsächlich waren es 281 Mio. Die Abweichung 21,1 Mio. bezogen auf den Tabellenwert ergibt rund 7,5 %. Mit stark gerundetem b (etwa 1,014) kommt 7,9 % heraus, daher genug Stellen mitnehmen.',
 kontext:'„Von dem zugehörigen Wert in der Tabelle abweicht“ legt den Bezugswert fest: Der Tabellenwert 281 ist der Grundwert, durch ihn wird dividiert.',
 walk:()=>[
 {t:'Modell gegen Tabelle',html:'<h3>302,1 gegen 281</h3><div class="eq" style="font-size:16px;display:flex;flex-direction:column;gap:6px"><span>f(100) = 76 · 1,01389…<sup>100</sup> = 302,14…</span><span>'+fr('302,14… – 281',281)+' = 0,0752…</span></div><div class="key">Der Tabellenwert steht im Nenner, weil die Abweichung „von dem Wert in der Tabelle“ gemessen wird.</div><button class="btn sec sm" data-replay>Nochmal</button>',
  fig:el=>{const go=()=>anim(1500,k=>{const h=v=>v*0.7*k;el.innerHTML=SV('Balken für Tabellenwert und Modellwert','<rect x="150" y="'+(250-h(281))+'" width="120" height="'+h(281)+'" fill="'+WH+'" opacity=".8"/><rect x="370" y="'+(250-h(302.14))+'" width="120" height="'+h(302.14)+'" fill="'+CY+'"/>'+L(130,250-h(281),510,250-h(281),AM,1.5,'5 4')+T(210,272,'Tabelle 281',WH,{a:'middle'})+T(430,272,'f(100) = 302,1',CY,{a:'middle'})+(k>0.9?T(500,250-h(292),'+7,5 %',AM):''))});go();return go}}]},
{id:'28b1',label:'b1',type:'input',gk:'AN 3.3*',
 q:'Der belgische Mathematiker Pierre-François Verhulst hat im Jahr 1845 ein Modell zur Berechnung der Bevölkerungsentwicklung der USA erstellt.<br><br>Nach diesem Modell gilt:<div class="formula">B(t) = '+fr('3,9','0,01977 + 0,98023 · ℯ<sup>–0,03134 · t</sup>')+'</div>t … Zeit in Jahren mit t = 0 für das Jahr 1790<br>B(t) … Einwohnerzahl der USA zur Zeit t in Mio.<br><br><b>1)</b> Ermitteln Sie, wie viele Jahre nach 1790 die momentane Änderungsrate der Einwohnerzahl in diesem Modell am größten war.',
 fields:[IN('','Jahre',110,'Jahre nach 1790')],
 grade:a=>{const v=num((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(inr(v,124,125.1))return ok('Richtig: rund 124,6 Jahre nach 1790.');if(inr(v,1914,1915.1))return no('Das ist das Kalenderjahr. Gefragt ist die Zahl der Jahre nach 1790.');if(v<=0.5)return no('Gesucht ist die Stelle, an der B′ am größten ist, nicht B′ selbst.');return no('Noch nicht. Die Änderungsrate ist B′. Wo hat B′ ein Maximum?')},
 kontext:'„Momentane Änderungsrate der Einwohnerzahl“ ist B′(t), die Zunahme in Mio. pro Jahr zu einem Zeitpunkt. „Am größten“ fragt nach der Maximumstelle von B′. Das ist die Wendestelle von B, rechnerisch die Nullstelle von B″.',
 hints:['Gesucht: Maximumstelle von B′.','Maximum von B′ → B″(t) = 0. Das ist die Wendestelle von B.'],
 sol:'B″(t) = 0 → t = 124,5…',
 expl:'Die momentane Änderungsrate ist B′. Ihr Maximum liegt dort, wo B″ = 0 ist, also an der Wendestelle von B. Mit Technologie: t ≈ 124,6, das ist um 1914. Vorher wächst die Bevölkerung immer schneller, danach immer langsamer.',
 walk:()=>{const p1=P({W:640,H:280,x0:-5,x1:260,y0:0,y1:210}),p2=P({W:640,H:280,x0:-5,x1:260,y0:0,y1:1.8});return [
 {t:'Was ist gesucht?',html:'<h3>B, B′ und B″</h3><p>Nullstelle – Extremstelle – Wendestelle: Die Wendestelle von B ist die Extremstelle von B′ und die Nullstelle von B″.</p><button class="btn sec sm" data-replay>Nochmal</button>',
  fig:el=>{const go=()=>anim(2200,k=>{const te=250*k;let s=p1.axes([50,100,150,200,250],[50,100,150,200],'t','')+'<path d="'+p1.path(B28,0,te)+'" fill="none" stroke="'+CY+'" stroke-width="3"/><path d="'+p2.path(dB28,0,te)+'" fill="none" stroke="'+AM+'" stroke-width="3"/>'+T(560,p1.sy(B28(250))-10,'B',CY)+T(560,p2.sy(dB28(250))-10,'B′',AM);
   if(k>0.6)s+=L(p1.sx(124.56),20,p1.sx(124.56),250,MA,2,'6 4')+'<circle cx="'+p1.sx(124.56)+'" cy="'+p1.sy(B28(124.56))+'" r="7" fill="'+MA+'"/><circle cx="'+p2.sx(124.56)+'" cy="'+p2.sy(dB28(124.56))+'" r="7" fill="'+MA+'"/>'+T(p1.sx(124.56)+10,40,'t ≈ 124,6',MA);el.innerHTML=SV('Logistisches Modell B und Änderungsrate B′',s)});go();return go}},
 {t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([['B(t):=3.9/(0.01977+0.98023*exp(-0.03134t))',''],["NLöse(B''(t)=0, t)",'{t = 124.56}']],['Funktion definieren, ℯ hoch etwas als exp(…).','Zwei Apostrophe für die zweite Ableitung.','t ≈ 124,6 Jahre nach 1790.'])},
 {t:'Für Neugierige',html:'<h3>Ohne Technologie</h3><p>Das Modell ist logistisch. Die Änderungsrate ist am größten, wenn die Hälfte der Grenze erreicht ist. Das passiert, wenn der Exponentialterm im Nenner gleich 0,01977 ist.</p>'+HANDBTNS,fig:handStep([['0,98023 · ℯ<sup>–0,03134 · t</sup> = 0,01977','dann ist B = halbe Grenze'],['ℯ<sup>–0,03134 · t</sup> = 0,020168…',''],['–0,03134 · t = ln(0,020168…) = –3,9036…',''],['t = 124,56…','']])}]}},
{id:'28b2',label:'b2',type:'input',gk:'AN 1.3*',
 q:'<b>2)</b> Ermitteln Sie, wie viele Jahre nach 1790 erstmals die momentane Änderungsrate der Einwohnerzahl in diesem Modell halb so groß wie jene im Jahr 1910 war.',
 fields:[IN('','Jahre',110,'Jahre nach 1790')],
 grade:a=>{const v=num((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(inr(v,67.8,68.3))return ok('Richtig: rund 68 Jahre nach 1790.');if(inr(v,180.8,181.3))return no('Das ist die zweite Lösung. „Erstmals“ verlangt die frühere.');if(inr(v,1857,1859))return no('Das ist das Kalenderjahr. Gefragt sind Jahre nach 1790.');if(inr(v,0.75,0.78))return no('Das ist der halbe Wert der Änderungsrate. Gesucht ist der Zeitpunkt.');return no('Noch nicht. Rechnen Sie das Jahr 1910 zuerst in t um.')},
 kontext:'„Halb so groß wie jene im Jahr 1910“: B′(t) = B′(120) / 2. „Erstmals“: Die Gleichung hat zwei Lösungen, vor und nach dem Maximum von B′. Gefragt ist die kleinere.',
 hints:['1910 ist t = 120. Berechnen Sie B′(120).','Lösen Sie B′(t) = B′(120) / 2. Zwei Lösungen, die erste zählt.'],
 sol:'B′(t) = '+fr('B′(120)',2)+' = '+fr('1,537…',2)+' → t<sub>1</sub> = 68,0… (t<sub>2</sub> = 181,0…)',
 expl:'B′(120) ≈ 1,54 Mio. pro Jahr, die Hälfte ≈ 0,77. B′ steigt bis t ≈ 124,6 und fällt danach. Darum wird 0,77 zweimal erreicht: bei t ≈ 68 (um 1858) und bei t ≈ 181. Erstmals heißt t ≈ 68.',
 walk:()=>{const p=P({W:640,H:280,x0:-5,x1:260,y0:0,y1:1.8});return [
 {t:'Zwei Schnittpunkte',html:'<h3>Waagrechte Linie auf halber Höhe</h3><div class="eq" style="font-size:16px;display:flex;flex-direction:column;gap:6px"><span>B′(120) = 1,537…</span><span>B′(t) = 0,768…</span></div><div class="key">Die Linie schneidet B′ zweimal. „Erstmals“ wählt die linke Lösung.</div><button class="btn sec sm" data-replay>Nochmal</button>',
  fig:el=>{const h=dB28(120)/2;const go=()=>anim(2000,k=>{let s=p.axes([50,100,150,200,250],[0.5,1,1.5],'t','B′(t)')+'<path d="'+p.path(dB28,0,250)+'" fill="none" stroke="'+AM+'" stroke-width="3"/><circle cx="'+p.sx(120)+'" cy="'+p.sy(dB28(120))+'" r="7" fill="'+CY+'"/>'+T(p.sx(120)+10,p.sy(dB28(120))-10,'1910',CY);
   s+=L(p.sx(0),p.sy(h),p.sx(250*k),p.sy(h),MA,2,'6 4');if(k>0.35)s+='<circle cx="'+p.sx(68.08)+'" cy="'+p.sy(h)+'" r="8" fill="'+GR+'"/>'+T(p.sx(68.08),p.sy(h)+26,'68,0',GR,{a:'middle'});if(k>0.8)s+='<circle cx="'+p.sx(181.03)+'" cy="'+p.sy(h)+'" r="6" fill="'+DIM+'"/>'+T(p.sx(181.03),p.sy(h)+26,'181,0',DIM,{a:'middle'});el.innerHTML=SV('Änderungsrate mit halber Höhe',s)});go();return go}},
 {t:'Mit GeoGebra',html:'<h3>CAS-Fenster</h3>'+CASBTN,fig:casStep([["B'(120)",'1.54'],["NLöse(B'(t)=B'(120)/2, t)",'{t = 68.08, t = 181.03}']],['B(t) ist aus b1 noch definiert.','Erst den Wert für 1910 ansehen.','Die frühere Lösung: t ≈ 68.'])}]}}
]});

window.T2_2026_01=T2;
window.TERMDATA=window.TERMDATA||{};
window.TERMDATA['2026-01']={id:'2026-01',date:'13.01.2026',kind:'Nebentermin',tasks:[].concat(window.T1_2026_01.map(t=>Object.assign(t,{teil:1})),T2)};
})();
/* Maturatrainer · Erklärungen mit animierter Abbildung, Teil 1, Nebentermin 13.01.2026 (OpenMath). Aufbau wie s3.js. */
(function(){
const {cv}=PK,B=VZ.board,fr=OM.fr,INK='#1F2A44',PEN='#1F4FBF',HI='#B4532A',GR='rgba(31,42,68,.38)',GRID='rgba(31,42,68,.13)';
const nf=v=>String(Math.round(v*1000)/1000).replace('.',',').replace('-','–');
const Bn=(n,k,p)=>{let c=1;for(let i=0;i<k;i++)c=c*(n-i)/(i+1);return c*p**k*(1-p)**(n-k)};
const grid=(V,c,r)=>{for(let i=0;i<=c;i++)V.line(i,0,i,r,{an:'',w:1,c:GRID});for(let j=0;j<=r;j++)V.line(0,j,c,j,{an:'',w:1,c:GRID})};
const F13=x=>-0.06*x*x*x-0.2*x*x+1.0*x+1.3,D13=x=>-0.18*x*x-0.4*x+1,XA=-0.9,XB=2.5;
const F16=x=>0.1*x*x*x+0.645*x*x+0.36*x-2.6;
const v18=t=>0.0008*t**3-0.108*t*t+2.7*t;

const E={
/* 1 Zahlenmengen */
A1:{viz:h=>B(h,{W:460,H:280,x0:0,x1:46,y0:0,y1:28,l:4,r:4,t:4,b:4,label:'Ineinander liegende Zahlenmengen',init:V=>{[[1,1,45,27,'ℂ'],[4,3,42,25,'ℝ'],[7,5,32,23,'ℚ'],[10,7,26,21,'ℤ'],[13,9,20,19,'ℕ']].forEach(q=>{V.poly([[q[0],q[1]],[q[2],q[1]],[q[2],q[3]],[q[0],q[3]]],{an:'',c:GR,fill:'rgba(255,255,255,.5)'});V.text(q[0]+0.8,q[3]-2,q[4],{fs:14,w:700,an:''})})}}),steps:[
 {t:'Erst vereinfachen',x:'Drei der Zahlen lassen sich ausrechnen.',m:fr(20,5)+' = 4, &nbsp;–√169 = –13, &nbsp;1,4̇ = '+fr(13,9)},
 {t:'ℕ',x:'4 ist eine natürliche Zahl.',m:'→ C',a:V=>{V.pt(16.5,13,{c:HI,lab:'20/5 = 4',a:'middle',dx:0,dy:-9})}},
 {t:'ℤ\\ℕ',x:'–13 ist ganz, aber nicht natürlich.',m:'→ D',a:V=>{V.pt(23,13,{c:HI,lab:'–13',a:'middle',dx:0,dy:-9})}},
 {t:'ℚ\\ℤ',x:'1,4̇ ist periodisch, also ein Bruch, aber keine ganze Zahl.',m:'→ F',a:V=>{V.pt(29,13,{c:HI,lab:'1,4̇',a:'middle',dx:0,dy:-9})}},
 {t:'ℂ\\ℝ',x:'2 · i ist komplex, aber nicht reell.',m:'→ E',a:V=>{V.pt(43.5,13,{c:HI,lab:'2i',a:'middle',dx:0,dy:-9})}},
 {t:'Übrig',x:'√7 und π/4 sind irrational. Sie liegen in ℝ\\ℚ, und diese Menge wird nicht gefragt.',a:V=>{V.pt(37,13,{c:GR,lab:'√7',a:'middle',dx:0,dy:-9});V.pt(37,8,{c:GR,lab:'π/4',a:'middle',dx:0,dy:-9,dl:.2})}}]},

/* 2 Küchenaktion */
A2:{viz:h=>B(h,{W:460,H:150,x0:0,x1:460,y0:0,y1:150,l:0,r:0,t:0,b:0,label:'Vom Nettopreis zum Verkaufspreis'}),steps:[
 {t:'Zwei Faktoren',x:'Minus 25 % heißt mal 0,75. Plus 20 % Steuer heißt mal 1,2.',a:V=>{V.box(50,90,'N',{a:'middle',wd:50,fs:15,w:700});V.arrow(78,86,168,86,{c:PEN,dl:.2});V.text(123,100,'· 0,75',{a:'middle',c:PEN,dl:.3});V.box(230,90,'0,75 · N',{a:'middle',wd:96,dl:.4});V.arrow(280,86,370,86,{c:PEN,dl:.6});V.text(325,100,'· 1,2',{a:'middle',c:PEN,dl:.7});V.box(410,90,'P',{a:'middle',wd:50,fs:15,w:700,dl:.8})}},
 {t:'Zusammenfassen',m:'P = N · 0,75 · 1,2 = 0,9 · N'},
 {t:'Nach N umformen',x:'Rückwärts: durch 0,9 dividieren.',m:'N = '+fr('P','0,9'),a:V=>{V.arrow(390,40,70,40,{c:HI});V.text(230,28,': 0,9',{a:'middle',c:HI,w:700,dl:.4})}},
 {t:'Probe',x:'N = 100 € ergibt 75 €, mit Steuer 90 €. Und 90 : 0,9 = 100.'}]},

/* 3 Lineares Gleichungssystem */
A3:{viz:h=>B(h,{W:380,H:280,x0:-2,x1:2.5,y0:-3,y1:7,l:20,r:10,t:10,b:20,label:'Zwei Gleichungen, eine Gerade',init:V=>{V.axes([-2,-1,1,2],[-2,2,4,6],'x','y')}}),steps:[
 {t:'Unendlich viele Lösungen',x:'Beide Gleichungen beschreiben dieselbe Gerade. Dann ist die eine ein Vielfaches der anderen.'},
 {t:'Den Faktor finden',x:'Bei y sind beide Koeffizienten bekannt: aus –2 · y wird 4 · y durch den Faktor –2.',m:'II · (–2): &nbsp;–14 · x + 4 · y = –2 · c'},
 {t:'Vergleichen',m:'a = –14, &nbsp;–2 · c = 8 &nbsp;⇒&nbsp; c = –4'},
 {t:'Probe im Bild',x:'Beide Gleichungen nach y umgeformt ergeben y = 3,5 · x + 2. Die Geraden liegen genau übereinander.',a:V=>{V.path(x=>3.5*x+2,-1.4,1.43,{c:PEN,w:6});V.path(x=>3.5*x+2,-1.4,1.43,{c:HI,w:2,d:'7 5',dl:.6})}}]},

/* 4 Vektoren */
A4:{viz:h=>B(h,{W:420,H:320,x0:0,x1:15,y0:0,y1:11,l:8,r:8,t:8,b:8,label:'Vektoren im Kästchengitter',init:V=>{grid(V,15,11);V.arrow(1,1,2,4,{c:INK,an:''});V.text(1.5,2.5,'u',{it:1,dx:-12,an:''});V.arrow(10,1,13,3,{c:INK,an:''});V.text(11.5,2,'v',{it:1,dy:16,an:''});V.pt(6,2,{lab:'A',dx:8,dy:14,an:''})}}),steps:[
 {t:'Kästchen zählen',m:'u = '+cv(1,3)+', &nbsp;v = '+cv(3,2)},
 {t:'3 · u',x:'Dreimal u aneinander, von A aus.',m:'3 · u = '+cv(3,9),a:V=>{for(let j=0;j<3;j++)V.arrow(6+j,2+3*j,7+j,5+3*j,{c:PEN,dl:j*.35})}},
 {t:'– 2 · v',x:'Zweimal v in die Gegenrichtung anhängen.',m:'– 2 · v = '+cv('–6','–4'),a:V=>{for(let j=0;j<2;j++)V.arrow(9-3*j,11-2*j,6-3*j,9-2*j,{c:HI,dl:j*.35})}},
 {t:'w einzeichnen',x:'Der Pfeil beginnt in A, nicht im Ursprung.',m:'w = '+cv(3,9)+' – '+cv(6,4)+' = '+cv('–3',5),a:V=>{V.arrow(6,2,3,7,{c:HI,w:3.4})}}]},

/* 5 Lagebeziehung */
A5:{viz:h=>B(h,{W:360,H:300,x0:-2.5,x1:2.5,y0:-3.5,y1:6,l:20,r:10,t:10,b:20,label:'Die Geraden g und h',init:V=>{V.axes([-2,-1,1,2],[-2,2,4],'x','y')}}),steps:[
 {t:'Richtungen vergleichen',x:'Der Richtungsvektor von h ist das Doppelte von dem von g.',m:cv('–2',6)+' = 2 · '+cv('–1',3)+' &nbsp;⇒&nbsp; parallel oder identisch',a:V=>{V.path(x=>2-3*x,-1.3,1.8,{c:PEN});V.path(x=>-2-3*x,-2.6,0.5,{c:INK,dl:.3});V.text(-1,5,'g',{c:PEN,it:1,dx:8});V.text(-1.8,3.4,'h',{it:1,dx:8})}},
 {t:'Liegt ein Punkt von g auf h?',x:'Den Aufpunkt (0|2) von g in h einsetzen.',m:cv(0,2)+' = '+cv(0,'–2')+' + s · '+cv('–2',6),a:V=>{V.pt(0,2,{c:HI,lab:'(0 | 2)',dx:8,dy:-6})}},
 {t:'Zeilen lösen',m:'I: 0 = –2s ⇒ s = 0, &nbsp;II: 2 = –2 + 6s ⇒ s = '+fr(2,3),x:'Zwei verschiedene Werte: Widerspruch. (0|2) liegt nicht auf h.'},
 {t:'Was in die Begründung muss',x:'Beide Teile. Gleiche Richtung allein zeigt nur „parallel oder identisch“. Erst der Punkt schließt „identisch“ aus.'}]},

/* 6 Sendemast */
A6:{viz:h=>B(h,{W:340,H:240,x0:0,x1:340,y0:0,y1:240,l:0,r:0,t:0,b:0,label:'Sendemast mit Seilen',init:V=>{const P={A:[48,30],B:[118,30],T:[300,30],S:[300,210]};[['A','T'],['T','S'],['A','S'],['B','S']].forEach(q=>V.line(...P[q[0]],...P[q[1]],{an:'',w:1.8}));Object.entries(P).forEach(([k,p])=>V.pt(p[0],p[1],{lab:k,it:1,dx:k==='S'?8:-4,dy:k==='S'?4:18,an:''}));V.text(84,36,'55°',{fs:11,an:''});V.text(268,160,'23°',{fs:11,an:''})}}),steps:[
 {t:'Linke Seite',x:'Im Dreieck ATS ist TS die Gegenkathete von 55°, AT die Ankathete.',m:'AT · tan(55°) = TS',a:V=>{V.poly([[48,30],[300,30],[300,210]],{fill:'rgba(31,79,191,.14)',c:'none'});V.line(300,30,300,210,{c:PEN,w:3.4,dl:.3})}},
 {t:'Rechte Seite',x:'Dort muss also auch TS herauskommen. Im Dreieck BTS liegt der Winkel 23° bei S. TS ist seine Ankathete, BS die Hypotenuse.',m:'TS = BS · cos(23°)',a:V=>{V.poly([[118,30],[300,30],[300,210]],{fill:'rgba(180,83,42,.18)',c:'none'})}},
 {t:'x markieren',m:'x = BS',a:V=>{V.line(118,30,300,210,{c:HI,w:4})}}]},

/* 7 Längenausdehnung */
A7:{viz:h=>B(h,{W:440,H:260,x0:0,x1:118,y0:0,y1:2.8,l:36,r:70,t:10,b:24,label:'Längenausdehnung in mm',init:V=>{V.axes([20,40,60,80,100],[0.5,1,1.5,2,2.5],'°C','Δl in mm');[['Aluminium',2.4],['Kupfer',1.7],['Eisen',1.2]].forEach(q=>{V.line(0,0,100,q[1],{an:'',w:1.6,c:q[0]==='Aluminium'?INK:GR});V.text(100,q[1],q[0],{dx:4,dy:4,fs:11,an:'',c:q[0]==='Aluminium'?INK:GR})})}}),steps:[
 {t:'Aluminium pro Grad',x:'2,4 mm auf 100 °C, also 0,024 mm pro Grad.',a:V=>{V.line(0,0,100,2.4,{c:HI,w:3})}},
 {t:'Von 20 °C auf 100 °C',m:'80 · 0,024 = 1,92 mm ≈ 1,9 mm &nbsp;✓',a:V=>{V.line(20,0.48,100,0.48,{c:GR,d:'4 4'});V.line(100,0.48,100,2.4,{c:PEN,w:3.4,dl:.3});V.text(100,1.44,'1,92',{c:PEN,a:'end',dx:-6,w:600,dl:.5})}},
 {t:'Um 10 °C',m:'10 · 0,024 = 0,24 mm &nbsp;✓'},
 {t:'Die anderen',x:'Eisen wird 1 m + 1,2 mm lang, nicht 1,2 m. Kupfer (1,7) dehnt sich nicht doppelt so stark wie Eisen (1,2). Und alle Stäbe bleiben knapp über 1 m lang.'}]},

/* 8 Kostenfunktion */
A8:{viz:h=>B(h,{W:300,H:360,x0:0,x1:8,y0:0,y1:10,l:30,r:8,t:8,b:22,label:'Variable Kosten und Fixkosten',init:V=>{grid(V,8,10);V.axes([6],[2],'x','',{grid:false,lab:false});V.text(6,0,'a',{it:1,a:'middle',dy:15,an:''});V.text(0,2,'F',{it:1,a:'end',dx:-5,dy:4,an:''});V.line(0,2,0.3,2,{an:'',w:2});V.path(x=>0.04*x**3-0.35*x*x+1.4*x,0,6,{an:'',w:2});V.text(6,4.44,'K<tspan font-size="9" baseline-shift="sub">v</tspan>',{it:1,dx:4,an:''})}}),steps:[
 {t:'Was heißt + F?',x:'Zu jedem x kommt derselbe Betrag F dazu, hier zwei Kästchen.',a:V=>{[0,2,4,6].forEach((x,j)=>{const y=0.04*x**3-0.35*x*x+1.4*x;V.arrow(x,y,x,y+2,{c:PEN,dl:j*.25})})}},
 {t:'Verschieben',x:'Der Graph rutscht senkrecht nach oben. Die Form bleibt gleich.',a:V=>{V.path(x=>0.04*x**3-0.35*x*x+1.4*x+2,0,6,{c:HI,w:3});V.text(6,6.44,'K',{c:HI,it:1,dx:4,dl:.6})}},
 {t:'Worauf es ankommt',x:'Start im Punkt (0 | F), gleiche Form, überall derselbe Abstand.'}]},

/* 9 Erdgas */
A9:{viz:h=>B(h,{W:440,H:280,x0:0,x1:16500,y0:0,y1:800,l:40,r:10,t:10,b:24,label:'Jährliche Kosten',init:V=>{V.axes([5000,10000,15000],[200,400,600,800],'kWh','€')}}),steps:[
 {t:'Zwei Punkte',a:V=>{V.pt(12500,598,{c:PEN,lab:'598',a:'end',dx:-8});V.pt(15000,708,{c:PEN,lab:'708',a:'end',dx:-8,dl:.3})}},
 {t:'Preis pro kWh',x:'Für 2 500 kWh mehr zahlt man 110 € mehr.',m:fr(110,2500)+' = 0,044 € = 4,4 Cent pro kWh',a:V=>{V.line(12500,598,15000,598,{c:GR,d:'4 4'});V.line(15000,598,15000,708,{c:HI,w:3,dl:.3})}},
 {t:'Grundgebühr',x:'Vom ersten Punkt zurück bis 0 kWh.',m:'598 – 12 500 · 0,044 = 598 – 550 = 48 €',a:V=>{V.line(0,48,16000,752,{c:INK,w:1.6,d:'5 4',an:'fade'});V.pt(0,48,{c:HI,lab:'48',dx:8,dy:-4,dl:.4})}}]},

/* 10 Weintank */
A10:{viz:h=>B(h,{W:400,H:270,x0:0,x1:450,y0:0,y1:22,l:30,r:10,t:10,b:24,label:'Dauer in Abhängigkeit von der Rate',init:V=>{V.axes([100,200,300,400],[5,10,15,20],'v in L/h','D in h')}}),steps:[
 {t:'Wie viel ist im Tank?',m:'200 L/h · 10 h = 2 000 L',a:V=>{V.pt(200,10,{c:PEN,lab:'(200 | 10)',dx:8})}},
 {t:'Dauer = Menge : Rate',m:'D(v) = '+fr('2 000','v'),a:V=>{V.path(v=>2000/v,92,450,{c:HI})}},
 {t:'Indirekt proportional',x:'Doppelte Rate, halbe Dauer.',a:V=>{V.pt(400,5,{c:HI,lab:'(400 | 5)',dx:-30,dy:-10})}}]},

/* 11 Wirkstoff */
A11:{viz:h=>B(h,{W:420,H:260,x0:0,x1:6,y0:0,y1:12,l:24,r:10,t:10,b:22,label:'Graph von d',init:V=>{V.axes([1,2,3,4,5],[4,8],'t','d(t)')}}),steps:[
 {t:'Was ist a?',x:'d(0) = a · e⁰ = a ist die Anfangsmenge. Eine Menge ist positiv.',m:'a > 0',a:V=>{V.pt(0,6,{c:PEN,lab:'a',dx:8,it:1})}},
 {t:'Was macht λ?',x:'Ziehen Sie λ. Nur bei negativem λ nimmt d ab.',ctl:{label:'λ',min:-1,max:0.4,step:0.1,val:0.2,fmt:v=>String(Math.round(v*10)/10).replace('.',',').replace('-','–'),on:(V,l)=>{V.path(t=>6*Math.exp(l*t),0,6,{c:l<0?HI:INK,an:''});V.box(3.2,11.2,l<0?'nimmt ab':l>0?'nimmt zu':'bleibt gleich',{a:'middle',wd:110,c:l<0?HI:INK,an:''})}}},
 {t:'Ergebnis',x:'Abbau heißt fallend. Bei λ ∈ (0; 1) würde der Wirkstoff zunehmen, nur langsam.',m:'a > 0, &nbsp;λ < 0'}]},

/* 12 Sinusfunktion */
A12:{viz:h=>B(h,{W:440,H:250,x0:0,x1:4.4,y0:-6,y1:6,l:22,r:10,t:10,b:10,label:'Eine Periode von f',init:V=>{V.axes([],[-5,5],'x','',{grid:false});V.path(x=>5*Math.sin(Math.PI*x/2),0,4.3,{an:''});V.text(4,0,'T',{it:1,a:'middle',dy:15,an:''});V.line(4,-0.2,4,0.2,{an:'',w:1.4})}}),steps:[
 {t:'Periode',x:'Nach einer Periode T ist das Argument b · x um 2π weiter.',m:'b · T = 2π'},
 {t:'Drei Viertel davon',m:'b · '+fr('3 · T',4)+' = '+fr(3,4)+' · 2π = '+fr('3π',2),a:V=>{V.line(3,0,3,-5,{c:GR,d:'4 4'});V.text(3,0,'3T/4',{a:'middle',dy:-8,fs:12,dl:.3})}},
 {t:'Wert',x:'Bei 3π/2 ist der Sinus –1, der Tiefpunkt. Das gilt für jedes b.',m:'f = 5 · sin('+fr('3π',2)+') = 5 · (–1) = –5',a:V=>{V.pt(3,-5,{c:HI,lab:'–5',dx:8,dy:4})}}]},

/* 13 Differenzen- und Differenzialquotient */
A13:{viz:h=>B(h,{W:420,H:240,x0:-1.7,x1:3.9,y0:-0.6,y1:2.7,l:10,r:10,t:10,b:12,label:'Sekante AB und parallele Tangente',init:V=>{V.axes([],[],'x','',{grid:false,lab:false});V.path(F13,-1.6,3.8,{an:''});V.pt(XA,F13(XA),{lab:'A',dx:-14,an:''});V.pt(XB,F13(XB),{lab:'B',dx:8,an:''})}}),steps:[
 {t:'Rechte Seite',x:'Der Differenzenquotient ist die Steigung der Sekante AB.',a:V=>{const m=(F13(XB)-F13(XA))/(XB-XA);V.line(XA-0.6,F13(XA)-0.6*m,XB+0.6,F13(XB)+0.6*m,{c:PEN,w:2.4})}},
 {t:'Linke Seite',x:'f′(x<sub>P</sub>) ist die Steigung der Tangente in P. Gleiche Steigung heißt parallel. Ziehen Sie P, bis die Tangente zur Sekante parallel ist.',
  ctl:{label:'x<sub>P</sub>',min:-1.5,max:3.5,step:0.05,val:-0.5,fmt:v=>String(Math.round(v*100)/100).replace('.',',').replace('-','–'),on:(V,x)=>{const m=D13(x),ms=(F13(XB)-F13(XA))/(XB-XA),ok=Math.abs(m-ms)<0.03;V.line(x-1.1,F13(x)-1.1*m,x+1.1,F13(x)+1.1*m,{c:ok?HI:INK,w:2.4,an:''});V.pt(x,F13(x),{c:ok?HI:INK,an:''});V.box(1.1,2.45,ok?'parallel':'Steigung '+nf(m),{a:'middle',wd:130,c:ok?HI:INK,an:''})}}},
 {t:'P liegt hier',x:'Links vom Hochpunkt, etwa bei x = 1. Die Tangente berührt den Graphen dort, wo die verschobene Sekante gerade noch anliegt.',a:V=>{const x=1.037,m=D13(x);V.line(x-1.2,F13(x)-1.2*m,x+1.2,F13(x)+1.2*m,{c:HI,w:2.6});V.pt(x,F13(x),{c:HI,r:6,lab:'P',dy:-10,dl:.3})}}]},

/* 14 Temperaturverlauf */
A14:{viz:h=>B(h,{W:420,H:260,x0:0,x1:26,y0:-2,y1:11,l:30,r:10,t:10,b:22,label:'Temperatur relativ zu 0 Uhr',init:V=>{V.axes([6,12,18,24],[3,6,9],'t in h','T – T(0)')}}),steps:[
 {t:'Bekannt bis 12 Uhr',x:'Um 12 Uhr ist es 9 °C wärmer als um 0 Uhr.',a:V=>{V.pt(0,0,{c:INK});V.pt(12,9,{c:PEN,lab:'+9',dx:8,dl:.3});V.line(0,0,12,9,{c:GR,d:'4 4',dl:.2})}},
 {t:'Ganzer Tag',x:'Der Differenzenquotient 0,1 °C/h über 24 h ergibt die Änderung.',m:'T(24) – T(0) = 0,1 · 24 = 2,4 °C',a:V=>{V.pt(24,2.4,{c:PEN,lab:'+2,4',dx:-34,dy:-8})}},
 {t:'Von 12 bis 24 Uhr',m:'2,4 – 9 = –6,6 °C',a:V=>{V.line(12,9,24,2.4,{c:HI,w:3})}},
 {t:'Durch die Zeit',m:fr('–6,6','12')+' = –0,55 °C/h'}]},

/* 15 Stammfunktion */
A15:{viz:h=>B(h,{W:380,H:260,x0:-2.6,x1:2.6,y0:-1.8,y1:3.4,l:10,r:10,t:8,b:20,label:'Graph von f mit Nullstellen –a und a',init:V=>{V.axes([],[],'x','f(x)',{grid:false,lab:false});V.path(x=>x*x-1.96,-2.4,2.4,{an:''});V.text(-1.4,0,'–a',{it:1,a:'middle',dy:15,an:''});V.text(1.4,0,'a',{it:1,a:'middle',dy:15,an:''})}}),steps:[
 {t:'Eine Stufe weiter',x:'f ist die Ableitung von F. Was bei f eine Nullstelle ist, ist bei F eine Extremstelle. Was bei f eine Extremstelle ist, ist bei F eine Wendestelle.'},
 {t:'Vorzeichen von f',x:'Links von –a positiv, zwischen –a und a negativ, rechts von a positiv.',a:V=>{V.text(-2.1,0.6,'+',{c:PEN,fs:20,w:700,a:'middle'});V.text(0,-0.8,'–',{c:HI,fs:22,w:700,a:'middle',dl:.2});V.text(2.1,0.6,'+',{c:PEN,fs:20,w:700,a:'middle',dl:.4})}},
 {t:'Maximum von F',x:'Bei –a wechselt f von + zu –. F steigt, dann fällt es.',m:'x<sub>max</sub> = –a',a:V=>{V.pt(-1.4,0,{c:HI,r:6})}},
 {t:'Wendestelle von F',x:'Der Scheitel von f liegt bei 0. Dort ist F′ = f extremal, F hat eine Wendestelle.',m:'x<sub>W</sub> = 0',a:V=>{V.pt(0,-1.96,{c:HI,r:6,lab:'Scheitel',dx:8,dy:16})}}]},

/* 16 Ableitungen */
A16:{viz:h=>B(h,{W:420,H:280,x0:-5.6,x1:3.6,y0:-3.5,y1:2.6,l:10,r:10,t:8,b:12,label:'Graph von f',init:V=>{V.axes([-5,-4,-3,-2,-1,1,2,3],[-3,-2,-1,1,2],'x','');V.path(F16,-5.5,2.4,{an:''})}}),steps:[
 {t:'Auf [–5; –3]',x:'f steigt bis zum Hochpunkt bei etwa –4 und fällt dann. f′ ist also nicht überall negativ.',a:V=>{V.poly([[-5,-3.4],[-3,-3.4],[-3,2.5],[-5,2.5]],{fill:'rgba(31,79,191,.08)',c:'none'});V.pt(-4,F16(-4),{c:PEN,lab:'H',dy:-8,dl:.3})}},
 {t:'Krümmung dort',x:'Der ganze Bogen ist rechtsgekrümmt.',m:'f″(x) < 0 auf [–5; –3] &nbsp;✓',a:V=>{V.path(F16,-5,-3,{c:HI,w:3.4})}},
 {t:'Auf [–1; 1]',x:'Der Tiefpunkt liegt bei etwa –0,3. Dort ist die Steigung 0.',m:'f′(x) = 0 für ein x ∈ [–1; 1] &nbsp;✓',a:V=>{V.poly([[-1,-3.4],[1,-3.4],[1,2.5],[-1,2.5]],{fill:'rgba(31,79,191,.08)',c:'none'});V.line(-1,F16(-0.3),0.4,F16(-0.3),{c:HI,w:2.6,dl:.2});V.pt(-0.3,F16(-0.3),{c:HI,lab:'T',dy:16,dl:.4})}},
 {t:'Die anderen',x:'Der Wendepunkt liegt bei etwa –2, also nicht in [–1; 1]. Bei x = 1 steigt f, f′(1) > 0.',a:V=>{V.pt(-2.15,F16(-2.15),{c:INK,lab:'W',dy:-8})}}]},

/* 17 Integral abschätzen */
A17:{viz:h=>B(h,{W:420,H:280,x0:-0.3,x1:5.6,y0:0,y1:12,l:22,r:10,t:10,b:20,label:'Unter- und Obersumme aus der Wertetabelle',init:V=>{V.axes([0,1,2,3,4,5],[2,4,6,8,10],'x','');[1,3,5,8,9,11].forEach((y,x)=>V.pt(x,y,{an:'',r:3.5}))}}),steps:[
 {t:'Untersumme',x:'f steigt. Rechtecke mit dem linken Wert liegen unter dem Graphen.',m:'1 + 3 + 5 + 8 + 9 = 26',a:V=>{[1,3,5,8,9].forEach((y,x)=>V.poly([[x,0],[x+1,0],[x+1,y],[x,y]],{fill:'rgba(31,79,191,.2)',c:PEN,dl:x*.15}))}},
 {t:'Obersumme',x:'Mit dem rechten Wert liegen sie darüber.',m:'3 + 5 + 8 + 9 + 11 = 36',a:V=>{[3,5,8,9,11].forEach((y,x)=>V.poly([[x,0],[x+1,0],[x+1,y],[x,y]],{c:HI,dl:x*.15}))}},
 {t:'Eingrenzen',m:'26 < ∫<sub>0</sub><sup>5</sup> f(x) dx < 36'},
 {t:'Aussagen prüfen',x:'Kleiner als 5 · f(5) = 55: ✓. Größer als die Untersumme: ✓. 3 · f(3) + 2 · f(5) = 46 ist zu groß, die Grenzen 5 und 11 sind zu klein.'}]},

/* 18 Zurückgelegter Weg */
A18:{viz:h=>B(h,{W:440,H:270,x0:0,x1:34,y0:0,y1:20,l:30,r:10,t:10,b:24,label:'Geschwindigkeit v',init:V=>{V.axes([5,10,15,20,25,30],[5,10,15],'t in s','v in m/s');V.path(v18,0,33,{an:''})}}),steps:[
 {t:'Weg aus Geschwindigkeit',x:'Der Weg ist die Fläche unter dem Graphen von v.',m:'s = ∫<sub>0</sub><sup>15</sup> v(t) dt',a:V=>{V.area(v18,0,15,{fill:'rgba(180,83,42,.3)'});V.line(15,0,15,v18(15),{c:HI,d:'4 4',dl:.3})}},
 {t:'Stammfunktion',m:'0,0002 · t⁴ – 0,036 · t³ + 1,35 · t²'},
 {t:'Einsetzen',m:'10,125 – 121,5 + 303,75 = 192,375 ≈ 192 m',x:'Bei t = 0 ist die Stammfunktion 0. Mit Technologie geht es direkt: <span class="b6">Integral(v, 0, 15)</span>.'}]},

/* 19 Körpergröße */
A19:{viz:h=>B(h,{W:440,H:150,x0:116,x1:137,y0:0,y1:4,l:10,r:10,t:6,b:24,label:'Boxplot der Körpergrößen',init:V=>{V.line(116,0.5,137,0.5,{an:'',w:1.2});[118,120,125,127,130,135].forEach(x=>{V.line(x,0.4,x,0.6,{an:'',w:1.2});V.text(x,0.5,String(x),{a:'middle',dy:16,fs:11,an:''})});V.poly([[118,1.5],[127,1.5],[127,3],[118,3]],{an:''});V.line(120,1.5,120,3,{an:'',w:2});V.line(127,2.25,135,2.25,{an:'',w:1.6});V.line(135,1.8,135,2.7,{an:'',w:1.6})}}),steps:[
 {t:'Ablesen',m:'Min = Q₁ = 118, &nbsp;Median 120, &nbsp;Q₃ = 127, &nbsp;Max 135'},
 {t:'Genau 118 cm',x:'Zwischen Minimum und erstem Quartil liegt mindestens ein Viertel. Beide sind 118.',m:'mindestens 25 % genau 118 cm &nbsp;✓',a:V=>{V.line(118,1.3,118,3.2,{c:HI,w:4})}},
 {t:'Höchstens 127 cm',m:'mindestens 75 % bis Q₃ = 127 &nbsp;✓',a:V=>{V.poly([[118,1.4],[127,1.4],[127,3.1],[118,3.1]],{fill:'rgba(31,79,191,.18)',c:PEN})}},
 {t:'Die anderen',x:'Mindestens 120 cm haben nur mindestens 50 %. Wie viele Kinder genau 135 cm oder 125 cm haben, zeigt ein Boxplot nicht.'}]},

/* 20 Statistische Kennzahlen */
A20:{viz:h=>B(h,{W:460,H:120,x0:0,x1:6,y0:0,y1:3,l:6,r:6,t:6,b:6,label:'Geordnete Datenliste',init:V=>{['n','n + 1','n + 2','n + 3','2 · n','3 · n'].forEach((t,j)=>V.box(j+0.5,1.6,t,{a:'middle',wd:62,an:''}))}}),steps:[
 {t:'Summe',m:'n + (n + 1) + (n + 2) + (n + 3) + 2 · n + 3 · n = 9 · n + 6'},
 {t:'Arithmetisches Mittel',x:'Summe durch die Anzahl 6.',m:'x̄ = '+fr('9 · n + 6',6)},
 {t:'Spannweite',x:'Größter minus kleinster Wert. Die Liste ist geordnet, das sind die Ränder.',m:'3 · n – n = 2 · n',a:V=>{V.box(0.5,1.6,'n',{a:'middle',wd:62,c:HI});V.box(5.5,1.6,'3 · n',{a:'middle',wd:62,c:HI,dl:.2})}}]},

/* 21 Vogelzählung */
A21:{steps:[
 {t:'Alle gezählten Vögel',m:'17 427 + 9 958 + 83 580 = 110 965'},
 {t:'Relative Häufigkeit',x:'Sie ist der Schätzwert für die Wahrscheinlichkeit.',m:'p = '+fr('17 427','110 965')+' ≈ 0,157'},
 {t:'Falle',x:'Nicht nur durch die Amseln oder die sonstigen Vögel dividieren. Gezählt wird gegen alle.'}]},

/* 22 Brettspiel */
A22:{steps:[
 {t:'0,4ⁿ',x:'Jede Partie mit 0,4 verloren.',m:'→ B: Lisa verliert alle Partien'},
 {t:'1 – 0,6ⁿ',x:'Gegenteil von „alle gewonnen“ ist „mindestens eine verloren“.',m:'→ F'},
 {t:'1 – 0,4ⁿ',x:'Gegenteil von „alle verloren“ ist „mindestens eine gewonnen“.',m:'→ C'},
 {t:'n · 0,6ⁿ⁻¹ · 0,4 + 0,6ⁿ',x:'Genau eine verloren plus keine verloren.',m:'→ D: höchstens 1 Partie verloren'}]},

/* 23 Glücksrad */
A23:{steps:[
 {t:'Eine Drehung',x:'+1 € mit 5/6, –5 € mit 1/6.'},
 {t:'Zwei Drehungen',x:'Weiß und weiß: 2. Einmal grau: 1 – 5 = –4. Zweimal grau: –10.',m:'X ∈ {–10; –4; 2}'},
 {t:'Erwartungswert',x:'Pro Drehung gleichen sich Gewinn und Verlust aus. Für zwei Drehungen ebenso.',m:fr(5,6)+' · 1 + '+fr(1,6)+' · (–5) = 0 &nbsp;⇒&nbsp; E(X) = 0'},
 {t:'Falle',x:'–5 und 1 sind Werte einer einzelnen Drehung. Für X zählt die Summe aus beiden.'}]},

/* 24 Wahrscheinlichkeitsverteilungen */
A24:{viz:h=>B(h,{W:460,H:250,x0:-0.7,x1:12.7,y0:0,y1:0.3,l:30,r:10,t:10,b:22,label:'Verteilungen von X und Y',init:V=>{V.axes([0,2,4,6,8,10,12],[0.1,0.2],'k','')}}),steps:[
 {t:'X und Y',x:'Y ist X gespiegelt: P(X = k) = P(Y = 12 – k).',a:V=>{for(let k=0;k<=12;k++){V.bar(k-0.18,0.34,Bn(12,k,0.25),{c:PEN,dl:k*.04});V.bar(k+0.18,0.34,Bn(12,k,0.75),{c:HI,op:.6,dl:.5+k*.04})}V.text(1,0.26,'X',{c:PEN,w:700,dl:.3});V.text(11,0.26,'Y',{c:HI,w:700,dl:.9})}},
 {t:'Erwartungswerte',x:'X liegt um 3, Y um 9.',m:'E(X) = 3 < 9 = E(Y)',a:V=>{V.line(3,0,3,0.29,{c:PEN,d:'5 4'});V.line(9,0,9,0.29,{c:HI,d:'5 4',dl:.2})}},
 {t:'Streuung',x:'Spiegeln ändert die Breite nicht.',m:'12 · 0,25 · 0,75 = 12 · 0,75 · 0,25 &nbsp;⇒&nbsp; σ(X) = σ(Y)'}]}
};
const TD=window.TERMDATA&&window.TERMDATA['2026-01'];
if(TD)TD.tasks.forEach(t=>t.items.forEach(it=>{if(E[it.id])it.erk=E[it.id]}));
})();
