import asyncio,json
from playwright.async_api import async_playwright
K=json.load(open('/tmp/keys.json'))
async def wisch(cd,pg,x,y,d=350):
    await cd.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':x,'y':y}]})
    for i in range(1,13):
        await cd.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':x,'y':y-d*i/12}]});await pg.wait_for_timeout(12)
    await cd.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]});await pg.wait_for_timeout(200);return await pg.evaluate('scrollY')
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();c=await b.new_context(viewport={'width':820,'height':1180},has_touch=True,is_mobile=True);pg=await c.new_page();cd=await c.new_cdp_session(pg);R={}
        for k in K:
            await pg.goto('about:blank');await pg.goto('http://localhost:8765/grundkompetenzen.html#'+k);await pg.wait_for_timeout(450)
            r=await pg.evaluate("""()=>{scrollTo(0,0);const s=[...document.querySelectorAll('.scn .fig svg')].filter(s=>s.getClientRects().length).sort((a,b)=>b.getBoundingClientRect().height-a.getBoundingClientRect().height)[0];if(!s)return null;const q=s.getBoundingClientRect(),f=document.querySelector('.scn .fig');const h=(document.querySelector('.scn h2')||document.querySelector('.scn')).getBoundingClientRect();return [q.x+q.width*.33,q.y+q.height*.85,!!(s.onpointerdown||f.onpointerdown||s.onpointermove),document.documentElement.scrollHeight-innerHeight,h.x+80,h.y+h.height/2,q.height]}""")
            if not r or r[3]<150:continue
            a=await wisch(cd,pg,r[0],r[1]);await pg.evaluate('scrollTo(0,0)');await pg.wait_for_timeout(60);t=await wisch(cd,pg,60,1080);R[k]=(a,t,r[2],r[6])
        print('Kontrolle (neben der Abbildung) scrollt',sum(1 for v in R.values() if v[1]>60),'von',len(R));print('auf der Abbildung scrollt',sum(1 for v in R.values() if v[0]>60),'| fest ohne Ziehfunktion',sum(1 for v in R.values() if v[0]<=60 and v[1]>60 and not v[2]),'| mittlere Höhe der Abbildung',round(sum(v[3] for v in R.values())/len(R)))
        print(list(R.items())[:6]);await b.close()
asyncio.run(main())
