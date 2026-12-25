import asyncio,json,time
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--no-sandbox'])
        for nm,js,vp in (('ogl',"HTMLCanvasElement.prototype.getContext=(g=>function(t,...a){return /webgl/.test(t)?null:g.call(this,t,...a)})(HTMLCanvasElement.prototype.getContext)",(1180,820)),('hoch','',(820,1180))):
            pg=await b.new_page(viewport={'width':vp[0],'height':vp[1]});pg.on('pageerror',lambda e:print('ERR',e));pg.on('console',lambda m:m.type=='error' and print('CON',m.text[:200]))
            if js:await pg.add_init_script(js)
            await pg.goto('http://localhost:8766/index.html');await pg.evaluate("localStorage.setItem('maturatrainer.v1',JSON.stringify({gk:{'AG 1.1':1,'AG 2.1':1,'FA 2.2':1,'WS 1.1':1,'WS 1.3':1}}))");await pg.reload();await pg.wait_for_timeout(3500);await pg.screenshot(path=f'shots/{nm}.png')
        await b.close()
asyncio.run(main())
