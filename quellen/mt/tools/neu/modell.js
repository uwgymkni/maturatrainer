/* ---------------------------------------------------------------- Modelltest: gleiche Differenzen oder gleiche Quotienten? (FA 2.5 und FA 5.6) */
function modell(fig,ctl,G,I){I=I||{};let ds=I.ds||0,ov=I.ov||'d',v='';
  const sg=(items,cur,attr)=>'<div class="seg">'+items.map(i=>'<button type="button" '+attr+'="'+i[0]+'" aria-pressed="'+(String(i[0])===String(cur))+'">'+i[1]+'</button>').join('')+'</div>';
  const pr=(attr,cur)=>ctl.querySelectorAll('['+attr+']').forEach(z=>z.setAttribute('aria-pressed',String(z.getAttribute(attr))===String(cur)));
  const fm=(x,d)=>{const r=Math.round(x*Math.pow(10,d))/Math.pow(10,d);return (r<0?'−':'')+fmt(Math.abs(r))};
  const D=[{n:'Wassertank',e:'Liter',t:'h',st:1,y:[120,105,90,75,60],ok:'lin',why:'Jede Stunde fließen genau 15 L ab. Gleiche Differenzen: linear.'},
           {n:'Bakterien',e:'Tausend',t:'h',st:1,y:[200,240,288,345.6,414.72],ok:'exp',why:'Jede Stunde wird mit 1,2 multipliziert. Gleiche Quotienten: exponentiell. Die Differenzen wachsen.'},
           {n:'Tee',e:'°C',t:'min',st:5,y:[90,70,56,46,39],ok:'kein',why:'Die Differenzen werden kleiner, die Quotienten größer. Weder linear noch exponentiell. (Exponentiell nimmt hier der Abstand zur Raumtemperatur ab.)'}];
  const VB={lin:'linear',exp:'exponentiell',kein:'weder noch'};
  const draw=()=>{const d=D[ds],Y=d.y,mx=Math.max(...Y)*1.12,X0=360,X1=616,YT=36,YB=262,px=i=>X0+i*(X1-X0)/4,py=y=>YB-y/mx*(YB-YT),good=v===d.ok;
    let s='<svg viewBox="0 0 640 300" role="img" aria-label="Messreihe mit Differenzen oder Quotienten prüfen">';
    s+=T(40,34,'t in '+d.t,{c:TX3,s:12})+T(150,34,d.e,{c:TX3,s:12})+'<line x1="30" y1="44" x2="300" y2="44" stroke="'+AX+'"/>';
    Y.forEach((y,i)=>{const yy=74+i*46;s+=T(56,yy,i*d.st,{a:'middle',c:TX,s:15})+T(170,yy,fm(y,1),{a:'end',c:CY,s:15,w:700});
      if(i<4){const z=ov==='d'?fm(Y[i+1]-y,1):'· '+fm(Y[i+1]/y,2),ym=yy+23;s+='<path d="M184 '+(yy-5)+'q14 0 14 14v18q0 14-14 14" fill="none" stroke="'+AM+'" stroke-width="1.6"/>'+T(206,ym+5,(ov==='d'&&Y[i+1]-y>0?'+':'')+z,{c:AM,s:14,w:700})}});
    s+='<line x1="'+X0+'" y1="'+YB+'" x2="'+X1+'" y2="'+YB+'" stroke="'+AX+'" stroke-width="1.6"/><line x1="'+X0+'" y1="'+YT+'" x2="'+X0+'" y2="'+YB+'" stroke="'+AX+'" stroke-width="1.6"/>';
    if(good){let p='';for(let j=0;j<=80;j++){const x=j/20,y=d.ok==='lin'?Y[0]+(Y[1]-Y[0])*x:Y[0]*Math.pow(Y[1]/Y[0],x);p+=(j?'L':'M')+(X0+x*(X1-X0)/4).toFixed(1)+' '+py(y).toFixed(1)}if(d.ok!=='kein')s+='<path d="'+p+'" fill="none" stroke="'+AM+'" stroke-width="2.4" stroke-dasharray="6 4"/>'}
    Y.forEach((y,i)=>s+='<circle cx="'+px(i)+'" cy="'+py(y).toFixed(1)+'" r="6" fill="'+CY+'"/>'+T(px(i),YB+18,i*d.st,{a:'middle',c:TX3,s:11}));
    s+=T(X0+8,YT+4,d.n,{c:TX3,s:12});
    fig.innerHTML=s+'</svg>';GKUTIL.st(fig,{ds,ov,v});
    ctl.querySelector('.bhelp').innerHTML=!v?'Gleiche Differenzen heißt linear, gleiche Quotienten heißt exponentiell. Schalten Sie um und entscheiden Sie.':good?'<b>Richtig.</b> '+d.why:'<b>Noch nicht.</b> „'+VB[v]+'“ passt nicht. Schauen Sie '+(ov==='d'?'auch auf die Quotienten':'auch auf die Differenzen')+'.'};
  ctl.innerHTML='<div class="ctl">'+sg([[0,'Tank'],[1,'Bakterien'],[2,'Tee']],ds,'data-ds')+'</div><div class="ctl">'+sg([['d','Differenzen'],['q','Quotienten']],ov,'data-ov')+'</div><div class="ctl"><span class="b6" style="display:block;width:100%;margin-bottom:6px">Welches Modell passt?</span>'+sg([['lin','linear'],['exp','exponentiell'],['kein','weder noch']],'','data-vd')+'</div><div class="bhelp on"></div>';
  ctl.querySelectorAll('[data-ds]').forEach(b=>b.onclick=()=>{ds=+b.dataset.ds;v='';pr('data-ds',ds);pr('data-vd','');draw()});
  ctl.querySelectorAll('[data-ov]').forEach(b=>b.onclick=()=>{ov=b.dataset.ov;pr('data-ov',ov);draw()});
  ctl.querySelectorAll('[data-vd]').forEach(b=>b.onclick=()=>{v=b.dataset.vd;pr('data-vd',v);draw()});draw();
  GKUTIL.play(fig,ctl,(Q,done)=>{const clk=q=>{const e=ctl.querySelector(q);if(e)e.click()};const st=(a,ms,end)=>{let i=0;const nx=()=>{if(i>=a.length){end();return}clk(a[i++]);Q.wait(ms,nx)};nx()};
    st(['[data-ds="0"]','[data-ov="d"]','[data-vd="lin"]','[data-ds="1"]','[data-ov="q"]','[data-vd="exp"]','[data-ds="2"]','[data-ov="d"]','[data-ov="q"]','[data-vd="kein"]'],1300,done)})}
