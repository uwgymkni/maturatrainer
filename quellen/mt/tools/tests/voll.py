# alles, was in einer Station steht (auch unter der Abbildung): abgeschnittene Formeln, kleine Schrift, Scrollfalle
import asyncio,json
from playwright.async_api import async_playwright
K=json.load(open('/tmp/keys.json'))
JS=r"""()=>{document.querySelectorAll('details').forEach(d=>d.open=true);document.querySelectorAll('[data-alles],[data-a=all]').forEach(b=>b.click());const o=[];
 const vw=innerWidth;
 document.querySelectorAll('main .katex-html').forEach(k=>{const r=k.getBoundingClientRect();if(!r.width)return;let e=k.parentElement,c=null;while(e&&e!==document.body){const cs=getComputedStyle(e);if(/hidden|auto|scroll|clip/.test(cs.overflowX)){c=e;break}e=e.parentElement}
   if(c){const q=c.getBoundingClientRect(),kk=[...k.querySelectorAll('.base')].map(b=>b.getBoundingClientRect().right),R=Math.max(...kk);if(R>q.right+3)o.push('F '+Math.round(R-q.right)+' '+getComputedStyle(c).overflowX+' '+k.textContent.slice(0,50))}});
 const svg=[...document.querySelectorAll('.scn .fig svg')].filter(s=>s.getClientRects().length);let small=0,all=0,mn=99,fa=0,ta='';
 svg.forEach(s=>{const m=s.getScreenCTM();const f=m?m.a:1;s.querySelectorAll('text').forEach(t=>{if(!t.textContent.trim())return;const z=parseFloat(getComputedStyle(t).fontSize)*f;all++;mn=Math.min(mn,z);if(z<12)small++});const r=s.getBoundingClientRect();fa+=r.width*Math.max(0,Math.min(r.bottom,innerHeight)-Math.max(0,r.top));ta=getComputedStyle(s).touchAction});
 return {o,small,all,mn:Math.round(mn*10)/10,fa:Math.round(100*fa/innerWidth/innerHeight),ta,H:Math.round(10*document.documentElement.scrollHeight/innerHeight)/10,hs:document.documentElement.scrollWidth>innerWidth+2,W:(document.querySelector('main')||document.body).innerText.split(/\s+/).length}}"""
async def main():
    R={}
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for vp in ((1180,820),(820,1180)):
            c=await b.new_context(viewport={'width':vp[0],'height':vp[1]},has_touch=True,reduced_motion='reduce');pg=await c.new_page()
            for k in K:
                await pg.goto('about:blank');await pg.goto('http://localhost:8765/grundkompetenzen.html#'+k);await pg.wait_for_timeout(500)
                R[f'{vp[0]} {k}']=await pg.evaluate(JS)
            await c.close()
        await b.close()
    json.dump(R,open('/tmp/voll.json','w'),ensure_ascii=False)
    for v in ('1180','820'):
        X={k:r for k,r in R.items() if k.startswith(v+' ')};n=len(X)
        print(v,'Steps',n,'mit abgeschnittener Formel',sum(1 for r in X.values() if r['o']),'| Schrift <12px in',sum(1 for r in X.values() if r['small']),'kleinste',sorted((r['mn'],k) for k,r in X.items())[:6],'| Bildfläche Mittel',sum(r['fa'] for r in X.values())/n,'| touch-action none',sum(1 for r in X.values() if r['ta']=='none'),'| Seitenhöhe Mittel',sum(r['H'] for r in X.values())/n,'max',max((r['H'],k) for k,r in X.items()),'| Wörter',sum(r['W'] for r in X.values())/n,'| quer scrollbar',[k for k,r in X.items() if r['hs']])
        for k,r in X.items():
            if r['o']:print('  ',k,r['o'][:3])
asyncio.run(main())
