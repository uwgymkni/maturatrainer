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
    fig.innerHTML=s+'</svg>';ctl.querySelector('.ex').innerHTML=tex('f(t)=10\\cdot\\sin\\left(\\tfrac{2\\pi}{'+TT+'}\\cdot t\\right)\\qquad f(t+'+TT+')=f(t)',true);
    const lage=Math.abs(hv)<1e-9?'auf Höhe der Nabe':nf(Math.abs(hv),1)+' m '+(hv>0?'über':'unter')+' der Nabe';
    ctl.querySelector('.bhelp').innerHTML='Nach '+tv+' min ist die Gondel '+lage+'.'+(oth.length?' Dieselbe Höhe und dieselbe Richtung hat sie bei '+oth.map(u=>nf(u)).join(' und ')+' min, also eine Umdrehung früher oder später.':'');
    GKUTIL.st(fig,{t:tv,T:TT,h:Math.round(hv*1e6)/1e6})};
  const rng=(k,lab,min,max,st,val)=>'<label class="b6" style="display:inline-flex;gap:8px;align-items:center;margin-right:14px">'+lab+' = <input type="range" min="'+min+'" max="'+max+'" step="'+st+'" value="'+val+'" data-r="'+k+'" style="width:220px"> <span data-rv="'+k+'">'+ns(val)+'</span> min</label>';
  ctl.innerHTML='<div class="ctl"><span class="b6" style="margin-right:8px">Umdrehung in</span>'+seg([['8','8 min'],['12','12 min'],['20','20 min']],TT,'data-T')+'</div><div class="ctl">'+rng('t','t',0,30,1,tv)+'</div><div class="ex" style="margin-top:10px;font-size:18px"></div><div class="bhelp on"></div>';
  ctl.querySelectorAll('[data-T]').forEach(bt=>bt.onclick=()=>{TT=+bt.dataset.T;press(ctl,'data-T',bt);draw()});
  ctl.querySelector('[data-r]').oninput=e=>{tv=+e.target.value;ctl.querySelector('[data-rv]').textContent=tv;draw()};draw();
  DEMO(fig,ctl,[...[3,6,9,12,15].map(v=>()=>SET(ctl,'[data-r]',v)),()=>CLK(ctl,'[data-T="20"]'),()=>SET(ctl,'[data-r]',5),()=>{CLK(ctl,'[data-T="12"]');SET(ctl,'[data-r]',0)}],1100)}
