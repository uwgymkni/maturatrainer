/* Maturatrainer · Probematura Haupttermin 11. Mai 2026
   Aufgaben: SRP Mathematik AHS (BMB). Lösungswege, Erklärungen, Grafiken: OpenMath. */
(function(){
const {fr,sqrt,vec,X,P,num,expr,fmt,anim,fly,RM,LB}=OM;
document.head.insertAdjacentHTML('beforeend','<style>.cv{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;border-left:1.5px solid currentColor;border-right:1.5px solid currentColor;border-radius:9px;padding:0 7px;line-height:1.2;margin:0 3px}.lf{color:var(--ink)}.wbtns{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}.wbtns button{min-height:40px;padding:0 14px;border-radius:9px;border:1.5px solid var(--ink);background:#fff;color:var(--ink);font:500 14px Schibsted Grotesk,sans-serif;cursor:pointer}.formula{font-family:"Schibsted Grotesk",monospace;font-size:15px;margin:8px 0}</style>');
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
 fields:[IN('<span class="b6">sin(α) =</span>','',200,'Term mit sin(β)',{text:1,ph:'mit sin(β)'})],
 grade:a=>{const f=expr((a.v||[])[0],['b'],{'β':'b','beta':'b','Β':'b'});if(!f)return no('Den Term kann ich nicht lesen. Verwenden Sie sin(β).');const t=[2.2,2.6].every(b=>Math.abs(f({b})+Math.sin(b))<1e-6);if(t)return ok('Richtig: sin(α) = −sin(β).');if([2.2,2.6].every(b=>Math.abs(f({b})-Math.sin(b))<1e-6))return no('Das Vorzeichen fehlt. Q liegt unter der x-Achse.');return no('Noch nicht.')},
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
 solFig(d){const pl=P({W:600,H:260,x0:950,x1:1200,y0:0,y1:22000,l:56});d.innerHTML='<svg viewBox="0 0 600 260" role="img" aria-label="Gewinnfunktion mit Grenze 16000">'+pl.axes([1000,1050,1100,1150],[5000,10000,15000,20000],'x in hl','G(x) in €')+'<rect x="'+pl.sx(1050.8)+'" y="'+pl.sy(22000)+'" width="'+(pl.sx(1100)-pl.sx(1050.8))+'" height="'+(pl.sy(0)-pl.sy(22000))+'" fill="rgba(91,211,138,.15)"/><line x1="'+pl.sx(1100)+'" y1="'+pl.sy(0)+'" x2="'+pl.sx(1100)+'" y2="'+pl.sy(22000)+'" stroke="#FF7A59" stroke-dasharray="4 4"/><text x="'+(pl.sx(1100)+6)+'" y="'+(pl.sy(21000))+'" fill="#FF7A59" font-family="Schibsted Grotesk" font-size="11">max. 1100 hl</text><line x1="'+pl.sx(950)+'" y1="'+pl.sy(16000)+'" x2="'+pl.sx(1200)+'" y2="'+pl.sy(16000)+'" stroke="var(--am)" stroke-dasharray="6 4"/><path d="'+pl.path(G7,960,1200)+'" fill="none" stroke="#5CE1E6" stroke-width="3"/><circle cx="'+pl.sx(1050.8)+'" cy="'+pl.sy(16000)+'" r="5" fill="#5BD38A"/><circle cx="'+pl.sx(1162)+'" cy="'+pl.sy(16000)+'" r="5" fill="#8A97AD"/></svg><div class="figcap"><span>grün: Bereich mit mindestens 16 000 €, der zugleich verkaufbar ist</span></div>'}}]});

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
 fields:[IN('<span class="b6">s(t) =</span>','',220,'Term für s(t)',{text:1,ph:'z. B. 4·t^2 – 3·t'})],
 grade:a=>{const f=expr((a.v||[])[0],['t']);if(!f)return no('Den Term kann ich nicht lesen. Verwenden Sie t. Hoch schreiben Sie mit ^.');const v=[0,1,2].map(t=>f({t}));if(v.some(isNaN))return no('Den Term kann ich nicht lesen.');if(Math.abs(v[0])<1e-6&&Math.abs(v[1]-36)<1e-6&&Math.abs(v[2]-78)<1e-6)return ok('Richtig: s(t) = t³ + 35 · t.');if(Math.abs(v[1]-1)<1e-6&&Math.abs(v[2]-8)<1e-6)return no('Fast: Die Anfangsgeschwindigkeit 35 m/s fehlt.');if(Math.abs(v[1]-35-3)<1e-6)return no('Das ist die Geschwindigkeit v(t), noch einmal integrieren.');return no('Noch nicht.')},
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
 solFig(d){const f=x=>0.22*x*x+0.6,pl=P({W:600,H:250,x0:0,x1:4.3,y0:0,y1:5.2,l:36});let n=4;const draw=()=>{let s='<svg viewBox="0 0 600 250" role="img" aria-label="Untersumme unter einer steigenden Funktion">'+pl.axes([1,2,3,4],[1,2,3,4],'x','f(x)');const w=4/n;for(let i=0;i<n;i++)s+='<rect x="'+pl.sx(i*w)+'" y="'+pl.sy(f(i*w))+'" width="'+(pl.sx(w)-pl.sx(0))+'" height="'+(pl.sy(0)-pl.sy(f(i*w)))+'" fill="rgba(255,181,71,.25)" stroke="var(--am)"/>';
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
 fields:[IN('<span class="b6">p =</span>','',180,'Formel für p',{text:1,ph:'mit a und b'})],
 grade:a=>{const f=expr((a.v||[])[0],['a','b']);if(!f)return no('Die Formel kann ich nicht lesen. Verwenden Sie a und b. Nenner gehören in Klammern.');const t=[[3,5],[7,2]];if(t.every(([x,y])=>Math.abs(f({a:x,b:y})-y/(x+y))<1e-9))return ok('Richtig: p = b/(a + b).');if(t.every(([x,y])=>Math.abs(f({a:x,b:y})-y/x)<1e-9))return no('Durch alle Befragten dividieren, das sind a + b.');if(t.every(([x,y])=>Math.abs(f({a:x,b:y})-x/(x+y))<1e-9))return no('Das ist der Anteil derer, die geantwortet haben.');return no('Noch nicht.')},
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
(function(){
const {fr,sqrt,vec,X,P,num,expr,fmt,anim,fly,RM,LB}=OM;
const {cv,ok,no,inr,IN,ARW,dragOn}=T_HELP;
const T2=[];
const ggbView=(lines,line)=>'<div class="ggb"><div class="hd">CAS</div>'+lines.map((l,i)=>'<div class="ln"><div class="n">'+(i+1)+'</div><div class="c">'+(i<line?l[0]+(l[1]?'<div class="out">→ '+l[1]+'</div>':''):i===line?'<span class="typ" data-s="'+l[0].replace(/"/g,'&quot;')+'"></span><span class="caret"></span>':'')+'</div></div>').join('')+'</div>';
function typeIn(el){const t=el.querySelector('.typ');if(!t)return;const s=t.dataset.s;let i=0;const go=()=>{if(!document.body.contains(t))return;t.textContent=s.slice(0,i);if(i++<s.length&&!RM)setTimeout(go,26);else t.textContent=s};go()}
/* CAS-Schritt: Zeilen nacheinander eintippen */
function casStep(lines,notes){return (el,root)=>{let line=0;const draw=()=>{el.innerHTML=ggbView(lines,line);typeIn(el);const n=root.querySelector('.casnote'),b=root.querySelector('.casbtn');if(n)n.innerHTML=notes[Math.min(line,notes.length-1)];if(b){b.disabled=line>=lines.length;b.textContent=line===0?'Eingabe tippen':line>=lines.length?'Fertig':'Nächste Eingabe';b.onclick=()=>{line++;draw()}}};draw()}}
/* Händischer Schritt: Zeilen nacheinander aufdecken */
function handStep(lines){return (el,root)=>{let line=0;const draw=()=>{el.innerHTML='<div style="padding:12px 14px">'+lines.map((l,i)=>'<div class="eqline eq'+(i<=line?' show':'')+'"><span>'+l[0]+'</span><span class="why">'+(l[1]||'')+'</span></div>').join('')+'</div>';const b=root.querySelector('.handbtn');if(b){b.disabled=line>=lines.length-1;b.onclick=()=>{line++;draw()}}const a=root.querySelector('.handall');if(a)a.onclick=()=>{line=lines.length-1;draw()}};draw()}}
const HANDBTNS='<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn pri sm handbtn">Nächste Zeile</button><button class="btn sec sm handall">Alles zeigen</button></div>';
const CASBTN='<p class="casnote"></p><button class="btn pri sm casbtn">Eingabe tippen</button>';

/* ================= 25 Golf ================= */
const h1=x=>-((x-120)**2)/480+30,h1d=x=>-(x-120)/240,h2=x=>-(x**3)/140000+5*x/16,ROOT=Math.sqrt(43750);
const C_OFF=[12,-8,20,-15,5,-3,9,-18,14,-6,-11,7,16,-9,3,-14,10,-4,-2,-6];
T2.push({nr:25,teil:2,title:'Golf',intro:'Beim Golf ist der sogenannte Abschlag der erste Schlag, der auf einer Spielbahn gespielt wird.<br><br>Modellhaft wird angenommen, dass der Golfball den Boden im Abschlagpunkt verlässt und dass die betrachtete Spielbahn eben bzw. waagrecht ist.',items:[
{id:'25a1',label:'a1',type:'lueck',pm:'[0 / ½ / 1 P.]',
 q:'Die Flugbahn eines bestimmten Golfballs nach dem Abschlag wird durch die quadratische Funktion h<sub>1</sub> modelliert.<br>x … waagrechte Entfernung vom Abschlagpunkt in m<br>h<sub>1</sub>(x) … Flughöhe des Golfballs bei der Entfernung x in m<br><br>Der Golfball erreicht an der Stelle x = 120 die größte Flughöhe.<br><br><b>1)</b> Ergänzen Sie die Textlücken im nachstehenden Satz durch Ankreuzen des jeweils zutreffenden Satzteils so, dass eine richtige Aussage entsteht.',
 sentence:'An der Stelle x = 60 gilt {1} und an der Stelle x = 120 gilt {2}.',g1:['h₁′(60) = 0','h₁′(60) &gt; 0','h₁′(60) &lt; 0'],g2:['h₁(120) = 0','h₁′(120) = 0','h₁″(120) = 0'],ans:[1,1],
 hints:['Wo steigt der Ball noch, wo ist er am höchsten?','h₁′ ist die Steigung der Flugbahn. Am höchsten Punkt verläuft die Bahn kurz waagrecht.'],
 sol:'① h₁′(60) &gt; 0 &nbsp;&nbsp; ② h₁′(120) = 0',
 walk:()=>[
 {t:'Situation verstehen',html:'<h3>Was wissen wir?</h3><p>h<sub>1</sub> ist nicht konkret gegeben. Bekannt ist nur: eine Parabel, und bei x = 120 ist der Ball am höchsten. Die Animation zeigt eine mögliche solche Flugbahn.</p><div class="key">Größte Flughöhe bei x = 120 heißt: Der Scheitel liegt bei x = 120.</div><button class="btn sec sm" data-replay>Abschlag wiederholen</button>',
  fig:el=>{const pl=P({W:640,H:300,x0:0,x1:260,y0:0,y1:40});el.innerHTML='<svg viewBox="0 0 640 300" role="img" aria-label="Flugbahn mit Scheitel bei 120">'+pl.axes([40,80,120,160,200,240],[10,20,30],'x in m','h₁(x) in m')+'<path d="'+pl.path(h1,0,240)+'" fill="none" stroke="#2A3650" stroke-width="2" stroke-dasharray="4 5"/><path id="g1t" fill="none" stroke="#5CE1E6" stroke-width="3"/><line x1="'+pl.sx(120)+'" y1="'+pl.sy(30)+'" x2="'+pl.sx(120)+'" y2="'+pl.sy(0)+'" stroke="var(--am)" stroke-dasharray="3 4"/><text x="'+pl.sx(120)+'" y="'+(pl.sy(30)-10)+'" fill="var(--am)" font-family="Schibsted Grotesk" font-size="12" text-anchor="middle">höchster Punkt bei x = 120</text><circle id="g1" r="6" fill="#fff" cx="'+pl.sx(0)+'" cy="'+pl.sy(0)+'"/></svg><div class="figcap"><span>mögliche Flugbahn, h₁ selbst ist nicht gegeben</span></div>';const go=()=>fly(el.querySelector('svg'),pl,h1,0,240,2600,'g1');go();return go}},
 {t:'Was ist h₁′?',html:'<h3>Die Ableitung ist die Steigung</h3><p>h<sub>1</sub>′(x) gibt an, wie steil die Flugbahn an der Stelle x ist. Ziehen Sie am Regler und beobachten Sie die Tangente.</p><label for="tx" class="b6" style="font-size:13px;color:var(--tx3)">Stelle x</label><input type="range" id="tx" min="0" max="240" step="10" value="60"><div class="readout" id="tro"></div>',
  fig:(el,root)=>{const pl=P({W:640,H:300,x0:0,x1:260,y0:0,y1:40});const draw=x=>{const m=h1d(x),y=h1(x),a=Math.max(0,x-45),b=Math.min(260,x+45),col=m>1e-9?'#5BD38A':m<-1e-9?'#FF7A59':'var(--am)';
   el.innerHTML='<svg viewBox="0 0 640 300" role="img" aria-label="Tangente an der Stelle '+x+'">'+pl.axes([40,80,120,160,200,240],[10,20,30],'x in m','h₁(x) in m')+'<path d="'+pl.path(h1,0,240)+'" fill="none" stroke="#5CE1E6" stroke-width="3"/><line x1="'+pl.sx(a)+'" y1="'+pl.sy(y+m*(a-x))+'" x2="'+pl.sx(b)+'" y2="'+pl.sy(y+m*(b-x))+'" stroke="'+col+'" stroke-width="3" stroke-linecap="round"/><circle cx="'+pl.sx(x)+'" cy="'+pl.sy(y)+'" r="7" fill="#fff" stroke="'+col+'" stroke-width="3"/></svg>';
   root.querySelector('#tro').innerHTML='<span>x = '+x+'</span><span style="color:'+col+'">h₁′('+x+') '+(m>1e-9?'&gt; 0, Ball steigt':m<-1e-9?'&lt; 0, Ball sinkt':'= 0, waagrecht')+'</span>'};const r=root.querySelector('#tx');r.oninput=()=>draw(+r.value);draw(60)}},
 {t:'Lücke ①',html:'<h3>An der Stelle x = 60</h3><p>Bei x = 60 ist der Ball noch auf dem Weg nach oben. Die Tangente steigt, die Steigung ist positiv.</p><div class="opt3"><div class="n">h₁′(60) = 0 <small>dann wäre bei 60 schon der höchste Punkt</small></div><div class="y">h₁′(60) &gt; 0 <small>richtig, der Ball steigt</small></div><div class="n">h₁′(60) &lt; 0 <small>dann würde er schon sinken</small></div></div>',
  fig:el=>{const pl=P({W:640,H:300,x0:0,x1:260,y0:0,y1:40}),x=60,m=h1d(x),y=h1(x);el.innerHTML='<svg viewBox="0 0 640 300" role="img" aria-label="Steigende Tangente bei 60">'+pl.axes([40,80,120,160,200,240],[10,20,30],'x in m','h₁(x) in m')+'<path d="'+pl.path(h1,0,240)+'" fill="none" stroke="#5CE1E6" stroke-width="3"/><line x1="'+pl.sx(15)+'" y1="'+pl.sy(y+m*(15-x))+'" x2="'+pl.sx(105)+'" y2="'+pl.sy(y+m*(105-x))+'" stroke="#5BD38A" stroke-width="3"/><circle cx="'+pl.sx(x)+'" cy="'+pl.sy(y)+'" r="7" fill="#fff" stroke="#5BD38A" stroke-width="3"/><text x="'+(pl.sx(x)-10)+'" y="'+(pl.sy(y)-16)+'" fill="#5BD38A" font-family="Schibsted Grotesk" font-size="13" text-anchor="end">steigt</text></svg>'}},
 {t:'Lücke ②',html:'<h3>An der Stelle x = 120</h3><p>Am höchsten Punkt ist die Tangente waagrecht: <b>h₁′(120) = 0</b>.</p><div class="opt3"><div class="n">h₁(120) = 0 <small>Höhe 0 hieße: am Boden</small></div><div class="y">h₁′(120) = 0 <small>richtig, Extremstelle</small></div><div class="n">h₁″(120) = 0 <small>Bei einer Parabel ist h₁″ konstant und hier negativ. Eine Parabel hat keine Wendestelle.</small></div></div><div class="key">NEW: Die Extremstelle von h₁ ist die Nullstelle von h₁′. Unten sieht man es: h₁′ schneidet die x-Achse bei 120.</div>',
  fig:el=>{const pl=P({W:640,H:200,x0:0,x1:260,y0:0,y1:40,b:20}),p2=P({W:640,H:170,x0:0,x1:260,y0:-0.6,y1:0.6,t:10});el.innerHTML='<svg viewBox="0 0 640 200" role="img" aria-label="Waagrechte Tangente am Scheitel">'+pl.axes([40,80,120,160,200,240],[10,20,30],'x','')+'<path d="'+pl.path(h1,0,240)+'" fill="none" stroke="#5CE1E6" stroke-width="3"/><line x1="'+pl.sx(85)+'" y1="'+pl.sy(30)+'" x2="'+pl.sx(155)+'" y2="'+pl.sy(30)+'" stroke="var(--am)" stroke-width="3"/><circle cx="'+pl.sx(120)+'" cy="'+pl.sy(30)+'" r="7" fill="#fff" stroke="var(--am)" stroke-width="3"/><text x="'+(pl.sx(0)+8)+'" y="'+(pl.t+12)+'" fill="#AEB9CC" font-family="Schibsted Grotesk" font-size="12">h₁</text></svg><svg viewBox="0 0 640 170" role="img" aria-label="Ableitung mit Nullstelle bei 120">'+p2.axes([40,80,120,160,200,240],[],'x','')+'<path d="'+p2.path(h1d,0,240,2)+'" fill="none" stroke="#C9D2E0" stroke-width="3"/><circle cx="'+p2.sx(120)+'" cy="'+p2.sy(0)+'" r="7" fill="#fff" stroke="#C9D2E0" stroke-width="3"/><text x="'+(p2.sx(120)+12)+'" y="'+(p2.sy(0)-10)+'" fill="#C9D2E0" font-family="Schibsted Grotesk" font-size="12">h₁′(120) = 0</text><text x="'+(p2.sx(0)+8)+'" y="'+(p2.t+12)+'" fill="#C9D2E0" font-family="Schibsted Grotesk" font-size="12">h₁′</text></svg><div class="figcap"><span>oben h₁, unten h₁′ (eine Gerade, weil h₁ eine Parabel ist)</span></div>'}}]},
{id:'25a2',label:'a2',type:'input',
 q:'Die Flugbahn eines anderen Golfballs nach dem Abschlag wird durch die Funktion h<sub>2</sub> modelliert.<div class="formula">h<sub>2</sub>(x) = −'+fr(1,'140 000')+' · x³ + '+fr(5,16)+' · x</div>x … waagrechte Entfernung vom Abschlagpunkt in m<br>h<sub>2</sub>(x) … Flughöhe des Golfballs bei der Entfernung x in m<br><br><b>2)</b> Berechnen Sie diejenige waagrechte Entfernung vom Abschlagpunkt, in der der Golfball auf dem Boden auftrifft.',
 fields:[IN('<span class="b6">x ≈</span>','<span class="b6">m</span>',140,'Entfernung in m')],
 grade:a=>{const v=num((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(inr(v,208.5,209.7))return ok('Richtig: rund 209 m.');if(Math.abs(v+209.17)<1)return no('Die negative Lösung liegt hinter dem Abschlag.');if(v===0)return no('x = 0 ist der Abschlag selbst.');return no('Das ist nicht die gesuchte Entfernung.')},
 hints:['„Auf dem Boden“ heißt: Höhe 0.','Lösen Sie h₂(x) = 0, etwa mit NLöse. Welche Lösung passt zum Kontext?'],
 sol:'h₂(x) = 0<br>Technologie: x₁ = 209,1… (x₂ = 0, x₃ = −209,1…)<br>Der Golfball trifft nach rund 209 m auf dem Boden auf.',
 walk:()=>[
 {t:'Ansatz',html:'<h3>Auf dem Boden heißt Höhe 0</h3><p>Gesucht ist die Stelle mit Flughöhe null:</p><p class="eq" style="font-size:22px">h<sub>2</sub>(x) = 0</p><button class="btn sec sm" data-replay>Abschlag wiederholen</button>',
  fig:el=>{const pl=P({W:640,H:300,x0:0,x1:240,y0:0,y1:30});el.innerHTML='<svg viewBox="0 0 640 300" role="img" aria-label="Flugbahn h2 bis zum Aufprall">'+pl.axes([40,80,120,160,200],[10,20],'x in m','h₂(x) in m')+'<path d="'+pl.path(h2,0,ROOT)+'" fill="none" stroke="#2A3650" stroke-width="2" stroke-dasharray="4 5"/><path id="g2t" fill="none" stroke="#5CE1E6" stroke-width="3"/><circle id="g2" r="6" fill="#fff" cx="'+pl.sx(0)+'" cy="'+pl.sy(0)+'"/><circle cx="'+pl.sx(ROOT)+'" cy="'+pl.sy(0)+'" r="7" fill="none" stroke="var(--am)" stroke-width="2.5"/><text x="'+pl.sx(ROOT)+'" y="'+(pl.sy(0)+30)+'" fill="var(--am)" font-family="Schibsted Grotesk" font-size="12" text-anchor="middle">Aufprall</text></svg>';const go=()=>fly(el.querySelector('svg'),pl,h2,0,ROOT,2600,'g2');go();return go}},
 {t:'Händisch lösen',html:'<h3>x herausheben</h3><p>Jeder Summand enthält x, also lässt sich x vor die Klammer ziehen.</p>'+HANDBTNS,
  fig:handStep([['h<sub>2</sub>(x) = 0','Ansatz'],['−'+fr(1,'140000')+' · x³ + '+fr(5,16)+' · x = 0','einsetzen'],['x · ( −'+fr(1,'140000')+' · x² + '+fr(5,16)+' ) = 0','x herausheben'],['x₁ = 0 &nbsp; oder &nbsp; −'+fr(1,'140000')+' · x² + '+fr(5,16)+' = 0','ein Faktor ist null'],['x² = '+fr('5 · 140000',16)+' = 43 750','umformen'],['x = ± √43 750 ≈ ± 209,17','Wurzel ziehen']])},
 {t:'Mit GeoGebra',html:'<h3>CAS: exakt oder gerundet</h3>'+CASBTN,
  fig:casStep([['h2(x):=-1/140000 x^3+5/16 x',''],['Löse(h2(x)=0)','{x = -25 √70, x = 0, x = 25 √70}'],['NLöse(h2(x)=0)','{x = -209.17, x = 0, x = 209.17}']],['Zuerst die Funktion definieren. := heißt „wird definiert als“, der Dezimalpunkt ist ein Punkt.','Löse liefert exakte Werte. 25 · √70 ist eine Wurzel, keine Dezimalzahl.','NLöse oder der ≈-Knopf liefern Dezimalzahlen.','Fertig: −209,17, 0 und 209,17.'])},
 {t:'Deuten',html:'<h3>Drei Lösungen, eine Antwort</h3><div class="opt3"><div class="n">x ≈ −209,17 <small>hinter dem Abschlag</small></div><div class="n">x = 0 <small>der Abschlag selbst</small></div><div class="y">x ≈ 209,17 <small>der Aufprall</small></div></div><div class="key">Der Golfball trifft nach rund 209 m auf dem Boden auf.</div>',
  fig:el=>{const pl=P({W:640,H:300,x0:-260,x1:260,y0:-32,y1:32,l:30});el.innerHTML='<svg viewBox="0 0 640 300" role="img" aria-label="Ganzer Graph von h2">'+pl.axes([-200,-100,100,200],[-20,-10,10,20],'x','h₂')+'<rect x="'+pl.sx(0)+'" y="16" width="'+(pl.sx(ROOT)-pl.sx(0))+'" height="250" fill="rgba(92,225,230,.08)"/><path d="'+pl.path(h2,-255,0,100)+'" fill="none" stroke="#33405A" stroke-width="2" stroke-dasharray="4 5"/><path d="'+pl.path(h2,ROOT,255,40)+'" fill="none" stroke="#33405A" stroke-width="2" stroke-dasharray="4 5"/><path d="'+pl.path(h2,0,ROOT,120)+'" fill="none" stroke="#5CE1E6" stroke-width="3"/>'+[[-ROOT,'#FF7A59'],[0,'#AEB9CC'],[ROOT,'#5BD38A']].map(p=>'<circle cx="'+pl.sx(p[0])+'" cy="'+pl.sy(0)+'" r="7" fill="'+p[1]+'"/>').join('')+'<text x="'+pl.sx(ROOT/2)+'" y="40" fill="#5CE1E6" font-family="Schibsted Grotesk" font-size="12" text-anchor="middle">sinnvoller Bereich</text></svg>'}}]},
{id:'25b1',label:'b1',type:'input',
 q:'Beim Abschlag besteht ein Zusammenhang zwischen der Schlägerkopfgeschwindigkeit (Geschwindigkeit, mit der der Golfball vom Schläger getroffen wird) und der Ballgeschwindigkeit (Geschwindigkeit, mit der der Golfball den Abschlagpunkt verlässt).<br><br>Dieser Zusammenhang kann modellhaft als direkt proportional angenommen und durch die Funktion b beschrieben werden.<br>v … Schlägerkopfgeschwindigkeit in m/s<br>b(v) … Ballgeschwindigkeit bei der Schlägerkopfgeschwindigkeit v in m/s<br><br>Bei einem bestimmten Abschlag beträgt die Schlägerkopfgeschwindigkeit 45 m/s und die Ballgeschwindigkeit 65 m/s.<br><br><b>1)</b> Stellen Sie eine Funktionsgleichung von b auf.',
 fields:[IN('<span class="b6">b(v) =</span>','',220,'Term für b(v)',{text:1,ph:'mit v'})],
 grade:a=>{const f=expr((a.v||[])[0],['v']);if(!f)return no('Den Term kann ich nicht lesen. Verwenden Sie v.');const r=[0,45,90].map(v=>f({v}));if(r.some(isNaN))return no('Den Term kann ich nicht lesen.');if(Math.abs(r[0])>1e-9)return no('Für v = 0 kommt nicht 0 heraus. Direkt proportional heißt: kein Summand.');if(Math.abs(r[1]-65)<=0.5&&Math.abs(r[2]-130)<=1)return ok('Richtig: b(v) = 13/9 · v.');if(Math.abs(r[1]-31.15)<1)return no('Kehrwert erwischt: 45/65 statt 65/45.');return no('Bei v = 45 muss 65 herauskommen.')},
 hints:['Direkt proportional: b(v) = k · v.','Setzen Sie v = 45 und b(v) = 65 ein.'],
 sol:'b(v) = '+fr(65,45)+' · v &nbsp;(= '+fr(13,9)+' · v = 1,4̇ · v)',
 walk:()=>[
 {t:'Direkt proportional',html:'<h3>Gerade durch den Ursprung</h3><p>Doppelte Schlägerkopfgeschwindigkeit, doppelte Ballgeschwindigkeit. Das Verhältnis b(v) : v bleibt gleich.</p><div class="key">b(v) = k · v, ohne Summand</div><label for="bv" class="b6" style="font-size:13px;color:var(--tx3)">v</label><input type="range" id="bv" min="0" max="60" step="5" value="45"><div class="readout" id="bro"></div>',
  fig:(el,root)=>{const pl=P({W:640,H:320,x0:0,x1:62,y0:0,y1:92}),k=13/9;const draw=v=>{el.innerHTML='<svg viewBox="0 0 640 320" role="img" aria-label="Gerade durch den Ursprung">'+pl.axes([10,20,30,40,50,60],[20,40,60,80],'v in m/s','b(v) in m/s')+'<line x1="'+pl.sx(0)+'" y1="'+pl.sy(0)+'" x2="'+pl.sx(62)+'" y2="'+pl.sy(62*k)+'" stroke="#5CE1E6" stroke-width="3"/><line x1="'+pl.sx(v)+'" y1="'+pl.sy(0)+'" x2="'+pl.sx(v)+'" y2="'+pl.sy(v*k)+'" stroke="var(--am)" stroke-dasharray="3 4"/><circle cx="'+pl.sx(v)+'" cy="'+pl.sy(v*k)+'" r="7" fill="#fff" stroke="var(--am)" stroke-width="3"/><circle cx="'+pl.sx(45)+'" cy="'+pl.sy(65)+'" r="5" fill="#5BD38A"/><text x="'+(pl.sx(45)+10)+'" y="'+(pl.sy(65)+18)+'" fill="#5BD38A" font-family="Schibsted Grotesk" font-size="12">(45 | 65)</text></svg>';root.querySelector('#bro').innerHTML='<span>v = '+v+'</span><span>b(v) ≈ '+fmt(Math.round(v*k*10)/10)+'</span><span style="color:var(--cyan)">b : v '+(v?'≈ 1,444':'–')+'</span>'};const r=root.querySelector('#bv');r.oninput=()=>draw(+r.value);draw(45)}},
 {t:'k bestimmen',html:'<h3>k aus einem Wertepaar</h3><div class="eq" style="display:flex;flex-direction:column;gap:10px"><span>65 = k · 45</span><span>k = '+fr(65,45)+' = '+fr(13,9)+' ≈ 1,44</span></div><div class="key">b(v) = '+fr(13,9)+' · v</div><details class="trivia"><summary>Gut zu wissen: der Smash-Faktor</summary><p>Golferinnen und Golfer nennen dieses Verhältnis Ballgeschwindigkeit zu Schlägerkopfgeschwindigkeit den Smash-Faktor. Gute Driver-Schläge liegen um 1,45 bis 1,5.</p></details>',
  fig:el=>{const pl=P({W:640,H:320,x0:0,x1:62,y0:0,y1:92});el.innerHTML='<svg viewBox="0 0 640 320" role="img" aria-label="Steigungsdreieck">'+pl.axes([10,20,30,40,50,60],[20,40,60,80],'v in m/s','b(v) in m/s')+'<line x1="'+pl.sx(0)+'" y1="'+pl.sy(0)+'" x2="'+pl.sx(62)+'" y2="'+pl.sy(62*13/9)+'" stroke="#5CE1E6" stroke-width="3"/><path d="M'+pl.sx(0)+' '+pl.sy(0)+' H'+pl.sx(45)+' V'+pl.sy(65)+'" fill="rgba(255,181,71,.12)" stroke="var(--am)" stroke-width="2"/><text x="'+pl.sx(22.5)+'" y="'+(pl.sy(0)-8)+'" fill="var(--am)" font-family="Schibsted Grotesk" font-size="13" text-anchor="middle">45</text><text x="'+(pl.sx(45)+8)+'" y="'+pl.sy(32.5)+'" fill="var(--am)" font-family="Schibsted Grotesk" font-size="13">65</text></svg>'}},
 {t:'Typische Fallen',html:'<h3>Zwei häufige Fehler</h3><div class="opt3"><div class="n">b(v) = v + 20 <small>Differenz statt Verhältnis, nicht proportional</small></div><div class="n">b(v) = '+fr(45,65)+' · v <small>Kehrwert</small></div><div class="y">b(v) = '+fr(13,9)+' · v <small>Probe: 13/9 · 45 = 65</small></div></div>',
  fig:el=>{const pl=P({W:640,H:320,x0:0,x1:62,y0:0,y1:92});el.innerHTML='<svg viewBox="0 0 640 320" role="img" aria-label="Vergleich der Modelle">'+pl.axes([10,20,30,40,50,60],[20,40,60,80],'v','b(v)')+'<line x1="'+pl.sx(0)+'" y1="'+pl.sy(20)+'" x2="'+pl.sx(62)+'" y2="'+pl.sy(82)+'" stroke="#FF7A59" stroke-width="2" stroke-dasharray="5 5"/><line x1="'+pl.sx(0)+'" y1="'+pl.sy(0)+'" x2="'+pl.sx(62)+'" y2="'+pl.sy(62*45/65)+'" stroke="#FF7A59" stroke-width="2" stroke-dasharray="2 4"/><line x1="'+pl.sx(0)+'" y1="'+pl.sy(0)+'" x2="'+pl.sx(62)+'" y2="'+pl.sy(62*13/9)+'" stroke="#5BD38A" stroke-width="3"/><circle cx="'+pl.sx(45)+'" cy="'+pl.sy(65)+'" r="6" fill="#5BD38A"/></svg>'}}]},
{id:'25c1',label:'c1',type:'input',
 q:'Die Schlagweite gibt die waagrechte Entfernung vom Abschlagpunkt bis zu demjenigen Punkt an, auf dem der Golfball zum Liegen kommt.<br><br>Bei 20 Abschlägen erzielt John die Schlagweiten L<sub>1</sub>, L<sub>2</sub>, …, L<sub>20</sub>. Das arithmetische Mittel dieser 20 Schlagweiten wird mit '+LB+' bezeichnet.<br>Für die beim 21. Abschlag erzielte Schlagweite L<sub>21</sub> gilt: L<sub>21</sub> = '+LB+' + d mit d &gt; 0.<br>Das arithmetische Mittel dieser 21 Schlagweiten wird mit '+LB+'<sub>neu</sub> bezeichnet.<br><br><b>1)</b> Tragen Sie die in der nachstehenden Gleichung fehlende Zahl ein.',
 fields:[IN('<span class="b6">'+LB+'<sub>neu</sub> = '+LB+' +</span>','<span class="b6">· d</span>',110,'fehlende Zahl')],
 grade:a=>{const v=num((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(Math.abs(v-1/21)<0.0006)return ok('Richtig: 1/21.');if(Math.abs(v-1/20)<0.0006)return no('Nach dem 21. Abschlag sind es 21 Werte.');return no('Noch nicht.')},
 hints:['Summe der ersten 20 Weiten: 20 · L̄.','Neue Summe: 20 · L̄ + (L̄ + d), durch 21.'],sol:LB+'<sub>neu</sub> = '+LB+' + '+fr(1,21)+' · d',
 walk:()=>[
 {t:'Bild dazu',html:'<h3>20 Schlagweiten und ihr Mittel</h3><p>Die Balken zeigen 20 erfundene Schlagweiten mit Mittel 230 m. Der 21. Schlag ist um d weiter.</p><label for="cd" class="b6" style="font-size:13px;color:var(--tx3)">Überschuss d</label><input type="range" id="cd" min="0" max="126" step="21" value="63"><div class="readout" id="cro"></div><button class="btn pri sm" id="cdist" style="margin-top:12px">Überschuss gerecht verteilen</button>',
  fig:(el,root)=>{const pl=P({W:640,H:320,x0:0,x1:21,y0:150,y1:380,l:44});let d=63,k=0,stop=null;const draw=()=>{const bw=(pl.sx(1)-pl.sx(0))*0.7,Lb=230,ln=Lb+d/21*k;let s='<svg viewBox="0 0 640 320" role="img" aria-label="21 Balken mit Mittelwert">'+pl.axes([],[200,250,300,350],'','Weite in m');
   for(let i=0;i<21;i++){const v=i<20?Lb+C_OFF[i]:Lb,x=pl.sx(i+0.15);s+='<rect x="'+x+'" y="'+pl.sy(v)+'" width="'+bw+'" height="'+(pl.sy(150)-pl.sy(v))+'" fill="'+(i<20?'#1F2A44':'#2A3650')+'" rx="3"/>';if(k>0)s+='<rect x="'+x+'" y="'+pl.sy(v+d/21*k)+'" width="'+bw+'" height="'+(pl.sy(v)-pl.sy(v+d/21*k))+'" fill="var(--am)"/>'}
   const x21=pl.sx(20.15);if(d>0)s+='<rect x="'+x21+'" y="'+pl.sy(Lb+d*(1-k))+'" width="'+bw+'" height="'+(pl.sy(Lb)-pl.sy(Lb+d*(1-k)))+'" fill="var(--am)"/>';
   s+='<line x1="44" y1="'+pl.sy(Lb)+'" x2="624" y2="'+pl.sy(Lb)+'" stroke="#5CE1E6" stroke-width="2" stroke-dasharray="6 5"/>';if(k>0)s+='<line x1="44" y1="'+pl.sy(ln)+'" x2="624" y2="'+pl.sy(ln)+'" stroke="#5BD38A" stroke-width="2.5"/>';el.innerHTML=s+'</svg>';
   root.querySelector('#cro').innerHTML='<span>d = '+d+' m</span><span style="color:var(--green)">L̄neu = '+fmt(230+d/21,1)+' m</span><span style="color:var(--amber)">jeder Wert bekommt d/21 = '+fmt(d/21,1)+' m</span>'};
   const r=root.querySelector('#cd');r.oninput=()=>{d=+r.value;k=0;draw()};root.querySelector('#cdist').onclick=()=>{if(stop)stop();stop=anim(1200,kk=>{k=kk;draw()})};draw()}},
 {t:'Rechnung',html:'<h3>Von der Summe zum Mittel</h3><div class="eq" style="display:flex;flex-direction:column;gap:12px"><span>L₁ + … + L₂₀ = 20 · '+LB+'</span><span>L₁ + … + L₂₁ = 21 · '+LB+' + d</span><span>'+LB+'<sub>neu</sub> = '+fr('21 · '+LB+' + d',21)+' = '+LB+' + '+fr(1,21)+' · d</span></div><div class="key">Die fehlende Zahl ist 1/21.</div>',
  fig:el=>{el.innerHTML='<div style="padding:24px 18px" class="eq"><div style="font-size:15px;color:var(--tx3);font-family:Schibsted Grotesk">Probe mit den Zahlen aus dem Bild</div><div style="margin-top:12px">L̄ = 230, d = 63</div><div>L̄neu = (21 · 230 + 63) : 21 = 233</div><div style="margin-top:8px;color:var(--green)">230 + 63 : 21 = 233 ✓</div></div>'}}]}
]});

/* ================= 26 Blobbing ================= */
const hB=x=>-0.448*x*x+9.408*x-44.192;
function blobScene(pl,light,opt){opt=opt||{};const ink=light?'#1F2A44':'#AEB9CC';let s='';
  s+='<rect x="'+pl.sx(-2.2)+'" y="'+pl.sy(8.9)+'" width="'+(pl.sx(0)-pl.sx(-2.2))+'" height="'+(pl.sy(0)-pl.sy(8.9))+'" fill="none" stroke="'+ink+'" stroke-width="1.6"/><text transform="translate('+(pl.sx(-1.1)+4)+' '+pl.sy(4.4)+') rotate(-90)" font-size="11" fill="'+ink+'" text-anchor="middle">Sprungturm</text>';
  s+='<path d="M'+pl.sx(0)+' '+pl.sy(0)+' Q'+pl.sx(4.2)+' '+pl.sy(5.2)+' '+pl.sx(8.4)+' '+pl.sy(0)+' Z" fill="'+(light?'#B9BCC2':'#22304A')+'" stroke="'+ink+'"/><text x="'+pl.sx(4.2)+'" y="'+pl.sy(0.9)+'" font-size="11" fill="'+ink+'" text-anchor="middle">Luftkissen</text>';
  s+='<line x1="'+pl.sx(-3)+'" y1="'+pl.sy(0)+'" x2="'+pl.sx(16)+'" y2="'+pl.sy(0)+'" stroke="'+ink+'" stroke-width="1.6"/><text x="'+pl.sx(15.8)+'" y="'+(pl.sy(0)+16)+'" font-size="11" fill="'+ink+'" text-anchor="end">Wasseroberfläche</text>';
  if(!opt.noH)s+='<path d="'+pl.path(hB,8,13.907,60)+'" fill="none" stroke="'+(light?'#1F2A44':'#5CE1E6')+'" stroke-width="2.2"/>';
  s+='<circle cx="'+pl.sx(0.5)+'" cy="'+pl.sy(8)+'" r="4" fill="'+(light?'#1F2A44':'var(--am)')+'"/><text x="'+(pl.sx(0.5)+6)+'" y="'+(pl.sy(8)-8)+'" font-size="12" font-style="italic" fill="'+ink+'">J</text><circle cx="'+pl.sx(8)+'" cy="'+pl.sy(2.4)+'" r="4" fill="'+(light?'#1F2A44':'var(--am)')+'"/><text x="'+(pl.sx(8)-14)+'" y="'+(pl.sy(2.4)+4)+'" font-size="12" font-style="italic" fill="'+ink+'">B</text>';
  return s}
function figBlobQ(){const pl=P({W:520,H:290,x0:-3,x1:16,y0:-0.6,y1:10,l:8,r:8,t:12,b:18});let s='<svg viewBox="0 0 520 290" style="max-width:480px;margin:10px auto" role="img" aria-label="Blobbing: Sprungturm, Luftkissen, Flugbahn">'+blobScene(pl,true);
  s+='<line x1="'+pl.sx(0)+'" y1="'+pl.sy(0)+'" x2="'+pl.sx(0)+'" y2="'+pl.sy(9.8)+'" stroke="#1F2A44" stroke-width="1.4"/><text x="'+(pl.sx(0)+5)+'" y="'+(pl.sy(9.8)+10)+'" font-size="11" font-style="italic" fill="#1F2A44">h(x) in m</text><text x="'+(pl.sx(0)-10)+'" y="'+(pl.sy(0)+14)+'" font-size="11" font-style="italic" fill="#1F2A44">O</text><text x="'+pl.sx(15.6)+'" y="'+(pl.sy(0)-6)+'" font-size="11" font-style="italic" fill="#1F2A44" text-anchor="end">x in m</text>';
  s+='<line x1="'+pl.sx(0.5)+'" y1="'+pl.sy(8)+'" x2="'+pl.sx(6)+'" y2="'+pl.sy(8)+'" stroke="#1F2A44"/><line x1="'+pl.sx(0.5)+'" y1="'+pl.sy(8)+'" x2="'+pl.sx(8)+'" y2="'+pl.sy(2.4)+'" stroke="#1F2A44"/><text x="'+(pl.sx(2.6))+'" y="'+(pl.sy(7.3))+'" font-size="12" font-style="italic" fill="#1F2A44">α</text><text x="'+pl.sx(11.5)+'" y="'+pl.sy(5.6)+'" font-size="12" font-style="italic" fill="#1F2A44">h</text>';
  return s+'</svg>'}
const H26={"h'":'2*a*@+b',h:'a*@^2+b*@+c'},E26=['64a+8b+c=2.4','110.25a+10.5b+c=5.2','21a+b=0'].map(e=>PK.linEq(e,{},['a','b','c']));
T2.push({nr:26,teil:2,title:'Blobbing',intro:'Blobbing ist eine Wassersportart.<br><br>Eine Person (der Blobber) sitzt dabei auf einem im Wasser treibenden Luftkissen. Eine weitere Person (der Jumper) springt von einem Sprungturm aus auf das Luftkissen und schleudert dadurch den Blobber in die Luft, bevor dieser im Wasser landet.',items:[
{id:'26a1',label:'a1',type:'input',
 q:'In der nachstehenden (nicht maßstabgetreuen) Abbildung wird eine Situation beim Blobbing modelliert.'+figBlobQ()+'Unmittelbar vor dem Absprung befindet sich der Jumper im Punkt J = (0,5 | 8) und der Blobber im Punkt B = (8 | 2,4). Der Jumper sieht den Blobber unter dem Tiefenwinkel α.<br><br><b>1)</b> Berechnen Sie α.',
 fields:[IN('<span class="b6">α ≈</span>','<span class="b6">°</span>',120,'Winkel in Grad')],
 grade:a=>{const v=num((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(inr(v,36.6,36.9))return ok('Richtig: α ≈ 36,74°.');if(inr(v,53.1,53.4))return no('Das ist der Winkel zur Senkrechten. Der Tiefenwinkel wird von der Waagrechten aus gemessen.');if(inr(v,0.63,0.65))return no('Das ist das Bogenmaß. Den Rechner auf Grad (DEG) umstellen.');return no('Noch nicht.')},
 hints:['Zeichnen Sie das rechtwinklige Dreieck mit J, B und dem Punkt (8 | 8).','tan(α) = Gegenkathete : Ankathete.'],
 sol:'tan(α) = '+fr('8 – 2,4','8 – 0,5')+' = '+fr('5,6','7,5')+'<br>α = 36,74…°',
 walk:()=>{const pl=P({W:640,H:330,x0:-3,x1:16,y0:-0.6,y1:10,l:10,r:10,t:12,b:20});const base=()=>blobScene(pl,false);return [
 {t:'Tiefenwinkel',html:'<h3>Von der Waagrechten nach unten</h3><p>Der Tiefenwinkel liegt zwischen der Waagrechten durch das Auge und der Blickrichtung nach unten zum Objekt.</p><button class="btn sec sm" data-replay>Blick nochmal schwenken</button>',
  fig:el=>{const al=Math.atan(5.6/7.5);const draw=k=>{const a=al*k,L=7.5/Math.cos(al),x2=0.5+L*Math.cos(a),y2=8-L*Math.sin(a);el.innerHTML='<svg viewBox="0 0 640 330" role="img" aria-label="Blickrichtung von J zu B">'+base()+'<line x1="'+pl.sx(0.5)+'" y1="'+pl.sy(8)+'" x2="'+pl.sx(9)+'" y2="'+pl.sy(8)+'" stroke="#8A97AD" stroke-dasharray="5 4"/><line x1="'+pl.sx(0.5)+'" y1="'+pl.sy(8)+'" x2="'+pl.sx(x2)+'" y2="'+pl.sy(y2)+'" stroke="var(--am)" stroke-width="2.5"/><path d="M'+pl.sx(0.5+2.2)+' '+pl.sy(8)+' A '+(pl.sx(2.7)-pl.sx(0.5))+' '+(pl.sx(2.7)-pl.sx(0.5))+' 0 0 1 '+pl.sx(0.5+2.2*Math.cos(a))+' '+(pl.sy(8)+(pl.sx(2.7)-pl.sx(0.5))*Math.sin(a))+'" fill="none" stroke="#C9D2E0" stroke-width="2.5"/><text x="'+pl.sx(3.2)+'" y="'+pl.sy(7.2)+'" fill="#C9D2E0" font-family="Schibsted Grotesk" font-size="14">α</text></svg>'};const go=()=>anim(1600,draw);go();return go}},
 {t:'Dreieck',html:'<h3>Ein rechtwinkliges Dreieck</h3><p>Waagrecht von J bis über B: 8 − 0,5 = 7,5 m. Senkrecht von dort bis B: 8 − 2,4 = 5,6 m.</p><div class="key">Ankathete 7,5 m, Gegenkathete 5,6 m</div>',
  fig:el=>{el.innerHTML='<svg viewBox="0 0 640 330" role="img" aria-label="Rechtwinkliges Dreieck J, (8|8), B">'+base()+'<path d="M'+pl.sx(0.5)+' '+pl.sy(8)+' L'+pl.sx(8)+' '+pl.sy(8)+' L'+pl.sx(8)+' '+pl.sy(2.4)+' Z" fill="rgba(255,181,71,.15)" stroke="var(--am)" stroke-width="2"/><rect x="'+(pl.sx(8)-12)+'" y="'+pl.sy(8)+'" width="12" height="12" fill="none" stroke="var(--am)"/><text x="'+pl.sx(4.25)+'" y="'+(pl.sy(8)-8)+'" fill="var(--am)" font-family="Schibsted Grotesk" font-size="13" text-anchor="middle">7,5</text><text x="'+(pl.sx(8)+8)+'" y="'+pl.sy(5.2)+'" fill="var(--am)" font-family="Schibsted Grotesk" font-size="13">5,6</text><text x="'+pl.sx(2.8)+'" y="'+pl.sy(7.3)+'" fill="#C9D2E0" font-family="Schibsted Grotesk" font-size="14">α</text></svg>'}},
 {t:'Rechnen',html:'<h3>tan, dann tan⁻¹</h3><div class="eq" style="display:flex;flex-direction:column;gap:10px"><span>tan(α) = '+fr('5,6','7,5')+' = 0,746…</span><span>α = tan⁻¹(0,746…) ≈ 36,74°</span></div><p style="margin-top:14px">Am Taschenrechner im Grad-Modus (DEG). In GeoGebra liefert atand direkt Grad.</p>'+CASBTN+'<div class="opt3" style="margin-top:14px"><div class="n">53,26° <small>Winkel zur Senkrechten, nicht gefragt</small></div><div class="n">0,64 <small>Bogenmaß statt Grad</small></div></div>',
  fig:casStep([['atand(5.6/7.5)','36.75°']],['atand ist der Arcustangens in Grad.','GeoGebra rundet auf zwei Stellen: 36,74…° bzw. angezeigt 36,75°.'])}]}},
{id:'26a2',label:'a2',pm:'[0 / ½ / 1 P.]',
 q:'Die Funktion h mit h(x) = a · x² + b · x + c mit a, b, c ∈ ℝ und a ≠ 0 beschreibt modellhaft die Flugbahn des Blobbers vom Wegschleudern bis zum Auftreffen auf die Wasseroberfläche.<br>x … waagrechte Entfernung des Blobbers vom Sprungturm in m<br>h(x) … Höhe des Blobbers über der Wasseroberfläche an der Stelle x in m<br><br>Die maximale Höhe des Blobbers entspricht 65 % der Absprunghöhe des Jumpers und wird in einer waagrechten Entfernung von 10,5 m vom Sprungturm erreicht.<br><br><b>2)</b> Erstellen Sie ein Gleichungssystem, mit dem die Koeffizienten a, b und c der Funktion h berechnet werden können.<p style="opacity:.75;font-size:14px">Eine Gleichung pro Zeile, zum Beispiel h(8) = 2,4 oder 64a + 8b + c = 2,4.</p>',
 widget(el,a,ch,lock){el.innerHTML='<textarea class="inp" style="min-height:120px;font-family:\'Schibsted Grotesk\',monospace" aria-label="Gleichungssystem, eine Gleichung pro Zeile"'+(lock?' disabled':'')+' placeholder="I: …&#10;II: …&#10;III: …" autocapitalize="off" spellcheck="false"></textarea><div class="pv" id="pv26a2"></div>';const ta=el.querySelector('textarea');ta.value=a.text||'';
   const pv=el.querySelector('#pv26a2'),up=()=>{const L=String(a.text||'').split(/\n|;/).map(x=>x.trim()).filter(Boolean);pv.innerHTML=L.length?L.map((l,k)=>'<div><span class="lb">'+['I','II','III','IV','V'][k]+'</span>'+(PK.linEq(l,H26,['a','b','c'])?'lesbar':'<span style="color:#B4321B">nicht lesbar: genau ein Gleichheitszeichen, Unbekannte a, b, c</span>')+'</div>').join(''):''};
   ta.oninput=()=>{a.text=ta.value;a.set=a.text.trim()?1:null;ch();up()};up();if(!lock)el.appendChild(PK.symBar(el))},
 grade:a=>{const L=String(a.text||'').split(/\n|;/).map(x=>x.trim()).filter(Boolean);if(!L.length)return no('Noch keine Gleichung eingetragen.');const V=L.map(l=>PK.linEq(l,H26,['a','b','c']));
   const bad=V.findIndex(v=>!v);if(bad>=0)return no('Zeile '+(bad+1)+' kann ich nicht lesen. Pro Zeile eine Gleichung mit genau einem Gleichheitszeichen.');
   const has=E=>V.some(v=>PK.sameEq(v,E)),extra=V.filter(v=>!E26.some(E=>PK.sameEq(v,E)));let p=(has(E26[0])&&has(E26[1])?.5:0)+(has(E26[2])?.5:0);
   if(V.some(v=>PK.sameEq(v,PK.linEq('h(10.5)=8',H26,['a','b','c']))))return [has(E26[2])?.5:0,'Bei x = 10,5 ist der Blobber auf 65 % von 8 m, also 5,2 m.'];
   if(extra.length&&p>0)return [0,'Eine Gleichung passt nicht zum Sachverhalt. Ein System mit einer falschen Gleichung zählt laut Korrekturheft nicht.'];
   return [p,p===1?'Richtig: I, II und III.':p===.5?(has(E26[2])?'Die Ableitungsbedingung stimmt. Welche zwei Punkte liegen sicher auf der Flugbahn?':'Die beiden Punkte stimmen. Was gilt am höchsten Punkt für die Steigung?'):'Noch nicht. Der Jumper J liegt nicht auf der Flugbahn des Blobbers.']},
 hints:['Die Flugbahn beginnt bei B.','Höchster Punkt: Höhe 0,65 · 8 bei x = 10,5, und dort ist die Tangente waagrecht.'],
 sol:'I: h(8) = 2,4<br>II: h(10,5) = 8 · 0,65 (= 5,2)<br>III: h′(10,5) = 0<br>oder ausgeschrieben:<br>I: a · 8² + b · 8 + c = 2,4<br>II: a · 10,5² + b · 10,5 + c = 5,2<br>III: 2 · a · 10,5 + b = 0',
 walk:()=>{const pl=P({W:640,H:330,x0:-3,x1:16,y0:-0.6,y1:10,l:10,r:10,t:12,b:20});return [
 {t:'Bedingungen finden',html:'<h3>Drei Informationen, drei Gleichungen</h3><p>Tippen Sie auf „Nächste Bedingung“.</p><div id="bcond"></div><button class="btn pri sm" id="bnext">Nächste Bedingung</button>',
  fig:(el,root)=>{let n=0;const C=['<b>I</b> Die Flugbahn beginnt bei B: h(8) = 2,4','<b>II</b> Höchster Punkt: 65 % von 8 m sind 5,2 m, bei x = 10,5: h(10,5) = 5,2','<b>III</b> Am höchsten Punkt ist die Tangente waagrecht: h′(10,5) = 0'];
   const draw=()=>{let s='<svg viewBox="0 0 640 330" role="img" aria-label="Bedingungen für die Flugbahn">'+blobScene(pl,false,{noH:n<3});if(n>=3)s+='';
    if(n>=1)s+='<circle cx="'+pl.sx(8)+'" cy="'+pl.sy(2.4)+'" r="10" fill="none" stroke="#5BD38A" stroke-width="2.5"/><text x="'+(pl.sx(8)+14)+'" y="'+(pl.sy(2.4)+18)+'" fill="#5BD38A" font-family="Schibsted Grotesk" font-size="12">I</text>';
    if(n>=2)s+='<line x1="'+pl.sx(0.5)+'" y1="'+pl.sy(5.2)+'" x2="'+pl.sx(10.5)+'" y2="'+pl.sy(5.2)+'" stroke="#8A97AD" stroke-dasharray="3 4"/><circle cx="'+pl.sx(10.5)+'" cy="'+pl.sy(5.2)+'" r="6" fill="var(--am)"/><text x="'+(pl.sx(10.5)+10)+'" y="'+(pl.sy(5.2)-10)+'" fill="var(--am)" font-family="Schibsted Grotesk" font-size="12">II (10,5 | 5,2)</text>';
    if(n>=3)s+='<line x1="'+pl.sx(9)+'" y1="'+pl.sy(5.2)+'" x2="'+pl.sx(12)+'" y2="'+pl.sy(5.2)+'" stroke="#C9D2E0" stroke-width="3"/><text x="'+pl.sx(12.2)+'" y="'+(pl.sy(5.2)+4)+'" fill="#C9D2E0" font-family="Schibsted Grotesk" font-size="12">III</text>';
    el.innerHTML=s+'</svg>';root.querySelector('#bcond').innerHTML=C.slice(0,n).map(c=>'<p style="color:var(--tx)">'+c+'</p>').join('');const b=root.querySelector('#bnext');b.disabled=n>=3;b.onclick=()=>{n++;draw()}};draw()}},
 {t:'Ausgeschrieben lösen',html:'<h3>Einsetzen und lösen lassen</h3><div class="eq" style="font-size:15px;display:flex;flex-direction:column;gap:6px"><span>I: 64a + 8b + c = 2,4</span><span>II: 110,25a + 10,5b + c = 5,2</span><span>III: 21a + b = 0</span></div><p style="margin-top:10px">Lösen ist hier gar nicht verlangt. Für Teilaufgabe a3 braucht man es aber.</p>'+CASBTN,
  fig:casStep([['Löse({64a+8b+c=2.4, 110.25a+10.5b+c=5.2, 21a+b=0},{a,b,c})','{{a = -56/125, b = 1176/125, c = -5524/125}}'],['NLöse({64a+8b+c=2.4, 110.25a+10.5b+c=5.2, 21a+b=0},{a,b,c})','{a = -0.448, b = 9.408, c = -44.192}']],['Gleichungen in geschwungenen Klammern, getrennt durch Beistriche, dann die Unbekannten.','Exakte Brüche. Mit NLöse kommen Dezimalzahlen.','h(x) = −0,448x² + 9,408x − 44,192'])},
 {t:'Fallen',html:'<h3>Was oft schiefgeht</h3><div class="opt3"><div class="n">h(0,5) = 8 <small>J ist der Jumper, nicht auf der Bahn des Blobbers</small></div><div class="n">h(10,5) = 8 <small>höchster Punkt ist 65 % davon</small></div><div class="n">h′(8) = 0 <small>bei B steigt die Bahn noch</small></div><div class="y">h(8) = 2,4 · h(10,5) = 5,2 · h′(10,5) = 0</div></div>',
  fig:el=>{el.innerHTML='<svg viewBox="0 0 640 330" role="img" aria-label="Flugbahn mit Scheitel">'+blobScene(pl,false)+'<circle cx="'+pl.sx(10.5)+'" cy="'+pl.sy(5.2)+'" r="6" fill="var(--am)"/><text x="'+(pl.sx(10.5)+10)+'" y="'+(pl.sy(5.2)-10)+'" fill="var(--am)" font-family="Schibsted Grotesk" font-size="12">S = (10,5 | 5,2)</text></svg>'}}]}},
{id:'26a3',label:'a3',type:'input',
 q:'Gemäß diesem Modell trifft der Blobber in einer bestimmten waagrechten Entfernung vom Sprungturm auf die Wasseroberfläche.<br><br><b>3)</b> Berechnen Sie diese Entfernung.',
 fields:[IN('<span class="b6">x ≈</span>','<span class="b6">m</span>',130,'Entfernung in m')],
 grade:a=>{const v=num((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(inr(v,13.85,13.95))return ok('Richtig: rund 13,9 m.');if(inr(v,7.05,7.15))return no('Das ist die linke Nullstelle. Die Flugbahn beginnt aber erst bei B mit x = 8.');return no('Noch nicht. Sie brauchen h aus a2.')},
 hints:['Zuerst h bestimmen (Gleichungssystem aus a2), dann h(x) = 0 lösen.'],
 sol:'h(x) = −0,448 · x² + 9,408 · x − 44,192<br>h(x) = 0, Technologie: x₁ = 13,90… (x₂ = 7,09…)<br>Der Blobber trifft nach rund 13,9 m auf.',
 walk:()=>{const pl=P({W:640,H:330,x0:-3,x1:16,y0:-0.6,y1:10,l:10,r:10,t:12,b:20});return [
 {t:'Ansatz',html:'<h3>Wasseroberfläche heißt h(x) = 0</h3><p>Mit den Koeffizienten aus a2: h(x) = −0,448x² + 9,408x − 44,192.</p><button class="btn sec sm" data-replay>Flug wiederholen</button>',
  fig:el=>{el.innerHTML='<svg viewBox="0 0 640 330" role="img" aria-label="Flug des Blobbers">'+blobScene(pl,false,{noH:1})+'<path d="'+pl.path(hB,8,13.907,60)+'" fill="none" stroke="#2A3650" stroke-width="2" stroke-dasharray="4 5"/><path id="bbt" fill="none" stroke="#5CE1E6" stroke-width="3"/><circle id="bb" r="7" fill="#fff" cx="'+pl.sx(8)+'" cy="'+pl.sy(2.4)+'"/><circle cx="'+pl.sx(13.907)+'" cy="'+pl.sy(0)+'" r="8" fill="none" stroke="var(--am)" stroke-width="2.5"/></svg>';const go=()=>fly(el.querySelector('svg'),pl,hB,8,13.907,2200,'bb');go();return go}},
 {t:'Händisch',html:'<h3>Große Lösungsformel</h3><p>Mit a = −0,448, b = 9,408, c = −44,192.</p>'+HANDBTNS,
  fig:handStep([['x = '+fr('−b ± √(b² − 4ac)','2a'),'Lösungsformel'],['b² − 4ac = 88,5104… − 79,1920… = 9,3184','Diskriminante'],['x = '+fr('−9,408 ± 3,0526…','−0,896'),'einsetzen'],['x₁ ≈ 7,09 &nbsp;&nbsp; x₂ ≈ 13,91','ausrechnen']])},
 {t:'Mit GeoGebra',html:'<h3>CAS</h3>'+CASBTN,
  fig:casStep([['h(x):=-0.448x^2+9.408x-44.192',''],['NLöse(h(x)=0)','{x = 7.09, x = 13.91}']],['Funktion definieren.','Zwei Nullstellen.','Jetzt deuten.'])},
 {t:'Deuten',html:'<h3>Welche Nullstelle?</h3><div class="opt3"><div class="n">x ≈ 7,09 <small>links von B, dort sitzt der Blobber noch auf dem Kissen</small></div><div class="y">x ≈ 13,90 <small>Aufprall im Wasser</small></div></div><div class="key">Der Blobber trifft rund 13,9 m vom Sprungturm entfernt auf.</div>',
  fig:el=>{el.innerHTML='<svg viewBox="0 0 640 330" role="img" aria-label="Parabel mit beiden Nullstellen">'+blobScene(pl,false,{noH:1})+'<path d="'+pl.path(hB,7.093,8,20)+'" fill="none" stroke="#33405A" stroke-width="2" stroke-dasharray="4 5"/><path d="'+pl.path(hB,8,13.907,60)+'" fill="none" stroke="#5CE1E6" stroke-width="3"/><circle cx="'+pl.sx(7.093)+'" cy="'+pl.sy(0)+'" r="6" fill="#FF7A59"/><circle cx="'+pl.sx(13.907)+'" cy="'+pl.sy(0)+'" r="6" fill="#5BD38A"/></svg>'}}]}},
{id:'26b1',label:'b1',type:'mc',
 q:'Bei einem bestimmten Blobbing-Wettbewerb werden die erreichten Höhen von 20 am Wettbewerb teilnehmenden Blobbern auf Dezimeter genau gemessen.<br><br>Folgende Ergebnisse werden veröffentlicht:<ul style="margin:6px 0"><li>Die geringste erreichte Höhe beträgt 1,2 m und die größte erreichte Höhe beträgt 7,9 m.</li><li>Genau 7 Blobber erreichten eine Höhe von höchstens 3 m.</li><li>Genau 10 Blobber überschritten eine Höhe von 3 m und erreichten eine Höhe von höchstens 4,5 m.</li></ul><b>1)</b> Kreuzen Sie die beiden auf jeden Fall zutreffenden Aussagen an.',
 opts:['Der Median der erreichten Höhen ist mindestens 4,5 m.','Das arithmetische Mittel der erreichten Höhen ist kleiner als 4,5 m.','Die Spannweite der erreichten Höhen ist mindestens 8,4 m.','Der Modus der erreichten Höhen ist höchstens 3 m.','Die relative Häufigkeit der erreichten Höhen von mehr als 4,5 m beträgt 0,15.'],right:[1,4],
 hints:['Wie viele Blobber schafften mehr als 4,5 m?','Für das Mittel: Rechnen Sie den Extremfall mit lauter möglichst großen Werten.'],
 sol:'Das arithmetische Mittel der erreichten Höhen ist kleiner als 4,5 m.<br>Die relative Häufigkeit der erreichten Höhen von mehr als 4,5 m beträgt 0,15.',
 walk:()=>{const pl=P({W:640,H:240,x0:0,x1:8.6,y0:0,y1:6,l:20,r:20,b:40});const dots=mx=>{const v=[1.2];for(let i=0;i<6;i++)v.push(mx?3:1.6+i*0.25);for(let i=0;i<10;i++)v.push(mx?4.5:3.2+i*0.12);v.push(mx?7.9:5.2,mx?7.9:6.1,7.9);return v};
  const draw=(el,v,show)=>{let s='<svg viewBox="0 0 640 240" role="img" aria-label="20 Höhen auf einer Zahlengeraden">'+'<rect x="'+pl.sx(0)+'" y="20" width="'+(pl.sx(3)-pl.sx(0))+'" height="'+(pl.sy(0)-20)+'" fill="rgba(92,225,230,.07)"/><rect x="'+pl.sx(3)+'" y="20" width="'+(pl.sx(4.5)-pl.sx(3))+'" height="'+(pl.sy(0)-20)+'" fill="rgba(255,181,71,.09)"/><rect x="'+pl.sx(4.5)+'" y="20" width="'+(pl.sx(8.6)-pl.sx(4.5))+'" height="'+(pl.sy(0)-20)+'" fill="rgba(201,210,224,.07)"/>'+pl.axes([1,2,3,4,5,6,7,8],[],'Höhe in m','')+'<text x="'+pl.sx(1.5)+'" y="36" fill="#5CE1E6" font-family="Schibsted Grotesk" font-size="12" text-anchor="middle">7 Werte ≤ 3</text><text x="'+pl.sx(3.75)+'" y="36" fill="var(--am)" font-family="Schibsted Grotesk" font-size="12" text-anchor="middle">10 Werte</text><text x="'+pl.sx(6.5)+'" y="36" fill="#C9D2E0" font-family="Schibsted Grotesk" font-size="12" text-anchor="middle">3 Werte &gt; 4,5</text>';
   const cnt={};v.forEach(x=>{const k=x.toFixed(2);cnt[k]=(cnt[k]||0)+1;s+='<circle class="dot" cx="'+pl.sx(x)+'" cy="'+(pl.sy(0)-10-(cnt[k]-1)*13)+'" r="6" fill="#E6ECF5"/>'});
   if(show){const m=v.reduce((a,b)=>a+b,0)/20;s+='<line x1="'+pl.sx(m)+'" y1="44" x2="'+pl.sx(m)+'" y2="'+pl.sy(0)+'" stroke="#5BD38A" stroke-width="2.5"/><text x="'+pl.sx(m)+'" y="'+(pl.sy(0)+30)+'" fill="#5BD38A" font-family="Schibsted Grotesk" font-size="12" text-anchor="middle">x̄ = '+fmt(Math.round(m*1000)/1000)+'</text>'}el.innerHTML=s+'</svg>'};
  return [
 {t:'Daten ordnen',html:'<h3>Drei Gruppen</h3><p>7 Werte bis 3 m, 10 Werte über 3 bis 4,5 m, also bleiben 3 Werte über 4,5 m. Das kleinste ist 1,2 m, das größte 7,9 m. Die Punkte zeigen eine mögliche Verteilung.</p><div class="key">3 von 20 über 4,5 m: relative Häufigkeit 0,15 ✓</div>',fig:el=>draw(el,dots(false),false)},
 {t:'Median und Spannweite',html:'<h3>Der 10. und 11. Wert</h3><p>Der Median liegt zwischen dem 10. und 11. Wert der geordneten Liste. Beide gehören zur mittleren Gruppe, also ist der Median höchstens 4,5 m.</p><p>Spannweite: 7,9 − 1,2 = 6,7 m, nicht 8,4. Den Modus kennt man gar nicht.</p>',fig:el=>draw(el,dots(false),false)},
 {t:'Mittel im Extremfall',html:'<h3>Wie groß kann das Mittel höchstens sein?</h3><p>Alle Werte so groß wie erlaubt: einmal 1,2, sechsmal 3, zehnmal 4,5, dreimal 7,9.</p><div class="eq" style="font-size:15px">(1,2 + 6·3 + 10·4,5 + 3·7,9) : 20 = 4,395</div><div class="key">Selbst im Extremfall unter 4,5 m ✓</div><button class="btn pri sm" data-replay>Werte nach rechts schieben</button>',
  fig:el=>{const a=dots(false),b=dots(true);const go=()=>anim(1400,k=>draw(el,a.map((x,i)=>x+(b[i]-x)*k),k>=1));draw(el,a,false);return go}}]}}
]});

window.T2a_2026_05=T2;
})();
(function(){
const {fr,sqrt,vec,X,P,num,expr,fmt,anim,fly,RM,LB}=OM;
const {cv,ok,no,inr,IN,ARW,dragOn}=T_HELP;
const T2=[];
const ggbView=(lines,line)=>'<div class="ggb"><div class="hd">CAS</div>'+lines.map((l,i)=>'<div class="ln"><div class="n">'+(i+1)+'</div><div class="c">'+(i<line?l[0]+(l[1]?'<div class="out">→ '+l[1]+'</div>':''):i===line?'<span class="typ" data-s="'+l[0].replace(/"/g,'&quot;')+'"></span><span class="caret"></span>':'')+'</div></div>').join('')+'</div>';
function typeIn(el){const t=el.querySelector('.typ');if(!t)return;const s=t.dataset.s;let i=0;const go=()=>{if(!document.body.contains(t))return;t.textContent=s.slice(0,i);if(i++<s.length&&!RM)setTimeout(go,26);else t.textContent=s};go()}
function casStep(lines,notes){return (el,root)=>{let line=0;const draw=()=>{el.innerHTML=ggbView(lines,line);typeIn(el);const n=root.querySelector('.casnote'),b=root.querySelector('.casbtn');if(n)n.innerHTML=notes[Math.min(line,notes.length-1)];if(b){b.disabled=line>=lines.length;b.textContent=line===0?'Eingabe tippen':line>=lines.length?'Fertig':'Nächste Eingabe';b.onclick=()=>{line++;draw()}}};draw()}}
function handStep(lines){return (el,root)=>{let line=0;const draw=()=>{el.innerHTML='<div style="padding:12px 14px">'+lines.map((l,i)=>'<div class="eqline eq'+(i<=line?' show':'')+'"><span>'+l[0]+'</span><span class="why">'+(l[1]||'')+'</span></div>').join('')+'</div>';const b=root.querySelector('.handbtn');if(b){b.disabled=line>=lines.length-1;b.onclick=()=>{line++;draw()}}const a=root.querySelector('.handall');if(a)a.onclick=()=>{line=lines.length-1;draw()}};draw()}}
const HANDBTNS='<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn pri sm handbtn">Nächste Zeile</button><button class="btn sec sm handall">Alles zeigen</button></div>';
const CASBTN='<p class="casnote"></p><button class="btn pri sm casbtn">Eingabe tippen</button>';

/* ================= 27 Freizeitpark ================= */
function wheel(cx,cy,R,ang,col){let s='<circle cx="'+cx+'" cy="'+cy+'" r="'+R+'" fill="none" stroke="#33405A" stroke-width="3"/>';for(let i=0;i<8;i++){const a=i*Math.PI/4;s+='<line x1="'+cx+'" y1="'+cy+'" x2="'+(cx+R*Math.cos(a))+'" y2="'+(cy-R*Math.sin(a))+'" stroke="#1C2638" stroke-width="2"/>'}
  s+='<path d="M'+(cx-26)+' '+(cy+R+30)+' L'+cx+' '+cy+' L'+(cx+26)+' '+(cy+R+30)+'" fill="none" stroke="#33405A" stroke-width="3"/><circle cx="'+cx+'" cy="'+cy+'" r="5" fill="#33405A"/>';
  const gx=cx+R*Math.cos(ang),gy=cy-R*Math.sin(ang);return s+'<rect x="'+(gx-9)+'" y="'+(gy-7)+'" width="18" height="14" rx="4" fill="'+(col||'var(--am)')+'"/>'}
function octa(opts){opts=opts||{};const c=[170,165],R=125;const V=[];for(let i=0;i<8;i++){const a=(112.5-45*i)*Math.PI/180;V.push([c[0]+R*Math.cos(a),c[1]-R*Math.sin(a)])}
  let s='<polygon points="'+V.map(v=>v.join(',')).join(' ')+'" fill="'+(opts.fill||'none')+'" stroke="'+(opts.ink||'#1F2A44')+'" stroke-width="2.4"/>';V.forEach(v=>s+='<line x1="'+c[0]+'" y1="'+c[1]+'" x2="'+v[0]+'" y2="'+v[1]+'" stroke="'+(opts.ink||'#1F2A44')+'" stroke-width=".9" opacity=".8"/>');
  return {s,V,c}}
function arcAt(P0,P1,P2,r){const a1=Math.atan2(P1[1]-P0[1],P1[0]-P0[0]),a2=Math.atan2(P2[1]-P0[1],P2[0]-P0[0]);let d=a2-a1;while(d<=-Math.PI)d+=2*Math.PI;while(d>Math.PI)d-=2*Math.PI;const p1=[P0[0]+r*Math.cos(a1),P0[1]+r*Math.sin(a1)],p2=[P0[0]+r*Math.cos(a2),P0[1]+r*Math.sin(a2)];return 'M'+P0[0]+' '+P0[1]+' L'+p1[0]+' '+p1[1]+' A'+r+' '+r+' 0 0 '+(d>0?1:0)+' '+p2[0]+' '+p2[1]+' Z'}
T2.push({nr:27,teil:2,title:'Freizeitpark',intro:'In einem Freizeitpark werden neue Attraktionen und Fahrgeschäfte errichtet.',items:[
{id:'27a1',label:'a1',type:'input',
 q:'Es wird ein neues Riesenrad errichtet. Die Gondeln dieses Riesenrads bewegen sich im Testbetrieb modellhaft mit der konstanten Geschwindigkeit v (in km/h) entlang einer Kreisbahn mit einem Durchmesser von 96 m. Eine Gondel wird modellhaft als Punkt auf dieser Kreisbahn angenommen.<br><br>Für eine volle Umdrehung benötigt eine Gondel 20 min.<br><br><b>1)</b> Berechnen Sie v in km/h.',
 fields:[IN('<span class="b6">v ≈</span>','<span class="b6">km/h</span>',120,'v in km/h')],
 grade:a=>{const v=num((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(inr(v,0.90,0.91))return ok('Richtig: rund 0,905 km/h.');if(inr(v,1.80,1.82))return no('Mit dem Durchmesser als Radius gerechnet: Umfang ist d · π, nicht 2 · d · π.');if(inr(v,15,15.2))return no('Das sind m/min. Noch in km/h umrechnen.');if(inr(v,903,906))return no('Das sind m/h. Noch durch 1000.');return no('Noch nicht.')},
 hints:['Weg einer Umdrehung: Umfang d · π.','20 min sind 1/3 Stunde.'],
 sol:'v = '+fr('96 · π',20)+' · '+fr(60,1000)+'<br>v = 0,904… km/h',
 walk:()=>[
 {t:'Weg pro Runde',html:'<h3>Eine Runde ist ein Umfang</h3><p>Die Gondel fährt in 20 Minuten einmal rundherum: u = d · π = 96 · π ≈ 301,6 m.</p><div class="readout" id="wro"></div><button class="btn sec sm" data-replay style="margin-top:12px">Runde fahren</button>',
  fig:(el,root)=>{const draw=k=>{const ang=-Math.PI/2+k*2*Math.PI;el.innerHTML='<svg viewBox="0 0 640 330" role="img" aria-label="Riesenrad mit Gondel">'+wheel(320,150,120,ang)+'<path d="M'+(320)+' '+(150+120)+' A120 120 0 '+(k>0.5?1:0)+' 0 '+(320+120*Math.cos(ang))+' '+(150-120*Math.sin(ang))+'" fill="none" stroke="#5CE1E6" stroke-width="4" stroke-linecap="round" opacity="'+(k>0.001&&k<0.999?1:0)+'"/>'+(k>=0.999?'<circle cx="320" cy="150" r="120" fill="none" stroke="#5CE1E6" stroke-width="4"/>':'')+'<line x1="200" y1="150" x2="440" y2="150" stroke="#C9D2E0" stroke-dasharray="4 4"/><text x="320" y="142" fill="#C9D2E0" font-family="Schibsted Grotesk" font-size="12" text-anchor="middle">d = 96 m</text></svg>';root.querySelector('#wro').innerHTML='<span>Zeit '+fmt(Math.round(k*200)/10)+' min</span><span style="color:var(--cyan)">Weg '+fmt(Math.round(k*96*Math.PI*10)/10)+' m</span>'};const go=()=>anim(5000,draw);go();return go}},
 {t:'Einheiten',html:'<h3>Von m pro 20 min zu km/h</h3>'+HANDBTNS+'<div class="key" style="margin-top:14px">Rund 0,9 km/h: deutlich langsamer als Spazierengehen mit etwa 5 km/h.</div>',
  fig:handStep([['v = '+fr('96 · π m','20 min')+' ≈ 15,08 m/min','Weg durch Zeit'],['15,08 m/min · 60 = 904,8 m/h','eine Stunde hat 60 min'],['904,8 m/h : 1000 ≈ 0,905 km/h','1 km = 1000 m'],['v = '+fr('96 · π',20)+' · '+fr(60,1000)+' = 0,904… km/h','alles in einer Zeile']])}]},
{id:'27a2',label:'a2',type:'input',pm:'[0 / ½ / 1 P.]',
 q:'Eine bestimmte Gondel befindet sich zum Zeitpunkt t = 0 auf der Höhe des Mittelpunkts ihrer Kreisbahn in der Aufwärtsbewegung.<br><br>Die Höhe dieser Gondel relativ zum Mittelpunkt ihrer Kreisbahn in Abhängigkeit von der Zeit t kann durch die Funktion f: ℝ<sub>0</sub><sup>+</sup> → ℝ modelliert werden.<div class="formula">f(t) = a · sin(b · t)</div>t … Zeit in min<br>f(t) … Höhe der Gondel relativ zum Mittelpunkt ihrer Kreisbahn zum Zeitpunkt t in m<br>a, b … positive reelle Parameter<br><br><b>2)</b> Ermitteln Sie a und b.',
 fields:[IN('<span class="b6">a =</span>','<span class="b6">m</span>',110,'a in m'),IN('<span class="b6">b =</span>','<span class="b6">rad/min</span>',130,'b in rad/min',{text:1,ph:'z. B. 0,7 oder pi/4'})],
 grade:a=>{const v=a.v||[];const av=num(v[0]);let bv=num(v[1]);if(isNaN(bv)){const f=expr(v[1],[]);if(f)bv=f({})}let p=0;const m=[];if(av===48){p+=.5}else m.push(av===96?'a ist der Radius, nicht der Durchmesser.':'a noch nicht richtig.');if(!isNaN(bv)&&Math.abs(bv-Math.PI/10)<0.002)p+=.5;else m.push(Math.abs(bv-0.05)<0.01?'b = 1/20 ist die Frequenz. Gesucht ist 2π/20.':Math.abs(bv-18)<0.1?'b in Grad gerechnet. Gefragt ist rad/min.':'b noch nicht richtig.');return [p,p===1?'Richtig: a = 48 m, b = π/10 rad/min.':(p?'½ Punkt. ':'')+m.join(' ')]},
 hints:['a ist die größte Höhe über dem Mittelpunkt.','Eine Periode dauert 20 min: b · 20 = 2π.'],
 sol:'a = 48 m<br>b = '+fr('π',10)+' rad/min',
 walk:()=>{const draw=(el,k,A,B)=>{const T=20,pl=P({W:380,H:300,x0:0,x1:22,y0:-60,y1:60,l:40,r:10}),t=k*T;let s='<svg viewBox="0 0 640 300" role="img" aria-label="Riesenrad und Höhe als Sinuskurve">'+wheel(110,150,96,2*Math.PI*t/T)+'<line x1="14" y1="150" x2="206" y2="150" stroke="#C9D2E0" stroke-dasharray="4 4"/>';
   s+='<g transform="translate(240 0)">'+pl.axes([5,10,15,20],[-48,48],'t in min','f(t)')+'<path d="'+pl.path(x=>48*Math.sin(Math.PI/10*x),0,Math.max(0.01,t),200)+'" fill="none" stroke="#5CE1E6" stroke-width="3"/>'+(A!=null?'<path d="'+pl.path(x=>A*Math.sin(B*x),0,22,200)+'" fill="none" stroke="var(--am)" stroke-width="2" stroke-dasharray="5 4"/>':'')+'<circle cx="'+pl.sx(t)+'" cy="'+pl.sy(48*Math.sin(Math.PI/10*t))+'" r="6" fill="var(--am)"/></g>';
   const gy=150-96*Math.sin(2*Math.PI*t/T);s+='<line x1="'+(110+96*Math.cos(2*Math.PI*t/T))+'" y1="'+gy+'" x2="'+(240+40+(t/22)*(380-50))+'" y2="'+gy+'" stroke="var(--am)" stroke-dasharray="2 4" opacity=".7"/>';el.innerHTML=s+'</svg>'};return [
 {t:'Rad und Kurve',html:'<h3>Die Höhe zeichnet eine Sinuskurve</h3><p>Start auf Höhe des Mittelpunkts, aufwärts: genau so beginnt sin. Nach einer Umdrehung, also 20 min, wiederholt sich alles.</p><button class="btn sec sm" data-replay>Umdrehung abspielen</button>',fig:el=>{const go=()=>anim(6000,k=>draw(el,k));go();return go}},
 {t:'a und b',html:'<h3>Amplitude und Periode</h3><div class="eq" style="display:flex;flex-direction:column;gap:10px;font-size:16px"><span>a = Radius = 96 : 2 = 48 m</span><span>Periode 20 min: b · 20 = 2π</span><span>b = '+fr('2π',20)+' = '+fr('π',10)+' ≈ 0,314 rad/min</span></div><p style="margin-top:12px">Probieren Sie es aus: Bei a = 48 und b = π/10 deckt die gestrichelte Kurve die echte genau ab.</p><label class="b6" style="font-size:13px;color:var(--tx3)" for="sa">a</label><input type="range" id="sa" min="20" max="96" step="4" value="64"><label class="b6" style="font-size:13px;color:var(--tx3)" for="sb">b</label><input type="range" id="sb" min="0.1" max="0.6" step="0.0157" value="0.5"><div class="readout" id="sro"></div>',
  fig:(el,root)=>{const ra=root.querySelector('#sa'),rb=root.querySelector('#sb');const upd=()=>{const A=+ra.value,B=+rb.value;draw(el,1,A,B);const hit=A===48&&Math.abs(B-Math.PI/10)<0.01;root.querySelector('#sro').innerHTML='<span>a = '+A+'</span><span>b ≈ '+fmt(Math.round(B*1000)/1000)+'</span>'+(hit?'<span style="color:var(--green)">passt</span>':'')};ra.oninput=upd;rb.oninput=upd;upd()}}]}},
{id:'27b1',label:'b1',
 q:'Die Grundfläche des neuen Autodroms hat annähernd die Form eines regelmäßigen 8-Ecks (siehe Abbildung unten).<br><br>Es gilt: cos('+fr('ψ',2)+') = '+fr(fr('a',2),'r')+'<br><br><b>1)</b> Zeichnen Sie in der obigen Abbildung den Winkel ψ ein. <span style="opacity:.75">(Drei Punkte antippen: Scheitel, dann je einen Punkt auf den beiden Schenkeln. Ecken und Mittelpunkt rasten ein.)</span>',
 widget(el,a,ch,lock){a.pts=a.pts||[];let hov=null;const o0=octa(),V=o0.V,C=o0.c,snap=p=>{let b=null,bd=16;V.concat([C]).forEach(q=>{const dd=Math.hypot(q[0]-p[0],q[1]-p[1]);if(dd<bd){bd=dd;b=q}});return b?[b[0],b[1]]:[Math.round(p[0]),Math.round(p[1])]};
   const ray=(P,Q,col,dash)=>{const dx=Q[0]-P[0],dy=Q[1]-P[1],L=Math.hypot(dx,dy)||1,k=Math.max(1,(L+22)/L);return '<line x1="'+P[0]+'" y1="'+P[1]+'" x2="'+(P[0]+dx*k)+'" y2="'+(P[1]+dy*k)+'" stroke="'+col+'" stroke-width="2.6" stroke-linecap="round"'+(dash?' stroke-dasharray="5 5"':'')+'/>'};
   const draw=()=>{const P=a.pts;let s='<svg viewBox="0 0 340 330" style="max-width:340px;margin:10px auto;touch-action:none" role="img" aria-label="Regelmäßiges Achteck, Winkel durch drei Punkte einzeichnen">'+o0.s;
     const lab=(p,q,t)=>s+='<text x="'+((p[0]+q[0])/2+(((p[0]+q[0])/2-C[0])*0.12))+'" y="'+((p[1]+q[1])/2+(((p[1]+q[1])/2-C[1])*0.12)+4)+'" font-size="13" font-style="italic" fill="#1F2A44" text-anchor="middle">'+t+'</text>';for(let i=0;i<8;i++)lab(V[i],V[(i+1)%8],'a');
     s+='<text x="'+((C[0]+V[4][0])/2-10)+'" y="'+((C[1]+V[4][1])/2)+'" font-size="12" font-style="italic" fill="#1F2A44">r</text><text x="'+((C[0]+V[5][0])/2+6)+'" y="'+((C[1]+V[5][1])/2)+'" font-size="12" font-style="italic" fill="#1F2A44">r</text>';
     if(!lock)V.concat([C]).forEach(q=>s+='<circle cx="'+q[0]+'" cy="'+q[1]+'" r="5" fill="none" stroke="rgba(31,79,191,.35)"/>');
     if(P.length===3)s+='<path d="'+arcAt(P[0],P[1],P[2],30)+'" fill="rgba(31,79,191,.30)" stroke="#1F4FBF" stroke-width="1.5"/>';
     if(P.length>=2)s+=ray(P[0],P[1],'#1F4FBF');if(P.length===3)s+=ray(P[0],P[2],'#1F4FBF');
     if(hov&&P.length>=1&&P.length<3)s+=ray(P[0],hov,'#1F4FBF',1);
     P.forEach((p,k)=>s+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+(k?4.5:6)+'" fill="#1F4FBF"/>');
     const step=['1 · Scheitel antippen','2 · Punkt auf dem ersten Schenkel','3 · Punkt auf dem zweiten Schenkel','Winkel eingezeichnet'][P.length];
     el.innerHTML=s+'</svg>'+(lock?'':'<div class="wbtns" style="align-items:center"><span class="b6" style="font-size:13px;margin-right:6px">'+step+'</span><button type="button" data-u>Letzten Punkt löschen</button><button type="button" data-r>Neu zeichnen</button></div>');
     if(lock)return;const svg=el.querySelector('svg');svg.style.cursor='crosshair';
     svg.onpointerdown=e=>{e.preventDefault();if(a.pts.length>=3)return;a.pts.push(snap(PK.svgPt(svg,e)));a.set=a.pts.length===3?'ang':null;hov=null;ch();draw()};
     svg.onpointermove=e=>{if(a.pts.length>=1&&a.pts.length<3&&e.pointerType!=='touch'){hov=snap(PK.svgPt(svg,e));const old=svg.querySelector('[stroke-dasharray="5 5"]');if(old)old.remove();svg.insertAdjacentHTML('beforeend',ray(a.pts[0],hov,'#1F4FBF',1))}};
     el.querySelector('[data-u]').onclick=()=>{a.pts.pop();a.set=null;ch();draw()};el.querySelector('[data-r]').onclick=()=>{a.pts=[];a.set=null;ch();draw()}};draw()},
 grade:a=>{const P=a.pts||[];if(P.length<3)return no(P.length?'Noch nicht fertig: Es fehlen '+(3-P.length)+' Punkt'+(P.length===2?'':'e')+'.':'Noch keinen Winkel eingezeichnet.');
   const o=octa(),V=o.V,C=o.c,ang=(A,B)=>Math.atan2(B[1]-A[1],B[0]-A[0]),dif=(x,y)=>{let d=Math.abs(x-y)%(2*Math.PI);return Math.min(d,2*Math.PI-d)},near=(x,y)=>dif(x,y)<7*Math.PI/180;
   const S=P[0],d1=ang(S,P[1]),d2=ang(S,P[2]);if(Math.hypot(P[1][0]-S[0],P[1][1]-S[1])<8||Math.hypot(P[2][0]-S[0],P[2][1]-S[1])<8)return no('Die Schenkelpunkte liegen zu nah am Scheitel.');
   if(Math.hypot(S[0]-C[0],S[1]-C[1])<10)return no('Das ist ein Mittelpunktswinkel. ψ liegt an einer Ecke des Achtecks.');
   const i=V.findIndex(q=>Math.hypot(q[0]-S[0],q[1]-S[1])<10);if(i<0)return no('Der Scheitel von ψ ist eine Ecke des Achtecks.');
   const sA=ang(S,V[(i+7)%8]),sB=ang(S,V[(i+1)%8]),toC=ang(S,C),has=t=>near(d1,t)||near(d2,t);
   if(has(sA)&&has(sB))return ok('Richtig: ψ ist der Innenwinkel des Achtecks zwischen zwei Seiten.');
   if(has(toC)&&(has(sA)||has(sB)))return no('Das ist ψ/2, also der Winkel zwischen Seite und r. Genau das wird im Korrekturheft als falsch gewertet.');
   if((has(sA)&&has(sB+Math.PI))||(has(sB)&&has(sA+Math.PI)))return no('Das ist ein Außenwinkel.');
   return no('Noch nicht. Beide Schenkel sollen entlang der Seiten a laufen.')},
 hints:['Im gleichschenkligen Dreieck aus r, r und a: Welcher Winkel hat den Kosinus (a/2) : r?'],
 sol:'ψ ist der Innenwinkel an einer Ecke des 8-Ecks, zwischen zwei Seiten a. Auch an einer anderen Ecke richtig. Das Einzeichnen von ψ/2 ist nicht richtig.',
 walk:()=>{const fig=(el,step)=>{const o=octa({ink:'#AEB9CC'}),V=o.V,C=o.c;let s='<svg viewBox="0 0 340 330" role="img" aria-label="Achteck mit Dreieck">'+o.s;
   s+='<polygon points="'+[C,V[4],V[5]].map(p=>p.join(',')).join(' ')+'" fill="rgba(92,225,230,.15)" stroke="#5CE1E6" stroke-width="2"/>';const M=[(V[4][0]+V[5][0])/2,(V[4][1]+V[5][1])/2];
   if(step>=1)s+='<line x1="'+C[0]+'" y1="'+C[1]+'" x2="'+M[0]+'" y2="'+M[1]+'" stroke="#C9D2E0" stroke-dasharray="4 4"/><path d="'+arcAt(V[5],V[4],C,28)+'" fill="rgba(255,181,71,.5)" stroke="var(--am)"/><text x="'+(V[5][0]-46)+'" y="'+(V[5][1]-10)+'" fill="var(--am)" font-family="Schibsted Grotesk" font-size="12">ψ/2</text><text x="'+(M[0]+18)+'" y="'+(M[1]+16)+'" fill="#C9D2E0" font-family="Schibsted Grotesk" font-size="12">a/2</text>';
   if(step>=2)s+='<path d="'+arcAt(V[5],C,V[6],28)+'" fill="rgba(255,181,71,.5)" stroke="var(--am)"/><path d="'+arcAt(V[5],V[4],V[6],46)+'" fill="none" stroke="#5BD38A" stroke-width="3"/><text x="'+(V[5][0]+26)+'" y="'+(V[5][1]-34)+'" fill="#5BD38A" font-family="Schibsted Grotesk" font-size="14">ψ = 135°</text>';
   el.innerHTML=s+'</svg>'};return [
 {t:'Das Dreieck',html:'<h3>r, r und a</h3><p>Jede Seite a bildet mit dem Mittelpunkt ein gleichschenkliges Dreieck. Die Höhe halbiert die Seite: Ankathete a/2, Hypotenuse r.</p><div class="key">cos(Basiswinkel) = '+fr(fr('a',2),'r')+', also Basiswinkel = ψ/2</div>',fig:el=>fig(el,1)},
 {t:'Ganzer Winkel',html:'<h3>Zwei Basiswinkel treffen sich</h3><p>An jeder Ecke stoßen zwei solche Dreiecke zusammen. Ihre Basiswinkel ergeben zusammen den Innenwinkel: ψ = 2 · ψ/2.</p><p>Probe: Mittelpunktswinkel 360° : 8 = 45°, Basiswinkel (180° − 45°) : 2 = 67,5°, ψ = 135°.</p>',fig:el=>fig(el,2)}]}},
{id:'27c1',label:'c1',type:'input',
 q:'Bei jedem Fahrgeschäft erhält der Fahrgast ein Ticket, das nach dem Zufallsprinzip in 1 von n Farben unabhängig von den anderen Tickets ausgedruckt wird (n ≥ 3).<br><br>Hat der Fahrgast 3 Tickets unterschiedlicher Farbe gesammelt, so gewinnt er einen Preis.<br><br>Die Anzahl n der Farben wird dabei so gewählt, dass die Wahrscheinlichkeit für den Gewinn eines Preises beim Kauf von 3 Tickets mindestens 70 % beträgt.<br><br><b>1)</b> Berechnen Sie, wie groß n dafür mindestens sein muss.',
 fields:[IN('<span class="b6">n =</span>','',100,'n')],
 grade:a=>{const v=num((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(v===10)return ok('Richtig: n = 10.');if(v===9)return no('Mit 9 Farben sind es 0,691…, knapp unter 70 %.');if(inr(v,9.2,9.3))return no('n muss eine ganze Zahl sein, also aufrunden.');return no('Noch nicht.')},
 hints:['Das erste Ticket ist egal. Das zweite muss anders sein: (n − 1)/n.','Gewinnwahrscheinlichkeit: (n − 1)/n · (n − 2)/n ≥ 0,7.'],
 sol:fr('n','n')+' · '+fr('n – 1','n')+' · '+fr('n – 2','n')+' ≥ 0,7<br>Technologie: n ≥ 9,2…<br>n = 10',
 walk:()=>{const COL=['var(--am)','#5CE1E6','#C9D2E0','#5BD38A','#FF7A59','#7DB6FF','#F5E06B','#C9A0FF','#9BE7B7','#FFB4A0','#A3B8D6','#FFD08A','#8FE3E6','#E6ECF5','#B48CFF'];return [
 {t:'Drei Tickets',html:'<h3>Schritt für Schritt</h3><p>Das erste Ticket darf jede Farbe haben. Das zweite muss eine andere haben: n − 1 von n Farben. Das dritte keine der beiden: n − 2 von n.</p><div class="key">P(Gewinn) = '+fr('n','n')+' · '+fr('n – 1','n')+' · '+fr('n – 2','n')+'</div>',
  fig:el=>{const n=6;let s='<svg viewBox="0 0 640 260" role="img" aria-label="Drei Tickets mit erlaubten Farben">';[0,1,2].forEach(j=>{s+='<text x="'+(40+j*210)+'" y="30" fill="#AEB9CC" font-family="Schibsted Grotesk" font-size="12">Ticket '+(j+1)+'</text>';for(let i=0;i<n;i++){const ok2=i>=j;s+='<rect x="'+(40+j*210+(i%3)*52)+'" y="'+(50+Math.floor(i/3)*70)+'" width="42" height="56" rx="6" fill="'+COL[i]+'" opacity="'+(ok2?1:.15)+'"/>'}s+='<text x="'+(40+j*210)+'" y="225" fill="#E6ECF5" font-family="Schibsted Grotesk" font-size="15">'+(n-j)+' von '+n+'</text>'});el.innerHTML=s+'</svg><div class="figcap"><span>Beispiel mit n = 6 Farben: blasse Farben sind schon vergeben</span></div>'}},
 {t:'n ausprobieren',html:'<h3>Ab wann 70 %?</h3><label for="cn" class="b6" style="font-size:13px;color:var(--tx3)">Anzahl der Farben n</label><input type="range" id="cn" min="3" max="15" step="1" value="6"><div class="readout" id="cro2"></div>',
  fig:(el,root)=>{const pl=P({W:640,H:300,x0:2.4,x1:15.6,y0:0,y1:1,l:46});const p=n=>(n-1)*(n-2)/(n*n);const draw=n=>{let s='<svg viewBox="0 0 640 300" role="img" aria-label="Gewinnwahrscheinlichkeit für n Farben">'+pl.axes([3,5,7,9,11,13,15],[0.2,0.4,0.6,0.8,1],'n','P');for(let k=3;k<=15;k++)s+='<rect x="'+(pl.sx(k)-14)+'" y="'+pl.sy(p(k))+'" width="28" height="'+(pl.sy(0)-pl.sy(p(k)))+'" rx="3" fill="'+(k===n?(p(k)>=0.7?'#5BD38A':'#FF7A59'):'#2A3650')+'"/>';s+='<line x1="'+pl.sx(2.4)+'" y1="'+pl.sy(0.7)+'" x2="'+pl.sx(15.6)+'" y2="'+pl.sy(0.7)+'" stroke="var(--am)" stroke-dasharray="6 4"/><text x="'+pl.sx(2.6)+'" y="'+(pl.sy(0.7)-6)+'" fill="var(--am)" font-family="Schibsted Grotesk" font-size="12">70 %</text>';el.innerHTML=s+'</svg>';root.querySelector('#cro2').innerHTML='<span>n = '+n+'</span><span style="color:'+(p(n)>=0.7?'var(--green)':'var(--coral)')+'">P = '+fmt(Math.round(p(n)*1000)/1000)+'</span>'};const r=root.querySelector('#cn');r.oninput=()=>draw(+r.value);draw(6)}},
 {t:'Mit GeoGebra',html:'<h3>Ungleichung lösen, dann aufrunden</h3>'+CASBTN+'<div class="key" style="margin-top:12px">n ≥ 9,2… und n ganzzahlig: n = 10</div>',
  fig:casStep([['NLöse((n-1)(n-2)/n^2=0.7)','{n = 0.72, n = 9.28}']],['Gleichheit lösen, dann die Ungleichung deuten.','Für n ≥ 3 zählt nur 9,28. Ab dort ist P ≥ 0,7, also mindestens 10 Farben.'])}]}}
]});

/* ================= 28 Pistazien ================= */
const K=x=>x**3/1e6-15*x*x/1e4+1.5*x+1000,Kd=x=>3*x*x/1e6-30*x/1e4+1.5;
const fP=x=>-0.5*x*x+10;
function logo(pl,light,hi){const ink=light?'#1F2A44':'#AEB9CC';let s='';const poly=[[-6,0],[-3,10],[-2,8],[0,4],[2,8],[3,10],[6,0]];
  const semi='M'+pl.sx(-6)+' '+pl.sy(0)+' A'+(pl.sx(6)-pl.sx(0))+' '+(pl.sy(0)-pl.sy(6))+' 0 0 0 '+pl.sx(6)+' '+pl.sy(0)+' Z';
  s+='<path d="'+semi+'" fill="'+(hi==='semi'?'rgba(92,225,230,.35)':'none')+'" stroke="'+ink+'" stroke-width="2"/>';
  s+='<path d="M'+poly.map(p=>pl.sx(p[0])+' '+pl.sy(p[1])).join(' L')+' Z" fill="'+(hi==='poly'?'rgba(255,181,71,.35)':'none')+'" stroke="'+ink+'" stroke-width="2"/>';
  s+='<path d="'+pl.path(fP,-2,2,40)+' L'+pl.sx(0)+' '+pl.sy(4)+' Z" fill="'+(hi==='grey'?'rgba(201,210,224,.45)':light?'#B9BCC2':'#33405A')+'" stroke="'+ink+'" stroke-width="2"/>';
  return s}
function logoQ(){const pl=P({W:360,H:380,x0:-8.5,x1:8.8,y0:-6.6,y1:11,l:16,r:8,t:10,b:20});let s='<svg viewBox="0 0 360 380" style="max-width:340px;margin:10px auto" role="img" aria-label="Pistazien-Logo im Koordinatensystem">';
  for(let i=-8;i<=8;i++)s+='<line x1="'+pl.sx(i)+'" y1="'+pl.sy(-6.5)+'" x2="'+pl.sx(i)+'" y2="'+pl.sy(10.8)+'" stroke="rgba(31,42,68,'+(i%2?'.08':'.18')+')"/>';for(let j=-6;j<=10;j++)s+='<line x1="'+pl.sx(-8.4)+'" y1="'+pl.sy(j)+'" x2="'+pl.sx(8.6)+'" y2="'+pl.sy(j)+'" stroke="rgba(31,42,68,'+(j%2?'.08':'.18')+')"/>';
  s+='<line x1="'+pl.sx(-8.4)+'" y1="'+pl.sy(0)+'" x2="'+pl.sx(8.7)+'" y2="'+pl.sy(0)+'" stroke="#1F2A44"/><line x1="'+pl.sx(0)+'" y1="'+pl.sy(-6.5)+'" x2="'+pl.sx(0)+'" y2="'+pl.sy(10.9)+'" stroke="#1F2A44"/>';
  [-8,-6,-4,-2,2,4,6,8].forEach(i=>s+='<text x="'+pl.sx(i)+'" y="'+(pl.sy(0)+13)+'" font-size="10" text-anchor="middle" fill="#1F2A44">'+(i<0?'–'+(-i):i)+'</text>');[-6,-4,-2,2,4,6,8,10].forEach(j=>s+='<text x="'+(pl.sx(0)-4)+'" y="'+(pl.sy(j)+4)+'" font-size="10" text-anchor="end" fill="#1F2A44">'+(j<0?'–'+(-j):j)+'</text>');
  s+=logo(pl,true)+'<g font-size="12" font-style="italic" fill="#1F2A44"><text x="'+pl.sx(-5.6)+'" y="'+pl.sy(6.2)+'">g₁</text><text x="'+pl.sx(4.9)+'" y="'+pl.sy(6.2)+'">g₂</text><text x="'+pl.sx(1.4)+'" y="'+pl.sy(9.6)+'">f</text></g>';
  return s+'</svg>'}
T2.push({nr:28,teil:2,title:'Pistazien',intro:'Pistazien werden meist mit ihrer Schale angeboten.',items:[
{id:'28a1',label:'a1',type:'input',
 q:'Das Unternehmen <i>Pistazienwunder</i> füllt Pistazien in Packungen ab und verkauft sie.<br><br>Die Kosten für die Produktion dieser Packungen werden durch die Polynomfunktion K modellhaft beschrieben. Der Erlös aus dem Verkauf dieser Packungen wird durch die lineare Funktion E modellhaft beschrieben.<br><br>Es wird angenommen, dass alle produzierten Packungen auch verkauft werden.<br><br>Es gilt:<div class="formula">K(x) = '+fr('x³','10⁶')+' − '+fr('15 · x²','10⁴')+' + 1,5 · x + 1 000<br>E(x) = p · x</div>x … Anzahl der produzierten und verkauften Packungen<br>K(x) … Kosten für die Produktion von x Packungen in Euro<br>E(x) … Erlös aus dem Verkauf von x Packungen in Euro<br>p … Verkaufspreis in Euro pro Packung<br><br>Der maximale Gewinn wird beim Verkauf von 1 500 Packungen erzielt.<br><br><b>1)</b> Berechnen Sie p.',
 fields:[IN('<span class="b6">p =</span>','<span class="b6">€</span>',110,'p in Euro')],
 grade:a=>{const v=num((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(inr(v,3.74,3.76))return ok('Richtig: p = 3,75 €.');return no('Noch nicht. Am Maximum ist G′(1500) = 0.')},
 hints:['Gewinn G(x) = E(x) − K(x).','Maximum bei 1500: G′(1500) = 0.'],
 sol:'G(x) = p · x − ('+fr('x³','10⁶')+' − '+fr('15 · x²','10⁴')+' + 1,5 · x + 1 000)<br>G′(1 500) = 0<br>Technologie: p = 3,75',
 walk:()=>[
 {t:'Ansatz',html:'<h3>Gewinn ist Erlös minus Kosten</h3><div class="eq" style="display:flex;flex-direction:column;gap:10px;font-size:16px"><span>G(x) = p · x − K(x)</span><span>Maximum bei x = 1500</span><span>⇒ G′(1500) = 0</span></div><div class="key">G′(x) = p − K′(x), also gilt am Maximum: p = K′(1500). Preis gleich Grenzkosten.</div>',
  fig:el=>{const pl=P({W:640,H:320,x0:0,x1:2600,y0:0,y1:9000,l:56});const p=3.75;el.innerHTML='<svg viewBox="0 0 640 320" role="img" aria-label="Kosten und Erlös">'+pl.axes([500,1000,1500,2000,2500],[2000,4000,6000,8000],'x','€')+'<path d="'+pl.path(K,0,2600)+'" fill="none" stroke="#FF7A59" stroke-width="3"/><path d="'+pl.path(x=>p*x,0,2400)+'" fill="none" stroke="#5BD38A" stroke-width="3"/><line x1="'+pl.sx(1500)+'" y1="'+pl.sy(K(1500))+'" x2="'+pl.sx(1500)+'" y2="'+pl.sy(p*1500)+'" stroke="var(--am)" stroke-width="3"/><text x="'+(pl.sx(1500)+8)+'" y="'+pl.sy((K(1500)+p*1500)/2)+'" fill="var(--am)" font-family="Schibsted Grotesk" font-size="12">größter Abstand = G</text><text x="'+pl.sx(2350)+'" y="'+(pl.sy(K(2350))-8)+'" fill="#FF7A59" font-family="Schibsted Grotesk" font-size="12">K</text><text x="'+pl.sx(2300)+'" y="'+(pl.sy(p*2300)+18)+'" fill="#5BD38A" font-family="Schibsted Grotesk" font-size="12">E</text></svg>'}},
 {t:'Händisch',html:'<h3>Ableiten und einsetzen</h3>'+HANDBTNS,
  fig:handStep([['K′(x) = '+fr('3 · x²','10⁶')+' − '+fr('30 · x','10⁴')+' + 1,5','Potenzregel'],['G′(x) = p − K′(x)','Summenregel'],['0 = p − K′(1500)','Maximum'],['K′(1500) = 6,75 − 4,5 + 1,5 = 3,75','einsetzen'],['p = 3,75 €','Ergebnis']])},
 {t:'Mit GeoGebra',html:'<h3>CAS mit dem Parameter p</h3>'+CASBTN,
  fig:casStep([['K(x):=x^3/10^6-15x^2/10^4+1.5x+1000',''],['G(x):=p*x-K(x)',''],["Löse(G'(1500)=0,p)",'{p = 15/4}']],['Kostenfunktion definieren.','Gewinnfunktion mit p als Unbekannte.',"G'(1500) = 0 nach p lösen.",'15/4 = 3,75 €.'])},
 {t:'Probieren',html:'<h3>Preis verschieben</h3><p>Ziehen Sie p. Das Gewinnmaximum wandert. Nur bei p = 3,75 liegt es bei 1500 Packungen.</p><label for="pp" class="b6" style="font-size:13px;color:var(--tx3)">p in €</label><input type="range" id="pp" min="2.5" max="5" step="0.05" value="3"><div class="readout" id="pro"></div>',
  fig:(el,root)=>{const pl=P({W:640,H:320,x0:0,x1:2600,y0:-1500,y1:5000,l:56});const draw=p=>{const disc=9e-6-12e-6*(1.5-p),xm=disc>0?(0.003+Math.sqrt(disc))/6e-6:0,G=x=>p*x-K(x);el.innerHTML='<svg viewBox="0 0 640 320" role="img" aria-label="Gewinnfunktion">'+pl.axes([500,1000,1500,2000,2500],[-1000,1000,2000,3000,4000],'x','G(x)')+'<line x1="'+pl.sx(1500)+'" y1="'+pl.sy(-1500)+'" x2="'+pl.sx(1500)+'" y2="'+pl.sy(5000)+'" stroke="#33405A" stroke-dasharray="4 4"/><path d="'+pl.path(G,0,2600)+'" fill="none" stroke="#5CE1E6" stroke-width="3"/><circle cx="'+pl.sx(xm)+'" cy="'+pl.sy(G(xm))+'" r="7" fill="'+(Math.abs(xm-1500)<20?'#5BD38A':'var(--am)')+'"/></svg>';root.querySelector('#pro').innerHTML='<span>p = '+fmt(p,2)+' €</span><span>Maximum bei x ≈ '+Math.round(xm)+'</span>'};const r=root.querySelector('#pp');r.oninput=()=>draw(+r.value);draw(3)}}]},
{id:'28a2',label:'a2',type:'open',rows:4,rub:{min:6,need:1,crit:[{t:'Die Graphen von Kosten und Gewinn werden nur senkrecht verschoben.',any:[/verschieb|verschob|nach (oben|unten)|senkrecht|vertikal|parallel/i]},{t:'Die Fixkosten sind eine Konstante, die beim Ableiten wegfällt.',all:[/ableit|G'|K'|differenzi/i,/konstant|fixkosten|fix|1 ?000/i,/fällt|fallen|weg|null|\b0\b|verschwind|keine rolle|keinen einfluss|unabhängig|ändert sich nicht|gleich/i]},{t:'Die Kosten jeder weiteren Packung (Grenzkosten) bleiben gleich.',any:[/grenzkosten/i,/variable\w* kosten.{0,40}(gleich|unverändert|ändern sich nicht)/i]}],flags:[{re:/gewinn\w*\s+((bleibt|ist|wäre)\s+(gleich|unverändert|derselbe)|(gleich|unverändert)\s+(bleibt|ist))/i,msg:'Der Gewinn selbst wird größer. Gleich bleibt nur die Stelle, an der er am größten ist.'},{re:/nicht recht\b|unrecht|behauptung (ist|stimmt) (falsch|nicht)|stelle(\s+\S+){0,2}\s+(ändert|verändert|verschiebt|wandert) sich(?!,?\s+(\S+\s+)?(nicht|nie|nur nach))|(ändert|verändert|verschiebt) sich (\S+ )?die (maximum|maximal|extrem)?stelle(?!\s+(\S+\s+)?nicht)|maximum liegt (\S+ )?(woanders|anderswo)/i,msg:'Lisas Behauptung stimmt: Die Maximumstelle bleibt gleich. Begründen Sie, warum.',fatal:true},{re:/^(weil |da )?(die )?fixkosten (sind |spielen )?(egal|unwichtig|keine rolle)( spielen)?\.?$/i,msg:'Eine Behauptung ohne Grund ist noch keine Begründung.',fatal:true}]},
 q:'Dem Unternehmen <i>Pistazienwunder</i> gelingt es, die Fixkosten für die Produktion der Packungen zu senken. Alle anderen Rahmenbedingungen bleiben unverändert.<br><br>Lisa behauptet: „Obwohl die Fixkosten geringer sind, wird weiterhin bei einem Verkauf von 1 500 Pistazien-Packungen der maximale Gewinn erzielt.“<br><br><b>2)</b> Begründen Sie, warum Lisas Behauptung richtig ist.',
 hints:['Was passiert mit dem Graphen von G, wenn sich nur eine additive Konstante ändert?','Was passiert mit einer Konstante beim Ableiten?'],
 sol:'Der Graph der Kostenfunktion und der Graph der Gewinnfunktion werden durch die (Änderung der) Fixkosten nur in vertikaler Richtung verschoben. Daher ist die Maximumstelle unabhängig von den Fixkosten.<br>oder: Beim Ableiten der Gewinnfunktion fällt der Koeffizient weg, der sich aus den Fixkosten ergibt.',
 expl:'Wichtig ist das Argument, nicht die Wortwahl. „Die Fixkosten sind egal“ ohne Grund reicht nicht.',
 walk:()=>[
 {t:'Fixkosten verschieben',html:'<h3>Nur auf und ab</h3><p>Ziehen Sie die Fixkosten. Die Gewinnkurve rutscht nach oben oder unten, ihr höchster Punkt bleibt bei x = 1500.</p><label for="fk" class="b6" style="font-size:13px;color:var(--tx3)">Fixkosten in €</label><input type="range" id="fk" min="0" max="1000" step="50" value="1000"><div class="readout" id="fro"></div><div class="key">G′(x) = 3,75 − K′(x): Die Fixkosten fallen beim Ableiten weg.</div>',
  fig:(el,root)=>{const pl=P({W:640,H:320,x0:0,x1:2600,y0:-1500,y1:4000,l:56});const draw=F=>{const G=x=>3.75*x-(K(x)-1000+F),G0=x=>3.75*x-K(x);el.innerHTML='<svg viewBox="0 0 640 320" role="img" aria-label="Gewinnfunktion bei verschiedenen Fixkosten">'+pl.axes([500,1000,1500,2000,2500],[-1000,1000,2000,3000],'x','G(x)')+'<path d="'+pl.path(G0,0,2600)+'" fill="none" stroke="#33405A" stroke-width="2" stroke-dasharray="4 4"/><path d="'+pl.path(G,0,2600)+'" fill="none" stroke="#5CE1E6" stroke-width="3"/><line x1="'+pl.sx(1500)+'" y1="'+pl.sy(-1500)+'" x2="'+pl.sx(1500)+'" y2="'+pl.sy(4000)+'" stroke="#5BD38A" stroke-dasharray="4 4"/><circle cx="'+pl.sx(1500)+'" cy="'+pl.sy(G(1500))+'" r="7" fill="#5BD38A"/></svg>';root.querySelector('#fro').innerHTML='<span>Fixkosten '+F+' €</span><span style="color:var(--green)">Maximum bei 1500</span>'};const r=root.querySelector('#fk');r.oninput=()=>draw(+r.value);draw(1000)}}]},
{id:'28b1',label:'b1',type:'input',
 q:'Das Logo des Unternehmens <i>Pistazienwunder</i> hat die Form einer Pistazie in der Ansicht von der Seite (siehe nachstehende Abbildung).'+logoQ()+'Es gilt:<div class="formula">g<sub>1</sub>(x) = k<sub>1</sub> · x + d<sub>1</sub> mit −6 ≤ x ≤ −3<br>g<sub>2</sub>(x) = k<sub>2</sub> · x + d<sub>2</sub> mit 3 ≤ x ≤ 6<br>f(x) = −0,5 · x² + 10 mit −2 ≤ x ≤ 2</div>x, f(x), g<sub>1</sub>(x), g<sub>2</sub>(x) … Maße in Längeneinheiten (LE)<br>k<sub>1</sub>, k<sub>2</sub>, d<sub>1</sub>, d<sub>2</sub> … reelle Parameter<br><br>Der größere Teil des Logos wird von den Graphen der Funktionen g<sub>1</sub> und g<sub>2</sub> und zwei weiteren Strecken sowie von einem Halbkreis mit dem Mittelpunkt M = (0 | 0) und dem Radius r = 6 LE begrenzt.<br><br>Der kleinere Teil des Logos wird vom Graphen der Funktion f und von zwei Strecken begrenzt und ist in der Abbildung grau markiert dargestellt.<br><br>Die Eckpunkte des größeren Teils des Logos haben ganzzahlige Koordinaten.<br><br><b>1)</b> Berechnen Sie den Anteil p<sub>A</sub> des Flächeninhalts der grau markierten Fläche am gesamten Flächeninhalt des Logos in Prozent.',
 fields:[IN('<span class="b6">p<sub>A</sub> ≈</span>','<span class="b6">%</span>',120,'Anteil in Prozent')],
 grade:a=>{const v=num((a.v||[])[0]);if(isNaN(v))return no('Noch keine Zahl eingetragen.');if(inr(v,9.35,9.45))return ok('Richtig: rund 9,39 %.');if(inr(v,0.0935,0.0945))return ok('Richtig als Dezimalzahl: 0,0939… sind 9,39 %.');if(inr(v,10.3,10.4))return no('Bezug prüfen: Anteil am gesamten Logo, also grau plus großer Teil im Nenner.');return no('Noch nicht.')},
 hints:['Drei Flächen: grauer Teil, Vieleck darüber, Halbkreis darunter.','Grau: Fläche unter f minus Fläche unter den beiden Strecken von (−2|8) über (0|4) nach (2|8).'],
 sol:'Flächeninhalt der grau markierten Fläche: 2 · (∫<sub>0</sub><sup>2</sup> f(x) dx − 12) = '+fr(40,3)+'<br>p<sub>A</sub> = '+fr(fr(40,3),fr(40,3)+' + 18 · π + 72')+' = 9,39… %',
 walk:()=>{const pl=P({W:420,H:360,x0:-7,x1:7,y0:-6.5,y1:11,l:16,r:16,t:10,b:16});const fig=(el,hi)=>{el.innerHTML='<svg viewBox="0 0 420 360" role="img" aria-label="Logo mit hervorgehobener Teilfläche">'+pl.axes([-6,-3,3,6],[4,8],'','')+logo(pl,false,hi)+'</svg>'};return [
 {t:'Zerlegen',html:'<h3>Drei Teile</h3><p>Grauer Teil oben (magenta), das Vieleck aus g₁, g₂ und den Strecken (bernstein), der Halbkreis unten (cyan).</p><div class="seg" role="tablist" id="lt"><button role="tab" aria-selected="true" data-h="grey">grau</button><button role="tab" aria-selected="false" data-h="poly">Vieleck</button><button role="tab" aria-selected="false" data-h="semi">Halbkreis</button></div>',
  fig:(el,root)=>{const t=root.querySelector('#lt');const sel=h=>{t.querySelectorAll('button').forEach(b=>b.setAttribute('aria-selected',b.dataset.h===h));fig(el,h)};t.querySelectorAll('button').forEach(b=>b.onclick=()=>sel(b.dataset.h));sel('grey')}},
 {t:'Grauer Teil',html:'<h3>Integral minus Trapez</h3>'+HANDBTNS,
  fig:(el,root)=>{const pane=document.createElement('div');el.innerHTML='<svg viewBox="0 0 420 360" role="img" aria-label="Grauer Teil">'+pl.axes([-2,2],[4,8],'','')+logo(pl,false,'grey')+'<path d="M'+pl.sx(0)+' '+pl.sy(0)+' L'+pl.sx(0)+' '+pl.sy(4)+' L'+pl.sx(2)+' '+pl.sy(8)+' L'+pl.sx(2)+' '+pl.sy(0)+' Z" fill="rgba(255,181,71,.18)" stroke="var(--am)" stroke-dasharray="4 3"/></svg>';el.appendChild(pane);
   handStep([['∫<sub>0</sub><sup>2</sup> (−0,5x² + 10) dx = '+fr(56,3),'Fläche unter f, rechte Hälfte'],['Trapez unter der Strecke: '+fr('4 + 8',2)+' · 2 = 12','bernstein strichliert'],[fr(56,3)+' − 12 = '+fr(20,3),'rechte Hälfte grau'],['A<sub>grau</sub> = 2 · '+fr(20,3)+' = '+fr(40,3),'symmetrisch']])(pane,root)}},
 {t:'Großer Teil',html:'<h3>Vieleck und Halbkreis</h3><div class="eq" style="display:flex;flex-direction:column;gap:8px;font-size:15px"><span>Vieleck links: 15 + 9 + 12 = 36</span><span>Vieleck gesamt: 2 · 36 = 72</span><span>Halbkreis: '+fr('6² · π',2)+' = 18π</span></div><p style="margin-top:10px">Links in Streifen: von −6 bis −3 ein Dreieck (15), von −3 bis −2 ein Trapez (9), von −2 bis 0 ein Trapez (12).</p>',fig:el=>fig(el,'poly')},
 {t:'Anteil',html:'<h3>Teil durch Ganzes</h3><div class="eq" style="font-size:16px">p<sub>A</sub> = '+fr(fr(40,3),fr(40,3)+' + 72 + 18π')+' ≈ 0,0939</div><div class="key">p<sub>A</sub> ≈ 9,39 %</div><p>Im Nenner steht das ganze Logo, auch der graue Teil selbst.</p>',fig:el=>fig(el,'grey')}]}},
{id:'28b2',label:'b2',type:'lueck',pm:'[0 / ½ / 1 P.]',
 q:'<b>2)</b> Ergänzen Sie die Textlücken im nachstehenden Satz durch Ankreuzen des jeweils zutreffenden Satzteils so, dass eine richtige Aussage entsteht.',
 sentence:'Für die Funktionen g₁ und g₂ gilt: {1} und {2}.',g1:['k₁ = −k₂','k₁ = k₂','k₁ = −'+fr(1,'k₂')],g2:['d₁ = −d₂','d₁ = d₂','d₁ = −'+fr(1,'d₂')],ans:[0,1],
 hints:['Das Logo ist symmetrisch zur y-Achse.'],sol:'① k₁ = −k₂ &nbsp;&nbsp; ② d₁ = d₂',
 walk:()=>[{t:'Spiegeln',html:'<h3>Spiegelung an der y-Achse</h3><p>g₂ ist g₁ an der y-Achse gespiegelt. Die Steigung kippt ins Gegenteil, der Schnitt mit der y-Achse bleibt.</p><div class="eq" style="font-size:15px;display:flex;flex-direction:column;gap:6px"><span>g₁ durch (−6|0), (−3|10): k₁ = '+fr(10,3)+', d₁ = 20</span><span>g₂ durch (3|10), (6|0): k₂ = −'+fr(10,3)+', d₂ = 20</span></div><button class="btn sec sm" data-replay style="margin-top:12px">Spiegeln</button>',
  fig:el=>{const pl=P({W:420,H:360,x0:-7.5,x1:7.5,y0:-1,y1:22,l:16,r:16,t:10,b:16});const draw=k=>{const sx=1-2*k;el.innerHTML='<svg viewBox="0 0 420 360" role="img" aria-label="g1 wird an der y-Achse gespiegelt">'+pl.axes([-6,-3,3,6],[10,20],'x','')+'<line x1="'+pl.sx(-7)+'" y1="'+pl.sy(10/3*-7+20)+'" x2="'+pl.sx(0)+'" y2="'+pl.sy(20)+'" stroke="#33405A" stroke-dasharray="4 4"/><line x1="'+pl.sx(-6)+'" y1="'+pl.sy(0)+'" x2="'+pl.sx(-3)+'" y2="'+pl.sy(10)+'" stroke="#5CE1E6" stroke-width="3"/><line x1="'+pl.sx(-6*sx)+'" y1="'+pl.sy(0)+'" x2="'+pl.sx(-3*sx)+'" y2="'+pl.sy(10)+'" stroke="var(--am)" stroke-width="3"/><line x1="'+pl.sx(-6*sx)+'" y1="'+pl.sy(0)+'" x2="'+pl.sx(0)+'" y2="'+pl.sy(20)+'" stroke="var(--am)" stroke-dasharray="3 5" opacity=".6"/><circle cx="'+pl.sx(0)+'" cy="'+pl.sy(20)+'" r="6" fill="#5BD38A"/><text x="'+(pl.sx(0)+10)+'" y="'+(pl.sy(20)+4)+'" fill="#5BD38A" font-family="Schibsted Grotesk" font-size="12">d = 20</text></svg>'};const go=()=>anim(1600,draw);go();return go}}]}
]});

window.T2b_2026_05=T2;
window.TERMDATA=window.TERMDATA||{};window.TERMDATA['2026-05']=window.TERM={id:'2026-05',date:'11.05.2026',kind:'Haupttermin',tasks:[].concat(window.T1_2026_05.map(t=>Object.assign(t,{teil:1})),window.T2a_2026_05,T2)};
})();
/* Maturatrainer · Erklärungen mit animierter Abbildung, Teil 1, Haupttermin 06.05.2026 (OpenMath). Aufbau wie s3.js. */
(function(){
const {cv}=PK,B=VZ.board,fr=OM.fr,INK='#1F2A44',PEN='#1F4FBF',HI='#B4532A',GR='rgba(31,42,68,.38)';
const nf=v=>String(Math.round(v*100)/100).replace('.',',').replace('-','–');
const C=(n,k)=>{let r=1;for(let i=1;i<=k;i++)r=r*(n-k+i)/i;return r};
const tank=(V,x,lab1,lab2,o)=>{o=o||{};V.poly([[x,9],[x,4],[x+2.4,4],[x+2.4,9]],{open:1,w:2,c:o.c||INK,dl:o.dl||0});V.poly([[x+.1,(o.lv||7)],[x+.1,4.1],[x+2.3,4.1],[x+2.3,(o.lv||7)]],{fill:o.fill||'rgba(31,79,191,.2)',c:'none',dl:(o.dl||0)+.2});V.text(x+1.2,2.9,lab1,{a:'middle',it:1,c:o.c||INK,dl:(o.dl||0)+.3});V.text(x+1.2,1.6,lab2,{a:'middle',fs:12,c:o.c||INK,dl:(o.dl||0)+.4})};

const E={
/* 1 Zahlen */
A1:{viz:h=>B(h,{W:460,H:170,x0:-2.4,x1:4.4,y0:0,y1:4,l:10,r:10,t:6,b:6,label:'Zahlengerade',init:V=>{V.line(-2.3,2,4.3,2,{an:'',w:1.6});for(let i=-2;i<=4;i++){V.line(i,1.8,i,2.2,{an:'',w:1.4});V.text(i,2,String(i).replace('-','–'),{a:'middle',dy:18,fs:11,an:''})}}}),steps:[
 {t:'Zuerst ausrechnen',x:'Alle vier Zahlen enthalten √1,44, und diese Wurzel geht auf.',m:'√1,44 = 1,2',a:V=>{V.pt(1.2,2,{c:HI,lab:'1,2',a:'middle',dx:0,dy:-14})}},
 {t:'√1,44 = 1,2',x:'Positiv und mit endlicher Dezimaldarstellung.',m:'→ E'},
 {t:'π · √1,44 = π · 1,2 ≈ 3,77',x:'π bleibt irrational, auch mal 1,2.',m:'→ B',a:V=>{V.pt(1.2*Math.PI,2,{c:PEN,lab:'π · 1,2',a:'middle',dx:0,dy:-14})}},
 {t:'–√1,44 = –1,2',x:'Negativ, endliche Dezimaldarstellung.',m:'→ F',a:V=>{V.pt(-1.2,2,{c:PEN,lab:'–1,2',a:'middle',dx:0,dy:-14})}},
 {t:'1 : √1,44 = 1 : 1,2',x:'Das ergibt 5/6 = 0,8333…, eine periodische Zahl ohne endliche Dezimaldarstellung.',m:'→ D',a:V=>{V.pt(5/6,2,{c:PEN,lab:'0,833…',a:'middle',dx:0,dy:30})}},
 {t:'Übrig',x:'A (keine reelle Zahl) und C (negativ, periodisch) passen zu keiner der vier Zahlen.'}]},

/* 2 Punkt auf einer Geraden */
A2:{viz:h=>B(h,{W:460,H:150,x0:-0.4,x1:2.1,y0:0,y1:3,l:10,r:10,t:6,b:6,label:'Punkte R, S und T auf der Geraden',init:V=>{V.line(-0.35,1.5,2.05,1.5,{an:'',w:1.6,c:GR})}}),steps:[
 {t:'Was macht der Parameter m?',x:'Bei m = 0 ist man in R, bei m = 1 genau in S. m zählt also in Vielfachen der Strecke RS.',a:V=>{V.pt(0,1.5,{lab:'R',a:'middle',dx:0,dy:-12,it:1});V.text(0,1.5,'m = 0',{a:'middle',dy:24,fs:12,dl:.2});V.line(0,1.5,1,1.5,{c:PEN,w:3,dl:.3});V.pt(1,1.5,{lab:'S',a:'middle',dx:0,dy:-12,it:1,dl:.8});V.text(1,1.5,'m = 1',{a:'middle',dy:24,fs:12,dl:.9})}},
 {t:'Über S hinaus verlängern',x:'Dazu kommen zwei Drittel der Länge von RS.',a:V=>{V.line(1,1.5,5/3,1.5,{c:HI,w:3.4});V.text(4/3,1.5,'+ ⅔',{a:'middle',dy:-10,c:HI,w:600,dl:.5})}},
 {t:'Parameter von T',m:'m = 1 + '+fr(2,3)+' = '+fr(5,3),a:V=>{V.pt(5/3,1.5,{c:HI,lab:'T',a:'middle',dx:0,dy:-12,it:1});V.text(5/3,1.5,'m = 5/3',{a:'middle',dy:24,fs:12,c:HI,dl:.2})}},
 {t:'Eintragen',m:'T = R + '+fr(5,3)+' · RS'}]},

/* 3 Fruchtsäfte */
A3:{viz:h=>B(h,{W:460,H:250,x0:0,x1:12,y0:0,y1:10,l:6,r:6,t:6,b:6,label:'Zwei Säfte werden zu 50 Litern gemischt'}),steps:[
 {t:'Liter verteilen',x:'Von B kommen x Liter. Für A bleibt der Rest auf 50 Liter.',a:V=>{tank(V,0.6,'50 – x Liter','a %',{});tank(V,4.2,'x Liter','b %',{fill:'rgba(31,79,191,.35)',dl:.2})}},
 {t:'Fruchtmenge',x:'Ein Prozentsatz mal Liter ergibt die Liter Frucht.',m:fr('a','100')+' · (50 – x) + '+fr('b','100')+' · x',a:V=>{V.arrow(3.1,6.5,8,6.5,{c:GR,w:2});V.arrow(6.7,6.5,8,6.5,{c:GR,w:2,dl:.2});tank(V,8.4,'50 Liter','mind. c %',{c:HI,fill:'rgba(180,83,42,.25)',lv:8.2,dl:.4})}},
 {t:'Mindestens c %',x:'„Mindestens“ wird zu ≥. Rechts steht die Fruchtmenge, die 50 Liter mit c % enthalten.',m:fr('a','100')+' · (50 – x) + '+fr('b','100')+' · x ≥ '+fr('c','100')+' · 50'},
 {t:'Typische Fallen',x:'Bei a/100 · x sind A und B vertauscht. ≤ würde „höchstens“ bedeuten.'}]},

/* 4 Addition von Vektoren */
A4:{viz:h=>B(h,{W:300,H:360,x0:0,x1:9,y0:0,y1:11,l:10,r:10,t:10,b:10,label:'Kraftpfeile im Kästchengitter',init:V=>{for(let i=0;i<=9;i++)V.line(i,0,i,11,{an:'',w:1,c:'rgba(31,42,68,.13)'});for(let j=0;j<=11;j++)V.line(0,j,9,j,{an:'',w:1,c:'rgba(31,42,68,.13)'});V.line(0.3,2.9,8.7,7.1,{an:'',w:2.2,c:GR});V.text(8.4,6.6,'Unterlage',{a:'end',fs:11,c:GR,dy:16,an:''});V.arrow(4,6,4,1,{c:INK,an:''});V.arrow(4,6,2,10,{c:INK,an:''});V.pt(4,6,{lab:'M',dx:8,dy:-4,an:''});V.text(4,1.6,'F<tspan font-size="9" baseline-shift="sub">G</tspan>',{dx:6,it:1,an:''});V.text(2,9.6,'F<tspan font-size="9" baseline-shift="sub">N</tspan>',{dx:-24,it:1,an:''})}}),steps:[
 {t:'Kästchen zählen',x:'F<sub>G</sub> geht 5 Kästchen nach unten, F<sub>N</sub> 2 nach links und 4 nach oben.',m:'F<sub>G</sub> = '+cv(0,'–5')+', &nbsp;F<sub>N</sub> = '+cv('–2',4),a:V=>{V.line(4,6,4,1,{c:HI,w:3.4});V.line(4,6,2,10,{c:HI,w:3.4,dl:.6})}},
 {t:'Aneinanderhängen',x:'Addieren heißt: Den zweiten Pfeil an die Spitze des ersten hängen.',a:V=>{V.arrow(4,1,2,5,{c:PEN,an:'fade'});V.line(4,1,2,5,{c:PEN,w:2.4,d:'5 4',dl:.1})}},
 {t:'Summe einzeichnen',x:'Der Summenpfeil geht von M zur Spitze des angehängten Pfeils.',m:cv(0,'–5')+' + '+cv('–2',4)+' = '+cv('–2','–1'),a:V=>{V.arrow(4,6,2,5,{c:HI,w:3})}},
 {t:'Probe mit Gefühl',x:'F<sub>S</sub> liegt parallel zur schrägen Unterlage. Physikalisch ist das die Kraft, die den Körper hangabwärts zieht.'}]},

/* 5 Parallele Geraden */
A5:{viz:h=>B(h,{W:380,H:320,x0:-1,x1:6,y0:-1,y1:9,l:22,r:10,t:10,b:20,label:'Richtungsvektoren',init:V=>{V.axes([0,1,2,3,4,5],[0,2,4,6,8],'x','y')}}),steps:[
 {t:'Richtung von g',x:'g hat die Steigung 2: ein Schritt nach rechts, zwei nach oben.',m:'Richtungsvektor '+cv(1,2),a:V=>{V.arrow(0,0,1,2,{c:PEN})}},
 {t:'Parallel heißt Vielfaches',x:'Der Richtungsvektor (4|b) von h muss ein Vielfaches von (1|2) sein. Die erste Komponente zeigt den Faktor: 4 = 4 · 1.',a:V=>{for(let j=1;j<4;j++)V.arrow(j,2*j,j+1,2*j+2,{c:PEN,dl:j*.35})}},
 {t:'b berechnen',m:'b = 4 · 2 = 8',a:V=>{V.arrow(0,0,4,8,{c:HI,w:3});V.text(4,8,'(4 | 8)',{c:HI,dx:8,w:600,dl:.5})}}]},

/* 6 Sinuswert */
A6:{viz:h=>B(h,{W:320,H:300,x0:-1.35,x1:1.35,y0:-1.27,y1:1.27,l:8,r:8,t:8,b:8,label:'Einheitskreis mit P und Q',init:V=>{V.line(-1.3,0,1.3,0,{an:'',w:1.2});V.line(0,-1.22,0,1.22,{an:'',w:1.2});V.circ(0,0,1,{an:''});const c=Math.cos(140*Math.PI/180),s=Math.sin(140*Math.PI/180);V.line(0,0,c,s,{an:'',w:1.6});V.line(0,0,c,-s,{an:'',w:1.6});V.pt(c,s,{lab:'P',dx:-16,an:''});V.pt(c,-s,{lab:'Q',dx:-16,dy:16,an:''})}}),steps:[
 {t:'Sinus ist die Höhe',x:'sin(α) ist die y-Koordinate von P. Sie ist positiv.',a:V=>{const c=Math.cos(140*Math.PI/180),s=Math.sin(140*Math.PI/180);V.line(c,0,c,s,{c:HI,w:3.5});V.text(c,s/2,'sin(α)',{c:HI,a:'end',dx:-8,fs:12,dl:.5})}},
 {t:'Q ist gespiegelt',x:'Q liegt an der x-Achse gespiegelt: gleiche x-Koordinate, entgegengesetzte y-Koordinate.',a:V=>{const c=Math.cos(140*Math.PI/180),s=Math.sin(140*Math.PI/180);V.line(c,0,c,-s,{c:PEN,w:3.5});V.text(c,-s/2,'sin(β)',{c:PEN,a:'end',dx:-8,fs:12,dl:.5})}},
 {t:'Ergebnis',x:'Gleich lang, aber in die andere Richtung.',m:'sin(α) = –sin(β)'}]},

/* 7 Orangensaft */
A7:{viz:h=>B(h,{W:460,H:290,x0:800,x1:1250,y0:4000,y1:18500,l:46,r:12,t:10,b:24,label:'Gewinnfunktion G',init:V=>{V.axes([900,1000,1100,1200],[6000,10000,14000,18000],'x','G(x)');V.path(x=>-0.0001*x**3+0.2*x*x-75*x-10000,800,1250,{an:''})}}),steps:[
 {t:'Ansatz',x:'„Mindestens 16 000 €“ heißt G(x) ≥ 16 000.',m:'G(x) ≥ 16 000',a:V=>{V.line(800,16000,1250,16000,{c:HI,w:2.4,d:'6 4'})}},
 {t:'Mit Technologie lösen',x:'GeoGebra: <span class="b6">NLöse(G(x) = 16000)</span> oder Graph mit y = 16 000 schneiden.',m:'x₁ ≈ 1 050,8, &nbsp;x₂ ≈ 1 162,0',a:V=>{V.pt(1050.8,16000,{c:HI,lab:'1 050,8',a:'end',dx:-6,dy:-10});V.pt(1162,16000,{c:HI,lab:'1 162,0',dx:6,dy:-10,dl:.3})}},
 {t:'Was ist überhaupt möglich?',x:'Höchstens 1 100 hl pro Woche. Rechts davon gibt es keine Werte.',a:V=>{V.line(1100,4000,1100,18500,{c:PEN,w:2.4});V.poly([[1100,4000],[1250,4000],[1250,18500],[1100,18500]],{fill:'rgba(31,42,68,.08)',c:'none'})}},
 {t:'Intervall',x:'Gewinn mindestens 16 000 € und höchstens 1 100 hl.',m:'[1 050,8…; 1 100]',a:V=>{V.line(1050.8,4300,1100,4300,{c:HI,w:6})}}]},

/* 8 Geschwindigkeit */
A8:{viz:h=>B(h,{W:460,H:300,x0:0,x1:5.2,y0:0,y1:27,l:34,r:10,t:10,b:24,label:'Geschwindigkeit v',init:V=>{V.axes([0,1,2,3,4,5],[5,10,15,20,25],'t in s','v(t) in m/s')}}),steps:[
 {t:'Zwei Punkte',x:'Nach 2 s sind es 14 m/s, nach 4 s 18 m/s.',a:V=>{V.pt(2,14,{c:PEN,lab:'(2 | 14)',a:'end',dx:-8});V.pt(4,18,{c:PEN,lab:'(4 | 18)',dx:8,dy:12,dl:.3})}},
 {t:'Steigung',x:'In 2 Sekunden nimmt v um 4 m/s zu, pro Sekunde also um 2 m/s.',m:'a = '+fr('18 – 14','4 – 2')+' = 2',a:V=>{V.line(2,14,4,14,{c:GR,d:'4 4'});V.line(4,14,4,18,{c:HI,w:3,dl:.3});V.text(4,16,'+4',{c:HI,dx:6,w:600,dl:.5})}},
 {t:'v(3,5) berechnen',x:'Von 2 s bis 3,5 s vergehen 1,5 s.',m:'v(3,5) = 14 + 1,5 · 2 = 17',a:V=>{V.path(t=>2*t+10,0,5.2,{c:INK,w:1.6,d:'5 4',an:'fade'});V.pt(3.5,17,{c:HI,r:6,lab:'P = (3,5 | 17)',a:'end',dx:-10,dy:-6,dl:.4})}}]},

/* 9 Lineare Funktion */
A9:{viz:h=>B(h,{W:440,H:260,x0:-0.5,x1:5,y0:0,y1:4.2,l:12,r:10,t:10,b:20,label:'Lineare Funktion mit Schritten',init:V=>{V.axes([],[],'x','',{grid:false,lab:false});V.path(x=>0.6*x+0.6,-0.5,5,{an:''})}}),steps:[
 {t:'Ein Schritt nach rechts',x:'Bei einer linearen Funktion bringt jeder Schritt um 1 nach rechts genau a dazu.',m:'f(x + 1) = f(x) + a &nbsp;✓',a:V=>{V.line(2,1.8,3,1.8,{c:PEN});V.line(3,1.8,3,2.4,{c:HI,w:3,dl:.3});V.text(3,2.1,'+ a',{c:HI,dx:6,w:600,dl:.5})}},
 {t:'Ein Schritt nach links',x:'Dann geht es um a nach unten.',m:'f(x – 1) = f(x) – a &nbsp;✓',a:V=>{V.line(2,1.8,1,1.8,{c:PEN});V.line(1,1.8,1,1.2,{c:HI,w:3,dl:.3});V.text(1,1.5,'– a',{c:HI,dx:6,w:600,dl:.5})}},
 {t:'Die anderen',x:'f(0) = b, und b ≠ a. Zwei Schritte bringen 2 · a, nicht 2 · b. f(1) = a + b ist nicht a.'}]},

/* 10 Potenzfunktion */
A10:{steps:[
 {t:'Einsetzen',m:'f(1) = 1<sup>z</sup> = 1, &nbsp;f(2) = 2<sup>z</sup>'},
 {t:'Gleichung',m:'1 = 2 · 2<sup>z</sup> &nbsp;⇒&nbsp; 2<sup>z</sup> = '+fr(1,2)},
 {t:'z ablesen',x:'Ein Halb ist 2 hoch minus 1.',m:'z = –1'},
 {t:'Probe',m:'f(x) = '+fr(1,'x')+': &nbsp;f(1) = 1 = 2 · '+fr(1,2)+' = 2 · f(2)'}]},

/* 11 Indirekte Proportionalität */
A11:{viz:h=>B(h,{W:360,H:300,x0:0,x1:5.2,y0:0,y1:5.2,l:22,r:10,t:10,b:20,label:'Rechtecke mit gleichem Produkt r mal h',init:V=>{V.axes([1,2,3,4,5],[1,2,3,4,5],'r','h')}}),steps:[
 {t:'M konstant',x:'Dann ist auch r · h fix, nämlich M : (2π).',m:'r · h = '+fr('M','2π')+' = konstant'},
 {t:'Doppelt und halb',x:'Doppelter Radius, halbe Höhe. Das Produkt bleibt gleich.',a:V=>{[[1,4],[2,2],[4,1]].forEach((q,j)=>{V.poly([[0,0],[q[0],0],[q[0],q[1]],[0,q[1]]],{fill:'rgba(31,79,191,.12)',c:PEN,dl:j*.5});V.pt(q[0],q[1],{c:HI,dl:j*.5+.3})})}},
 {t:'Indirekt proportional',x:'Die Punkte liegen auf einer Hyperbel. Das gilt in beide Richtungen.',m:'h ↦ r(h) &nbsp;und&nbsp; r ↦ h(r)',a:V=>{V.path(r=>4/r,0.78,5.2,{c:HI})}},
 {t:'Die anderen',x:'Ist h fest, gilt M = 2πh · r: doppelter Radius, doppelte Mantelfläche. Das ist direkt proportional, ebenso zwischen M und h.'}]},

/* 12 Bakterien */
A12:{steps:[
 {t:'Stundenfaktor',x:'Pro Stunde wird mit 1,8 multipliziert.'},
 {t:'Minutenfaktor',x:'60 Minuten hintereinander mit demselben Faktor q ergeben 1,8.',m:'q<sup>60</sup> = 1,8 &nbsp;⇒&nbsp; q = 1,8<sup>1/60</sup> ≈ 1,0098'},
 {t:'Prozent',x:'Faktor minus 1 ergibt die Zunahme.',m:'1,0098 – 1 = 0,0098 ≈ 0,98 % pro Minute'},
 {t:'Typische Falle',x:'80 % : 60 ≈ 1,33 % ist falsch. Prozente beim exponentiellen Wachstum darf man nicht einfach aufteilen.'}]},

/* 13 Radfahren */
A13:{viz:h=>B(h,{W:360,H:220,x0:0,x1:4,y0:0,y1:2.6,l:10,r:10,t:10,b:22,label:'Anzahl 2013 und 2021',init:V=>{V.line(0.2,0,3.8,0,{an:'',w:1.4});V.text(1.2,0,'2013',{a:'middle',dy:15,fs:12,an:''});V.text(2.8,0,'2021',{a:'middle',dy:15,fs:12,an:''})}}),steps:[
 {t:'Um 100 % mehr',x:'Dazu kommt noch einmal die ganze Anzahl von 2013: doppelt so viele.',a:V=>{V.bar(1.2,0.9,1,{});V.bar(2.8,0.9,1,{dl:.3});V.bar(2.8,0.9,2,{c:HI,op:.35,dl:.7});V.text(2.8,1.5,'+100 %',{a:'middle',c:HI,w:600,dl:1})}},
 {t:'Quotient',m:fr('R<sub>2021</sub>','R<sub>2013</sub>')+' = 2'},
 {t:'Minus 1',x:'Der Term ist die relative Änderung.',m:'2 – 1 = 1, &nbsp;also 100 %'}]},

/* 14 Differenzen- und Differenzialquotient */
A14:{viz:h=>B(h,{W:420,H:260,x0:-1.2,x1:3.2,y0:-0.2,y1:5,l:16,r:10,t:10,b:20,label:'Sekante und Tangente',init:V=>{const f=x=>0.32*Math.exp(0.9*x)+0.25;V.axes([],[],'x','',{grid:false,lab:false});V.path(f,-1.2,2.75,{an:''});[[0.55,'x₁'],[1.95,'x₂']].forEach(q=>{V.line(q[0],0,q[0],f(q[0]),{c:GR,d:'4 4',an:''});V.text(q[0],0,q[1],{a:'middle',dy:15,it:1,an:''})})}}),steps:[
 {t:'a ist eine Sekantensteigung',x:'Der Differenzenquotient zwischen x₁ und x₂.',a:V=>{const f=x=>0.32*Math.exp(0.9*x)+0.25,m=(f(1.95)-f(0.55))/1.4;V.line(-0.2,f(0.55)-0.75*m,2.6,f(0.55)+2.05*m,{c:PEN,w:2.4});V.pt(0.55,f(0.55),{c:PEN,dl:.4});V.pt(1.95,f(1.95),{c:PEN,dl:.5})}},
 {t:'b und c sind dasselbe',x:'Zwei Schreibweisen für den Grenzwert bei x₂, also f′(x₂): die Tangentensteigung.',m:'b = c = f′(x₂)',a:V=>{const f=x=>0.32*Math.exp(0.9*x)+0.25,d=0.288*Math.exp(0.9*1.95);V.line(1.95-0.9,f(1.95)-0.9*d,1.95+0.45,f(1.95)+0.45*d,{c:HI,w:2.6})}},
 {t:'Vergleichen',x:'Der Graph wird immer steiler. Die Tangente bei x₂ ist steiler als die Sekante.',m:'a < b, &nbsp;b = c'}]},

/* 15 Autofahrt */
A15:{viz:h=>B(h,{W:460,H:130,x0:0,x1:460,y0:0,y1:130,l:0,r:0,t:0,b:0,label:'Weg, Geschwindigkeit, Beschleunigung'}),steps:[
 {t:'Ableitungskette',x:'Einmal ableiten ergibt die Geschwindigkeit, zweimal die Beschleunigung.',a:V=>{[['s','Weg'],['s′','Geschwindigkeit'],['s″','Beschleunigung']].forEach((q,j)=>{V.box(70+j*160,80,q[0],{a:'middle',wd:56,dl:j*.4,fs:15,w:700});V.text(70+j*160,40,q[1],{a:'middle',fs:12,dl:j*.4+.1});if(j)V.arrow(70+(j-1)*160+34,80-4,70+j*160-34,80-4,{c:GR,w:2,dl:j*.4-.15})})}},
 {t:'Momentanbeschleunigung',x:'Die Beschleunigung zum Zeitpunkt t₁.',m:'s″(t₁)',a:V=>{V.box(390,80,'s″',{a:'middle',wd:56,c:HI,fs:15,w:700})}},
 {t:'Der Bruch',x:'Ein Differenzenquotient ist eine mittlere Änderungsrate. Hier ändert sich die Geschwindigkeit s′, ihre mittlere Änderungsrate ist die mittlere Beschleunigung.',m:fr('s′(t₁) – s′(0)','t₁ – 0')+' = mittlere Beschleunigung'}]},

/* 16 Rennwagen */
A16:{viz:h=>B(h,{W:460,H:130,x0:0,x1:460,y0:0,y1:130,l:0,r:0,t:0,b:0,label:'Beschleunigung, Geschwindigkeit, Weg'}),steps:[
 {t:'Rückwärts denken',x:'a ist die Ableitung von v, v die Ableitung von s. Also zweimal integrieren.',a:V=>{[['a(t) = 6t'],['v(t) = ?'],['s(t) = ?']].forEach((q,j)=>{V.box(75+j*155,80,q[0],{a:'middle',wd:120,dl:j*.4});if(j)V.arrow(75+(j-1)*155+62,76,75+j*155-62,76,{c:GR,w:2,dl:j*.4-.15});if(j)V.text(75+(j-.5)*155,50,'∫',{a:'middle',fs:16,dl:j*.4})})}},
 {t:'Geschwindigkeit',x:'Die Konstante kommt aus der Startgeschwindigkeit v(0) = 35.',m:'v(t) = 3t² + C, &nbsp;v(0) = 35 &nbsp;⇒&nbsp; v(t) = 3t² + 35',a:V=>{V.box(230,80,'3t² + 35',{a:'middle',wd:120,c:PEN})}},
 {t:'Weg',x:'Noch einmal integrieren. s(0) = 0 macht die Konstante 0.',m:'s(t) = t³ + 35t',a:V=>{V.box(385,80,'t³ + 35t',{a:'middle',wd:120,c:HI})}}]},

/* 17 Untersummen */
A17:{viz:h=>B(h,{W:440,H:280,x0:-0.3,x1:4.4,y0:0,y1:5,l:16,r:10,t:10,b:20,label:'Untersummen mit 2 und 4 Rechtecken',init:V=>{V.axes([0,1,2,3,4],[],'x','',{grid:false});V.path(x=>0.25*x*x+0.5,-0.2,4.3,{an:''});V.text(4.1,4.6,'f',{it:1,an:''})}}),steps:[
 {t:'A₂',x:'Zwei Rechtecke der Breite 2, Höhe jeweils der linke Funktionswert. Weil f steigt, ist das der kleinste Wert.',m:'A₂ = 2 · (f(0) + f(2))',a:V=>{const f=x=>0.25*x*x+0.5;[0,2].forEach((x,j)=>V.poly([[x,0],[x+2,0],[x+2,f(x)],[x,f(x)]],{fill:'rgba(31,79,191,.18)',c:PEN,dl:j*.3}))}},
 {t:'A₄',x:'Vier schmalere Rechtecke. Jedes zweite ist höher als bei A₂.',m:'A₄ = f(0) + f(1) + f(2) + f(3)',a:V=>{const f=x=>0.25*x*x+0.5;[1,3].forEach((x,j)=>V.poly([[x,f(x-1)],[x+1,f(x-1)],[x+1,f(x)],[x,f(x)]],{fill:'rgba(180,83,42,.35)',c:HI,dl:j*.3}))}},
 {t:'Vergleich',x:'Die orangen Stücke kommen dazu.',m:'A₄ – A₂ = (f(1) – f(0)) + (f(3) – f(2)) > 0 &nbsp;⇒&nbsp; A₂ < A₄'},
 {t:'Und A?',x:'Beide Summen liegen unter dem Graphen. Die Fläche A ist größer.',m:'A > A₄',a:V=>{V.area(x=>0.25*x*x+0.5,0,4,{fill:'rgba(31,42,68,.08)'})}}]},

/* 18 Bestimmtes Integral */
A18:{viz:h=>B(h,{W:420,H:300,x0:-5.5,x1:5.6,y0:-4.6,y1:4.6,l:14,r:10,t:10,b:12,label:'Stückweise lineare Funktion f',init:V=>{V.axes([-5,-4,-3,-2,-1,0,1,2,3,4,5],[-4,-3,-2,-1,0,1,2,3,4],'x','');V.path(x=>x<=-1?-3:x>=1?3:3*x,-5.4,5.4,{an:'',n:400})}}),steps:[
 {t:'Von –3 bis –1',x:'Ein Rechteck unter der x-Achse: 2 breit, 3 hoch. Unter der Achse zählt es negativ.',m:'–6',a:V=>{V.poly([[-3,0],[-1,0],[-1,-3],[-3,-3]],{fill:'rgba(180,83,42,.3)',c:HI});V.text(-2,-1.5,'–6',{a:'middle',c:HI,w:700,dl:.4})}},
 {t:'Von –1 bis 1',x:'Zwei gleich große Dreiecke, eines unter, eines über der Achse. Sie heben sich auf.',m:'0',a:V=>{V.poly([[-1,0],[0,0],[-1,-3]],{fill:'rgba(180,83,42,.3)',c:HI});V.poly([[0,0],[1,0],[1,3]],{fill:'rgba(31,79,191,.25)',c:PEN,dl:.3})}},
 {t:'Von 1 bis 2',x:'Ein Rechteck über der Achse, 1 breit und 3 hoch.',m:'+3',a:V=>{V.poly([[1,0],[2,0],[2,3],[1,3]],{fill:'rgba(31,79,191,.25)',c:PEN});V.text(1.5,1.5,'+3',{a:'middle',c:PEN,w:700,dl:.4})}},
 {t:'Zusammen',m:'–6 + 0 + 3 = –3'}]},

/* 19 Gartenprodukte */
A19:{viz:h=>B(h,{W:440,H:280,x0:0,x1:3,y0:0,y1:60,l:40,r:10,t:10,b:30,label:'Säulendiagramm in Millionen Euro',init:V=>{V.axes([],[10,20,30,40,50,60],'','Mio. €');[['Pflanzen',48],['Geräte',12]].forEach((q,j)=>{V.bar(j+0.5,0.5,q[1],{an:'',op:.5});V.text(j+0.5,0,q[0],{a:'middle',dy:16,fs:12,an:''})});V.text(2.5,0,'sonstige',{a:'middle',dy:16,fs:12,an:''})}}),steps:[
 {t:'Bekannte Säule',x:'Gartenpflanzen sind 60 % und 48 Mio. €.',a:V=>{V.box(0.5,54,'60 % ↔ 48',{a:'middle',wd:96,c:PEN})}},
 {t:'1 % berechnen',m:'48 : 60 = 0,8 Mio. €'},
 {t:'Sonstige: 25 %',m:'25 · 0,8 = 20 Mio. €',a:V=>{V.bar(2.5,0.5,20,{c:HI,op:.85});V.text(2.5,20,'20',{a:'middle',dy:-6,c:HI,w:700,dl:.5})}},
 {t:'Probe',x:'Gartengeräte: 15 · 0,8 = 12. Passt zur zweiten Säule.'}]},

/* 20 Falsche Alarme */
A20:{viz:h=>B(h,{W:460,H:170,x0:0,x1:735,y0:0,y1:4,l:8,r:8,t:8,b:8,label:'735 Alarme aufgeteilt'}),steps:[
 {t:'Falsche Alarme',m:'735 – 165 = 570',a:V=>{V.poly([[0,2.6],[165,2.6],[165,3.4],[0,3.4]],{fill:'rgba(31,42,68,.25)',c:INK,an:'growx'});V.poly([[165,2.6],[735,2.6],[735,3.4],[165,3.4]],{fill:'rgba(31,79,191,.2)',c:PEN,an:'growx',dl:.3});V.text(82,3,'echt 165',{a:'middle',dy:4,fs:11,dl:.5});V.text(450,3,'falsch 570',{a:'middle',dy:4,fs:12,dl:.6})}},
 {t:'Kategorie B',x:'Ein Neunzehntel der falschen Alarme.',m:'570 : 19 = 30'},
 {t:'Kategorie C',m:'570 – 360 – 30 = 180',a:V=>{[[165,525,'A 360'],[525,555,''],[555,735,'C 180']].forEach((q,j)=>{V.poly([[q[0],1.0],[q[1],1.0],[q[1],1.8],[q[0],1.8]],{fill:j===2?'rgba(180,83,42,.35)':'rgba(31,79,191,.15)',c:j===2?HI:PEN,an:'growx',dl:j*.3});if(q[2])V.text((q[0]+q[1])/2,1.4,q[2],{a:'middle',dy:4,fs:12,c:j===2?HI:INK,dl:j*.3+.2})});V.text(540,1.0,'B 30',{a:'middle',dy:14,fs:10,dl:.6})}},
 {t:'Anteil an allen Alarmen',x:'Gefragt ist der Anteil an allen 735, nicht an den 570 falschen.',m:fr(180,735)+' = '+fr(12,49)+' ≈ 24,5 %'}]},

/* 21 Datenliste */
A21:{steps:[
 {t:'Summe der Werte',m:'20 · 46 = 920'},
 {t:'Änderung',x:'Aus 42 wird 48, die Summe wächst um 6.',m:'920 + 6 = 926'},
 {t:'Neues Mittel',m:'926 : 20 = 46,3'},
 {t:'Kürzer',x:'Die 6 verteilt sich auf 20 Werte: 6 : 20 = 0,3 mehr.'}]},

/* 22 Wahlumfrage */
A22:{steps:[
 {t:'Wer wurde befragt?',x:'a Personen haben geantwortet, b verweigert. Insgesamt a + b.'},
 {t:'Schätzwert',x:'Die relative Häufigkeit der Verweigerung schätzt die Wahrscheinlichkeit.',m:'p = '+fr('b','a + b')},
 {t:'Falle',x:'b/a vergleicht nur die beiden Gruppen, nicht mit allen Befragten.'}]},

/* 23 Spielwürfel */
A23:{viz:h=>B(h,{W:420,H:210,x0:0,x1:6,y0:0,y1:4,l:8,r:8,t:8,b:8,label:'Drei Reihenfolgen'}),steps:[
 {t:'Gerade Augenzahl',x:'2, 4 oder 6: drei von sechs.',m:'P(gerade) = '+fr(1,2)},
 {t:'Eine Reihenfolge',x:'Gerade, dann zweimal ungerade.',m:fr(1,2)+' · '+fr(1,2)+' · '+fr(1,2)+' = '+fr(1,8),a:V=>{['g','u','u'].forEach((t,j)=>V.box(0.8+j*0.9,3.3,t,{a:'middle',wd:30,c:t==='g'?HI:INK,dl:j*.15}))}},
 {t:'Alle Reihenfolgen',x:'Die gerade Zahl kann im 1., 2. oder 3. Wurf kommen.',a:V=>{[['u','g','u'],['u','u','g']].forEach((r,i)=>r.forEach((t,j)=>V.box(0.8+j*0.9,2.2-i*1.1,t,{a:'middle',wd:30,c:t==='g'?HI:INK,dl:i*.4+j*.12})));[3.3,2.2,1.1].forEach((y,i)=>V.text(3.6,y,'1/8',{dy:5,fs:13,dl:.8+i*.1}))}},
 {t:'Zusammen',m:'3 · '+fr(1,8)+' = '+fr(3,8)}]},

/* 24 Binomialverteilung */
A24:{viz:h=>B(h,{W:460,H:270,x0:4,x1:32,y0:0,y1:0.15,l:34,r:10,t:10,b:22,label:'Binomialverteilung mit n = 40',init:V=>{V.axes([5,10,15,20,25,30],[0.05,0.1],'k','');for(let k=5;k<=31;k++)V.bar(k,0.7,C(40,k)*0.44**k*0.56**(40-k),{an:'',op:.55})}}),steps:[
 {t:'Wo ist der Gipfel?',x:'Die höchsten Säulen liegen bei 17 und 18. Der Erwartungswert liegt also unter 20.',a:V=>{V.line(17.6,0,17.6,0.145,{c:HI,w:2.4,d:'6 4'});V.text(17.6,0.142,'E(X)',{c:HI,dx:6,fs:12,dl:.4});V.line(20,0,20,0.145,{c:GR,d:'3 4',dl:.2});V.text(20,0.12,'20',{dx:4,fs:11,dl:.4})}},
 {t:'p < 0,5',m:'E(X) = 40 · p < 20 &nbsp;⇒&nbsp; p < 0,5'},
 {t:'P(X > 40) = 0',x:'Bei 40 Versuchen gibt es höchstens 40 Erfolge.'},
 {t:'Die anderen',x:'1 – P(X ≤ 17) ist P(X ≥ 18), also die Säulen ab 18. Das ist etwas mehr als die Hälfte. P(9 ≤ X ≤ 27) ist fast 1, aber nicht genau 1.',a:V=>{for(let k=18;k<=31;k++)V.bar(k,0.7,C(40,k)*0.44**k*0.56**(40-k),{c:PEN,op:.9,dl:(k-18)*.04})}}]}
};
const TD=window.TERMDATA&&window.TERMDATA['2026-05'];
if(TD)TD.tasks.forEach(t=>t.items.forEach(it=>{if(E[it.id])it.erk=E[it.id]}));

/* GK-Vorschläge für Teil 2 (OpenMath, mit Stern) */
const GK2={"25a1": "AN 3.3*", "25a2": "FA 4.3*", "25b1": "FA 2.2*", "25c1": "WS 1.3*", "26a1": "AG 4.1*", "26a2": "AG 2.5*", "26a3": "FA 4.3*", "26b1": "WS 1.1*", "27a1": "AG 2.1*", "27a2": "FA 6.1*", "27b1": "AG 4.1*", "27c1": "WS 2.3*", "28a1": "AN 3.3*", "28a2": "AN 3.3*", "28b1": "AN 4.3*", "28b2": "FA 2.3*"};
if(TD)TD.tasks.forEach(t=>t.items.forEach(it=>{if(!it.gk&&GK2[it.id])it.gk=GK2[it.id]}));
})();
