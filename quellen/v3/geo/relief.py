# Relief: echtes Großrelief (Natural Earth Shaded Relief, ~3,7 km) + Gratrauschen, an echten Flüssen, Seen und Orten zu Tälern abgesenkt
import json,numpy as np,cv2
from PIL import Image
Image.MAX_IMAGE_PIXELS=None
LON0,LAT0=13.35,47.7;KX=np.cos(np.radians(47.6))*111.32;KY=111.32
X0,X1,Y0,Y1=-352,352,-190,190     # km
W,H=1408,760                       # 0,5 km je Bildpunkt
px=lambda lon:((lon-LON0)*KX-X0)/(X1-X0)*W
py=lambda lat:(Y1-(lat-LAT0)*KY)/(Y1-Y0)*H
def lines(fs,want,wid,val,img):
    for f in fs:
        g=f['geometry']
        if not g or not want(f['properties']):continue
        C=g['coordinates'] if g['type'].startswith('Multi') else [g['coordinates']]
        for c in C:
            a=np.array([[px(p[0]),py(p[1])] for p in c]);
            if a[:,0].max()<-50 or a[:,0].min()>W+50 or a[:,1].max()<-50 or a[:,1].min()>H+50:continue
            cv2.polylines(img,[np.round(a*8).astype(np.int32)],False,val,wid,cv2.LINE_AA,3)
def polys(fs,img,val):
    for f in fs:
        g=f['geometry'];
        if not g:continue
        P=g['coordinates'] if g['type']=='MultiPolygon' else [g['coordinates']]
        for p in P:
            a=np.array([[px(q[0]),py(q[1])] for q in p[0]])
            if a[:,0].max()<0 or a[:,0].min()>W or a[:,1].max()<0 or a[:,1].min()>H:continue
            cv2.fillPoly(img,[np.round(a*8).astype(np.int32)],val,cv2.LINE_AA,3)
J=lambda n:json.load(open(n))['features']
et=np.array(Image.open('bm/mpl_toolkits/basemap_data/etopo1.jpg').convert('RGB')).astype(np.float32)
sr=np.array(Image.open('bm/mpl_toolkits/basemap_data/shadedrelief.jpg').convert('RGB')).astype(np.float32)
def crop(im):
    h,w=im.shape[:2];mx,my=np.meshgrid(np.arange(W),np.arange(H))
    lon=(X0+(mx+.5)/W*(X1-X0))/KX+LON0;lat=LAT0+(Y1-(my+.5)/H*(Y1-Y0))/KY
    return cv2.remap(im,((lon+180)/360*w-.5).astype(np.float32),((90-lat)/180*h-.5).astype(np.float32),cv2.INTER_CUBIC)
e,s=crop(et),crop(sr)
cv2.imwrite('e.png',e[:,:,::-1]);cv2.imwrite('s.png',s[:,:,::-1])
# Höhe aus der Farbe von ETOPO1: grün tief, gelb/braun mittel, rot/weiß hoch -> als Rang entlang der Farbskala
hsv=cv2.cvtColor(np.clip(e,0,255).astype(np.uint8),cv2.COLOR_RGB2HSV);print('hue',np.percentile(hsv[:,:,0],[1,25,50,75,99]),'val',np.percentile(hsv[:,:,2],[1,25,50,75,99]),'sat',np.percentile(hsv[:,:,1],[1,25,50,75,99]))
