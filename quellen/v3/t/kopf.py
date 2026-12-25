import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--no-sandbox'])
        for w,h in ((1180,746),(1080,735),(1024,694),(820,1106),(768,954),(744,1060)):
            pg=await b.new_page(viewport={'width':w,'height':h})
            for u in ('index.html','grundkompetenzen.html','probematura.html','allgemeines.html','simulator.html'):
                await pg.goto('http://localhost:8767/'+u);await pg.wait_for_timeout(250);r=await pg.evaluate("[document.querySelector('.top').offsetHeight,document.documentElement.scrollWidth-innerWidth]")
                if r[0]>72 or r[1]>0:print(w,h,u,r)
            await pg.close()
        pg=await b.new_page(viewport={'width':1024,'height':694});await pg.goto('http://localhost:8767/index.html');await pg.evaluate("localStorage.setItem('maturatrainer.v1',JSON.stringify({gk:{'AG 1.1':1,'AG 2.1':1,'AG 3.3':1,'WS 1.1':1}}))");await pg.reload();await pg.wait_for_timeout(3500);await pg.screenshot(path='shots/kl.png');await b.close()
asyncio.run(main())
