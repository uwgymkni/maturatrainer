import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();c=await b.new_context(viewport={'width':744,'height':1060});g=await c.new_page()
        await g.goto('http://127.0.0.1:8767/grundkompetenzen.html');await g.wait_for_timeout(800)
        print(await g.evaluate('''()=>[...document.querySelectorAll('.top,.top>*,.main a,.hh')].map(e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return [e.className||e.tagName,e.textContent.trim().slice(0,18),Math.round(r.left),Math.round(r.top),Math.round(r.width),Math.round(r.height),s.padding,s.fontSize].join(' | ')}).join('\\n')'''))
        await g.screenshot(path='shots/k744.png',clip={'x':0,'y':0,'width':744,'height':200});await b.close()
asyncio.run(main())
