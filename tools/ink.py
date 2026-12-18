import sys,random
from pathlib import Path
from PIL import Image,ImageDraw,ImageFilter
import numpy as np
p=Path(sys.argv[1]);np.random.seed(364);random.seed(730);U=random.uniform
def noise(w,h,s=1,d=1):
    return np.asarray(Image.fromarray(np.float32(np.random.normal(0,1,(int(h/d),int(w/s))))).resize((w,h),Image.Resampling.BILINEAR))
def png(a):return Image.fromarray(np.uint8(np.clip(a,0,255)))
w,h=800,540
gr=noise(w,h)*.77+noise(w,h,2.3,2.5)*.68+noise(w,h,5,6)*.33+noise(w,h,33,27)*.14+noise(w,h,17,1)*.22
gr=np.clip(2-gr*6,0,40)+np.clip((gr-1.36)*315,0,255)
im=Image.new('L',(w,h),0);d=ImageDraw.Draw(im)
for j in range(160):
    x=U(0,w);y=U(0,h);l=U(1,93);d.line((x,y,x+l,y+l*U(-.92,.02)),fill=random.randrange(5,109),width=1)
png(255-gr-np.asarray(im)).quantize(12).save(p/'damage.png',optimize=True)
w,h=570,138
im=Image.new('L',(w,h),0);d=ImageDraw.Draw(im)
def jag(a,b,c,e,n,m,k):
    for i in range(n):
        t=i/n
        yield a+(c-a)*t+U(-m,m),b+(e-b)*t+U(-k,k)
def border(coords):
    q=[]
    for start,end in zip(coords,coords[1:]+[coords[0]]):
        a,b=start;c,e=end
        q+=list(jag(a,b,c,e,round((abs(c-a)+abs(e-b))*.41),2.9,1.72))
    d.polygon(q,fill=255)
border([(11,6),(566,1),(560,130),(4,135)])
a=np.array(im).astype('float32')
n=noise(w,h)*.58+noise(w,h,2.3,2.1)*.44+noise(w,h,10,1)*.24
png(a-np.maximum(0,(n-1.2)*195)-n*8).quantize(9).save(p/'box.png',optimize=True)
w,h=640,640
grain=noise(w,h)*10+noise(w,h,3,3)*8+noise(w,h,9,9)*3+noise(w,h,41,37)*4+noise(w,h,130,55)*3
png(134+grain).quantize(16).save(p/'paper.png',optimize=True)
w,h=980,80
im=Image.new('L',(w,h),0);d=ImageDraw.Draw(im)
border([(2,52),(145,30),(531,14),(820,22),(974,33),(738,36),(556,40),(356,43),(126,58),(26,58)])
border([(58,67),(334,36),(867,18),(928,21),(504,43)])
for i in range(61):
    x=U(0,500);y=U(24,58)-x*.044
    d.line((x,y,x+U(30,390),y-U(-1,17)),fill=random.randrange(80,255),width=random.randrange(1,4))
n=noise(w,h)*.57+noise(w,h,14,1)*.64
png(np.array(im).astype('float32')-np.maximum(0,(n-.65)*196)).quantize(10).save(p/'line.png',optimize=True)
