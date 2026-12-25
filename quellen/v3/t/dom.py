import asyncio
from playwright.async_api import async_playwright
JS="""()=>{const o=[];const w=(e,d)=>{if(d>5||o.length>70)return;const r=e.getBoundingClientRect();if(r.width<30||r.top>1100)return;const c=getComputedStyle(e);const s=(e.getAttribute('style')||'').slice(0,90);o.push(' '.repeat(d)+e.tagName.toLowerCase()+(e.id?'#'+e.id:'')+(e.className&&e.className.baseVal===undefined?'.'+String(e.className).trim().replace(/ +/g,'.'):'')+(c.borderTopWidth!=='0px'?' B':'')+(c.backgroundColor!=='rgba(0, 0, 0, 0)'?' bg':'')+(c.fontFamily.includes('mono')?' MONO':'')+(s?' ['+s+']':'')+' '+Math.round(r.width)+'x'+Math.round(r.height));if(d<5)for(const k of e.children)w(k,d+1)};w(document.querySelector('#app')||document.querySelector('main')||document.body,0);return o.join('\\n')}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':1180,'height':820})
        for u in ('probematura.html','probematura.html#ueben','probematura.html#2026-05-lern'):
            await pg.goto('about:blank');await pg.goto('http://localhost:8766/'+u);await pg.wait_for_timeout(900);print('==',u);print((await pg.evaluate(JS))[:3300])
        await b.close()
asyncio.run(main())
