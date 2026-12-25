import asyncio
from playwright.async_api import async_playwright
K="document.documentElement.className+'|'+localStorage.getItem('mt.hell')+'|'+sessionStorage.getItem('mt.hell')+'|'+sessionStorage.getItem('mt.beamer')"
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--no-sandbox'])
        c=await b.new_context(viewport={'width':1180,'height':820});g=await c.new_page();e=[];g.on('pageerror',lambda x:e.append(str(x)));L='http://localhost:8767/'
        await g.goto(L+'index.html');print('Start',await g.evaluate(K))
        await g.click('[data-hell]');print('hell',await g.evaluate(K),await g.get_attribute('[data-hell]','aria-label'))
        await g.goto(L+'grundkompetenzen.html#ag3-3');await g.wait_for_timeout(500);print('Station',await g.evaluate(K))
        await g.click('[data-beamer]');print('Beamer an',await g.evaluate(K));await g.click('[data-beamer]');print('Beamer aus',await g.evaluate(K))
        await g.click('[data-hell]');print('dunkel',await g.evaluate(K));await g.click('[data-beamer]');print('Beamer an',await g.evaluate(K));await g.reload();await g.wait_for_timeout(400);print('neu geladen',await g.evaluate(K));await g.click('[data-hell]');print('im Beamer dunkel',await g.evaluate(K));await g.click('[data-beamer]');print('Beamer aus',await g.evaluate(K))
        g2=await c.new_page();await g2.goto(L+'simulator.html');print('neuer Tab',await g2.evaluate(K));print('Fehler',e);await c.close()
        # echte Landung, Check-in, Größen
        c=await b.new_context(viewport={'width':1180,'height':820});await c.add_init_script("if(location.protocol!='about:')localStorage.setItem('mt.hell','1')");g=await c.new_page();g.on('pageerror',lambda x:e.append(str(x)))
        await g.goto(L+'grundkompetenzen.html#checkin');await g.wait_for_timeout(500);await g.click('[data-ci]');await g.wait_for_timeout(2500);await g.screenshot(path='shots/r0.png')
        await g.evaluate("localStorage.setItem('maturatrainer.v1',JSON.stringify({gk:{'AG 1.1':1,'AG 2.1':1,'FA 2.2':1,'WS 1.1':1,'AG 3.3':1}}))")
        await g.goto(L+'index.html');await g.goto(L+'grundkompetenzen.html#ag3-3.5');await g.wait_for_timeout(4000);await g.screenshot(path='shots/r1.png')
        n=2
        for w,h,u in ((1080,735,'index.html'),(1024,694,'grundkompetenzen.html#ws3-4'),(820,1106,'index.html'),(744,1060,'index.html'),(744,1060,'grundkompetenzen.html#ag3-3'),(390,780,'grundkompetenzen.html#ag3-3'),(390,780,'index.html')):
            await g.set_viewport_size({'width':w,'height':h});await g.goto('about:blank');await g.goto(L+u);await g.wait_for_timeout(2500);await g.screenshot(path=f'shots/r{n}.png');n+=1
        print('Fehler',e)
        for w,h in ((1366,900),(1240,800),(1180,746),(1080,735),(1024,694),(820,1106),(768,954),(744,1060),(390,780)):
            await g.set_viewport_size({'width':w,'height':h})
            for u in ('index.html','grundkompetenzen.html','probematura.html','allgemeines.html','simulator.html'):
                await g.goto(L+u);await g.wait_for_timeout(200);r=await g.evaluate("[document.querySelector('.top').offsetHeight,document.documentElement.scrollWidth-innerWidth]")
                if (r[0]>72 and w>700) or r[1]>0:print(w,u,r)
        await b.close()
asyncio.run(main())
