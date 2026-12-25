import sys
from PIL import Image
out,cols,*f=sys.argv[1:];cols=int(cols);I=[Image.open(x).convert('RGB') for x in f];w=max(i.width for i in I);h=max(i.height for i in I);r=-(-len(I)//cols);W=Image.new('RGB',(cols*(w+16),r*(h+16)),'#777')
for k,i in enumerate(I):W.paste(i,((k%cols)*(w+16),(k//cols)*(h+16)))
W.save(out,quality=88)
