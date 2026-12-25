import asyncio,json
from playwright.async_api import async_playwright
JS=r"""()=>{const o=[];const tx=h=>{const d=document.createElement('div');d.innerHTML=h||'';return d.textContent.replace(/\s+/g,' ').trim()};
 for(const id in TERMDATA)for(const t of TERMDATA[id].tasks)for(const i of t.items)o.push({term:id,nr:t.nr,teil:t.teil,id:i.id,gk:i.gk||'',type:i.type||'widget',title:t.title,intro:tx(t.intro),q:tx(i.q),opts:(Array.isArray(i.opts)?i.opts:[]).map(x=>Array.isArray(x)?x.map(tx).join(' '):tx(x)),right:i.right||null,rows:(Array.isArray(i.rows)?i.rows:[]).map(r=>Array.isArray(r)?r.map(tx):tx(r)),sent:tx(i.sentence),g1:(Array.isArray(i.g1)?i.g1:[]).map(tx),g2:(Array.isArray(i.g2)?i.g2:[]).map(tx),sol:tx(i.sol),svg:/<svg/.test(i.q||''),nf:(i.fields||[]).length,entf:!!i.entf});return o}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page();await pg.goto('http://localhost:8765/probematura.html#ueben');await pg.wait_for_timeout(4500)
        d=await pg.evaluate(JS);json.dump(d,open('/tmp/items.json','w'),ensure_ascii=False);print(len(d));await b.close()
asyncio.run(main())
