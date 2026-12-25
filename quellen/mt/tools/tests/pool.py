import asyncio,json
from playwright.async_api import async_playwright
JS=r"""()=>{const by={},fm={},gk0=[];let n1=0,n2=0,ent=0;const nk={};for(const id in TERMDATA){const TD=TERMDATA[id];nk[id]=TD.tasks.length;TD.tasks.forEach(t=>{if(t.items.some(i=>i.entf)){ent++;return}t.teil===1?n1++:n2++;t.items.forEach(i=>{const f='T'+t.teil+' '+i.type;fm[f]=(fm[f]||0)+1;if(t.teil===1){const k=(String(i.gk||'').match(/[A-Z]{2} ?\d\.\d/)||['?'])[0];by[k]=(by[k]||0)+1}})})}return {n1,n2,by,fm,ent,nk}}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':1180,'height':820})
        await pg.goto('http://localhost:8765/probematura.html#ueben');await pg.wait_for_timeout(4000);print(await pg.evaluate('Object.keys(TERMDATA).length'))
        r=await pg.evaluate(JS);print(r['n1'],r['n2'],r['fm'],'entfallen',r['ent']);print(sorted(r['by'].items()))
        # Station -> Üben: gibt es einen Weg zu mehr Aufgaben derselben Grundkompetenz?
        await pg.goto('about:blank');await pg.goto('http://localhost:8765/grundkompetenzen.html#an3-2-1-a');await pg.wait_for_timeout(1200)
        c=pg.locator('.wk.check').first;print('Links Station:',await pg.evaluate("()=>[...document.querySelectorAll('main a,footer a')].map(a=>a.innerText.replace(/\\s+/g,' ')+' → '+a.getAttribute('href'))"))
        print('Aufg.:',' '.join((await c.inner_text()).split())[:300])
        await pg.evaluate("""()=>{const s=GKDATA.an3.stations[1],b=s.blocks.filter(b=>b.t==='check'&&!b.heft)[0],el=document.querySelector('.wk.check');
          if(b.mc)b.mc.r.forEach(o=>el.querySelector('[data-o="'+o+'"]').click());else if(b.zu||b.lu){const w=b.zu?b.zu.z.map(z=>z[1]):b.lu.filter(x=>typeof x!=='string').map(x=>x[1]);[...el.querySelectorAll('select')].forEach((q,j)=>{q.value=w[j];q.dispatchEvent(new Event('change',{bubbles:true}))})}
          else if(b.fields)[...el.querySelectorAll('input')].forEach((q,j)=>{q.value=String(b.fields[j][1]).replace('.',',');q.dispatchEvent(new Event('input',{bubbles:true}))});el.querySelector('[data-a=chk]').click()}""")
        await pg.wait_for_timeout(1500);await pg.evaluate("()=>scrollTo(0,document.body.scrollHeight)");await pg.wait_for_timeout(500);await pg.screenshot(path='/tmp/s/C-1.png')
        print('nach richtig:',await pg.evaluate("()=>[...document.querySelectorAll('.rw,.rw a,.rw button')].map(a=>a.innerText.replace(/\\s+/g,' ')+' → '+(a.getAttribute('href')||''))"))
        # Ernstfall abgeben, Auswertung ansehen
        await b.close()
asyncio.run(main())
