import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--no-sandbox']);n=0
        for h in ('0','1'):
            c=await b.new_context();await c.add_init_script("if(location.protocol!='about:'){localStorage.setItem('mt.hell','%s');localStorage.setItem('maturatrainer.v1',JSON.stringify({gk:{'AG 1.1':1,'AG 2.1':1,'FA 2.2':1,'WS 1.1':1,'AG 3.3':1}}))}"%h)
            g=await c.new_page()
            for w,hh in ((820,1106),(744,1060),(390,780),(1024,694)):
                await g.set_viewport_size({'width':w,'height':hh});await g.goto('http://localhost:8767/index.html');await g.wait_for_timeout(4500);await g.screenshot(path=f'shots/u{n}.png');n+=1
        await b.close()
asyncio.run(main())
