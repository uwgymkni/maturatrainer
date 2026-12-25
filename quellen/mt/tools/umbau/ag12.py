from lib import *
# ---------- AG 1
c=Co('ag1')
c.chk('AG 1.1',0,q='Ordnen Sie jeder Zahl die passende Eigenschaft zu.',zu={'z':[['$\\sqrt{1{,}44}$',1],['$\\pi\\cdot\\sqrt{1{,}44}$',0],['$-\\sqrt{1{,}44}$',2],['$\\frac{1}{\\sqrt{1{,}44}}$',3]],
  'o':['irrational','positiv und rational, endliche Dezimaldarstellung','negativ und rational, endliche Dezimaldarstellung','positiv und rational, keine endliche Dezimaldarstellung']})
s=c.st('AG 1.2')
s['blocks'].insert(2,{'t':'widget','id':'gleich','web':True,'fig':'gleich','anim':'gleich','ctx':'Zwei Terme sehen verschieden aus. Liefern sie trotzdem immer dasselbe? Setzen Sie Zahlen ein und vergleichen Sie.',
  'caption':'Wählen Sie ein Paar und testen Sie Zahlen. Liegen die Graphen übereinander, sind die Terme äquivalent.','pcap':''})
m=c.b('AG 1.2','merke')
m['title']='Definitionsmenge'
s['blocks'].insert(3,{'t':'merke','title':'Äquivalente Terme','rows':[['äquivalent','T_1(x)=T_2(x)','für **alle** erlaubten $x$ derselbe Wert',''],['nicht äquivalent','(x+3)^2\\neq x^2+9','Eine einzige Zahl mit verschiedenen Werten genügt als Beweis, hier etwa $x=1$: 16 und 10.',''],
  ['umformen','(x+3)^2=x^2+6x+9','Ausmultiplizieren, Herausheben und Kürzen liefern äquivalente Terme. Beim Kürzen darf der Nenner nicht null sein.','']]})
c.save()
j=Js('ag1')
j.one("window.GKW=window.GKW||{};const AUF={","""/* ---------------------------------------------------------------- Sind zwei Terme äquivalent? */
function gleich(fig,ctl){const P=[
  ['(x+3)^2','x^2+9',x=>(x+3)*(x+3),x=>x*x+9,-4,24],['2(x-1)+3','2x+1',x=>2*(x-1)+3,x=>2*x+1,-10,12],['\\\\sqrt{x^2}','x',x=>Math.abs(x),x=>x,-6,6],['\\\\frac{x^2-4}{x-2}','x+2',x=>x===2?NaN:(x*x-4)/(x-2),x=>x+2,-5,9]];
  let k=0,tx=0;const seen={};
  const draw=()=>{const p=P[k],X0=-5,X1=5,l=46,r=600,t=16,b=262,sx=x=>l+(x-X0)*(r-l)/(X1-X0),sy=y=>b-(y-p[4])*(b-t)/(p[5]-p[4]);let s='<svg viewBox="0 0 640 292" role="img" aria-label="Graphen der beiden Terme"><defs><clipPath id="glc"><rect x="'+l+'" y="'+t+'" width="'+(r-l)+'" height="'+(b-t)+'"/></clipPath></defs>';
    for(let x=X0;x<=X1;x++)s+='<line x1="'+sx(x)+'" y1="'+t+'" x2="'+sx(x)+'" y2="'+b+'" stroke="'+(x===0?'#3A4866':'#16223A')+'"/>'+T(sx(x),b+20,ns(x),{a:'middle',c:TX3,s:14});
    s+='<line x1="'+l+'" y1="'+sy(0)+'" x2="'+r+'" y2="'+sy(0)+'" stroke="#3A4866" stroke-width="1.4"/>';
    const g=(f,c,w,d)=>{let q='';for(let i=0;i<=200;i++){const x=X0+(X1-X0)*i/200+1e-7,y=f(x);q+=(q?'L':'M')+sx(x).toFixed(1)+' '+sy(y).toFixed(1)}return '<path clip-path="url(#glc)" d="'+q+'" fill="none" stroke="'+c+'" stroke-width="'+w+'"'+(d?' stroke-dasharray="'+d+'"':'')+'/>'};
    s+=g(p[2],CY,5)+g(p[3],NE,2.4,'9 7');const a=p[2](tx),c=p[3](tx),eq=Math.abs(a-c)<1e-9;
    s+='<line x1="'+sx(tx)+'" y1="'+t+'" x2="'+sx(tx)+'" y2="'+b+'" stroke="'+AM+'" stroke-width="1.6" stroke-dasharray="4 5"/>';[[a,CY],[c,NE]].forEach(z=>{if(!isNaN(z[0])&&z[0]<=p[5]&&z[0]>=p[4])s+='<circle cx="'+sx(tx)+'" cy="'+sy(z[0])+'" r="6" fill="'+(eq?GN:z[1])+'"/>'});
    if(k===3)s+='<circle cx="'+sx(2)+'" cy="'+sy(4)+'" r="6" fill="#0A1120" stroke="'+CY+'" stroke-width="2.6"/>';
    fig.innerHTML=s+'</svg>';if(!eq)seen[k]=1;
    ctl.querySelector('.ex').innerHTML='<div class="vglz"><span>'+tex(p[0])+' '+tex('='+(isNaN(a)?'\\\\text{nicht definiert}':String(ns(a)).replace('−','-').replace(',','{,}')))+'</span><span>'+tex(p[1])+' '+tex('='+String(ns(c)).replace('−','-').replace(',','{,}'))+'</span></div>';
    ctl.querySelector('.bhelp').innerHTML=(isNaN(a)?'Bei x = 2 ist der linke Term nicht definiert, der Nenner wird 0. Für alle anderen Zahlen sind die Werte gleich.':eq?'Bei x = '+ns(tx)+' sind beide Werte gleich. Das allein beweist noch nichts.':'Bei x = '+ns(tx)+' sind die Werte verschieden. Damit ist bewiesen: nicht äquivalent.')+(k===1?' Hier liegen die Graphen ganz übereinander: '+'2(x − 1) + 3 = 2x + 1.':'');GKUTIL.st(fig,{k,tx,eq,a,c})};
  ctl.innerHTML='<div class="ctl">'+seg(P.map((p,i)=>[i,tex(p[0])]),k,'data-t')+'</div><div class="ctl"><label class="b6" style="display:inline-flex;gap:8px;align-items:center">x = <input type="range" min="-5" max="5" step="1" value="0" data-x style="width:200px"> <span data-xv>0</span></label></div><div class="ex"></div><div class="bhelp on"></div>';
  ctl.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{k=+b.dataset.t;press(ctl,'data-t',b);draw()});
  ctl.querySelector('[data-x]').oninput=e=>{tx=+e.target.value;ctl.querySelector('[data-xv]').textContent=ns(tx);draw()};draw();
  GKUTIL.play(fig,ctl,(Q,done)=>{const e=ctl.querySelector('[data-x]');Q.tween(3200,q=>{e.value=Math.round(-5+10*q);e.dispatchEvent(new Event('input'))},done)})}

window.GKW=window.GKW||{};const AUF={
 gleich:[
  {q:'Prüfen Sie $(x+3)^2$ und $x^2+9$ mit einer anderen Zahl als 0.',ok:s=>s.k===0&&!s.eq,yes:'Schon eine Zahl mit verschiedenen Werten genügt: Die Terme sind nicht äquivalent. Es fehlt der gemischte Teil, $(x+3)^2=x^2+6x+9$.'},
  {q:'Prüfen Sie $2(x-1)+3$ und $2x+1$ mit mindestens einer Zahl.',ok:s=>s.k===1&&s.tx!==0,yes:'$2(x-1)+3=2x-2+3=2x+1$. Umgeformt, also für jede Zahl gleich.'},
  {q:'Suchen Sie eine Zahl, bei der $\\\\sqrt{x^2}$ **nicht** $x$ ist.',ok:s=>s.k===2&&!s.eq,tip:'Was wird aus dem Vorzeichen, wenn man quadriert?',yes:'Jede negative Zahl: $\\\\sqrt{(-3)^2}=\\\\sqrt{9}=3$. Die Wurzel ist nie negativ, richtig wäre $\\\\sqrt{x^2}=|x|$.'}],""")
j.one("GKW.ag1={mengen,defm,","GKW.ag1={mengen,defm,gleich,")
j.save()
# ---------- AG 2
c=Co('ag2')
i=c.G['stations'].index(c.st('AG 2.1'));s=c.G['stations'][i]
for b in s['blocks']:
    if b['t']=='merke':
        b['rows']=[['plus $p$ %','\\cdot\\left(1+\\tfrac{p}{100}\\right)','plus 20 % ist mal 1,2',''],['minus $p$ %','\\cdot\\left(1-\\tfrac{p}{100}\\right)','minus 30 % ist mal 0,7',''],
          ['hintereinander','0{,}7\\cdot 1{,}2=0{,}84','Faktoren werden multipliziert: insgesamt minus 16 %, nicht minus 10 %',''],['zurückrechnen','P=0{,}84\\cdot N\\ \\Rightarrow\\ N=\\frac{P}{0{,}84}','Aus „mal“ wird „durch“.','']]
    if b['t']=='falle': b['p']=['Minus 30 % und plus 20 % ist nicht minus 10 %. Der Faktor ist $0{,}7\\cdot 1{,}2=0{,}84$, also minus 16 %. Ebenso ist zweimal minus $p$ % nicht minus $2p$ %, sondern $\\left(1-\\frac{p}{100}\\right)^2$ (SRP 17.09.2025, Aufgabe 2).']
s['kurz'][0]='Prozentänderungen sind Faktoren: minus 30 % ist mal 0,7, plus 20 % ist mal 1,2.'
s['kurz'][2]='Umformen heißt rückwärts gehen: Aus „mal 0,84“ wird „durch 0,84“. Prüfen Sie mit einer einfachen Zahl.'
c.w('AG 2.2','linfall')['ctx']='Ihr Konto ändert sich jede Woche um $a$ Euro. Nach wie vielen Wochen $x$ hat es sich um $b$ Euro geändert? Das ist die Gleichung $a\\cdot x=b$. Ein negatives $x$ heißt: vor so vielen Wochen.'
c.w('AG 2.3','quadrat')['ctx']='Ein Seil hängt in Form einer Parabel $y=x^2+px+q$ über dem Fluss. Die $x$-Achse ist die Wasseroberfläche.'
c.w('AG 2.3','quadrat')['caption']='Verschieben Sie $p$ und $q$ und beobachten Sie, was unter der Wurzel steht.'
c.chk('AG 2.3',0,q='Für welchen positiven Wert von $p$ hat $x^2+p\\cdot x+16=0$ genau eine reelle Lösung?',fields=[['p',8]],a='$\\left(\\frac{p}{2}\\right)^2-16=0$, also $\\frac{p}{2}=4$ und $p=8$. Dann ist $(x+4)^2=0$. (Auch $p=-8$ passt, gefragt ist der positive Wert.)')
c.w('AG 2.5','lgs')['ctx']='Zwei gerade Straßen auf einer Karte, jede ist durch eine Gleichung beschrieben. An der Kreuzung stimmen beide Gleichungen.'
c.w('AG 2.5','lgs')['caption']='Stellen Sie $a$ und $c$ ein und beobachten Sie die beiden Geraden.'
w=c.b('AG 2.5','weg');w.update(title='Mischung aufstellen',q='Eine Rösterei mischt $a$ kg Kaffee zu 12 € pro kg mit $b$ kg zu 20 € pro kg. Es entstehen 10 kg zu 15 € pro kg. Wie viel braucht man von jeder Sorte?',
  idee='Beim Mischen bleiben zwei Dinge gleich: die Masse und der Gesamtpreis.',steps=[['$a+b=10$','Kilogramm'],['$12\\cdot a+20\\cdot b=15\\cdot 10$','Euro'],['$b=10-a$ einsetzen: $12a+200-20a=150$','eine Unbekannte weniger'],['$8a=50$, $a=6{,}25$','']],erg='$a=6{,}25$ kg und $b=3{,}75$ kg.')
c.save()
j=Js('ag2')
j.one("let ch=[0.75,1.2];const ST=[['−25 %',0.75],","let ch=[0.7,1.2];const ST=[['−30 %',0.7],")
j.one("{q:'Hängen Sie **−10 %** an. Ist man jetzt bei minus 15 %?',ok:s=>s.ch.length===3&&s.ch[0]===0.75&&s.ch[1]===1.2&&s.ch[2]===0.9,yes:'Nein: 0,75 · 1,2 · 0,9 = 0,81, also minus 19 %. Prozente werden als Faktoren multipliziert, nicht addiert.'}",
      "{q:'Hängen Sie **−50 %** an.',ok:s=>s.ch.length===3&&s.ch[0]===0.7&&s.ch[1]===1.2&&s.ch[2]===0.5,yes:'0,7 · 1,2 · 0,5 = 0,42, also minus 58 %. Prozente werden als Faktoren multipliziert, nicht addiert.'}")
j.one("{q:'Bauen Sie die Kette **zweimal −10 %**. Wie viel ist das insgesamt?',ok:s=>s.ch.length===2&&s.ch[0]===0.9&&s.ch[1]===0.9,tip:'Mit „Rückgängig“ zuerst alles entfernen.',yes:'0,9 · 0,9 = 0,81: minus 19 %, nicht minus 20 %.'}",
      "{q:'Bauen Sie die Kette **zweimal −30 %**.',ok:s=>s.ch.length===2&&s.ch[0]===0.7&&s.ch[1]===0.7,tip:'Mit „Rückgängig“ zuerst alles entfernen.',yes:'0,7 · 0,7 = 0,49: minus 51 %. Die zweiten 30 % gehen vom schon kleineren Preis weg.'}")
j.one("{q:'Jetzt **zuerst +20 %, dann −25 %**. Ändert die Reihenfolge etwas?',ok:s=>s.ch.length===2&&s.ch[0]===1.2&&s.ch[1]===0.75,yes:'Nein, wieder 90.","{q:'Jetzt **zuerst +20 %, dann −30 %**.',ok:s=>s.ch.length===2&&s.ch[0]===1.2&&s.ch[1]===0.7,yes:'Wieder 84.")
# Konto-Geschichte
j.one("help='a ≠ 0: Die Geraden schneiden sich genau einmal. Genau eine Lösung.'","help='Genau eine Lösung: '+(x>=0?'nach ':'vor ')+nf(Math.abs(x))+' Wochen. Die Geraden schneiden sich einmal.'")
j.one("help='a = 0: y = 0 · x ist die x-Achse, parallel zu y = '+ns(b)+'. Kein Schnittpunkt, keine Lösung.'","help='a = 0: Das Konto ändert sich nie, '+ns(b)+' € werden also nie erreicht. Parallele Geraden, keine Lösung.'")
j.one("help='a = 0 und b = 0: Beide Geraden sind die x-Achse. Jede Zahl ist eine Lösung.'","help='a = 0 und b = 0: Das Konto bleibt gleich, und genau das ist gefragt. Es stimmt immer: Jede Zahl ist eine Lösung.'")
# Seil über dem Wasser
j.one("""aria-label="Parabel y = x² + p x + q">'+g.s+g.path(""","""aria-label="Seil als Parabel y = x² + p x + q über dem Wasser">'+g.s+'<rect x="'+g.sx(o.x0)+'" y="'+g.sy(0)+'" width="'+(g.sx(o.x1)-g.sx(o.x0))+'" height="'+(g.sy(o.y0)-g.sy(0))+'" fill="#2F6FB5" opacity=".28"/>'+T(g.sx(o.x1)-6,g.sy(o.y0)-8,'Wasser',{a:'end',c:'#8FB8E8',s:12,f:'Inter'})+g.path(""")
j.one("yes:'q = (6/2)² = 9. Genau das fragt der Check weiter unten.'","yes:'q = (6/2)² = 9. Dann steht x² + 6x + 9 = (x + 3)² da.'")
# System mit anderen Zahlen als in der Matura-Aufgabe
j.one("function lgs(fig,ctl){let a=2,c=4;","function lgs(fig,ctl){let a=2,c=3;")
j.one("det=-2*a-28;","det=-3*a-30;")
j.one("const same=det===0&&c===-4;s+=g.path(x=>(7*x-c)/2,same?AM:NE,same?5:2.2)+g.path(x=>(8-a*x)/4,","const same=det===0&&c===-6;s+=g.path(x=>(5*x-c)/3,same?AM:NE,same?5:2.2)+g.path(x=>(12-a*x)/6,")
j.one("const x=(8*-2-4*c)/det,y=(a*c-7*8)/det;","const x=(12*-3-6*c)/det,y=(a*c-5*12)/det;")
j.one("txt='\\\\text{II}\\\\cdot(-2):\\\\ -14x+4y='+nt(-2*c)+'\\\\neq 8';help='Für a = −14 sind","txt='\\\\text{II}\\\\cdot(-2):\\\\ -10x+6y='+nt(-2*c)+'\\\\neq 12';help='Für a = −10 sind")
j.one("txt='\\\\text{II}\\\\cdot(-2):\\\\ -14x+4y=8\\\\ =\\\\ \\\\text{I}';help='a = −14 und c = −4:","txt='\\\\text{II}\\\\cdot(-2):\\\\ -10x+6y=12\\\\ =\\\\ \\\\text{I}';help='a = −10 und c = −6:")
j.one("'I: a·x + 4y = 8'","'I: a·x + 6y = 12'");j.one("'II: 7x − 2y = c'","'II: 5x − 3y = c'")
j.one("sweep('[data-r=\"a\"]',2,-8,2600,1,()=>Q.wait(500,()=>sweep('[data-r=\"c\"]',4,-6,1600,1,()=>Q.wait(500,()=>{sweep('[data-r=\"a\"]',-8,2,1400,1,()=>{});sweep('[data-r=\"c\"]',-6,4,1400,1,done)})))",
      "sweep('[data-r=\"a\"]',2,-8,2600,1,()=>Q.wait(500,()=>sweep('[data-r=\"c\"]',3,-4,1600,1,()=>Q.wait(500,()=>{sweep('[data-r=\"a\"]',-8,2,1400,1,()=>{});sweep('[data-r=\"c\"]',-4,3,1400,1,done)})))")
j.one("ok:s=>s.a===-14,tip:'Die linken Seiten müssen Vielfache sein: 7x − 2y mal −2 ergibt −14x + 4y.',yes:'Bei a = −14 sind","ok:s=>s.a===-10,tip:'Die linken Seiten müssen Vielfache sein. Womit muss man −3y multiplizieren, damit 6y herauskommt?',yes:'Bei a = −10 sind")
j.one("ok:s=>s.a===-14&&s.c===-4,no:s=>s.a===-14?'Noch parallel und getrennt. Auch die rechte Seite muss passen: c · (−2) = 8.':'',yes:'Mit c = −4 ergibt II · (−2) genau I. So ein System kam im Jänner 2026, Aufgabe 3.'","ok:s=>s.a===-10&&s.c===-6,no:s=>s.a===-10?'Noch parallel und getrennt. Auch die rechte Seite muss mit demselben Faktor passen.':'',yes:'Mit c = −6 ergibt II · (−2) genau I. So ein System kam im Jänner 2026, Aufgabe 3.'")
j.save()
