import asyncio,json,sys
from playwright.async_api import async_playwright
K=sys.argv[1:] or json.load(open('/tmp/keys.json'))
# Folgt die Abbildung dem Finger über die ganze Strecke? Zählt, wie oft sich das Bild beim Ziehen ändert.
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':1180,'height':820},reduced_motion='reduce')
        for k in K:
            await pg.goto('about:blank');await pg.goto('http://localhost:8765/grundkompetenzen.html#'+k);await pg.wait_for_timeout(600)
            H=await pg.evaluate("""()=>{const o=[];document.querySelectorAll('.scn .fig svg circle').forEach(c=>{const r=c.getBoundingClientRect();if(r.width>7)o.push([r.x+r.width/2,r.y+r.height/2])});const f=document.querySelector('.scn .fig svg');if(f){const r=f.getBoundingClientRect();o.push([r.x+r.width*.5,r.y+r.height*.5])}return o.slice(-6)}""")
            res=[]
            for h in H:
                await pg.evaluate("()=>{window.__h=[];window.__p=document.querySelector('.scn .fig').innerHTML}")
                await pg.mouse.move(*h);await pg.mouse.down();n=0
                for a in range(1,13):
                    await pg.mouse.move(h[0]+a*9,h[1]-a*3)
                    n+=await pg.evaluate("()=>{const x=document.querySelector('.scn .fig').innerHTML,c=x!==window.__p;window.__p=x;return c?1:0}")
                await pg.mouse.up();res.append(n)
            print(k,res,flush=True)
        await b.close()
asyncio.run(main())
