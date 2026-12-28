/* AN 1 · interaktive Abbildungen (Glascockpit-Stil) */
(function(){
const {tex,md,fmt}=GKUTIL;
const CY='#5CE1E6',AM='#FFB547',GR='#5BD38A',CO='#FF7A59',MA='#C9D2E0',TX='#AEB9CC',TX3='#8A97AD',LN='#2A3650',INK='#E6ECF5';
const T=(x,y,s,o)=>'<text x="'+x+'" y="'+y+'" fill="'+((o&&o.c)||TX)+'" font-family="'+((o&&o.f)||'B612 Mono')+'" font-size="'+((o&&o.s)||13)+'"'+(o&&o.a?' text-anchor="'+o.a+'"':'')+(o&&o.w?' font-weight="'+o.w+'"':'')+'>'+s+'</text>';
const svgPt=(svg,e)=>{const r=svg.getBoundingClientRect(),vb=svg.viewBox.baseVal;return [(e.clientX-r.left)/r.width*vb.width,(e.clientY-r.top)/r.height*vb.height]};
const eur=v=>fmt(v.toFixed(2)).replace(/,00$/,'')+' €';
const seg=(items,cur,attr)=>'<div class="seg">'+items.map(i=>'<button type="button" '+attr+'="'+i[0]+'" aria-pressed="'+(i[0]===cur)+'">'+i[1]+'</button>').join('')+'</div>';

/* ---------- AN 1.1 Säulen ---------- */
function bars(fig,ctl){let A=10,E=12.5,mode='abs',sel=1;const X0=70,Y0=280,TOP=30,MAX=20,sy=v=>Y0-(Y0-TOP)*v/MAX,BW=96,BX=[210,400];
  const draw=()=>{const d=E-A,rel=d/A,f=E/A;let s='<svg viewBox="0 0 640 320" role="img" aria-label="Zwei Säulen: Anfang '+fmt(A)+' Euro, Ende '+fmt(E)+' Euro">';
    for(let v=0;v<=MAX;v+=2.5)s+='<line x1="'+X0+'" y1="'+sy(v)+'" x2="600" y2="'+sy(v)+'" stroke="'+(v%5?'#111A2B':'#1A2438')+'"/>'+(v%5?'':T(X0-10,sy(v)+4,v,{a:'end',c:TX3,s:12}));
    s+=T(X0-10,TOP-12,'€',{a:'end',c:TX3,s:12});
    const bar=(i,v,lab,col)=>'<rect x="'+BX[i]+'" y="'+sy(v)+'" width="'+BW+'" height="'+(Y0-sy(v))+'" rx="6" fill="'+col+'" opacity=".9"/>'+T(BX[i]+BW/2,Y0+22,lab,{a:'middle',c:TX})+T(BX[i]+BW/2,sy(v)-10,eur(v),{a:'middle',c:INK,s:15,w:700});
    s+=bar(0,A,'2020 · Anfang','#5D6B85')+bar(1,E,'2026 · Ende',sel===1?CY:'#3E8E93');
    const lo=Math.min(A,E),hi=Math.max(A,E),dcol=d>=0?AM:CO;
    if(mode==='abs'){s+='<line x1="'+(BX[0]+BW)+'" y1="'+sy(A)+'" x2="'+(BX[1]+BW+30)+'" y2="'+sy(A)+'" stroke="'+TX3+'" stroke-dasharray="4 4"/>';
      if(Math.abs(d)>0.01)s+='<path d="M'+(BX[1]+BW+18)+' '+sy(lo)+' h10 V'+sy(hi)+' h-10" fill="none" stroke="'+dcol+'" stroke-width="3"/>'+T(BX[1]+BW+38,(sy(lo)+sy(hi))/2+5,(d>0?'+':'−')+eur(Math.abs(d)),{c:dcol,s:16,w:700})}
    if(mode==='rel'){const n=10;for(let k=1;k<n;k++)s+='<line x1="'+BX[0]+'" y1="'+sy(A*k/n)+'" x2="'+(BX[0]+BW)+'" y2="'+sy(A*k/n)+'" stroke="#03060B" stroke-width="1.5"/>';
      s+=T(BX[0]-12,sy(A/2)+4,'100 %',{a:'end',c:TX,s:13});
      if(Math.abs(d)>0.01){const steps=Math.floor(Math.abs(d)/(A/n)+1e-9);s+='<rect x="'+(BX[1]-4)+'" y="'+sy(hi)+'" width="'+(BW+8)+'" height="'+(sy(lo)-sy(hi))+'" fill="none" stroke="'+dcol+'" stroke-width="3" rx="4"/>';
        for(let k=1;k<=steps;k++){const y=sy(d>0?A+k*A/n:A-k*A/n);if(k*A/n<Math.abs(d)-1e-9)s+='<line x1="'+BX[1]+'" y1="'+y+'" x2="'+(BX[1]+BW)+'" y2="'+y+'" stroke="#03060B" stroke-width="1.5"/>'}
        s+=T(BX[1]+BW+18,(sy(lo)+sy(hi))/2+5,(d>0?'+':'−')+fmt((Math.abs(rel)*100).toFixed(1)).replace(/,0$/,'')+' %',{c:dcol,s:16,w:700})+T(BX[1]+BW+18,(sy(lo)+sy(hi))/2+24,'von '+eur(A),{c:TX3,s:12})}}
    if(mode==='fac'){const k=Math.floor(f+1e-9);for(let j=0;j<k&&j<4;j++)s+='<rect x="'+(BX[1]+6)+'" y="'+sy(A*(j+1))+'" width="'+(BW-12)+'" height="'+(sy(A*j)-sy(A*(j+1)))+'" fill="none" stroke="#03060B" stroke-width="2" stroke-dasharray="6 4"/>';
      s+=T(BX[1]+BW+18,sy(E)+20,'× '+fmt(f.toFixed(3)).replace(/0+$/,'').replace(/,$/,''),{c:AM,s:18,w:700})+T(BX[1]+BW+18,sy(E)+40,'Anfang passt '+fmt(f.toFixed(2))+'-mal hinein',{c:TX3,s:12})}
    GKUTIL.bild(fig,s+'</svg>');GKUTIL.st(fig,{A,E,mode});const svg=fig.querySelector('svg');svg.setAttribute('style','touch-action:none');
    const set=e=>{const [x,y]=svgPt(svg,e),i=Math.abs(x-(BX[0]+BW/2))<Math.abs(x-(BX[1]+BW/2))?0:1,v=Math.max(0.5,Math.min(MAX,Math.round((Y0-y)/(Y0-TOP)*MAX*2)/2));sel=i;if(i===0)A=v;else E=v;draw();out()};
    svg.onpointerdown=e=>{e.preventDefault();svg.setPointerCapture(e.pointerId);set(e);svg.onpointermove=set};svg.onpointerup=()=>{svg.onpointermove=null}};
  const out=()=>{const d=E-A;ctl.querySelector('.ro').innerHTML='<span style="color:'+(mode==='abs'?AM:TX)+'">absolut '+(d>=0?'+':'−')+eur(Math.abs(d))+'</span><span style="color:'+(mode==='rel'?AM:TX)+'">relativ '+(d>=0?'+':'−')+fmt((Math.abs(d/A)*100).toFixed(1)).replace(/,0$/,'')+' %</span><span style="color:'+(mode==='fac'?AM:TX)+'">Faktor '+fmt((E/A).toFixed(3)).replace(/0+$/,'').replace(/,$/,'')+'</span>'};
  ctl.innerHTML='<div class="ctl">'+seg([['abs','Absolut'],['rel','Relativ'],['fac','Faktor']],mode,'data-m')+'<button class="btn sec" type="button" data-sw>Rückweg</button><button class="btn sec" type="button" data-rs>10 € → 12,50 €</button></div><div class="ro"></div>';
  ctl.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{mode=b.dataset.m;ctl.querySelectorAll('[data-m]').forEach(x=>x.setAttribute('aria-pressed',x===b));draw();out()});
  ctl.querySelector('[data-sw]').onclick=()=>{[A,E]=[E,A];draw();out()};ctl.querySelector('[data-rs]').onclick=()=>{A=10;E=12.5;draw();out()};draw();out();GKUTIL.play(fig,ctl,(Q,done)=>{const clk=q=>{const e=ctl.querySelector(q);if(e)e.click()};const inp=(q,v)=>{const e=ctl.querySelector(q);if(e){e.value=v;e.dispatchEvent(new Event('input'))}};const steps=(arr,ms,end)=>{let i=0;const nx=()=>{if(i>=arr.length){end();return}arr[i++]();Q.wait(ms,nx)};nx()};const sweep=(q,a,b,ms,st,end)=>Q.tween(ms,k=>{let v=a+(b-a)*k;if(st)v=Math.round(v/st)*st;inp(q,+v.toFixed(3))},end);steps([()=>clk('[data-m="abs"]'),()=>clk('[data-m="rel"]'),()=>clk('[data-m="fac"]'),()=>clk('[data-sw]'),()=>clk('[data-sw]'),()=>clk('[data-m="abs"]')],2200,done);})}
/* ---------- AN 1.2 Sekante wird Tangente ---------- */
function secant(fig,ctl){const s=t=>0.4*t*t+2*t,ds=t=>0.8*t+2;let t0=4,u=0,anim=0;const hOf=u=>4*Math.pow(0.0025,u/100);
  const X0=60,X1=620,Y0=290,Y1=22,sx=t=>X0+(X1-X0)*t/8.5,sy=v=>Y0-(Y0-Y1)*v/48;
  const draw=()=>{const h=hOf(u),q=Math.min(8.4,t0+h),m=(s(q)-s(t0))/(q-t0),tan=h<0.03;let g='<svg viewBox="0 0 640 320" role="img" aria-label="Weg-Zeit-Graph mit Sekante, h gleich '+fmt(h.toFixed(3))+'"><defs><clipPath id="secclip"><rect x="'+X0+'" y="'+Y1+'" width="'+(X1-X0)+'" height="'+(Y0-Y1)+'"/></clipPath></defs>';
    for(let t=1;t<=8;t++)g+='<line x1="'+sx(t)+'" y1="'+Y1+'" x2="'+sx(t)+'" y2="'+Y0+'" stroke="#111A2B"/>'+T(sx(t),Y0+18,t,{a:'middle',c:TX3,s:12});
    for(let v=10;v<=40;v+=10)g+='<line x1="'+X0+'" y1="'+sy(v)+'" x2="'+X1+'" y2="'+sy(v)+'" stroke="#111A2B"/>'+T(X0-8,sy(v)+4,v,{a:'end',c:TX3,s:12});
    g+='<line x1="'+X0+'" y1="'+Y0+'" x2="'+X1+'" y2="'+Y0+'" stroke="'+TX+'"/><line x1="'+X0+'" y1="'+Y0+'" x2="'+X0+'" y2="'+Y1+'" stroke="'+TX+'"/>'+T(X1,Y0-8,'t in s',{a:'end',c:TX3,s:12})+T(X0+8,Y1+12,'s(t) in m',{c:TX3,s:12});
    let d='';for(let k=0;k<=120;k++){const t=8.4*k/120;d+=(k?'L':'M')+sx(t).toFixed(1)+' '+sy(s(t)).toFixed(1)}g+='<path d="'+d+'" fill="none" stroke="'+CY+'" stroke-width="3"/>';
    const L=(t)=>s(t0)+m*(t-t0),a=Math.max(0,t0-3),b=Math.min(8.4,t0+4.2);g+='<line clip-path="url(#secclip)" x1="'+sx(a)+'" y1="'+sy(L(a))+'" x2="'+sx(b)+'" y2="'+sy(L(b))+'" stroke="'+(tan?AM:AM)+'" stroke-width="2.6"/>';
    if(!tan&&h>0.15)g+='<path d="M'+sx(t0)+' '+sy(s(t0))+' H'+sx(q)+' V'+sy(s(q))+'" fill="none" stroke="'+MA+'" stroke-width="2" stroke-dasharray="5 4"/>'+T((sx(t0)+sx(q))/2,sy(s(t0))+18,'h',{a:'middle',c:MA})+T(sx(q)+8,(sy(s(t0))+sy(s(q)))/2+4,'Δs',{c:MA});
    g+='<circle cx="'+sx(t0)+'" cy="'+sy(s(t0))+'" r="7" fill="#fff" stroke="'+CY+'" stroke-width="3"/>'+(tan?'':'<circle cx="'+sx(q)+'" cy="'+sy(s(q))+'" r="6" fill="'+AM+'"/>');
    g+='<rect x="'+(X0+14)+'" y="'+(Y1+24)+'" width="300" height="'+(tan?70:56)+'" rx="10" fill="#0A1120" stroke="'+LN+'"/>'+T(X0+28,Y1+48,'h = '+fmt(h<0.1?h.toFixed(3):h.toFixed(2)),{c:TX})+T(X0+28,Y1+70,(tan?'s′('+t0+') = ':'mittlere Rate = ')+fmt(m.toFixed(tan?2:3)).replace(/0+$/,'').replace(/,$/,'')+' m/s',{c:tan?AM:AM,w:700});
    if(tan)g+=T(X0+28,Y1+88,'Tangente: momentane Geschwindigkeit',{c:AM,s:12});
    fig.innerHTML=g+'</svg>';GKUTIL.st(fig,{t0,h});
    const tb=[4,2,1,0.5,0.1,0.01];ctl.querySelector('.tbl').innerHTML='<span style="color:'+TX3+'">h</span>'+tb.map(x=>'<span style="'+(Math.abs(Math.log(x/h))<0.35?'border-color:'+AM+';color:'+AM:'')+'">'+fmt(x)+' → '+fmt((0.4*(2*t0+x)+2).toFixed(3)).replace(/0+$/,'').replace(/,$/,'')+'</span>').join('')+'<span style="'+(tan?'border-color:'+AM+';color:'+AM:'')+'">h → 0: '+fmt(ds(t0).toFixed(1))+'</span>'};
  ctl.innerHTML='<div class="ctl" style="align-items:flex-end">'+seg([[2,'t = 2'],[4,'t = 4'],[6,'t = 6']],t0,'data-t')+'<label style="flex:1 1 260px"><span class="b6" style="font-size:12px;color:var(--tx3)">h kleiner machen</span><input type="range" min="0" max="100" step="1" value="0" aria-label="h"></label><button class="btn pri" type="button" data-go>h → 0</button></div><div class="ro tbl"></div>';
  const r=ctl.querySelector('input');r.oninput=()=>{cancelAnimationFrame(anim);u=+r.value;draw()};
  ctl.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{t0=+b.dataset.t;ctl.querySelectorAll('[data-t]').forEach(x=>x.setAttribute('aria-pressed',x===b));draw()});
  ctl.querySelector('[data-go]').onclick=()=>{cancelAnimationFrame(anim);const u0=u>=100?0:u,st=performance.now();const step=ts=>{const k=Math.min(1,(ts-st)/2600);u=u0+(100-u0)*(1-Math.pow(1-k,2));r.value=u;draw();if(k<1)anim=requestAnimationFrame(step)};anim=requestAnimationFrame(step)};draw();GKUTIL.play(fig,ctl,(Q,done)=>{const clk=q=>{const e=ctl.querySelector(q);if(e)e.click()};const inp=(q,v)=>{const e=ctl.querySelector(q);if(e){e.value=v;e.dispatchEvent(new Event('input'))}};const steps=(arr,ms,end)=>{let i=0;const nx=()=>{if(i>=arr.length){end();return}arr[i++]();Q.wait(ms,nx)};nx()};const sweep=(q,a,b,ms,st,end)=>Q.tween(ms,k=>{let v=a+(b-a)*k;if(st)v=Math.round(v/st)*st;inp(q,+v.toFixed(3))},end);done()},{btn:'[data-go]'})}
/* ---------- AN 1.3 Übersetzer ---------- */
const SITU=__SITU__;
function translate(fig,ctl){let si=0,me='mom';
  const quad=S=>{const m=(S.fb-S.fa)/(S.b-S.a),p=(S.d-m)/(2*S.tz-S.a-S.b),q=S.d-2*p*S.tz,r=S.fa-p*S.a*S.a-q*S.a;return t=>p*t*t+q*t+r};
  const draw=()=>{const S=SITU[si],f=quad(S),span=S.b-S.a,t0=S.a-span*0.25,t1=S.b+span*0.25;let ymin=Infinity,ymax=-Infinity;for(let k=0;k<=60;k++){const v=f(t0+(t1-t0)*k/60);ymin=Math.min(ymin,v);ymax=Math.max(ymax,v)}const pad=(ymax-ymin)*0.18;ymin-=pad;ymax+=pad;
    const X0=40,X1=620,Y0=280,Y1=24,sx=t=>X0+(X1-X0)*(t-t0)/(t1-t0),sy=v=>Y0-(Y0-Y1)*(v-ymin)/(ymax-ymin);let g='<svg viewBox="0 0 640 310" role="img" aria-label="Graph von '+S.f+' mit hervorgehobenem Änderungsmaß">';
    g+='<line x1="'+X0+'" y1="'+Y0+'" x2="'+X1+'" y2="'+Y0+'" stroke="'+TX+'"/>'+T(X1,Y0+20,S.var+' in '+S.ze,{a:'end',c:TX3,s:12})+T(X0,Y1-6,S.f+'('+S.var+') in '+S.ge,{c:TX3,s:12});
    [S.a,S.b].forEach(t=>g+='<line x1="'+sx(t)+'" y1="'+Y0+'" x2="'+sx(t)+'" y2="'+(Y0+6)+'" stroke="'+TX+'"/>'+T(sx(t),Y0+20,fmt(t),{a:'middle',c:TX,s:12}));
    let d='';for(let k=0;k<=100;k++){const t=t0+(t1-t0)*k/100;d+=(k?'L':'M')+sx(t).toFixed(1)+' '+sy(f(t)).toFixed(1)}g+='<path d="'+d+'" fill="none" stroke="'+AM+'" stroke-width="3"/>';
    const P=[sx(S.a),sy(S.fa)],Q=[sx(S.b),sy(S.fb)];
    g=g.replace('stroke="'+AM+'" stroke-width="3"','stroke="'+CY+'" stroke-width="3"');
    if(me==='abs'||me==='rel'){g+='<line x1="'+P[0]+'" y1="'+P[1]+'" x2="'+(Q[0]+30)+'" y2="'+P[1]+'" stroke="'+TX3+'" stroke-dasharray="4 4"/><path d="M'+(Q[0]+20)+' '+P[1]+' h10 V'+Q[1]+' h-10" fill="none" stroke="'+AM+'" stroke-width="3"/>'}
    if(me==='mit'){const L=t=>S.fa+(S.fb-S.fa)/(S.b-S.a)*(t-S.a);g+='<line x1="'+sx(t0)+'" y1="'+sy(L(t0))+'" x2="'+sx(t1)+'" y2="'+sy(L(t1))+'" stroke="'+AM+'" stroke-width="2.6"/>'}
    if(me==='mom'){const yz=f(S.tz),L=t=>yz+S.d*(t-S.tz),w=span*0.45;g+='<line x1="'+sx(S.tz-w)+'" y1="'+sy(L(S.tz-w))+'" x2="'+sx(S.tz+w)+'" y2="'+sy(L(S.tz+w))+'" stroke="'+AM+'" stroke-width="2.6"/><circle cx="'+sx(S.tz)+'" cy="'+sy(yz)+'" r="7" fill="#0A1120" stroke="'+AM+'" stroke-width="3"/><line x1="'+sx(S.tz)+'" y1="'+Y0+'" x2="'+sx(S.tz)+'" y2="'+(Y0+6)+'" stroke="'+TX+'"/>'+T(sx(S.tz),Y0+20,fmt(S.tz),{a:'middle',c:AM,s:12})}
    else g+='<circle cx="'+P[0]+'" cy="'+P[1]+'" r="6" fill="'+INK+'"/><circle cx="'+Q[0]+'" cy="'+Q[1]+'" r="6" fill="'+INK+'"/>';
    fig.innerHTML=g+'</svg>';
    const D=S.fb-S.fa,num=v=>S.ge==='€'?fmt(Math.abs(v).toFixed(2)):fmt(Math.abs(v)%1?Math.abs(v).toFixed(Math.abs(v)<10?2:1).replace(/0$/,''):Math.abs(v)),F=S.f,v=S.var;let ex,val;
    if(me==='abs'){ex=F+'('+S.b+')-'+F+'('+S.a+')='+String(S.fb)+'-'+String(S.fa)+'='+String(D);val=D}
    if(me==='rel'){val=D/S.fa;ex='\\dfrac{'+F+'('+S.b+')-'+F+'('+S.a+')}{'+F+'('+S.a+')}=\\dfrac{'+D+'}{'+S.fa+'}\\approx '+fmt((val*100).toFixed(1)).replace(',','{,}')+'\\,\\%'}
    if(me==='mit'){val=D/(S.b-S.a);ex='\\dfrac{'+F+'('+S.b+')-'+F+'('+S.a+')}{'+S.b+'-'+S.a+'}='+fmt(val).replace(',','{,}')}
    if(me==='mom'){val=S.d;ex=F+"'("+S.tz+')='+fmt(S.d).replace(',','{,}')}
    const up=val>=0,verb=S.pl?'nehmen':'nimmt',ri=up?'zu':'ab';let wert;
    if(me==='abs')wert=num(D)+' '+S.ge;if(me==='rel')wert='rund '+fmt((Math.abs(val)*100).toFixed(1)).replace(/,0$/,'')+' %';if(me==='mit'||me==='mom')wert=num(val)+' '+S.ge+' '+S.pro;
    const zeit=me==='mom'?S.zp:S.zr,art=me==='mit'?'durchschnittlich':me==='mom'?'momentan':'';
    HELP={zeit:me==='mom'?'Zeitpunkt: Die momentane Rate gehört zu einem Moment. Nennen Sie ihn so, wie er im Kontext heißt.':'Zeitraum: Absolute, relative und mittlere Änderung brauchen einen Anfang und ein Ende.',
     gr:'Größe: Was ändert sich? Im Kontext benennen, nicht mit dem Funktionsnamen.',
     art:art?'„'+art+'“: '+(me==='mit'?'Die mittlere Rate verteilt die Änderung gleichmäßig auf den Zeitraum.':'Die momentane Rate gilt genau in diesem Moment.'):'Bei absoluter und relativer Änderung fällt dieses Wort weg.',
     wert:me==='rel'?'Wert: die relative Änderung in Prozent, ohne Vorzeichen.':'Wert mit Einheit: der Betrag ohne Vorzeichen. '+(me==='abs'?'Die Einheit ist die der Größe.':'Bei einer Rate: Einheit der Größe pro Zeiteinheit.'),
     ri:'Richtung: Das Vorzeichen steckt in „zu“ oder „ab“, nicht im Wert.'};
    ctl.querySelector('.ex').innerHTML=tex(ex.replace(/-/g,'-'),true);
    const sp=(k,t)=>'<span role="button" tabindex="0" data-k="'+k+'"'+(FOC===k?' class="on"':'')+'>'+t+'</span>';
    ctl.querySelector('.sent').innerHTML=sp('zeit',zeit)+' '+verb+' '+sp('gr',S.gr)+' '+(art?sp('art',art)+' ':'')+'um '+sp('wert',wert)+' '+sp('ri',ri)+'.';
    ctl.querySelectorAll('.sent [data-k]').forEach(e=>e.onclick=()=>focus(e.dataset.k));
    focus(FOC,true)};
  let FOC=null,HELP={};const KEYS=['zeit','gr','art','wert','ri'];
  const focus=(k,keep)=>{if(!keep&&FOC===k)k=null;FOC=k;ctl.querySelectorAll('.sent [data-k]').forEach(e=>e.classList.toggle('on',e.dataset.k===k));ctl.querySelectorAll('[data-k-b]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.kB===k));const h=ctl.querySelector('.bhelp');h.textContent=k?HELP[k]:'Tippen Sie auf einen unterstrichenen Teil: Wozu braucht ihn der Satz?';h.classList.toggle('on',!!k);GKUTIL.st(fig,{si,me,foc:FOC})};
  ctl.innerHTML='<div class="ctl">'+seg(SITU.map((S,i)=>[i,S.n]),si,'data-s')+'</div><div class="ctl">'+seg([['abs','absolut'],['rel','relativ'],['mit','mittlere Rate'],['mom','momentane Rate']],me,'data-me')+'</div><div class="ex" style="margin-top:14px;font-size:18px"></div><div class="sent"></div><div class="bhelp"></div>';
  ctl.querySelectorAll('[data-k-b]').forEach(b=>b.onclick=()=>focus(b.dataset.kB));
  ctl.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{si=+b.dataset.s;ctl.querySelectorAll('[data-s]').forEach(x=>x.setAttribute('aria-pressed',x===b));draw()});
  ctl.querySelectorAll('[data-me]').forEach(b=>b.onclick=()=>{me=b.dataset.me;ctl.querySelectorAll('[data-me]').forEach(x=>x.setAttribute('aria-pressed',x===b));draw()});draw();GKUTIL.play(fig,ctl,(Q,done)=>{const clk=q=>{const e=ctl.querySelector(q);if(e)e.click()};const inp=(q,v)=>{const e=ctl.querySelector(q);if(e){e.value=v;e.dispatchEvent(new Event('input'))}};const steps=(arr,ms,end)=>{let i=0;const nx=()=>{if(i>=arr.length){end();return}arr[i++]();Q.wait(ms,nx)};nx()};const sweep=(q,a,b,ms,st,end)=>Q.tween(ms,k=>{let v=a+(b-a)*k;if(st)v=Math.round(v/st)*st;inp(q,+v.toFixed(3))},end);const ms=['abs','rel','mit','mom'];steps([...ms.map(m=>()=>clk('[data-me="'+m+'"]')),()=>clk('[data-s="1"]'),()=>clk('[data-me="mit"]'),()=>clk('[data-me="mom"]'),()=>{clk('[data-s="0"]')}],2200,done);})}

const rub={bad:{min:6,need:4,crit:[
 {t:'Größe genannt: die Wirkstoffmenge im Blut',any:[/wirkstoff|menge|medikament|gehalt/i]},
 {t:'Zeitpunkt genannt: fünf Stunden nach der Einnahme',any:[/(5|fünf)\s*(h\b|std|stunden)/i,/t\s*=\s*5/i,/zeitpunkt\s*(t\s*=\s*)?5/i]},
 {t:'Rate mit Einheit: 8 mg pro Stunde',any:[/8\s*(mg|milligramm)\s*(pro|je|\/|in der|jede)\s*(h\b|std|stunde)/i]},
 {t:'Richtung in Worten: nimmt ab',any:[/nimmt.{0,140}\sab\b|abnimmt|sinkt|abgebaut|baut.{0,20}ab|fließt.{0,30}ab|abfließ|verringert|weniger|läuft.{0,20}(aus|ab)|ausfließ|abgelassen/i]},
 {t:'„momentan“',opt:true,any:[/momentan|in diesem moment|augenblicklich|genau (dann|in diesem)/i]}],
 flags:[{re:/(beträgt|enthält|sind|ist)\s.{0,30}(-|minus)\s*8/i,msg:'Das klingt nach A(5) = −8. A′(5) ist eine Änderungsrate, keine Menge.'},{re:/steigung|ableitung/i,msg:'Fachwörter wie Steigung oder Ableitung gehören nicht in den Antwortsatz.'},{re:/um\s*(-|minus)\s*8.{0,40}zu/i,msg:'„nimmt um −8 … zu“ ist umständlich. Besser: „nimmt um 8 … ab“.'}]}};
function termT(str){const raw=String(str||'');if(!raw.trim())return [0,'Noch kein Term eingetragen.'];if(/\d\s*:\s*\d\d/.test(raw))return [0,'Uhrzeiten wie 15:30 sind keine Zahlen: 15:30 Uhr ist t = 15,5. So gibt es laut Korrekturheft keinen Punkt.'];
  const ev=Tf=>{let s=raw.replace(/[−–]/g,'-').replace(/[·×]/g,'*').replace(/:/g,'/').replace(/,/g,'.').replace(/\s/g,'');s=s.replace(/T\(([-\d.]+)\)/g,(m,x)=>'('+Tf(+x)+')');if(!/^[-\d.+*/()]+$/.test(s))return NaN;try{return Function('return ('+s+')')()}catch(e){return NaN}};
  const fs=[t=>0.04*t*t+0.3*t+15,t=>20+3*Math.sin(t/4)],want=fs.map(f=>(f(15.5)-f(12))/3.5),got=fs.map(ev);
  if(got.every(isNaN))return [0,'Den Term kann ich nicht lesen. Schreiben Sie T(…) mit einer Zahl in der Klammer.'];if(got.every((g,i)=>Math.abs(g-want[i])<1e-9))return [1,'Richtig.'];
  if(got.every((g,i)=>Math.abs(g-(fs[i](15.5)-fs[i](12)))<1e-9))return [0,'Das ist die absolute Änderung. Für die Rate noch durch 3,5 Stunden teilen.'];return [0,'Noch nicht.']}
window.GKW=window.GKW||{};const AUF={
 bars:[
  {q:'Ziehen Sie die Säulen so, dass der Preis **um 50 % steigt**.',ok:s=>Math.abs(s.E-1.5*s.A)<1e-9,tip:'Die Endsäule muss das 1,5-Fache der Anfangssäule sein, z. B. 10 € → 15 €.',yes:'Plus 50 % heißt Faktor 1,5.'},
  {q:'Jetzt: absolute Änderung **+2 €**, relative Änderung **+20 %**.',ok:s=>Math.abs(s.E-s.A-2)<1e-9&&Math.abs(s.E/s.A-1.2)<1e-9,no:s=>Math.abs(s.E-s.A-2)<1e-9?'+2 € stimmt, aber nicht 20 %. 2 € sollen 20 % vom Anfang sein.':'',tip:'2 € sind 20 % von welchem Anfangspreis?',yes:'10 € → 12 €: 2 € mehr, das sind 20 % von 10 €.'},
  {q:'**Halbieren** Sie den Preis. Lesen Sie Faktor und relative Änderung ab.',ok:s=>Math.abs(2*s.E-s.A)<1e-9,yes:'Faktor 0,5, relative Änderung −50 %.'}],
 secant:[
  {q:'Machen Sie $h$ so klein, dass aus der Sekante die **Tangente** wird.',ok:s=>s.h<0.03,tip:'Den Regler ganz nach rechts schieben oder „h → 0“ tippen.',yes:'Die mittlere Geschwindigkeit wird zur momentanen.'},
  {q:'Wie schnell ist die Skifahrerin **genau bei $t=6$**? Stellen Sie es ein.',ok:s=>s.t0===6&&s.h<0.03,no:s=>s.t0===6?'Jetzt noch $h$ gegen 0.':'',yes:'$s′(6)=6{,}8$ m/s.'}],
 translate:[
  {q:'Welche Rechnung liefert eine Antwort **in Prozent**? Tippen Sie sie an.',ok:s=>s.me==='rel',no:s=>s.me==='abs'?'Absolut: in der Einheit der Größe, nicht in Prozent.':'',yes:'Die relative Änderung: Änderung durch Anfangswert.'},
  {q:'Welche Rechnung braucht nur **einen Zeitpunkt** statt eines Zeitraums?',ok:s=>s.me==='mom',no:s=>s.me==='mit'?'Die mittlere Rate braucht Anfang und Ende.':'',yes:'Die momentane Rate: die Steigung der Tangente.'},
  {q:'Tippen Sie im Satz den Baustein an, in dem das **Vorzeichen** steckt.',ok:s=>s.foc==='ri',no:s=>s.foc==='wert'?'Der Wert steht ohne Vorzeichen da.':'',yes:'„zu“ oder „ab“: Das Minus wird zu einem Wort.'}]
};
GKW.an1={bars,secant,translate,rub,auf:AUF,chk:{a14:termT}};
})();
