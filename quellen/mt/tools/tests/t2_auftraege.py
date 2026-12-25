# Aufträge der fünf Teil-2-Stationen lösen, falsche und richtige Antworten bei allen neuen Aufgaben, Quer- und Hochformat, Überlauf
import asyncio,json
from playwright.async_api import async_playwright
U='http://localhost:8765/grundkompetenzen.html'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();E=[]
        for w,h in ((1180,820),(820,1180)):
            c=await b.new_context(viewport={'width':w,'height':h});pg=await c.new_page()
            pg.on('pageerror',lambda e:E.append(str(e)[:300]));pg.on('console',lambda m:m.type=='error' and E.append(m.text[:200]))
            async def go(x):
                await pg.goto('about:blank');await pg.goto(U+'#'+x);await pg.wait_for_timeout(700)
            async def rng(k,v): await pg.evaluate("([k,v])=>{const e=document.querySelector('.ctlw [data-r=\"'+k+'\"]');e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}))}",[k,v])
            async def tipp(i): await pg.click(f'[data-tp="{i}"]')
            async def ok(name):
                await pg.wait_for_timeout(120);s=await pg.inner_text('.auf');print(w,name,'OK' if 'ok' in (await pg.get_attribute('.auf','class')) else 'NEIN',s[:150].replace('\n',' '))
                await pg.click('.auf [data-n]')
            await go('t2-1');await tipp(1);await rng('t',5);await ok('steil1');await tipp(1);await rng('t',7);await ok('steil2')
            await pg.screenshot(path=f'/tmp/w{w}-t21.png')
            await go('t2-2');await tipp(1);await rng('t',5);await ok('rate1');await rng('t',3.7);await ok('rate2');await rng('t',4.25);await ok('rate3');await pg.screenshot(path=f'/tmp/w{w}-t22.png')
            await go('t2-3');await tipp(1);await pg.click('[data-k=A]');await ok('steck1');await pg.click('[data-k=B]');await pg.screenshot(path=f'/tmp/w{w}-t23a.png');await pg.click('[data-k=C]');await ok('steck2');await pg.screenshot(path=f'/tmp/w{w}-t23.png')
            await go('t2-4');await tipp(0);await rng('p',1.39);await ok('zwei1');await rng('t',50);await ok('zwei2');await pg.screenshot(path=f'/tmp/w{w}-t24.png')
            await go('t2-5');await pg.click('[data-l=normal]');await pg.wait_for_timeout(150);print((await pg.inner_text('.auf'))[:160].replace('\n',' '));await pg.click('[data-l=binom]');await ok('mod1');await pg.click('[data-s=brok]');await pg.click('[data-l=baum]');await ok('mod2');await pg.click('[data-s=flasche]');await pg.click('[data-l=normal]');await ok('mod3');await pg.screenshot(path=f'/tmp/w{w}-t25.png')
            for x in ('t2-1','t2-2','t2-3','t2-4','t2-5','an1-3','an3-2','an3-3','an4-1','an4-3','ws3-2'):
                await go(x);r=await pg.evaluate("""()=>{const o=[];document.querySelectorAll('.work .mf,.work .ex,.work .paper,.work .qq,.work .mc button,.lu,.work p').forEach(e=>{if(e.scrollWidth>e.clientWidth+3&&getComputedStyle(e).display!=='inline')o.push(e.className+': '+e.textContent.slice(0,50)+' '+e.scrollWidth+'>'+e.clientWidth)});return [document.documentElement.scrollWidth>innerWidth,o,[...document.querySelectorAll('.katex-error')].length]}""");print(w,x,r)
            await c.close()
        print('Fehler',E);await b.close()
asyncio.run(main())
