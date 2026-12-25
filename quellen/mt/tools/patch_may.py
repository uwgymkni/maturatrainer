import re
d='/home/claude/mt/term/'
# ---- 26a2 ----
s=open(d+'t2.js').read()
old='<p style="opacity:.75;font-size:14px">Hier wählen Sie die drei Gleichungen aus. In der Matura schreiben Sie sie selbst auf.</p>'
assert old in s
s=s.replace(old,'<p style="opacity:.75;font-size:14px">Eine Gleichung pro Zeile, zum Beispiel h(8) = 2,4 oder 64a + 8b + c = 2,4.</p>')
i=s.index(" opts:['h(8) = 2,4','h(0,5) = 8'");j=s.index(" hints:['Die Flugbahn beginnt bei B.'",i)
new=r""" widget(el,a,ch,lock){el.innerHTML='<textarea class="inp" style="min-height:120px;font-family:\'B612 Mono\',monospace" aria-label="Gleichungssystem, eine Gleichung pro Zeile"'+(lock?' disabled':'')+' placeholder="I: …&#10;II: …&#10;III: …" autocapitalize="off" spellcheck="false"></textarea><div class="pv" id="pv26a2"></div>';const ta=el.querySelector('textarea');ta.value=a.text||'';
   const pv=el.querySelector('#pv26a2'),up=()=>{const L=String(a.text||'').split(/\n|;/).map(x=>x.trim()).filter(Boolean);pv.innerHTML=L.length?L.map((l,k)=>'<div><span class="lb">'+['I','II','III','IV','V'][k]+'</span>'+(PK.linEq(l,H26,['a','b','c'])?'lesbar':'<span style="color:#B4321B">nicht lesbar: genau ein Gleichheitszeichen, Unbekannte a, b, c</span>')+'</div>').join(''):''};
   ta.oninput=()=>{a.text=ta.value;a.set=a.text.trim()?1:null;ch();up()};up();if(!lock)el.appendChild(PK.symBar(el))},
 grade:a=>{const L=String(a.text||'').split(/\n|;/).map(x=>x.trim()).filter(Boolean);if(!L.length)return no('Noch keine Gleichung eingetragen.');const V=L.map(l=>PK.linEq(l,H26,['a','b','c']));
   const bad=V.findIndex(v=>!v);if(bad>=0)return no('Zeile '+(bad+1)+' kann ich nicht lesen. Pro Zeile eine Gleichung mit genau einem Gleichheitszeichen.');
   const has=E=>V.some(v=>PK.sameEq(v,E)),extra=V.filter(v=>!E26.some(E=>PK.sameEq(v,E)));let p=(has(E26[0])&&has(E26[1])?.5:0)+(has(E26[2])?.5:0);
   if(V.some(v=>PK.sameEq(v,PK.linEq('h(10.5)=8',H26,['a','b','c']))))return [has(E26[2])?.5:0,'Bei x = 10,5 ist der Blobber auf 65 % von 8 m, also 5,2 m.'];
   if(extra.length&&p>0)return [0,'Eine Gleichung passt nicht zum Sachverhalt. Ein System mit einer falschen Gleichung zählt laut Korrekturheft nicht.'];
   return [p,p===1?'Richtig: I, II und III.':p===.5?(has(E26[2])?'Die Ableitungsbedingung stimmt. Welche zwei Punkte liegen sicher auf der Flugbahn?':'Die beiden Punkte stimmen. Was gilt am höchsten Punkt für die Steigung?'):'Noch nicht. Der Jumper J liegt nicht auf der Flugbahn des Blobbers.']},
"""
s=s[:i]+new+s[j:]
# Hilfsdaten vor T2.push von 26 einfügen
k=s.index("T2.push({nr:26")
s=s[:k]+"const H26={\"h'\":'2*a*@+b',h:'a*@^2+b*@+c'},E26=['64a+8b+c=2.4','110.25a+10.5b+c=5.2','21a+b=0'].map(e=>PK.linEq(e,{},['a','b','c']));\n"+s[k:]
open(d+'t2.js','w').write(s)

# ---- 27b1 + 28a2 ----
s=open(d+'t3.js').read()
old='<b>1)</b> Zeichnen Sie in der obigen Abbildung den Winkel ψ ein. <span style="opacity:.75">(Tippen Sie auf den Winkel, den Sie einzeichnen würden.)</span>'
assert old in s
s=s.replace(old,'<b>1)</b> Zeichnen Sie in der obigen Abbildung den Winkel ψ ein. <span style="opacity:.75">(Drei Punkte antippen: Scheitel, dann je einen Punkt auf den beiden Schenkeln. Ecken und Mittelpunkt rasten ein.)</span>')
i=s.index(" widget(el,a,ch,lock){const draw=()=>{const o=octa(),V=o.V,C=o.c;const cand=");j=s.index(" hints:['Im gleichschenkligen Dreieck aus r, r und a",i)
new=r""" widget(el,a,ch,lock){a.pts=a.pts||[];let hov=null;const o0=octa(),V=o0.V,C=o0.c,snap=p=>{let b=null,bd=16;V.concat([C]).forEach(q=>{const dd=Math.hypot(q[0]-p[0],q[1]-p[1]);if(dd<bd){bd=dd;b=q}});return b?[b[0],b[1]]:[Math.round(p[0]),Math.round(p[1])]};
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
"""
s=s[:i]+new+s[j:]
# 28a2 -> open mit Vorbewertung
old="{id:'28a2',label:'a2',type:'self',"
assert old in s
s=s.replace(old,"{id:'28a2',label:'a2',type:'open',rows:4,rub:{min:6,need:1,crit:[{t:'Die Graphen von Kosten und Gewinn werden nur senkrecht verschoben.',any:[/verschieb|verschob|nach (oben|unten)|senkrecht|vertikal|parallel/i]},{t:'Die Fixkosten sind eine Konstante, die beim Ableiten wegfällt.',all:[/ableit|G'|K'|differenzi/i,/konstant|fixkosten|fix|1 ?000/i,/fällt|fallen|weg|null|\\b0\\b|verschwind|keine rolle|keinen einfluss|unabhängig|ändert sich nicht|gleich/i]},{t:'Die Kosten jeder weiteren Packung (Grenzkosten) bleiben gleich.',any:[/grenzkosten/i,/variable\\w* kosten.{0,40}(gleich|unverändert|ändern sich nicht)/i]}],flags:[{re:/gewinn\\w*\\s+(bleibt|ist|wäre)\\s+(gleich|unverändert|derselbe|gleich groß)/i,msg:'Der Gewinn selbst wird größer. Gleich bleibt nur die Stelle, an der er am größten ist.'},{re:/^(weil |da )?(die )?fixkosten (sind |spielen )?(egal|unwichtig|keine rolle)( spielen)?\\.?$/i,msg:'Eine Behauptung ohne Grund ist noch keine Begründung.',fatal:true}]},")
old='<p style="opacity:.75;font-size:14px">Begründungen bewerten Sie selbst: Lösung ansehen und vergleichen.</p>'
if old in s: s=s.replace(old,'')
else: print('note: 28a2 hint text not found exactly')
open(d+'t3.js','w').write(s)
print('ok')
