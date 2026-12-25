import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':1180,'height':820},reduced_motion='reduce')
        pg.on('pageerror',lambda e:print('FEHLER',e))
        async def go(k,i):
            await pg.goto('about:blank');await pg.goto('http://localhost:8765/grundkompetenzen.html#'+k);await pg.wait_for_timeout(700)
            await pg.evaluate("""([k,i])=>{const T=k.split('-');const s=GKDATA[T[0]].stations[T[1]-1].blocks.filter(b=>b.t==='widget'&&!b.heft)[T[2]-1];CORE.data.au[T[0]+':'+s.id]=i;CORE.save(CORE.data)}""",[k,i])
            await pg.reload();await pg.wait_for_timeout(900)
            t=pg.locator('.auf [data-tp]')
            if await t.count():await t.first.click()
        ok=lambda:pg.evaluate("()=>/ ok|done/.test(document.querySelector('.auf').className)")
        async def sweep(k,i,pre=None,nx=44,ny=26):
            await go(k,i)
            if pre is not None:await pg.locator('.scn .ctlw button').nth(pre).click();await pg.wait_for_timeout(200)
            H=await pg.evaluate("""()=>{const o=[];document.querySelectorAll('.scn .fig svg circle,.scn .fig svg rect,.scn .fig svg').forEach(c=>{const r=c.getBoundingClientRect();if(r.width>5)o.push([r.x+r.width/2,r.y+Math.min(r.height/2,12)])});return o.slice(-4).reverse()}""")
            s=await pg.locator('.scn .fig svg').first.bounding_box()
            for h in H:
                await pg.mouse.move(*h);await pg.mouse.down()
                for a in range(ny+1):
                    for c in range(nx+1):
                        await pg.mouse.move(s['x']+s['width']*(c if a%2==0 else nx-c)/nx,s['y']+s['height']*a/ny)
                    if await ok():break
                await pg.mouse.up()
                if await ok():print(k,i+1,'OK');return
                H2=H
            print(k,i+1,'NICHT',len(H))
        await sweep('an1-1-1',0);await sweep('an3-1-1',0,None,150,1);await sweep('an3-3-1',1,1,300,1);await sweep('ag4-2-1',0,None,30,20)
        async def rng(i,v):
            await pg.evaluate("""([i,v])=>{const a=document.querySelectorAll('.scn .ctlw input[type=range]')[i];a.value=v;a.dispatchEvent(new Event('input',{bubbles:true}));a.dispatchEvent(new Event('change',{bubbles:true}))}""",[i,v])
        await go('ws3-4-1',1);await rng(0,500);await rng(1,4);print('ws3-4 σ=4 μ=500',await ok(), await pg.locator('.auf').inner_text())
        await go('ws3-3-1',1);await pg.locator('.scn .ctlw button',has_text='Geraten').click();await pg.wait_for_timeout(200)
        print(await pg.evaluate("()=>[...document.querySelectorAll('.scn .ctlw input[type=range]')].map(a=>[a.closest('label')?.innerText,a.min,a.max,a.value].join('|'))"));
        for i in range(4):
            pass
        n=await pg.locator('.scn .ctlw input[type=range]').count();await rng(n-2,0);await rng(n-1,5);print('ws3-3',await ok())
        await go('an1-3-1',2);print(await pg.evaluate("()=>document.querySelector('.scn .sent')?.innerHTML||document.querySelector('.scn .ctlw').innerHTML.slice(0,1500)"))
        await go('ws1-1-1',1);
        for t in ('Geordnet','Median'):
            await pg.locator('.scn .ctlw button',has_text=t).first.click();await pg.wait_for_timeout(900)
            print(t,await pg.locator('.auf').inner_text(),await pg.evaluate("()=>document.querySelector('.scn .fig svg').innerHTML.slice(0,700)"))
        await b.close()
asyncio.run(main())
