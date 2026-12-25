import asyncio,json,sys
from playwright.async_api import async_playwright
JS=r"""async()=>{const S=(ms)=>new Promise(r=>setTimeout(r,ms));const G=['ag1','ag2','ag3','ag4','fa1','fa2','fa3','fa4','fa5','fa6','an1','an2','an3','an4','ws1','ws2','ws3','t2'];const out=[],TERM={'AG 2.1:0':'P/0,9','FA 2.1:0':'10-0,05t','FA 2.3:0':'-3x-12','AN 1.2:0':'(T(15,5)-T(12))/3,5','AN 2.1:1':'2x³-6x+2','AN 3.1:0':'t³+35t','AN 4.2:0':'b+4'};let n=0,nf=0;
 for(const g of G){location.hash=g;await S(500);const L=GKDATA[g].stations;
  for(let i=0;i<L.length;i++){const s=L[i],cs=s.blocks.map((b,k)=>[b,k]).filter(z=>z[0].t==='check'&&!z[0].heft);const w=Math.max(1,s.blocks.filter(b=>b.t==='widget'&&!b.heft).length);
   location.hash=g+'-'+(i+1)+'-'+w;await S(120);
   const els=[...document.querySelectorAll('.wk.check')];if(els.length!==cs.length){out.push(s.gk+' Anzahl '+els.length+' statt '+cs.length);continue}
   for(let c=0;c<cs.length;c++){n++;const [b]=cs[c],el=els[c],key=s.gk+':'+c,fb=el.querySelector('.fb'),btn=el.querySelector('[data-a=chk]');
    const put=(v)=>{const I=[...el.querySelectorAll('input,textarea')];v.forEach((x,j)=>{I[j].value=String(x).replace('.',',');I[j].dispatchEvent(new Event('input',{bubbles:true}))})};
    const F=((TXT.FB[key]||{}).fb)||[];if(!TXT.FB[key]&&b.kind!=='open')out.push(key+' ohne Tipp');
    if(b.fields&&b.kind!=='term'){for(const f of F){nf++;const v=b.fields.map(q=>q[1]);v[f[0]]=f[1];put(v);btn.click();const want=document.createElement('div');want.innerHTML=CORE.md(f[2]);if(!fb.className.includes('no')&&!fb.className.includes('half'))out.push(key+' FB '+f[1]+' gilt als richtig');else if(!fb.textContent.includes(want.textContent.slice(0,25)))out.push(key+' FB '+f[1]+' -> '+fb.textContent.slice(0,90))}
      put(b.fields.map(q=>q[1]));btn.click()}
    else if(b.kind==='term'){put(['x']);btn.click();if(fb.className.includes('ok'))out.push(key+' Unsinn richtig');put([TERM[key]||'?']);btn.click()}
    else if(b.kind==='open'){put([b.a]);btn.click()}
    else if(b.mc){for(let o=0;o<b.mc.o.length;o++){if(b.mc.r.length===1&&!b.mc.r.includes(o)){el.querySelector('[data-o="'+o+'"]').click();btn.click();if(fb.className.includes('ok'))out.push(key+' falsche Option ok');if(fb.textContent.startsWith('Noch nicht'))out.push(key+' Option '+o+' ohne Hinweis')}}
      el.querySelectorAll('.mc [aria-pressed=true]').forEach(x=>x.click&&b.mc.r.length>1&&x.click());b.mc.r.forEach(o=>{const x=el.querySelector('[data-o="'+o+'"]');if(x.getAttribute('aria-pressed')!=='true')x.click()});btn.click()}
    else if(b.zu||b.lu){const want=b.zu?b.zu.z.map(z=>z[1]):b.lu.filter(x=>typeof x!=='string').map(x=>x[1]);const Q=[...el.querySelectorAll('select')];Q.forEach((q,j)=>{q.value=(want[j]+1)%2;q.dispatchEvent(new Event('change',{bubbles:true}))});btn.click();if(fb.className.includes('ok'))out.push(key+' falsch ok');Q.forEach((q,j)=>{q.value=want[j];q.dispatchEvent(new Event('change',{bubbles:true}))});btn.click()}
    if(!fb.className.includes('ok'))out.push(key+' richtige Lösung nicht erkannt: '+fb.textContent.slice(0,140));
    const d=CORE.data;if(!d.gk[s.gk])out.push(key+' Station nicht geschafft');
   }}}
 const d=CORE.data;out.push('Aufgaben '+n+', Rückmeldungen '+nf+', geschafft '+Object.keys(d.gk).length+', offen in Üben '+Object.keys((d.ue||{}).res||{}).length+' / '+Object.keys(d.wv).length);return out}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':1180,'height':820});er=[]
        pg.on('pageerror',lambda e:er.append(str(e)[:200]))
        await pg.goto('http://localhost:8765/grundkompetenzen.html');await pg.wait_for_timeout(800)
        for x in await pg.evaluate(JS):print(x)
        print(er);await b.close()
asyncio.run(main())
