"""Zweite Lieferung vom 25.12.2026: neue Aufgaben lösen, Wochenplan, Erinnerung an die Sicherung, Simulator-Link, Leiste."""
import asyncio, sys, json
from playwright.async_api import async_playwright
L = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:8767/'
NEU = [('ag1-1', 'AG 1.1:1', 'mc', [1, 3], [0, 3]), ('ws1-3', 'WS 1.3:3', 'mc', [1, 2], [0, 2]), ('ag4-1', 'AG 4.1:2', 'mc', [0, 2], [0, 1]),
       ('ag3-4', 'AG 3.4:2', 'lu', ['2', '0'], ['0', '0']), ('an2-1', 'AN 2.1:2', 'mc', [0, 2], [0, 1]), ('fa5-5', 'FA 5.5:2', 'mc', [0, 4], [0, 1])]
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--no-sandbox']); bad = []
        async def seite(size=(1180, 820), init=None):
            c = await b.new_context(viewport={'width': size[0], 'height': size[1]}); g = await c.new_page()
            g.on('pageerror', lambda x: bad.append('Skriptfehler: ' + str(x)[:140]))
            if init: await g.add_init_script(init)
            return c, g
        # a) neue Aufgaben: falsch (Hinweis), dann richtig
        for s, key, art, gut, falsch in NEU:
            c, g = await seite(); await g.goto(L + 'grundkompetenzen.html#' + s); await g.wait_for_timeout(600)
            k = await g.evaluate("()=>{const B=[...document.querySelectorAll('.strecke button')];let k=-1;B.forEach((b,i)=>{if(b.classList.contains('ma'))k=i});return k}")
            await g.evaluate("h=>location.hash=h", s + '.' + str(k)); await g.wait_for_timeout(500)
            kopf = await g.evaluate("document.querySelector('.paper .src').innerText")
            async def setze(v):
                if art == 'mc':
                    await g.evaluate("v=>{document.querySelectorAll('.paper .mc button').forEach((x,i)=>{if((x.getAttribute('aria-pressed')==='true')!==v.includes(i))x.click()})}", v)
                else:
                    await g.evaluate("v=>{document.querySelectorAll('.paper select').forEach((x,i)=>{x.value=v[i];x.dispatchEvent(new Event('change',{bubbles:true}))})}", v)
            await setze(falsch); await g.click('.paper [data-a="chk"]'); await g.wait_for_timeout(150)
            f1 = await g.evaluate("document.querySelector('.paper .fb').innerText.replace(/\\s+/g,' ').slice(0,150)")
            await setze(gut); await g.click('.paper [data-a="chk"]'); await g.wait_for_timeout(150)
            r = await g.evaluate("k=>{const d=JSON.parse(localStorage.getItem('maturatrainer.v1'));return {cls:document.querySelector('.paper .fb').className,s:(d.ca[k]||{}).s,ue:Object.keys((d.ue||{}).res||{}),gk:Object.keys(d.gk),scroll:document.querySelector('.body3').scrollHeight-document.querySelector('.body3').clientHeight}}", key)
            ok = 'ok' in r['cls'] and r['s'] == 1 and len(r['ue']) == 1
            print(('ok   ' if ok else 'FEHLT'), key, '|', kopf.replace('\n', ' / '), '| falsch:', f1, '|', r['ue'], 'scrollt', r['scroll'])
            if not ok: bad.append(key + ' ' + json.dumps(r))
            await c.close()
        # b) Wochenplan
        c, g = await seite(); await g.goto(L + 'grundkompetenzen.html#plan'); await g.wait_for_timeout(700)
        print('Diese Woche:', await g.evaluate("document.querySelector('.pl-w h2').innerText.replace(/\\s+/g,' ')"), '|', await g.evaluate("[...document.querySelectorAll('.pl-s strong')].map(x=>x.textContent).join(', ')"))
        for z in await g.evaluate("[...document.querySelectorAll('.pl-r li')].map(l=>l.innerText.replace(/\\s+/g,' '))"): print('   ', z)
        await g.goto('about:blank'); await g.goto(L + 'grundkompetenzen.html#sichern'); await g.wait_for_timeout(700)
        y = await g.evaluate("document.getElementById('sichern').getBoundingClientRect().top"); print('Sicherung im Bild bei', round(y), 'px');
        if not (0 <= y < 400): bad.append('#sichern springt nicht hin')
        await g.click('[data-si="file"]'); await g.wait_for_timeout(200)
        print('Stempel nach „Als Datei speichern“:', await g.evaluate("JSON.stringify((JSON.parse(localStorage.getItem('maturatrainer.v1')).v3||{}).sich)"))
        await c.close()
        # c) Startseite: Erinnerung
        def stand(n, sich=None):
            return "localStorage.setItem('maturatrainer.v1',JSON.stringify({gk:Object.fromEntries(%s.map(k=>[k,true])),ca:{},v3:{checkin:22,checkinFertig:1%s}}))" % (json.dumps(['AG 1.1', 'AG 2.1', 'FA 2.2', 'WS 1.1', 'WS 1.3'][:n]), (',sich:' + json.dumps(sich)) if sich else '')
        for name, n, sich, erw in (('2 Stationen', 2, None, False), ('5 Stationen, nie gesichert', 5, None, True), ('5 Stationen, bei 4 gesichert', 5, {'t': 1, 'n': 4}, False), ('5 Stationen, bei 1 gesichert', 5, {'t': 1, 'n': 1}, True)):
            c, g = await seite(init=stand(n, sich)); await g.goto(L + 'index.html'); await g.wait_for_timeout(900)
            t = await g.evaluate("document.querySelector('.dk-l').innerText.replace(/\\s+/g,' ')"); da = 'Stand sichern' in t
            print(('ok   ' if da == erw else 'FEHLT'), name, '|', t)
            if da != erw: bad.append('Erinnerung ' + name)
            if name.startswith('5 Stationen, nie'):
                print('   Leiste hoch:', await g.evaluate("document.querySelector('.dk-l').offsetHeight"), 'px; Text oben:', await g.evaluate("document.querySelector('.dk-t p').innerText"))
            await c.close()
        # d) Landung mit Simulator-Link
        c, g = await seite(init="localStorage.setItem('maturatrainer.v1',JSON.stringify({gk:{'AN 3.3':true},ca:{}}))"); await g.goto(L + 'grundkompetenzen.html#an3-3'); await g.wait_for_timeout(600)
        n = await g.evaluate("document.querySelectorAll('.strecke button').length"); await g.evaluate("h=>location.hash=h", 'an3-3.' + str(n - 1)); await g.wait_for_timeout(900)
        t = await g.evaluate("[...document.querySelectorAll('.ld .links a')].map(a=>a.textContent+' -> '+a.getAttribute('href')).join(' | ')"); print('Landung AN 3.3:', t)
        if 'simulator.html#knueppel' not in t: bad.append('Simulator-Link fehlt')
        await g.click('.ld .links a[href^="simulator"]'); await g.wait_for_timeout(1200); print('   Simulator zeigt:', await g.evaluate("(document.querySelector('h1,h2')||{}).innerText"), await g.evaluate('location.hash'))
        await c.close()
        # e) Leiste: stoßen Beschriftungen aneinander?
        for size in ((1180, 820), (820, 1180), (1024, 768)):
            c, g = await seite(size); eng = []
            for s in ('an4-3', 'an3-3', 'ws3-2', 'ws1-3', 'an2-1', 'ag3-4'):
                await g.goto('about:blank'); await g.goto(L + 'grundkompetenzen.html#' + s); await g.wait_for_timeout(450)
                n = await g.evaluate("document.querySelectorAll('.strecke button').length")
                for k in range(n):
                    await g.evaluate("h=>location.hash=h", s + '.' + str(k)); await g.wait_for_timeout(120)
                    r = await g.evaluate("()=>{const S=[...document.querySelectorAll('.strecke button span')].filter(e=>e.textContent&&getComputedStyle(e).visibility!=='hidden'&&getComputedStyle(e).display!=='none').map(e=>e.getBoundingClientRect());let n=0;for(let i=1;i<S.length;i++)if(S[i].left<S[i-1].right+2)n++;return n}")
                    if r: eng.append(s + '.' + str(k))
            print('Leiste', size, 'Berührungen:', eng or 'keine');
            if eng: bad.append('Leiste ' + str(size))
            await c.close()
        print('FEHLER:' if bad else 'Alles in Ordnung.', bad if bad else '')
        await b.close()
asyncio.run(main())
