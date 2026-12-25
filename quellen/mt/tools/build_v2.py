"""Baut die Version 2 des Maturatrainers nach site2/: Kopie von site/, neue Startseite, Lernen in Schritten, lokale Schrift B612, klare Bezeichnungen."""
import re,shutil,glob,os,json,sys,importlib.util
R='/home/claude/mt/';S=R+'site/';D=R+'site2/';V=R+'v2/'
if os.path.exists(D):shutil.rmtree(D)
shutil.copytree(S,D)
os.makedirs(D+'vendor/fonts',exist_ok=True)
for f in glob.glob('/tmp/fonts/*/package/files/*latin-*.woff2'):
    b=os.path.basename(f)
    if re.search(r'-latin-(400-normal|700-normal|400-italic)\.woff2$',b) and not (b.startswith('b612-mono') and 'italic' in b): shutil.copy(f,D+'vendor/fonts/'+b)
for f in ['v2.css','v2-lernen.css','v2.js','index.html']: shutil.copy(V+f,D+f)
# Verzeichnis aller Stationen für Startseite und "Weiter mit"
G=['ag1','ag2','ag3','ag4','fa1','fa2','fa3','fa4','fa5','fa6','an1','an2','an3','an4','ws1','ws2','ws3','t2'];idx={}
H=json.load(open(R+'gk/haeufig.json'))
# Minuten: 5 je Abbildung mit Aufträgen, 3 je Aufgabe, 2 je Denkfalle oder Beispiel
def minuten(s):
    n={};[n.__setitem__(b['t'],n.get(b['t'],0)+1) for b in s['blocks'] if not b.get('heft')]
    return 2+5*n.get('widget',0)+3*(n.get('check',0)+n.get('zuord',0))+2*(n.get('falle',0)+n.get('weg',0))
for g in G:
    spec=importlib.util.spec_from_file_location('c'+g,R+'gk/%s_content.py'%g);m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
    idx[g]=[{'gk':s['gk'],'t':s['title'],'z':s.get('ziel',''),'n':H.get(s['gk'],{}).get('n',0),'p':H.get(s['gk'],{}).get('p',0),'m':minuten(s)} for s in m.GROUP['stations']]
open(D+'gk-index.js','w').write('window.GKIDX='+json.dumps(idx,ensure_ascii=False,separators=(',',':'))+';\n')
print('Stationen',sum(len(v) for v in idx.values()))
NAV=lambda cur:'<nav class="main" aria-label="Bereiche">'+''.join('<a href="%s"%s>%s</a>'%(h,' aria-current="page"' if k==cur else '',t) for k,h,t in [('gk','grundkompetenzen.html','Lernen'),('ue','probematura.html#ueben','Üben'),('pm','probematura.html','Probematura'),('al','allgemeines.html','Prüfungstipps')])+'</nav>'
def fonts(s):
    s=re.sub(r'<link[^>]*fonts\.(googleapis|gstatic)[^>]*>\n?','',s)
    s=s.replace("'Space Grotesk'","'B612'").replace('"Space Grotesk"','"B612"')
    s=re.sub(r"(?<![A-Za-zÄÖÜäöüß])Inter(?=\s*[,;'\"}])","B612",s)
    return s
def sub1(s,a,b,n=1):
    assert s.count(a)>=n,(a[:70],s.count(a));return s.replace(a,b)
# ---- Lernen
p=D+'grundkompetenzen.html';s=open(p).read();patch=open(V+'gk_patch.js').read()
ov=patch.split('/*@@OVERVIEW*/')[1].split('/*@@RENDERGROUP*/')[0];rg=patch.split('/*@@RENDERGROUP*/')[1]
a=s.index('function overview(){');b=s.index('function openGroup(');s=s[:a]+ov.strip()+'\n\n'+s[b:]
a=s.index('function renderGroup(G,st){');b=s.index('\nfunction block(b,id){');s=s[:a]+rg.strip()+'\n'+s[b:]
s=sub1(s,"function openGroup(slug,st){","function openGroup(slug,st){if(CUR&&CUR.slug===slug&&$('st-1')){CUR.show(st?+st:null);return}")
s=sub1(s,r"(?:-(\d))?$/i",r"(?:-(\d+))?$/i")
s=sub1(s,"if(i>=list.length){box.className='auf ok';","if(i>=list.length){fig.__auDone=true;fig.dispatchEvent(new CustomEvent('aufdone',{bubbles:true}));box.className='auf ok';")
s=sub1(s,"i=0;solved=false;data.au[key]=0;","i=0;solved=false;fig.__auDone=false;data.au[key]=0;")
s=sub1(s,"Matura-Check · '","Matura-Aufgabe: '");s=sub1(s,"Matura-Aufgabe: '+b.src+'","'+(/^(nach )?SRP /.test(b.src)?'Matura-Aufgabe: ':'Aufgabe ')+b.src+'");s=sub1(s,"Durchgerechnet · '","Vorgerechnet: '")
s=sub1(s,"<script>\n(function(){\nconst KEY=","<script src=\"gk-index.js\"></script>\n<script src=\"v2.js\"></script>\n<script>\n(function(){\nconst KEY=")
s=sub1(s,"<title>Grundkompetenzen · Maturatrainer Mathematik</title>","<title>Lernen · Maturatrainer Mathematik</title>")
s=re.sub(r'<nav class="main"[^>]*>.*?</nav>',NAV('gk'),s,count=1)
s=fonts(s);s=sub1(s,'</head>','<link rel="stylesheet" href="v2.css">\n<link rel="stylesheet" href="v2-lernen.css">\n</head>')
open(p,'w').write(s)
# ---- Probematura und Prüfungstipps: Schrift, Kopfzeile, Bezeichnungen
p=D+'probematura.html';s=open(p).read()
s=re.sub(r'<nav class="main"[^>]*>.*?</nav>',NAV('pm'),s,count=1)
s=s.replace('Im Lernflug gibt es','Mit Hilfe gibt es').replace('Lernflug mit Tipps','Modus mit Hilfe, Tipps').replace('>Lernflug<','>Mit Hilfe<')
print('Lernflug übrig:',s.count('Lernflug'))
s=fonts(s);s=sub1(s,'</head>','<link rel="stylesheet" href="v2.css">\n</head>');open(p,'w').write(s)
p=D+'allgemeines.html';s=open(p).read()
s=re.sub(r'<nav class="main"[^>]*>.*?</nav>',NAV('al'),s,count=1)
s=s.replace('Briefing vor dem ersten Flug','Prüfungstipps').replace(', Briefing komplett',', alles gelesen').replace('Briefing','Prüfungstipps')
s=fonts(s);s=sub1(s,'</head>','<link rel="stylesheet" href="v2.css">\n</head>');open(p,'w').write(s)
# ---- Schrift in den Abbildungen
n=0
for f in glob.glob(D+'*.js'):
    s=open(f).read();t=re.sub(r"(?<![A-Za-zÄÖÜäöüß])Inter(?=\s*[,;'\"}])","B612",s.replace("'Space Grotesk'","'B612'"))
    if t!=s:open(f,'w').write(t);n+=1
print('JS mit Schriftwechsel:',n)
left=[(os.path.basename(f),len(re.findall(r"Space Grotesk|googleapis|(?<![A-Za-zÄÖÜäöüß])Inter(?=\s*[,;'\"}])",open(f).read()))) for f in glob.glob(D+'*.html')+glob.glob(D+'*.js')]
print('Reste alter Schriften:',[x for x in left if x[1]])
print('Dateien',sum(len(fs) for _,_,fs in os.walk(D)))
