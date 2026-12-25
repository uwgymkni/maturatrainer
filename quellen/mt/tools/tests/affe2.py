import asyncio,json,sys
from playwright.async_api import async_playwright
K=['ag2-1-1@2','ag3-2-1@1','ag3-3-1@1','ag4-2-1@1','an1-1-1@1','ws1-1-1@2','ws3-3-1@2','ws3-4-1@2','ws2-4-1@0']
JS=r"""async(sek)=>{const S=ms=>new Promise(r=>setTimeout(r,ms)),R=n=>Math.floor(Math.random()*n);Element.prototype.setPointerCapture=()=>{};Element.prototype.releasePointerCapture=()=>{};
 const box=document.querySelector('.auf');if(!box)return ['kein Auftrag'];const sc=document.querySelector('.scn');const out=[];
 const r0=box.querySelector('[data-r]');if(r0){r0.click();await S(30)}
 let st=+(box.querySelector('.dots').querySelectorAll('.on').length),t0=performance.now(),q='',tr=0;
 const ev=(el,t,x,y)=>el.dispatchEvent(new PointerEvent(t,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:1,buttons:t==='pointerup'?0:1,button:0,isPrimary:true}));
 while(true){
  if(box.className.includes('done'))break;
  if(performance.now()-t0>sek*1000){out.push('NICHT '+(st+1)+': '+box.querySelector('.auf-q').textContent);break}
  const tp=box.querySelectorAll('[data-tp]');if(tp.length){tp[0].click();await S(5);continue}
  const n=box.querySelector('[data-n]');if(n){n.click();st++;t0=performance.now();tr=0;await S(30);continue}
  tr++;
  const B=[...sc.querySelectorAll('.ctlw button,.fig button,.ctlw [data-w],.fig [data-k]')].filter(b=>!b.disabled&&b.getClientRects().length&&!b.closest('.auf'));
  const A=[...sc.querySelectorAll('.ctlw input[type=range],.fig input[type=range]')].filter(b=>b.getClientRects().length);
  const F=[...sc.querySelectorAll('.fig svg')].filter(s=>s.getClientRects().length);
  const w=R(10);
  if(A.length&&w<5){const a=A[R(A.length)],mi=+a.min,ma=+a.max,s=+a.step||1,k=Math.round((ma-mi)/s);a.value=mi+s*R(k+1);a.dispatchEvent(new Event('input',{bubbles:true}));a.dispatchEvent(new Event('change',{bubbles:true}))}
  else if(B.length&&w<8){B[R(B.length)].click()}
  else if(F.length){const f=F[R(F.length)],H=[...f.querySelectorAll('circle,[data-h],[data-i],[data-k],g[class],rect,.hit')],h=H.length&&R(4)?H[R(H.length)]:f,r=h.getBoundingClientRect(),g=f.getBoundingClientRect();
    const x0=r.left+r.width/2,y0=r.top+r.height/2,x1=g.left+Math.random()*g.width,y1=g.top+Math.random()*g.height;
    ev(h,'pointerdown',x0,y0);h.dispatchEvent(new MouseEvent('click',{bubbles:true,clientX:x0,clientY:y0}));
    const z=R(3)?[[x1,y1]]:[[(x0+x1)/2,(y0+y1)/2],[x1,y1]];for(const p of z){ev(h.isConnected?h:f,'pointermove',...p);ev(f,'pointermove',...p)}ev(f,'pointerup',x1,y1);ev(window,'pointerup',x1,y1)}
  await S(tr%6===0?20:0)}
 return out}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();sem=asyncio.Semaphore(2);bad=[]
        async def one(k):
            async with sem:
                c=await b.new_context(viewport={'width':1180,'height':820},reduced_motion='reduce');pg=await c.new_page();er=[]
                pg.on('pageerror',lambda e:er.append(str(e)[:160]))
                k,i=k.split('@');await pg.goto('http://localhost:8765/grundkompetenzen.html#'+k);await pg.wait_for_timeout(900)
                await pg.evaluate("""([k,i])=>{const T=k.split('-');const s=GKDATA[T[0]].stations[T[1]-1].blocks.filter(b=>b.t==='widget'&&!b.heft)[T[2]-1];CORE.data.au[T[0]+':'+s.id]=+i;CORE.save(CORE.data)}""",[k,i]);await pg.reload();await pg.wait_for_timeout(900)
                try:r=await pg.evaluate(JS,45)
                except Exception as e:r=['Abbruch '+str(e)[:120]]
                print(k,r,er[:3],flush=True)
                await c.close()
        await asyncio.gather(*[one(k) for k in K]);await b.close();print('fertig',len(K))
asyncio.run(main())
