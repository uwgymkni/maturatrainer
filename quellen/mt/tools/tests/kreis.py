# Lernkreislauf: weitere Aufgaben zur Station, Leiter 2/7/21, Probematura zählt mit, Auswertung, Sicherungscode
import asyncio,json,sys
from playwright.async_api import async_playwright
B='http://localhost:8765/';K='maturatrainer.v1';TAG=864e5
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();c=await b.new_context(viewport={'width':1180,'height':900});pg=await c.new_page();E=[];n=0
        pg.on('pageerror',lambda e:E.append(str(e)[:300]));pg.on('console',lambda m:m.type=='error' and E.append(m.text[:200]))
        async def go(u,w=800): await pg.goto('about:blank');await pg.goto(B+u);await pg.wait_for_timeout(w)
        async def D(): return await pg.evaluate("k=>JSON.parse(localStorage.getItem(k)||'{}')",K)
        async def S(d): await pg.evaluate("([k,d])=>localStorage.setItem(k,JSON.stringify(d))",[K,d])
        def T(name,ok,info=''):
            nonlocal n; n+=not ok; print('ok  ' if ok else 'FEHLT',name,info)
        await go('grundkompetenzen.html');await S({})
        # a) fünf weitere Aufgaben
        for st,gk in (('an3-3','AN 3.3'),('fa6-1','FA 6.1'),('ws3-5','WS 3.5')):
            await go('probematura.html#ueben-'+st,3500);d=await D();L=d['ue']['sess']['list']
            ks=await pg.evaluate("L=>L.map(([t,n])=>TERMDATA[t].tasks.find(x=>x.nr===n).items.map(i=>i.gk).join())",L);T('Station '+st,len(L)==5 and await pg.evaluate("location.hash")=='#ueben-run',[d['ue']['sess']['title'],ks])
        await go('probematura.html#ueben-t2',3500);d=await D();T('Teil 2',len(d['ue']['sess']['list'])==1 and d['ue']['sess']['list'][0][1]>=25)
        # b) falsch in der Station -> 2 Tage, danach richtig -> 7, 21, fertig
        await S({});await go('grundkompetenzen.html#an3-3')
        await pg.click('.check .mc [data-o="0"]');await pg.click('.check .mc [data-o="1"]');await pg.click('.check [data-a=chk]');await pg.wait_for_timeout(200);d=await D();r=d['ue']['res'].get('2026-01:A16')
        T('falsch notiert',r and r['s']==0 and 1.9<(r['d']-r['t'])/TAG<2.1,r);T('Station zählt',d['gk'].get('AN 3.3') and d['gz']['AN 3.3']['s']==0,(await pg.inner_text('.reward'))[:200].replace('\n',' '))
        await pg.screenshot(path='/tmp/r-fin.png')
        for stufe,tage in ((1,7),(2,21),(None,None)):
            d=await D();d['ue']['res']['2026-01:A16']['d']=1;d['gz']['AN 3.3']['d']=4e12
            await S(d);await go('probematura.html#ueben',3500);t=await pg.inner_text('[data-ue=weak] .ue-h');await pg.click('[data-ue=weak]');await pg.wait_for_timeout(400)
            for i in (1,2):
                await pg.locator('#taskView .opt').nth(i).click();await pg.wait_for_timeout(80)
            await pg.click('#taskView [data-a=check]');await pg.wait_for_timeout(250);d=await D();r=d['ue']['res']['2026-01:A16']
            T(f'richtig wiederholt -> {tage}',t.startswith('1 Aufgabe') and r['p']==1 and ((r.get('s')==stufe and abs((r['d']-r['t'])/TAG-tage)<.1) if stufe else 'd' not in r),[t,r])
        # c) Ernstfall abgeben
        await S({});await go('probematura.html#2025-05-ernst-1',1500)
        await pg.evaluate("()=>{const k='maturatrainer.v1',d=JSON.parse(localStorage.getItem(k));const A=d.pm['2025-05'].ansE={};let n=0;TERMDATA['2025-05'].tasks.forEach(t=>t.items.forEach(i=>{if(i.type==='mc'){A[i.id]={sel:n++%2?i.right:[i.right[0]===0?1:0]}}else if(i.type==='lueck')A[i.id]={g1:n++%2?i.ans[0]:(i.ans[0]+1)%3,g2:i.ans[1]};else if(t.teil===1&&i.type==='input')A[i.id]={v:['1','1','1']};else if(t.teil===1&&i.type==='zuord')A[i.id]={z:['A','B','C','D']};}));d.gz={'AN 3.3':{s:0,d:1}};localStorage.setItem(k,JSON.stringify(d))}")
        await go('probematura.html#2025-05-ernst-1',1500);await pg.click('#submit');await pg.click('#submit');await pg.wait_for_timeout(700);d=await D();R=d['ue']['res']
        T('Ernstfall zählt mit',len(R)>=20 and all('d' in x for x in R.values() if x['p']<1) and not any('d' in x for x in R.values() if x['p']==1),[len(R),sum(x['p']<1 for x in R.values()),d['gz']])
        await (await pg.query_selector('#resultBox')).screenshot(path='/tmp/r-res.png');T('Vorschläge',len(await pg.query_selector_all('.nx3>div'))==3,(await pg.inner_text('.nx3')).replace('\n',' | '))
        await pg.click('#fehlerUeben');await pg.wait_for_timeout(3500);d=await D();T('Fehler üben',await pg.evaluate("location.hash")=='#ueben-run' and all(t=='2025-05' for t,_ in d['ue']['sess']['list']),d['ue']['sess'])
        before=json.dumps(R,sort_keys=True);await go('probematura.html#2025-05-ernst-3',1500);d=await D();T('Ansehen ändert nichts',json.dumps(d['ue']['res'],sort_keys=True)==before)
        # d) Mix
        await go('probematura.html#mix-ernst',4000);await pg.evaluate("()=>{const k='maturatrainer.v1',d=JSON.parse(localStorage.getItem(k));const A=d.pm.mix.ansE={};TERMDATA.mix.tasks.forEach(t=>t.items.forEach(i=>{if(i.type==='mc')A[i.id]={sel:[0]};if(i.type==='lueck')A[i.id]={g1:0,g2:0};if(t.teil===1&&i.type==='input')A[i.id]={v:['1','1','1']}}));localStorage.setItem(k,JSON.stringify(d))}")
        vor=len((await D())['ue']['res']);await go('probematura.html#mix-ernst-1',4000);await pg.click('#submit');await pg.click('#submit');await pg.wait_for_timeout(700);d=await D();T('Mix zählt mit',len(d['ue']['res'])>vor and all(k[:2] in('20','nv') and 'x' not in k.split(':')[1] for k in d['ue']['res']),len(d['ue']['res'])-vor)
        await pg.click('#fehlerUeben');await pg.wait_for_timeout(3500);d=await D();T('Fehler aus Mix',all(t!='mix' for t,_ in d['ue']['sess']['list']),d['ue']['sess']['list'][:4])
        # e) Sicherungscode
        d['gk']={'AG 1.1':True,'AN 3.3':True,'T2.1':True};d['wv']={'WS 3.2:0':{'t':int(1.79e12),'h':'ws3-2-1-a','n':'WS 3.2 Die Binomialverteilung'}};await S(d);await go('grundkompetenzen.html#plan');code=await pg.input_value('.sich textarea[readonly]');await S({'gk':{'WS 1.1':True}});await go('grundkompetenzen.html#plan')
        await pg.fill('.sich textarea:not([readonly])',code);await pg.click('[data-si=read]');await pg.wait_for_selector('[data-m=ein] button');msg=await pg.inner_text('[data-m=ein]');await pg.click('[data-m=ein] button');await pg.wait_for_timeout(400);e=await D()
        T('Code übertragen',set(e['gk'])=={'AG 1.1','AN 3.3','T2.1','WS 1.1'} and set(e['ue']['res'])==set(d['ue']['res']) and e['wv']['WS 3.2:0']['h']=='ws3-2-1-a' and e['pm']['2025-05']['points']==d['pm']['2025-05']['points'],[msg,len(code),'Zeichen'])
        await pg.fill('.sich textarea:not([readonly])','quatsch');await pg.click('[data-si=read]');await pg.wait_for_timeout(200);T('falscher Code',(await pg.inner_text('[data-m=ein]')).startswith('Das ist kein'))
        await go('probematura.html#ueben',3500);await pg.screenshot(path='/tmp/r-ueb.png');T('keine Skriptfehler',not E,E);print('Fehler gesamt',n);await b.close()
asyncio.run(main())
