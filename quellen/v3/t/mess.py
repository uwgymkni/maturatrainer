"""Alle Stationen, alle Seiten: Textmenge, Schriftgrößen, Tippziele, Bilder auf Papier"""
import asyncio,sys,json,collections,statistics as st
from playwright.async_api import async_playwright
W,H=map(int,(sys.argv[1] if len(sys.argv)>1 else '1180x820').split('x'))
JS='''()=>{const vis=e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>0&&r.height>0&&s.visibility!=='hidden'&&+s.opacity>0};
const main=document.querySelector('.body3')||document.body;const cur=document.querySelector('.strecke .cur');const R={typ:cur?cur.textContent.trim():'?'};
const c=main.cloneNode(true);c.querySelectorAll('.katex-mathml,svg,script,style').forEach(x=>x.remove());R.w=(c.innerText||'').trim().split(/\\s+/).filter(Boolean).length;
let kl=0,mn=99;const w=document.createTreeWalker(main,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){const t=n.textContent.trim();if(!t)continue;const e=n.parentElement;if(!vis(e)||e.closest('.katex,svg'))continue;const f=parseFloat(getComputedStyle(e).fontSize);if(f<mn)mn=f;if(f<13.5)kl++}R.kl=kl;R.mn=mn;
let svgkl=0;main.querySelectorAll('svg text').forEach(e=>{if(!vis(e))return;const m=e.getScreenCTM();const f=parseFloat(getComputedStyle(e).fontSize)*(m?m.a:1);if(f<11.5)svgkl++});R.svgkl=svgkl;
const T=[];document.querySelectorAll('button,a,select,input,[role=button],label:has(input)').forEach(e=>{if(!vis(e)||e.disabled)return;const r=e.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;if(Math.min(r.width,r.height)<40)T.push([(e.className.baseVal??e.className)||e.tagName,Math.round(r.width),Math.round(r.height)])});R.ziel=T;
const L=c=>{const m=(c.match(/[\\d.]+/g)||[0,0,0]).map(Number);const f=v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4};const a=m.length>3?m[3]:1;const k=m.slice(0,3).map(v=>v*a+255*(1-a));return .2126*f(k[0])+.7152*f(k[1])+.0722*f(k[2])};
let bl=0,ges=0;document.querySelectorAll('.blatt svg, .paperq svg').forEach(s=>{if(!vis(s))return;s.querySelectorAll('path,line,polyline,circle,text,rect').forEach(e=>{const q=getComputedStyle(e);const col=e.tagName==='text'?q.fill:(q.stroke!=='none'?q.stroke:q.fill);if(!col||col==='none')return;ges++;const l=L(col);if((1.05)/(l+.05)<1.6)bl++})});R.blass=[bl,ges];
R.fig=!!main.querySelector('.fig svg,.fig canvas');R.scroll=main.scrollHeight-main.clientHeight;R.sel=main.querySelectorAll('select').length;R.cb=main.querySelectorAll('input[type=checkbox],input[type=radio]').length;R.inp=main.querySelectorAll('input[type=text],input:not([type]),textarea,input[type=number]').length;return R}'''
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--no-sandbox']);c=await b.new_context(viewport={'width':W,'height':H});g=await c.new_page();e=[];g.on('pageerror',lambda x:e.append(str(x)))
        L='http://localhost:8767/';await g.goto(L+'grundkompetenzen.html');A=await g.evaluate("MT2.all().map(x=>[x.s+'-'+x.i,x.gk||x.code||'',x.t||x.title||''])");K=await g.evaluate("typeof KERN!=='undefined'?KERN:(MT2.kern?MT2.kern():[])")
        out={}
        for a,gk,t in A:
            await g.goto('about:blank');await g.goto(L+'grundkompetenzen.html#'+a);await g.wait_for_timeout(500);n=await g.evaluate("document.querySelectorAll('.strecke button').length");S=[]
            for k in range(n-1):
                await g.evaluate("h=>location.hash=h",a+'.'+str(k));await g.wait_for_timeout(330);S.append(await g.evaluate(JS))
            out[a]={'gk':gk,'t':t,'s':S}
        json.dump({'A':A,'K':K,'out':out,'err':e},open('/tmp/mess_%dx%d.json'%(W,H),'w'));print(len(A),'Stationen',sum(len(v['s']) for v in out.values()),'Seiten',e[:2],K)
        await b.close()
asyncio.run(main())
