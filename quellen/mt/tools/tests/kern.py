import asyncio,importlib.util
from playwright.async_api import async_playwright
JS=r"""()=>{const by={},grp={},ty={};for(const id in TERMDATA){if(!/^20\d\d-\d\d$/.test(id))continue;TERMDATA[id].tasks.forEach(t=>{if(t.teil!==1)return;const i=t.items[0],k=(String(i.gk||'').match(/[A-Z]{2} ?\d\.\d/)||['?'])[0];by[k]=(by[k]||0)+1;(ty[k]=ty[k]||{})[i.type||'zeichnen']=((ty[k]||{})[i.type||'zeichnen']||0)+1})}return {by,ty}}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page();await pg.goto('http://localhost:8765/probematura.html#ueben');await pg.wait_for_timeout(4000)
        r=await pg.evaluate(JS);await b.close();return r
r=asyncio.run(main());by=r['by'];N=sum(by.values());print('Aufgaben',N)
W={}
for g in 'ag1 ag2 ag3 ag4 fa1 fa2 fa3 fa4 fa5 fa6 an1 an2 an3 an4 ws1 ws2 ws3'.split():
    sp=importlib.util.spec_from_file_location('c',f'/home/claude/mt/gk/{g}_content.py');m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m)
    for s in m.GROUP['stations']:W[s['gk']]=(s['title'],sum(1 for x in s['blocks'] if x['t']=='check' and not x.get('heft')))
o=sorted(by.items(),key=lambda x:-x[1]);c=0
for n,(k,v) in enumerate(o,1):
    c+=v
    if n in(5,10,15,20,25,30,35):print(n,'Stationen',round(100*c/N),'%')
print([(k,v,W.get(k,('?',0))[1]) for k,v in o[:26]])
print('nie gefragt:',[(k,W[k][0]) for k in W if k not in by]);print('ohne Station:',[k for k in by if k not in W])
print('höchstens 2x:',len([k for k in W if by.get(k,0)<=2]))
print({k:r['ty'][k] for k in ('AN 3.3','WS 1.3','AN 1.3','AN 4.3','WS 3.2','WS 2.3','WS 3.1','AG 3.3','AG 4.1','AN 1.1')})
for k in ('AN 3.1','AN 3.2','AN 3.3'):print(k,round(by.get(k,0)/17,2))
