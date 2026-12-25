/* Nachtflug über Österreich: Gelände, Stadtlichter (jede Station der Kernroute schaltet ihre Region ein), Route und Flugzeug.
   Daten: Natural Earth (Grenze, Flüsse, Seen, Straßen, Relief) und GeoNames (Orte mit Einwohnerzahl). Gezeichnet wird nur, wenn sich etwas ändert. */
import {WebGLRenderer,Scene,PerspectiveCamera,PlaneGeometry,BufferGeometry,BufferAttribute,ShaderMaterial,Mesh,Points,Vector3,CatmullRomCurve3,TubeGeometry,AdditiveBlending,TextureLoader,SRGBColorSpace,Group,MeshStandardMaterial,MeshBasicMaterial,LatheGeometry,Vector2,Shape,ExtrudeGeometry,DirectionalLight,HemisphereLight,LinearFilter,Color,NoToneMapping} from 'three';
import STADT from '../geo/staedte.json';
const X=704,Y=380,HM=13;                       /* Größe in km, höchster Gipfel in der Szene */
const fb=c=>new Color(c).convertLinearToSRGB();
const LG=['li','ob','','un','un','un','li','un','ob','un','ob','ob','ob','un','ob','un','ob','','li','','un','','ob'];
const E=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,cl=(x,a,b)=>Math.max(a,Math.min(b,x));
export function create(host,o){
  const base=o.base||'v3/',N=STADT.length,lite=o.lite;let W=1,H=1,raf=0,dirty=true,gl=true,alive=true;
  const cam=new PerspectiveCamera(26,2,10,4000),scene=new Scene(),world=new Group();scene.add(world);
  const S={on:new Float32Array(24),ziel:new Float32Array(24),aus:0,ausZ:0,cur:0,pos:0,flug:null};
  const cv=document.createElement('canvas');cv.className='kt-c';host.appendChild(cv);const over=document.createElement('div');over.className='kt-o';host.appendChild(over);
  let R=null;try{R=new WebGLRenderer({canvas:cv,alpha:true,antialias:true,powerPreference:'high-performance'})}catch(e){gl=false}
  if(gl){R.setClearColor(0,0);R.toneMapping=NoToneMapping;R.outputColorSpace=SRGBColorSpace}const x2=gl?null:cv.getContext('2d');
  /* Höhe an einer Stelle */
  let hd=null;const hz=(x,y)=>{if(!hd)return 0;const u=cl((x+X/2)/X*351,0,350.99),v=cl((Y/2-y)/Y*189,0,188.99),i=u|0,j=v|0,a=u-i,b=v-j,q=(p,r)=>hd[(r*352+p)*4]/255;return HM*(q(i,j)*(1-a)*(1-b)+q(i+1,j)*a*(1-b)+q(i,j+1)*(1-a)*b+q(i+1,j+1)*a*b)};
  const V=(x,y,z)=>new Vector3(x,z,-y);        /* Osten x, Norden -z, oben y */
  let mL=[],plane,tubeA,tubeB,curve,U={value:S.on},UA={value:0},seg=[];
  const ORT=[];
  function bau(tex){
    if(gl){
      const g=new PlaneGeometry(X,Y,351,189);g.rotateX(-Math.PI/2);const p=g.attributes.position;for(let j=0,k=0;j<190;j++)for(let i=0;i<352;i++,k++)p.setY(k,hd[(j*352+i)*4]/255*HM);
      const tm=new ShaderMaterial({transparent:true,uniforms:{m:{value:tex}},vertexShader:'varying vec2 u;varying float d;void main(){u=uv;vec4 q=modelViewMatrix*vec4(position,1.);d=-q.z;gl_Position=projectionMatrix*q;}',
        fragmentShader:'uniform sampler2D m;varying vec2 u;varying float d;void main(){vec3 c=texture2D(m,u).rgb;float e=smoothstep(0.,.13,u.x)*smoothstep(0.,.13,1.-u.x)*smoothstep(0.,.16,u.y)*smoothstep(0.,.20,1.-u.y);c=mix(c,vec3(.055,.10,.19),smoothstep(.62,1.,u.y)*.55);gl_FragColor=vec4(c*1.12,e);}'});
      const t=new Mesh(g,tm);t.renderOrder=0;world.add(t);
      /* Lichter */
      const D=new DataView(o._l),n=D.byteLength/8,P=new Float32Array(n*3),A=new Float32Array(n*4);
      for(let i=0;i<n;i++){const x=D.getInt16(i*8,true)/40,y=D.getInt16(i*8+2,true)/40;P[i*3]=x;P[i*3+1]=hz(x,y)+.5;P[i*3+2]=-y;const r=D.getUint8(i*8+5);A[i*4]=D.getUint8(i*8+4)/40;A[i*4+1]=r===255?23:r;A[i*4+2]=D.getUint8(i*8+6)/255;A[i*4+3]=D.getUint8(i*8+7)/255}
      const lg=new BufferGeometry();lg.setAttribute('position',new BufferAttribute(P,3));lg.setAttribute('a',new BufferAttribute(A,4));
      const mk=(sc,al,hof)=>{const m=new ShaderMaterial({transparent:true,depthWrite:false,depthTest:false,blending:AdditiveBlending,premultipliedAlpha:true,uniforms:{on:U,aus:UA,k:{value:1}},
        vertexShader:'attribute vec4 a;uniform float on[24];uniform float aus;uniform float k;varying vec3 c;varying float s;void main(){vec4 q=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;int r=int(a.y+.5);float w;if(r==23)w=step(a.w,aus)*.62;else w=smoothstep(a.w*.7,a.w*.7+.3,on[r]);vec3 warm=mix(vec3(1.,.58,.22),vec3(1.,.84,.56),a.z);vec3 kalt=vec3(.34,.45,.64);float aust=r==23?.26:.34;c=mix(kalt*aust,warm,w)*'+al+';s=w;'+(hof?'if(a.x<1.9&&a.w>.22||w<.02){gl_Position=vec4(9.,9.,9.,1.);}':'')+'gl_PointSize=max('+(hof?'2.':'1.25*min(k,1.4)')+',(a.x*mix(.62,1.,w))*k*'+sc+'*620./-q.z);}',
        fragmentShader:'varying vec3 c;varying float s;void main(){vec2 p=gl_PointCoord-.5;float r=dot(p,p)*4.;if(r>1.)discard;float f='+(hof?'pow(1.-r,2.6)':'exp(-r*3.4)')+';gl_FragColor=vec4(c*f,0.);}'});m.kk=m.uniforms.k;mL.push(m);const q=new Points(lg,m);q.frustumCulled=false;return q};
      const g1=mk('13.','.075',true),g0=mk('1.9','1.',false);g1.renderOrder=2;g0.renderOrder=3;world.add(g1,g0)}
    /* Route: zwischen den Städten leicht gewölbt */
    STADT.forEach((s,i)=>ORT.push(V(s[1],s[2],hz(s[1],s[2])+1)));
    const pts=[],bg=[];for(let i=0;i<N-1;i++){const a=ORT[i],b=ORT[i+1],L=a.distanceTo(b),d=new Vector3().subVectors(b,a),n=new Vector3(-d.z,0,d.x).normalize().multiplyScalar(L*.07*(i%2?1:-1)),M=24;bg.push([]);
      for(let k=0;k<=M;k++){const t=k/M,q=a.clone().lerp(b,t).addScaledVector(n,Math.sin(Math.PI*t));q.y=1+a.y*(1-t)+b.y*t+Math.sin(Math.PI*t)*(7+L*.075);bg[i].push(q)}}
    seg=bg.map(p=>new CatmullRomCurve3(p));
    if(gl){const rm=c=>new ShaderMaterial({transparent:true,depthTest:false,uniforms:{c:{value:fb(c[0])},a:{value:c[1]},dash:{value:c[2]}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 c;uniform float a;uniform float dash;varying vec2 u;void main(){if(dash>0.&&fract(u.x*dash)>.55)discard;gl_FragColor=vec4(c,a);}'});
      o._r=seg.map(c=>{const L=c.getLength(),t=new Mesh(new TubeGeometry(c,40,.62,6),rm(['#9FB4D6',.5,Math.round(L/5)]));t.renderOrder=4;world.add(t);return t});
      plane=flugzeug();scene.add(plane);const sun=new DirectionalLight('#dfe9ff',2.1);sun.position.set(-300,420,-120);scene.add(sun,new HemisphereLight('#9db7e6','#ffb866',1.15))}
    /* Orte zum Antippen */
    STADT.forEach((s,i)=>{const b=document.createElement(o.onPick?'button':'span');b.className='kt-m '+LG[i];b.dataset.i=i;b.innerHTML='<i></i><span>'+s[0]+'</span>';if(o.onPick){b.type='button';b.onclick=()=>o.onPick(i)}over.appendChild(b)});
    if(!gl&&plane==null){const p=document.createElement('div');p.className='kt-p';p.innerHTML='<svg viewBox="0 0 34 34" width="34" height="34"><path d="M17 2l2 9 12 7v3l-12-3-1 8 4 3v2l-5-1.4L12 31v-2l4-3-1-8-12 3v-3l12-7z" fill="#FFB547"/></svg>';over.appendChild(p)}
    bereit=true;groesse();setze(true);if(o.onReady)o.onReady(api)}
  let bereit=false;
  function flugzeug(){const g=new Group(),w=new MeshStandardMaterial({color:'#f2f5fb',roughness:.42,metalness:.15}),am=new MeshStandardMaterial({color:'#FFB547',roughness:.5,emissive:'#7a4a08',emissiveIntensity:.5}),dk=new MeshStandardMaterial({color:'#8fa0bb',roughness:.6});
    const pr=[[0,-10],[.42,-9.7],[.85,-8.9],[1.12,-7.4],[1.18,-5],[1.18,3.2],[1.0,5.6],[.62,8],[.22,9.6],[0,9.8]].map(p=>new Vector2(p[0],p[1])),f=new Mesh(new LatheGeometry(pr,20),w);f.rotation.x=Math.PI/2;g.add(f);
    const fl=(P,d,m)=>{const s=new Shape();P.forEach((q,i)=>i?s.lineTo(q[0],q[1]):s.moveTo(q[0],q[1]));const e=new Mesh(new ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:.08,bevelThickness:.08,bevelSegments:1}),m);return e};
    [1,-1].forEach(v=>{const a=fl([[.6*v,-3.2],[9.6*v,2.0],[9.6*v,3.1],[3*v,1.7],[.6*v,1.9]],.16,w);a.rotation.x=Math.PI/2;a.rotation.y=-.07*v;a.position.y=-.35;g.add(a);const wl=fl([[0,0],[1.1,0],[1.5,1.3],[1.0,1.3]],.08,am);wl.rotation.y=-Math.PI/2;wl.position.set(9.55*v,.32,2.0);g.add(wl);
      const h=fl([[.2*v,7.2],[3.5*v,9.0],[3.5*v,9.7],[.2*v,9.2]],.12,w);h.rotation.x=Math.PI/2;h.position.y=.35;g.add(h);
      const t=new Mesh(new LatheGeometry([[0,-1.5],[.55,-1.5],[.66,-.6],[.5,1.1],[.3,1.4],[0,1.4]].map(p=>new Vector2(p[0],p[1])),14),dk);t.rotation.x=Math.PI/2;t.position.set(3.5*v,-1.0,-.9);g.add(t)});
    const s=fl([[6.0,.6],[9.2,3.9],[10.1,3.9],[9.5,.6]],.14,am);s.rotation.y=-Math.PI/2;s.position.x=.07;g.add(s);
    const P=new Float32Array([-9.6,.6,2.6, 9.6,.6,2.6, 0,4,9.9]),C=new Float32Array([1,.15,.12, .2,1,.4, 1,1,1]),q=new BufferGeometry();q.setAttribute('position',new BufferAttribute(P,3));q.setAttribute('color',new BufferAttribute(C,3));
    const lm=new ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,blending:AdditiveBlending,premultipliedAlpha:true,uniforms:{k:{value:1}},vertexShader:'attribute vec3 color;varying vec3 c;uniform float k;void main(){c=color;vec4 q=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;gl_PointSize=9.*k;}',fragmentShader:'varying vec3 c;void main(){vec2 p=gl_PointCoord-.5;float r=dot(p,p)*4.;if(r>1.)discard;gl_FragColor=vec4(c*pow(1.-r,2.),0.);}'});lm.kk=lm.uniforms.k;mL.push(lm);const l=new Points(q,lm);l.renderOrder=9;g.add(l);
    g.traverse(m=>{if(m.isMesh){m.renderOrder=8}});return g}
  /* Bildausschnitt: Österreich füllt die Breite, oben bleibt Himmel */
  function kamera(){const a=W/H,r=o.rand||{l:.03,r:.03,t:.2,b:.06},hoch=(o.neigung||47)*Math.PI/180;cam.aspect=a;let d=500,lo=250,hi=3000;const P=[V(-286,-22,0),V(286,60,0),V(176,144,0),V(80,-128,0),V(-60,-100,0)];
    const lage=(d,cx,cz)=>{const t=new Vector3(cx,0,cz);cam.position.set(cx,d*Math.sin(hoch),cz+d*Math.cos(hoch));cam.lookAt(t);cam.updateProjectionMatrix();cam.updateMatrixWorld()},box=()=>{let x0=9,x1=-9,y0=9,y1=-9;P.forEach(p=>{const q=p.clone().project(cam);x0=Math.min(x0,q.x);x1=Math.max(x1,q.x);y0=Math.min(y0,q.y);y1=Math.max(y1,q.y)});return [x0,x1,y0,y1]};
    const bw=2*(1-r.l-r.r),bh=2*(1-r.t-r.b);for(let i=0;i<30;i++){d=(lo+hi)/2;lage(d,0,0);const b=box();if(b[1]-b[0]>bw||b[3]-b[2]>bh)lo=d;else hi=d}
    let cx=0,cz=0;for(let i=0;i<14;i++){lage(d,cx,cz);const b=box(),mx=(b[0]+b[1])/2-(r.l-r.r),my=(b[2]+b[3])/2-(r.b-r.t);cx+=mx*d*.24*a;cz-=my*d*.34}
    lage(d,cx,cz);S.d=d;S.basis=cam.position.clone();S.blick=new Vector3(cx,0,cz)}
  function groesse(){const b=host.getBoundingClientRect();W=Math.max(2,b.width);H=Math.max(2,b.height);if(gl){const dp=Math.min(o.dpr||2,devicePixelRatio||1);R.setPixelRatio(dp);R.setSize(W,H,false);mL.forEach(m=>{m.kk.value=dp*cl(H/560,.6,1.25)})}kamera();orte();male()}
  const pj=v=>{const q=v.clone().project(cam);return [(q.x+1)/2*W,(1-q.y)/2*H]};
  function orte(){over.querySelectorAll('.kt-m').forEach((b,i)=>{const p=pj(ORT[i]);b.style.transform='translate('+p[0].toFixed(1)+'px,'+p[1].toFixed(1)+'px)'})}
  /* Ohne WebGL: dieselbe Ansicht flach gezeichnet, Zeile für Zeile aus dem Bodenbild */
  function flach(){if(!x2||!o._b)return;const dp=Math.min(1.5,devicePixelRatio||1);cv.width=W*dp;cv.height=H*dp;x2.setTransform(dp,0,0,dp,0,0);x2.clearRect(0,0,W,H);const bw=o._b.width,bh=o._b.height,z=bh/380,q=k=>{const y=Y/2-k,a=pj(V(-X/2,y,0)),b=pj(V(X/2,y,0));return [a[0],a[1],b[0]-a[0]]};let a=q(0);for(let k=0;k<380;k++){const b=q(k+1);x2.globalAlpha=cl(k/60,0,1)*cl((380-k)/50,0,1);x2.drawImage(o._b,0,k*z,bw,z,a[0],a[1],a[2],b[1]-a[1]+.7);a=b}
    x2.globalAlpha=1;x2.globalCompositeOperation='lighter';const D=new DataView(o._l),n=D.byteLength/8,v=new Vector3();for(let i=0;i<n;i++){const g=D.getUint8(i*8+5),an=g===255?D.getUint8(i*8+7)/255<S.aus:S.on[g]>.5;if(!an&&i%2)continue;v.set(D.getInt16(i*8,true)/40,0,-D.getInt16(i*8+2,true)/40).project(cam);const c=D.getUint8(i*8+4)/40*(an?.95:.6);x2.fillStyle=an?'rgba(255,190,105,'+(g===255?.4:.85)+')':'rgba(110,140,200,.22)';x2.fillRect((v.x+1)/2*W-c/2,(1-v.y)/2*H-c/2,c,c)}x2.globalCompositeOperation='source-over';
    seg.forEach((c,i)=>{const f=S.ziel[i]>=.99&&S.ziel[i+1]>=.99;x2.beginPath();c.getPoints(20).forEach((p,j)=>{const e=pj(p);j?x2.lineTo(e[0],e[1]):x2.moveTo(e[0],e[1])});x2.strokeStyle=f?'rgba(255,181,71,.8)':'rgba(159,180,214,.35)';x2.lineWidth=f?2:1.3;x2.setLineDash(f?[]:[4,5]);x2.stroke()});x2.setLineDash([])}
  /* p: Lage auf der Route, 0 = erste Stadt */
  function stelle(p){const i=cl(Math.floor(p),0,seg.length-1),t=cl(p-i,0,1),c=seg[i],q=c.getPoint(t),v=c.getTangent(cl(t,.02,.98));return {q,v}}
  function maleFlugzeug(){const a=stelle(S.pos),am=S.flug;let g=S.d/60*(W<700?1.35:1)/12;
    if(!gl){const p=pj(a.q),e=over.querySelector('.kt-p');if(e){const n=pj(a.q.clone().add(a.v.clone().multiplyScalar(4)));e.style.transform='translate('+(p[0]-17)+'px,'+(p[1]-30)+'px) rotate('+(Math.atan2(n[0]-p[0],-(n[1]-p[1]))*57.3).toFixed(0)+'deg)'}return}
    const h=am?1:.0;plane.position.copy(a.q);plane.position.y+=am?5*g:7.5*g;plane.scale.setScalar(g*1.0);const t=a.q.clone().add(a.v);t.y=a.q.y+a.v.y*.5*h;const l=plane.position.clone().add(new Vector3(a.v.x,a.v.y*.5*h,a.v.z).multiplyScalar(-10));plane.up.set(0,1,0);plane.lookAt(l);if(am){const b=stelle(Math.min(S.pos+.06,seg.length)).v,cr=a.v.x*b.z-a.v.z*b.x;plane.rotateZ(cl(-cr*3.2,-.5,.5))}}
  function male(){dirty=false;if(!bereit)return;UA.value=S.aus;maleFlugzeug();if(!gl){if(!S.flug)flach();return}{o._r.forEach((t,i)=>{const f=S.ziel[i]>=.99&&S.ziel[i+1]>=.99,akt=i===Math.floor(S.pos)&&!f;t.material.uniforms.c.value.copy(fb(f?'#FFB547':akt?'#E6EEFC':'#9FB4D6'));t.material.uniforms.a.value=f?.72:akt?.85:.30;t.material.uniforms.dash.value=f?0:Math.round(seg[i].getLength()/5)});R.render(scene,cam)}}
  function tick(now){raf=0;if(!alive)return;if(!gl){S.on.set(S.ziel);S.aus=S.ausZ}let run=false;const dt=Math.min(120,now-(S.lt||now-16));S.lt=now;for(let i=0;i<24;i++){const d=S.ziel[i]-S.on[i];if(Math.abs(d)>.004){S.on[i]+=Math.sign(d)*Math.min(Math.abs(d),dt/900);run=true}else S.on[i]=S.ziel[i]}
    const da=S.ausZ-S.aus;if(Math.abs(da)>.002){S.aus+=da*Math.min(1,dt/300);run=true}
    if(S.flug){const f=S.flug;if(!f.t0)f.t0=now;const t=cl((now-f.t0)/f.ms,0,1);S.pos=f.a+(f.b-f.a)*E(t);if(f.zoom&&gl){const w=Math.sin(Math.PI*t)*f.zoom,q=stelle(S.pos).q;cam.position.copy(S.basis).lerp(q.clone().add(new Vector3(0,S.d*.32,S.d*.40)),w);const b=S.blick.clone().lerp(q,w);cam.lookAt(b);cam.updateMatrixWorld();orte()}
      if(t>=1){S.flug=null;const cb=f.cb;if(f.zoom){kamera();orte()}if(cb)cb()}run=true}
    if(run||dirty)male();if(run)go();else S.lt=0}
  const go=()=>{if(!raf&&alive)raf=requestAnimationFrame(tick)};
  function setze(sofort){if(sofort){S.on.set(S.ziel);S.aus=S.ausZ}over.querySelectorAll('.kt-m').forEach((b,i)=>{b.classList.toggle('on',S.ziel[i]>=.999);b.classList.toggle('cur',i===S.cur);b.classList.toggle('sel',i===S.sel);const n=S.titel&&S.titel[i];if(n)b.setAttribute('aria-label',n)});dirty=true;if(document.hidden)male();else go()}
  const api={STADT,S,gl,
    /* on: Liste 0..1 je Stadt, wien 0..1, aus 0..1, cur: aktuelle Stadt, pos: Lage des Flugzeugs */
    zeige(z,sofort){if(z.on)z.on.forEach((v,i)=>{S.ziel[i]=v});if(z.wien!=null)S.ziel[22]=z.wien;if(z.aus!=null)S.ausZ=z.aus;if(z.cur!=null)S.cur=z.cur;if(z.sel!==undefined)S.sel=z.sel;if(z.titel)S.titel=z.titel;if(z.pos!=null&&!S.flug)S.pos=z.pos;if(bereit)setze(sofort)},
    licht(i,v){S.ziel[i]=v;if(bereit)setze()},
    fliege(a,b,ms,cb,zoom){S.flug={a,b,ms,cb,zoom:zoom||0};if(bereit)go()},
    male,groesse,ort:i=>pj(ORT[i]),ende(){alive=false;cancelAnimationFrame(raf);ro.disconnect();if(R){R.dispose();R.forceContextLoss&&R.forceContextLoss()}host.replaceChildren()}};
  const ro=new ResizeObserver(()=>{if(bereit)groesse()});ro.observe(host);
  const im=new Image(),hoehe=new Promise((ok,no)=>{im.onload=()=>{const c=document.createElement('canvas');c.width=352;c.height=190;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0);hd=x.getImageData(0,0,352,190).data;ok()};im.onerror=no;im.src=base+'hoehe.png'});
  Promise.all([hoehe,new Promise((ok,no)=>{const f=()=>{const t=atob(window.KARTE_L),u=new Uint8Array(t.length);for(let i=0;i<t.length;i++)u[i]=t.charCodeAt(i);o._l=u.buffer;ok()};if(window.KARTE_L){f();return}const e=document.createElement('script');e.src=base+'lichter.js';e.onload=f;e.onerror=no;document.head.appendChild(e)}),!gl?new Promise((ok,no)=>{const b=new Image();b.onload=()=>{o._b=b;ok()};b.onerror=no;b.src=base+'boden.jpg'}):new TextureLoader().loadAsync(base+'boden.jpg').then(t=>{t.colorSpace='';t.generateMipmaps=true;t.anisotropy=R.capabilities.getMaxAnisotropy();return t})]).then(r=>{if(alive)bau(r[2])}).catch(e=>{console.error('Karte',e)});
  return api}
export {STADT};
