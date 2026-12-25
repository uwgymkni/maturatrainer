import asyncio,json,sys
from playwright.async_api import async_playwright
SL="ag1 ag2 ag3 ag4 fa1 fa2 fa3 fa4 fa5 fa6 an1 an2 an3 an4 ws1 ws2 ws3 t2".split()
JS="""()=>{const out=[];document.querySelectorAll('.fig svg').forEach(sv=>{const vb=sv.viewBox.baseVal;if(!vb||!vb.width)return;
 const T=[...sv.querySelectorAll('text')].filter(t=>t.textContent.trim()&&getComputedStyle(t).display!=='none'&&+(t.getAttribute('opacity')||1)>0.05);
 const B=T.map(t=>{try{const b=t.getBBox();return {t:t.textContent.trim().slice(0,24),x:b.x,y:b.y,w:b.width,h:b.height}}catch(e){return null}}).filter(Boolean);
 B.forEach(b=>{if(b.x<vb.x-2||b.y<vb.y-2||b.x+b.w>vb.x+vb.width+2||b.y+b.h>vb.y+vb.height+2)out.push('ausserhalb: '+b.t)});
 for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){const a=B[i],c=B[j];const ix=Math.min(a.x+a.w,c.x+c.w)-Math.max(a.x,c.x),iy=Math.min(a.y+a.h,c.y+c.h)-Math.max(a.y,c.y);
  if(ix>2&&iy>2&&ix*iy>0.3*Math.min(a.w*a.h,c.w*c.h))out.push('ueberlappt: '+a.t+' | '+c.t)}});
 return {lay:(document.querySelector('.scn-main')||{}).className||'',n:document.querySelectorAll('.tns a').length,iss:out}}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        res={}
        for vw,vh in ((1180,820),(820,1180)):
            pg=await b.new_page(viewport={'width':vw,'height':vh})
            errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:120]))
            pg.on('console',lambda m:m.type=='error' and errs.append('console: '+m.text[:120]))
            await pg.goto('http://localhost:8765/grundkompetenzen.html');await pg.wait_for_timeout(800)
            for s in SL:
                await pg.evaluate(f"location.hash='{s}'");await pg.wait_for_timeout(700)
                ns=await pg.evaluate("document.querySelectorAll('.sts li').length")
                for n in range(1,ns+1):
                    k=1
                    while True:
                        errs.clear()
                        await pg.evaluate(f"location.hash='{s}-{n}-{k}'");await pg.wait_for_timeout(450)
                        r=await pg.evaluate(JS)
                        key=f"{s}-{n}-{k}"
                        iss=r['iss']+errs
                        if iss:res.setdefault(key,{})[f'{vw}']=sorted(set(iss))[:8]
                        if k>=max(1,r['n']):break
                        k+=1
            await pg.close()
        json.dump(res,open('/tmp/sweep.json','w'),ensure_ascii=False,indent=1)
        print(len(res))
        await b.close()
asyncio.run(main())
