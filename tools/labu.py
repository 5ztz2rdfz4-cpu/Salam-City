# Jana data/labu.bin.gz: muka bumi, jalan, bangunan dan tasik sebenar di sekeliling Salam City.
# Sumber: Overture Maps Foundation 2026-12-16.0 (OpenStreetMap dan lain-lain, ODbL) dan Terrain Tiles di AWS Open Data.
# Masukan dalam folder semasa: labu/{segment,building,water}.parquet (kawasan 101.73-102.01 T, 2.655-2.92 U) dan elev/{x}-{y}.png (terrarium z12, x 3205-3208, y 2015-2018).
# Jalankan: python labu.py   (perlu pyarrow, numpy, pillow), kemudian salin labu.bin.gz ke data/.
import pyarrow.parquet as pq,struct,math,collections,json,gzip
from PIL import Image
def wkb(b):
    e='<' if b[0]==1 else '>';o=1
    def rd(o):
        t=struct.unpack_from(e+'I',b,o)[0];o+=4;t&=0xff
        def pts(o):
            n=struct.unpack_from(e+'I',b,o)[0];o+=4;v=struct.unpack_from(e+'%dd'%(2*n),b,o);return[(v[2*i],v[2*i+1]) for i in range(n)],o+16*n
        if t==1:v=struct.unpack_from(e+'2d',b,o);return('P',[v]),o+16
        if t==2:p,o=pts(o);return('L',[p]),o
        if t==3:
            n=struct.unpack_from(e+'I',b,o)[0];o+=4;R=[]
            for _ in range(n):p,o=pts(o);R.append(p)
            return('A',R),o
        n=struct.unpack_from(e+'I',b,o)[0];o+=4;R=[]
        for _ in range(n):
            o+=1;(k,r),o=rd(o);R+=r if k!='P' else [r]
        return('M'+k,R),o
    return rd(1)[0]
import numpy as np
LAT0,LON0=2.755,101.83;KX=111320*math.cos(math.radians(LAT0));KZ=110574
P=lambda q:((q[0]-LON0)*KX,-(q[1]-LAT0)*KZ)
X0,X1,Z0,Z1,ST=-14000,15500,-14000,14000,110
# ketinggian
T=np.zeros((1024,1024));
for x in range(4):
    for y in range(4):
        a=np.asarray(Image.open(f'elev/{3205+x}-{2015+y}.png').convert('RGB')).astype(float);T[y*256:y*256+256,x*256:x*256+256]=a[...,0]*256+a[...,1]+a[...,2]/256-32768
def blur(a,s):
    k=np.exp(-.5*(np.arange(-3*s,3*s+1)/s)**2);k/=k.sum()
    for ax in(0,1):a=np.apply_along_axis(lambda v:np.convolve(np.pad(v,3*s,'edge'),k,'valid'),ax,a)
    return a
T=blur(T,3)
nx=round((X1-X0)/ST)+1;nz=round((Z1-Z0)/ST)+1
E=np.zeros((nz,nx))
for j in range(nz):
    lat=LAT0-(Z0+j*ST)/KZ;ty=((1-math.asinh(math.tan(math.radians(lat)))/math.pi)/2*4096-2015)*256-.5
    for i in range(nx):
        lon=LON0+(X0+i*ST)/KX;tx=((lon+180)/360*4096-3205)*256-.5
        a=min(max(tx,0),1022.9);b=min(max(ty,0),1022.9);u,v=int(a),int(b);f,g=a-u,b-v
        E[j,i]=(T[v,u]*(1-f)+T[v,u+1]*f)*(1-g)+(T[v+1,u]*(1-f)+T[v+1,u+1]*f)*g
bi=lambda x:round((x-X0)/ST)
rim=np.concatenate([E[bi(-2000)-6:bi(2300)+6,bi(-3300)-4],E[bi(-2000)-6:bi(2300)+6,bi(4750)+4]]);print('ketinggian',E.min(),E.max(),'tepi',rim.mean(),np.percentile(rim,[5,50,95]),'dalam',E[bi(-2000):bi(2300),bi(-3300):bi(4750)].mean())
dl=lambda x,z:math.hypot(max(0,-3300-x,x-4750),max(0,-2000-z,z-2300))
luar=lambda x,z:dl(x,z)>70 and X0+200<x<X1-200 and Z0+200<z<Z1-200 and not(abs(x-(-2965-max(0,z)*.024 if z<3300 else -3040-(z-3300)*.045))<95 and abs(z)<9600) and not(-1570<x<-1370 and z<2640 and z>0)
def dp(p,e):
    if len(p)<3:return p
    a,b=p[0],p[-1];dx,dz=b[0]-a[0],b[1]-a[1];L=math.hypot(dx,dz) or 1e-9;m,k=0,0
    for i in range(1,len(p)-1):
        d=abs((p[i][0]-a[0])*dz-(p[i][1]-a[1])*dx)/L if L>1e-6 else math.hypot(p[i][0]-a[0],p[i][1]-a[1])
        if d>m:m,k=d,i
    return[a,b] if m<e else dp(p[:k+1],e)[:-1]+dp(p[k:],e)
def potong(p,st=60):
    # sampel rapat supaya pemotongan di tepi bandar tepat, kemudian ringkaskan
    q=[p[0]]
    for a,b in zip(p,p[1:]):
        n=max(1,int(math.hypot(b[0]-a[0],b[1]-a[1])/st));q+=[(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n)for i in range(1,n+1)]
    R=[];c=[]
    for v in q:
        if luar(*v):c.append(v)
        else:
            if len(c)>1:R.append(c)
            c=[]
    if len(c)>1:R.append(c)
    return R
KL={'motorway':0,'trunk':1,'primary':2,'secondary':3,'tertiary':4,'unclassified':5,'residential':5}
J=[];n=0
for s in pq.read_table('labu/segment.parquet').to_pylist():
    k=6 if s['subtype']=='rail' else KL.get(s['class'])
    if k is None:continue
    t,r=wkb(s['geometry'])
    if t!='L':continue
    p=[P(q) for q in r[0]]
    for q in potong(p):
        L=sum(math.hypot(b[0]-a[0],b[1]-a[1]) for a,b in zip(q,q[1:]))
        m=min(dl(*q[0]),dl(*q[-1]))
        if k==5 and (m>7000 or L<45):continue
        J.append((k,dp(q,1.5 if k<5 else 4)))
print('jalan',len(J),sum(len(p) for _,p in J),collections.Counter(k for k,_ in J))
# bangunan: segi empat paling kecil
B=[]
for s in pq.read_table('labu/building.parquet').to_pylist():
    t,r=wkb(s['geometry']);p=[P(q) for q in r[0]]
    cx=sum(q[0] for q in p[:-1])/(len(p)-1);cz=sum(q[1] for q in p[:-1])/(len(p)-1)
    if not luar(cx,cz):continue
    d=dl(cx,cz);a=np.array(p[:-1]);best=None
    for i in range(len(a)):
        e=a[(i+1)%len(a)]-a[i];L=math.hypot(*e)
        if L<1.5:continue
        th=math.atan2(e[1],e[0]);c,sn=math.cos(th),math.sin(th);u=a@[c,sn];v=a@[-sn,c];A=np.ptp(u)*np.ptp(v)
        if best is None or A<best[0]:uu,vv=(u.max()+u.min())/2,(v.max()+v.min())/2;best=(A,uu*c-vv*sn,uu*sn+vv*c,np.ptp(u),np.ptp(v),th)
    if best is None:continue
    A,x,z,W,D,th=best
    if A<(48 if d<2500 else 85 if d<5500 else 260):continue
    if W<D:W,D,th=D,W,th+math.pi/2
    h=s['height'] or (s['num_floors'] or 0)*3.3 or (4.2 if A<170 else 7.5 if A<700 else 9.5)
    B.append((x,z,W,D,th%math.pi,min(h,200),A,d))
print('bangunan',len(B),collections.Counter(int(b[7]//2500) for b in B))
W=[]
for s in pq.read_table('labu/water.parquet').to_pylist():
    t,r=wkb(s['geometry'])
    if t!='A':continue
    p=[P(q) for q in r[0]];a=abs(sum(x*w-z*y for (x,z),(y,w) in zip(p,p[1:])))/2
    if a<4000 or not all(luar(*q) for q in p):continue
    W.append(dp(p[:len(p)//2+1],4)[:-1]+dp(p[len(p)//2:],4)[:-1])
print('air',len(W),sum(map(len,W)))
o=bytearray();sek={}
def tulis(n,a):
    while len(o)%4:o.append(0)
    sek[n]=[len(o),len(a)];o.extend(a.tobytes())
e=np.round(E*10).astype('<i2');d=e.copy();d[:,1:]=e[:,1:]-e[:,:-1];tulis('tinggi',d.ravel())
c=lambda v:int(max(-32000,min(32000,round(v*2))))
jh=[];jp=[]
for k,p in J:jh+=[k,len(p)];jp+=[c(v) for q in p for v in q]
tulis('jalanK',np.array(jh,'<u2'));tulis('jalanP',np.array(jp,'<i2'))
B.sort(key=lambda b:(int((b[0]+14000)//3000),int((b[1]+14000)//3000)))
tulis('rumahP',np.array([c(v) for b in B for v in b[:2]],'<i2'));tulis('rumahS',np.array([[min(255,round(b[2]/1)),min(255,round(b[3]/1)),round(b[4]/math.pi*255),min(255,round(b[5]*1.2))] for b in B],'u1').ravel())
tulis('airK',np.array([len(p) for p in W],'<u2'));tulis('airP',np.array([c(v) for p in W for q in p for v in q],'<i2'))
h=json.dumps(dict(x0=X0,z0=Z0,st=ST,nx=nx,nz=nz,sek=sek)).encode();h+=b' '*(-len(h)%4)
raw=struct.pack('<I',len(h))+h+bytes(o);z=gzip.compress(raw,9);open('labu.bin.gz','wb').write(z);print(len(raw),len(z))
