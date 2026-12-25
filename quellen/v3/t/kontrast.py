"""Kontrast aller sichtbaren Schriften in der hellen Ansicht, Umkehr eingerechnet"""
import asyncio,sys,json,collections
from playwright.async_api import async_playwright
JS='''()=>{const P=s=>{const m=s.match(/[\\d.]+/g)||[0,0,0,0];return [+m[0],+m[1],+m[2],m.length>3?+m[3]:1]};
const M=c=>{const r=255-c[0],g=255-c[1],b=255-c[2],k=v=>Math.max(0,Math.min(255,v));return [k(-.574*r+1.43*g+.144*b),k(.426*r+.43*g+.144*b),k(.426*r+1.43*g-.856*b)]};
const over=(a,b)=>[0,1,2].map(i=>a[i]*a[3]+b[i]*(1-a[3]));
const L=c=>{const f=v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4};return .2126*f(c[0])+.7152*f(c[1])+.0722*f(c[2])};
const out=[];const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
while(n=w.nextNode()){const t=n.textContent.trim();if(!t||/^(script|style)$/i.test(n.parentElement.tagName))continue;const e=n.parentElement;const r=e.getBoundingClientRect();if(!r.width||!r.height||r.bottom<0||r.right<0)continue;
 const s=getComputedStyle(e);if(s.visibility==='hidden'||+s.opacity===0)continue;if(e.closest('.katex-mathml,[hidden],:disabled,[aria-hidden=true]:not(svg)')&&!e.closest('.katex-html'))continue;
 const svg=e instanceof SVGElement;let fg=P(svg?s.fill:s.color);if(svg&&s.fill==='none')continue;
 let ops=1;const bgs=[];let grad=false;for(let x=e;x;x=x.parentElement){const q=getComputedStyle(x);ops*=+q.opacity;const b=P(q.backgroundColor);if(b[3]>0){bgs.push(b);if(b[3]===1&&!grad)break}if(q.backgroundImage.includes('gradient')){const g=q.backgroundImage.match(/rgba?\\([^)]*\\)/g)||[];if(g.length){const c=P(g[Math.floor(g.length/2)]);if(c[3]>0){bgs.push(c);if(c[3]===1)break}}}}
 let bg=[5,9,18];for(const b of bgs.reverse())bg=over(b,bg);const f=over([fg[0],fg[1],fg[2],fg[3]*ops],bg);
 let k=0;for(let x=e;x;x=x.parentElement)if(getComputedStyle(x).filter.includes('invert'))k++;
 const A=k%2?M(f):f,B=k%2?M(bg):bg,a=L(A),b=L(B),c=(Math.max(a,b)+.05)/(Math.min(a,b)+.05),z=parseFloat(s.fontSize)*(svg?Math.min(3,(e.getScreenCTM()||{a:1}).a):1),gr=z>=24||(z>=18.6&&+s.fontWeight>=700);
 if(c<(gr?3:4.5)-.05)out.push([+c.toFixed(2),(e.className.baseVal??e.className)||e.tagName,(e.parentElement.className.baseVal??e.parentElement.className)||e.parentElement.tagName,t.slice(0,26),Math.round(z)])}
return out}'''
async def main():
    hell=sys.argv[1]!='dunkel';A=[]
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--no-sandbox']);c=await b.new_context(viewport={'width':1180,'height':820});await c.add_init_script("localStorage.setItem('mt.hell','%d')"%hell)
        g=await c.new_page();err=[];g.on('pageerror',lambda x:err.append(str(x)))
        await g.goto('http://localhost:8767/grundkompetenzen.html');S=await g.evaluate("MT2.all().map(x=>x.s+'-'+x.i)")
        U=['index.html','grundkompetenzen.html','grundkompetenzen.html#ag3','grundkompetenzen.html#plan','grundkompetenzen.html#checkin','simulator.html','simulator.html#knueppel','simulator.html#wind','simulator.html#voll','probematura.html','probematura.html#ueben','probematura.html#2026-05-lern','allgemeines.html']+['grundkompetenzen.html#'+s+'.'+str(k) for s in S for k in (0,1,3)]
        C=collections.OrderedDict()
        for u in U:
            await g.goto('about:blank');await g.goto('http://localhost:8767/'+u);await g.wait_for_timeout(450 if '#' in u else 1200)
            for x in await g.evaluate(JS):
                key=(str(x[1])[:40],str(x[2])[:40]);C.setdefault(key,[99,0,None,None]);v=C[key];v[1]+=1
                if x[0]<v[0]:v[0],v[2],v[3]=x[0],x[3],u
        print(len(U),'Seiten, Fehler',err[:3])
        for k,v in sorted(C.items(),key=lambda z:z[1][0]):print(v[0],v[1],k,v[2],v[3])
        await b.close()
asyncio.run(main())
