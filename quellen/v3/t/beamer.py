import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--no-sandbox']);pg=await b.new_page(viewport={'width':1280,'height':800});pg.on('pageerror',lambda e:print('ERR',e));U='http://localhost:8767/'
        for i,u in enumerate(['grundkompetenzen.html#ag3-3','simulator.html#knueppel','grundkompetenzen.html#ag3-3.4','probematura.html#2026-05-lern']):
            await pg.goto('about:blank');await pg.goto(U+u);await pg.wait_for_timeout(900)
            if not await pg.evaluate("document.documentElement.classList.contains('beamer')"):await pg.click('[data-beamer]')
            await pg.wait_for_timeout(500);await pg.screenshot(path=f'shots/bm{i}.png')
        # Stand aus Version 2 im selben Browser
        d='{"gk":{"AG 1.1":true,"AN 1.1":true,"WS 1.3":true},"gz":{"AN 1.1":{"s":1,"d":1}},"sd":{},"ca":{},"wv":{},"ue":{"res":{}},"v2":{"last":"an1-1"},"au":{},"pm":{"2026-05":{"points":21.5,"ts":5}},"plan":{"ziel":"2027-05-10"}}'
        await pg.evaluate("d=>localStorage.setItem('maturatrainer.v1',d)",d);await pg.goto('about:blank');await pg.goto(U+'index.html');await pg.wait_for_timeout(2500);print((await pg.inner_text('.dock')).replace('\n',' | '));print(await pg.get_attribute('#hoehe','aria-label'))
        await b.close()
asyncio.run(main())
