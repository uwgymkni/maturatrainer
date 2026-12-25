import asyncio
exec(open('/tmp/ziel2.py').read().split("        ok=lambda")[0]+'''
        ok=lambda:pg.evaluate("()=>/ ok|done/.test(document.querySelector('.auf').className)")
        tap=lambda t:pg.locator('.scn .ctlw button',has_text=t).first.click()
        await go('ag2-1-1',2);await tap('Rückgängig');await tap('Rückgängig');await tap('+20');await tap('−30');print('ag2-1-1/3',await ok())
        await go('ws1-1-1',3);await tap('q₃');await pg.wait_for_timeout(1500);print(await pg.locator('.auf').inner_text())
        await go('ws1-1-1',3);await tap('Geordnet');await pg.wait_for_timeout(1500)
        P=await pg.evaluate("()=>[...document.querySelectorAll('.scn .fig svg [data-i],.scn .fig svg g')].map(e=>{const r=e.getBoundingClientRect();return [e.textContent,r.x+r.width/2,r.y+r.height/2,r.width]}).filter(z=>z[3]>5&&z[3]<40)")
        P.sort(key=lambda z:z[1])
        for a in (14,15):
            await pg.mouse.click(P[a][1],P[a][2]);await pg.wait_for_timeout(200)
        print('ws1-1-1/4',await ok(),await pg.locator('.auf').inner_text())
        import math
        for i,w in ((2,None),):
            await go('ag4-2-1',i);print(await pg.locator('.auf').inner_text())
            if i==1:await tap('gleicher Cosinus');await pg.wait_for_timeout(300)
            s=await pg.evaluate("()=>{let b=null;document.querySelectorAll('.scn .fig svg circle').forEach(c=>{const r=c.getBoundingClientRect();if(!b||r.width>b[2])b=[r.x+r.width/2,r.y+r.height/2,r.width]});return b}")
            r=s[2]/2;dn=False;hit=None;
            for d in range(50,300):
                await pg.mouse.move(s[0]+r*math.cos(math.radians(d)),s[1]-r*math.sin(math.radians(d)))
                if not dn:await pg.mouse.down();dn=True
                if await ok():hit=d;break
            await pg.mouse.up();print('ag4-2-1/',i+1,await ok(),hit)
        await b.close()
asyncio.run(main())
''')
