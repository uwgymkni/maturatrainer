/* Maturatrainer · Probematura Haupttermin 11. Mai 2026
   Aufgaben: SRP Mathematik AHS (BMB). Lösungswege, Erklärungen, Grafiken: OpenMath. */
(function(){
const {fr,sqrt,vec,X,P,num,expr,fmt,anim,fly,RM,LB}=OM;
document.head.insertAdjacentHTML('beforeend','<style>.cv{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;border-left:1.5px solid currentColor;border-right:1.5px solid currentColor;border-radius:9px;padding:0 7px;line-height:1.2;margin:0 3px}.lf{color:var(--ink)}.wbtns{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}.wbtns button{min-height:40px;padding:0 14px;border-radius:9px;border:1.5px solid var(--ink);background:#fff;color:var(--ink);font:500 14px Inter,sans-serif;cursor:pointer}.formula{font-family:"B612 Mono",monospace;font-size:15px;margin:8px 0}</style>');
const cv=(a,b)=>'<span class="cv"><span>'+a+'</span><span>'+b+'</span></span>';
const ok=m=>[1,m],no=m=>[0,m],inr=(v,a,b)=>v>=a&&v<=b;
const IN=(pre,suf,w,label,o)=>Object.assign({pre,suf,w,label},o||{});
const ARW=(x1,y1,x2,y2,c,w)=>{const a=Math.atan2(y2-y1,x2-x1),h=11;return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+c+'" stroke-width="'+(w||2.4)+'" stroke-linecap="round"/><path d="M'+x2+' '+y2+' L'+(x2-h*Math.cos(a-0.4))+' '+(y2-h*Math.sin(a-0.4))+' L'+(x2-h*Math.cos(a+0.4))+' '+(y2-h*Math.sin(a+0.4))+' Z" fill="'+c+'"/>'};
const svgPt=(svg,e)=>{const r=svg.getBoundingClientRect(),vb=svg.viewBox.baseVal;return [(e.clientX-r.left)/r.width*vb.width,(e.clientY-r.top)/r.height*vb.height]};
function dragOn(svg,lock,fn){if(lock)return;svg.style.cursor='crosshair';svg.onpointerdown=e=>{e.preventDefault();svg.setPointerCapture(e.pointerId);fn(svgPt(svg,e));svg.onpointermove=ev=>fn(svgPt(svg,ev))};svg.onpointerup=()=>{svg.onpointermove=null}}
const T1=[];

/* 1 */
T1.push({nr:1,title:'Zahlen und deren Eigenschaften',items:[{id:'A1',type:'zuord',gk:'AG 1.1*',pm:'[0 / ½ / 1 P.]',
 q:'Gegeben sind vier Zahlen.<br><br><b>Aufgabenstellung:</b><br>Ordnen Sie den vier Zahlen jeweils die zutreffende Eigenschaft aus A bis F zu.',
 rows:[[sqrt('1,44'),'E'],['π · '+sqrt('1,44'),'B'],['−'+sqrt('1,44'),'F'],[fr('1',sqrt('1,44')),'D']],
 opts:[['A','keine reelle Zahl'],['B','irrationale Zahl'],['C','negative rationale Zahl ohne endliche Dezimaldarstellung'],['D','positive rationale Zahl ohne endliche Dezimaldarstellung'],['E','positive rationale Zahl mit endlicher Dezimaldarstellung'],['F','negative rationale Zahl mit endlicher Dezimaldarstellung']],
 hints:['Rechnen Sie zuerst √1,44 aus.'],
 sol:sqrt('1,44')+' → E &nbsp; π·'+sqrt('1,44')+' → B &nbsp; −'+sqrt('1,44')+' → F &nbsp; 1/'+sqrt('1,44')+' → D',
 expl:'√1,44 = 1,2: positiv, endliche Dezimaldarstellung. π · 1,2 bleibt irrational. −1,2 ist negativ und endlich. 1 : 1,2 = 0,8333… ist periodisch, also ohne endliche Dezimaldarstellung. Ein Punkt für vier richtige, ein halber für zwei oder drei.'}]});

/* 2 */
T1.push({nr:2,title:'Punkt auf einer Geraden',items:[{id:'A2',type:'input',gk:'AG 3.4*',
 q:'Gegeben ist eine Parameterdarstellung der Geraden g.<div class="formula">g: X = R + m · '+vec('RS')+' mit m ∈ ℝ</div>Verlängert man die Strecke RS um zwei Drittel ihrer Länge über S hinaus, so erhält man den Punkt T.<br><br><b>Aufgabenstellung:</b><br>Tragen Sie in der nachstehenden Gleichung die fehlende Zahl in das dafür vorgesehene Kästchen ein.',
 fields:[IN('<span class="b6">T = R +</span>','<span class="b6">· '+vec('RS')+'</span>',110,'fehlende Zahl')],
 grade:a=>{const v=num((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(Math.abs(v-5/3)<0.003)return ok('Richtig: 5/3.');if(Math.abs(v-2/3)<0.003)return no('Mit 2/3 landet man zwischen R und S. Man startet aber bei R.');return no('Noch nicht.')},
 hints:['Mit m = 1 kommt man genau bei S an.'],
 sol:'T = R + '+fr(5,3)+' · '+vec('RS'),
 expl:'Von R aus bringt m = 1 genau nach S. Zwei Drittel der Länge kommen dazu: 1 + 2/3 = 5/3.'}]});

/* 3 */
const F3=[['x','(50 – x)','≥ '],['x','(50 – x)','≤ '],['(50 – x)','x','≥ '],['(50 – x)','x','≤ ']].map(o=>fr('a',100)+' · '+o[0]+' + '+fr('b',100)+' · '+o[1]+' '+o[2]+fr('c',100)+' · 50');
F3.push('50 · ( '+fr('a',100)+' · (50 – x) + '+fr('b',100)+' · x ) ≥ '+fr('c',100),'50 · ( '+fr('a',100)+' · x + '+fr('b',100)+' · (50 – x) ) ≤ '+fr('c',100));
T1.push({nr:3,title:'Fruchtsäfte',items:[{id:'A3',type:'mc',gk:'AG 2.4*',
 q:'Es sollen 50 Liter Fruchtsaft C mit einem Fruchtanteil von mindestens c % hergestellt werden. Dafür werden ausschließlich die Fruchtsäfte A und B verwendet. Fruchtsaft A hat einen Fruchtanteil von a %. Fruchtsaft B hat einen Fruchtanteil von b %.<br><br>Für die Herstellung von Fruchtsaft C werden x Liter von Fruchtsaft B verwendet.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie diejenige Ungleichung an, mit der in jedem Fall alle möglichen Werte von x berechnet werden können.',
 opts:F3,right:[2],hints:['x Liter sind von B. Wie viele Liter sind dann von A?','„Mindestens c %“ heißt ≥.'],
 sol:F3[2],expl:'Von B kommen x Liter, von A also 50 − x Liter. Fruchtmenge aus A plus Fruchtmenge aus B muss mindestens c % von 50 Litern sein.'}]});

/* 4 */
const G4={cols:9,rows:11,U:30,M:[4,6],N:[2,10],G:[4,1],S:[2,5]};
function fig4(tip,extra){const {cols,rows,U}=G4,ox=14,oy=14,Xp=x=>ox+x*U,Yp=y=>oy+(rows-y)*U;let s='<svg viewBox="0 0 '+(cols*U+28)+' '+(rows*U+28)+'" style="max-width:340px;margin:12px auto" role="img" aria-label="Körper auf schräger Unterlage mit Kraftpfeilen">';
  for(let i=0;i<=cols;i++)s+='<line x1="'+Xp(i)+'" y1="'+Yp(0)+'" x2="'+Xp(i)+'" y2="'+Yp(rows)+'" stroke="rgba(31,42,68,.2)"/>';for(let j=0;j<=rows;j++)s+='<line x1="'+Xp(0)+'" y1="'+Yp(j)+'" x2="'+Xp(cols)+'" y2="'+Yp(j)+'" stroke="rgba(31,42,68,.2)"/>';
  const sq=[[3.28,4.64],[4.71,5.36],[3.995,6.79],[2.56,6.07]];s+='<path d="M'+sq.map(p=>Xp(p[0])+' '+Yp(p[1])).join(' L')+'Z" fill="#B9BCC2"/>';
  s+='<line x1="'+Xp(0.5)+'" y1="'+Yp(3.25)+'" x2="'+Xp(8.5)+'" y2="'+Yp(7.25)+'" stroke="#1F2A44" stroke-width="1.6"/><text x="'+(Xp(5.2))+'" y="'+(Yp(5.35))+'" font-size="11" fill="#1F2A44">schräge Unterlage</text>';
  const [mx,my]=G4.M;s+=ARW(Xp(mx),Yp(my),Xp(G4.N[0]),Yp(G4.N[1]),'#1F2A44')+ARW(Xp(mx),Yp(my),Xp(G4.G[0]),Yp(G4.G[1]),'#1F2A44');
  s+='<text x="'+(Xp(3.15))+'" y="'+Yp(8.3)+'" font-size="13" fill="#1F2A44" font-style="italic">F<tspan font-size="9" dy="3">N</tspan></text><text x="'+(Xp(4.2))+'" y="'+Yp(3.2)+'" font-size="13" fill="#1F2A44" font-style="italic">F<tspan font-size="9" dy="3">G</tspan></text>';
  if(extra)s+=extra(Xp,Yp);
  if(tip&&(tip[0]!==mx||tip[1]!==my))s+=ARW(Xp(mx),Yp(my),Xp(tip[0]),Yp(tip[1]),'#1F4FBF',3)+'<text x="'+(Xp(tip[0])-6)+'" y="'+(Yp(tip[1])+20)+'" font-size="13" fill="#1F4FBF" font-style="italic" text-anchor="end">F<tspan font-size="9" dy="3">S</tspan></text>';
  s+='<circle cx="'+Xp(mx)+'" cy="'+Yp(my)+'" r="4" fill="#1F2A44"/><text x="'+(Xp(mx)+7)+'" y="'+(Yp(my)-6)+'" font-size="13" fill="#1F2A44" font-style="italic">M</text></svg>';return {s,Xp,Yp,ox,oy}}
T1.push({nr:4,title:'Addition von Vektoren',items:[{id:'A4',gk:'AG 3.3*',
 q:'Die nachstehende Abbildung zeigt einen Körper mit dem Massenmittelpunkt M, der auf einer schrägen Unterlage liegt. Auf den Körper wirken die Schwerkraft '+vec('F')+'<sub>G</sub> und die Normalkraft '+vec('F')+'<sub>N</sub>.<br><br>Die Kraft '+vec('F')+'<sub>S</sub> ist die Summe der Schwerkraft und der Normalkraft.<br><br><b>Aufgabenstellung:</b><br>Zeichnen Sie in der obigen Abbildung den Vektor der Kraft '+vec('F')+'<sub>S</sub> ausgehend vom Punkt M ein. <span style="opacity:.7">(Tippen oder ziehen: die Pfeilspitze rastet an den Gitterpunkten ein.)</span>',
 widget(el,a,ch,lock){const draw=()=>{const f=fig4(a.set);el.innerHTML=f.s+(lock?'':'<div class="wbtns"><button type="button" data-r>Pfeil löschen</button></div>');const svg=el.querySelector('svg');
   dragOn(svg,lock,([x,y])=>{const gx=Math.round((x-f.ox)/G4.U),gy=Math.round(G4.rows-(y-f.oy)/G4.U);const t=[Math.max(0,Math.min(G4.cols,gx)),Math.max(0,Math.min(G4.rows,gy))];if(!a.set||t[0]!==a.set[0]||t[1]!==a.set[1]){a.set=t;ch();draw()}});
   const r=el.querySelector('[data-r]');if(r)r.onclick=()=>{a.set=null;ch();draw()}};draw()},
 grade:a=>{const t=a.set;if(!t||(t[0]===4&&t[1]===6))return no('Noch kein Pfeil gezeichnet.');if(t[0]===2&&t[1]===5)return ok('Richtig: 2 Kästchen nach links, 1 nach unten.');if(t[0]===6&&t[1]===7)return no('Genau verkehrt herum. Die Summe zeigt nach unten links.');return no('Noch nicht. Hängen Sie die Pfeile aneinander: zuerst F_G, dann F_N an die Spitze.')},
 hints:['Vektoren addiert man, indem man sie aneinanderhängt: Spitze an Schaft.','F_G geht 5 Kästchen nach unten, F_N 2 nach links und 4 nach oben.'],
 sol:'F<sub>S</sub> = F<sub>G</sub> + F<sub>N</sub>: von M aus 2 Kästchen nach links und 1 Kästchen nach unten',
 expl:'In Kästchen: F<sub>G</sub> = '+cv(0,'−5')+', F<sub>N</sub> = '+cv('−2',4)+', Summe '+cv('−2','−1')+'. Der Pfeil liegt parallel zur Unterlage, physikalisch ist das die Hangabtriebskraft. Die Beschriftung ist für den Punkt nicht nötig.',
 solFig(d){let k=0;const draw=()=>{const f=fig4(null,(Xp,Yp)=>{let s='';const e=Math.min(1,k*2),g=Math.max(0,k*2-1);s+='<line x1="'+Xp(4)+'" y1="'+Yp(1)+'" x2="'+Xp(4-2*e)+'" y2="'+Yp(1+4*e)+'" stroke="#C9D2E0" stroke-width="2.4" stroke-dasharray="5 4"/>';if(g>0)s+=ARW(Xp(4),Yp(6),Xp(4-2*g),Yp(6-g),'#1F4FBF',3);return s});d.style.background='var(--paper)';d.innerHTML=f.s+'<div class="figcap" style="color:#5C6478"><span>F<sub>N</sub> an die Spitze von F<sub>G</sub> hängen (magenta), dann von M zur neuen Spitze</span><button class="btn sec sm" style="color:#1F2A44" data-rp>nochmal</button></div>';d.querySelector('[data-rp]').onclick=go};const go=()=>anim(2200,kk=>{k=kk;draw()});draw();go()}}]});

/* 5 */
T1.push({nr:5,title:'Parallele Geraden',items:[{id:'A5',type:'input',gk:'AG 3.4*',
 q:'Gegeben sind die Geraden g: y = 2 · x – 6 und h: X = '+cv(1,1)+' + t · '+cv(4,'b')+' mit t, b ∈ ℝ.<br>Die Geraden g und h sind parallel zueinander.<br><br><b>Aufgabenstellung:</b><br>Ermitteln Sie b.',
 fields:[IN('<span class="b6">b =</span>','',110,'b')],
 grade:a=>{const v=num((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(v===8)return ok('Richtig: b = 8.');if(v===2)return no('2 ist die Steigung von g. Der Richtungsvektor von h hat aber 4 als x-Komponente.');if(v===-2||v===0.5)return no('Parallel heißt gleiche Richtung, nicht normal.');return no('Noch nicht.')},
 hints:['Steigung 2 heißt: 1 nach rechts, 2 hinauf. Richtungsvektor '+cv(1,2)+'.'],
 sol:'b = 8',expl:'Die Steigung von g ist 2, ein Richtungsvektor ist '+cv(1,2)+'. Parallel heißt: '+cv(4,'b')+' ist ein Vielfaches davon, hier das 4-Fache. Also b = 4 · 2 = 8.'}]});

/* 6 */
function fig6(){const c=150,R=110,pt=d=>[c+R*Math.cos(d*Math.PI/180),c-R*Math.sin(d*Math.PI/180)];const [px,py]=pt(140),[qx,qy]=pt(220);
  const arc=(r,a1,a2)=>{const p1=[c+r*Math.cos(a1*Math.PI/180),c-r*Math.sin(a1*Math.PI/180)],p2=[c+r*Math.cos(a2*Math.PI/180),c-r*Math.sin(a2*Math.PI/180)];return 'M'+c+' '+c+' L'+p1[0]+' '+p1[1]+' A'+r+' '+r+' 0 '+(a2-a1>180?1:0)+' 0 '+p2[0]+' '+p2[1]+' Z'};
  return '<svg viewBox="0 0 300 300" style="max-width:280px;margin:10px auto" role="img" aria-label="Einheitskreis mit den Winkeln alpha und beta"><path d="'+arc(34,0,140)+'" fill="#C9CCD2"/><path d="'+arc(17,0,220)+'" fill="#7C8290"/><circle cx="'+c+'" cy="'+c+'" r="'+R+'" fill="none" stroke="#1F2A44" stroke-width="1.8"/><line x1="20" y1="'+c+'" x2="285" y2="'+c+'" stroke="#1F2A44"/><line x1="'+c+'" y1="290" x2="'+c+'" y2="15" stroke="#1F2A44"/><line x1="'+c+'" y1="'+c+'" x2="'+px+'" y2="'+py+'" stroke="#1F2A44"/><line x1="'+c+'" y1="'+c+'" x2="'+qx+'" y2="'+qy+'" stroke="#1F2A44"/><circle cx="'+px+'" cy="'+py+'" r="3.5" fill="#1F2A44"/><circle cx="'+qx+'" cy="'+qy+'" r="3.5" fill="#1F2A44"/><g font-size="13" fill="#1F2A44" font-style="italic"><text x="'+(px-14)+'" y="'+(py-4)+'">P</text><text x="'+(qx-14)+'" y="'+(qy+12)+'">Q</text><text x="'+(c-32)+'" y="'+(c-22)+'">β</text><text x="'+(c+4)+'" y="'+(c-5)+'" font-size="11">α</text><text x="280" y="'+(c-8)+'">x</text><text x="'+(c+6)+'" y="22">y</text></g><g font-size="11" fill="#1F2A44"><text x="'+(c+R+4)+'" y="'+(c+14)+'">1</text><text x="'+(c-R-14)+'" y="'+(c+14)+'">–1</text><text x="'+(c+5)+'" y="'+(c-R-4)+'">1</text><text x="'+(c+5)+'" y="'+(c+R+14)+'">–1</text><text x="'+(c+4)+'" y="'+(c+14)+'">0</text></g></svg>'}
T1.push({nr:6,title:'Sinuswert eines Winkels',items:[{id:'A6',type:'input',gk:'AG 4.2*',
 q:'In der nachstehenden Abbildung sind die Winkel α und β sowie die zugehörigen Punkte P und Q in einem Einheitskreis dargestellt. Die Punkte P und Q liegen zueinander symmetrisch bezüglich der x-Achse.'+fig6()+'<b>Aufgabenstellung:</b><br>Geben Sie sin(α) mithilfe von sin(β) an.',
 fields:[IN('<span class="b6">sin(α) =</span>','',200,'Term mit sin(β)',{text:1,ph:'z. B. sin(β)'})],
 grade:a=>{const f=expr((a.v||[])[0],['b'],{'β':'b','beta':'b','Β':'b'});if(!f)return no('Den Term kann ich nicht lesen. Schreiben Sie z. B. −sin(β).');const t=[2.2,2.6].every(b=>Math.abs(f({b})+Math.sin(b))<1e-6);if(t)return ok('Richtig: sin(α) = −sin(β).');if([2.2,2.6].every(b=>Math.abs(f({b})-Math.sin(b))<1e-6))return no('Das Vorzeichen fehlt. Q liegt unter der x-Achse.');return no('Noch nicht.')},
 hints:['Der Sinus eines Winkels ist die y-Koordinate des zugehörigen Punkts am Einheitskreis.'],
 sol:'sin(α) = −sin(β)',expl:'Q ist P an der x-Achse gespiegelt: gleiche x-Koordinate, entgegengesetzte y-Koordinate. Die y-Koordinate ist der Sinus, also sin(α) = −sin(β).'}]});

/* 7 */
const G7=x=>-0.0001*x**3+0.2*x**2-75*x-10000;
T1.push({nr:7,title:'Orangensaft',items:[{id:'A7',type:'input',gk:'FA 4.3',
 q:'Ein Betrieb verkauft Orangensaft. Der wöchentliche Gewinn aus dem Verkauf von Orangensaft kann durch die Funktion G modelliert werden.<div class="formula">G(x) = −0,0001 · x³ + 0,2 · x² − 75 · x − 10 000</div>x … verkaufte Orangensaftmenge in Hektolitern (hl)<br>G(x) … Gewinn bei x in €<br><br>Es können höchstens 1 100 hl Orangensaft pro Woche verkauft werden.<br><br><b>Aufgabenstellung:</b><br>Ermitteln Sie das größtmögliche Intervall für die verkaufte Orangensaftmenge, für das der wöchentliche Gewinn mindestens € 16.000 beträgt.',
 fields:[IN('<span class="b6">[</span>','<span class="b6">;</span>',120,'untere Grenze in hl'),IN('','<span class="b6">] hl</span>',120,'obere Grenze in hl')],
 grade:a=>{const l=num((a.v||[])[0]),u=num((a.v||[])[1]);if(isNaN(l)||isNaN(u))return no('Bitte beide Grenzen eintragen.');const lo=inr(l,1050.5,1051.2),uo=Math.abs(u-1100)<0.6;if(lo&&uo)return ok('Richtig: [1050,8…; 1100].');if(lo&&inr(u,1161,1163))return no('Die untere Grenze stimmt. Oben begrenzt aber die Absatzmenge: höchstens 1100 hl.');if(uo)return no('Die obere Grenze stimmt. Die untere bekommen Sie aus G(x) = 16 000.');return no('Noch nicht.')},
 hints:['Lösen Sie G(x) = 16 000 mit Technologie.','Vergessen Sie die Obergrenze von 1100 hl nicht.'],
 sol:'G(x) ≥ 16 000<br>Technologie: 1050,8… ≤ x ≤ 1162,0…<br>größtmögliches Intervall: [1050,8…; 1100]',
 expl:'In GeoGebra zum Beispiel NLöse(G(x) = 16000) oder den Graphen mit y = 16000 schneiden. Die zweite Schnittstelle 1162 liegt über der möglichen Absatzmenge, deshalb endet das Intervall bei 1100.',
 solFig(d){const pl=P({W:600,H:260,x0:950,x1:1200,y0:0,y1:22000,l:56});d.innerHTML='<svg viewBox="0 0 600 260" role="img" aria-label="Gewinnfunktion mit Grenze 16000">'+pl.axes([1000,1050,1100,1150],[5000,10000,15000,20000],'x in hl','G(x) in €')+'<rect x="'+pl.sx(1050.8)+'" y="'+pl.sy(22000)+'" width="'+(pl.sx(1100)-pl.sx(1050.8))+'" height="'+(pl.sy(0)-pl.sy(22000))+'" fill="rgba(91,211,138,.15)"/><line x1="'+pl.sx(1100)+'" y1="'+pl.sy(0)+'" x2="'+pl.sx(1100)+'" y2="'+pl.sy(22000)+'" stroke="#FF7A59" stroke-dasharray="4 4"/><text x="'+(pl.sx(1100)+6)+'" y="'+(pl.sy(21000))+'" fill="#FF7A59" font-family="B612 Mono" font-size="11">max. 1100 hl</text><line x1="'+pl.sx(950)+'" y1="'+pl.sy(16000)+'" x2="'+pl.sx(1200)+'" y2="'+pl.sy(16000)+'" stroke="#FFB547" stroke-dasharray="6 4"/><path d="'+pl.path(G7,960,1200)+'" fill="none" stroke="#5CE1E6" stroke-width="3"/><circle cx="'+pl.sx(1050.8)+'" cy="'+pl.sy(16000)+'" r="5" fill="#5BD38A"/><circle cx="'+pl.sx(1162)+'" cy="'+pl.sy(16000)+'" r="5" fill="#8A97AD"/></svg><div class="figcap"><span>grün: Bereich mit mindestens 16 000 €, der zugleich verkaufbar ist</span></div>'}}]});

/* 8 */
function fig8(pt){const pl=P({W:520,H:340,x0:0,x1:5.2,y0:0,y1:27,l:40,b:30,t:14});let s='<svg viewBox="0 0 520 340" style="margin-top:10px" role="img" aria-label="Koordinatensystem t in s gegen v in m/s">';
  for(let t=0;t<=5.0001;t+=0.1)s+='<line x1="'+pl.sx(t)+'" y1="'+pl.sy(0)+'" x2="'+pl.sx(t)+'" y2="'+pl.sy(27)+'" stroke="rgba(31,42,68,'+(Math.abs(t*2-Math.round(t*2))<1e-6?'.28':'.1')+')"/>';
  for(let v=0;v<=27;v++)s+='<line x1="'+pl.sx(0)+'" y1="'+pl.sy(v)+'" x2="'+pl.sx(5.2)+'" y2="'+pl.sy(v)+'" stroke="rgba(31,42,68,'+(v%5?'.1':'.28')+')"/>';
  s+='<line x1="'+pl.sx(0)+'" y1="'+pl.sy(0)+'" x2="'+pl.sx(5.2)+'" y2="'+pl.sy(0)+'" stroke="#1F2A44" stroke-width="1.5"/><line x1="'+pl.sx(0)+'" y1="'+pl.sy(0)+'" x2="'+pl.sx(0)+'" y2="'+pl.sy(27)+'" stroke="#1F2A44" stroke-width="1.5"/>';
  for(let t=0;t<=5;t+=0.5)s+='<text x="'+pl.sx(t)+'" y="'+(pl.sy(0)+16)+'" font-size="11" text-anchor="middle" fill="#1F2A44">'+fmt(t)+'</text>';for(let v=0;v<=25;v+=5)s+='<text x="'+(pl.sx(0)-6)+'" y="'+(pl.sy(v)+4)+'" font-size="11" text-anchor="end" fill="#1F2A44">'+v+'</text>';
  s+='<text x="'+(pl.sx(0)+8)+'" y="'+(pl.sy(27)+12)+'" font-size="12" fill="#1F2A44" font-style="italic">v(t) in m/s</text><text x="'+pl.sx(5.15)+'" y="'+(pl.sy(0)-6)+'" font-size="12" fill="#1F2A44" text-anchor="end" font-style="italic">t in s</text>';
  if(pt)s+='<g stroke="#1F4FBF" stroke-width="2.6"><line x1="'+(pl.sx(pt[0])-7)+'" y1="'+(pl.sy(pt[1])-7)+'" x2="'+(pl.sx(pt[0])+7)+'" y2="'+(pl.sy(pt[1])+7)+'"/><line x1="'+(pl.sx(pt[0])-7)+'" y1="'+(pl.sy(pt[1])+7)+'" x2="'+(pl.sx(pt[0])+7)+'" y2="'+(pl.sy(pt[1])-7)+'"/></g><text x="'+(pl.sx(pt[0])+9)+'" y="'+(pl.sy(pt[1])-8)+'" font-size="13" fill="#1F4FBF" font-style="italic">P</text>';
  return {s:s+'</svg>',pl}}
T1.push({nr:8,title:'Geschwindigkeit eines Körpers',items:[{id:'A8',gk:'FA 2.2*',
 q:'Die Geschwindigkeit eines bestimmten Körpers in Abhängigkeit von der Zeit t kann modellhaft durch die lineare Funktion v mit v(t) = a · t + b mit a, b ∈ ℝ beschrieben werden (t in s mit t = 0 für den Beginn der Bewegung, v(t) in m/s).<br><br>Nach 2 s hat der Körper eine Geschwindigkeit von 14 m/s.<br>Nach 4 s hat der Körper eine Geschwindigkeit von 18 m/s.<br><br><b>Aufgabenstellung:</b><br>Zeichnen Sie im nachstehenden Koordinatensystem den Punkt P = (3,5 | v(3,5)) ein. <span style="opacity:.7">(Antippen setzt den Punkt.)</span>',
 widget(el,a,ch,lock){const draw=()=>{const f=fig8(a.set);el.innerHTML=f.s+(a.set?'<div class="b6" style="font-size:13px;margin-top:6px">P = ('+fmt(a.set[0])+' | '+fmt(a.set[1])+')</div>':'');const svg=el.querySelector('svg');
   dragOn(svg,lock,([x,y])=>{const t=Math.round((x-40)/(520-40-16)*5.2*10)/10,v=Math.round(((340-30-y)/(340-30-14))*27*2)/2;const p=[Math.max(0,Math.min(5,t)),Math.max(0,Math.min(27,v))];if(!a.set||p[0]!==a.set[0]||p[1]!==a.set[1]){a.set=p;ch();draw()}})};draw()},
 grade:a=>{const p=a.set;if(!p)return no('Noch kein Punkt gesetzt.');const tok=Math.abs(p[0]-3.5)<1e-6,vok=p[1]>16&&p[1]<18;if(tok&&vok)return ok('Richtig: P = (3,5 | 17).');if(tok)return no('Die Stelle 3,5 stimmt, die Höhe noch nicht.');if(vok)return no('Die Höhe passt, aber P muss bei t = 3,5 liegen.');return no('Noch nicht.')},
 hints:['In 2 Sekunden nimmt die Geschwindigkeit um 4 m/s zu.'],
 sol:'P = (3,5 | 17), Toleranzbereich für v(3,5): (16; 18)',
 expl:'a = (18 − 14) : (4 − 2) = 2, also v(t) = 2t + 10. Damit v(3,5) = 17. Oder kürzer: 3,5 liegt um 1,5 s nach 2 s, also 14 + 1,5 · 2 = 17.'}]});

/* 9 */
T1.push({nr:9,title:'Lineare Funktion',items:[{id:'A9',type:'mc',gk:'FA 2.4*',
 q:'Gegeben ist eine lineare Funktion f: ℝ → ℝ mit f(x) = a · x + b mit a, b ∈ ℝ\\{0} und a ≠ b.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden Aussagen an, die auf alle x ∈ ℝ zutreffen.',
 opts:['f(x – 1) = f(x) – f(0)','f(x – 1) = f(x) – a','f(x + 2) = f(x) + 2 · b','f(x + 2) = f(x + 1) + f(1)','f(x + 1) = f(x) + a'],right:[1,4],
 hints:['Ein Schritt nach rechts ändert den Funktionswert immer um die Steigung a.'],
 sol:'f(x – 1) = f(x) – a<br>f(x + 1) = f(x) + a',
 expl:'Pro Schritt in x ändert sich f um a. Die anderen: f(0) = b ≠ a, nach zwei Schritten kommt 2a dazu und nicht 2b, und f(1) = a + b ist nicht a.'}]});

/* 10 */
T1.push({nr:10,title:'Potenzfunktion',items:[{id:'A10',type:'input',gk:'FA 3.2*',
 q:'Gegeben ist eine Potenzfunktion f mit f(x) = x<sup>z</sup> mit z ∈ ℤ\\{0}.<br><br>Es gilt: f(1) = 2 · f(2)<br><br><b>Aufgabenstellung:</b><br>Ermitteln Sie z.',
 fields:[IN('<span class="b6">z =</span>','',100,'z')],
 grade:a=>{const v=num((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(v===-1)return ok('Richtig: z = −1.');if(v===1)return no('Mit z = 1 wäre f(2) = 2, also 2 · f(2) = 4 ≠ 1.');return no('Noch nicht.')},
 hints:['f(1) = 1 hoch irgendwas = 1.'],sol:'z = −1',
 expl:'f(1) = 1, also muss 2 · 2<sup>z</sup> = 1 sein, das heißt 2<sup>z</sup> = '+fr(1,2)+' und z = −1.'}]});

/* 11 */
T1.push({nr:11,title:'Indirekte Proportionalität',items:[{id:'A11',type:'mc',gk:'FA 3.4*',
 q:'Für die Mantelfläche M eines Drehzylinders mit dem Radius r und der Höhe h gilt:<div class="formula">M = 2 · π · r · h</div>Wenn eine der drei Variablen als konstant angenommen wird, beschreibt diese Gleichung einen funktionalen Zusammenhang zwischen den beiden anderen Variablen.<br><br><b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden Zuordnungen an, die eine indirekte Proportionalität beschreiben.',
 opts:['r ↦ M(r)','h ↦ M(h)','M ↦ r(M)','h ↦ r(h)','r ↦ h(r)'],right:[3,4],
 hints:['Indirekt proportional: Das Produkt der beiden Größen ist konstant.'],
 sol:'h ↦ r(h)<br>r ↦ h(r)',expl:'Ist M konstant, gilt r · h = M : (2π), das Produkt ist fix. Doppelter Radius, halbe Höhe. Zwischen M und r oder M und h besteht dagegen direkte Proportionalität.'}]});

/* 12 */
T1.push({nr:12,title:'Bakterienpopulation',items:[{id:'A12',type:'input',gk:'FA 5.3',
 q:'Die zeitliche Entwicklung der Anzahl der Bakterien einer Bakterienpopulation kann modellhaft durch eine Exponentialfunktion N beschrieben werden.<div class="formula">N(t) = N<sub>0</sub> · 1,8<sup>t</sup> mit N<sub>0</sub> &gt; 0</div>t … Zeit in h<br>N(t) … Anzahl der Bakterien zum Zeitpunkt t<br>N<sub>0</sub> … Anzahl der Bakterien zum Zeitpunkt t = 0<br><br><b>Aufgabenstellung:</b><br>Berechnen Sie, um wie viel Prozent sich die Anzahl der Bakterien pro Minute erhöht.',
 fields:[IN('','<span class="b6">%</span>',120,'Prozentsatz')],
 grade:a=>{const v=num((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(inr(v,0.97,1.0))return ok('Richtig: rund 0,98 %.');if(inr(v,0.0097,0.01))return ok('Richtig als Dezimalzahl: 0,0098… sind 0,98 %.');if(inr(v,1.3,1.4))return no('80 % : 60 wäre linear gedacht. Exponentielles Wachstum multipliziert sich.');if(inr(v,80,80))return no('80 % gelten pro Stunde, gefragt ist pro Minute.');return no('Noch nicht.')},
 hints:['Pro Stunde wird mit 1,8 multipliziert. Welcher Faktor ergibt 60-mal hintereinander 1,8?'],
 sol:'1,8<sup>1/60</sup> − 1 = 0,0098… = 0,98… %<br>Die Anzahl erhöht sich pro Minute um rund 1 %.',
 expl:'Der Minutenfaktor q erfüllt q<sup>60</sup> = 1,8, also q = 1,8<sup>1/60</sup> ≈ 1,0098. Wachstumsfaktor minus 1 ergibt die Prozentzunahme.'}]});

/* 13 */
T1.push({nr:13,title:'Radfahren',items:[{id:'A13',type:'input',gk:'AN 1.1*',
 q:'Die jeweilige Anzahl der Radfahrerinnen und Radfahrer, die in den Jahren 2013 und 2021 an einer bestimmten Messstelle vorbeigefahren sind, wird mit R<sub>2013</sub> bzw. R<sub>2021</sub> bezeichnet.<br><br>Im Jahr 2021 sind an dieser Messstelle um 100 % mehr Radfahrerinnen und Radfahrer als im Jahr 2013 vorbeigefahren.<br><br><b>Aufgabenstellung:</b><br>Geben Sie den Wert des nachstehenden Terms an.',
 fields:[IN(fr('R<sub>2021</sub>','R<sub>2013</sub>')+' <span class="b6">− 1 =</span>','',90,'Wert')],
 grade:a=>{const v=num((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(v===1)return ok('Richtig: 1.');if(v===2)return no('Der Quotient ist 2, davon wird aber noch 1 abgezogen.');if(v===100)return no('100 % = 1 als Zahl.');return no('Noch nicht.')},
 hints:['Um 100 % mehr heißt doppelt so viele.'],sol:'1',expl:'Doppelt so viele: R<sub>2021</sub> : R<sub>2013</sub> = 2, minus 1 ergibt die relative Änderung 1, also +100 %.'}]});

/* 14 */
function fig14(){const f=x=>0.32*Math.exp(0.9*x)+0.25,pl=P({W:420,H:240,x0:-1.2,x1:3.2,y0:-0.2,y1:5,l:30,b:26,t:10});const x1=0.55,x2=1.95;
  return '<svg viewBox="0 0 420 240" style="max-width:380px;margin:10px auto" role="img" aria-label="Graph einer steigenden linksgekrümmten Funktion mit x1 und x2"><line x1="'+pl.sx(-1.2)+'" y1="'+pl.sy(0)+'" x2="'+pl.sx(3.2)+'" y2="'+pl.sy(0)+'" stroke="#1F2A44" stroke-width="1.4"/><line x1="'+pl.sx(0)+'" y1="'+pl.sy(-0.2)+'" x2="'+pl.sx(0)+'" y2="'+pl.sy(5)+'" stroke="#1F2A44" stroke-width="1.4"/><path d="'+pl.path(f,-1.2,2.75)+'" fill="none" stroke="#1F2A44" stroke-width="2.2"/>'+[x1,x2].map((x,i)=>'<line x1="'+pl.sx(x)+'" y1="'+pl.sy(0)+'" x2="'+pl.sx(x)+'" y2="'+pl.sy(f(x))+'" stroke="#8A8F9A"/><text x="'+pl.sx(x)+'" y="'+(pl.sy(0)+16)+'" font-size="12" text-anchor="middle" font-style="italic" fill="#1F2A44">x<tspan font-size="9" dy="3">'+(i+1)+'</tspan></text>').join('')+'<g font-size="12" font-style="italic" fill="#1F2A44"><text x="'+(pl.sx(0)-12)+'" y="'+(pl.sy(0)+16)+'">O</text><text x="'+(pl.sx(0)+5)+'" y="'+(pl.sy(5)+10)+'">f(x)</text><text x="'+pl.sx(3.1)+'" y="'+(pl.sy(0)-6)+'">x</text><text x="'+pl.sx(2.25)+'" y="'+pl.sy(2.9)+'">f</text></g></svg>'}
T1.push({nr:14,title:'Differenzen- und Differenzialquotient',items:[{id:'A14',type:'lueck',gk:'AN 1.2*',pm:'[0 / ½ / 1 P.]',
 q:'In der nachstehenden Abbildung ist der Graph einer differenzierbaren Funktion f dargestellt.'+fig14()+'Es gilt:<div class="formula">a = '+fr('f(x<sub>2</sub>) – f(x<sub>1</sub>)','x<sub>2</sub> – x<sub>1</sub>')+'<br><br>b = lim<sub>z→x₂</sub> '+fr('f(z) – f(x<sub>2</sub>)','z – x<sub>2</sub>')+'<br><br>c = lim<sub>Δx→0</sub> '+fr('f(x<sub>2</sub> + Δx) – f(x<sub>2</sub>)','Δx')+'</div><b>Aufgabenstellung:</b><br>Ergänzen Sie die Textlücken im nachstehenden Satz durch Ankreuzen des jeweils zutreffenden Satzteils so, dass eine richtige Aussage entsteht.',
 sentence:'Es gilt: {1} und {2}.',g1:['a &lt; b','a = b','a &gt; b'],g2:['b &lt; c','b = c','b &gt; c'],ans:[0,1],
 hints:['a ist eine Sekantensteigung, b und c sind Tangentensteigungen.'],
 sol:'① a &lt; b &nbsp;&nbsp; ② b = c',
 expl:'b und c sind zwei Schreibweisen für denselben Differenzialquotienten f′(x₂). a ist die Steigung der Sekante durch x₁ und x₂. Weil der Graph immer steiler wird, ist die Tangente bei x₂ steiler als die Sekante: a &lt; b.'}]});

/* 15 */
T1.push({nr:15,title:'Autofahrt',items:[{id:'A15',type:'lueck',gk:'AN 1.3*',pm:'[0 / ½ / 1 P.]',
 q:'Mara fährt mit dem Auto. Der dabei von ihr im Zeitintervall [0; 4] zurückgelegte Weg in Abhängigkeit von der Zeit kann näherungsweise durch eine Polynomfunktion s beschrieben werden.<br>t … Zeit in h mit t = 0 für den Beginn der Autofahrt<br>s(t) … bis zum Zeitpunkt t zurückgelegter Weg in km<br><br>Es gilt: 0 &lt; t<sub>1</sub> &lt; 4<br><br><b>Aufgabenstellung:</b><br>Ergänzen Sie die Textlücken im nachstehenden Satz durch Ankreuzen des jeweils zutreffenden Satzteils so, dass eine in jedem Fall richtige Aussage entsteht.',
 sentence:'Mit {1} wird die Momentanbeschleunigung zum Zeitpunkt t₁ ermittelt; mit '+fr('s′(t₁) – s′(0)','t₁ – 0')+' wird {2} im Zeitintervall [0; t₁] ermittelt.',
 g1:['s′(t₁)','s″(t₁)','s‴(t₁)'],g2:['die mittlere Beschleunigung','die mittlere Geschwindigkeit','der zurückgelegte Weg'],ans:[1,0],
 hints:['s′ ist die Geschwindigkeit, s″ die Beschleunigung.'],
 sol:'① s″(t₁) &nbsp;&nbsp; ② die mittlere Beschleunigung',
 expl:'Einmal ableiten ergibt die Geschwindigkeit, zweimal die Beschleunigung. Der Differenzenquotient der Geschwindigkeit s′ ist ihre mittlere Änderungsrate, also die mittlere Beschleunigung.'}]});

/* 16 */
T1.push({nr:16,title:'Rennwagen',items:[{id:'A16',type:'input',gk:'AN 3.1*',
 q:'Die Funktion a beschreibt modellhaft die Beschleunigung eines Rennwagens bei einer bestimmten Fahrt.<div class="formula">a(t) = 6 · t mit 0 ≤ t ≤ 3</div>t … Zeit in s mit t = 0 für den Beginn der Beobachtung<br>a(t) … Beschleunigung des Rennwagens zum Zeitpunkt t in m/s²<br><br>Zu Beginn der Beobachtung beträgt die Geschwindigkeit des Rennwagens 35 m/s.<br><br>Die Funktion s mit s(0) = 0 beschreibt den bei dieser Fahrt zurückgelegten Weg des Rennwagens in Abhängigkeit von der Zeit t (t in s mit 0 ≤ t ≤ 3, s(t) in m).<br><br><b>Aufgabenstellung:</b><br>Stellen Sie eine Gleichung der Funktion s auf.',
 fields:[IN('<span class="b6">s(t) =</span>','',220,'Term für s(t)',{text:1,ph:'z. B. t^3 + 2*t'})],
 grade:a=>{const f=expr((a.v||[])[0],['t']);if(!f)return no('Den Term kann ich nicht lesen. Schreiben Sie z. B. t^3 + 35*t.');const v=[0,1,2].map(t=>f({t}));if(v.some(isNaN))return no('Den Term kann ich nicht lesen.');if(Math.abs(v[0])<1e-6&&Math.abs(v[1]-36)<1e-6&&Math.abs(v[2]-78)<1e-6)return ok('Richtig: s(t) = t³ + 35 · t.');if(Math.abs(v[1]-1)<1e-6&&Math.abs(v[2]-8)<1e-6)return no('Fast: Die Anfangsgeschwindigkeit 35 m/s fehlt.');if(Math.abs(v[1]-35-3)<1e-6)return no('Das ist die Geschwindigkeit v(t), noch einmal integrieren.');return no('Noch nicht.')},
 hints:['Zweimal integrieren: a → v → s.','Bei v(t) kommt die Integrationskonstante 35 hinzu.'],
 sol:'s(t) = t³ + 35 · t',
 expl:'v(t) = 3t² + C mit v(0) = 35, also v(t) = 3t² + 35. Noch einmal integrieren: s(t) = t³ + 35t + C₂ mit s(0) = 0, also C₂ = 0.'}]});

/* 17 */
T1.push({nr:17,title:'Näherung eines bestimmten Integrals',items:[{id:'A17',type:'lueck',gk:'AN 4.1*',pm:'[0 / ½ / 1 P.]',
 q:'Die Polynomfunktion f: ℝ → ℝ<sub>0</sub><sup>+</sup> ist auf dem Intervall [0; 4] streng monoton steigend.<br><br>Es gilt:<ul style="margin:6px 0"><li>A = ∫<sub>0</sub><sup>4</sup> f(x) dx</li><li>A<sub>2</sub> = 2 · (f(0) + f(2))</li><li>A<sub>4</sub> = f(0) + f(1) + f(2) + f(3)</li></ul><b>Aufgabenstellung:</b><br>Ergänzen Sie die Textlücken im nachstehenden Satz durch Ankreuzen des jeweils zutreffenden Satzteils so, dass eine richtige Aussage entsteht.',
 sentence:'Es ist {1} und {2}.',g1:['A₂ &lt; A₄','A₂ = A₄','A₂ &gt; A₄'],g2:['A &lt; A₄','A = A₄','A &gt; A₄'],ans:[0,2],
 hints:['A₄ ist eine Summe von vier Rechtecken mit Breite 1. Welche Höhe nehmen sie?'],
 sol:'① A₂ &lt; A₄ &nbsp;&nbsp; ② A &gt; A₄',
 expl:'A₄ und A₂ sind Untersummen: Die Rechtecke nehmen jeweils den linken, also kleinsten Funktionswert. Deshalb liegt A darüber. Mit mehr, schmaleren Rechtecken kommt man näher an A heran: A₄ − A₂ = (f(1) − f(0)) + (f(3) − f(2)) &gt; 0.',
 solFig(d){const f=x=>0.22*x*x+0.6,pl=P({W:600,H:250,x0:0,x1:4.3,y0:0,y1:5.2,l:36});let n=4;const draw=()=>{let s='<svg viewBox="0 0 600 250" role="img" aria-label="Untersumme unter einer steigenden Funktion">'+pl.axes([1,2,3,4],[1,2,3,4],'x','f(x)');const w=4/n;for(let i=0;i<n;i++)s+='<rect x="'+pl.sx(i*w)+'" y="'+pl.sy(f(i*w))+'" width="'+(pl.sx(w)-pl.sx(0))+'" height="'+(pl.sy(0)-pl.sy(f(i*w)))+'" fill="rgba(255,181,71,.25)" stroke="#FFB547"/>';
   s+='<path d="M'+pl.sx(0)+' '+pl.sy(0)+' '+pl.path(f,0,4).replace('M','L')+' L'+pl.sx(4)+' '+pl.sy(0)+'Z" fill="rgba(92,225,230,.12)"/><path d="'+pl.path(f,0,4)+'" fill="none" stroke="#5CE1E6" stroke-width="3"/></svg>';
   d.innerHTML=s+'<div class="figcap"><span>Beispielfunktion. Rechtecke mit linker Höhe liegen unter dem Graphen.</span><span><button class="btn sec sm" data-n="2">A₂</button> <button class="btn sec sm" data-n="4">A₄</button></span></div>';d.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{n=+b.dataset.n;draw()})};draw()}}]});

/* 18 */
const f18=x=>x<=-1?-3:x>=1?3:3*x;
function fig18(extra){const pl=P({W:420,H:300,x0:-5.5,x1:5.6,y0:-4.6,y1:4.6,l:14,r:10,t:10,b:12});let s='<svg viewBox="0 0 420 300" style="max-width:400px;margin:10px auto" role="img" aria-label="Graph der stückweise linearen Funktion f">';
  for(let i=-5;i<=5;i++)s+='<line x1="'+pl.sx(i)+'" y1="'+pl.sy(-4.5)+'" x2="'+pl.sx(i)+'" y2="'+pl.sy(4.5)+'" stroke="rgba(31,42,68,.18)"/>';for(let j=-4;j<=4;j++)s+='<line x1="'+pl.sx(-5.4)+'" y1="'+pl.sy(j)+'" x2="'+pl.sx(5.4)+'" y2="'+pl.sy(j)+'" stroke="rgba(31,42,68,.18)"/>';
  if(extra)s+=extra(pl);
  s+='<line x1="'+pl.sx(-5.4)+'" y1="'+pl.sy(0)+'" x2="'+pl.sx(5.5)+'" y2="'+pl.sy(0)+'" stroke="#1F2A44" stroke-width="1.4"/><line x1="'+pl.sx(0)+'" y1="'+pl.sy(-4.5)+'" x2="'+pl.sx(0)+'" y2="'+pl.sy(4.5)+'" stroke="#1F2A44" stroke-width="1.4"/>';
  for(let i=-5;i<=5;i++)if(i)s+='<text x="'+pl.sx(i)+'" y="'+(pl.sy(0)+14)+'" font-size="10" text-anchor="middle" fill="#1F2A44">'+(i<0?'–'+(-i):i)+'</text>';for(let j=-4;j<=4;j++)if(j)s+='<text x="'+(pl.sx(0)-5)+'" y="'+(pl.sy(j)+4)+'" font-size="10" text-anchor="end" fill="#1F2A44">'+(j<0?'–'+(-j):j)+'</text>';
  s+='<path d="M'+pl.sx(-5)+' '+pl.sy(-3)+' L'+pl.sx(-1)+' '+pl.sy(-3)+' L'+pl.sx(1)+' '+pl.sy(3)+' L'+pl.sx(5)+' '+pl.sy(3)+'" fill="none" stroke="#1F2A44" stroke-width="2.4"/><text x="'+pl.sx(2.5)+'" y="'+(pl.sy(3)-8)+'" font-size="12" font-style="italic" fill="#1F2A44">f</text><text x="'+(pl.sx(0)+5)+'" y="'+(pl.sy(4.5)+10)+'" font-size="11" font-style="italic" fill="#1F2A44">f(x)</text><text x="'+pl.sx(5.45)+'" y="'+(pl.sy(0)-5)+'" font-size="11" font-style="italic" fill="#1F2A44">x</text></svg>';return s}
T1.push({nr:18,title:'Bestimmtes Integral',items:[{id:'A18',type:'input',gk:'AN 4.3*',
 q:'In der nachstehenden Abbildung ist der Graph der Funktion f dargestellt.'+fig18()+'<b>Aufgabenstellung:</b><br>Ermitteln Sie den Wert des bestimmten Integrals ∫<sub>–3</sub><sup>2</sup> f(x) dx.',
 fields:[IN('<span class="b6">∫<sub>–3</sub><sup>2</sup> f(x) dx =</span>','',100,'Wert des Integrals')],
 grade:a=>{const v=num((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(v===-3)return ok('Richtig: −3.');if(v===9)return no('Das ist die Summe der Flächeninhalte. Unter der x-Achse zählt die Fläche negativ.');if(v===3)return no('Vorzeichen prüfen: Es liegt mehr Fläche unter der x-Achse als darüber.');return no('Noch nicht.')},
 hints:['Fläche unter der x-Achse zählt beim Integral negativ.'],sol:'∫<sub>–3</sub><sup>2</sup> f(x) dx = −3',
 expl:'Von −3 bis −1: Rechteck mit Inhalt 6 unter der Achse, also −6. Von −1 bis 1 heben sich die beiden Dreiecke auf. Von 1 bis 2: Rechteck mit Inhalt 3 über der Achse. Zusammen −6 + 0 + 3 = −3.',
 solFig(d){d.style.background='var(--paper)';d.innerHTML=fig18(pl=>'<rect x="'+pl.sx(-3)+'" y="'+pl.sy(0)+'" width="'+(pl.sx(-1)-pl.sx(-3))+'" height="'+(pl.sy(-3)-pl.sy(0))+'" fill="rgba(255,122,89,.45)"/><path d="M'+pl.sx(-1)+' '+pl.sy(0)+' L'+pl.sx(-1)+' '+pl.sy(-3)+' L'+pl.sx(0)+' '+pl.sy(0)+'Z" fill="rgba(255,122,89,.3)"/><path d="M'+pl.sx(0)+' '+pl.sy(0)+' L'+pl.sx(1)+' '+pl.sy(3)+' L'+pl.sx(1)+' '+pl.sy(0)+'Z" fill="rgba(91,211,138,.35)"/><rect x="'+pl.sx(1)+'" y="'+pl.sy(3)+'" width="'+(pl.sx(2)-pl.sx(1))+'" height="'+(pl.sy(0)-pl.sy(3))+'" fill="rgba(91,211,138,.5)"/><text x="'+pl.sx(-2)+'" y="'+pl.sy(-1.6)+'" font-size="13" text-anchor="middle" fill="#7A2A14" font-weight="700">−6</text><text x="'+pl.sx(1.5)+'" y="'+pl.sy(1.4)+'" font-size="13" text-anchor="middle" fill="#0E5A31" font-weight="700">+3</text>')+'<div class="figcap" style="color:#5C6478"><span>rot zählt negativ, grün positiv; die Dreiecke heben sich auf</span></div>'}}]});

/* 19 */
function fig19(h3){const pl=P({W:460,H:300,x0:0,x1:3,y0:0,y1:60,l:48,b:44,t:16});let s='<svg viewBox="0 0 460 300" style="max-width:440px;margin:10px auto;touch-action:none" role="img" aria-label="Säulendiagramm Ausgaben für Gartenprodukte">';
  for(let v=0;v<=60;v+=10)s+='<line x1="'+pl.sx(0)+'" y1="'+pl.sy(v)+'" x2="'+pl.sx(3)+'" y2="'+pl.sy(v)+'" stroke="rgba(31,42,68,'+(v?'.18':'.8')+')"/><text x="'+(pl.sx(0)-6)+'" y="'+(pl.sy(v)+4)+'" font-size="11" text-anchor="end" fill="#1F2A44">'+v+'</text>';
  const bars=[[48,'Gartenpflanzen'],[12,'Gartengeräte'],[h3,'sonstige Gartenprodukte']];bars.forEach((b,i)=>{const x=pl.sx(i+0.5)-18;if(b[0]!=null){s+='<rect x="'+x+'" y="'+pl.sy(b[0])+'" width="36" height="'+(pl.sy(0)-pl.sy(b[0]))+'" fill="'+(i===2?'#1F4FBF':'#4A4F5A')+'"/><text x="'+(x+18)+'" y="'+(pl.sy(b[0])-6)+'" font-size="11" text-anchor="middle" fill="'+(i===2?'#1F4FBF':'#1F2A44')+'">'+b[0]+'</text>'}
    s+='<text x="'+(x+18)+'" y="'+(pl.sy(0)+16)+'" font-size="11" text-anchor="middle" fill="#1F2A44">'+(i===2?'sonstige':b[1])+'</text>'+(i===2?'<text x="'+(x+18)+'" y="'+(pl.sy(0)+30)+'" font-size="11" text-anchor="middle" fill="#1F2A44">Gartenprodukte</text>':'')});
  s+='<text transform="translate(14 '+pl.sy(30)+') rotate(-90)" font-size="11" text-anchor="middle" fill="#1F2A44">Ausgaben in Millionen Euro</text></svg>';return {s,pl}}
T1.push({nr:19,title:'Gartenprodukte',items:[{id:'A19',gk:'WS 1.2*',
 q:'Für eine Studie wurden in einer bestimmten Region die Ausgaben von privaten Haushalten für Gartenprodukte erhoben.<br><br>Im nachstehenden Prozentstreifen sind die prozentuellen Anteile der erhobenen Ausgaben für „Gartenpflanzen“, „Gartengeräte“ und „sonstige Gartenprodukte“ dargestellt.<div style="display:flex;max-width:380px;height:34px;margin:12px 0 4px;border:1.5px solid #1F2A44;font-size:12px"><div style="flex:60;background:#6E737E;color:#fff;display:flex;align-items:center;justify-content:center">60 %</div><div style="flex:15;background:#3A3F48;color:#fff;display:flex;align-items:center;justify-content:center">15 %</div><div style="flex:25;background:#fff;display:flex;align-items:center;justify-content:center">25 %</div></div><div style="font-size:12px;margin-bottom:12px">Gartenpflanzen · Gartengeräte · sonstige Gartenprodukte</div>Die Ergebnisse dieser Erhebung sollen auch als Säulendiagramm dargestellt werden.<br><br><b>Aufgabenstellung:</b><br>Vervollständigen Sie das nachstehende Säulendiagramm durch Einzeichnen der fehlenden Säule für „sonstige Gartenprodukte“. <span style="opacity:.7">(Über der dritten Kategorie ziehen.)</span>',
 widget(el,a,ch,lock){const draw=()=>{const f=fig19(a.set);el.innerHTML=f.s+(lock?'':'<div class="wbtns"><button type="button" data-d="-1">− 1</button><button type="button" data-d="1">+ 1</button></div>');const svg=el.querySelector('svg');
   dragOn(svg,lock,([x,y])=>{const v=Math.max(0,Math.min(60,Math.round((300-44-y)/(300-44-16)*60)));if(v!==a.set){a.set=v;ch();draw()}});
   el.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{a.set=Math.max(0,Math.min(60,(a.set||0)+(+b.dataset.d)));ch();draw()})};draw()},
 grade:a=>{const v=a.set;if(v==null)return no('Noch keine Säule gezeichnet.');if(v>=19&&v<=21)return ok('Richtig: 20 Millionen Euro.');if(v===25)return no('25 ist der Prozentsatz. Die Achse zeigt Millionen Euro.');return no('Noch nicht. Wie viel Euro entsprechen 1 %?')},
 hints:['60 % sind 48 Millionen Euro.'],sol:'Säule mit der Höhe 20 (Millionen Euro)',
 expl:'60 % entsprechen 48 Mio. €, also 1 % entspricht 0,8 Mio. €. 25 % sind dann 20 Mio. €. Probe: 15 % ergeben 12, das passt zur zweiten Säule.'}]});

/* 20 */
T1.push({nr:20,title:'Falsche Alarme',items:[{id:'A20',type:'input',gk:'WS 1.3',
 q:'Für eine bestimmte Region wurden die im Jahr 2024 bei der Feuerwehr gemeldeten Alarme erfasst.<br><br>Die erfassten Alarme wurden in echte und in falsche Alarme eingeteilt. Die falschen Alarme wurden weiters in die drei Kategorien A, B und C unterteilt.<br><br>Es gilt:<ul style="margin:6px 0"><li>Von den 735 erfassten Alarmen waren 165 echte Alarme.</li><li>Es wurden 360 falsche Alarme der Kategorie A erfasst.</li><li>Der Anteil der falschen Alarme der Kategorie B an allen falschen Alarmen betrug '+fr(1,19)+'.</li></ul><b>Aufgabenstellung:</b><br>Berechnen Sie den relativen Anteil der falschen Alarme der Kategorie C an allen im Jahr 2024 erfassten Alarmen.',
 fields:[IN('<span class="b6">Anteil =</span>','',140,'relativer Anteil',{ph:'Zahl oder %'})],
 grade:a=>{const v=num((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(inr(v,0.2440,0.2452)||inr(v,24.4,24.52))return ok('Richtig: 12/49 ≈ 24,5 %.');if(inr(v,0.315,0.316)||inr(v,31.5,31.6))return no('Bezug prüfen: gefragt ist der Anteil an allen 735 Alarmen, nicht nur an den falschen.');return no('Noch nicht.')},
 hints:['Wie viele falsche Alarme gibt es insgesamt, wie viele davon sind B?'],
 sol:'((735 – 165) – 360 – '+fr(1,19)+' · (735 – 165)) : 735 = '+fr(180,735)+' = '+fr(12,49)+' = 0,2448…<br>Auch 24,48… % ist richtig.',
 expl:'570 falsche Alarme, davon B: 570 : 19 = 30. C: 570 − 360 − 30 = 180. Anteil an allen: 180 : 735 = 12/49.'}]});

/* 21 */
T1.push({nr:21,title:'Änderung einer Datenliste',items:[{id:'A21',type:'input',gk:'WS 1.4*',
 q:'Eine bestimmte Datenliste besteht aus 20 Werten, die alle voneinander verschieden sind. Das arithmetische Mittel dieser Datenliste beträgt 46.<br><br>Ein Wert der Datenliste wird von 42 auf 48 geändert.<br><br><b>Aufgabenstellung:</b><br>Berechnen Sie das arithmetische Mittel x̄ der geänderten Datenliste.',
 fields:[IN('<span class="b6">x̄ =</span>','',110,'Mittelwert')],
 grade:a=>{const v=num((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(Math.abs(v-46.3)<1e-6)return ok('Richtig: 46,3.');if(v===52)return no('Die 6 verteilt sich auf alle 20 Werte.');return no('Noch nicht.')},
 hints:['Die Summe aller Werte wächst um 6.'],sol:'x̄ = 46,3',expl:'Die Summe steigt um 6, das Mittel also um 6 : 20 = 0,3.'}]});

/* 22 */
T1.push({nr:22,title:'Wahlumfrage',items:[{id:'A22',type:'input',gk:'WS 2.2*',
 q:'Bei einer Wahlumfrage in einer bestimmten Region wird eine große Zahl an nach dem Zufallsprinzip ausgewählten Personen befragt.<br><br>Unter allen befragten Personen haben dabei a Personen eine Antwort gegeben. Die restlichen b Personen verweigerten hingegen die Antwort.<br><br>Für eine weitere Wahlumfrage in dieser Region unter denselben Rahmenbedingungen soll ein Schätzwert p für die Wahrscheinlichkeit, dass eine Person die Antwort verweigert, bestimmt werden.<br><br><b>Aufgabenstellung:</b><br>Stellen Sie mithilfe von a und b eine Formel zur Berechnung von p auf.',
 fields:[IN('<span class="b6">p =</span>','',180,'Formel für p',{text:1,ph:'z. B. a/(a+b)'})],
 grade:a=>{const f=expr((a.v||[])[0],['a','b']);if(!f)return no('Die Formel kann ich nicht lesen. Schreiben Sie z. B. b/(a+b).');const t=[[3,5],[7,2]];if(t.every(([x,y])=>Math.abs(f({a:x,b:y})-y/(x+y))<1e-9))return ok('Richtig: p = b/(a + b).');if(t.every(([x,y])=>Math.abs(f({a:x,b:y})-y/x)<1e-9))return no('Durch alle Befragten dividieren, das sind a + b.');if(t.every(([x,y])=>Math.abs(f({a:x,b:y})-x/(x+y))<1e-9))return no('Das ist der Anteil derer, die geantwortet haben.');return no('Noch nicht.')},
 hints:['Relative Häufigkeit: günstige durch alle.'],sol:'p = '+fr('b','a + b'),expl:'Die relative Häufigkeit der Verweigerungen ist der Schätzwert: b von insgesamt a + b Befragten.'}]});

/* 23 */
T1.push({nr:23,title:'Spielwürfel',items:[{id:'A23',type:'input',gk:'WS 2.3',
 q:'Ein fairer Spielwürfel, dessen Seitenflächen mit den Augenzahlen 1 bis 6 beschriftet sind, wird 3-mal geworfen.<br><br><b>Aufgabenstellung:</b><br>Berechnen Sie die Wahrscheinlichkeit, dass bei diesen 3 Würfen genau 1-mal eine gerade Augenzahl geworfen wird.',
 fields:[IN('<span class="b6">P =</span>','',130,'Wahrscheinlichkeit',{ph:'Zahl oder %'})],
 grade:a=>{const v=num((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(Math.abs(v-0.375)<1e-6||Math.abs(v-37.5)<1e-6)return ok('Richtig: 3/8.');if(Math.abs(v-0.125)<1e-6)return no('Das ist nur eine Reihenfolge. Die gerade Zahl kann beim 1., 2. oder 3. Wurf kommen.');return no('Noch nicht.')},
 hints:['P(gerade) = 1/2. Bei welchem Wurf kann die gerade Zahl kommen?'],
 sol:'3 · '+fr(1,2)+' · ('+fr(1,2)+')² = '+fr(3,8),expl:'Jede Reihenfolge wie gerade, ungerade, ungerade hat die Wahrscheinlichkeit (1/2)³ = 1/8. Es gibt 3 Reihenfolgen, also 3/8. Das ist die Binomialverteilung mit n = 3, p = 1/2, k = 1.'}]});

/* 24 */
function fig24(){const n=40,p=0.44,c=(n,k)=>{let r=1;for(let i=1;i<=k;i++)r=r*(n-k+i)/i;return r},pl=P({W:520,H:200,x0:-1,x1:41,y0:0,y1:0.16,l:44,b:28,t:14});let s='<svg viewBox="0 0 520 200" style="margin:10px auto" role="img" aria-label="Binomialverteilung mit n gleich 40">';
  for(let k=0;k<=40;k++){const pk=c(n,k)*p**k*(1-p)**(n-k);s+='<rect x="'+(pl.sx(k)-5)+'" y="'+pl.sy(pk)+'" width="10" height="'+Math.max(0,pl.sy(0)-pl.sy(pk))+'" fill="#B9BCC2" stroke="#1F2A44" stroke-width=".8"/>';if(k%2===0)s+='<text x="'+pl.sx(k)+'" y="'+(pl.sy(0)+14)+'" font-size="9" text-anchor="middle" fill="#1F2A44">'+k+'</text>'}
  s+='<line x1="'+pl.sx(-1)+'" y1="'+pl.sy(0)+'" x2="'+pl.sx(41)+'" y2="'+pl.sy(0)+'" stroke="#1F2A44" stroke-width="1.3"/><line x1="'+pl.sx(-1)+'" y1="'+pl.sy(0)+'" x2="'+pl.sx(-1)+'" y2="'+pl.sy(0.16)+'" stroke="#1F2A44" stroke-width="1.3"/>';[0.05,0.1,0.15].forEach(v=>s+='<text x="'+(pl.sx(-1)-5)+'" y="'+(pl.sy(v)+4)+'" font-size="10" text-anchor="end" fill="#1F2A44">'+fmt(v)+'</text>');
  return s+'<text x="'+(pl.sx(-1)+6)+'" y="'+(pl.sy(0.16)+10)+'" font-size="11" font-style="italic" fill="#1F2A44">P(X = k)</text><text x="'+pl.sx(40.5)+'" y="'+(pl.sy(0)-6)+'" font-size="11" font-style="italic" fill="#1F2A44">k</text></svg>'}
T1.push({nr:24,title:'Binomialverteilung',items:[{id:'A24',type:'mc',gk:'WS 3.2*',
 q:'Die nachstehende Abbildung zeigt die Wahrscheinlichkeitsverteilung der Zufallsvariablen X. Die Zufallsvariable X ist binomialverteilt mit den Parametern n = 40 und p.'+fig24()+'<b>Aufgabenstellung:</b><br>Kreuzen Sie die beiden zutreffenden Aussagen an.',
 opts:['E(X) = 20','1 – P(X ≤ 17) &lt; 0,5','p &lt; 0,5','P(9 ≤ X ≤ 27) = 1','P(X &gt; 40) = 0'],right:[2,4],
 hints:['Wo liegt das Maximum der Verteilung, verglichen mit 20?','Mehr als 40 Erfolge bei 40 Versuchen?'],
 sol:'p &lt; 0,5<br>P(X &gt; 40) = 0',
 expl:'Die höchsten Säulen liegen bei 17 und 18, also unter 20. Damit ist E(X) = 40 · p &lt; 20 und p &lt; 0,5. Mehr als 40 Erfolge sind unmöglich. 1 − P(X ≤ 17) ist P(X ≥ 18): Das sind die Säulen ab 18, zusammen etwas mehr als die Hälfte. P(9 ≤ X ≤ 27) ist fast 1, aber nicht genau, weil auch die Werte außerhalb eine winzige Wahrscheinlichkeit haben.'}]});

window.T1_2026_05=T1;
window.T_HELP={cv,ok,no,inr,IN,ARW,svgPt,dragOn};
})();
