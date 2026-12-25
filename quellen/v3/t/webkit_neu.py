"""WebKit (Technik von Safari): die neuen Teile der zweiten Lieferung. Zweispaltige Aufgaben mit Bild, erste Station, neue Aufgaben, Startseite."""
import re,json,sys
src=open('t/webkit.py').read();kopf,rest=src.split("    n=0\n")
exec(kopf+'''    Q="""const d=document,b=d.querySelector('.body3'),p=d.querySelector('.paper'),a=d.querySelector('.paper>.abb'),q=d.querySelector('.paper .qq');if(!p)return 'keine Aufgabe';const ar=a&&a.getBoundingClientRect(),qr=q.getBoundingClientRect();
return {scrollt:b.scrollHeight-b.clientHeight,quer:d.documentElement.scrollWidth-innerWidth,bild:ar?Math.round(ar.width)+'x'+Math.round(ar.height):'',nebeneinander:ar?qr.left>ar.right-2:null,frageBreit:Math.round(qr.width),kopf:d.querySelector('.paper .src').innerText.replace(/\\\\n/g,' / '),linkHoch:(d.querySelector('.paper .src a')||{}).offsetHeight}"""
    rq('POST',S+'/url',{'url':L+'grundkompetenzen.html'});js("window.F=[];addEventListener('error',e=>F.push(e.message))")
    for w,hh in ((1180,900),(820,1160)):
        rq('POST',S+'/window/rect',{'width':w,'height':hh});print('Fenster',js("return [innerWidth,innerHeight]"))
        for a in ('fa1-7.4','ws3-2.7','an3-3.5','an3-3.6','an3-3.7','an4-3.9','an4-3.10','an1-3.5','fa6-3.3','t2-2.4','ag1-1.5','ag3-4.6','fa5-5.5'):
            js("location.hash=arguments[0]",a);time.sleep(.5);print('  ',a,js(Q))
        js("location.hash='ag1-1.0'");time.sleep(.6);print('   AG 1.1 Tippknöpfe',js("return [...document.querySelectorAll('.auf-t .chip')].map(b=>b.offsetWidth+'x'+b.offsetHeight).join(' ')+' | '+document.querySelector('.auf-t').className"))
        js("document.querySelector('.auf [data-tp=\\"1\\"]').click()");time.sleep(.3);js("document.querySelector('.ctlw [data-z=\\"2\\"]').click()");time.sleep(.4)
        print('   AG 1.1 nach Tipp auf −√169:',js("return [location.hash,[...document.querySelectorAll('.fig svg text')].map(t=>t.textContent).join(' '),[...document.querySelectorAll('.ctlw .btn')].map(b=>b.offsetWidth+'x'+b.offsetHeight).slice(0,3).join(' '),document.querySelector('.body3').scrollHeight-document.querySelector('.body3').clientHeight]"))
        open(f'shots/wk_ag11_{w}.png','wb').write(base64.b64decode(rq('GET',S+'/screenshot')))
        js("location.hash='an3-3.7'");time.sleep(.6);open(f'shots/wk_an33_{w}.png','wb').write(base64.b64decode(rq('GET',S+'/screenshot')))
        print('   Skriptfehler',js("return F"))
    rq('POST',S+'/url',{'url':L+'index.html'});js("localStorage.setItem('maturatrainer.v1',JSON.stringify({gk:{'AG 1.1':1,'AG 2.1':1,'FA 2.2':1,'WS 1.1':1,'AG 3.3':1},v3:{checkin:22,checkinFertig:1}}))");rq('POST',S+'/url',{'url':L+'index.html'});time.sleep(4)
    print('Startseite Leiste:',js("return document.querySelector('.dk-l').innerText.replace(/\\\\s+/g,' ')+' | hoch '+document.querySelector('.dk-l').offsetHeight+' | quer '+(document.documentElement.scrollWidth-innerWidth)"))
    print('Kopf:',js("return [document.querySelector('link[rel=manifest]').href.split('/').pop(),document.querySelector('meta[name=theme-color]').content,matchMedia('(display-mode: standalone)').matches]"))
    rq('POST',S+'/url',{'url':L+'grundkompetenzen.html#plan'});time.sleep(1.5);print('Wochenplan Zeilen:',js("return document.querySelectorAll('.pl-r li').length+' | '+[...document.querySelectorAll('.pl-r li.pm')].length+' Probewochen | quer '+(document.documentElement.scrollWidth-innerWidth)"))
    rq('DELETE',S)
'''+rest[rest.index('finally:'):])
