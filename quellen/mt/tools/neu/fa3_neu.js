/* ---------------------------------------------------------------- neue Abbildungen (21.12.) */
const DEMO=(fig,ctl,acts,ms)=>GKUTIL.play(fig,ctl,(Q,done)=>{let i=0;const nx=()=>{if(i>=acts.length){done();return}acts[i++]();Q.wait(ms||1300,nx)};nx()});
const SET=(ctl,q,v)=>{const e=ctl.querySelector(q);if(e){e.value=v;e.dispatchEvent(new Event('input'))}},CLK=(ctl,q)=>{const e=ctl.querySelector(q);if(e)e.click()};
const hd=(name,x,y,c)=>'<circle data-h="'+name+'" cx="'+x+'" cy="'+y+'" r="14" fill="'+c+'" fill-opacity=".18" stroke="'+c+'" stroke-width="2" style="cursor:grab;touch-action:none"/><circle cx="'+x+'" cy="'+y+'" r="4" fill="'+c+'" pointer-events="none"/>';
function drag(fig,mv){fig.style.userSelect='none';fig.onpointerdown=e=>{const h=e.target.closest&&e.target.closest('[data-h]');if(!h)return;e.preventDefault();const name=h.dataset.h;
  const m=ev=>{const sv=fig.querySelector('svg'),pt=sv.createSVGPoint();pt.x=ev.clientX;pt.y=ev.clientY;const p=pt.matrixTransform(sv.getScreenCTM().inverse());mv(name,p.x,p.y)};
  const up=()=>{window.removeEventListener('pointermove',m);window.removeEventListener('pointerup',up)};window.addEventListener('pointermove',m);window.addEventListener('pointerup',up)}}

/* FA 3.3: dieselbe Abbildung wie FA 3.1, Start bei x⁻² */
const potab=(fig,ctl,G)=>potenz(fig,ctl,G,{z:'-2',a:1,b:0});

/* ---------------------------------------------------------------- FA 3.4 Indirekte Proportionalität */
function hyperbel(fig,ctl){let a=12,x=2;const l=40,t=14,U=46,V=10.5,X1=9,Y1=24,sx=v=>l+v*U,sy=v=>t+(Y1-v)*V,lo=()=>Math.max(0.5,Math.ceil(a/24*2)/2);
  const draw=()=>{const y=a/x;let s='<svg viewBox="0 0 470 300" role="img" aria-label="Hyperbel a durch x mit Rechteck">';
    for(let v=0;v<=X1;v++)s+='<line x1="'+sx(v)+'" y1="'+sy(0)+'" x2="'+sx(v)+'" y2="'+sy(Y1)+'" stroke="'+(v?GRID:AX)+'" stroke-width="'+(v?1:1.6)+'"/>'+(v?T(sx(v),sy(0)+16,v,{a:'middle',c:TX3,s:11}):'');
    for(let v=0;v<=Y1;v+=2)s+='<line x1="'+sx(0)+'" y1="'+sy(v)+'" x2="'+sx(X1)+'" y2="'+sy(v)+'" stroke="'+(v?GRID:AX)+'" stroke-width="'+(v?1:1.6)+'"/>'+(v&&v%4===0?T(sx(0)-6,sy(v)+4,v,{a:'end',c:TX3,s:11}):'');
    s+='<rect x="'+sx(0)+'" y="'+sy(y)+'" width="'+(sx(x)-sx(0))+'" height="'+(sy(0)-sy(y))+'" fill="rgba(255,181,71,.14)" stroke="'+AM+'" stroke-width="1.6"/>';
    s+=T((sx(0)+sx(x))/2,(sy(0)+sy(y))/2+5,nf(x)+' · '+nf(y)+' = '+a,{a:'middle',c:AM,s:13,w:700});
    let d='';for(let i=0;i<=300;i++){const v=a/Y1+(X1-a/Y1)*i/300;d+=(i?'L':'M')+sx(v).toFixed(1)+' '+sy(a/v).toFixed(1)}
    s+='<path d="'+d+'" fill="none" stroke="'+CY+'" stroke-width="2.8"/>'+hd('P',sx(x),sy(y),NE)+T(sx(x)+16,sy(y)-12,'('+nf(x)+' | '+nf(y)+')',{c:NE,s:13,w:700});
    fig.innerHTML=s+'</svg>';ctl.querySelector('.ex').innerHTML=tex('f(x)=\\frac{'+a+'}{x}\\qquad x\\cdot f(x)='+a,true);
    ctl.querySelector('.bhelp').innerHTML='Ziehen Sie den Punkt. f('+nf(x)+') = '+nf(y)+(2*x<=X1?', f('+nf(2*x)+') = '+nf(a/(2*x))+': doppeltes x, halber Wert.':'.')+' Die Fläche des Rechtecks ist immer x · f(x) = '+a+'.';GKUTIL.st(fig,{a,x})};
  drag(fig,(n,px)=>{let v=Math.round((px-l)/U*2)/2;v=Math.max(lo(),Math.min(8,v));if(v!==x){x=v;draw()}});
  ctl.innerHTML='<div class="ctl"><span class="b6" style="margin-right:8px">a =</span>'+seg([['6','6'],['12','12'],['24','24']],a,'data-a')+'</div><div class="ex" style="margin-top:10px;font-size:18px"></div><div class="bhelp on"></div>';
  ctl.querySelectorAll('[data-a]').forEach(bt=>bt.onclick=()=>{a=+bt.dataset.a;x=Math.max(x,lo());press(ctl,'data-a',bt);draw()});draw();
  DEMO(fig,ctl,[()=>{x=1;draw()},()=>{x=2;draw()},()=>{x=4;draw()},()=>{x=8;draw()},()=>CLK(ctl,'[data-a="24"]'),()=>{CLK(ctl,'[data-a="12"]');x=2;draw()}],1300)}
