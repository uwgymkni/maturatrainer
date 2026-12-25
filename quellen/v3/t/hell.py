import asyncio,sys
from playwright.async_api import async_playwright
async def main():
    U=['index.html','index.html','grundkompetenzen.html','grundkompetenzen.html#ag3-3','grundkompetenzen.html#ag4-1','grundkompetenzen.html#ag3-3.1','grundkompetenzen.html#ag3-3.4','grundkompetenzen.html#ag3-3.5','grundkompetenzen.html#checkin','simulator.html','simulator.html#knueppel','simulator.html#voll','simulator.html#chips','probematura.html','probematura.html#ueben','probematura.html#2026-05-lern','allgemeines.html','grundkompetenzen.html#plan']
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--no-sandbox']);c=await b.new_context(viewport={'width':1180,'height':820});await c.add_init_script("localStorage.setItem('mt.hell','1')")
        for i,u in enumerate(U):
            g=await c.new_page();e=[];g.on('pageerror',lambda x:e.append(str(x)))
            await g.goto('http://localhost:8767/'+u);await g.wait_for_timeout(2500)
            if i==1:await g.evaluate("scrollTo(0,760)");await g.wait_for_timeout(400)
            await g.screenshot(path=f'shots/q{i}.png')
            if e:print(u,e)
            await g.close()
        await b.close()
asyncio.run(main())
