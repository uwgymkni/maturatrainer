import asyncio
exec(open('/tmp/ziel2.py').read().split("        ok=lambda")[0].replace("async def main():","async def main():",1)+'''
        ok=lambda:pg.evaluate("()=>/ ok|done/.test(document.querySelector('.auf').className)")
        await go('an1-1-1',0);s=await pg.locator('.scn .fig svg').first.bounding_box()
        for y in range(40,90):
            await pg.mouse.move(s['x']+s['width']*.72,s['y']+s['height']*.5)
            if y==40:await pg.mouse.down()
            await pg.mouse.move(s['x']+s['width']*.72,s['y']+s['height']*y/160)
            if await ok():break
        await pg.mouse.up();print('an1-1-1',await ok(),y)
        await go('an1-3-1',2);await pg.locator('.scn [data-k=ri]').click();print('an1-3-1/3',await ok(),await pg.locator('.auf').inner_text())
        await go('ws1-1-1',1);await pg.locator('.scn .ctlw button',has_text='Geordnet').first.click();await pg.wait_for_timeout(1500)
        P=await pg.evaluate("()=>[...document.querySelectorAll('.scn .fig svg [data-i],.scn .fig svg g')].map(e=>{const r=e.getBoundingClientRect();return [e.textContent,r.x+r.width/2,r.y+r.height/2,r.width]}).filter(z=>z[3]>5&&z[3]<40)")
        P.sort(key=lambda z:z[1]);print(len(P),[z[0] for z in P])
        for a in (9,10):
            await pg.mouse.click(P[a][1],P[a][2]);await pg.wait_for_timeout(200)
        print('ws1',await ok(),await pg.locator('.auf').inner_text())
        await b.close()
asyncio.run(main())
''')
