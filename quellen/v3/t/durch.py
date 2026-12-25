"""Erster Besuch: Startseite und Stationen Seite für Seite, Text und Bild"""
import asyncio,sys,json
from playwright.async_api import async_playwright
W,H=map(int,(sys.argv[1] if len(sys.argv)>1 else '1180x820').split('x'));ST=sys.argv[2].split(',');P=sys.argv[3] if len(sys.argv)>3 else 'd'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--no-sandbox']);c=await b.new_context(viewport={'width':W,'height':H},has_touch=True);g=await c.new_page();e=[];g.on('pageerror',lambda x:e.append(str(x)))
        L='http://localhost:8767/';out=[]
        for s in ST:
            await g.goto('about:blank');await g.goto(L+'grundkompetenzen.html#'+s);await g.wait_for_timeout(1200)
            n=await g.evaluate("document.querySelectorAll('.strecke button').length")
            for k in range(n):
                await g.goto('about:blank');await g.goto(L+'grundkompetenzen.html#%s.%d'%(s,k));await g.wait_for_timeout(1300)
                t=await g.evaluate("(document.querySelector('.katex-mathml')?[...document.querySelectorAll('.katex-mathml')].forEach(x=>x.remove()):0,document.body.innerText)")
                out.append('\n===== %s Seite %d von %d =====\n%s'%(s,k,n,t));await g.screenshot(path='shots/%s_%s_%d.png'%(P,s,k))
        open('shots/%s_text.txt'%P,'w').write('\n'.join(out));print(e);await b.close()
asyncio.run(main())
