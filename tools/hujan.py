# Sintesis bunyi hujan: hasilkan hujan.raw, kemudian ffmpeg -f s16le -ar 44100 -ac 2 -i hujan.raw -b:a 96k bunyi/hujan.mp3
import numpy as np
from numpy.fft import irfft,rfftfreq
sr=44100;L=16.;N=int(sr*L);r=np.random.default_rng(7)
def bising(f):
    F=rfftfreq(N,1/sr);X=(r.normal(size=F.size)+1j*r.normal(size=F.size))*f(F+1);x=irfft(X,N);return x/x.std()
o=[]
for c in range(2):
    a=bising(lambda f:(f/900)**.5/(1+(f/2600)**2)**.9)*.5+bising(lambda f:1/(1+(f/220)**2))*.22+bising(lambda f:(f>4500)/(1+(f/8000)**4))*.12
    t=np.arange(N)/sr;a*=1+.10*np.sin(2*np.pi*t/L*3+c)+.07*np.sin(2*np.pi*t/L*7+2*c)
    # titisan dekat: denting pendek berlegar
    for _ in range(1500):
        n0=r.integers(N);d=int(sr*r.uniform(.004,.018));f=r.uniform(1100,5200);e=np.exp(-np.arange(d)/(d*.22));s=np.sin(2*np.pi*f*np.arange(d)/sr*(1+.0*0))*e*r.uniform(.05,.55)**1.5
        i=(n0+np.arange(d))%N;a[i]+=s*1.6
    o.append(a)
o=np.array(o).T;o/=np.abs(o).max()/.7
# gelung lancar: isyarat berkala, jadi tambah ekor .3 s
o=np.vstack([o,o[:int(.35*sr)]]);(o*32767).astype('<i2').tofile('hujan.raw')
