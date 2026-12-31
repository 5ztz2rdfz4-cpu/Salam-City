# Bina bunyi bandar daripada rakaman Freesound (senarai dan lesen dalam bunyi/SUMBER.md) dan siren yang disintesis.
# Guna: python3 tools/bunyi.py <folder rakaman asal .wav bernama nombor Freesound> <folder keluar>
import sys,os,subprocess,numpy as np
from concurrent.futures import ThreadPoolExecutor
SRC,OUT=sys.argv[1:3];SR=32000;os.makedirs(OUT,exist_ok=True);rng=np.random.default_rng(7)
F=np.fft
def baca(i,a=0,b=None):
    r=subprocess.run(['ffmpeg','-loglevel','error','-i',f'{SRC}/{i}.wav','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout
    x=np.frombuffer(r,np.float32).astype(float);return x[int(a*SR):None if b is None else int(b*SR)]
def rms(x):return np.sqrt((x**2).mean())+1e-12
def db(v):return 10**(v/20)
def aras(x,v=-20):return x*db(v)/rms(x)
def tapis(x,lo=0,hi=1e9,k=2):            # penapis jalur, ikut kitaran supaya gelung kekal sambung
    f=F.rfftfreq(len(x),1/SR);g=1/np.sqrt(1+(lo/np.maximum(f,1e-3))**(2*k))/np.sqrt(1+(f/hi)**(2*k));return F.irfft(F.rfft(x)*g,len(x))
def gema(x,t60,basah,hi=5000,pra=.012):  # gema dewan, juga ikut kitaran
    n=len(x);m=min(n,int(t60*1.2*SR));t=np.arange(m)/SR;h=rng.standard_normal(m)*10**(-3*t/t60);h=np.concatenate([np.zeros(int(pra*SR)),h])[:n];h=np.pad(h,(0,n-len(h)));h=tapis(h,120,hi,1);h/=np.sqrt((h**2).sum())
    return x*(1-basah)+F.irfft(F.rfft(x)*F.rfft(h),n)*basah
def gelung(x,L,xf=1.):                   # sambung hujung ke pangkal dengan pudar silang
    n=int(L*SR);m=int(xf*SR);assert len(x)>=n+m,(len(x)/SR,L,xf);y=x[:n].copy();t=np.linspace(0,np.pi/2,m);y[:m]=y[:m]*np.sin(t)+x[n:n+m]*np.cos(t);return y
def butir(x,L,g=1.1,lap=6):              # tekstur rata tanpa ulangan ketara: butir rawak bertindih
    n=int(L*SR);m=int(g*SR);w=np.hanning(m);y=np.zeros(n);c=int(lap*L/g)
    for k in range(c):
        a=rng.integers(0,len(x)-m);p=int(k/c*n+rng.integers(-m//4,m//4));y[(np.arange(m)+p)%n]+=x[a:a+m]*w
    return y
def letak(y,x,t,g=1.):y[(np.arange(len(x))+int(t*SR))%len(y)]+=x*g
def laju(x,k):return np.interp(np.arange(0,len(x)-1,k),np.arange(len(x)),x)
def pudar(x,a=.05,b=.3):
    x=x.copy();n,m=int(a*SR),int(b*SR);x[:n]*=np.sin(np.linspace(0,np.pi/2,n))**2;x[-m:]*=np.cos(np.linspace(0,np.pi/2,m))**2;return x
def had(x,p=.86):return p*np.tanh(x/p) if np.abs(x).max()>p else x
def panjang(x,L):return np.tile(x,int(np.ceil(L*SR/len(x))))[:int(L*SR)]
B={}
def bunyi(f):B[f.__name__]=f;return f
def sampuk(x,k):return np.roll(x,int(k*len(x)))
# ---------- suasana (gelung)
@bunyi
def terminal():
    L=16;a=gelung(baca(174229),L,2);b=panjang(gelung(baca(244947),15.4,1.1),L+2);b=gelung(b,L,1.5);c=gelung(baca(363735,2),L,1.5);d=gelung(panjang(gelung(baca(17123),12,1),L+2),L,1.5)
    y=aras(a)+.8*aras(b)+.35*aras(c)+.4*aras(d);y=gema(tapis(y,160,5200,1),2.6,.62,4200)
    return aras(y,-20)
@bunyi
def riuh():
    a=gelung(baca(174229),16,2);b=gelung(panjang(gelung(baca(260121),25,1),18),16,1.5);return aras(gema(tapis(aras(a)+.5*aras(b),140,7000,1),1.1,.35),-20)
@bunyi
def pasar():
    a=gelung(baca(244947),15,1.5);b=gelung(baca(414297),15,2);c=gelung(panjang(gelung(baca(320469),7.2,1),17),15,1.5);return aras(aras(a)+.7*aras(tapis(b,300,1e9,1))+.45*aras(c),-20)
@bunyi
def budak():
    a=gelung(baca(190894),18,2);b=gelung(baca(84359),18,2);return aras(aras(a,-20)+.6*aras(tapis(b,350,1e9)),-21)
@bunyi
def sekolah():return aras(tapis(gelung(baca(415026),20,2),180),-21)
@bunyi
def burung():return aras(tapis(gelung(baca(223127),24,2.5),900,1e9),-24)
@bunyi
def aviari():
    x=baca(204341);a=gelung(x,6,1);L=13;y=gelung(panjang(a,L+1),L,.8)+.6*sampuk(gelung(panjang(gelung(laju(x,.86),7,1),L+1),L,.8),.37);return aras(tapis(y,350),-22)
@bunyi
def cengkerik():
    a=gelung(baca(222640),13,1.2);b=gelung(baca(370864),13,2);return aras(aras(tapis(a,300))+.55*aras(tapis(b,250)),-23)
@bunyi
def air():return aras(tapis(aras(gelung(baca(387955),18,2))+.8*aras(gelung(baca(352961),18,2)),180),-22)
@bunyi
def jalan():return aras(tapis(gelung(baca(319184),26,2.5),45),-20)
@bunyi
def lebuhraya():return aras(tapis(gelung(baca(184609),18.5,2),50),-19)
@bunyi
def angin():
    n=20*SR;f=F.rfftfreq(n,1/SR);x=F.irfft(F.rfft(rng.standard_normal(n))/np.maximum(f,40)**.9*(f>45)/(1+(f/900)**2),n);t=np.arange(n)/n*2*np.pi
    return aras(x*(1+.45*np.sin(t*3+1)+.3*np.sin(t*5)+.15*np.sin(t*11)),-22)
@bunyi
def jet():return aras(tapis(butir(baca(219466,8,14.2),10),35),-18)
@bunyi
def jetjauh():return aras(tapis(butir(baca(251974,1,15),10,1.4),35),-19)
@bunyi
def heli():
    x=baca(187681);e=np.sqrt(np.convolve(x**2,np.ones(160)/160,'same'))[::32];e=e-e.mean();a=np.correlate(e[:3000],e[:3000],'full')[2999:];k=np.argmax(a[60:600])+60;n=int(len(x)/(k*32))-1;m=int(.12*SR);L=(n*k*32)/SR
    return aras(gelung(x,min(L,(len(x)-m)/SR-.01),.12),-19)
@bunyi
def stadium():
    a=butir(baca(397434,3,17),16,2.4,5);b=gelung(panjang(gelung(baca(274516),7,1),18),16,1.5);c=gelung(panjang(baca(113698),18),16,1.2);return aras(aras(tapis(a,150,3800,1),-24)+aras(tapis(b,150),-25)+aras(tapis(c,150,4000,1),-24),-20)
@bunyi
def pejabat():
    L=24;y=np.zeros(L*SR);A=pudar(aras(tapis(baca(388485),500),-24));C=pudar(aras(tapis(baca(404298,0,14),400),-25));D=pudar(aras(tapis(baca(390833),500),-27))
    for x,t,g in[(A,.5,1),(C,3.2,.7),(A,12.,.8),(laju(A,1.07),8.,.55),(C,14.5,.75),(laju(D,.95),6,.5),(D,19,.5)]:letak(y,x,t,g)
    p=pudar(baca(235249,5.6,13.6),.2,.6);letak(y,aras(tapis(p,200),-31),9.5)
    q=int(.42*SR);t=np.arange(q)/SR;n=(np.sin(2*np.pi*1046*t)+.6*np.sin(2*np.pi*1318*t))*(.5+.5*np.sign(np.sin(2*np.pi*16*t)))*np.sin(np.pi*t/.42)**.5
    for k in(17.,17.55,20.4,20.95):letak(y,aras(n,-39),k)
    m=gelung(baca(260121),L,1.5);y=y+aras(tapis(m,180,3000),-31);f=butir(baca(156969),L,2,4);return aras(gema(y+aras(tapis(f,80,900),-44),.55,.22),-23)
@bunyi
def hospital():
    L=20;y=aras(gema(tapis(gelung(panjang(gelung(baca(260121),25,1),L+2),L,1.5),200,2600),1.4,.6),-27);q=int(.11*SR);t=np.arange(q)/SR;n=np.sin(2*np.pi*988*t)*np.sin(np.pi*t/.11)**.6
    for k in np.arange(0,L,L/24):letak(y,aras(n,-33),k)
    s=[baca(240356,a,a+.45) for a in(.35,1.35,2.35,3.3)]
    for k in range(13):letak(y,pudar(s[k%4],.01,.2),6+k*.58,.10*np.sin(np.pi*(k+.5)/13))
    return aras(gema(y,1.,.3),-24)
@bunyi
def kawad():                              # ratusan but memijak serentak, dengan dram pancaragam
    x=baca(340936);l=np.diff(np.log(np.sqrt((tapis(x,40,170)[:len(x)//320*320].reshape(-1,320)**2).mean(1))+1e-6));l=np.maximum(0,l);l-=l.mean();a=np.correlate(l,l,'full')[len(l)-1:];k=np.argmax(a[42:62])+42;bt=k*.01
    print('  rentak dram',round(60/bt),'bpm')
    bt=60/116;n=16;L=n*bt;y=np.zeros(int(L*SR));w=baca(405112);S=[]
    for t in(0,.98,2.0,3.1):
        s=w[int(t*SR):int((t+.9)*SR)];p=np.argmax(np.abs(s));s=w[int(t*SR)+max(0,p-300):int(t*SR)+p+int(.22*SR)];S.append(pudar(s/np.abs(s).max(),.004,.15))
    for i in range(n):
        for j in range(170):
            s=S[rng.integers(4)];s=laju(s,rng.uniform(.62,1.05));letak(y,s,i*bt+rng.normal(0,.013)+(.02 if i%2 else 0),rng.uniform(.3,1)*(1. if i%2==0 else .8))
    y=aras(tapis(y,55,3600,1),-20)
    def dram(f0,d,nada,bisi,hi):
        m=int(d*SR);t=np.arange(m)/SR;b=np.sin(2*np.pi*(f0*t+f0*.35*.03*(1-np.exp(-t/.03))))*np.exp(-t/(d/4));z=tapis(rng.standard_normal(m),hi*.15,hi)*np.exp(-t/(d/6));return pudar(nada*b+bisi*z/np.abs(z).max(),.002,.05)
    G=dram(62,.55,1,.12,900);H=dram(195,.24,.35,.8,6500);z=np.zeros_like(y)
    for i in range(n):
        if i%2==0 or i%8==7:letak(z,G,i*bt,.95)
        for q,g in((0,.7),(.5,.38),(.75,.3)) if i%4!=3 else((0,.7),(.25,.32),(.5,.42),(.75,.5)):
            for _ in range(5):letak(z,laju(H,rng.uniform(.96,1.05)),(i+q)*bt+rng.normal(0,.004),g*.3)
    c=gelung(panjang(gelung(tapis(baca(340965,.0,2.0),200),1.5,.4),L+1),L,.6);c2=gelung(baca(340970),3.4,.5);c2=gelung(panjang(c2,L+1),L,.6)
    return aras(gema(y+aras(z,-19.5)+aras(tapis(c2,200),-29),.9,.25),-18.5)
# ---------- kejadian (sekali main)
@bunyi
def kereta1():return pudar(aras(baca(387991,3.2,8.6),-23),.8,1.2)
@bunyi
def kereta2():return pudar(aras(baca(50920,4.4,10.6),-22),1,1)
@bunyi
def bas():return pudar(aras(tapis(baca(138247,5.5,17),50),-21),1.5,2.5)
@bunyi
def lori():return pudar(aras(baca(406194,6,22),-20),1.4,3)
@bunyi
def lumba1():return pudar(aras(baca(41854,.8,6.6),-17),.6,.8)
@bunyi
def lumba2():return pudar(aras(baca(41854,6.4,11.6),-17),.5,1.2)
@bunyi
def lumba3():return pudar(aras(baca(350674,5,10.5),-18),.8,1.4)
@bunyi
def sorak():return pudar(aras(baca(397434,0,11),-19),.6,3.5)
@bunyi
def tren():return pudar(aras(baca(418498),-22),.3,2)
@bunyi
def loceng():return pudar(aras(baca(423003,0,5.2),-23),.02,.9)
@bunyi
def kuda():return pudar(aras(tapis(baca(53488,2,15),220),-23),1,2)
@bunyi
def ding():
    n=int(4.2*SR);t=np.arange(n)/SR;y=np.zeros(n)
    for f0,s in((783.99,0),(659.26,.62),(523.25,1.24)):
        q=np.maximum(0,t-s)
        for h,g,d in((1,1,1.1),(2,.28,.6),(3,.12,.35),(4.02,.05,.2)):y+=(t>=s)*g*np.sin(2*np.pi*f0*h*q)*np.exp(-q/d)*np.minimum(1,q/.006)
    return pudar(aras(gema(np.pad(y,(0,SR)),2.2,.5,3500),-24),.005,1.2)
# ---------- siren elektronik: ayunan 650-1735 Hz seperti penguat siren sebenar, corong 100 W dan gema bangunan
def siren(f,luar=.32):
    n=len(f);ph=np.cumsum(f)/SR*2*np.pi;ph*=np.round(ph[-1]/2/np.pi)*2*np.pi/ph[-1];y=np.sign(np.sin(ph))*.5+.5*np.sin(ph)+.18*np.sin(2*ph+.4);y=tapis(np.tanh(y*1.4),520,3400,2);y=y+.5*tapis(y,1100,1900,2);return gema(y,1.3,luar,3000,.03)
def raung(T,naik=.36):                    # wail: naik cepat, turun perlahan
    t=np.arange(int(T*SR))/SR/T;a=np.minimum(1,t/naik);b=np.clip((t-naik)/(1-naik),0,1);e=lambda u,k:(1-np.exp(-k*u))/(1-np.exp(-k));return 650*(1735/650)**np.where(t<naik,e(a,1.6),1-e(b,.8))
def salak(T,n):                           # yelp: ayunan laju
    t=(np.arange(int(T*SR))/SR/T*n)%1;return 680*(1700/680)**np.where(t<.62,(1-np.exp(-2*t/.62))/(1-np.exp(-2)),1-(t-.62)/.38)
@bunyi
def siren_polis():return aras(siren(np.concatenate([raung(4.6),raung(4.6),salak(3.4,10)])),-19)
@bunyi
def siren_ambulans():                    # dua nada berselang, kemudian yelp
    d=[];
    for i in range(10):d.append(np.full(int(.5*SR),960. if i%2==0 else 770.))
    return aras(siren(np.concatenate([tapis(np.concatenate(d),0,60,1),salak(4,11)])),-19)
@bunyi
def siren_bomba():                       # raungan berat dan hon udara
    y=siren(np.concatenate([raung(5.2,.42),raung(5.2,.42)])*.9);q=int(1.1*SR);t=np.arange(q)/SR;h=sum(np.sign(np.sin(2*np.pi*f*t+i))*g for i,(f,g) in enumerate(((277,1),(349,.9),(415,.6))));h=pudar(tapis(np.tanh(h),180,1900,2)*np.minimum(1,t/.05),.03,.14);y=aras(y,-20)
    for k in(4.35,9.2):letak(y,aras(h,-15),k)
    return aras(gema(y,1.4,.15,2500),-18.5)
@bunyi
def siren_eskort():
    z=np.zeros(int(.35*SR));y=siren(np.concatenate([salak(1.8,6),np.full(len(z),700.),salak(.5,4),np.full(len(z),700.),salak(1.8,6),np.full(int(1.6*SR),700.)]),.0);a=[(0,1.8),(1.8+.35,.5),(2.65+.35,1.8)];m=np.zeros(len(y))
    for s,d in a:m[int(s*SR):int((s+d)*SR)]=1
    k=int(.02*SR);m=np.convolve(m,np.hanning(k)/np.hanning(k).sum(),'same');return aras(gema(y*m,1.2,.35,3000,.03),-20)
# ---------- suara manusia: azan, bacaan Al-Quran, selawat, himpunan, menara kawalan. Rakaman sebenar, tidak diubah suai selain aras, potongan dan gema.
# Bacaan tidak dipotong di tengah ayat dan sentiasa bermula dari awal (lihat TUNGGAL dalam js/bunyi.js).
def mampat(x,sasar=-20,n=.35,maks=9):    # ratakan aras perlahan-lahan
    m=int(n*SR);e=np.sqrt(np.convolve(x**2,np.hanning(m)/np.hanning(m).sum(),'same'))+1e-5;g=np.minimum(db(sasar)/np.maximum(e,db(sasar-22)),db(maks));return aras(x*g**.6,sasar)
def senyap(s):return np.zeros(int(s*SR))
@bunyi
def azan():return np.concatenate([aras(gema(np.concatenate([pudar(mampat(tapis(baca(255231,9.4,156.5),170,6500,1),-19),.4,2),senyap(2.5)]),2.4,.3,3600,.05),-19),senyap(.5)])
@bunyi
def mengaji():return aras(gema(np.concatenate([pudar(tapis(baca(454757),90),.03,.2),senyap(4)]),2.,.3,3800,.04),-20)
@bunyi
def selawat():                           # dua majlis selawat yang dihantar pemilik bandar: Melaka Berselawat dan Bukit Bintang berselawat; kad penutup TikTok dibuang
    a=[pudar(mampat(tapis(baca(n,p,q),70),-19),.8,1.4) for n,p,q in(('sel_melaka',0,24.4),('sel_bukit',0,54.2))];L=sum(len(x) for x in a)-int(1.2*SR);y=np.zeros(L);letak(y,a[0],0);letak(y,a[1],len(a[0])/SR-1.2);return aras(gema(np.concatenate([y,senyap(1)]),1.2,.1),-18)
@bunyi
def palestin():                          # tiga rakaman himpunan yang dihantar pemilik bandar; kad penutup TikTok (4 s akhir) dibuang
    a=[pudar(mampat(tapis(baca(n,p,q),70),-19),1.4,1.4) for n,p,q in(('pal_v2',2,46),('pal_v3',0,23.6),('pal_v2',60,96),('pal_v1',4,52))];L=sum(len(x) for x in a)-len(a)*int(1.2*SR);y=np.zeros(L);t=0
    for x in a:letak(y,x,t/SR);t+=len(x)-int(1.2*SR)
    return aras(gema(y,1.2,.2),-18)
@bunyi
def mac():                               # lagu kawad asli (dijana ElevenLabs Music), 104 rentak pada 116 rentak seminit
    return aras(gema(gelung(baca('mac',.62),104*60/116,.12),1.1,.15),-17.5)
@bunyi
def atc():                               # radio menara: senyap panjang dipendekkan
    x=baca(249498);m=int(.05*SR);e=np.array([np.abs(x[i:i+m]).max() for i in range(0,len(x)-m,m)])>.004;out=[];i=0
    while i<len(e):
        j=i
        while j<len(e) and e[j]==e[i]:j+=1
        p=x[i*m:j*m];out.append(pudar(p,.005,.01) if e[i] and len(p)>.1*SR else senyap(min(1.6,len(p)/SR)));i=j
    y=np.concatenate(out)[:int(78*SR)];return aras(tapis(pudar(y,.01,.3),280,3400),-21)
@bunyi
def meriam():
    x=np.concatenate([baca(467883),senyap(3.6)]);n=len(x);t=np.arange(n)/SR;b=np.sin(2*np.pi*(46*t+9*(1-np.exp(-t/.05))))*np.exp(-t/.28);y=x/np.abs(x).max()+.8*b;return pudar(aras(gema(y,2.8,.38,1400,.09),-17),.001,1.5)
LINGKAR='terminal riuh pasar budak sekolah burung aviari cengkerik air jalan lebuhraya angin jet jetjauh heli stadium pejabat hospital kawad siren_polis siren_ambulans siren_bomba siren_eskort azan mengaji selawat palestin mac atc'.split()
def simpan(n):
    y=had(B[n]());L=len(y)/SR
    if n in LINGKAR:y=np.concatenate([y,y[:int(.3*SR)]])          # ekor supaya titik gelung tak kena pelapik MP3
    kb='48k' if n in('jetjauh','angin','lebuhraya','azan','mengaji','atc') else '96k' if n=='selawat' else '64k'
    p=subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-c:a','libmp3lame','-b:a',kb,'-map_metadata','-1',f'{OUT}/{n}.mp3'],input=y.astype(np.float32).tobytes(),capture_output=True)
    assert not p.returncode,p.stderr
    return n,round(L,4),round(np.abs(y).max(),2),round(20*np.log10(rms(y)),1),os.path.getsize(f'{OUT}/{n}.mp3')//1024
import json
mahu=sys.argv[3].split(',') if len(sys.argv)>3 else list(B);T={}
for n in mahu:
    r=simpan(n);print(*r);T[n]=r[1]
J=f'{OUT}/gelung.json';G=json.load(open(J)) if os.path.exists(J) else {}
G.update({n:T[n] for n in LINGKAR if n in T});json.dump(G,open(J,'w'),separators=(',',':'))
