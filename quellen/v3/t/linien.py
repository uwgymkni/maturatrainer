"""Sind Linien und Schrift in Abbildungen sichtbar? Alle Stationen, alle Seiten, hell oder dunkel.
   Misst je sichtbarem SVG-Element den Kontrast der Linienfarbe zur Fläche dahinter, Umkehrungen eingerechnet."""
import asyncio,sys,json
from playwright.async_api import async_playwright
JS='''()=>{const P=s=>{const m=(s||'').match(/[\\d.]+/g);if(!m)return null;return [+m[0],+m[1],+m[2],m.length>3?+m[3]:1]};
const M=c=>{const r=255-c[0],g=255-c[1],b=255-c[2],k=v=>Math.max(0,Math.min(255,v));return [k(-.574*r+1.43*g+.144*b),k(.426*r+.43*g+.144*b),k(.426*r+1.43*g-.856*b)]};
const over=(a,b)=>[0,1,2].map(i=>a[i]*a[3]+b[i]*(1-a[3]));const L=c=>{const f=v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4};return .2126*f(c[0])+.7152*f(c[1])+.0722*f(c[2])};
const grund=e=>{const bgs=[];for(let x=e;x;x=x.parentElement){const q=getComputedStyle(x);const b=P(q.backgroundColor);if(b&&b[3]>0){bgs.push(b);if(b[3]===1)break}}let bg=[5,9,18];for(const b of bgs.reverse())bg=over(b,bg);return bg};
const out=[];document.querySelectorAll('.body3 svg').forEach(s=>{const r=s.getBoundingClientRect();if(r.width<60||r.height<40||getComputedStyle(s).visibility==='hidden')return;if(s.closest('.katex,[hidden]'))return;
 let k=0;for(let x=s;x;x=x.parentElement)if(getComputedStyle(x).filter.includes('invert'))k++;const bg0=grund(s),bg=k%2?M(bg0):bg0;let n=0,schw=0,best=1;
 s.querySelectorAll('path,line,polyline,polygon,circle,text,rect,ellipse').forEach(e=>{const q=getComputedStyle(e);if(q.visibility==='hidden'||q.display==='none'||+q.opacity===0)return;const bb=e.getBoundingClientRect();if(!bb.width&&!bb.height)return;
  const isT=e.tagName==='text';let col=isT?P(q.fill):(q.stroke&&q.stroke!=='none'?P(q.stroke):null);const sw=parseFloat(q.strokeWidth)||0;if(!col||(!isT&&sw<1.2))return;let op=+q.opacity*(isT?+q.fillOpacity:+q.strokeOpacity);for(let x=e.parentElement;x&&x!==s.parentElement;x=x.parentElement)op*=+getComputedStyle(x).opacity;
  const f0=over([col[0],col[1],col[2],col[3]*op],bg0),f=k%2?M(f0):f0;const a=L(f),b=L(bg),c=(Math.max(a,b)+.05)/(Math.min(a,b)+.05);n++;if(c>best)best=c;if(c<1.5)schw++});
 if(n)out.push({n,schw,best:+best.toFixed(2),w:Math.round(r.width),papier:L(bg)>.5})});return out}'''
async def main():
    hell=sys.argv[1]=='hell';
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--no-sandbox']);c=await b.new_context(viewport={'width':1180,'height':820});await c.add_init_script("if(location.protocol!='about:')localStorage.setItem('mt.hell','%d')"%hell);g=await c.new_page();e=[];g.on('pageerror',lambda x:e.append(str(x)))
        L='http://localhost:8767/';await g.goto(L+'grundkompetenzen.html');A=await g.evaluate("MT2.all().map(x=>x.s+'-'+x.i)");bad=[];n=0
        for a in A:
            await g.goto('about:blank');await g.goto(L+'grundkompetenzen.html#'+a);await g.wait_for_timeout(450);m=await g.evaluate("document.querySelectorAll('.strecke button').length")
            for k in range(m-1):
                await g.evaluate("h=>location.hash=h",a+'.'+str(k));await g.wait_for_timeout(300)
                for r in await g.evaluate(JS):
                    n+=1
                    if r['best']<2.2 or (r['schw']>r['n']*.5 and r['n']-r['schw']<3):bad.append((a,k,r))
        print('hell' if hell else 'dunkel',n,'Abbildungen, schlecht sichtbar:',len(bad),'Fehler',e[:2]);[print('  ',x) for x in bad[:30]]
        await b.close()
asyncio.run(main())
