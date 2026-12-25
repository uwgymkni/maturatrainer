import asyncio,json
from playwright.async_api import async_playwright
FILL="""([gk,gut])=>{const x=MT2.find(gk),s=GKDATA[x.s].stations[x.i-1],C=s.blocks.filter(b=>b.t==='check'),b=C.find(y=>/SRP/.test(y.src)&&(y.mc||y.zu||y.lu))||C.find(y=>y.kind!=='open')||C[0],el=document.querySelector('.check .paper');
 const ev=(e)=>{e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))};
 if(b.mc){const r=gut?b.mc.r:[b.mc.o.map((_,i)=>i).find(i=>!b.mc.r.includes(i))];r.forEach(i=>el.querySelector('[data-o="'+i+'"]').click());return 'mc'}
 if(b.zu||b.lu){const w=b.zu?b.zu.z.map(z=>z[1]):b.lu.filter(q=>typeof q!=='string').map(q=>q[1]);el.querySelectorAll('select').forEach((q,i)=>{q.value=String(gut?w[i]:(w[i]?0:1));ev(q)});return 'sel'}
 if(b.kind==='term'){const q=el.querySelector('input');q.value=gut?'P/0,9':'3*P+17';ev(q);return 'term'}if(b.fields){el.querySelectorAll('.fd input').forEach((q,i)=>{q.value=String(gut?b.fields[i][1]:b.fields[i][1]+7).replace('.',',');ev(q)});return 'num'}return b.kind}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--no-sandbox']);pg=await b.new_page(viewport={'width':1180,'height':820});pg.on('pageerror',lambda e:print('ERR',e))
        U='http://localhost:8766/grundkompetenzen.html';await pg.goto(U+'#checkin');await pg.evaluate("localStorage.clear()");await pg.reload();await pg.wait_for_timeout(500);await pg.click('[data-ci]');await pg.wait_for_timeout(1500)
        for i in range(22):
            gk=await pg.evaluate("MT2.KERN[%d]"%i);n=await pg.inner_text('.ci-n');gut=i%3!=2
            if i%5==4 and i!=99:await pg.click('[data-wn]');print(i,gk,n,'weiss nicht')
            else:
                a=await pg.evaluate(FILL,[gk,gut]);await pg.click('[data-a="chk"]');await pg.wait_for_timeout(80);print(i,gk,n,a,gut,'|',await pg.inner_text('.fuss-t'));
                if i==3:await pg.wait_for_timeout(1500);await pg.screenshot(path='shots/c0.png')
                await pg.click('[data-cw]')
            await pg.wait_for_timeout(350)
        await pg.wait_for_timeout(2500);await pg.screenshot(path='shots/c1.png');d=json.loads(await pg.evaluate("localStorage.getItem('maturatrainer.v1')"));print('gk',len(d['gk']),'res',len(d.get('ue',{}).get('res',{})),'wv',d.get('wv'),'ca',len(d['ca']))
        # Landungen
        async def land(gks,gk,shot):
            await pg.evaluate("g=>localStorage.setItem('maturatrainer.v1',JSON.stringify({gk:Object.fromEntries(g.map(k=>[k,true]))}))",gks);h=await pg.evaluate("k=>{const x=MT2.find(k);return x.s+'-'+x.i}",gk);await pg.goto('about:blank');await pg.goto(U+'#'+h);await pg.wait_for_timeout(600)
            n=await pg.evaluate("[...document.querySelectorAll('.strecke button')].findIndex(b=>b.classList.contains('ma'))");await pg.click('.strecke [data-p="%d"]'%n);await pg.wait_for_timeout(200)
            t=pg.locator('.check input,.check select,.check textarea')
            for j in range(await t.count()):
                e=t.nth(j);tag=await e.evaluate('e=>e.tagName')
                if tag=='SELECT':await e.select_option(index=1)
                else:await e.fill('5 mal das ist ein Versuch' if tag=='TEXTAREA' else '5')
            if await pg.locator('.check [data-o]').count():await pg.locator('.check [data-o]').first.click()
            await pg.click('[data-a="chk"]');await pg.wait_for_timeout(100);L=await pg.evaluate("document.querySelectorAll('.strecke button').length-1");await pg.click('.strecke [data-p="%d"]'%L);await pg.wait_for_timeout(9000);await pg.screenshot(path=shot);print(gk,(await pg.inner_text('.ld')).replace('\n',' | '))
        K=await pg.evaluate("MT2.KERN");await land(K,'T2.1','shots/c2.png');await land(K[:21],'WS 3.5','shots/c3.png');await land(K[:8]+['FA 1.1','FA 1.2','AG 3.1'],'FA 1.3','shots/c4.png')
        await pg.goto('about:blank');await pg.goto('http://localhost:8766/index.html');await pg.wait_for_timeout(1500);await pg.click('[data-beamer]');await pg.wait_for_timeout(900);await pg.screenshot(path='shots/c5.png')
        await b.close()
asyncio.run(main())
