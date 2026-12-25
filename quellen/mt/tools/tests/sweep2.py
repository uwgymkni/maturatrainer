import asyncio,json
from playwright.async_api import async_playwright
T="2021-05 2021-09 2022-01 2022-05 2022-09 2023-01 2023-05 2023-09 2024-01 2024-05 2024-09 2025-01 2025-05 2025-09 2026-01 2026-05 2026-09 mix".split()
JS="""()=>{const out=[];document.querySelectorAll('#app svg').forEach(sv=>{const vb=sv.viewBox&&sv.viewBox.baseVal;if(!vb||vb.width<120)return;
 const B=[...sv.querySelectorAll('text')].filter(t=>t.textContent.trim()&&t.getClientRects().length).map(t=>{const b=t.getBBox();return {t:t.textContent.trim().slice(0,20),x:b.x,y:b.y,w:b.width,h:b.height}});
 for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){const a=B[i],c=B[j];const ix=Math.min(a.x+a.w,c.x+c.w)-Math.max(a.x,c.x),iy=Math.min(a.y+a.h,c.y+c.h)-Math.max(a.y,c.y);
  if(ix>2&&iy>2&&ix*iy>0.3*Math.min(a.w*a.h,c.w*c.h))out.push('ueberlappt: '+a.t+' | '+c.t)}});return out}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':1180,'height':820})
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:140]));pg.on('console',lambda m:m.type=='error' and errs.append('console: '+m.text[:140]))
        await pg.goto('http://localhost:8765/probematura.html');await pg.wait_for_timeout(1000)
        res={};cnt=0
        for t in T:
            for n in range(1,29):
                errs.clear();await pg.evaluate(f"location.hash='{t}-lern-{n}'");await pg.wait_for_timeout(500 if n>1 else 1500)
                iss=await pg.evaluate(JS)
                if iss or errs:res[f'{t}-{n}']=sorted(set(iss+errs))[:6]
                cnt+=1
        for h in ('ueben','allgemeines'):
            errs.clear()
            if h=='ueben':await pg.evaluate("location.hash='ueben'");await pg.wait_for_timeout(1500)
            else:await pg.goto('http://localhost:8765/allgemeines.html');await pg.wait_for_timeout(1500)
            if errs:res[h]=errs[:6]
        json.dump(res,open('/tmp/sweep2.json','w'),ensure_ascii=False,indent=1);print(cnt,len(res))
        await b.close()
asyncio.run(main())
