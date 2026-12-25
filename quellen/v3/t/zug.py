import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--no-sandbox'])
        for vp in ((1180,820),(820,1180)):
            c=await b.new_context(viewport={'width':vp[0],'height':vp[1]},has_touch=True);pg=await c.new_page();pg.on('pageerror',lambda e:print('ERR',e));U='http://localhost:8766/grundkompetenzen.html'
            await pg.goto(U+'#ag3-3');await pg.wait_for_timeout(800)
            async def pt(x,y):
                return await pg.evaluate("""([x,y])=>{const s=document.querySelector('.scn .fig svg'),T=[...s.querySelectorAll('text')],f=(v,ax)=>{const t=T.find(e=>e.textContent.replace('−','-')===String(v)&&(ax==='x'?Math.abs(e.getBoundingClientRect().y-X0)<14:Math.abs(e.getBoundingClientRect().x-Y0)<14));const r=t.getBoundingClientRect();return ax==='x'?r.x+r.width/2:r.y+r.height/2};const g=n=>T.filter(e=>e.textContent.replace('−','-')===n).map(e=>e.getBoundingClientRect());const x6=g('6'),x_2=g('-2');const xr=x6.sort((a,b)=>b.x-a.x)[0],yr=x6[x6.length-1];const xl=x_2.sort((a,b)=>Math.abs(a.y-xr.y)-Math.abs(b.y-xr.y))[0],yl=x_2.find(r=>r!==xl);const ux=(xr.x+xr.width/2-(xl.x+xl.width/2))/8,uy=((yr.y+yr.height/2)-(yl.y+yl.height/2))/8;const ox=xr.x+xr.width/2-6*ux,oy=yr.y+yr.height/2-6*uy;return [ox+x*ux,oy+y*uy]}""",[x,y])
            a=await pt(1,2);z=await pt(2,4);await pg.mouse.move(*a);await pg.mouse.down();await pg.mouse.move((a[0]+z[0])/2,(a[1]+z[1])/2,steps=5);await pg.mouse.move(*z,steps=6);await pg.wait_for_timeout(150);print(vp,(await pg.inner_text('.auf')).replace('\n',' ')[:160]);await pg.mouse.up()
            await pg.click('.auf [data-n]');await pg.wait_for_timeout(200);print('  dann:',(await pg.inner_text('.auf')).replace('\n',' ')[:140])
            for k in range(6):
                await pg.keyboard.press('ArrowRight');await pg.wait_for_timeout(120)
            print('  Tasten bis:',await pg.evaluate("document.querySelector('.frame').dataset.art"),await pg.evaluate('location.hash'),await pg.inner_text('.body3 h2'))
            await pg.click('.warte button');print('  zurück zu',await pg.evaluate("document.querySelector('.frame').dataset.art"));await c.close()
        # alte Verweise
        pg=await b.new_page(viewport={'width':1180,'height':820});pg.on('pageerror',lambda e:print('ERR',e))
        for h in ('ws1-1-2','an3-3-1-a','an1','plan','t2','quatsch'):
            await pg.goto('about:blank');await pg.goto('http://localhost:8766/grundkompetenzen.html#'+h);await pg.wait_for_timeout(500);print(h,'->',await pg.evaluate("location.hash+' '+(document.querySelector('.frame')?document.querySelector('.frame').dataset.art:document.querySelector('h1').textContent)"))
        await b.close()
asyncio.run(main())
