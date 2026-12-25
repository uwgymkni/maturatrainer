# die feinen Aufträge gezielt lösen (echte Maus / genaue Reglerwerte)
import asyncio,sys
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
        async def ok(n):
            await pg.wait_for_timeout(150);c=await pg.locator('.auf').get_attribute('class');print(n,'OK' if ' ok' in c or 'done' in c else 'NICHT '+c+' '+(await pg.locator('.auf').inner_text())[:200].replace('\n',' '))
        async def rng(i,v):
            await pg.evaluate("""([i,v])=>{const a=document.querySelectorAll('.scn .ctlw input[type=range]')[i];a.value=v;a.dispatchEvent(new Event('input',{bubbles:true}));a.dispatchEvent(new Event('change',{bubbles:true}))}""",[i,v])
        async def tap(t):await pg.locator('.scn .ctlw button',has_text=t).first.click()
        await go('ag2-1-1',1)
        await tap('Rückgängig');await tap('Rückgängig');await tap('−30');await tap('−30');await ok('ag2-1-1/2')
        await go('ag2-5-1',1);await rng(0,-10);await rng(1,-6);await ok('ag2-5-1/2')
        await go('an3-3-1',1);await pg.locator('.scn .ctlw button').nth(1).click()
        for x in range(0,41):
            s=pg.locator('.scn .fig svg').first;r=await s.bounding_box()
            await pg.mouse.move(r['x']+r['width']*x/40,r['y']+r['height']*.4)
            if x==0:await pg.mouse.down()
            if ' ok' in (await pg.locator('.auf').get_attribute('class')):break
        await pg.mouse.up();await ok('an3-3-1/2')
        for k,i in (('ws3-3-1',1),('ws3-4-1',1),('ag4-2-1',0),('an1-3-1',2),('ag3-2-1',0),('ag3-3-1',0),('an1-1-1',0),('an3-1-1',0),('ws1-1-1',1)):
            await go(k,i);print(k,await pg.evaluate("""()=>[...document.querySelectorAll('.scn .ctlw input[type=range]')].map(a=>[a.closest('label')?.innerText,a.min,a.max,a.step,a.value].join('|')).join(' ; ')+' || '+[...document.querySelectorAll('.scn .ctlw button')].map(a=>a.innerText).join(', ')+' || '+(document.querySelector('.auf').innerText)"""))
        await b.close()
asyncio.run(main())
