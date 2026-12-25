exec(open('relief.py').read().split('# Höhe aus')[0])
import random
rng=np.random.default_rng(7)
def noise(oct0,n,gain=.5,ridge=False):
    out=np.zeros((H,W),np.float32);a=1;f=oct0;tot=0
    for i in range(n):
        g=rng.standard_normal((int(H/W*f)+3,f+3)).astype(np.float32)
        z=cv2.resize(g,(int(W*(f+3)/f),int(H*(int(H/W*f)+3)/(H/W*f))),interpolation=cv2.INTER_CUBIC)[:H,:W]
        z=np.tanh(z*.7)
        out+=a*((1-np.abs(z)*1.6) if ridge else z);tot+=a;a*=gain;f=int(f*2.05)
    return out/tot
hue=(s[:,:,0]-s[:,:,2]);mt=np.clip((hue+22)/62,0,1)                      # blau (tief) -> rosa (hoch)
mt=cv2.GaussianBlur(mt,(0,0),1.6)**1.15;big=cv2.GaussianBlur(mt,(0,0),22)
# Zentralalpen höher (Hohe Tauern, Ötztal), nach Osten niedriger
mx,my=np.meshgrid(np.arange(W),np.arange(H));lon=(X0+mx/W*(X1-X0))/KX+LON0;lat=LAT0+(Y1-my/H*(Y1-Y0))/KY
main=np.exp(-((lat-47.05+(lon-12)*-.03)/.42)**2)*np.clip((15.6-lon)/3.2,.25,1)
rid=noise(64,5,.6,True);fine=noise(190,3,.55,True)
h=mt*(.42+.75*main)*(.72+.75*np.clip(rid,-.4,1)+.22*fine)+big*.22*(.4+main)+.03*noise(20,4)
# Täler: Flüsse und Orte
riv=np.zeros((H,W),np.uint8)
R1=J('ne_10m_rivers_lake_centerlines.json')+J('ne_10m_rivers_europe.json')
lines(R1,lambda p:True,1,255,riv)
D=cv2.distanceTransform((riv<100).astype(np.uint8),cv2.DIST_L2,5)*.5     # km
C=json.load(open('cities.json'))
tn=np.zeros((H,W),np.uint8)
for c in C:
    x,y=int(px(c['x'])),int(py(c['y']))
    if 0<=x<W and 0<=y<H:tn[y,x]=255
Dt=cv2.distanceTransform((tn<100).astype(np.uint8),cv2.DIST_L2,5)*.5
val=np.minimum(1,.16+np.minimum(D/5,1)**1.1);vt=np.minimum(1,.62+.5*np.minimum(cv2.GaussianBlur(Dt,(0,0),5)/5,1))
h=np.clip(h,0,None)*cv2.GaussianBlur(np.minimum(val,vt).astype(np.float32),(0,0),1.6)
lk=np.zeros((H,W),np.uint8);polys(J('ne_10m_lakes.json')+J('ne_10m_lakes_europe.json'),lk,255)
h=h*(1-lk/255.*.98);h=cv2.GaussianBlur(h.astype(np.float32),(0,0),.8);h/=np.percentile(h,99.9);h=np.clip(h,0,1.15)
np.save('h.npy',h)
# Maske Österreich
at=np.zeros((H,W),np.uint8);cs=J('ne_10m_admin_0_countries.json');AT=[f for f in cs if f['properties'].get('ADM0_A3')=='AUT'];polys(AT,at,255)
# Boden backen, doppelt so fein
S=2;hb=cv2.resize(h,(W*S,H*S),interpolation=cv2.INTER_CUBIC)
extra=cv2.resize(noise(300,3,.55,True),(W*S,H*S),interpolation=cv2.INTER_CUBIC);hb=hb+extra*.035*np.clip(hb*2,0,1)
gy,gx=np.gradient(hb*54);nz=1/np.sqrt(gx**2+gy**2+1);L=np.array([-.62,-.50,.60]);L/=np.linalg.norm(L)
sh=np.clip((-gx*L[0]-gy*L[1]+L[2])*nz,0,1)
ao=np.clip(1-(cv2.GaussianBlur(hb,(0,0),14)-hb)*1.5,.45,1.15)
flat=np.array([14,26,46.]);rock=np.array([58,82,122.]);snow=np.array([176,200,236.])
t=np.clip(hb*1.5,0,1)[...,None];sn=np.clip((hb-.62)/.28,0,1)[...,None]
col=flat*(1-t)+rock*t;col=col*(1-sn)+snow*sn
col=col*(.16+1.05*sh[...,None]**1.25)*ao[...,None]
atb=cv2.GaussianBlur(cv2.resize(at,(W*S,H*S)),(0,0),1.5)[...,None]/255.
col=col*(.42+.58*atb)
big_=lambda im,k=0:cv2.resize(im,(W*S,H*S),interpolation=cv2.INTER_CUBIC).astype(np.float32)[...,None]/255.
r2=np.zeros((H*S,W*S),np.uint8);W0,H0=W,H
W,H=W0*S,H0*S
lines(R1,lambda p:(p.get('scalerank') or 9)<=7,2,150,r2);l2=np.zeros((H,W),np.uint8);polys(J('ne_10m_lakes.json')+J('ne_10m_lakes_europe.json'),l2,255)
wtr=np.maximum(r2*.75,l2)[...,None]/255.;col=col*(1-wtr)+np.array([44,74,118.])*wtr*(.55+.45*atb)
bd=np.zeros((H,W),np.uint8)
for f in AT:
    for p in f['geometry']['coordinates'] if f['geometry']['type']=='MultiPolygon' else [f['geometry']['coordinates']]:
        a=np.array([[px(q[0]),py(q[1])] for q in p[0]]);cv2.polylines(bd,[np.round(a*8).astype(np.int32)],True,255,2,cv2.LINE_AA,3)
gl=cv2.GaussianBlur(bd,(0,0),9).astype(np.float32)[...,None]/255.*.42+bd[...,None]/255.*.34
col=col+np.array([96,150,210.])*gl
col=np.clip(col,0,255).astype(np.uint8);Image.fromarray(col).save('boden.jpg',quality=82,subsampling=0)
W,H=W0,H0
Image.fromarray(np.clip(cv2.resize(h,(352,190),interpolation=cv2.INTER_AREA)/1.15*255,0,255).astype(np.uint8)).save('hoehe.png')
# Städte der Kernroute
T=[('Knittelfeld',14.829,47.215),('Bruck an der Mur',15.272,47.41),('Graz',15.439,47.07),('Leibnitz',15.54,46.782),('Wolfsberg',14.843,46.84),('Klagenfurt',14.308,46.624),('Villach',13.85,46.612),('Lienz',12.77,46.83),('Innsbruck',11.394,47.265),('Landeck',10.567,47.14),('Bregenz',9.747,47.503),('Reutte',10.717,47.487),('Kufstein',12.167,47.583),('Zell am See',12.796,47.324),('Salzburg',13.044,47.8),('Bad Ischl',13.62,47.712),('Linz',14.286,48.306),('Zwettl',15.167,48.607),('St. Pölten',15.626,48.204),('Mürzzuschlag',15.672,47.606),('Oberwart',16.203,47.288),('Eisenstadt',16.523,47.846),('Wien',16.373,48.208)]
K=lambda lon,la:((lon-LON0)*KX,(la-LAT0)*KY)
TK=np.array([K(a,b) for _,a,b in T])
ix=lambda x,y:(min(W-1,max(0,int((x-X0)/(X1-X0)*W))),min(H-1,max(0,int((Y1-y)/(Y1-Y0)*H))))
P=[]
def add(x,y,s,w):
    if not(X0+4<x<X1-4 and Y0+4<y<Y1-4):return
    i,j=ix(x,y);inn=at[j,i]>127
    r=int(np.argmin(((TK-[x,y])**2).sum(1))) if inn else 255
    P.append((x,y,s,r,w))
seen=set()
for c in sorted(C,key=lambda c:-c['p']):
    x,y=K(c['x'],c['y']);p=max(c['p'],700);inn=c['c']=='AT'
    if not inn and p<2500:continue
    key=(round(x/1.2),round(y/1.2))
    if key in seen:continue
    seen.add(key)
    k=int(min(520,max(2,p**.62/(11 if inn else 26))));sg=.24*np.sqrt(p/1000)+.35
    i,j=ix(x,y);h0=h[j,i];add(x,y,2.0+min(3.2,np.log10(p)-2.6),.35)
    n=0;tr=0
    while n<k and tr<k*6:
        tr+=1;a=rng.normal(0,sg*(.55 if rng.random()<.6 else 1.25),2);X,Y=x+a[0],y+a[1];i,j=ix(X,Y)
        if h[j,i]>h0+.10 and rng.random()<.9:continue
        add(X,Y,.75+rng.random()**2*1.1,rng.random());n+=1
for f in J('ne_10m_roads.json'):
    g=f['geometry']
    if not g:continue
    for c in (g['coordinates'] if g['type']=='MultiLineString' else [g['coordinates']]):
        a=np.array([K(q[0],q[1]) for q in c])
        if a[:,0].max()<X0 or a[:,0].min()>X1 or a[:,1].max()<Y0 or a[:,1].min()>Y1:continue
        d=np.r_[0,np.cumsum(np.hypot(*np.diff(a,axis=0).T))]
        for u in np.arange(0,d[-1],2.1 if (f['properties'].get('type') or '').find('Major')>=0 else 3.6):
            u+=rng.normal(0,.5);X=np.interp(u,d,a[:,0])+rng.normal(0,.18);Y=np.interp(u,d,a[:,1])+rng.normal(0,.18);add(X,Y,.55+.35*rng.random(),rng.random())
P=np.array(P);print('Lichter',len(P),'AT',(P[:,3]<255).sum(),np.bincount(P[P[:,3]<255][:,3].astype(int)))
b=np.zeros(len(P),dtype=[('x','<i2'),('y','<i2'),('s','u1'),('r','u1'),('w','u1'),('t','u1')])
b['x']=np.round(P[:,0]*40);b['y']=np.round(P[:,1]*40);b['s']=np.clip(P[:,2]*40,0,255);b['r']=P[:,3];b['w']=P[:,4]*255;b['t']=rng.integers(0,256,len(P))
b.tofile('lichter.bin')
json.dump([[n,round(x,1),round(y,1)] for (n,_,_),(x,y) in zip(T,TK)],open('staedte.json','w'),ensure_ascii=False)
# Vorschau
pv=np.array(Image.open('boden.jpg')).astype(np.float32);g=np.zeros(pv.shape[:2],np.float32)
for x,y,sz,r,w in P:
    i=int((x-X0)/(X1-X0)*W*S);j=int((Y1-y)/(Y1-Y0)*H*S)
    if 0<=i<W*S and 0<=j<H*S:g[j,i]+=sz*(1 if r<255 else .4)
gg=cv2.GaussianBlur(g,(0,0),1.1)*300+cv2.GaussianBlur(g,(0,0),7)*700
pv=np.clip(pv+gg[...,None]*np.array([1,.72,.38]),0,255).astype(np.uint8);Image.fromarray(pv).resize((1408,760),Image.LANCZOS).save('/home/claude/v3/shots/pv.jpg',quality=88)
