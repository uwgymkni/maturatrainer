"""Seiten in WebKitGTK ansehen (dieselbe Technik wie Safari, aber nicht iOS)"""
import subprocess,os,json,time,base64,urllib.request,sys
env=dict(os.environ,WEBKIT_DISABLE_SANDBOX_THIS_IS_DANGEROUS='1',LIBGL_ALWAYS_SOFTWARE='1',GDK_BACKEND='x11',DISPLAY=':77',NO_PROXY='127.0.0.1,localhost',no_proxy='127.0.0.1,localhost')
X=subprocess.Popen(['Xvfb',':77','-screen','0','1400x1300x24'],stderr=subprocess.DEVNULL);time.sleep(1)
D=subprocess.Popen(['WebKitWebDriver','--port=4455'],env=env,stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1.5)
op=urllib.request.build_opener(urllib.request.ProxyHandler({}))
def rq(m,p,d=None):
    r=urllib.request.Request('http://127.0.0.1:4455'+p,method=m,data=json.dumps(d if d is not None else {}).encode() if m=='POST' else None,headers={'Content-Type':'application/json'})
    try:return json.loads(op.open(r,timeout=60).read())['value']
    except urllib.error.HTTPError as e:return {'fehler':e.read().decode()[:400]}
try:
    s=rq('POST','/session',{'capabilities':{'alwaysMatch':{'webkitgtk:browserOptions':{'binary':'/usr/lib/x86_64-linux-gnu/webkit2gtk-4.1/MiniBrowser','args':['--automation']}}}})
    if 'fehler' in s:print(s);sys.exit(1)
    S='/session/'+s['sessionId'];print(s['capabilities'].get('browserName'),s['capabilities'].get('browserVersion'))
    js=lambda c,*a:rq('POST',S+'/execute/sync',{'script':c,'args':list(a)})
    rq('POST',S+'/window/rect',{'width':1180,'height':900});L='http://127.0.0.1:8767/'
    n=0
    for h,u,w in json.loads(sys.argv[1]):
        rq('POST',S+'/url',{'url':L+'simulator.html'});js("localStorage.setItem('mt.hell',arguments[0]);localStorage.setItem('maturatrainer.v1',JSON.stringify({gk:{'AG 1.1':1,'AG 2.1':1,'FA 2.2':1,'WS 1.1':1,'AG 3.3':1}}))",h)
        rq('POST',S+'/window/rect',{'width':w,'height':900 if w>900 else 1160})
        rq('POST',S+'/url',{'url':L+u});time.sleep(5)
        print(n,h,u,js("return [innerWidth,innerHeight,document.documentElement.className,getComputedStyle(document.documentElement).filter,document.documentElement.scrollWidth-innerWidth,!!document.createElement('canvas').getContext('webgl2')]"))
        open(f'shots/w{n}.png','wb').write(base64.b64decode(rq('GET',S+'/screenshot')));n+=1
    rq('DELETE',S)
finally:
    D.terminate();X.terminate()
