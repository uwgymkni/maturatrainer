from lib import *
AXF="""const axf=(l,r,t,b,X0,X1,dx,Y0,Y1,dy,lx,ly)=>{const sx=x=>l+(x-X0)*(r-l)/(X1-X0),sy=y=>b-(y-Y0)*(b-t)/(Y1-Y0);let s='';
  for(let x=X0;x<=X1+1e-9;x+=dx)s+='<line x1="'+sx(x)+'" y1="'+t+'" x2="'+sx(x)+'" y2="'+b+'" stroke="'+(Math.abs(x)<1e-9?AX:GRID)+'" stroke-width="'+(Math.abs(x)<1e-9?1.6:1)+'"/>'+T(sx(x),b+20,ns(x),{a:'middle',c:TX3,s:13});
  for(let y=Y0;y<=Y1+1e-9;y+=dy)s+='<line x1="'+l+'" y1="'+sy(y)+'" x2="'+r+'" y2="'+sy(y)+'" stroke="'+(Math.abs(y)<1e-9?AX:GRID)+'" stroke-width="'+(Math.abs(y)<1e-9?1.6:1)+'"/>'+T(l-8,sy(y)+5,ns(y),{a:'end',c:TX3,s:13});
  return {s:s+T(r,b+36,lx,{a:'end',c:TX3,s:13,f:'Inter'})+T(l+8,t+4,ly,{c:TX3,s:13,f:'Inter'}),sx,sy}};
"""
if __name__=='__main__':
    c=Co('fa2')
    c.w('FA 2.1','darst')['ctx']='Zwei Messwerte genügen, um eine Gerade festzulegen. Ziehen Sie daran und sehen Sie, was sich mitbewegt.'
    c.chk('FA 2.1',0,kind='term',chk='kerze',a='Die Kerze verliert 6 cm in 120 min, also 0,05 cm pro Minute: $L(t)=10-0{,}05\\cdot t$.')
    c.ins('FA 2.2',0,{'t':'widget','id':'zweip','web':True,'fig':'zweip','anim':'zweip','pcap':'','ctx':'Beim Radverleih zahlt man eine Grundgebühr und einen festen Preis pro Stunde. Bekannt sind nur zwei Rechnungen.','caption':'Drehen Sie die Gerade um den ersten Punkt, bis sie auch durch den zweiten geht. Dann zurück bis 0.'})
    w=c.b('FA 2.2','weg');w.update(title='Grundgebühr und Preis pro Kubikmeter',q='Ein Haushalt zahlt für 40 m³ Wasser 112 €, für 70 m³ 172 €. Die Kosten bestehen aus einer Grundgebühr und einem festen Betrag pro m³. Bestimmen Sie beides.',
      steps=[['$k=\\frac{172-112}{70-40}=\\frac{60}{30}=2$','€ pro m³'],['$d=112-40\\cdot 2=32$','Grundgebühr']],erg='Grundgebühr 32 €, 2 € pro m³: $K(x)=2x+32$.')
    c.w('FA 2.3','kd')['ctx']='Eine Taxifahrt: $d$ ist die Grundgebühr, $k$ der Preis pro Kilometer.'
    w=c.w('FA 2.4','schritt');w['ctx']='Ein Schwimmbecken wird gefüllt oder geleert. Der Wasserstand ändert sich jede Stunde um denselben Betrag $k$ (in Dezimetern).'
    w['caption']='Stellen Sie ein, wie viele Stunden $h$ vergehen und um wie viel sich der Stand pro Stunde ändert.'
    c.chk('FA 2.5',0,q='Ein Tank wird gefüllt. Nach 2 min sind 70 L drin, nach 5 min 145 L, nach 8 min 220 L. Kann der Füllvorgang durch eine lineare Funktion beschrieben werden? Wählen Sie die richtige Begründung.',
      mc={'o':['Ja, denn in gleich langen Zeiten kommt gleich viel dazu.','Ja, denn die Menge wird immer größer.','Nein, denn 145 L ist nicht das 2,5-Fache von 70 L.','Nein, denn $220:145$ ist nicht gleich $145:70$.','Nein, denn der Tank war am Anfang nicht leer.'],'r':[0]})
    c.w('FA 2.6','prop')['ctx']='Äpfel kaufen: Man zahlt pro Kilo. Eine Wohnung ausmalen: Mehrere Leute teilen sich die Arbeit.'
    c.save()
    j=Js('fa2')
    i=j.s.index("/* ---");j.s=j.s[:i]+AXF+j.s[i:]
    # Schwimmbecken statt Baum mit negativen Höhen
    j.one("function schritt(fig,ctl){let h=4,k=0.5;const d=1,x0v=-6,o={x0:-8,x1:4,y0:-4,y1:5,l:22,t:12,U:32,lab:2,id:'scc'};\n  const draw=()=>{const g=grid(o),f=x=>k*x+d;let s='<svg viewBox=\"0 0 430 322\" role=\"img\" aria-label=\"Treppe auf einer Geraden\">'+g.s+g.path(f,CY,2.6);",
      "function schritt(fig,ctl){let h=4,k=0.5;const d=4,x0v=2;\n  const draw=()=>{const g=axf(52,606,18,270,0,10,1,0,9,1,'Zeit in h','Wasserstand in dm'),f=x=>k*x+d;let s='<svg viewBox=\"0 0 640 312\" role=\"img\" aria-label=\"Wasserstand steigt oder fällt Stunde für Stunde\"><path d=\"M'+g.sx(0)+' '+g.sy(0)+' L'+g.sx(0)+' '+g.sy(f(0))+' L'+g.sx(10)+' '+g.sy(f(10))+' L'+g.sx(10)+' '+g.sy(0)+'Z\" fill=\"#2F6FB5\" opacity=\".2\"/>'+g.s+'<line x1=\"'+g.sx(0)+'\" y1=\"'+g.sy(f(0))+'\" x2=\"'+g.sx(10)+'\" y2=\"'+g.sy(f(10))+'\" stroke=\"'+CY+'\" stroke-width=\"3\"/>';")
    j.one("+T(g.sx(xa+1)+4,(g.sy(f(xa))+g.sy(f(xa+1)))/2+4,(k>=0?'+':'')+ns(k),{c:AM,s:11,w:700})}","+(k&&h<=5?T(g.sx(xa+1)+6,(g.sy(f(xa))+g.sy(f(xa+1)))/2+5,(k>0?'+':'')+ns(k),{c:AM,s:13,w:700}):'')}")
    j.one("r=\"5\" fill=\"'+NE+'\"/>'+T(g.sx(x0v),g.sy(f(x0v))+20,'−6',{a:'middle',c:NE,s:12})+","r=\"6\" fill=\"'+NE+'\"/>'+T(g.sx(x0v),g.sy(f(x0v))-14,ns(f(x0v))+' dm',{a:'middle',c:NE,s:14,w:700})+")
    j.one("T(g.sx(x0v+h),g.sy(f(x0v+h))-12,ns(x0v+h),{a:'middle',c:AM,s:12,w:700})","T(g.sx(x0v+h),g.sy(f(x0v+h))-14,ns(f(x0v+h))+' dm',{a:x0v+h>9?'end':'middle',c:AM,s:14,w:700})")
    j.one("tex('f('+ns(x0v+h).replace('−','-')+')-f(-6)='+h+'\\\\cdot k='+nt(h*k),true)","tex('f('+(x0v+h)+')-f(2)='+h+'\\\\cdot k='+nt(h*k),true)")
    j.one("(h===1?'Ein Schritt nach rechts bringt':h+' Schritte nach rechts, jeder bringt')+' k = '+ns(k)+'. Zusammen '+h+' · k. Umgekehrt: Wenn f(b) − f(−6) = 4 · k ist, liegt b vier Schritte rechts von −6, also b = −2.'",
      "(h===1?'Eine Stunde bringt':h+' Stunden, jede bringt')+' k = '+ns(k)+' dm. Zusammen '+h+' · ('+ns(k)+') = '+ns(h*k)+' dm. Wo man zu zählen beginnt, ist egal.'")
    j.one("rng('Schritte h','h',1,9,1,h)+rng('k','k',-0.5,1,0.25,k)","rng('Stunden h','h',1,8,1,h)+rng('k','k',-0.5,0.5,0.25,k)")
    j.one("sweep('[data-r=\"h\"]',1,9,2600,1,","sweep('[data-r=\"h\"]',1,8,2600,1,");j.one("sweep('[data-r=\"h\"]',9,3,800,1,done)","sweep('[data-r=\"h\"]',8,4,800,1,done)")
    j.one("yes:'6 Schritte, jeder bringt $k=0{,}5$: zusammen $6\\\\cdot 0{,}5=3$.'","yes:'6 Stunden, jede bringt $k=0{,}5$ dm: zusammen $6\\\\cdot 0{,}5=3$ dm.'")
    j.one("{q:'Bei welchem $k$ bringt jeder Schritt **nichts** dazu?'","{q:'Bei welchem $k$ ändert sich der Wasserstand **nicht**?'")
    j.one("{q:'Jetzt soll es bei jedem Schritt um **0,5 hinuntergehen**.'","{q:'Jetzt soll der Stand jede Stunde um **0,5 dm sinken**.'")
    j.one("window.GKW=window.GKW||{};const AUF={" if "window.GKW=window.GKW||{};const AUF={" in j.s else "const AUF={","""/* ---------------------------------------------------------------- Zwei Werte: k und d finden (FA 2.2) */
function zweip(fig,ctl){const F=[{n:'Radverleih',P:[2,11],Q:[5,20],X:7,Y:30,dy:5,lx:'Stunden',ly:'Preis in €',k:3,d:5,k0:1,ks:[-1,6],kt:'€ pro Stunde',dt:'Grundgebühr'},{n:'Tank',P:[1,44],Q:[4,20],X:7,Y:60,dy:10,lx:'Stunden',ly:'Inhalt in L',k:-8,d:52,k0:-2,ks:[-12,4],kt:'L pro Stunde',dt:'Inhalt am Anfang'}];
  let c=0,k=F[0].k0,bk=false;
  const draw=()=>{const f=F[c],P=f.P,Q=f.Q,g=axf(54,606,18,270,0,f.X,1,0,f.Y,f.dy,f.lx,f.ly),y=x=>P[1]+k*(x-P[0]),hit=Math.abs(k-f.k)<1e-9,{sx,sy}=g;if(!hit)bk=false;
    let s='<svg viewBox="0 0 640 312" role="img" aria-label="Gerade durch zwei bekannte Werte"><defs><clipPath id="zpc"><rect x="54" y="18" width="552" height="252"/></clipPath></defs>'+g.s+'<line clip-path="url(#zpc)" x1="'+sx(0)+'" y1="'+sy(y(0))+'" x2="'+sx(f.X)+'" y2="'+sy(y(f.X))+'" stroke="'+(hit?CY:NE)+'" stroke-width="'+(hit?3.4:2.4)+'"/>';
    if(hit){s+='<path d="M'+sx(P[0])+' '+sy(P[1])+' L'+sx(Q[0])+' '+sy(P[1])+' L'+sx(Q[0])+' '+sy(Q[1])+'" fill="none" stroke="'+AM+'" stroke-width="2.6"/>'+T((sx(P[0])+sx(Q[0]))/2,sy(P[1])+(k>0?20:-10),'+'+(Q[0]-P[0]),{a:'middle',c:AM,s:15,w:700})+T(sx(Q[0])+10,(sy(P[1])+sy(Q[1]))/2+5,(k>0?'+':'−')+Math.abs(Q[1]-P[1]),{c:AM,s:15,w:700})}
    if(bk){let q='M'+sx(P[0])+' '+sy(P[1]);for(let x=P[0];x>0;x--)q+=' L'+sx(x-1)+' '+sy(y(x))+' L'+sx(x-1)+' '+sy(y(x-1));s+='<path d="'+q+'" fill="none" stroke="'+AM+'" stroke-width="2" stroke-dasharray="5 4"/><circle cx="'+sx(0)+'" cy="'+sy(f.d)+'" r="8" fill="'+AM+'"/>'+T(sx(0)+14,sy(f.d)+(k>0?22:-12),'d = '+f.d,{c:AM,s:16,w:700})}
    [P,Q].forEach((p,i)=>s+='<circle cx="'+sx(p[0])+'" cy="'+sy(p[1])+'" r="8" fill="'+(i&&!hit?'#0A1120':CY)+'" stroke="'+CY+'" stroke-width="3"/>'+T(sx(p[0])+(k>0||c===0?-12:12),sy(p[1])-12,'('+p[0]+' | '+p[1]+')',{a:c===0?'end':'start',c:NE,s:14,w:700}));
    fig.innerHTML=s+'</svg>';
    ctl.querySelector('.ex').innerHTML=hit?tex('k=\\\\frac{'+Q[1]+'-'+P[1]+'}{'+Q[0]+'-'+P[0]+'}=\\\\frac{'+(Q[1]-P[1])+'}{'+(Q[0]-P[0])+'}='+f.k)+(bk?'<br>'+tex('d='+P[1]+'-'+P[0]+'\\\\cdot '+(f.k<0?'('+f.k+')':f.k)+'='+f.d):''):tex('k='+nt(k));
    ctl.querySelector('.bhelp').innerHTML=!hit?'Mit k = '+ns(k)+' ist man nach '+Q[0]+' Stunden bei '+ns(y(Q[0]))+' statt bei '+Q[1]+'.':bk?f.dt+': '+f.d+(c?' L':' €')+'. Die Gleichung lautet f(x) = '+ns(f.k)+' · x + '+f.d+'.':'Beide Werte passen: '+ns(f.k)+' '+f.kt+'. Gehen Sie jetzt zurück bis 0.';
    const b=ctl.querySelector('[data-bk]');b.disabled=!hit;b.setAttribute('aria-pressed',bk);const r=ctl.querySelector('[data-r]');r.min=f.ks[0];r.max=f.ks[1];r.value=k;ctl.querySelector('[data-rv]').textContent=ns(k);GKUTIL.st(fig,{c,k,hit,bk})};
  ctl.innerHTML='<div class="ctl">'+seg(F.map((f,i)=>[i,f.n]),0,'data-c')+'</div><div class="ctl">'+rng('k','k',-1,6,0.5,k)+'</div><div class="ctl"><button type="button" class="btn sec" data-bk>zurück bis 0</button></div><div class="ex"></div><div class="bhelp on"></div>';
  const cw=i=>{c=i;k=F[i].k0;bk=false;press(ctl,'data-c',ctl.querySelector('[data-c="'+i+'"]'));draw()};
  ctl.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>cw(+b.dataset.c));ctl.querySelector('[data-r]').oninput=e=>{k=+e.target.value;draw()};ctl.querySelector('[data-bk]').onclick=()=>{bk=!bk;draw()};draw();
  GKUTIL.play(fig,ctl,(Q,done)=>{cw(0);Q.tween(2400,q=>{k=Math.round((-1+4*q)*2)/2;draw()},()=>Q.wait(1400,()=>{bk=true;draw();Q.wait(2200,()=>{cw(0);done()})}))})}

/* ---------------------------------------------------------------- Term-Check Kerze (FA 2.1) */
function kerze(str){const f=GKUTIL.ev(str,['t','x']);if(!String(str||'').trim())return [0,'Noch keine Gleichung eingetragen.'];if(!f)return [0,'Den Term kann ich nicht lesen. Beispiel: 10 − 0,05 · t'];
  const v=t=>f({t,x:t}),same=g=>[0,30,120].every(t=>Math.abs(v(t)-g(t))<1e-6);if(same(t=>10-.05*t))return [1,'Richtig: 10 cm am Anfang, pro Minute 0,05 cm weniger.'];
  if(same(t=>10+.05*t))return [0,'Dann würde die Kerze länger. Sie wird kürzer, also ist die Steigung negativ.'];if(same(t=>10-6*t))return [0,'6 cm ist der Verlust in 120 Minuten. Gesucht ist der Verlust pro Minute.'];if(same(t=>10-20*t))return [0,'120 : 6 = 20 sind Minuten pro Zentimeter. Gesucht sind Zentimeter pro Minute: 6 : 120.'];if(Math.abs(v(0)-10)<1e-9)return [0,'Der Anfangswert stimmt. Wie viele Zentimeter verschwinden pro Minute?'];return [0,'Noch nicht. Probe: L(0) muss 10 sein und L(120) muss 4 sein.']}

"""+("window.GKW=window.GKW||{};const AUF={" if "window.GKW=window.GKW||{};const AUF={" in j.s else "const AUF={")+"""
 zweip:[
  {q:'Drehen Sie die Gerade, bis sie durch **beide Punkte** geht.',ok:s=>s.c===0&&s.hit,tip:'3 Stunden mehr kosten 9 € mehr.',yes:'$k=\\\\frac{9}{3}=3$: Jede Stunde kostet 3 €. Die Grundgebühr fällt beim Unterschied heraus.'},
  {q:'Tippen Sie auf „zurück bis 0“.',ok:s=>s.c===0&&s.bk,yes:'2 Stunden zurück, jede 3 € weniger: $11-2\\\\cdot 3=5$. Das ist $d$.'},
  {q:'Fall **Tank**: Treffen Sie beide Werte.',ok:s=>s.c===1&&s.hit,tip:'In 3 Stunden sind 24 L abgeflossen.',yes:'$k=\\\\frac{20-44}{3}=-8$: Pro Stunde fließen 8 L ab. Das Minus gehört dazu.'}],""")
    j.one("GKW.fa2={darst,","GKW.fa2={darst,zweip,");j.one("chk:{mai8}","chk:{mai8,kerze}")
    j.save()
    # ---------- FA 3
    c=Co('fa3')
    c.w('FA 3.1','potenz')['ctx']='Fläche, Volumen, Fahrzeit, Helligkeit: Hinter vielen Zusammenhängen steckt eine Potenzfunktion. Wählen Sie eine Hochzahl.'
    c.chk('FA 3.1',0,q='Der Graph von $f(x)=a\\cdot x^z$ mit $a>0$ liegt nur im I. und III. Quadranten und nähert sich beiden Achsen. Welche Hochzahlen $z$ sind möglich?',mc={'o':['$z=-3$','$z=-2$','$z=-1$','$z=1$','$z=3$'],'r':[0,2]})
    c.ins('FA 3.2',0,{'t':'widget','id':'param','web':True,'fig':'param','anim':'param','pcap':'','ctx':'Gegeben sind zwei Punkte eines Graphen $f(x)=a\\cdot x^z$. Gesucht sind $a$ und die Hochzahl $z$.','caption':'Stellen Sie $a$ und $z$ so ein, dass der Graph durch beide Punkte geht.'})
    w=c.b('FA 3.2','weg');w.update(q='$f(x)=a\\cdot x^z$ mit $f(1)=5$ und $f(2x)=8\\cdot f(x)$ für alle $x$. Geben Sie $a$ und $z$ an.',steps=[['$f(1)=a\\cdot 1^z=a=5$',''],['$f(2x)=a\\cdot 2^z\\cdot x^z=2^z\\cdot f(x)$',''],['$2^z=8=2^3$, also $z=3$','']],erg='$a=5$, $z=3$, also $f(x)=5x^3$.')
    c.w('FA 3.3','potab')['ctx']='Die Helligkeit einer Lampe nimmt mit dem Abstand ab wie $a\\cdot x^{-2}$. Eine stärkere Lampe ändert $a$, zusätzliches Tageslicht ist $b$.'
    c.chk('FA 3.3',0,src='SRP 19.09.2023, Aufgabe 9 (zum Ankreuzen)',q='Gegeben ist $f(x)=a\\cdot x^2+b$ mit $a,b\\in\\mathbb{R}\\setminus\\{0\\}$. Welche Bedingung sorgt dafür, dass $f$ genau zwei reelle Nullstellen hat?',mc={'o':['$a>0$ und $b>0$','$a<0$ und $b<0$','$a\\cdot b<0$','$a\\cdot b>0$','$a\\neq b$'],'r':[2]})
    c.w('FA 3.4','hyperbel')['ctx']='Eine Riesenpizza kostet 12 € und wird auf $x$ Personen aufgeteilt. Jede zahlt $f(x)=\\frac{12}{x}$ Euro.'
    c.save()
    j=Js('fa3')
    for a,b in {"symmetrisch zur y-Achse.','3'":"symmetrisch zur y-Achse. Beispiel: Pizza mit doppeltem Durchmesser, viermal so große Fläche.','3'","nach rechts oben (bei a > 0).','4'":"nach rechts oben (bei a > 0). Beispiel: Würfel mit doppelter Kante, achtfaches Volumen.','4'",
      "Die Achsen sind Asymptoten, mit b verschoben.','-2'":"Die Achsen sind Asymptoten, mit b verschoben. Beispiel: doppeltes Tempo, halbe Fahrzeit.','-2'","Asymptoten x = 0 und y = b.','h'":"Asymptoten x = 0 und y = b. Beispiel: doppelter Abstand zur Lampe, ein Viertel der Helligkeit.','h'","steigt immer langsamer.'}":"steigt immer langsamer. Beispiel: Seitenlänge eines Quadrats aus seiner Fläche.'}"}.items(): j.one(a,b)
    i=j.s.index("/* ---",10);j.s=j.s[:i]+AXF+j.s[i:]
    pre="window.GKW=window.GKW||{};const AUF={" if "window.GKW=window.GKW||{};const AUF={" in j.s else "const AUF={"
    j.one(pre,"""/* ---------------------------------------------------------------- Parameter aus zwei Punkten (FA 3.2) */
function param(fig,ctl){const F=[['A',3,12,2,-2,14,2],['B',4,.5,-3,-2,10,2],['C',-2,-16,3,-18,4,4]],Z=[-3,-2,-1,1,2,3];let c=0,a=1,z=1;
  const draw=()=>{const [n,p,q,zz,Y0,Y1,dy]=F[c],g=axf(54,606,18,270,0,3,1,Y0,Y1,dy,'x','f(x)'),{sx,sy}=g,f=x=>a*Math.pow(x,z),h1=Math.abs(f(1)-p)<1e-9,h2=Math.abs(f(2)-q)<1e-9;
    let s='<svg viewBox="0 0 640 312" role="img" aria-label="Potenzfunktion durch zwei Punkte"><defs><clipPath id="pmc"><rect x="54" y="18" width="552" height="252"/></clipPath></defs>'+g.s,d='';
    for(let i=0;i<=300;i++){const x=.04+2.96*i/300,y=Math.max(Y0-40,Math.min(Y1+40,f(x)));d+=(i?'L':'M')+sx(x).toFixed(1)+' '+sy(y).toFixed(1)}
    s+='<path clip-path="url(#pmc)" d="'+d+'" fill="none" stroke="'+(h1&&h2?CY:NE)+'" stroke-width="3"/>';
    [[1,p,h1],[2,q,h2]].forEach(P=>s+='<circle cx="'+sx(P[0])+'" cy="'+sy(P[1])+'" r="9" fill="'+(P[2]?CY:'#0A1120')+'" stroke="'+CY+'" stroke-width="3"/>'+T(sx(P[0])+15,sy(P[1])+(P[1]<0?22:-12),'('+P[0]+' | '+ns(P[1])+')',{c:NE,s:15,w:700}));
    fig.innerHTML=s+'</svg>';ctl.querySelector('.ex').innerHTML=tex('f(x)='+(a===1?'':a===-1?'-':nt(a)+'\\\\cdot ')+'x^{'+z+'}')+'<br>'+tex('f(1)='+nt(f(1)))+' &nbsp; '+tex('f(2)='+nt(f(2)));
    ctl.querySelector('.bhelp').innerHTML=h1&&h2?'Beide Punkte getroffen.':h1?'Der erste Punkt passt. Verdoppelt man x von 1 auf 2, soll der Wert mit '+ns(q/p)+' multipliziert werden.':'An der Stelle 1 ist f(1) = a, denn 1 hoch irgendetwas bleibt 1.';GKUTIL.st(fig,{c,a,z,h1,h2})};
  ctl.innerHTML='<div class="ctl">'+seg(F.map((f,i)=>[i,'Fall '+f[0]]),0,'data-c')+'</div><div class="ctl"><label class="b6">a = <input type="range" min="-4" max="6" step="1" value="1" data-a> <span data-av>1</span></label></div><div class="ctl"><span class="b6" style="color:var(--tx3);font-size:15px">Hochzahl z</span>'+Z.map(v=>'<button type="button" class="btn sec" data-z="'+v+'" aria-pressed="'+(v===z)+'">'+ns(v)+'</button>').join('')+'</div><div class="ex"></div><div class="bhelp on"></div>';
  const sa=v=>{a=v;ctl.querySelector('[data-a]').value=v;ctl.querySelector('[data-av]').textContent=ns(v);draw()},sz=v=>{z=v;press(ctl,'data-z',ctl.querySelector('[data-z="'+v+'"]'));draw()};
  ctl.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{c=+b.dataset.c;press(ctl,'data-c',b);draw()});ctl.querySelector('[data-a]').oninput=e=>sa(+e.target.value);ctl.querySelectorAll('[data-z]').forEach(b=>b.onclick=()=>sz(+b.dataset.z));draw();
  GKUTIL.play(fig,ctl,(Q,done)=>{c=0;press(ctl,'data-c',ctl.querySelector('[data-c="0"]'));const L=[()=>sa(2),()=>sa(3),()=>sz(3),()=>sz(2)];let i=0;const nx=()=>{if(i>=L.length){Q.wait(1200,()=>{sa(1);sz(1);done()});return}L[i++]();Q.wait(1500,nx)};nx()})}

"""+pre+"""
 param:[
  {q:'Fall A: Treffen Sie zuerst den **linken Punkt**.',ok:s=>s.c===0&&s.a===3,yes:'$f(1)=a\\\\cdot 1^z=a$, also $a=3$. Die Hochzahl spielt an der Stelle 1 keine Rolle.'},
  {q:'Treffen Sie auch den **rechten Punkt**.',ok:s=>s.c===0&&s.h1&&s.h2,tip:'Von 3 auf 12: mal 4. Welche Hochzahl macht aus 2 die 4?',yes:'$2^z=4$, also $z=2$. Der Faktor beim Verdoppeln verrät die Hochzahl.'},
  {q:'**Fall B**: Treffen Sie beide Punkte.',ok:s=>s.c===1&&s.h1&&s.h2,no:s=>s.c===1&&s.h1&&s.z>0?'Der Wert wird beim Verdoppeln kleiner. Also ist die Hochzahl negativ.':'',tip:'Von 4 auf 0,5 ist mal $\\\\frac{1}{8}$, und $\\\\frac{1}{8}=2^{-3}$.',yes:'$a=4$ und $2^z=\\\\frac{1}{8}$, also $z=-3$.'},
  {q:'**Fall C**: Und jetzt mit negativen Werten.',ok:s=>s.c===2&&s.h1&&s.h2,tip:'Von −2 auf −16 ist mal 8.',yes:'$a=-2$ und $2^z=8$, also $z=3$.'}],""")
    j.one("GKW.fa3={potenz,","GKW.fa3={potenz,param,")
    j.save()
    t=open('/home/claude/mt/tools/mk_texte.py').read()
    a="'fa2:schritt':{0:['Jeder Schritt bringt $k=0{,}5$. Wie viel bringen **6 Schritte**?',['0,5','3','6,5'],1,"
    assert t.count(a)==1
    t=t.replace(a,"'fa2:zweip':{0:['3 Stunden länger kosten **9 € mehr**. Was kostet jede Stunde?',['3 €','4 €','9 €'],0,'Drehen Sie die Gerade, bis sie durch **beide Punkte** geht.'],\n 1:['2 Stunden kosten 11 €, jede Stunde 3 €. Wie hoch ist die **Grundgebühr**?',['3 €','5 €','11 €'],1,'Tippen Sie auf „zurück bis 0“.']},\n'fa3:param':{0:['Der Graph geht durch $(1\\\\,|\\\\,3)$. Wie groß ist $a$?',['1','3','Das hängt von $z$ ab'],1,'Treffen Sie den **linken Punkt**.']},\n'fa2:schritt':{0:['Jede Stunde kommen 0,5 dm dazu. Wie viel sind das in **6 Stunden**?',['0,5 dm','3 dm','6,5 dm'],1,")
    t=t.replace("1:'Die Treppe muss flach werden.',2:'Hinunter heißt: $k$ ist negativ.'","1:'Die Treppe muss flach werden.',2:'Sinken heißt: $k$ ist negativ.'")
    open('/home/claude/mt/tools/mk_texte.py','w').write(t)
