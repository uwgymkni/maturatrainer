import asyncio
from playwright.async_api import async_playwright
# dunkle Flächen im Beamer-Modus: am fertigen Bild gemessen
async def main():
    from PIL import Image;import numpy as np,io
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--no-sandbox']);pg=await b.new_page(viewport={'width':1280,'height':800});pg.on('pageerror',lambda e:print('ERR',e));U='http://localhost:8767/';await pg.goto(U);await pg.evaluate("localStorage.setItem('mt.beamer','1')");k=await pg.evaluate("Object.keys(localStorage)");await pg.goto(U+'probematura.html');await pg.click('[data-beamer]')
        S=['probematura.html#2026-05-lern-%d'%i for i in range(1,29)]+['probematura.html','probematura.html#ueben','probematura.html#ueben-ag3-3','probematura.html#ueben-t2','allgemeines.html','simulator.html','grundkompetenzen.html','grundkompetenzen.html#ag3-3','grundkompetenzen.html#ag3-3.3','grundkompetenzen.html#ag3-3.4','grundkompetenzen.html#ag2-1.3']
        for i,u in enumerate(S):
            await pg.goto('about:blank');await pg.goto(U+u);await pg.wait_for_timeout(300)
            if not await pg.evaluate("document.documentElement.classList.contains('beamer')"):print('aus',u)
            for t in ('Erklärung','Lösungsweg'):
                q=pg.locator('#app .tools button',has_text=t)
                if await q.count() and await q.first.is_visible():await q.first.click();await pg.wait_for_timeout(250)
            a=np.asarray(Image.open(io.BytesIO(await pg.screenshot(full_page=True))).convert('L'));d=(a<70).mean()
            if d>.06:print(u,'dunkel',round(float(d),3));await pg.screenshot(path=f'shots/dk{i}.png',full_page=True)
        await pg.goto('about:blank');await pg.goto(U+'probematura.html#2026-05-lern-9');await pg.wait_for_timeout(400);await pg.locator('.tools button',has_text='Erklärung').first.click();await pg.wait_for_timeout(300);await pg.screenshot(path='shots/bm0.png',full_page=True);await pg.goto('about:blank');await pg.goto(U+'allgemeines.html');await pg.wait_for_timeout(500);await pg.screenshot(path='shots/bm1.png',full_page=True)
        await b.close()
asyncio.run(main())
