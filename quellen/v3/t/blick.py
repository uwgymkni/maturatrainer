import asyncio,sys
from playwright.async_api import async_playwright
W,H=(int(x) for x in sys.argv[1].split('x'));pre=sys.argv[2]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--no-sandbox']);pg=await b.new_page(viewport={'width':W,'height':H});U='http://localhost:8767/grundkompetenzen.html'
        for i,s in enumerate(sys.argv[3:]):
            await pg.goto('about:blank');await pg.goto(U+'#'+s);await pg.wait_for_timeout(700);await pg.screenshot(path=f'shots/{pre}{i}.png')
        await b.close()
asyncio.run(main())
