"""Jeder Knopf in jeder Abbildung: Ein Tipp darf weder die Seite wechseln noch die Abbildung neu aufbauen.
Anlass (25.12.2026): Die Station hat auf data-z und data-p gehört, die auch Abbildungen verwenden. In AG 1.1 hat ein Tipp auf eine Zahl die Seite neu geladen.
Aufruf: python3 t/knopf.py [Adresse]"""
import asyncio, sys, json
from playwright.async_api import async_playwright
L = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:8767/'
VOR = '''()=>{const f=document.querySelector('.body3 .fig');window.__f=f;return {art:document.querySelector('.frame').dataset.art,aus:[...document.querySelectorAll('.body3 .ctlw button')].filter(b=>b.disabled&&!/zurück/i.test(b.textContent)).length,n:document.querySelectorAll('.body3 .ctlw button, .body3 .fig button').length}}'''
TIPP = '''(i)=>{const B=[...document.querySelectorAll('.body3 .ctlw button, .body3 .fig button')];const b=B[i];if(!b||b.disabled)return 'aus';b.click();return (b.textContent||'').trim().slice(0,24)}'''
NACH = '''()=>({gleich:window.__f===document.querySelector('.body3 .fig'),h:location.hash,art:(document.querySelector('.frame')||{dataset:{}}).dataset.art})'''
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--no-sandbox']); c = await b.new_context(viewport={'width': 1180, 'height': 820}); g = await c.new_page()
        err = []; g.on('pageerror', lambda x: err.append(str(x)[:160]))
        await g.goto(L + 'grundkompetenzen.html'); A = await g.evaluate("MT2.all().map(x=>[x.s+'-'+x.i,x.gk])")
        bad = []; seiten = 0; knoepfe = 0
        for a, gk in A:
            await g.goto('about:blank'); await g.goto(L + 'grundkompetenzen.html#' + a); await g.wait_for_timeout(450)
            n = await g.evaluate("document.querySelectorAll('.strecke button').length")
            for k in range(n - 1):
                await g.evaluate("h=>location.hash=h", a + '.' + str(k)); await g.wait_for_timeout(260)
                v = await g.evaluate(VOR)
                if v['art'] != 'bild': continue
                seiten += 1
                # Vorhersage zuerst beantworten, damit die Abbildung frei ist
                if await g.evaluate("()=>{const t=document.querySelector('.body3 .auf button[data-tp]');if(t){t.click();return 1}return 0}"):
                    await g.wait_for_timeout(200); v = await g.evaluate(VOR)
                if v['aus']: bad.append([gk, k, 'gesperrt', v['aus']])
                h0 = await g.evaluate('location.hash'); e0 = len(err)
                for i in range(v['n']):
                    t = await g.evaluate(TIPP, i)
                    if t == 'aus': continue
                    knoepfe += 1; await g.wait_for_timeout(60); r = await g.evaluate(NACH)
                    if not r['gleich'] or r['h'] != h0 or r['art'] != 'bild' or len(err) > e0:
                        bad.append([gk, k, t, r, err[e0:e0 + 1]]); break
        print(seiten, 'Seiten mit Abbildung,', knoepfe, 'Knöpfe getippt,', len(bad), 'Fehler')
        for x in bad: print(' ', json.dumps(x, ensure_ascii=False))
        await b.close()
asyncio.run(main())
