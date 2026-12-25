import asyncio,sys
from playwright.async_api import async_playwright
W,H=(int(x) for x in (sys.argv[1] if len(sys.argv)>1 else '1180x820').split('x'));pre=sys.argv[2] if len(sys.argv)>2 else 'q'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--no-sandbox']);pg=await b.new_page(viewport={'width':W,'height':H})
        pg.on('pageerror',lambda e:print('ERR',e));U='http://localhost:8767/simulator.html'
        q=lambda:pg.evaluate("document.querySelector('.auf').innerText.replace(/\\n+/g,' | ').slice(0,230)")
        async def go(id):
            await pg.goto('about:blank');await pg.goto(U+'#'+id);await pg.wait_for_timeout(700)
        nx=lambda:pg.click('.auf [data-n]')
        async def box():return await pg.locator('.fig canvas').bounding_box()
        async def drag(a,bb,steps=8):
            await pg.mouse.move(*a);await pg.mouse.down();await pg.mouse.move(*bb,steps=steps);await pg.mouse.up()
        await go('knueppel');B=await box();kx=B['x']+14+(106 if B['width']>=620 else 78)/2;ky=lambda v:B['y']+B['height']/2-(B['height']/2-56)*v/2
        async def fliege(v0,prog,shot=None):
            await pg.mouse.move(kx,ky(0));await pg.mouse.down();await pg.mouse.move(kx,ky(v0),steps=3);await pg.mouse.up();await pg.locator('.ctlw button').first.click()
            await pg.mouse.move(kx,ky(v0));await pg.mouse.down();t0=asyncio.get_event_loop().time()
            while True:
                t=asyncio.get_event_loop().time()-t0
                if t>12.2:break
                v=prog(t);v=(1.2 if t<4 else max(-1.2,min(1.2,.5*(3-await pg.evaluate('SIM.akt.S.hh.at(-1)'))))) if v is None else v
                await pg.mouse.move(kx,ky(v));await pg.wait_for_timeout(60)
                if shot and t>7:await pg.screenshot(path=shot);shot=None
            await pg.mouse.up();await pg.wait_for_timeout(700);print('  ',await q())
        import math
        print('knueppel');await fliege(1.5,lambda t:1.5-3*t/12,'shots/%s0.png'%pre);await pg.screenshot(path='shots/%s1.png'%pre);await nx();await pg.wait_for_timeout(200)
        await fliege(2,lambda t:2-1.7*t/12);await nx();await pg.wait_for_timeout(200)
        await fliege(0,lambda t:1.6*math.sin(math.pi*t/12));await pg.screenshot(path='shots/%s2.png'%pre);await nx();await pg.wait_for_timeout(200)
        await fliege(1.4,lambda t:None);await pg.screenshot(path='shots/%s3.png'%pre);await nx();await pg.wait_for_timeout(300);print('  ',await q())
        print('wind');await go('wind');B=await box();e=min((B['width']-60)/13,(B['height']-60)/8);x0=(B['width']-e*13)/2+8;y0=(B['height']+e*8)/2-6;X=lambda x,y:(B['x']+x0+x*e,B['y']+y0-y*e)
        await drag(X(3,3),X(5,3));await pg.locator('.ctlw button').first.click();await pg.wait_for_timeout(3400);print('  ',await q())
        await nx();await pg.wait_for_timeout(200);await drag(X(5,3),X(4,4));await pg.locator('.ctlw button').first.click();await pg.wait_for_timeout(1900);await pg.screenshot(path='shots/%s4.png'%pre);await pg.wait_for_timeout(1700);print('  ',await q())
        await nx();await pg.wait_for_timeout(200);await drag(X(4,4),X(5,3));print('  ',await q());await nx();await pg.wait_for_timeout(200);await drag(X(8,4),X(5,4));await pg.wait_for_timeout(200);await pg.screenshot(path='shots/%s5.png'%pre);print('  ',await q())
        print('tank');await go('tank')
        setr=lambda v:pg.evaluate("v=>{const i=document.querySelector('.ctlw input');i.value=v;i.dispatchEvent(new Event('input'))}",v)
        fl=lambda:pg.locator('.ctlw .ctl button').first.click()
        await setr(3000);await fl();await pg.wait_for_timeout(5600);print('  ',await q());await setr(4200);await fl();await pg.wait_for_timeout(5700);print('  ',await q());await pg.screenshot(path='shots/%s6.png'%pre)
        await nx();await setr(3400);await fl();await pg.wait_for_timeout(5700);print('  ',await q());await nx();await pg.wait_for_timeout(200)
        B=await box();xx=lambda q:B['x']+58+(B['width']-104)*q/90;y=B['y']+B['height']-44;await drag((xx(45),y),(xx(30),y));print('  ',await q());await pg.screenshot(path='shots/%s7.png'%pre);await nx();await pg.click('[data-w="1"]');print('  ',await q());await pg.click('[data-w="0"]');print('  ',await q())
        print('chips');await go('chips');B=await box();A=lambda h:B['y']+B['height']-58-(B['height']-128)*h/12;cx=B['x']+B['width']*.15
        await drag((cx,A(0)),(cx,A(5.4)));print('  ',await q());await nx();await drag((cx,A(5.4)),(cx,A(10.8)));print('  ',await q());await pg.screenshot(path='shots/%s8.png'%pre);await nx();await pg.click('[data-w="0"]');print('  ',await q());await nx();await drag((cx,A(10.8)),(cx,A(3.8)));print('  ',await q());await drag((cx,A(3.8)),(cx,A(11.9)));await pg.screenshot(path='shots/%s9.png'%pre)
        print('voll');await go('voll');await pg.click('[data-w="0"]');print('  ',await q());await nx();await setr(111);t=pg.locator('.ctlw .ctl button');await t.nth(1).click();await pg.wait_for_timeout(2600);print('  ',await q());await t.nth(0).click();await pg.wait_for_timeout(1300);await pg.screenshot(path='shots/%s10.png'%pre)
        await nx()
        for n in (108,105,106):
            await setr(n);await t.nth(1).click();await pg.wait_for_timeout(2600);print('  ',n,await q())
        await pg.screenshot(path='shots/%s11.png'%pre);await nx();await pg.click('[data-w="1"]');print('  ',await q());await pg.click('[data-w="0"]');print('  ',await q())
        await b.close()
asyncio.run(main())
