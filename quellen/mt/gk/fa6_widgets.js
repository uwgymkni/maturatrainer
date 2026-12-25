/* FA 6 · interaktive Abbildungen (Glascockpit-Stil). Farbregel: Cyan = f, Amber = Periode bzw. Fokus, Rest neutral. */
(function(){
const {tex,fmt}=GKUTIL;
const CY='#5CE1E6',AM='#FFB547',TX='#AEB9CC',TX3='#8A97AD',NE='#C9D2E0',GRID='#16223A',AX='#3A4866';
const T=(x,y,s,o)=>'<text x="'+x+'" y="'+y+'" fill="'+((o&&o.c)||TX)+'" font-family="'+((o&&o.f)||'B612 Mono')+'" font-size="'+((o&&o.s)||13)+'"'+(o&&o.a?' text-anchor="'+o.a+'"':'')+(o&&o.w?' font-weight="'+o.w+'"':'')+'>'+s+'</text>';
const seg=(items,cur,attr)=>'<div class="seg">'+items.map(i=>'<button type="button" '+attr+'="'+i[0]+'" aria-pressed="'+(String(i[0])===String(cur))+'">'+i[1]+'</button>').join('')+'</div>';
const press=(ctl,attr,b)=>ctl.querySelectorAll('['+attr+']').forEach(z=>z.setAttribute('aria-pressed',z===b));
const nf=(v,d)=>fmt(Math.round(v*Math.pow(10,d==null?2:d))/Math.pow(10,d==null?2:d)),nt=v=>String(nf(v)).replace(',','{,}'),ns=v=>(v<0?'−'+nf(-v):String(nf(v)));
function sinus(fig,ctl,G,I){I=I||{};let a=I.a||2,b=I.b||2,m=I.m||'ab',kc=0;const CL=['0','π/4','π/2','3π/4','π','5π/4','3π/2','7π/4','2π'],CLT=['0','\\tfrac{\\pi}{4}','\\tfrac{\\pi}{2}','\\tfrac{3\\pi}{4}','\\pi','\\tfrac{5\\pi}{4}','\\tfrac{3\\pi}{2}','\\tfrac{7\\pi}{4}','2\\pi'];const P=Math.PI,X0=-0.3,X1=2*P+0.3,l=30,t=14,W=600,H=300,sx=x=>l+(x-X0)/(X1-X0)*(W-l-10),sy=y=>t+(3.4-y)/6.8*(H-t-20);
  const draw=()=>{let s='<svg viewBox="0 0 600 300" role="img" aria-label="Sinusfunktion">';
    for(let y=-3;y<=3;y++)s+='<line x1="'+sx(X0)+'" y1="'+sy(y)+'" x2="'+sx(X1)+'" y2="'+sy(y)+'" stroke="'+(y?GRID:AX)+'" stroke-width="'+(y?1:1.6)+'"/>'+(y?T(sx(0)-6,sy(y)+4,ns(y),{a:'end',c:TX3,s:10}):'');
    [[P/2,'π/2'],[P,'π'],[3*P/2,'3π/2'],[2*P,'2π']].forEach(([x,lb])=>s+='<line x1="'+sx(x)+'" y1="'+sy(-3.4)+'" x2="'+sx(x)+'" y2="'+sy(3.4)+'" stroke="'+GRID+'"/>'+T(sx(x),sy(0)+16,lb,{a:'middle',c:TX3,s:11}));
    s+='<line x1="'+sx(0)+'" y1="'+sy(-3.4)+'" x2="'+sx(0)+'" y2="'+sy(3.4)+'" stroke="'+AX+'" stroke-width="1.6"/>';
    const pth=(f,c,w,d)=>{let p='';for(let i=0;i<=400;i++){const x=X0+(X1-X0)*i/400;p+=(i?'L':'M')+sx(x).toFixed(1)+' '+sy(f(x)).toFixed(1)}return '<path d="'+p+'" fill="none" stroke="'+c+'" stroke-width="'+w+'"'+(d?' stroke-dasharray="'+d+'"':'')+'/>'};
    let help='',eq='';
    if(m==='viertel'){const p=2*P/b;s+=pth(x=>a*Math.sin(b*x),CY,3);
      [[1,'p/4',a],[2,'p/2',0],[3,'3p/4',-a],[4,'p',0]].forEach(([q,lb,v])=>{const x=q*p/4;if(x<=X1)s+='<line x1="'+sx(x)+'" y1="'+sy(0)+'" x2="'+sx(x)+'" y2="'+sy(v)+'" stroke="'+AM+'" stroke-dasharray="3 4"/><circle cx="'+sx(x)+'" cy="'+sy(v)+'" r="6" fill="'+AM+'"/>'+T(sx(x),v<0?sy(v)+22:sy(v)-12,lb+': '+ns(v),{a:'middle',c:AM,s:12,w:700})});
      eq='p=\\frac{2\\pi}{'+nt(b)+'}\\approx '+nt(p);
      help='Periode p ≈ '+nf(p)+'. Bei einem Viertel der Periode (x ≈ '+nf(p/4)+') ist f am größten: '+ns(a)+'. Bei der Hälfte ist f null, bei drei Vierteln −'+nf(a)+'. Diese Werte hängen nur von a ab.'}
    else if(m==='vgl'){const cmp=(u,v)=>u>v?'>':u<v?'<':'=',hc=(u,v)=>u>v?'&gt;':u<v?'&lt;':'=';s+=pth(x=>2*Math.sin(x),NE,2.2,'7 5')+pth(x=>a*Math.sin(b*x),CY,3)+T(sx(X1)-4,sy(3.4)+12,'f durchgezogen, g gestrichelt',{a:'end',c:TX3,s:11});
      eq='f(x)='+nt(a)+'\\cdot\\sin('+nt(b)+'x)\\qquad a'+cmp(a,2)+'c,\\ \\ b'+cmp(b,1)+'d';
      help='a '+hc(a,2)+' c: '+(a>2?'f schlägt höher aus.':a<2?'g schlägt höher aus.':'Beide schlagen gleich hoch aus.')+' b '+hc(b,1)+' d: '+(b>1?'f hat mehr Nullstellen auf derselben Strecke.':b<1?'f hat weniger Nullstellen auf derselben Strecke.':'Beide haben dieselben Nullstellen.')}
    else if(m==='versch'){const c=kc*P/4;s+=pth(Math.cos,NE,2.2,'7 5')+pth(x=>Math.sin(x+c),CY,3);
      if(kc>0&&kc<=2)s+='<path d="M'+sx(P/2)+' '+(sy(1)-14)+' H'+(sx(P/2-c)+8)+'" stroke="'+AM+'" stroke-width="2.4"/><polygon points="'+sx(P/2-c)+','+(sy(1)-14)+' '+(sx(P/2-c)+10)+','+(sy(1)-19)+' '+(sx(P/2-c)+10)+','+(sy(1)-9)+'" fill="'+AM+'"/>';
      s+=T(sx(X1)-4,sy(3.4)+12,'sin(x + '+CL[kc]+') durchgezogen, cos(x) gestrichelt',{a:'end',c:TX3,s:11});
      eq='\\sin\\left(x+'+CLT[kc]+'\\right)'+(kc===2?'=\\cos(x)':kc===4?'=-\\sin(x)':kc===6?'=-\\cos(x)':kc%8===0?'=\\sin(x)':'');
      help=kc===0?'Ohne Verschiebung ist es der Sinus selbst. Gestrichelt ist der Cosinus.':kc===2?'Deckungsgleich: Um π/2 nach links verschoben wird der Sinus zum Cosinus, cos(x) = sin(x + π/2).':kc===4?'Um π verschoben: −sin(x), der Sinus an der x-Achse gespiegelt.':kc===6?'Um 3π/2 verschoben: −cos(x).':kc===8?'Um 2π verschoben: wieder sin(x). Nach einer ganzen Periode ist alles wie vorher.':'Der Sinus ist um '+CL[kc]+' nach links verschoben. Ein Plus in der Klammer schiebt nach links.'}
    else if(m==='ab'){const p=2*P/b;s+=pth(Math.sin,'#3A4866',1.8,'6 6')+pth(x=>a*Math.sin(b*x),CY,3);
      if(p<=X1)s+='<path d="M'+sx(0)+' '+(sy(-a)+18)+' v8 H'+sx(p)+' v-8" fill="none" stroke="'+AM+'" stroke-width="2.4"/>'+T((sx(0)+sx(p))/2,sy(-a)+44,'Periode '+nf(p)+' ≈ 2π/'+nf(b),{a:'middle',c:AM,s:12,w:700});
      s+='<circle cx="'+sx(P/(2*b))+'" cy="'+sy(a)+'" r="5.5" fill="'+AM+'"/>';eq='f(x)='+nt(a)+'\\cdot\\sin('+nt(b)+'x)\\qquad p=\\frac{2\\pi}{'+nt(b)+'}\\approx '+nt(2*P/b);
      help='a = '+ns(a)+' ist der größte Ausschlag, der Ton wird damit lauter. b = '+ns(b)+' bestimmt die Periode 2π : '+ns(b)+' ≈ '+nf(2*P/b)+': größeres b, kürzere Periode, höherer Ton.'}
    else if(m==='cos'){s+=pth(Math.sin,NE,2.2)+pth(Math.cos,CY,3);s+='<path d="M'+sx(P/2)+' '+sy(1)+' H'+(sx(0)+6)+'" stroke="'+AM+'" stroke-width="2.4"/><polygon points="'+sx(0)+','+sy(1)+' '+(sx(0)+10)+','+(sy(1)-5)+' '+(sx(0)+10)+','+(sy(1)+5)+'" fill="'+AM+'"/>'+T(sx(P/4),sy(1)-10,'π/2 nach links',{a:'middle',c:AM,s:12,w:700});
      eq='\\cos(x)=\\sin\\left(x+\\tfrac{\\pi}{2}\\right)';help='Der Cosinus (cyan) ist der Sinus (hell), um π/2 nach links verschoben. Das Maximum von sin bei π/2 landet bei 0.'}
    else{s+=pth(Math.sin,NE,2.2)+pth(Math.cos,CY,3);[0,P,2*P].forEach(x=>s+='<line x1="'+sx(x-0.5)+'" y1="'+sy(Math.sin(x)-0.5*Math.cos(x))+'" x2="'+sx(x+0.5)+'" y2="'+sy(Math.sin(x)+0.5*Math.cos(x))+'" stroke="'+AM+'" stroke-width="2.4"/><circle cx="'+sx(x)+'" cy="'+sy(Math.cos(x))+'" r="5.5" fill="'+AM+'"/>');
      eq='(\\sin x)^\\prime=\\cos x,\\qquad(\\cos x)^\\prime=-\\sin x';help='Die Tangenten an sin (amber) haben bei 0, π, 2π die Steigung 1, −1, 1. Genau diese Werte hat cos dort.'}
    fig.innerHTML=s+'</svg>';ctl.querySelector('.ex').innerHTML=tex(eq,true);ctl.querySelector('.bhelp').innerHTML=help;ctl.querySelector('.ab').style.display=(m==='ab'||m==='viertel'||m==='vgl')?'flex':'none';ctl.querySelector('.cc').style.display=m==='versch'?'flex':'none';GKUTIL.st(fig,{a,b,m,k:kc})};
  const rng=(k,lab,min,max,st,val)=>'<label class="b6" style="display:inline-flex;gap:8px;align-items:center;margin-right:14px">'+lab+' = <input type="range" min="'+min+'" max="'+max+'" step="'+st+'" value="'+val+'" data-r="'+k+'" style="width:150px"> <span data-rv="'+k+'">'+ns(val)+'</span></label>';
  ctl.innerHTML='<div class="ctl"'+(I.only?' style="display:none"':'')+'>'+seg([['ab','a und b'],['cos','Cosinus']],m,'data-m')+(I.only?'':'<button type="button" class="btn sec" data-ton>Ton anhören</button>')+'</div><div class="ctl ab">'+rng('a','a',0.5,3,0.5,a)+rng('b','b',0.5,4,0.5,b)+'</div><div class="ctl cc"><label class="b6" style="display:inline-flex;gap:8px;align-items:center">c = <input type="range" min="0" max="8" step="1" value="0" data-r="k" style="width:180px"> <span data-rv="k">0</span></label></div><div class="ex" style="margin-top:10px;font-size:18px"></div><div class="bhelp on"></div>';
  ctl.querySelectorAll('[data-m]').forEach(bt=>bt.onclick=()=>{m=bt.dataset.m;press(ctl,'data-m',bt);draw()});
  /* a = Lautstärke, b = Tonhöhe: b = 1 klingt wie 220 Hz */
  const tb=ctl.querySelector('[data-ton]');if(tb)tb.onclick=()=>{try{const AC=window.AudioContext||window.webkitAudioContext,ac=sinus.ac=sinus.ac||new AC();ac.resume();const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.frequency.value=220*b;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.09*a,t+.03);g.gain.setValueAtTime(.09*a,t+1);g.gain.linearRampToValueAtTime(0,t+1.25);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+1.3)}catch(e){tb.textContent='Kein Ton möglich'}};
  ctl.querySelectorAll('[data-r]').forEach(r=>r.oninput=()=>{const v=+r.value,k=r.dataset.r;if(k==='a')a=v;else if(k==='b')b=v;else kc=v;ctl.querySelector('[data-rv="'+k+'"]').textContent=k==='k'?CL[kc]:ns(v);draw()});draw();if(I.only){const dm={viertel:[()=>SET(ctl,'[data-r="b"]',2),()=>SET(ctl,'[data-r="b"]',3),()=>SET(ctl,'[data-r="a"]',3),()=>{SET(ctl,'[data-r="a"]',2);SET(ctl,'[data-r="b"]',1)}],vgl:[()=>SET(ctl,'[data-r="a"]',2),()=>SET(ctl,'[data-r="b"]',1),()=>SET(ctl,'[data-r="a"]',3),()=>{SET(ctl,'[data-r="a"]',1);SET(ctl,'[data-r="b"]',2)}],versch:[1,2,3,4,5,6,7,8,0].map(v=>()=>SET(ctl,'[data-r="k"]',v))}[m];DEMO(fig,ctl,dm,1100)}else GKUTIL.play(fig,ctl,(Q,done)=>{const clk=q=>{const e=ctl.querySelector(q);if(e)e.click()};const inp=(q,v)=>{const e=ctl.querySelector(q);if(e){e.value=v;e.dispatchEvent(new Event('input'))}};const steps=(arr,ms,end)=>{let i=0;const nx=()=>{if(i>=arr.length){end();return}arr[i++]();Q.wait(ms,nx)};nx()};const sweep=(q,a,b,ms,st,end)=>Q.tween(ms,k=>{let v=a+(b-a)*k;if(st)v=Math.round(v/st)*st;inp(q,+v.toFixed(3))},end);clk('[data-m="ab"]');sweep('[data-r="a"]',1,3,1400,0.5,()=>sweep('[data-r="b"]',1,4,1800,0.5,()=>{sweep('[data-r="a"]',3,1,800,0.5,()=>{});sweep('[data-r="b"]',4,1,800,0.5,()=>steps([()=>clk('[data-m="cos"]'),()=>clk('[data-m="abl"]'),()=>clk('[data-m="ab"]')],2000,done))}));})}
/* ---------------------------------------------------------------- neue Abbildungen (21.12.) */
const DEMO=(fig,ctl,acts,ms)=>GKUTIL.play(fig,ctl,(Q,done)=>{let i=0;const nx=()=>{if(i>=acts.length){done();return}acts[i++]();Q.wait(ms||1300,nx)};nx()});
const SET=(ctl,q,v)=>{const e=ctl.querySelector(q);if(e){e.value=v;e.dispatchEvent(new Event('input'))}},CLK=(ctl,q)=>{const e=ctl.querySelector(q);if(e)e.click()};
/* FA 6.2, 6.3, 6.5: die Sinus-Abbildung, jeweils nur mit einer Ansicht */
const viertel=(fig,ctl,G)=>sinus(fig,ctl,G,{m:'viertel',only:1,a:2,b:1});
const sinvgl=(fig,ctl,G)=>sinus(fig,ctl,G,{m:'vgl',only:1,a:1,b:2});
const versch=(fig,ctl,G)=>sinus(fig,ctl,G,{m:'versch',only:1});

/* ---------------------------------------------------------------- FA 6.4 Riesenrad und Periode */
function riesenrad(fig,ctl){let tv=0,TT=12;const cx=112,cy=150,R=100,l=252,W=360,X1=30,sx=x=>l+x/X1*W,sy=y=>cy-10*y,P=Math.PI;
  const h=t=>10*Math.sin(2*P*t/TT);
  const draw=()=>{const hv=h(tv),ph=2*P*tv/TT,gx=cx+R*Math.cos(ph),gy=cy-R*Math.sin(ph);let s='<svg viewBox="0 0 630 300" role="img" aria-label="Riesenrad und Höhe der Gondel">';
    s+='<circle cx="'+cx+'" cy="'+cy+'" r="'+R+'" fill="none" stroke="'+NE+'" stroke-width="2"/>';for(let k=0;k<8;k++){const q=k*P/4;s+='<line x1="'+cx+'" y1="'+cy+'" x2="'+(cx+R*Math.cos(q))+'" y2="'+(cy-R*Math.sin(q))+'" stroke="'+AX+'" stroke-width="1.4"/>'}
    s+='<line x1="'+cx+'" y1="'+cy+'" x2="'+(cx-40)+'" y2="'+(cy+130)+'" stroke="'+AX+'" stroke-width="3"/><line x1="'+cx+'" y1="'+cy+'" x2="'+(cx+40)+'" y2="'+(cy+130)+'" stroke="'+AX+'" stroke-width="3"/><circle cx="'+cx+'" cy="'+cy+'" r="5" fill="'+NE+'"/>';
    for(let x=0;x<=X1;x+=3)s+='<line x1="'+sx(x)+'" y1="'+sy(-11)+'" x2="'+sx(x)+'" y2="'+sy(11)+'" stroke="'+(x?GRID:AX)+'"/>'+(x%6===0?T(sx(x),sy(0)+16,x,{a:'middle',c:TX3,s:11}):'');
    for(let y=-10;y<=10;y+=5)s+='<line x1="'+sx(0)+'" y1="'+sy(y)+'" x2="'+sx(X1)+'" y2="'+sy(y)+'" stroke="'+(y?GRID:AX)+'"/>'+(y?T(sx(0)-6,sy(y)+4,ns(y),{a:'end',c:TX3,s:11}):'');
    s+=T(sx(X1),sy(0)+32,'t in min',{a:'end',c:TX3,s:11})+T(sx(0)+6,sy(11)+4,'Höhe über der Nabe in m',{c:TX3,s:11});
    let d='';for(let i=0;i<=360;i++){const x=X1*i/360;d+=(i?'L':'M')+sx(x).toFixed(1)+' '+sy(h(x)).toFixed(1)}s+='<path d="'+d+'" fill="none" stroke="'+CY+'" stroke-width="2.8"/>';
    s+='<line x1="'+gx+'" y1="'+gy+'" x2="'+sx(tv)+'" y2="'+sy(hv)+'" stroke="'+AM+'" stroke-dasharray="4 5" stroke-width="1.4"/>';
    const oth=[];for(let k=-3;k<=3;k++){const u=tv+k*TT;if(k&&u>=0&&u<=X1)oth.push(u)}
    oth.forEach(u=>s+='<circle cx="'+sx(u)+'" cy="'+sy(hv)+'" r="6" fill="none" stroke="'+AM+'" stroke-width="2.2"/>');
    const b0=tv+TT<=X1?tv:tv-TT;if(b0>=0)s+='<path d="M'+sx(b0)+' '+(sy(-10)+14)+' v8 H'+sx(b0+TT)+' v-8" fill="none" stroke="'+AM+'" stroke-width="2.2"/>'+T((sx(b0)+sx(b0+TT))/2,sy(-10)+38,'T = '+TT+' min',{a:'middle',c:AM,s:12,w:700});
    s+='<rect x="'+(gx-9)+'" y="'+(gy-7)+'" width="18" height="14" rx="3" fill="'+AM+'"/><circle cx="'+sx(tv)+'" cy="'+sy(hv)+'" r="6.5" fill="'+AM+'"/>';
    fig.innerHTML=s+'</svg>';ctl.querySelector('.ex').innerHTML=tex('f(t)=10\\cdot\\sin\\left(\\tfrac{2\\pi}{'+TT+'}\\cdot t\\right)',true);
    const lage=Math.abs(hv)<1e-9?'auf Höhe der Nabe':nf(Math.abs(hv),1)+' m '+(hv>0?'über':'unter')+' der Nabe';
    ctl.querySelector('.bhelp').innerHTML='Nach '+tv+' min ist die Gondel '+lage+'. Es gilt f(t + '+TT+') = f(t).'+(oth.length?' Dieselbe Höhe und dieselbe Richtung hat sie bei '+oth.map(u=>nf(u)).join(' und ')+' min, also eine Umdrehung früher oder später.':'');
    GKUTIL.st(fig,{t:tv,T:TT,h:Math.round(hv*1e6)/1e6})};
  const rng=(k,lab,min,max,st,val)=>'<label class="b6" style="display:inline-flex;gap:8px;align-items:center;margin-right:14px">'+lab+' = <input type="range" min="'+min+'" max="'+max+'" step="'+st+'" value="'+val+'" data-r="'+k+'" style="width:170px"> <span data-rv="'+k+'">'+ns(val)+'</span> min</label>';
  ctl.innerHTML='<div class="ctl"><span class="b6" style="margin-right:8px">Umdrehung in</span>'+seg([['8','8 min'],['12','12 min'],['20','20 min']],TT,'data-u')+'</div><div class="ctl">'+rng('t','t',0,30,1,tv)+'</div><div class="ex" style="margin-top:10px;font-size:18px"></div><div class="bhelp on"></div>';
  ctl.querySelectorAll('[data-u]').forEach(bt=>bt.onclick=()=>{TT=+bt.dataset.u;press(ctl,'data-u',bt);draw()});
  ctl.querySelector('[data-r]').oninput=e=>{tv=+e.target.value;ctl.querySelector('[data-rv]').textContent=tv;draw()};draw();
  DEMO(fig,ctl,[...[3,6,9,12,15].map(v=>()=>SET(ctl,'[data-r]',v)),()=>CLK(ctl,'[data-u="20"]'),()=>SET(ctl,'[data-r]',5),()=>{CLK(ctl,'[data-u="12"]');SET(ctl,'[data-r]',0)}],1100)}

window.GKW=window.GKW||{};/* ---------------------------------------------------------------- FA 6.6: Tangente tastet die Steigung ab */
function tangente(fig,ctl){let k=8,fn='sin';const P=Math.PI,X0=-0.25,X1=2*P+0.25,W=600,H=300,l=34,t=16,rx=(W-l-12)/(X1-X0),ry=(H-t-24)/3.2,sx=x=>l+(x-X0)*rx,sy=y=>t+(1.6-y)*ry;
  const F={sin:[Math.sin,Math.cos,'sin x','cos x','\\cos'],cos:[Math.cos,x=>-Math.sin(x),'cos x','−sin x','-\\sin']};
  const LB=['0','π/4','π/2','3π/4','π','5π/4','3π/2','7π/4','2π'],LT=['0','\\tfrac{\\pi}{4}','\\tfrac{\\pi}{2}','\\tfrac{3\\pi}{4}','\\pi','\\tfrac{5\\pi}{4}','\\tfrac{3\\pi}{2}','\\tfrac{7\\pi}{4}','2\\pi'];
  const pth=(f,a,b,c,w,d)=>{let p='';for(let i=0;i<=240;i++){const x=a+(b-a)*i/240;p+=(i?'L':'M')+sx(x).toFixed(1)+' '+sy(f(x)).toFixed(1)}return '<path d="'+p+'" fill="none" stroke="'+c+'" stroke-width="'+w+'"'+(d?' stroke-dasharray="'+d+'"':'')+'/>'};
  const draw=()=>{const [f,d,fl,dl,dt]=F[fn],x=k*P/24,y=f(x),m=d(x),mm=Math.abs(m)<1e-9?0:m;
    let s='<svg viewBox="0 0 600 300" role="img" aria-label="Tangente am Graphen und der Graph ihrer Steigung">';
    [-1,0,1].forEach(v=>s+='<line x1="'+sx(X0)+'" y1="'+sy(v)+'" x2="'+sx(X1)+'" y2="'+sy(v)+'" stroke="'+(v?GRID:AX)+'" stroke-width="'+(v?1:1.6)+'"/>'+(v?T(sx(0)-6,sy(v)+4,v<0?'−1':'1',{a:'end',c:TX3,s:11}):''));
    [[P/2,'π/2'],[P,'π'],[3*P/2,'3π/2'],[2*P,'2π']].forEach(([xx,lb])=>s+='<line x1="'+sx(xx)+'" y1="'+sy(-1.5)+'" x2="'+sx(xx)+'" y2="'+sy(1.5)+'" stroke="'+GRID+'"/>'+T(sx(xx),sy(0)+16,lb,{a:'middle',c:TX3,s:11}));
    s+='<line x1="'+sx(0)+'" y1="'+sy(-1.55)+'" x2="'+sx(0)+'" y2="'+sy(1.55)+'" stroke="'+AX+'" stroke-width="1.6"/>';
    s+=pth(f,X0,X1,NE,2.4);if(x>0)s+=pth(d,0,x,CY,3.2);
    const L=Math.hypot(rx,m*ry),ux=62*rx/L/rx,uy=62*m*ry/L/ry;
    s+='<line x1="'+sx(x)+'" y1="'+sy(y)+'" x2="'+sx(x)+'" y2="'+sy(m)+'" stroke="'+TX3+'" stroke-dasharray="3 4"/>';
    s+='<line x1="'+sx(x-ux).toFixed(1)+'" y1="'+sy(y-uy).toFixed(1)+'" x2="'+sx(x+ux).toFixed(1)+'" y2="'+sy(y+uy).toFixed(1)+'" stroke="'+AM+'" stroke-width="2.6"/>';
    s+='<circle cx="'+sx(x)+'" cy="'+sy(y)+'" r="6" fill="'+AM+'"/><circle cx="'+sx(x)+'" cy="'+sy(m)+'" r="6.5" fill="'+CY+'"/>';
    s+=T(l+8,30,'f(x) = '+fl,{c:NE,s:12,w:700})+T(l+8,48,'Steigung von f'+(k>=36?' = '+dl:''),{c:CY,s:12,w:700});
    fig.innerHTML=s+'</svg>';GKUTIL.st(fig,{k,fn});
    ctl.querySelector('[data-rv="x"]').textContent=k%6===0?LB[k/6]:nf(x,2);
    const xs=k%6===0?LT[k/6]:nt(x);
    ctl.querySelector('.ex').innerHTML=tex('f^\\prime\\!\\left('+xs+'\\right)='+dt+'\\!\\left('+xs+'\\right)'+(Math.abs(mm*100-Math.round(mm*100))<1e-6?'=':'\\approx ')+nt(mm),true);
    ctl.querySelector('.bhelp').innerHTML=mm===0?'Die Tangente liegt waagrecht: Steigung 0. Der cyane Punkt sitzt genau auf der x-Achse.':Math.abs(Math.abs(mm)-1)<1e-9?'Steilste Stelle: Steigung '+ns(mm)+'. Der cyane Punkt ist ganz '+(mm>0?'oben':'unten')+'.':'Die Tangente zeigt, wie steil f bei x ist. Der cyane Punkt trägt diese Steigung als Höhe auf. Schieben Sie weiter: Die cyane Spur ist der Graph der Ableitung.'};
  ctl.innerHTML='<div class="ctl">'+seg([['sin','f(x) = sin x'],['cos','f(x) = cos x']],fn,'data-fn')+'</div><div class="ctl"><label class="b6" style="display:inline-flex;gap:8px;align-items:center;white-space:nowrap">x = <input type="range" min="0" max="48" step="1" value="'+k+'" data-r="x" style="width:240px"> <span data-rv="x"></span></label></div><div class="ex" style="margin-top:12px;font-size:18px"></div><div class="bhelp on"></div>';
  ctl.querySelectorAll('[data-fn]').forEach(b=>b.onclick=()=>{fn=b.dataset.fn;press(ctl,'data-fn',b);draw()});
  ctl.querySelector('[data-r="x"]').oninput=e=>{k=+e.target.value;draw()};draw();
  GKUTIL.play(fig,ctl,(Q,done)=>{const clk=q=>{const e=ctl.querySelector(q);if(e)e.click()};const inp=v=>{const e=ctl.querySelector('[data-r="x"]');e.value=v;e.dispatchEvent(new Event('input'))};const sweep=(a,b,ms,end)=>Q.tween(ms,z=>inp(Math.round(a+(b-a)*z)),end);
    clk('[data-fn="sin"]');sweep(0,48,4200,()=>Q.wait(1200,()=>{clk('[data-fn="cos"]');sweep(0,48,4200,()=>Q.wait(1200,()=>{clk('[data-fn="sin"]');inp(8);done()}))}))})}

const AUF={
 tangente:[
  {q:'Wo hat der Sinus die **Steigung 0**? Schieben Sie die Tangente dorthin.',ok:s=>s.fn==='sin'&&(s.k===12||s.k===36),tip:'Steigung 0 heißt: Die Tangente liegt waagrecht.',yes:'Bei $\\frac{\\pi}{2}$ und $\\frac{3\\pi}{2}$ liegt die Tangente waagrecht. Genau dort hat $\\cos$ seine Nullstellen.'},
  {q:'Wo steigt der Sinus **am steilsten**?',ok:s=>s.fn==='sin'&&(s.k===0||s.k===48),tip:'Am steilsten heißt: größte Steigung. Wo ist der cyane Punkt am höchsten?',yes:'Bei 0 und $2\\pi$, Steigung 1. Dort ist $\\cos$ am größten: $\\cos(0)=1$.'},
  {q:'Schalten Sie auf **cos x**. Wo fällt der Cosinus am steilsten?',ok:s=>s.fn==='cos'&&s.k===12,yes:'Bei $\\frac{\\pi}{2}$ mit Steigung $-1=-\\sin\\left(\\frac{\\pi}{2}\\right)$. Darum gilt $(\\cos x)^\\prime=-\\sin x$, mit Minus.'}],
 viertel:[
  {q:'Stellen Sie **b = 2** ein. Wo liegt jetzt das Maximum?',ok:s=>s.b===2,yes:'Bei $\\frac{p}{4}=\\frac{\\pi}{4}$: Die Periode ist $\\pi$, ein Viertel davon $\\frac{\\pi}{4}$.'},
  {q:'Machen Sie den Wert bei $\\frac{3p}{4}$ zu **−3**.',ok:s=>s.a===3,yes:'$f\\left(\\frac{3p}{4}\\right)=-a$, also $a=3$. Das $b$ spielt dafür keine Rolle.'},
  {q:'Bei welchem $b$ liegt das Maximum bei $\\frac{\\pi}{8}$?',ok:s=>s.b===4,tip:'$\\frac{p}{4}=\\frac{\\pi}{8}$. Wie lang ist dann die Periode?',yes:'$\\frac{p}{4}=\\frac{\\pi}{8}$ heißt $p=\\frac{\\pi}{2}$, also $b=\\frac{2\\pi}{p}=4$.'}],
 sinvgl:[
  {q:'Stellen Sie $f$ so ein, dass **a < c** und **b = d** gilt.',ok:s=>s.a<2&&s.b===1,yes:'Dieselben Nullstellen ($b=d=1$), aber $g$ schlägt höher aus.'},
  {q:'Jetzt soll $f$ **höher ausschlagen und schneller schwingen** als $g$.',ok:s=>s.a>2&&s.b>1,yes:'$a>c$ und $b>d$: höhere Ausschläge und mehr Nullstellen auf derselben Strecke.'},
  {q:'Machen Sie die beiden Graphen **deckungsgleich**.',ok:s=>s.a===2&&s.b===1,yes:'$a=c=2$ und $b=d=1$: dieselbe Funktion.'}],
 versch:[
  {q:'Schieben Sie den Sinus **genau auf den Cosinus**.',ok:s=>s.k===2,yes:'Um $\\frac{\\pi}{2}$ nach links: $\\sin\\left(x+\\frac{\\pi}{2}\\right)=\\cos(x)$.'},
  {q:'Bei welcher Verschiebung entsteht **−sin(x)**?',ok:s=>s.k===4,yes:'Bei $\\pi$, einer halben Periode: Der Graph steht auf dem Kopf.'},
  {q:'Ab welcher Verschiebung ist es **wieder der Sinus**?',ok:s=>s.k===8,yes:'Nach $2\\pi$, einer ganzen Periode: $\\sin(x+2\\pi)=\\sin(x)$.'}],
 riesenrad:[
  {q:'Fahren Sie die Gondel **ganz nach oben**.',ok:s=>s.T===12&&Math.abs(s.h-10)<1e-6,tip:'Oben ist die Gondel nach einem Viertel einer Umdrehung.',yes:'Ganz oben ist sie 10 m über der Nabe, nach einem Viertel der Umdrehung: bei 3, 15 oder 27 min.'},
  {q:'Stellen Sie **t = 20** ein. Wann davor war die Gondel in derselben Lage?',ok:s=>s.T===12&&s.t===20,yes:'Bei 8 min, genau eine Umdrehung früher: $f(20)=f(8)$, denn $f(t+12)=f(t)$.'},
  {q:'Das Rad dreht sich langsamer: **20 min** pro Umdrehung. Wann ist die Gondel zum ersten Mal ganz oben?',ok:s=>s.T===20&&s.t===5,yes:'Nach 5 min, einem Viertel von 20. Jetzt ist $b=\\frac{2\\pi}{20}=\\frac{\\pi}{10}$.'}],
 sinus:[
  {q:'Stellen Sie die **Periodenlänge 4π** ein.',ok:s=>s.m==='ab'&&s.b===0.5,tip:'$p=\\frac{2\\pi}{b}$. Welches $b$ ergibt $4\\pi$?',yes:'$b=0{,}5$: $\\frac{2\\pi}{0{,}5}=4\\pi$. Kleines $b$, lange Periode.'},
  {q:'Machen Sie den **größten Ausschlag 3**.',ok:s=>s.m==='ab'&&s.a===3,yes:'Die Amplitude ist $a=3$: Der Graph schwingt zwischen $-3$ und 3.'},
  {q:'Wechseln Sie zu „Cosinus“. Um wie viel ist er verschoben?',ok:s=>s.m==='cos',yes:'Um $\\frac{\\pi}{2}$ nach links: $\\cos(x)=\\sin\\left(x+\\frac{\\pi}{2}\\right)$.'}]};
GKW.fa6={sinus,viertel,sinvgl,versch,riesenrad,tangente,chk:{},auf:AUF};
})();
