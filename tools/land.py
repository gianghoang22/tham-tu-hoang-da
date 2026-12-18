from PIL import Image,ImageDraw,ImageFilter,ImageOps,ImageFont,ImageChops
import math,random,numpy as np,sys,os
from pathlib import Path
DIR=Path(sys.argv[1])
S=1.6
W,H=int(1600*S),int(1000*S)
random.seed(799)
U=random.uniform
R=random.random
C=random.choice
np.random.seed(178)
ink='#101c20'
black='#0c191d'
def px(x):return round(x*S)
def convert(points):return [(px(x),px(y)) for x,y in points]
def line(points,c,w=1):draw.line(convert(points),fill=c,width=max(1,px(w)),joint='curve')
def poly(points,c):draw.polygon(convert(points),c)
def oval(x,y,w,h,c):draw.ellipse((px(x-w),px(y-h),px(x+w),px(y+h)),c)
def rect(x1,y1,x2,y2,c):draw.rectangle((px(x1),px(y1),px(x2),px(y2)),fill=c)
def color(s):return np.array(list(bytes.fromhex(s[1:])))
def ramp(stops,yy):
    return np.stack([np.interp(yy,[p for p,c in stops],[color(c)[k] for p,c in stops]) for k in range(3)],axis=-1)
def img(a):return Image.fromarray(np.uint8(np.clip(a,0,255)))
def noise(w,h):return np.array(Image.fromarray(np.float32(np.random.normal(0,1,(h,w)))).resize((W,H),Image.Resampling.BILINEAR))
def setcanvas(i):
    global im,draw
    im=i;draw=ImageDraw.Draw(im)
def stroke(x,y,dx,dy,w,c):
    poly([(x,y),(x+dx*.28,y+dy*.28-w*.52),(x+dx*.78,y+dy*.78-w*.34),(x+dx,y+dy),(x+dx*.41,y+dy*.41+w*.4)],c)
def rough(points,r=.15,depth=4):
    if depth<=0:return points
    out=[points[0]]
    for (x,y),(u,v) in zip(points[:-1],points[1:]):
        out.extend([((x+u)*.5,(y+v)*.5+U(-1,1)*r*abs(x-u)),(u,v)])
    return rough(out,r,depth-1)
Y,X=np.mgrid[0:H,0:W].astype('float32')/S
def sky():
    dist=np.sqrt((X-1125)**2+(Y-432)**2)
    a=ramp([(0,'#601f20'),(165,'#b63322'),(270,'#ec4825'),(395,'#fc712a'),(532,'#ffae45'),(610,'#ffdb73')],Y+noise(7,18)*10)
    a+= np.maximum(0,1-dist/600)[:,:,None]*[42,27,5]
    setcanvas(img(a))
    for i in range(25):
        x=U(200,1750);y=U(0,410);w=U(100,640);h=U(2,45)
        cloud(x,y,w,h,C(['#bb3621','#c23a21','#e64b21','#ab2f20']) if y<250 else C(['#f55c23','#ff9c36','#fb7726']))
    for x,y,w,h,c in [(495,75,715,80,'#8e2721'),(710,192,626,50,'#ac2c21'),(1550,74,724,71,'#85261f'),(1580,215,583,19,'#ce3c1f'),(770,352,480,46,'#d23b1c'),(1520,325,470,24,'#e8511d')]:
        cloud(x,y,w,h,c)
    for j in range(100):
        t=U(40,520)
        x=U(250,1650)
        stroke(x,t,U(2,135),U(-2,2),U(.3,2.5),'#ffb349' if t>320 else '#ed5122')
    oval(1116,376,192,192,'#ffe4a2')
    for j in range(140):
        y=U(192,565);k=(192**2-(y-376)**2)**.5
        x=1116+U(-k,k);stroke(x,y,min(U(4,70),1116+k-x),0,U(.4,2),'#ffdb8a')
    for x,y,w,h,c in [(910,318,270,6,'#ff8e30'),(915,342,186,2,'#ff7e2e'),(1325,382,235,9,'#ff9b37'),(1357,399,322,4,'#ff942f'),(931,420,353,7,'#ffb33e'),(871,429,338,2,'#ffa42d'),(1150,482,413,5,'#ffb33e')]:
        cloud(x,y,w,h,c)
def cloud(x,y,w,h,c):
    q=rough([(x-w*.49,y+h*.2),(x-w*.24,y-h*.36),(x-w*.08,y-h),(x+w*.09,y-h*.58),(x+w*.31,y-h*.28),(x+w*.5,y-h*.05)],.025,5)
    poly(q+[(x+w*.1,y+h*.22),(x-w*.24,y+h*.26)],c)
    for k in range(58):
        l=U(-.56,.56);a=U(-.75,.45)
        stroke(x+l*w,y+a*h*(1.35-abs(l)*1.9),w*U(.01,.23)*C([-1,1]),U(-1,1),U(.35,max(.45,h*.11)),c)
def mountain(points,c,lit,mid,degree):
    q=rough(points,.17,6)
    poly(q+[(q[-1][0],660),(q[0][0],660)],c)
    for j in range(len(q)-1):
        x,y=q[j];nx,ny=q[j+1]
        if y>594:continue
        sign=1 if x<1065 else -1
        sunny=(ny-y)*sign>0
        if R()>(.45 if sunny else .12):continue
        length=U(.06,.95)*min(610-y,130)*degree
        direction=U(.55,1.85)*sign
        thickness=U(1,12)
        pick=C([mid,mid,lit]) if sunny else mid
        tx,ty=x,y
        for k in range(4):
            dx=length*.25*direction*U(.4,1.6);dy=length*.25
            z=thickness*(1-k*.24)
            poly([(tx,ty),(tx-sign*z,ty+1),(tx+dx-sign*z*U(.1,.99),ty+dy),(tx+dx,ty+dy)],pick)
            if R()>.48:line([(tx-sign*z-2,ty+1),(tx+dx-sign*z-1,ty+dy)],pick,U(.4,1.7))
            tx+=dx;ty+=dy
def hills():
    mountain([(280,350),(752,480),(843,504),(960,471),(1005,489),(1034,509),(1087,510),(1123,489),(1154,492),(1221,460),(1320,442),(1393,362),(1620,435)],'#d45125','#f88e30','#eb7527',.61)
    mountain([(90,290),(641,404),(716,378),(762,405),(857,473),(938,494),(981,536),(1053,538),(1120,522),(1213,505),(1299,455),(1351,399),(1421,381),(1462,409),(1542,350),(1620,315)],'#923324','#f96d27','#c84c22',.84)
    mountain([(130,312),(520,330),(699,440),(733,470),(778,474),(850,521),(938,549),(1028,576),(1096,561),(1159,550),(1205,508),(1271,505),(1367,430),(1426,452),(1532,374),(1624,399)],'#4b2824','#e45625','#9f3723',.86)
    mountain([(10,250),(564,345),(670,465),(730,481),(783,518),(877,560),(974,583),(1054,585),(1132,576),(1245,534),(1349,516),(1443,489),(1512,455),(1620,428)],'#202326','#ae4321','#532724',.9)
    for y in range(575,631):rect(0,y,1600,y+1,tuple(np.uint8(ramp([(575,'#a04022'),(604,'#ed6825'),(629,'#c3421e')],y))))
    for i in range(430):stroke(U(420,1650),U(577,633),U(5,215),0,U(1,4),C(['#401f1c','#f08226','#ef6520','#f99a3b','#92331c']))
def grass(x,y,s,c):
    for j in range(17):
        px1=x+U(-s*.65,s*.65)
        dx=U(-.56,.56)*s;dy=U(.16,1.05)*s
        poly([(px1,y),(px1+dx*.4,y-dy*.62),(px1+dx,y-dy),(px1+dx*.4+s*.06,y-dy*.54),(px1+s*.1,y)],c)
def shrub(x,y,s,c):
    oval(x,y,s*.89,s*.18,c)
    for j in range(24):
        l=U(-1.08,1.08);h=s*(1.3-abs(l)*.59)*U(.19,.88)
        a=x+l*s;b=y-h
        line([(x+l*s*.48,y),(a-l*s*.1,b+h*.28),(a,b)],c,s*.043)
        for k in range(5):
            oval(a+U(-.12,.12)*s,b+U(-.15,.08)*s,U(.02,.15)*s,U(.01,.094)*s,c)
def cactus(x,y,h,c,lit=None,wide=1):
    w=h*.071*wide
    def stem(a,b,d,t,sz,extra=0):
        line([(a,b),(a+(d-a)*.52-U(-.02,.02)*w,(b+t)*.5),(d,t)],c,sz)
        oval(d,t,sz*.49,sz*.52,c)
    stem(x,y,x-h*.012,y-h,w)
    for sg,prop,el,dx in [(-1,.64,.18,.153),(1,.44,.285,.159)]:
        base=y-prop*h;cx=x+sg*dx*h;cy=base-.105*h;top=base-h*el*U(.81,1.03);wid=w*U(.61,.78)
        q=[(x,base),(x+sg*.044*h,base),(x+sg*.087*h,base-.005*h),(x+sg*.125*h,base-.026*h),(x+sg*.15*h,base-.06*h),(cx,cy),(cx,top)]
        line(q,c,wid)
        for a,b in q[1:]:oval(a,b,wid*.49,wid*.49,c)
        if lit:
            line([(cx-math.copysign(wid*.42,x-1080),top),(cx-math.copysign(wid*.42,x-1080),cy)],lit,1.5)
    if lit:
        sg=1 if x<1080 else -1
        for k in range(3):
            dx=sg*w*(.49-k*.119)
            for j in range(9):
                a=U(0,.86);b=min(.93,a+U(.02,.22))
                line([(x+dx-a*h*.012,y-h*a),(x+dx-b*h*.012,y-h*b)],lit,U(.7,2.1) if k==0 else .7)
def road():
    for y in range(604,1001):
        rect(0,y,1600,y+1,tuple(np.uint8(ramp([(603,'#ca461d'),(638,'#f17a28'),(690,'#ac421d'),(771,'#662a1e'),(960,'#101c20')],y))))
    for j in range(2050):
        x=U(370,1630);y=U(605,970);k=(y-595)/185
        stroke(x,y,U(2,85)*k,U(-1,1)*k,U(.5,5)*k,C([ink,ink,'#9a391d','#e55f22','#ff932b' if y<786 else ink]))
    for j in range(219):
        x=U(520,1640);y=U(573,611)
        if abs(x-966)>60: shrub(x,y,U(2,10),C([ink,'#431e1d','#862c1b']))
    for x,y,h in [(1260,611,51),(1187,602,34),(1502,610,108),(1324,604,69),(890,597,40),(854,615,67),(783,616,43),(1392,624,40),(1208,595,15),(1339,616,27)]:
        cactus(x,y,h,ink)
    for j in range(155):
        x=U(600,1700);y=U(607,747)
        if x<924-(y-607)*1.97 or x>1010+(y-607)*3.79:
            s=(y-560)*U(.064,.42);c=C([ink,'#211c19',black,'#48251c'])
            C([shrub,grass])(x,y,s,c);stroke(x-s*1.1,y,s*U(2.3,5.7),1,s*.26,c)
    cactus(1554,698,338,black,'#c5491e')
    cactus(1496,673,154,black,'#c5491e')
    cactus(1256,631,94,ink,'#cc511d')
    cactus(817,648,163,ink,'#cd4a1a')
    grass(1530,700,66,ink);shrub(1562,699,54,black)
    shrub(1460,700,34,black)
    vp=966;hy=595
    def perspective(a,y):return (vp+a*(y-hy),y)
    def stripe(a,b,p,q,c):
        poly([perspective(a,p),perspective(b,p),perspective(b,q),perspective(a,q)],c)
    stripe(-2.2,4.05,hy,1004,'#fc982f')
    stripe(-1.99,3.91,hy,1004,'#202529')
    for j in range(3250):
        a=U(-2.25,4.25);y=hy+405*R()**1.42
        c=C([ink,ink,'#322527','#4c2721','#71301e','#a43c1d'] if y<764 else [black,ink,ink,'#342424','#262326'])
        stripe(a,a+U(.003,.05),y,y+U(3,75)*(y-hy)/230,c)
    stripe(-1.869,-1.786,hy,1004,'#f6a13c')
    stripe(-1.78,-1.76,hy,1004,'#ce5120')
    for p,q in [(596,601),(603,610),(615,624),(634,654),(675,715),(757,837),(907,1080)]:
        stripe(-.65,-.50,p,q,'#ffb643')
        stripe(-.674,-.648,p,q,'#9c3f20')
    for j in range(700):
        a=C([U(-1.99,-1.7),U(-.69,-.46),U(-2.14,2.3)]);y=U(612,1000)
        stripe(a,a+U(.001,.012),y,y+U(1,9),C([ink,ink,'#6a2e1c','#a7441d']))
    for i in range(90):
        y=U(598,646);x=U(vp-1.68*(y-hy),vp+3.7*(y-hy))
        stroke(x,y,U(3,32),0,U(.6,2),C(['#dc6424','#faab46','#8e3420']))
def pole(x,y,h,c,sg=1):
    w=h*.033;z=x+sg*.027*h;t=y-h
    poly([(x-w*.5,y),(z-w*.42,t),(z+w*.42,t),(x+w*.53,y)],c)
    line([(z-w*.38,t+2),(x-w*.42,y)],'#954121',h*.003)
    for f in [.064,.144]:
        a=h*(.143 if f<.13 else .123)
        line([(z-a,t+h*f+2),(z+a,t+h*f-2)],c,h*.018)
        for k in [-1,1]:
            line([(z,t+h*(f+.088)),(z+a*.71*k,t+h*f)],c,h*.009)
            for v in [.55,.92]:
                b=z+a*v*k
                line([(b,t+h*f),(b,t+h*(f-.027))],c,h*.009)
                oval(b,t+h*(f-.025),h*.008,h*.009,c)
    return(z,t,h)
def lines():
    poles=[pole(1044+395*s,595+115*s,65+469*s,black,1) for s in [.006,.041,.094,.165,.295,.535,1]]
    poles.append((2043,-377,900))
    for n,((x1,y1,h1),(x2,y2,h2)) in enumerate(zip(poles,poles[1:])):
        for k,(f,l) in enumerate([(.039,-.13),(.039,.13),(.122,.11),(.122,-.067),(.26,0)]):
            pts=[]
            for j in range(71):
                t=j/70
                x=(x1+l*h1)*(1-t)+(x2+l*h2)*t
                y=(y1+h1*f)*(1-t)+(y2+h2*f)*t+math.sin(math.pi*t)*(x2-x1)*(.11+k*.008)
                pts.append((x,y))
            line(pts,ink,.58+(x2-x1)*.0062)
def birds():
    for x,y,s,slant in [(881,255,27,-.24),(949,230,14,.18),(974,271,24,.32),(912,298,12,-.45),(1045,260,10,-.1),(1000,211,9,-.2),(1076,292,7,.15),(922,183,13,.27)]:
        q=[(-1,-.11),(-.85,-.14),(-.37,-.19),(-.06,.06),(.18,-.16),(.54,-.23),(.78,-.36),(1,-.34),(.59,-.14),(.22,-.005),(.06,.24),(-.16,.23),(-.43,-.035)]
        poly([(x+(a-b*slant)*s,y+(b+a*slant)*s) for a,b in q],black)
def left():
    global im,draw
    before=im
    setcanvas(Image.new('L',(W,H),0))
    q=rough([(-10,870),(450,684),(632,603),(675,614),(725,640),(748,674),(730,856),(910,1044)],.2,5)
    poly(q+[(0,1080)],255)
    ridge=[(908,-15),(814,79),(760,145),(737,164),(698,257),(681,315),(628,417),(615,487),(589,552),(605,609),(597,698),(608,764),(645,877),(694,1020)]
    poly([(0,-12)]+ridge+[(0,1030)],255)
    for (x,y),(nx,ny) in zip(ridge,ridge[1:]):
        for k in range(90):
            f=R();l=U(-32,32);w=U(.5,6);a=x+(nx-x)*f+l;b=y+(ny-y)*f
            dx=U(22,134);dy=-dx*U(.84,1.51) if b<440 or b>620 else dx*U(.2,.79)
            poly([(a-35,b-dy*35/dx),(a+dx*.6,b+dy*.6-w),(a+dx,b+dy),(a+dx*.52,b+dy*.52+w),(a-35,b-dy*35/dx+w)],C([255,255,255,205,149,96]))
    alpha=np.array(im).astype('float32')
    broken=noise(940,500)*.54+noise(430,210)*.28+noise(97,72)*.13+noise(34,36)*.15
    alpha+=broken*138
    alpha=np.clip((alpha-112)*7,0,255)
    inner=np.clip((794-X+np.abs(Y-398)*.028-90*np.sin(Y/289))*1.32,0,255)
    alpha=np.maximum(alpha,inner)
    alpha=np.maximum(alpha,np.clip((640-X)*5,0,255))
    alpha=np.minimum(alpha,np.clip((892-X+.004*Y)*4,0,255))
    tex=Image.new('RGB',(W,H),ink)
    setcanvas(Image.composite(tex,before,img(alpha)))
    cactus(727,660,319,black,'#cf521f',1.2)
    for j in range(65):
        x=U(542,758);y=638+(x-645)*.81+U(-12,52)
        C([grass,shrub])(x,y,U(14,59),black)
def car():
    global im,draw
    x,y,w=920,602,523
    def pt(a,b):return x+w*a/800,y+w*b/800
    shadow='#091519'
    poly([pt(a,b) for a,b in [(41,240),(365,351),(836,327),(737,277),(673,210)]],shadow)
    for i in range(39):
        a=U(123,673);b=U(286,330)
        stroke(*pt(a,b),U(54,194),U(-3,7),U(1,9),shadow)
    for i in range(9):
        stroke(*pt(U(325,490),U(310,364)),U(95,381),U(-2,28),U(1,8),shadow)
    auto=Image.open(DIR/'car.png').convert('RGBA')
    auto=auto.resize((px(w),px(w*340/800)),Image.Resampling.LANCZOS)
    im.paste(auto,(px(x),px(y)),auto)
    old=im
    setcanvas(Image.new('L',(W,H),0))
    for j in range(165):
        a=U(0,1);b=U(0,1)
        dx=(a*a)*467;dy=U(-.06,.26)*dx
        x1,y1=C([pt(378,318),pt(720,294),pt(129,254)])
        x1+=dx+U(-13,7);y1+=dy+U(-7,6)
        stroke(x1,y1,2+dx*U(.1,.57),dy*.63,1.4+.08*dx,int(U(50,170)))
    dust=np.array(im.filter(ImageFilter.GaussianBlur(2))).astype('float32')
    dust=dust*(1+noise(160,209)*.45+noise(450,600)*.49)
    setcanvas(Image.composite(Image.new('RGB',(W,H),'#f47826'),old,img(dust)))
    for i in range(480):
        l=U(15,565)
        u,v=C([pt(378,318),pt(720,294),pt(129,254)])
        y1=U(-.19,.35)*l+U(-12,9)
        stroke(u+l,v+y1,U(1,14),y1*.03,U(.31,2.1),C(['#ff952a','#d4571d','#853823','#101c20']))
def texture(pic,strength=1):
    w,h=pic.size
    a=np.asarray(pic).astype('float32')
    def grain(s,y=None):return np.array(Image.fromarray(np.float32(np.random.normal(0,1,(int(h/(y or s)),int(w/s))))).resize((w,h),Image.Resampling.BILINEAR))
    n=grain(1)
    n2=grain(2)
    n3=grain(5)
    n4=grain(21)
    n5=grain(105)
    gr=6.8*n+4.4*n2+2*n3+2.5*n4+2*n5+1.4*grain(41,1)
    brightness=a.mean(axis=2)
    dot=np.sin((X+Y)*2.43)*np.sin((X-Y)*2.43) if w==W else n3
    gr+=dot*3.5
    dust=(n*.58+n2*.44+n3*.13+n4*.12+n5*.10)
    gr+=np.where(dust>1.75, (dust-1.73)*149,0)
    gr+=np.where(dust<-1.74, (dust+1.73)*151,0)
    a+=gr[:,:,None]*strength*np.clip(brightness[:,:,None]/65+.31,.58,1.04)
    return img(a)
if __name__=='__main__':
    sky();hills();road();lines();birds();left()
    im.save(DIR/'raw.png')
    car()
    texture(im).save(DIR/'hero.webp',quality=89,method=5)
    texture(im).resize((1440,900)).save(DIR/'land.jpg',quality=93)
