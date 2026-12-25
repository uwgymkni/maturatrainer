import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--no-sandbox']);pg=await b.new_page(viewport={'width':1180,'height':820})
        pg.on('pageerror',lambda e:print('ERR',e));U='http://localhost:8766/grundkompetenzen.html'
        await pg.goto(U);await pg.evaluate("localStorage.setItem('maturatrainer.v1',JSON.stringify({gk:{'AG 1.1':1,'AG 2.1':1,'FA 2.2':1,'WS 1.1':1,'WS 1.3':1}}))")
        await pg.goto('about:blank');await pg.goto(U+'#ag3-3.4');await pg.wait_for_timeout(900)
        await pg.fill('.check input','3,74');await pg.click('[data-a="chk"]');await pg.wait_for_timeout(300);await pg.screenshot(path='shots/f0.png')
        await pg.click('[data-vor]');await pg.wait_for_timeout(2600);await pg.screenshot(path='shots/f1.png');await pg.wait_for_timeout(4200);await pg.screenshot(path='shots/f2.png')
        await pg.goto('about:blank');await pg.goto(U+'#checkin');await pg.wait_for_timeout(600);await pg.screenshot(path='shots/f3.png');await pg.click('[data-ci]');await pg.wait_for_timeout(4000);await pg.screenshot(path='shots/f4.png')
        await pg.click('[data-wn]');await pg.wait_for_timeout(1200);await pg.screenshot(path='shots/f5.png')
        print(await pg.evaluate("localStorage.getItem('maturatrainer.v1')"))
        await b.close()
asyncio.run(main())
