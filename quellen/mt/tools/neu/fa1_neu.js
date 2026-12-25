/* ---------------------------------------------------------------- gemeinsame Bausteine für die neuen Abbildungen (21.12.) */
const RNG=(k,lab,min,max,st,val,w,u)=>'<label class="b6" style="display:inline-flex;gap:8px;align-items:center;margin-right:14px">'+lab+' = <input type="range" min="'+min+'" max="'+max+'" step="'+st+'" value="'+val+'" data-r="'+k+'" style="width:'+(w||170)+'px"> <span data-rv="'+k+'">'+ns(val)+'</span>'+(u||'')+'</label>';
const DEMO=(fig,ctl,acts,ms)=>GKUTIL.play(fig,ctl,(Q,done)=>{let i=0;const nx=()=>{if(i>=acts.length){done();return}acts[i++]();Q.wait(ms||1300,nx)};nx()});
const SET=(ctl,q,v)=>{const e=ctl.querySelector(q);if(e){e.value=v;e.dispatchEvent(new Event('input'))}},CLK=(ctl,q)=>{const e=ctl.querySelector(q);if(e)e.click()};

/* ---------------------------------------------------------------- FA 1.3 Tabelle und Graph */
function tabgraph(fig,ctl){const D=[[0,20],[1,35],[2,55],[3,80],[4,110]];let on=new Set(),verb=false,sc=10;
  const l=46,t=16,W=300,H=240,sx=x=>l+x/4.5*W,sy=y=>t+H-y/(12*sc)*H;
  const draw=()=>{let s='<svg viewBox="0 0 560 300" role="img" aria-label="Tabelle und Graph: Höhe einer Sonnenblume">';
    for(let k=0;k<=12;k++){const y=k*sc;s+='<line x1="'+sx(0)+'" y1="'+sy(y)+'" x2="'+sx(4.5)+'" y2="'+sy(y)+'" stroke="'+(k?GRID:AX)+'"/>'+(k%2===0?T(sx(0)-6,sy(y)+4,y,{a:'end',c:TX3,s:10}):'')}
    for(let x=0;x<=4;x++)s+='<line x1="'+sx(x)+'" y1="'+sy(0)+'" x2="'+sx(x)+'" y2="'+sy(12*sc)+'" stroke="'+(x?GRID:AX)+'"/>'+T(sx(x),sy(0)+16,x,{a:'middle',c:TX3,s:11});
    s+=T(sx(4.5),sy(0)+32,'Woche',{a:'end',c:TX3,s:11})+T(sx(0)-8,t-4,'cm',{a:'end',c:TX3,s:11});
    const P=D.filter((d,i)=>on.has(i));
    if(verb&&P.length>1)s+='<path d="M'+P.map(d=>sx(d[0])+' '+sy(d[1])).join(' L')+'" fill="none" stroke="'+CY+'" stroke-width="2.6"/>';
    P.forEach(d=>s+='<circle cx="'+sx(d[0])+'" cy="'+sy(d[1])+'" r="6" fill="'+AM+'"/>');
    const tx=396,ty=34;s+=T(tx,ty,'Woche',{c:TX3,s:12})+T(tx+80,ty,'Höhe',{c:TX3,s:12});
    D.forEach((d,i)=>{const y=ty+32+i*36;s+='<rect data-row="'+i+'" x="'+(tx-12)+'" y="'+(y-23)+'" width="156" height="32" rx="6" fill="'+(on.has(i)?'rgba(255,181,71,.16)':'rgba(255,255,255,.03)')+'" stroke="'+(on.has(i)?AM:GRID)+'" style="cursor:pointer"/>'+T(tx+12,y,d[0],{c:NE,s:14})+T(tx+80,y,d[1]+' cm',{c:NE,s:14})});
    s+=T(tx+66,ty+32+5*36-8,'Zeile antippen',{a:'middle',c:TX3,s:11});
    fig.innerHTML=s+'</svg>';
    fig.querySelectorAll('[data-row]').forEach(r=>{r.onclick=()=>{const i=+r.dataset.row;if(on.has(i))on.delete(i);else on.add(i);draw()}});
    ctl.querySelector('[data-v]').setAttribute('aria-pressed',verb);
    ctl.querySelector('.bhelp').innerHTML=(on.size<5?'Jede Zeile der Tabelle ist ein Punkt (Woche | Höhe). Tippen Sie die Zeilen an.':'Alle fünf Punkte sind eingetragen.')+' Ein Kästchen nach oben bedeutet '+sc+' cm, der Punkt bei Woche 4 liegt also '+nf(110/sc,1)+' Kästchen hoch.'+(verb?' Verbunden, weil die Pflanze auch zwischen den Messungen wächst.':'');
    GKUTIL.st(fig,{n:on.size,verb,sc})};
  ctl.innerHTML='<div class="ctl">'+seg([['10','1 Kästchen = 10 cm'],['20','1 Kästchen = 20 cm']],sc,'data-sc')+'</div><div class="ctl"><div class="seg"><button type="button" data-v aria-pressed="false">Punkte verbinden</button></div></div><div class="bhelp on"></div>';
  ctl.querySelectorAll('[data-sc]').forEach(bt=>bt.onclick=()=>{sc=+bt.dataset.sc;press(ctl,'data-sc',bt);draw()});
  ctl.querySelector('[data-v]').onclick=()=>{verb=!verb;draw()};draw();
  DEMO(fig,ctl,[...D.map((d,i)=>()=>{on.add(i);draw()}),()=>{verb=true;draw()},()=>CLK(ctl,'[data-sc="20"]'),()=>CLK(ctl,'[data-sc="10"]')],900)}

/* ---------------------------------------------------------------- FA 1.4 Werte ablesen */
function ablesen(fig,ctl){let m='x',tv=12,w=16;const f=t=>12+8*Math.sin(Math.PI*(t-9)/12);
  const l=42,t0=14,W=470,H=250,sx=x=>l+x/24*W,sy=y=>t0+H-y/24*H;
  const sols=v=>{const r=[];for(let i=0;i<=2400;i++){const a=i/100,fa=f(a)-v;if(Math.abs(fa)<1e-9){r.push(a);continue}if(i<2400){const b=(i+1)/100,fb=f(b)-v;if(fa*fb<0)r.push(a+(b-a)*fa/(fa-fb))}}return r.filter((x,i)=>i===0||x-r[i-1]>0.05)};
  const draw=()=>{let s='<svg viewBox="0 0 530 300" role="img" aria-label="Temperatur im Lauf eines Tages">';
    for(let x=0;x<=24;x+=3)s+='<line x1="'+sx(x)+'" y1="'+sy(0)+'" x2="'+sx(x)+'" y2="'+sy(24)+'" stroke="'+(x?GRID:AX)+'"/>'+T(sx(x),sy(0)+16,x,{a:'middle',c:TX3,s:11});
    for(let y=0;y<=24;y+=4)s+='<line x1="'+sx(0)+'" y1="'+sy(y)+'" x2="'+sx(24)+'" y2="'+sy(y)+'" stroke="'+(y?GRID:AX)+'"/>'+T(sx(0)-6,sy(y)+4,y,{a:'end',c:TX3,s:11});
    s+=T(sx(24),sy(0)+32,'t in h',{a:'end',c:TX3,s:11})+T(sx(0)+6,t0+10,'T in °C',{c:TX3,s:11});
    s+='<path d="'+pth(f,0,24,sx,sy,240)+'" fill="none" stroke="'+CY+'" stroke-width="2.8"/>';
    let help='',n=0;
    if(m==='x'){const v=f(tv);s+='<path d="M'+sx(tv)+' '+sy(0)+' V'+sy(v)+' H'+sx(0)+'" fill="none" stroke="'+AM+'" stroke-width="2" stroke-dasharray="5 4"/><circle cx="'+sx(tv)+'" cy="'+sy(v)+'" r="6.5" fill="'+AM+'"/>'+T(sx(tv)+10,sy(v)-10,'T('+tv+') ≈ '+nf(v,1),{c:AM,s:13,w:700});
      help='Gegeben ist das Argument t = '+tv+'. Gesucht ist der Funktionswert: T('+tv+') ≈ '+nf(v,1)+'. Im Kontext: Um '+tv+' Uhr hat es etwa '+nf(v,1)+' °C.'}
    else{const L=sols(w);n=L.length;s+='<line x1="'+sx(0)+'" y1="'+sy(w)+'" x2="'+sx(24)+'" y2="'+sy(w)+'" stroke="'+AM+'" stroke-width="2" stroke-dasharray="5 4"/>';
      L.forEach(x=>s+='<line x1="'+sx(x)+'" y1="'+sy(w)+'" x2="'+sx(x)+'" y2="'+sy(0)+'" stroke="'+AM+'" stroke-dasharray="3 4"/><circle cx="'+sx(x)+'" cy="'+sy(w)+'" r="6.5" fill="'+AM+'"/>'+T(sx(x),sy(0)-6,'≈ '+nf(x,1),{a:'middle',c:AM,s:12,w:700}));
      help='Gegeben ist der Funktionswert '+w+' °C. Gesucht sind die Argumente. '+(n===0?'Die Linie trifft den Graphen nicht: '+w+' °C werden an diesem Tag nie erreicht.':n===1?'Genau ein Zeitpunkt: um etwa '+nf(L[0],1)+' Uhr.':'Es gibt '+n+' Zeitpunkte: um etwa '+L.map(x=>nf(x,1)).join(' und ')+' Uhr.')}
    fig.innerHTML=s+'</svg>';ctl.querySelector('.ex').innerHTML=tex(m==='x'?'T('+tv+')=\\,?':'T(t)='+w+'\\ \\Rightarrow\\ t=\\,?',true);ctl.querySelector('.bhelp').innerHTML=help;
    ctl.querySelector('.rx').style.display=m==='x'?'flex':'none';ctl.querySelector('.ry').style.display=m==='y'?'flex':'none';GKUTIL.st(fig,{m,t:tv,w,n})};
  ctl.innerHTML='<div class="ctl">'+seg([['x','Funktionswert ablesen'],['y','Argument suchen']],m,'data-m')+'</div><div class="ctl rx">'+RNG('t','t',0,24,1,tv,200,' h')+'</div><div class="ctl ry">'+RNG('w','Temperatur',0,24,1,w,200,' °C')+'</div><div class="ex" style="margin-top:10px;font-size:18px"></div><div class="bhelp on"></div>';
  ctl.querySelectorAll('[data-m]').forEach(bt=>bt.onclick=()=>{m=bt.dataset.m;press(ctl,'data-m',bt);draw()});
  ctl.querySelectorAll('[data-r]').forEach(r=>r.oninput=()=>{const v=+r.value;if(r.dataset.r==='t')tv=v;else w=v;ctl.querySelector('[data-rv="'+r.dataset.r+'"]').textContent=ns(v);draw()});draw();
  DEMO(fig,ctl,[()=>SET(ctl,'[data-r="t"]',6),()=>SET(ctl,'[data-r="t"]',15),()=>CLK(ctl,'[data-m="y"]'),()=>SET(ctl,'[data-r="w"]',10),()=>SET(ctl,'[data-r="w"]',20),()=>SET(ctl,'[data-r="w"]',22),()=>{SET(ctl,'[data-r="w"]',16);CLK(ctl,'[data-m="x"]')}],1300)}

/* ---------------------------------------------------------------- FA 1.7 Modell mit Gültigkeitsbereich */
function modell(fig,ctl){let tv=10;const M=t=>75-3*t;const l=48,t0=14,W=440,H=250,X1=35,Y0=-30,Y1=80,sx=x=>l+x/X1*W,sy=y=>t0+(Y1-y)/(Y1-Y0)*H;
  const draw=()=>{let s='<svg viewBox="0 0 520 300" role="img" aria-label="Wirkstoff im Pflaster: Modell und Gültigkeitsbereich">';
    s+='<rect x="'+sx(25)+'" y="'+sy(Y1)+'" width="'+(sx(X1)-sx(25))+'" height="'+(sy(Y0)-sy(Y1))+'" fill="rgba(255,138,122,.08)"/>'+T((sx(25)+sx(X1))/2,sy(Y1)+18,'Modell gilt nicht',{a:'middle',c:CO,s:12,w:700});
    for(let x=0;x<=X1;x+=5)s+='<line x1="'+sx(x)+'" y1="'+sy(Y0)+'" x2="'+sx(x)+'" y2="'+sy(Y1)+'" stroke="'+(x?GRID:AX)+'"/>'+T(sx(x),sy(0)+16,x,{a:'middle',c:TX3,s:11});
    for(let y=Y0;y<=Y1;y+=10)s+='<line x1="'+sx(0)+'" y1="'+sy(y)+'" x2="'+sx(X1)+'" y2="'+sy(y)+'" stroke="'+(y?GRID:AX)+'"/>'+T(sx(0)-6,sy(y)+4,ns(y,0),{a:'end',c:TX3,s:11});
    s+=T(sx(X1),sy(0)+32,'t in Tagen',{a:'end',c:TX3,s:11})+T(sx(0)+6,t0+10,'M in mg',{c:TX3,s:11});
    s+='<line x1="'+sx(0)+'" y1="'+sy(75)+'" x2="'+sx(25)+'" y2="'+sy(0)+'" stroke="'+CY+'" stroke-width="3"/><line x1="'+sx(25)+'" y1="'+sy(0)+'" x2="'+sx(X1)+'" y2="'+sy(M(X1))+'" stroke="'+CO+'" stroke-width="2.4" stroke-dasharray="6 5"/>';
    const v=M(tv),bad=tv>25,c=bad?CO:AM;s+='<circle cx="'+sx(tv)+'" cy="'+sy(v)+'" r="7" fill="'+c+'"/>'+T(sx(tv)+(tv>28?-12:12),sy(v)-12,'M('+tv+') = '+ns(v,0)+' mg',{a:tv>28?'end':'start',c,s:13,w:700});
    fig.innerHTML=s+'</svg>';ctl.querySelector('.ex').innerHTML=tex('M(t)=75-3\\cdot t\\qquad 0\\le t\\le 25',true);
    ctl.querySelector('.bhelp').innerHTML=bad?'Das Modell liefert '+ns(v,0)+' mg. Eine negative Menge gibt es nicht: Nach 25 Tagen ist das Pflaster leer, das Modell gilt nur für 0 ≤ t ≤ 25.':tv===25?'Nach 25 Tagen ist das Pflaster leer. Hier endet der Gültigkeitsbereich.':'Nach '+tv+' Tagen sind laut Modell noch '+v+' mg im Pflaster. 75 ist die Anfangsmenge, −3 die Abgabe pro Tag.';GKUTIL.st(fig,{t:tv})};
  ctl.innerHTML='<div class="ctl">'+RNG('t','t',0,35,1,tv,220,' Tage')+'</div><div class="ex" style="margin-top:10px;font-size:18px"></div><div class="bhelp on"></div>';
  ctl.querySelector('[data-r]').oninput=e=>{tv=+e.target.value;ctl.querySelector('[data-rv]').textContent=tv;draw()};draw();
  DEMO(fig,ctl,[()=>SET(ctl,'[data-r]',0),()=>SET(ctl,'[data-r]',12),()=>SET(ctl,'[data-r]',25),()=>SET(ctl,'[data-r]',32),()=>SET(ctl,'[data-r]',10)],1300)}

/* ---------------------------------------------------------------- FA 1.8 Mehrere Veränderliche */
function mehrvar(fig,ctl){let r=1,h=1;const R=[[0.5,'½'],[1,'1'],[2,'2'],[3,'3']],HH=[[0.25,'¼'],[0.5,'½'],[1,'1'],[2,'2'],[3,'3']],TF={0.25:'\\tfrac{1}{4}',0.5:'\\tfrac{1}{2}'},tf=v=>TF[v]||String(v);
  const cyl=(cx,base,rr,hh,c,op)=>{const ry=rr*0.28;return '<path d="M'+(cx-rr)+' '+(base-hh)+' V'+base+' A'+rr+' '+ry+' 0 0 0 '+(cx+rr)+' '+base+' V'+(base-hh)+'" fill="'+op+'" stroke="'+c+'" stroke-width="2"/><ellipse cx="'+cx+'" cy="'+(base-hh)+'" rx="'+rr+'" ry="'+ry+'" fill="'+op+'" stroke="'+c+'" stroke-width="2"/>'};
  const draw=()=>{const f=r*r*h;let s='<svg viewBox="0 0 560 320" role="img" aria-label="Zylinder vorher und nachher">';
    s+=cyl(100,270,28,50,NE,'rgba(201,210,224,.06)')+T(100,300,'vorher',{a:'middle',c:TX3,s:12})+T(100,200,'V',{a:'middle',c:NE,s:16,w:700});
    s+=cyl(360,270,28*r,50*h,CY,'rgba(92,225,230,.10)')+T(360,300,'nachher',{a:'middle',c:TX3,s:12});
    s+=T(360,Math.max(40,270-50*h-28*r*0.28-14),'V · '+nf(f,2),{a:'middle',c:f===1?GN:AM,s:18,w:700});
    fig.innerHTML=s+'</svg>';
    ctl.querySelector('.ex').innerHTML=tex('V_{\\text{neu}}=\\pi\\cdot('+(r===1?'':tf(r)+'\\,')+'r)^2\\cdot('+(h===1?'':tf(h)+'\\,')+'h)='+(f===1?'V':tf(f)+'\\cdot V'),true);
    ctl.querySelector('.bhelp').innerHTML='Faktor beim Radius: '+nf(r)+', im Quadrat '+nf(r*r)+'. Faktor bei der Höhe: '+nf(h)+'. Zusammen: '+nf(r*r)+' · '+nf(h)+' = '+nf(f)+'.'+(f===1?' Das Volumen bleibt gleich.':'');
    GKUTIL.st(fig,{r,h,f})};
  ctl.innerHTML='<div class="ctl"><span class="b6" style="margin-right:8px">Radius ·</span>'+seg(R,r,'data-rf')+'</div><div class="ctl"><span class="b6" style="margin-right:8px">Höhe ·</span>'+seg(HH,h,'data-hf')+'</div><div class="ex" style="margin-top:10px;font-size:18px"></div><div class="bhelp on"></div>';
  ctl.querySelectorAll('[data-rf]').forEach(bt=>bt.onclick=()=>{r=+bt.dataset.rf;press(ctl,'data-rf',bt);draw()});
  ctl.querySelectorAll('[data-hf]').forEach(bt=>bt.onclick=()=>{h=+bt.dataset.hf;press(ctl,'data-hf',bt);draw()});draw();
  DEMO(fig,ctl,[()=>CLK(ctl,'[data-rf="2"]'),()=>CLK(ctl,'[data-rf="3"]'),()=>{CLK(ctl,'[data-rf="2"]');CLK(ctl,'[data-hf="0.5"]')},()=>CLK(ctl,'[data-hf="0.25"]'),()=>{CLK(ctl,'[data-rf="1"]');CLK(ctl,'[data-hf="1"]')}],1500)}
