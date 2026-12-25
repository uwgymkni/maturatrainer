/* WS 2 · interaktive Abbildungen (Glascockpit-Stil). Farbregel: Cyan = Grundmenge/Daten, Amber = gerade betrachtet, Rest neutral. */
(function(){
const {tex,fmt}=GKUTIL;
const CY='#5CE1E6',AM='#FFB547',TX='#AEB9CC',TX3='#8A97AD',NE='#C9D2E0',GRID='#111A2B',BG='#0A1120';
const T=(x,y,s,o)=>'<text x="'+x+'" y="'+y+'" fill="'+((o&&o.c)||TX)+'" font-family="'+((o&&o.f)||'B612 Mono')+'" font-size="'+((o&&o.s)||13)+'"'+(o&&o.a?' text-anchor="'+o.a+'"':'')+(o&&o.w?' font-weight="'+o.w+'"':'')+'>'+s+'</text>';
const seg=(items,cur,attr)=>'<div class="seg">'+items.map(i=>'<button type="button" '+attr+'="'+i[0]+'" aria-pressed="'+(String(i[0])===String(cur))+'">'+i[1]+'</button>').join('')+'</div>';
const nf=(v,d)=>fmt(Number(v.toFixed(d==null?3:d)));
const press=(ctl,attr,b)=>ctl.querySelectorAll('['+attr+']').forEach(z=>z.setAttribute('aria-pressed',z===b));
const gcd=(a,b)=>b?gcd(b,a%b):a,frac=(a,b)=>{const g=gcd(a,b);return '\\tfrac{'+a/g+'}{'+b/g+'}'};
const C=(n,k)=>{let r=1;for(let i=1;i<=k;i++)r=r*(n-k+i)/i;return Math.round(r)};

/* ---------------------------------------------------------------- Grundraum zweier Würfel */
function grundraum(fig,ctl){let ev='s7',neg=false;
  const EV={s7:['Augensumme 7',(a,b)=>a+b===7],pasch:['Pasch',(a,b)=>a===b],min6:['mindestens eine 6',(a,b)=>a===6||b===6],s10:['Augensumme ≥ 10',(a,b)=>a+b>=10]};
  const draw=()=>{const f=EV[ev][1],on=(a,b)=>neg?!f(a,b):f(a,b);let n=0,s='<svg viewBox="0 0 640 330" role="img" aria-label="36 Ausgänge zweier Würfel">';
    for(let a=1;a<=6;a++){s+=T(150+a*48-24,32,a,{a:'middle',c:TX3});s+=T(140,40+a*44-14,a,{a:'end',c:TX3})}
    s+=T(290,13,'2. Würfel',{a:'middle',c:TX3,s:11})+T(118,170,'1. Würfel',{a:'end',c:TX3,s:11});
    for(let a=1;a<=6;a++)for(let b=1;b<=6;b++){const o=on(a,b);if(o)n++;const x=150+(b-1)*48,y=40+(a-1)*44;s+='<rect x="'+x+'" y="'+y+'" width="44" height="40" rx="6" fill="'+(o?'rgba(255,181,71,.28)':'rgba(92,225,230,.06)')+'" stroke="'+(o?AM:'#2A3650')+'" stroke-width="'+(o?2:1)+'"/>'+T(x+22,y+25,a+'|'+b,{a:'middle',c:o?'#FFE2B3':TX3,s:11})}
    s+=T(470,120,(neg?'nicht ':'')+EV[ev][0],{c:AM,s:14,w:700})+T(470,150,n+' von 36',{c:NE,s:14})+'</svg>';fig.innerHTML=s;GKUTIL.st(fig,{ev,neg,n});
    ctl.querySelector('.ex').innerHTML=tex('P='+frac(n,36)+'\\approx '+nf(n/36,3).replace(',','{,}'),true)};
  ctl.innerHTML='<div class="ctl">'+seg(Object.entries(EV).map(([k,v])=>[k,v[0]]),ev,'data-ev')+'<button type="button" class="btn sec" data-neg aria-pressed="false">Gegenereignis</button></div><div class="ex" style="margin-top:10px;font-size:18px"></div>';
  ctl.querySelectorAll('[data-ev]').forEach(b=>b.onclick=()=>{ev=b.dataset.ev;press(ctl,'data-ev',b);draw()});
  ctl.querySelector('[data-neg]').onclick=e=>{neg=!neg;e.currentTarget.setAttribute('aria-pressed',neg);draw()};draw();GKUTIL.play(fig,ctl,(Q,done)=>{const clk=q=>{const e=ctl.querySelector(q);if(e)e.click()};const inp=(q,v)=>{const e=ctl.querySelector(q);if(e){e.value=v;e.dispatchEvent(new Event('input'))}};const steps=(arr,ms,end)=>{let i=0;const nx=()=>{if(i>=arr.length){end();return}arr[i++]();Q.wait(ms,nx)};nx()};const sweep=(q,a,b,ms,st,end)=>Q.tween(ms,k=>{let v=a+(b-a)*k;if(st)v=Math.round(v/st)*st;inp(q,+v.toFixed(3))},end);const es=[...ctl.querySelectorAll('[data-ev]')];steps([...es.map(b=>()=>b.click()),()=>clk('[data-neg]'),()=>clk('[data-neg]'),()=>es[0].click()],1900,done);})}

/* ---------------------------------------------------------------- Relative Häufigkeit */
function haeufig(fig,ctl){const p=0.62;let seq=[];let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
  const draw=()=>{const n=seq.length,X0=60,X1=610,Y0=270,Y1=30,N=Math.max(50,n),sx=k=>X0+(Math.log(k+1)/Math.log(N+1))*(X1-X0),sy=v=>Y0-v*(Y0-Y1);
    let s='<svg viewBox="0 0 640 300" role="img" aria-label="Relative Häufigkeit nach '+n+' Würfen">';
    [0,0.25,0.5,0.75,1].forEach(v=>s+='<line x1="'+X0+'" y1="'+sy(v)+'" x2="'+X1+'" y2="'+sy(v)+'" stroke="'+GRID+'"/>'+T(X0-6,sy(v)+4,nf(v,2),{a:'end',c:TX3,s:11}));
    [1,10,100,1000].filter(k=>k<=N).forEach(k=>s+=T(sx(k),Y0+18,k,{a:'middle',c:TX3,s:11}));s+=T(X1,Y0+18,'n (log)',{a:'end',c:TX3,s:11});
    if(n){let c=0,d='';seq.forEach((r,i)=>{c+=r;d+=(i?'L':'M')+sx(i+1).toFixed(1)+' '+sy(c/(i+1)).toFixed(1)});s+='<path d="'+d+'" fill="none" stroke="'+CY+'" stroke-width="2.4"/>';
      const h=c/n;s+='<circle cx="'+sx(n)+'" cy="'+sy(h)+'" r="6" fill="'+AM+'"/>'+T(sx(n)-8,sy(h)-12,'h = '+nf(h,3),{a:'end',c:AM,w:700})}
    fig.innerHTML=s+'</svg>';GKUTIL.st(fig,{n});ctl.querySelector('.bhelp').innerHTML=n?('Nach '+n+' Würfen: '+seq.filter(Boolean).length+'-mal Rücken, relative Häufigkeit '+nf(seq.filter(Boolean).length/n,3)+'. Das ist der Schätzwert für die Wahrscheinlichkeit.'):'Noch kein Wurf.'};
  const add=k=>{for(let i=0;i<k;i++)seq.push(rnd()<p?1:0);draw()};
  ctl.innerHTML='<div class="ctl"><button type="button" class="btn sec" data-k="1">1 Wurf</button><button type="button" class="btn sec" data-k="10">10 Würfe</button><button type="button" class="btn sec" data-k="100">100 Würfe</button><button type="button" class="btn sec" data-k="1000">1 000 Würfe</button><button type="button" class="btn sec" data-k="0">Neu</button></div><div class="bhelp on"></div>';
  ctl.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const k=+b.dataset.k;if(!k){seq=[];draw()}else add(k)});add(20);GKUTIL.play(fig,ctl,(Q,done)=>{const clk=q=>{const e=ctl.querySelector(q);if(e)e.click()};const inp=(q,v)=>{const e=ctl.querySelector(q);if(e){e.value=v;e.dispatchEvent(new Event('input'))}};const steps=(arr,ms,end)=>{let i=0;const nx=()=>{if(i>=arr.length){end();return}arr[i++]();Q.wait(ms,nx)};nx()};const sweep=(q,a,b,ms,st,end)=>Q.tween(ms,k=>{let v=a+(b-a)*k;if(st)v=Math.round(v/st)*st;inp(q,+v.toFixed(3))},end);steps([()=>clk('[data-k="0"]'),()=>clk('[data-k="1"]'),()=>clk('[data-k="10"]'),()=>clk('[data-k="100"]'),()=>clk('[data-k="1000"]')],2000,done);})}

/* ---------------------------------------------------------------- Baumdiagramm Urne */
function baum(fig,ctl){let ev='gleich',zur=false;const R=4,Bl=2,N=6;
  const EV={gleich:['gleiche Farbe',p=>p[0]===p[1]],rr:['zwei rote',p=>p[0]==='r'&&p[1]==='r'],einb:['genau eine blaue',p=>p[0]!==p[1]],minb:['mindestens eine blaue',p=>p[0]==='b'||p[1]==='b']};
  const pr=(c,prev)=>{const r=R-(!zur&&prev==='r'?1:0),b=Bl-(!zur&&prev==='b'?1:0),n=zur||!prev?N:N-1;return [c==='r'?r:b,n]};
  const draw=()=>{const f=EV[ev][1];let s='<svg viewBox="0 0 640 300" role="img" aria-label="Baumdiagramm für zweimal Ziehen">';const P0=[60,150],L1={r:[260,80],b:[260,220]},L2={rr:[470,40],rb:[470,115],br:[470,185],bb:[470,260]};let terms=[],num=0,den=0;
    ['r','b'].forEach(a=>{const[z1,n1]=pr(a);const hiA=['r','b'].some(b=>f([a,b]));s+='<line x1="'+P0[0]+'" y1="'+P0[1]+'" x2="'+L1[a][0]+'" y2="'+L1[a][1]+'" stroke="'+(hiA?AM:'#3A4660')+'" stroke-width="'+(hiA?3:2)+'"/>'+T((P0[0]+L1[a][0])/2,(P0[1]+L1[a][1])/2-8,z1+'/'+n1,{a:'middle',c:hiA?AM:TX3});
      s+='<circle cx="'+L1[a][0]+'" cy="'+L1[a][1]+'" r="13" fill="'+(a==='r'?'#C0504D':'#3D6FB4')+'"/>';
      ['r','b'].forEach(b=>{const[z2,n2]=pr(b,a),hi=f([a,b]),E=L2[a+b];if(z2===0)return;s+='<line x1="'+L1[a][0]+'" y1="'+L1[a][1]+'" x2="'+E[0]+'" y2="'+E[1]+'" stroke="'+(hi?AM:'#3A4660')+'" stroke-width="'+(hi?3:2)+'"/>'+T((L1[a][0]+E[0])/2,(L1[a][1]+E[1])/2-6,z2+'/'+n2,{a:'middle',c:hi?AM:TX3})+'<circle cx="'+E[0]+'" cy="'+E[1]+'" r="11" fill="'+(b==='r'?'#C0504D':'#3D6FB4')+'"/>'+T(E[0]+22,E[1]+5,(a+b).toUpperCase().split('').join(' '),{c:hi?AM:TX3});
        if(hi){terms.push('\\tfrac{'+z1+'}{'+n1+'}\\cdot\\tfrac{'+z2+'}{'+n2+'}');num+=z1*z2*(zur?36/(n1*n2):30/(n1*n2));}})});
    den=zur?36:30;fig.innerHTML=s+T(60,286,zur?'mit Zurücklegen':'ohne Zurücklegen',{c:TX3,s:12})+'</svg>';GKUTIL.st(fig,{ev,zur});
    ctl.querySelector('.ex').innerHTML=tex('P='+terms.join('+')+'='+frac(Math.round(num),den)+'\\approx '+nf(num/den,3).replace(',','{,}'),true)};
  ctl.innerHTML='<div class="ctl">'+seg(Object.entries(EV).map(([k,v])=>[k,v[0]]),ev,'data-ev')+'</div><div class="ctl">'+seg([[0,'ohne Zurücklegen'],[1,'mit Zurücklegen']],0,'data-z')+'</div><div class="ex" style="margin-top:10px;font-size:18px"></div>';
  ctl.querySelectorAll('[data-ev]').forEach(b=>b.onclick=()=>{ev=b.dataset.ev;press(ctl,'data-ev',b);draw()});
  ctl.querySelectorAll('[data-z]').forEach(b=>b.onclick=()=>{zur=b.dataset.z==='1';press(ctl,'data-z',b);draw()});draw();GKUTIL.play(fig,ctl,(Q,done)=>{const clk=q=>{const e=ctl.querySelector(q);if(e)e.click()};const inp=(q,v)=>{const e=ctl.querySelector(q);if(e){e.value=v;e.dispatchEvent(new Event('input'))}};const steps=(arr,ms,end)=>{let i=0;const nx=()=>{if(i>=arr.length){end();return}arr[i++]();Q.wait(ms,nx)};nx()};const sweep=(q,a,b,ms,st,end)=>Q.tween(ms,k=>{let v=a+(b-a)*k;if(st)v=Math.round(v/st)*st;inp(q,+v.toFixed(3))},end);const es=[...ctl.querySelectorAll('[data-ev]')];steps([...es.map(b=>()=>b.click()),()=>clk('[data-z="1"]'),()=>clk('[data-z="0"]')],2000,done);})}

/* ---------------------------------------------------------------- Binomialkoeffizient */
function binko(fig,ctl){let n=5,k=2,idx=0;
  const combs=(n,k)=>{const out=[];const rec=(s,c)=>{if(c.length===k){out.push(c.slice());return}for(let i=s;i<n;i++){c.push(i);rec(i+1,c);c.pop()}};if(C(n,k)<=500)rec(0,[]);return out};
  const draw=()=>{const L=combs(n,k),tot=C(n,k),cur=L.length?L[idx%L.length]:[];const w=Math.min(64,520/n);let s='<svg viewBox="0 0 640 220" role="img" aria-label="Auswahl von k aus n Plätzen">';
    for(let i=0;i<n;i++){const on=cur.includes(i),x=320-n*w/2+i*w;s+='<rect x="'+(x+4)+'" y="50" width="'+(w-8)+'" height="'+(w-8)+'" rx="8" fill="'+(on?'rgba(255,181,71,.35)':'rgba(92,225,230,.08)')+'" stroke="'+(on?AM:CY)+'" stroke-width="2"/>'+T(x+w/2,50+w/2+4,on?'T':'N',{a:'middle',c:on?AM:TX3,s:Math.min(18,w/2.6),w:700})}
    s+=T(320,170,L.length?('Auswahl '+((idx%L.length)+1)+' von '+tot):('insgesamt '+fmt(tot)+' Möglichkeiten'),{a:'middle',c:NE,s:15})+'</svg>';fig.innerHTML=s;GKUTIL.st(fig,{n,k,i:idx});
    ctl.querySelector('[data-v="n"]').textContent=n;ctl.querySelector('[data-v="k"]').textContent=k;
    ctl.querySelector('.ex').innerHTML=tex('\\binom{'+n+'}{'+k+'}=\\binom{'+n+'}{'+(n-k)+'}='+tot,true)};
  ctl.innerHTML='<div class="ctl"><label style="flex:1 1 200px"><span class="b6" style="font-size:12px;color:var(--tx3)">n <b data-v="n" style="color:var(--tx)"></b></span><input type="range" min="1" max="10" step="1" value="5" data-r="n" style="width:100%"></label><label style="flex:1 1 200px"><span class="b6" style="font-size:12px;color:var(--tx3)">k <b data-v="k" style="color:var(--tx)"></b></span><input type="range" min="0" max="10" step="1" value="2" data-r="k" style="width:100%"></label><button type="button" class="btn sec" data-next>Nächste Auswahl</button></div><div class="ex" style="margin-top:10px;font-size:18px"></div>';
  ctl.querySelector('[data-r="n"]').oninput=e=>{n=+e.target.value;if(k>n){k=n;ctl.querySelector('[data-r="k"]').value=k}idx=0;draw()};
  ctl.querySelector('[data-r="k"]').oninput=e=>{k=Math.min(+e.target.value,n);e.target.value=k;idx=0;draw()};
  ctl.querySelector('[data-next]').onclick=()=>{idx++;draw()};draw();GKUTIL.play(fig,ctl,(Q,done)=>{const clk=q=>{const e=ctl.querySelector(q);if(e)e.click()};const inp=(q,v)=>{const e=ctl.querySelector(q);if(e){e.value=v;e.dispatchEvent(new Event('input'))}};const steps=(arr,ms,end)=>{let i=0;const nx=()=>{if(i>=arr.length){end();return}arr[i++]();Q.wait(ms,nx)};nx()};const sweep=(q,a,b,ms,st,end)=>Q.tween(ms,k=>{let v=a+(b-a)*k;if(st)v=Math.round(v/st)*st;inp(q,+v.toFixed(3))},end);steps([()=>clk('[data-next]'),()=>clk('[data-next]'),()=>clk('[data-next]'),()=>sweep('[data-r="k"]',0,5,1500,1,()=>{}),()=>{},()=>inp('[data-r="k"]',2)],1500,done);})}

const AUF={
 grundraum:[
  {q:'Markieren Sie **„mindestens eine 6“**. Wie viele der 36 Paare sind es?',ok:s=>s.ev==='min6'&&!s.neg,yes:'11 von 36. Das Paar 6|6 zählt nur einmal, deshalb sind es nicht 12.'},
  {q:'Wie wird daraus mit einem Klick **„keine 6“**?',ok:s=>s.ev==='min6'&&s.neg,yes:'Mit dem Gegenereignis: 25 von 36, also (5/6)². Darum ist „mindestens eine 6“ gleich 1 − 25/36.'},
  {q:'Zu welchem Ereignis ist **„Augensumme höchstens 9“** das Gegenereignis? Stellen Sie es ein.',ok:s=>s.ev==='s10'&&s.neg,no:s=>s.ev==='s10'&&!s.neg?'Richtiges Ereignis. Jetzt noch das Gegenereignis einschalten.':'',yes:'Das Gegenteil von „mindestens 10“ ist „höchstens 9“: 30 von 36. Die Grenze wechselt die Seite.'}],
 haeufig:[
  {q:'Werfen Sie den Reißnagel, bis es **mehr als 1000 Würfe** sind. Was macht die Kurve?',ok:s=>s.n>1000,yes:'Am Anfang wackelt sie stark, dann beruhigt sie sich bei etwa 0,62. Je mehr Würfe, desto besser der Schätzwert.'},
  {q:'Beginnen Sie **neu** und machen Sie nur **10 Würfe**. Wie verlässlich ist dieser Schätzwert?',ok:s=>s.n===10,yes:'Wenig verlässlich: Bei 10 Würfen kann h leicht bei 0,4 oder 0,8 liegen.'}],
 baum:[
  {q:'Markieren Sie **„genau eine blaue“**. Wie viele Pfade gehören dazu?',ok:s=>s.ev==='einb',yes:'Zwei, rot-blau und blau-rot. Verschiedene Pfade werden addiert: 8/30 + 8/30 = 8/15.'},
  {q:'Jetzt **„mindestens eine blaue“**. Welcher Pfad fehlt als einziger?',ok:s=>s.ev==='minb',yes:'Nur rot-rot. Schneller geht es deshalb über das Gegenereignis: 1 − 4/6 · 3/5 = 3/5.'},
  {q:'Schalten Sie auf **mit Zurücklegen**. Was ändert sich beim zweiten Zug?',ok:s=>s.zur===true,yes:'Der Nenner bleibt 6, von jeder Farbe ist noch alles da. Ohne Zurücklegen sind es beim zweiten Zug nur mehr 5 Kugeln.'}],
 binko:[
  {q:'Wie viele Reihenfolgen gibt es für **genau 2 Treffer in 5 Würfen**? Blättern Sie ein paar Auswahlen weiter.',ok:s=>s.n===5&&s.k===2&&s.i>=3,tip:'„Nächste Auswahl“ zeigt die nächste Reihenfolge.',yes:'(5 über 2) = 10. Genau dieser Faktor fehlt, wenn man nur p² · (1 − p)³ rechnet.'},
  {q:'Stellen Sie k so ein, dass es **gleich viele** Möglichkeiten gibt wie bei k = 2.',ok:s=>s.n===5&&s.k===3,yes:'(5 über 3) = (5 über 2) = 10. 2 Treffer auswählen ist dasselbe wie 3 Nieten auswählen.'},
  {q:'Eisdiele im Kleinen: **3 Sorten aus 10**. Wie viele Möglichkeiten gibt es?',ok:s=>s.n===10&&s.k===3,yes:'(10 über 3) = 120. Mit Reihenfolge wären es 10 · 9 · 8 = 720, also sechsmal so viele.'}]
};
window.GKW=window.GKW||{};GKW.ws2={grundraum,haeufig,baum,binko,chk:{},auf:AUF};
})();
