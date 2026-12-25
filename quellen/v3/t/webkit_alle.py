import re,json,sys
src=open('t/webkit.py').read();kopf,rest=src.split("    n=0\n");
exec(kopf+'''    Q="""const d=document,r=[];const f=d.querySelector('.fig'),b=d.querySelector('.body3');if(d.documentElement.scrollWidth>innerWidth+1)r.push('quer '+(d.documentElement.scrollWidth-innerWidth));
const g=f&&f.querySelector('svg,canvas');if(f){if(!g&&!d.querySelector('.textual'))r.push('kein Bild');else if(g){const q=g.getBoundingClientRect(),h=f.getBoundingClientRect();if(q.width<160||q.height<120)r.push('klein '+Math.round(q.width)+'x'+Math.round(q.height));if(q.bottom>innerHeight+2)r.push('Bild unten hinaus '+Math.round(q.bottom-innerHeight))}}
const c=d.querySelector('.ctlw');if(c&&c.scrollWidth>c.clientWidth+2)r.push('Bedienung quer '+(c.scrollWidth-c.clientWidth));if(b&&b.scrollHeight>b.clientHeight+4)r.push('scrollt '+(b.scrollHeight-b.clientHeight));
d.querySelectorAll('select').forEach(s=>{const k=getComputedStyle(s);if(s.offsetWidth)r.push('sel '+k.colorScheme+' '+k.color+' '+k.backgroundColor)});return [...new Set(r)]"""
    for w,hh in ((1180,900),(820,1160)):
        rq('POST',S+'/window/rect',{'width':w,'height':hh});rq('POST',S+'/url',{'url':L+'grundkompetenzen.html'});js("localStorage.setItem('mt.hell','1');window.F=[];addEventListener('error',e=>F.push(e.message));document.documentElement.classList.add('hell')")
        A=js("return MT2.all().map(x=>x.s+'-'+x.i)");print(w,len(A),'Stationen');time.sleep(1)
        for a in A:
            for k in (0,1):
                js("location.hash=arguments[0]",a+'.'+str(k));time.sleep(.32);r=js(Q)
                if r:print('  ',a,k,r)
        print('Skriptfehler',js("return F"))
        for u in ('index.html','simulator.html','simulator.html#knueppel','simulator.html#wind','simulator.html#tank','simulator.html#voll','probematura.html','probematura.html#ueben','probematura.html#2026-05-lern','allgemeines.html','grundkompetenzen.html#plan','grundkompetenzen.html#checkin'):
            rq('POST',S+'/url',{'url':L+u});time.sleep(1.2);r=js(Q)
            if r:print('  ',u,r)
    rq('DELETE',S)
'''+rest[rest.index('finally:'):])
