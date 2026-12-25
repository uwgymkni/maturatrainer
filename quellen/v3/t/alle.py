import asyncio,sys,json
from playwright.async_api import async_playwright
W,H=(int(x) for x in sys.argv[1].split('x'))
JS="""()=>{const q=s=>document.querySelector(s),b=q('.body3'),lk=q('.lk'),sv=q('.scn .fig svg'),o={art:q('.frame').dataset.art,n:document.querySelectorAll('.strecke button').length,über:b.scrollHeight-b.clientHeight,quer:Math.max(document.documentElement.scrollWidth-innerWidth,b.scrollWidth-b.clientWidth)};
 if(o.art==='bild'){o.cls=q('.scn-main').className.replace('scn-main side v3','').trim();{const c=q('.ctlw'),m=q('.scn-main');o.lk=Math.max(c.scrollHeight-c.clientHeight,m.scrollHeight-m.clientHeight)};const f=q('.scn .fig').getBoundingClientRect();if(sv){const r=sv.viewBox.baseVal,k=Math.min(f.width/r.width,f.height/r.height);o.fw=Math.round(r.width*k);o.fh=Math.round(r.height*k);let min=99;sv.querySelectorAll('text').forEach(t=>{if(t.hasAttribute('transform'))return;const g=parseFloat(t.getAttribute('font-size')||getComputedStyle(t).fontSize)*k;if(g<min&&t.textContent.trim())min=g});o.txt=+min.toFixed(1)}else o.fw=0;const c=[...document.querySelectorAll('.ctlw *')].some(e=>e.scrollWidth>e.clientWidth+4&&e.clientWidth>0&&getComputedStyle(e).display!=='inline');if(c)o.ctlcut=1;const m=q('.scn-main').getBoundingClientRect(),cw=q('.ctlw').getBoundingClientRect();if(cw.bottom>m.bottom+3)o.ctlraus=Math.round(cw.bottom-m.bottom)}
 return o}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--no-sandbox']);pg=await b.new_page(viewport={'width':W,'height':H});err=[]
        pg.on('pageerror',lambda e:err.append(str(e)[:160]));pg.on('console',lambda m:m.type=='error' and err.append('C '+m.text[:160]))
        U='http://localhost:8767/grundkompetenzen.html';await pg.goto(U);await pg.wait_for_timeout(500)
        L=await pg.evaluate("MT2.all().map(x=>[x.gk,x.s+'-'+x.i])");R=[]
        for gk,s in L:
            await pg.goto('about:blank');await pg.goto(U+'#'+s);await pg.wait_for_timeout(420);n=await pg.evaluate("document.querySelectorAll('.strecke button').length")
            for i in range(n-1):
                if i:await pg.click('.strecke [data-p="%d"]'%i);await pg.wait_for_timeout(130)
                
                if await pg.locator('.auf.ask').count() and sys.argv[2:]==['tipp']:
                    await pg.locator('.auf [data-tp]').first.click();await pg.wait_for_timeout(120)
                o=await pg.evaluate(JS);o['s']=s+'.'+str(i);R.append(o)
            if err:print(s,err);err.clear()
        json.dump(R,open('t/alle_%d.json'%W,'w'))
        B=[r for r in R if r['art']=='bild'];print(len(R),'Seiten',len(B),'Abbildungen')
        print('quer',[r['s'] for r in R if r['quer']>1]);print('ctlraus',[(r['s'],r['ctlraus']) for r in B if r.get('ctlraus')]);print('ctlcut',[r['s'] for r in B if r.get('ctlcut')])
        print('lk scroll',[(r['s'],r['lk']) for r in B if r.get('lk',0)>4]);print('bild über',[(r['s'],r['über']) for r in B if r['über']>4]);print('klein',[(r['s'],r['fw'],r['fh']) for r in B if r.get('fw',0) and r['fw']*r['fh']<140000]);print('ohne svg',[r['s'] for r in B if not r.get('fw')]);print('schrift',[(r['s'],r['txt']) for r in B if r.get('txt',99)<11.5])
        import statistics as st
        print('Anteil Bild',round(st.median([r['fw']*r['fh']/(W*H) for r in B if r.get('fw')]),3));print('Blatt scrollt',[(r['s'],r['art'],r['über']) for r in R if r['art']!='bild' and r['über']>4])
        await b.close()
asyncio.run(main())
