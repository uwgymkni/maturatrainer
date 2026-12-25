/* AG 4 · interaktive Abbildungen (Glascockpit-Stil). Farbregel: Cyan = Hauptgröße, Amber = Fokus, Rest neutral. */
(function(){
const {tex,fmt}=GKUTIL;
const CY='#5CE1E6',AM='#FFB547',TX='#AEB9CC',TX3='#8A97AD',NE='#C9D2E0',GRID='#16223A',AX='#3A4866';
const T=(x,y,s,o)=>'<text x="'+x+'" y="'+y+'" fill="'+((o&&o.c)||TX)+'" font-family="'+((o&&o.f)||'B612 Mono')+'" font-size="'+((o&&o.s)||13)+'"'+(o&&o.a?' text-anchor="'+o.a+'"':'')+(o&&o.w?' font-weight="'+o.w+'"':'')+'>'+s+'</text>';
const seg=(items,cur,attr)=>'<div class="seg">'+items.map(i=>'<button type="button" '+attr+'="'+i[0]+'" aria-pressed="'+(String(i[0])===String(cur))+'">'+i[1]+'</button>').join('')+'</div>';
const press=(ctl,attr,b)=>ctl.querySelectorAll('['+attr+']').forEach(z=>z.setAttribute('aria-pressed',z===b));
const nf=(v,d)=>fmt(Math.round(v*Math.pow(10,d==null?2:d))/Math.pow(10,d==null?2:d)),nt=(v,d)=>String(nf(v,d)).replace(',','{,}'),ns=(v,d)=>(v<0?'−'+nf(-v,d):String(nf(v,d)));
const R=Math.PI/180;
const hd=(name,x,y,c)=>'<circle data-h="'+name+'" cx="'+x+'" cy="'+y+'" r="14" fill="'+c+'" fill-opacity=".18" stroke="'+c+'" stroke-width="2" style="cursor:grab;touch-action:none"/><circle cx="'+x+'" cy="'+y+'" r="4" fill="'+c+'" pointer-events="none"/>';
function drag(fig,mv){fig.style.userSelect='none';fig.style.webkitUserSelect='none';fig.onpointerdown=e=>{const h=e.target.closest&&e.target.closest('[data-h]');if(!h)return;e.preventDefault();const name=h.dataset.h;
  const m=ev=>{const sv=fig.querySelector('svg'),pt=sv.createSVGPoint();pt.x=ev.clientX;pt.y=ev.clientY;const p=pt.matrixTransform(sv.getScreenCTM().inverse());mv(name,p.x,p.y)};
  const up=()=>{window.removeEventListener('pointermove',m);window.removeEventListener('pointerup',up)};window.addEventListener('pointermove',m);window.addEventListener('pointerup',up)}}

/* ---------------------------------------------------------------- Rechtwinkeliges Dreieck */
function dreieck(fig,ctl){let b=[470,205],ask='G';const A=[70,270],C0=()=>[b[0],270];
  const draw=()=>{const C=C0(),Bp=b,al=Math.atan2(C[1]-Bp[1],Bp[0]-A[0]),G=(C[1]-Bp[1])/40,Ak=(C[0]-A[0])/40,H=Math.hypot(G,Ak);
    const col=k=>k===ask?AM:k==='H'&&ask!=='H'?NE:CY;const fx={G:'G',A:'A',H:'H'};
    let s='<svg viewBox="0 0 560 320" role="img" aria-label="Rechtwinkeliges Dreieck mit Winkel alpha">';
    s+='<path d="M'+(C[0]-18)+' '+C[1]+' L'+(C[0]-18)+' '+(C[1]-18)+' L'+C[0]+' '+(C[1]-18)+'" fill="none" stroke="'+TX3+'" stroke-width="1.5"/>';
    s+='<line x1="'+A[0]+'" y1="'+A[1]+'" x2="'+C[0]+'" y2="'+C[1]+'" stroke="'+col('A')+'" stroke-width="'+(ask==='A'?5:3)+'"/>';
    s+='<line x1="'+C[0]+'" y1="'+C[1]+'" x2="'+Bp[0]+'" y2="'+Bp[1]+'" stroke="'+col('G')+'" stroke-width="'+(ask==='G'?5:3)+'"/>';
    s+='<line x1="'+A[0]+'" y1="'+A[1]+'" x2="'+Bp[0]+'" y2="'+Bp[1]+'" stroke="'+col('H')+'" stroke-width="'+(ask==='H'?5:3)+'"/>';
    const r=46;s+='<path d="M'+(A[0]+r)+' '+A[1]+' A'+r+' '+r+' 0 0 0 '+(A[0]+r*Math.cos(al))+' '+(A[1]-r*Math.sin(al))+'" fill="none" stroke="'+NE+'" stroke-width="2"/>'+(al/R<17?T(A[0]+8,A[1]+24,'α = '+nf(al/R,1)+'°',{c:NE,s:14,w:700}):T(A[0]+r+10,A[1]-12,'α = '+nf(al/R,1)+'°',{c:NE,s:14,w:700}));
    s+=T((A[0]+C[0])/2,C[1]+24,'Ankathete '+nf(Ak,1),{a:'middle',c:col('A'),s:13,w:700})+T(C[0]+12,(C[1]+Bp[1])/2,'Gegen-',{c:col('G'),s:13,w:700})+T(C[0]+12,(C[1]+Bp[1])/2+17,'kathete '+nf(G,1),{c:col('G'),s:13,w:700});
    s+=T((A[0]+Bp[0])/2-14,(A[1]+Bp[1])/2-12,'Hypotenuse '+nf(H,1),{a:'end',c:col('H'),s:13,w:700});
    s+=T(A[0]-10,A[1]+18,'A',{a:'end',c:NE,s:15,f:'Inter',w:700})+T(C[0]+8,C[1]+18,'C',{c:NE,s:15,f:'Inter',w:700})+hd('B',Bp[0],Bp[1],NE)+T(Bp[0]+16,Bp[1]-12,'B',{c:NE,s:15,f:'Inter',w:700});
    fig.innerHTML=s+'</svg>';
    const F={G:['G=H\\cdot\\sin\\alpha=A\\cdot\\tan\\alpha',nf(H,1)+' · sin('+nf(al/R,1)+'°) = '+nf(H*Math.sin(al),2)],A:['A=H\\cdot\\cos\\alpha=\\frac{G}{\\tan\\alpha}',nf(H,1)+' · cos('+nf(al/R,1)+'°) = '+nf(H*Math.cos(al),2)],H:['H=\\frac{G}{\\sin\\alpha}=\\frac{A}{\\cos\\alpha}',nf(G,1)+' : sin('+nf(al/R,1)+'°) = '+nf(G/Math.sin(al),2)]}[ask];
    ctl.querySelector('.ex').innerHTML=tex('\\sin\\alpha=\\tfrac{G}{H}='+nt(Math.sin(al),3)+'\\quad\\cos\\alpha=\\tfrac{A}{H}='+nt(Math.cos(al),3)+'\\quad\\tan\\alpha=\\tfrac{G}{A}='+nt(Math.tan(al),3),true)+'<div style="margin-top:8px">'+tex(F[0],true)+'</div>';
    ctl.querySelector('.bhelp').innerHTML='Probe: '+F[1]+'.<br>Steigung: tan α = '+nf(Math.tan(al)*100,1)+' %'+(Math.tan(al)<=.0605?'. Als Rollstuhlrampe geeignet.':', für eine Rollstuhlrampe zu steil.');GKUTIL.st(fig,{ask,al:al*180/Math.PI})};
  drag(fig,(n,x,y)=>{b=[Math.max(160,Math.min(470,x)),Math.max(40,Math.min(264,y))];draw()});
  ctl.innerHTML='<div class="ctl">'+seg([['G','Gegenkathete gesucht'],['A','Ankathete gesucht'],['H','Hypotenuse gesucht']],ask,'data-q')+'</div><div class="ex" style="margin-top:10px;font-size:18px"></div><div class="bhelp on"></div>';
  ctl.querySelectorAll('[data-q]').forEach(bt=>bt.onclick=()=>{ask=bt.dataset.q;press(ctl,'data-q',bt);draw()});draw();GKUTIL.play(fig,ctl,(Q,done)=>{const clk=q=>{const e=ctl.querySelector(q);if(e)e.click()};const inp=(q,v)=>{const e=ctl.querySelector(q);if(e){e.value=v;e.dispatchEvent(new Event('input'))}};const steps=(arr,ms,end)=>{let i=0;const nx=()=>{if(i>=arr.length){end();return}arr[i++]();Q.wait(ms,nx)};nx()};const sweep=(q,a,b,ms,st,end)=>Q.tween(ms,k=>{let v=a+(b-a)*k;if(st)v=Math.round(v/st)*st;inp(q,+v.toFixed(3))},end);const P0=b.slice(),path=[[470,205],[300,60],[460,200],[230,150],[470,205]];let j=0;const go=()=>{if(j>=path.length-1){steps(['G','A','H','G'].map(q=>()=>clk('[data-q="'+q+'"]')),1500,done);return}const S=path[j],E=path[j+1];Q.tween(1000,k=>{b=[S[0]+(E[0]-S[0])*k,S[1]+(E[1]-S[1])*k];draw()},()=>{j++;go()})};go();})}

/* ---------------------------------------------------------------- Einheitskreis */
function kreis(fig,ctl){let a=50,pt='sin';const cx=200,cy=170,r=130;
  const draw=()=>{const P=[cx+r*Math.cos(a*R),cy-r*Math.sin(a*R)],b=pt==='sin'?180-a:360-a,Q=[cx+r*Math.cos(b*R),cy-r*Math.sin(b*R)];
    let s='<svg viewBox="0 0 440 340" role="img" aria-label="Einheitskreis mit Winkel '+Math.round(a)+' Grad">';
    s+='<line x1="'+(cx-r-24)+'" y1="'+cy+'" x2="'+(cx+r+24)+'" y2="'+cy+'" stroke="'+AX+'" stroke-width="1.6"/><line x1="'+cx+'" y1="'+(cy+r+20)+'" x2="'+cx+'" y2="'+(cy-r-20)+'" stroke="'+AX+'" stroke-width="1.6"/>';
    s+='<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="none" stroke="'+GRID+'" stroke-width="2"/><circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="none" stroke="#2A3650" stroke-width="1.4"/>';
    [['1',cx+r+6,cy+16],['−1',cx-r-6,cy+16,'end'],['1',cx+8,cy-r-4],['−1',cx+8,cy+r+14]].forEach(z=>s+=T(z[1],z[2],z[0],{a:z[3],c:TX3,s:11}));
    const arc=(ang,rr,c)=>{const e=[cx+rr*Math.cos(ang*R),cy-rr*Math.sin(ang*R)];return '<path d="M'+(cx+rr)+' '+cy+' A'+rr+' '+rr+' 0 '+(ang>180?1:0)+' 0 '+e[0]+' '+e[1]+'" fill="none" stroke="'+c+'" stroke-width="2"/>'};
    s+=arc(b,24,'#3A4866')+arc(a,34,NE);
    /* Partner blass */
    s+='<line x1="'+cx+'" y1="'+cy+'" x2="'+Q[0]+'" y2="'+Q[1]+'" stroke="#3A4866" stroke-width="2"/><circle cx="'+Q[0]+'" cy="'+Q[1]+'" r="6" fill="none" stroke="'+AM+'" stroke-width="2.4"/>'+T(Q[0]+(Q[0]<cx?-10:10),Q[1]+(Q[1]<cy?-10:20),nf(b,0)+'°',{a:Q[0]<cx?'end':'start',c:AM,s:13,w:700});
    s+='<line x1="'+cx+'" y1="'+cy+'" x2="'+P[0]+'" y2="'+P[1]+'" stroke="'+NE+'" stroke-width="2.2"/>';
    const fc=pt==='sin';s+='<line x1="'+P[0]+'" y1="'+cy+'" x2="'+P[0]+'" y2="'+P[1]+'" stroke="'+(fc?AM:CY)+'" stroke-width="'+(fc?4:2.6)+'"/><line x1="'+cx+'" y1="'+cy+'" x2="'+P[0]+'" y2="'+cy+'" stroke="'+(fc?CY:AM)+'" stroke-width="'+(fc?2.6:4)+'"/>';
    if(fc)s+='<line x1="'+P[0]+'" y1="'+P[1]+'" x2="'+Q[0]+'" y2="'+Q[1]+'" stroke="'+AM+'" stroke-dasharray="4 5"/>';else s+='<line x1="'+P[0]+'" y1="'+P[1]+'" x2="'+Q[0]+'" y2="'+Q[1]+'" stroke="'+AM+'" stroke-dasharray="4 5"/>';
    s+=T(cx+(P[0]>cx?6:-6),cy-6,'',{})+hd('P',P[0],P[1],NE)+T(P[0]+(P[0]>=cx?16:-16),P[1]+(P[1]<cy?-12:22),nf(a,0)+'°',{a:P[0]>=cx?'start':'end',c:NE,s:14,w:700});
    s+=T(430,40,'sin α = '+ns(Math.sin(a*R),3),{a:'end',c:fc?AM:CY,s:14,w:700})+T(430,62,'cos α = '+ns(Math.cos(a*R),3),{a:'end',c:fc?CY:AM,s:14,w:700});
    fig.innerHTML=s+'</svg>';
    ctl.querySelector('.ex').innerHTML=tex(fc?'\\sin('+Math.round(b)+'^\\circ)=\\sin(180^\\circ-'+Math.round(a)+'^\\circ)=\\sin('+Math.round(a)+'^\\circ)='+nt(Math.sin(a*R),3):'\\cos('+Math.round(b)+'^\\circ)=\\cos(360^\\circ-'+Math.round(a)+'^\\circ)=\\cos('+Math.round(a)+'^\\circ)='+nt(Math.cos(a*R),3),true);
    ctl.querySelector('.bhelp').innerHTML=fc?'Der Sinus ist die Höhe des Punkts. Dieselbe Höhe hat der Punkt, der an der y-Achse gespiegelt ist: '+Math.round(b)+'°.':'Der Cosinus ist die x-Koordinate. Dieselbe hat der Punkt, der an der x-Achse gespiegelt ist: '+Math.round(b)+'°.';GKUTIL.st(fig,{a,pt})};
  drag(fig,(n,x,y)=>{let d=Math.atan2(cy-y,x-cx)/R;if(d<0)d+=360;a=Math.round(d);draw()});
  ctl.innerHTML='<div class="ctl">'+seg([['sin','gleicher Sinus'],['cos','gleicher Cosinus']],pt,'data-p')+'</div><div class="ex" style="margin-top:10px;font-size:18px"></div><div class="bhelp on"></div>';
  ctl.querySelectorAll('[data-p]').forEach(bt=>bt.onclick=()=>{pt=bt.dataset.p;press(ctl,'data-p',bt);draw()});draw();GKUTIL.play(fig,ctl,(Q,done)=>{const clk=q=>{const e=ctl.querySelector(q);if(e)e.click()};const inp=(q,v)=>{const e=ctl.querySelector(q);if(e){e.value=v;e.dispatchEvent(new Event('input'))}};const steps=(arr,ms,end)=>{let i=0;const nx=()=>{if(i>=arr.length){end();return}arr[i++]();Q.wait(ms,nx)};nx()};const sweep=(q,a,b,ms,st,end)=>Q.tween(ms,k=>{let v=a+(b-a)*k;if(st)v=Math.round(v/st)*st;inp(q,+v.toFixed(3))},end);const a0=a;Q.tween(4200,k=>{a=Math.round((a0+360*k)%360);draw()},()=>{clk('[data-p="cos"]');Q.wait(1600,()=>{Q.tween(2400,k=>{a=Math.round((a0+180*k)%360);draw()},()=>{clk('[data-p="sin"]');a=a0;draw();done()})})});})}

window.GKW=window.GKW||{};const AUF={
 dreieck:[
  {q:'Machen Sie aus dem Dreieck eine erlaubte Rampe: höchstens 6 % Steigung.',ok:s=>Math.abs(Math.tan(s.al*Math.PI/180)-0.06)<=0.011,no:s=>Math.tan(s.al*Math.PI/180)<0.049?'Das ist noch flacher als nötig. Etwas steiler geht.':'',tip:'6 % Steigung heißt $\\tan\\alpha=0{,}06$. Ziehen Sie $B$ weit nach unten.',yes:'$\\tan\\alpha=0{,}06$ gehört zu rund 3,4°. So flach muss eine Rollstuhlrampe sein.'},
  {q:'Gesucht ist die **Hypotenuse**. Wählen Sie das passende Feld.',ok:s=>s.ask==='H',yes:'Für die Hypotenuse braucht man Sinus oder Cosinus, der Tangens kommt ohne sie aus.'},
  {q:'Ziehen Sie $B$ so, dass der Winkel $\\alpha$ **etwa 45°** beträgt.',ok:s=>Math.abs(s.al-45)<1.5,tip:'Bei 45° sind Gegenkathete und Ankathete gleich lang.',yes:'Bei 45° ist $\\tan\\alpha=1$: Beide Katheten sind gleich lang.'},
  {q:'Machen Sie den Winkel **kleiner als 20°**. Was passiert mit $\\sin\\alpha$?',ok:s=>s.al<20,yes:'Flacher Winkel, kurze Gegenkathete: $\\sin\\alpha$ wird klein.'}],
 kreis:[
  {q:'Ziehen Sie den Punkt auf **30°**. Welcher zweite Winkel hat denselben Sinus?',ok:s=>Math.abs(s.a-30)<=1&&s.pt==='sin',yes:'$180^\\circ-30^\\circ=150^\\circ$: gleiche Höhe, an der $y$-Achse gespiegelt.'},
  {q:'Jetzt „gleicher Cosinus“ bei **60°**.',ok:s=>Math.abs(s.a-60)<=1&&s.pt==='cos',yes:'$360^\\circ-60^\\circ=300^\\circ$: an der $x$-Achse gespiegelt.'},
  {q:'Stellen Sie einen Winkel ein, bei dem der **Sinus negativ** ist.',ok:s=>s.a>180&&s.a<360,yes:'Unterhalb der $x$-Achse, im III. und IV. Quadranten, ist der Sinus negativ.'}]};
GKW.ag4={dreieck,kreis,chk:{},auf:AUF};
})();
