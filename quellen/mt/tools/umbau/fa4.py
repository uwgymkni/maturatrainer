from lib import *
from fa2 import AXF
def pre_of(j): return "window.GKW=window.GKW||{};const AUF={" if "window.GKW=window.GKW||{};const AUF={" in j.s else "const AUF={"
# ---------- FA 4
c=Co('fa4')
c.w('FA 4.1','grad')['ctx']='In der Mitte darf der Graph Bögen machen, links und rechts läuft er ins Unendliche. Grad und Vorzeichen legen beides fest.'
c.chk('FA 4.1',0,q='Eine Polynomfunktion vom Grad 3 hat vor $x^3$ einen positiven Koeffizienten. Ergänzen Sie den Satz.',lu=['Ganz links verläuft der Graph nach ',[['oben','unten'],1],', ganz rechts nach ',[['oben','unten'],0],'. Hätte der Koeffizient ein Minus, wäre es ',[['genauso','genau umgekehrt'],1],'.'])
c.ins('FA 4.2',0,{'t':'widget','id':'gradtab','web':True,'fig':'gradtab','anim':'gradtab','pcap':'','ctx':'Bekannt sind nur $f(0)=5$ und $f(4)=5$. Wie verläuft der Graph dazwischen?','caption':'Wechseln Sie den Grad und verändern Sie die Werte. Die Tabelle läuft mit.'})
c.chk('FA 4.2',0,q='Von einer quadratischen Funktion $f$ ist bekannt: $f(1)=7$, $f(2)=4$, $f(6)=7$. An welcher Stelle hat $f$ ihren Tiefpunkt?',fields=[['x',3.5]],a='Wegen $f(1)=f(6)$ liegt der Scheitel bei Grad 2 genau in der Mitte: $x=\\frac{1+6}{2}=3{,}5$. Der Wert bei 2 zeigt nur, dass es ein Tiefpunkt ist.')
c.w('FA 4.3','argument')['ctx']='Der Funktionswert $w$ ist gegeben, gesucht sind die Stellen $x$ mit $f(x)=w$.'
w=c.b('FA 4.3','weg');w.update(title='Gewinn mindestens 10 000 €',q='Der Gewinn ist $G(x)=-0{,}0001x^3+0{,}2x^2-75x-10\\,000$ (Euro, $x$ in hl). Höchstens 1 100 hl können verkauft werden. Für welche Mengen ist der Gewinn mindestens 10 000 €?',
  idee='Die Grenzen sind die Lösungen von $G(x)=10\\,000$. Dann gegen die erlaubte Menge abgleichen.',steps=[['`NLöse(G(x)=10000)`: $x\\approx 864{,}0$ und $x\\approx 1\\,312{,}4$','Technologie'],['1 312 hl liegt über der möglichen Menge','Kontext'],['$[864{,}0;\\ 1\\,100]$','Intervall']],erg='Von rund 864 hl bis 1 100 hl.')
c.w('FA 4.4','new')['ctx']='Unter $f$ stehen die Ableitungen $f^\\prime$ und $f^{\\prime\\prime}$. Gestrichelte Linien verbinden, was zusammengehört.'
c.save()
j=Js('fa4')
i=j.s.index("function panel(");j.s=j.s[:i]+AXF+j.s[i:]
j.one("<td style=\"padding:3px 12px;color:var(--tx3)\">dieses Beispiel</td><td style=\"padding:3px 12px;color:var(--tx3)\">höchstens</td><td style=\"padding:3px 12px;color:var(--tx3)\">mindestens</td></tr>'","<td style=\"padding:3px 8px;color:var(--tx3)\">hier</td><td style=\"padding:3px 8px;color:var(--tx3)\">höchst.</td><td style=\"padding:3px 8px;color:var(--tx3)\">mind.</td></tr>'")
j.one("['Nullstellen (f)',","['Nullstellen',");j.one("['Extremstellen (Nullstellen von f′)',","['Extremstellen',");j.one("['Wendestellen (Nullstellen von f″)',","['Wendestellen',")
j.one("'<tr><td style=\"padding:3px 12px\">'+r[0]+'</td>'","'<tr><td style=\"padding:3px 8px 3px 0\">'+r[0]+'</td>'");j.one("<td style=\"padding:3px 12px;text-align:center;border-left:1px solid var(--line)\">","<td style=\"padding:3px 8px;text-align:center;border-left:1px solid var(--line)\">")
pre=pre_of(j)
j.one(pre,"""/* ---------------------------------------------------------------- Gleiche Werte: Wo liegt der Tiefpunkt? (FA 4.2) */
function gradtab(fig,ctl){let g=2,m=1,q=0;
  const draw=()=>{const p=(5-m)/4,Q=g===3?q:0,f=x=>5+x*(x-4)*(p+Q*(x-2)),A=axf(52,606,18,238,-1,5,1,-6,10,2,'x','f(x)'),{sx,sy}=A;let xm=0,ym=1e9;for(let i=1;i<400;i++){const x=i/100,y=f(x);if(y<ym){ym=y;xm=x}}
    let s='<svg viewBox="0 0 640 336" role="img" aria-label="Graph und Wertetabelle"><defs><clipPath id="gtc"><rect x="52" y="18" width="554" height="220"/></clipPath></defs>'+A.s,d='';for(let i=0;i<=240;i++){const x=-1+6*i/240;d+=(i?'L':'M')+sx(x).toFixed(1)+' '+sy(Math.max(-30,Math.min(40,f(x)))).toFixed(1)}
    s+='<path clip-path="url(#gtc)" d="'+d+'" fill="none" stroke="'+CY+'" stroke-width="3"/><line x1="'+sx(0)+'" y1="'+sy(5)+'" x2="'+sx(4)+'" y2="'+sy(5)+'" stroke="'+NE+'" stroke-dasharray="4 5"/>';
    [0,4].forEach(x=>s+='<circle cx="'+sx(x)+'" cy="'+sy(5)+'" r="7" fill="'+NE+'"/>');s+='<line x1="'+sx(xm)+'" y1="'+sy(ym)+'" x2="'+sx(xm)+'" y2="238" stroke="'+AM+'" stroke-dasharray="4 5"/><circle cx="'+sx(xm)+'" cy="'+sy(ym)+'" r="8" fill="'+AM+'"/>'+T(sx(xm)+12,sy(ym)+20,'tiefster Punkt bei '+nf(xm,1),{c:AM,s:14,w:700});
    s+='<rect x="52" y="272" width="554" height="60" rx="10" fill="rgba(255,255,255,.04)"/>'+T(64,296,'x',{c:TX3,s:15})+T(64,322,'f(x)',{c:TX3,s:15});for(let x=0;x<=4;x++){const y=f(x);s+=T(160+x*98,296,x,{a:'middle',c:NE,s:15})+T(160+x*98,322,ns(y,2),{a:'middle',c:y<0?'#FF8A7A':NE,s:16,w:700})}
    fig.innerHTML=s+'</svg>';let nz=0;for(let i=0;i<400;i++)if(f(i/100)*f((i+1)/100)<0)nz++;
    ctl.querySelector('.bhelp').innerHTML=g===2?'Grad 2: Gleiche Werte bei 0 und 4, also liegt der Scheitel genau in der Mitte bei 2.'+(nz===2?' Das Vorzeichen wechselt zweimal: zwei Nullstellen.':''):'Grad 3: Die Werte bei 0 und 4 sind gleich, der tiefste Punkt dazwischen liegt bei '+nf(xm,2)+'. Die Symmetrie gilt hier nicht.';
    ctl.querySelector('[data-w3]').style.display=g===3?'':'none';GKUTIL.st(fig,{g,m,q:Q,xm,nz})};
  ctl.innerHTML='<div class="ctl">'+seg([[2,'Grad 2'],[3,'Grad 3']],2,'data-g')+'</div><div class="ctl"><label class="b6">f(2) = <input type="range" min="-4" max="4" step="1" value="1" data-m> <span data-mv>1</span></label></div><div class="ctl" data-w3><label class="b6">Form <input type="range" min="-1" max="1" step="0.25" value="0" data-q> <span></span></label></div><div class="bhelp on"></div>';
  const G=v=>{g=v;if(v===3&&!q){q=.5;ctl.querySelector('[data-q]').value=.5}press(ctl,'data-g',ctl.querySelector('[data-g="'+v+'"]'));draw()},M=v=>{m=v;ctl.querySelector('[data-m]').value=v;ctl.querySelector('[data-mv]').textContent=ns(v);draw()},Qq=v=>{q=v;ctl.querySelector('[data-q]').value=v;draw()};
  ctl.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>G(+b.dataset.g));ctl.querySelector('[data-m]').oninput=e=>M(+e.target.value);ctl.querySelector('[data-q]').oninput=e=>Qq(+e.target.value);draw();
  GKUTIL.play(fig,ctl,(U,done)=>{G(2);U.tween(2600,k=>M(Math.round(4-8*k)),()=>{M(1);U.wait(700,()=>{G(3);U.tween(2600,k=>Qq(Math.round((-1+2*k)*4)/4),()=>U.wait(900,()=>{Qq(0);G(2);q=0;done()}))})})})}

"""+pre+"""
 gradtab:[
  {q:'Grad 2: Schieben Sie $f(2)$ ganz nach unten und wieder hinauf. Wandert die Stelle des Tiefpunkts?',ok:s=>s.g===2&&s.m<=-2,yes:'Sie bleibt bei 2. Bei Grad 2 ist die Parabel symmetrisch, und 2 liegt genau zwischen 0 und 4.'},
  {q:'Wechseln Sie zu **Grad 3** und schieben Sie den tiefsten Punkt **rechts von 2,4**.',ok:s=>s.g===3&&s.xm>2.4,tip:'Mit dem Regler „Form“.',yes:'Dieselben Werte bei 0 und 4, trotzdem liegt der tiefste Punkt nicht in der Mitte. Die Symmetrie gilt nur bei Grad 2.'},
  {q:'Zurück zu **Grad 2**: Stellen Sie $f(2)$ so ein, dass es zwischen 0 und 4 **zwei Nullstellen** gibt.',ok:s=>s.g===2&&s.nz===2,tip:'In der Tabelle muss ein negativer Wert stehen.',yes:'Plus, minus, plus: Zwischen zwei Werten mit verschiedenem Vorzeichen liegt eine Nullstelle.'}],""")
j.one("GKW.fa4={grad,","GKW.fa4={grad,gradtab,")
j.save()
# ---------- FA 5
c=Co('fa5')
c.ins('FA 5.2',0,{'t':'widget','id':'faktor','web':True,'fig':'faktor','anim':'faktor','pcap':'','ctx':'Ein Video wird jeden Tag mit demselben Faktor öfter angesehen. Bekannt sind nur zwei Tage.','caption':'Stellen Sie den Faktor $a$ so ein, dass auch der zweite bekannte Wert passt. Dann zurück bis 0.'})
w=c.b('FA 5.2','weg');w.update(title='Bestand zurückrechnen',q='Eine Tierpopulation wächst jährlich um denselben Prozentsatz. Nach 1 Jahr sind es 600 Tiere, nach 3 Jahren 864. Wie viele waren es am Anfang?',idee='Zwischen Jahr 1 und Jahr 3 liegen zwei Schritte. Der Quotient ist der Faktor für zwei Jahre.',
  steps=[['$\\frac{864}{600}=1{,}44=a^2$','zwei Jahre'],['$a=1{,}2$','ein Jahr: plus 20 %'],['$c=\\frac{600}{1{,}2}=500$','ein Jahr zurück']],erg='Am Anfang waren es 500 Tiere: $f(x)=500\\cdot 1{,}2^x$.')
c.w('FA 5.3','expo')['ctx']='Bakterien vermehren sich, ein Medikament baut sich ab. Beides lässt sich mit $c\\cdot a^x$ beschreiben.'
w=c.w('FA 5.4','vergleich');w['ctx']='Zwei Angebote fürs Taschengeld, beide starten bei 100 €: jeden Monat 20 € mehr oder jeden Monat 20 % mehr.';w['caption']='Gehen Sie Monat für Monat weiter.'
c.chk('FA 5.4',0,abb='2021-05-lern-11:0',q='Drei Zerfallsprozesse $N_1$, $N_2$, $N_3$ sind als Graphen gegeben. Ordnen Sie die Halbwertszeiten $\\tau_1$, $\\tau_2$, $\\tau_3$ der Größe nach.',lu=['kürzeste ',[['τ₁','τ₂','τ₃'],2],' &lt; ',[['τ₁','τ₂','τ₃'],0],' &lt; ',[['τ₁','τ₂','τ₃'],1],' längste'])
c.chk('FA 5.6',0,q='Die Intensität von Gammastrahlung hinter Bleiplatten beträgt bei 2 cm Dicke 38,94 %, bei 5 cm 9,46 % und bei 7 cm 3,69 %. Julian behauptet, sie nehme annähernd exponentiell ab. Berechnen Sie den Faktor pro cm zwischen 2 und 5 cm ($q_1$) und zwischen 5 und 7 cm ($q_2$), jeweils auf drei Dezimalstellen. Hat Julian recht?',
  fields=[['q_1',0.624,0.0012],['q_2',0.6246,0.0012]],a='$q_1=\\sqrt[3]{9{,}46:38{,}94}\\approx 0{,}624$ und $q_2=\\sqrt{3{,}69:9{,}46}\\approx 0{,}625$. Der Faktor pro cm ist praktisch gleich, also stimmt die Behauptung.')
c.save()
j=Js('fa5')
i=j.s.index("/* ---");j.s=j.s[:i]+AXF+j.s[i:]
j.one("['plus 20 pro Schritt',L,40,NE],['mal 1,2 pro Schritt',E,340,CY]","['plus 20 € pro Monat',L,40,NE],['mal 1,2 pro Monat',E,340,CY]")
j.one("'Links kommt pro Schritt immer 20 dazu. Rechts wird mit 1,2 multipliziert, das bringt im Schritt '+n+' schon '+nf(E(n)-E(n-1),1)+' dazu. Darum zieht die Exponentialfunktion irgendwann jeder Geraden davon.'","'Links kommen jeden Monat 20 € dazu. Rechts wird mit 1,2 multipliziert, das bringt im Monat '+n+' '+nf(E(n)-E(n-1),1)+' € dazu.'+(n>=5?' Der Zuwachs wächst selbst mit.':'')")
j.one(">Schritt zurück</button>",">Monat zurück</button>");j.one(">Nächster Schritt</button><","> Nächster Monat</button><".replace('> ','>'))
j.one("yes:'Ab Schritt 2 liegt „mal 1,2“ vorn, und der Vorsprung wächst mit jedem Schritt.'","yes:'Ab Monat 2 liegt „mal 1,2“ vorn, und der Vorsprung wächst mit jedem Monat.'")
j.one("{q:'In welchem Schritt bringt „mal 1,2“ zum ersten Mal **mehr als 40** dazu?'","{q:'In welchem Monat bringt „mal 1,2“ zum ersten Mal **mehr als 40 €** dazu?'")
j.one("tip:'Der Zuwachs des aktuellen Schritts steht unter der Abbildung.',yes:'Im Schritt 5 kommen gut 41 dazu,","tip:'Der Zuwachs des Monats steht unter der Rechnung.',yes:'Im Monat 5 kommen gut 41 € dazu,")
pre=pre_of(j)
SEG="" if "const seg=" in j.s else """const seg=(items,cur,attr)=>'<div class="seg">'+items.map(i=>'<button type="button" '+attr+'="'+i[0]+'" aria-pressed="'+(String(i[0])===String(cur))+'">'+i[1]+'</button>').join('')+'</div>';
const press=(ctl,attr,b)=>ctl.querySelectorAll('['+attr+']').forEach(z=>z.setAttribute('aria-pressed',z===b));
"""
j.one(pre,SEG+"""/* ---------------------------------------------------------------- Zwei Werte: Faktor und Startwert finden (FA 5.2) */
function faktor(fig,ctl){const F=[{n:'Video',x:[2,4],y:[90,810],a:3,c:10,a0:2,A:[1.5,4,.5],Y:900,u:'Aufrufe',t:'Tag'},{n:'Medikament',x:[1,3],y:[80,20],a:.5,c:160,a0:.8,A:[.1,.9,.1],Y:180,u:'mg',t:'Stunde'}];let c=0,a=2,bk=false;
  const draw=()=>{const f=F[c],hit=Math.abs(a-f.a)<1e-9;if(!hit)bk=false;const l=54,r=606,t=26,b=264,w=64,X=i=>l+22+i*106,sy=v=>b-v/f.Y*(b-t),val=i=>f.y[0]*Math.pow(a,i-f.x[0]);
    let s='<svg viewBox="0 0 640 312" role="img" aria-label="Säulen mit Faktor '+nf(a,2)+'"><line x1="'+l+'" y1="'+b+'" x2="'+r+'" y2="'+b+'" stroke="'+AX+'" stroke-width="1.6"/>'+T(l,t-8,f.u,{c:TX3,s:14,f:'Inter'});
    for(let i=0;i<=4;i++){const kn=f.x.includes(i),ki=f.x.indexOf(i),v=val(i),show=i>=f.x[0]||bk,h=Math.min(v,f.Y*1.02);s+=T(X(i)+w/2,b+22,f.t+' '+i,{a:'middle',c:kn?NE:TX3,s:14,f:'Inter',w:kn?700:500});
      if(kn)s+='<rect x="'+X(i)+'" y="'+sy(f.y[ki])+'" width="'+w+'" height="'+(b-sy(f.y[ki]))+'" rx="4" fill="'+CY+'" opacity=".85"/>'+T(X(i)+w/2,sy(f.y[ki])-8,f.y[ki],{a:'middle',c:CY,s:16,w:700});
      if(show&&!(i===f.x[0])&&!(kn&&hit)){s+='<rect x="'+(X(i)+(kn?8:0))+'" y="'+sy(h)+'" width="'+(kn?w-16:w)+'" height="'+(b-sy(h))+'" rx="4" fill="rgba(255,181,71,.18)" stroke="'+AM+'" stroke-width="2" stroke-dasharray="5 4"/>'+(kn?'':T(X(i)+w/2,sy(h)-8,nf(v,1),{a:'middle',c:AM,s:16,w:700}))}
      else if(!show)s+=T(X(i)+w/2,b-14,'?',{a:'middle',c:TX3,s:20,w:700});
      if(i>0&&(i>f.x[0]||bk))s+=T(X(i)-21,b-6,'· '+nf(a,2),{a:'middle',c:NE,s:12})}
    fig.innerHTML=s+'</svg>';const v2=val(f.x[1]);
    ctl.querySelector('.ex').innerHTML=hit?tex('a^2=\\\\frac{'+f.y[1]+'}{'+f.y[0]+'}='+nt(f.y[1]/f.y[0])+'\\\\ \\\\Rightarrow\\\\ a='+nt(f.a))+(bk?'<br>'+tex('c=\\\\frac{'+f.y[0]+'}{'+nt(f.a)+(f.x[0]>1?'^{'+f.x[0]+'}':'')+'}='+f.c):''):tex(f.y[0]+'\\\\cdot '+nt(a,2)+'^2='+nt(v2,1));
    ctl.querySelector('.bhelp').innerHTML=!hit?'Mit a = '+nf(a,2)+' kommt man auf '+nf(v2,1)+' statt auf '+f.y[1]+'.':bk?'Startwert '+f.c+': f(x) = '+f.c+' · '+nf(f.a,2)+'<sup>x</sup>.':'Beide Werte passen. Gehen Sie jetzt zurück bis 0.';
    const B=ctl.querySelector('[data-bk]');B.disabled=!hit;B.setAttribute('aria-pressed',bk);const R=ctl.querySelector('[data-a]');R.min=f.A[0];R.max=f.A[1];R.step=f.A[2];R.value=a;ctl.querySelector('[data-av]').textContent=nf(a,2);GKUTIL.st(fig,{c,a,hit,bk})};
  ctl.innerHTML='<div class="ctl">'+seg(F.map((f,i)=>[i,f.n]),0,'data-c')+'</div><div class="ctl"><label class="b6">a = <input type="range" data-a> <span data-av></span></label></div><div class="ctl"><button type="button" class="btn sec" data-bk>zurück bis 0</button></div><div class="ex"></div><div class="bhelp on"></div>';
  const cw=i=>{c=i;a=F[i].a0;bk=false;press(ctl,'data-c',ctl.querySelector('[data-c="'+i+'"]'));draw()};
  ctl.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>cw(+b.dataset.c));ctl.querySelector('[data-a]').oninput=e=>{a=Math.round(+e.target.value*100)/100;draw()};ctl.querySelector('[data-bk]').onclick=()=>{bk=!bk;draw()};draw();
  GKUTIL.play(fig,ctl,(Q,done)=>{cw(0);const L=[()=>{a=1.5;draw()},()=>{a=2.5;draw()},()=>{a=3;draw()},()=>{bk=true;draw()}];let i=0;const nx=()=>{if(i>=L.length){Q.wait(1400,()=>{cw(0);done()});return}L[i++]();Q.wait(1500,nx)};nx()})}

"""+pre+"""
 faktor:[
  {q:'Stellen Sie $a$ so ein, dass auch **Tag 4** passt.',ok:s=>s.c===0&&s.hit,tip:'Zwei Tage, also zweimal mal $a$: $a^2=9$.',yes:'$a^2=\\\\frac{810}{90}=9$, also $a=3$. Zwei Schritte heißt Wurzel, nicht die Hälfte.'},
  {q:'Tippen Sie auf „zurück bis 0“.',ok:s=>s.c===0&&s.bk,yes:'Zwei Tage zurück heißt zweimal durch 3: $\\\\frac{90}{9}=10$. Das ist der Startwert $c$.'},
  {q:'Fall **Medikament**: Treffen Sie beide Werte.',ok:s=>s.c===1&&s.hit,tip:'In 2 Stunden bleibt ein Viertel: $a^2=\\\\frac{1}{4}$.',yes:'$a=0{,}5$: Pro Stunde bleibt die Hälfte.'}],""")
j.one("GKW.fa5={prozent,","GKW.fa5={prozent,faktor,")
j.save()
# ---------- FA 6
c=Co('fa6')
w=c.w('FA 6.1','sinus');w['ctx']='Ein reiner Ton ist eine Sinusschwingung $f(x)=a\\cdot\\sin(b\\cdot x)$. Verändern Sie $a$ und $b$ und hören Sie hinein.'
w['caption']='Verändern Sie $a$ und $b$. Die blasse Kurve ist $\\sin(x)$, die Klammer zeigt eine Periode.'
c.chk('FA 6.3',0,q='Vier Graphenpaare: $f(x)=a\\cdot\\sin(b\\cdot x)$ ist durchgezogen, $g(x)=c\\cdot\\sin(d\\cdot x)$ gestrichelt, alle Parameter sind positiv. Ordnen Sie jedem Paar die passenden Bedingungen zu.',
  zu={'z':[['@abb:2025-05-lern-12:0',1],['@abb:2025-05-lern-12:1',4],['@abb:2025-05-lern-12:2',0],['@abb:2025-05-lern-12:3',2]],'o':['$a>c,\\ b<d$','$a<c,\\ b=d$','$a<c,\\ b<d$','$a=c,\\ b>d$','$a>c,\\ b>d$','$a<c,\\ b>d$']},
  a='1: $a<c$, $b=d$ (gleiche Nullstellen). 2: $a>c$, $b>d$. 3: $a>c$, $b<d$. 4: $a<c$, $b<d$. Die Höhe zeigt, wer das größere $a$ bzw. $c$ hat, mehr Nullstellen im gleichen Bereich bedeuten den größeren Faktor vor $x$.')
c.chk('FA 6.5',0,q='Der Graph von $\\sin(x)$ wird nach **rechts** verschoben, bis er zum ersten Mal auf dem Graphen von $\\cos(x)$ liegt. Um wie viel wird er verschoben (auf zwei Dezimalstellen)?',fields=[['c',4.7124,0.006]],
  a='Nach links wären es $\\frac{\\pi}{2}$. Nach rechts ergänzt man auf eine ganze Periode: $2\\pi-\\frac{\\pi}{2}=\\frac{3\\pi}{2}\\approx 4{,}71$.')
c.w('FA 6.5','versch')['ctx']='Gestrichelt ist der Cosinus. Schieben Sie den Sinus nach links und beobachten Sie, was daraus wird.'
c.save()
j=Js('fa6')
j.one("seg([['ab','a und b'],['cos','Cosinus'],['abl','Ableitung']],m,'data-m')+'</div>","seg([['ab','a und b'],['cos','Cosinus']],m,'data-m')+(I.only?'':'<button type=\"button\" class=\"btn sec\" data-ton>Ton anhören</button>')+'</div>")
j.one("  ctl.querySelectorAll('[data-m]').forEach(bt=>bt.onclick=()=>{m=bt.dataset.m;press(ctl,'data-m',bt);draw()});","""  ctl.querySelectorAll('[data-m]').forEach(bt=>bt.onclick=()=>{m=bt.dataset.m;press(ctl,'data-m',bt);draw()});
  /* a = Lautstärke, b = Tonhöhe: b = 1 klingt wie 220 Hz */
  const tb=ctl.querySelector('[data-ton]');if(tb)tb.onclick=()=>{try{const AC=window.AudioContext||window.webkitAudioContext,ac=sinus.ac=sinus.ac||new AC();ac.resume();const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.frequency.value=220*b;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.09*a,t+.03);g.gain.setValueAtTime(.09*a,t+1);g.gain.linearRampToValueAtTime(0,t+1.25);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+1.3)}catch(e){tb.textContent='Kein Ton möglich'}};""")
j.one("help='Amplitude a = '+ns(a)+': höchster Wert. b = '+ns(b)+': Periodenlänge 2π : '+ns(b)+' ≈ '+nf(2*P/b)+'. Das Maximum liegt bei einem Viertel der Periode.'","help='a = '+ns(a)+' ist der größte Ausschlag, der Ton wird damit lauter. b = '+ns(b)+' bestimmt die Periode 2π : '+ns(b)+' ≈ '+nf(2*P/b)+': größeres b, kürzere Periode, höherer Ton.'")
j.save()
import re
t=open('/home/claude/mt/tools/mk_texte.py').read()
a="'fa5:expo':{1:";assert t.count(a)==1
t=t.replace(a,"'fa4:gradtab':{0:['Grad 2 mit $f(0)=f(4)$. Wandert die Stelle des Tiefpunkts, wenn man $f(2)$ ändert?',['Ja, sie wandert mit','Nein, sie bleibt bei 2'],1,'Schieben Sie $f(2)$ nach unten, bis auf **−2 oder tiefer**.']},\n'fa5:faktor':{0:['In **zwei Tagen** wird es neunmal so viel. Welcher Faktor gilt pro Tag?',['3','4,5','9'],0,'Stellen Sie $a$ so ein, dass auch **Tag 4** passt.'],\n 1:['90 Aufrufe an Tag 2, jeden Tag mal 3. Wie viele waren es **an Tag 0**?',['0','10','30'],1,'Tippen Sie auf „zurück bis 0“.']},\n"+a)
t=t.replace("'fa6:sinus':{1:'Der größte Ausschlag ist $a$.'}","'fa6:sinus':{1:'Der größte Ausschlag ist $a$.'}")
# Leitfragen
open('/home/claude/mt/tools/mk_texte.py','w').write(t)
