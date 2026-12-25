import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':1180,'height':820});pg.on('pageerror',lambda e:print('ERR',e));U='http://localhost:8766/probematura.html'
        async def s(n,full=False):await pg.wait_for_timeout(500);await pg.screenshot(path=f'shots/r{n}.png',full_page=full)
        await pg.goto(U+'#2026-05-ernst');await pg.wait_for_timeout(700)
        t=pg.locator('#app button',has_text='tart')
        print('ernst Knöpfe',[await x.inner_text() for x in await pg.locator('#app button').all()][:8]);await s(0)
        await pg.goto('about:blank');await pg.goto(U+'#2026-05-lern-9');await pg.wait_for_timeout(700)
        print('9:',[await x.inner_text() for x in await pg.locator('.tools button').all()]);await pg.locator('.tools button').last.click();await s(1)
        await pg.goto('about:blank');await pg.goto(U+'#2026-05-lern-25');await pg.wait_for_timeout(700);await pg.locator('.tools button',has_text='Lösungsweg').first.click();await pg.wait_for_timeout(900);await pg.locator('#walk_25a1,[id^=walk]').first.scroll_into_view_if_needed();await pg.mouse.wheel(0,500);await s(2)
        await pg.goto('about:blank');await pg.goto(U+'#ueben-ag3-3');await pg.wait_for_timeout(700)
        await pg.locator('#app button',has_text='Nächste Hilfe').first.click();await s(3)
        await pg.goto('about:blank');await pg.goto(U+'#ueben-t2');await s(4)
        await pg.goto('about:blank');await pg.goto('http://localhost:8766/allgemeines.html');await pg.wait_for_timeout(500);await pg.mouse.wheel(0,700);await s(5)
        await b.close()
asyncio.run(main())
