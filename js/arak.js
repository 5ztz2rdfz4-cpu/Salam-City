// Perarakan Hari Kebangsaan yang bergerak: laluan gelung, templat kawad, susunan kontinjen, pancaragam di lapang simen.
// Kedudukan setiap peserta disimpan sebagai [jarak di laluan, lateral]; js/ramai.js menggerakkannya di GPU.
import {rng,rect,rrect,ell} from './kit.js';
import {teksMuat} from './tanda.js';
import {roda} from './templat.js';
const S3=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)};
// ---------- laluan: Persiaran Merdeka, jambatan, belok kiri tiga kali dan masuk semula ke persiaran. Titik [x,z,y,lebar]
export function laluan(w){const LE=w.paths.find(P=>Math.abs(P.p[0][0]-330)<1&&Math.abs(P.p[0][1]+1350)<1&&P.t==='d4').p.filter(q=>q[1]<-560).map(q=>[q[0],q[1]]).reverse();
  const xe=LE[0][0]+(LE[0][0]-LE[1][0])*(LE[0][1]+560)/(LE[1][1]-LE[0][1])*-1;const K=[[-1350,-560],[xe,-560],...LE.slice(1,-1),[330,-1350],[-1350,-1350]],n=K.length,P=[];
  for(let i=0;i<n;i++){const a=K[(i-1+n)%n],b=K[i],c=K[(i+1)%n],u=[b[0]-a[0],b[1]-a[1]],v=[c[0]-b[0],c[1]-b[1]],lu=Math.hypot(...u),lv=Math.hypot(...v),s=Math.abs(Math.atan2(u[0]*v[1]-u[1]*v[0],u[0]*v[0]+u[1]*v[1]));if(s<.5){P.push(b);continue}const R=15;for(let k=0;k<=12;k++){const t=k/12,p0=[b[0]-u[0]/lu*R,b[1]-u[1]/lu*R],p2=[b[0]+v[0]/lv*R,b[1]+v[1]/lv*R],a0=(1-t)**2,a1=2*t*(1-t)*.62,a2=t*t,W=a0+a1+a2;P.push([0,1].map(j=>(p0[j]*a0+b[j]*a1+p2[j]*a2)/W))}}
  const d=[0];for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length];d.push(d[i]+Math.hypot(b[0]-a[0],b[1]-a[1]))}const L=d[P.length],N=1400,R=[];let j=0;
  // mula di tengah kaki barat supaya sambungan gelung jauh daripada Balai
  for(let i=0;i<N;i++){const s=L*i/N;while(d[j+1]<s)j++;const a=P[j],b=P[(j+1)%P.length],t=(s-d[j])/(d[j+1]-d[j]),x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t,kaki=Math.abs(z+560)<9&&x<447;R.push([x,z,kaki?8.6*Math.min(S3((x+306)/150),S3((434-x)/150)):0,kaki?.5+.5*Math.min(S3((-338-x)/42),S3((x+1330)/42)):.5])}
  return{R,L,N}}
export const diR=(A,s)=>{const f=((s%A.L+A.L)%A.L)/A.L*A.N,i=Math.floor(f)%A.N,t=f-Math.floor(f),a=A.R[i],b=A.R[(i+1)%A.N],dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz)||1;return[a[0]+dx*t,a[1]+dz*t,a[2]+(b[2]-a[2])*t,a[3]+(b[3]-a[3])*t,dx/l,dz/l]};
// ---------- templat anggota kawad: kaki lurus dan tangan lurus, dihayun oleh pelorek
const beam=(w,m,a,c,t,h)=>w.beam(m,a,c,t,h),bx=(w,m,x,y,z,W,H,D,o)=>w.box(m,x,y,z,W,H,D,o);
export function templatArak(w){const T=(n,f)=>w.template(n,f),b=(...a)=>bx(w,...a);
  const kepala=t=>{w.cyl('kulit',0,1.46,0,.085,.105,.25,7);
    if(t==='baret'){w.cyl('baret',-.01,1.66,.02,.15,.12,.07,8);b('emas',.12,1.68,-.05,.02,.05,.05,{cap:null})}
    else if(t==='bhijau')w.cyl('hijau',-.01,1.66,.02,.15,.12,.07,8);
    else if(t==='bbiru')w.cyl('biruPolis',-.01,1.66,.02,.15,.12,.07,8);
    else if(t==='topi'){w.cyl('putih',0,1.67,0,.12,.165,.09,10);b('hitam',.12,1.65,0,.1,.025,.2)}
    else if(t==='hitamcap'){w.cyl('navy',0,1.67,0,.12,.16,.09,10);b('hitam',.12,1.65,0,.1,.025,.2)}
    else if(t==='besi')w.cyl('hijauTentera',0,1.6,0,.15,.09,.15,9);
    else if(t==='ssf'){w.cyl('hitam',0,1.46,0,.1,.11,.15,8);w.cyl('hitam',0,1.6,0,.15,.1,.16,9);b('kacaGelap',.09,1.56,0,.05,.05,.16,{cap:null})}
    else if(t==='bomba'){w.cyl('kuning',0,1.61,0,.17,.08,.14,9)}else if(t==='jpam')w.cyl('oren',0,1.61,0,.16,.08,.14,9);
    else if(t==='songkok')w.cyl('hitam',0,1.63,0,.115,.105,.11,8);
    else if(t==='tudung'){w.loft('putih',t=>ell(.3-.17*t,.26-.13*t,9),1.2,1.7,3,{cap:'putih'});w.cyl('kulit',.075,1.5,0,.07,.07,.14,6)}
    else w.cyl('hitam',-.01,1.62,0,.115,.07,.1,7)};
  // sl = bahan seluar, tali = tali pinggang dan sarung tangan, senjata = batang pejal ringkas di dada
  const orang=(topi,sl,tali,senjata)=>()=>{for(const s of[-1,1]){b(sl,0,.1,s*.1,.17,.76,.155,{cap:null});b('hitam',.045,0,s*.1,.27,.12,.12)}
    w.loft('baju',t=>rrect(.25,.4+.04*t,.09,1),.8,1.45,1,{cap:'baju'});b(tali||'hitam',0,.86,0,.27,.055,.42,{cap:null});
    if(senjata){for(const s of[-1,1]){beam(w,'baju',[0,1.38,s*.24],[.05,1.08,s*.28],.1);beam(w,'baju',[.05,1.08,s*.28],[.25,s>0?1.32:1.12,s*.1],.085)}beam(w,'hitam',[.25,1.0,-.2],[.25,1.46,.2],.05)}
    else for(const s of[-1,1]){beam(w,'baju',[0,1.41,s*.262],[0,.94,s*.272],.095);b(tali==='putih'?'putih':'kulit',0,.82,s*.272,.09,.13,.075)}kepala(topi)};
  const HM={baret:'baret',bhijau:'hijau',bbiru:'biruPolis',topi:'putih',hitamcap:'navy',besi:'hijauTentera',ssf:'hitam',bomba:'kuning',jpam:'oren',songkok:'hitam',tudung:'putih',rambut:'hitam'};
  const jauh=(topi,sl)=>()=>{for(const s of[-1,1])b(sl,0,0,s*.1,.17,.84,.15,{cap:null});b('baju',0,.82,0,.26,.63,.5);b(HM[topi],0,1.45,0,.2,.28,.2)},jj=(topi,sl)=>()=>{b(sl,0,0,0,.2,.82,.36,{cap:null});b('baju',0,.82,0,.28,.63,.52,{cap:null});b(HM[topi],0,1.45,0,.26,.28,.3)};
  for(const[n,t,sl,tl,s]of[['kwDarat','baret','baju','hitam',1],['kwRenjer','bhijau','baju','hitam',1],['kwBesi','besi','baju','hitam',1],['kwLaut','topi','baju','putih',1],['kwUdara','bbiru','baju','putih',1],['kwKomando','baret','hitam','hitam',1],['kwPolis','hitamcap','baju','putih',0],['kwPolisS','hitamcap','baju','putih',1],['kwFru','besi','navy','hitam',0],['kwBomba','bomba','baju','putih',0],['kwApm','jpam','navy','putih',0],['kwRasmi','songkok','hitam','putih',0],['kwBiasa','rambut','hitam','putih',0],['kwTudung','tudung','baju','putih',0],['kwKrs','baret','navy','putih',0],['kwPengakap','bhijau','hijauTentera','putih',0],['kwSsf','ssf','hitam','hitam',1]]){T(n,orang(t,sl,tl,s));T(n+'_jauh',jauh(t,sl));T(n+'_jj',jj(t,sl))}
  // pembawa panji: batang di dada, kain berkibar
  for(const[n,m]of[['kwPanjiM','bendera'],['kwPanjiN','benderaN9'],['kwPanjiC','benderaCity']]){T(n,()=>{orang('topi','putih','putih',1)();w.cyl('putih',.3,.75,0,.025,.02,3.5,5);w.cyl('emas',.3,4.22,0,.05,.01,.14,5);w.surf(m,(u,v)=>[.3-u*2.2,3.0+v*1.15-u*u*.12,Math.sin(u*6.2)*.13*u],6,1,{back:null,uv:(u,v)=>[u,v]})});T(n+'_jauh',()=>{jauh('topi','putih')();w.surf(m,(u,v)=>[.3-u*2.2,3.0+v*1.15,0],1,1,{back:null,uv:(u,v)=>[u,v]});b('putih',.3,.8,0,.05,3.4,.05)})}
  // ---- pemuzik pancaragam: berdiri tetap sambil bermain. Lengan digerakkan pelorek
  const uni=(bawah=true)=>{for(const s of[-1,1]){b('putih',0,.1,s*.1,.17,.76,.155,{cap:null});b('hitam',.045,0,s*.1,.27,.12,.12)}w.loft('merah',t=>rrect(.25,.4+.04*t,.09,1),.8,1.45,1,{cap:'merah'});b('putih',0,.86,0,.27,.055,.42,{cap:null});for(const y of[1,1.15,1.3])b('emas',.125,y,0,.02,.03,.3,{cap:null});for(const s of[-1,1])b('emas',0,1.41,s*.23,.14,.04,.14);w.cyl('kulit',0,1.46,0,.085,.105,.22,7);w.cyl('hitam',0,1.64,0,.12,.13,.24,9);b('emas',.12,1.7,0,.03,.12,.08,{cap:null});w.cyl('putih',.1,1.86,0,.03,.02,.2,5)};
  const lengan=(z,a,c)=>{beam(w,'merah',[0,1.38,z],[.12,1.12,z*1.12],.1);beam(w,'merah',[.12,1.12,z*1.12],[a,c,z*.8],.085);b('putih',a-.04,c-.05,z*.8,.09,.1,.08)};
  const jM=m=>()=>{b('putih',0,0,0,.2,.82,.34,{cap:null});b('merah',0,.82,0,.27,.63,.5);b('hitam',0,1.45,0,.24,.42,.24);if(m)b(m,.38,.8,0,.32,.34,.46)};
  T('muDram',()=>{uni();for(const s of[-1,1]){lengan(s*.24,.34,1.14);beam(w,'kayu',[.32,1.16,s*.2],[.52,1.22,s*.06],.025)}w.cyl('putih',.42,.8,0,.21,.21,.26,12);w.cyl('merah',.42,.8,0,.225,.225,.05,12);w.cyl('merah',.42,1.02,0,.225,.225,.05,12)});T('muDram_jauh',jM('putih'));
  T('muBes',()=>{uni();for(const s of[-1,1]){lengan(s*.26,.36,1.1);w.cyl('kulit',.42,1.04,s*.42,.06,.06,.1,7)}w.surf('merah',(u,v)=>{const a=v*Math.PI*2;return[.5+Math.cos(a)*.42,1.02+Math.sin(a)*.42,(u-.5)*.5]},1,18,{back:'merah'});for(const s of[-1,1]){const D=ell(.42,.42,18).map(p=>[.5+p[0],1.02+p[1],s*.25]);for(let i=1;i<17;i++)w.tri('putih',...(s>0?[D[0],D[i],D[i+1]]:[D[0],D[i+1],D[i]]))}});T('muBes_jauh',jM('merah'));
  T('muSuling',()=>{uni();for(const s of[-1,1]){beam(w,'merah',[0,1.38,s*.24],[.16,1.24,s>0?.34:-.2],.095);beam(w,'merah',[.16,1.24,s>0?.34:-.2],[.2,1.5,s>0?.3:.08],.08)}beam(w,'emas',[.17,1.53,-.06],[.17,1.5,.52],.035)});T('muSuling_jauh',jM());
  T('muTrompet',()=>{uni();for(const s of[-1,1]){beam(w,'merah',[0,1.38,s*.24],[.16,1.26,s*.3],.095);beam(w,'merah',[.16,1.26,s*.3],[.34,1.48,s*.06],.08)}beam(w,'emas',[.14,1.52,0],[.62,1.55,0],.04);beam(w,'emas',[.24,1.44,0],[.5,1.45,0],.05);w.surf('emas',(u,v)=>{const a=v*Math.PI*2,r=.03+u*u*.12;return[.6+u*.16,1.55+Math.cos(a)*r,Math.sin(a)*r]},3,9,{back:'emas'})});T('muTrompet_jauh',jM());
  T('muTuba',()=>{uni();for(const s of[-1,1])lengan(s*.24,.3,1.2);w.surf('emas',(u,v)=>{const a=v*Math.PI*2,r=.05+u**2*.3;return[.12+Math.sin(u*2)*.06+Math.cos(a)*r,1.1+u*1.15,.34+Math.sin(a)*r]},8,12,{back:'emas'});w.cyl('emas',.2,.9,.2,.17,.17,.36,9)});T('muTuba_jauh',jM('emas'));
  T('muSimbal',()=>{uni();for(const s of[-1,1]){lengan(s*.24,.32,1.28);w.surf('emas',(u,v)=>{const a=v*Math.PI*2;return[.36+Math.cos(a)*.2*u,1.3+Math.sin(a)*.2*u,s*(.12+.05*(1-u))]},1,12,{back:'emas'})}});T('muSimbal_jauh',jM('emas'));
  T('muKetua',()=>{uni();w.cyl('putih',0,1.88,0,.16,.12,.16,9);lengan(-.24,.06,.95);beam(w,'merah',[0,1.38,.24],[.18,1.6,.36],.1);beam(w,'merah',[.18,1.6,.36],[.26,1.9,.3],.085);beam(w,'emas',[.26,1.2,.3],[.26,2.6,.3],.04);w.cyl('emas',.26,2.55,.3,.08,.05,.16,8)});T('muKetua_jauh',jM());
  // meriam upacara beroda kayu dan anak kapalnya. Laras ke +x
  T('meriam',()=>{beam(w,'hijauTentera',[-.7,1.12,0],[1.9,1.62,0],.3);w.surf('hitam',(u,v)=>{const a=v*Math.PI*2,r=.17-.05*u;return[-.6+u*3.1,1.14+u*.6+Math.cos(a)*r,Math.sin(a)*r]},4,10,{back:null});w.surf('hitam',(u,v)=>{const a=v*Math.PI*2;return[2.42+u*.12,1.74+Math.cos(a)*.17,Math.sin(a)*.17]},1,10,{back:'hitam'});beam(w,'hijauTentera',[-.2,.9,.3],[-2.6,.16,.7],.16);beam(w,'hijauTentera',[-.2,.9,-.3],[-2.6,.16,-.7],.16);b('hijauTentera',.45,.9,0,.12,1.05,1.6);
    for(const s of[-1,1]){for(let i=0;i<14;i++){const a=i/14*Math.PI*2,c=(i+1)/14*Math.PI*2;beam(w,'hitam',[Math.cos(a)*.62,.64+Math.sin(a)*.62,s*.95],[Math.cos(c)*.62,.64+Math.sin(c)*.62,s*.95],.11)}for(let i=0;i<4;i++){const a=i/4*Math.PI;beam(w,'hijauTentera',[Math.cos(a)*.6,.64+Math.sin(a)*.6,s*.95],[-Math.cos(a)*.6,.64-Math.sin(a)*.6,s*.95],.07)}}beam(w,'hitam',[0,.64,-1],[0,.64,1],.12)});
}
// ---------- susunan kontinjen. Arah jalan = jarak menaik, jadi ketua perarakan berada pada jarak paling besar
const HIJAU=[.17,.21,.11],PUTIH=[.93,.93,.92],UDARA=[.24,.33,.46],POLIS=[.035,.05,.12],BOMBA=[.05,.06,.1],JPAM=[.07,.13,.3],HITAM=[.03,.03,.035],MB=[.016,.062,.046];
export function kontinjen(w){const A=laluan(w),r=rng(1957),N=26,B=14,F=1.3,D=1.3,U=[];let c=0,u=null,kn=0;
  const unit=()=>{u={s:-c,it:new Map(),a:1e9,b:-1e9};U.push(u);return u};
  // mod 1 = kawad penuh, 2 = kaki sahaja (memegang sesuatu), 0 = kenderaan
  const put=(n,mod,s,z,ry=0,k=1,col=null,y=0)=>{const q=n+'|'+mod;let a=u.it.get(q);if(!a)u.it.set(q,a=[]);const e=Math.cos(ry)*k,f=Math.sin(ry)*k;a.push(e,0,-f,0,0,k,0,0,f,0,e,0,s,y,z,1,...(col||[1,1,1]));u.a=Math.min(u.a,s);u.b=Math.max(u.b,s)};
  // kain rentang: sebaris anggota memegang kain nama pasukan
  const kain=(t,m,j,col,o={})=>{unit();const W=o.W||24,n='kain'+(kn++),H=o.H||1.75;w.template(n,()=>{w.box(m,0,1.0,0,.07,H,W,{});for(const y of[.96,1+H-.03])w.box('emas',0,y,0,.09,.07,W+.1,{});teksMuat(w,'neonPutih',t,.055,1+H*(o.t2?.42:.24),0,H*(o.t2?.42:.6),W-2,.03,Math.PI/2);if(o.t2)teksMuat(w,'tandaEmas',o.t2,.055,1+H*.12,0,H*.2,W-4,.03,Math.PI/2)});w.template(n+'_jauh',()=>{w.box(m,0,1,0,.07,H,W,{});w.box('neonPutih',.05,1+H*.32,0,.02,H*.3,Math.min(W-3,t.length*.62),{cap:null})});
    put(n,0,-c,0);for(let z=-W/2+.6;z<=W/2;z+=1.3)put(j,2,-c-.45,z,0,o.k||1,col);c+=6};
  // satu blok 26 fail x 14 baris: pegawai, tiga panji, kemudian barisan
  const blok=(j,col,o={})=>{unit();const k=o.k||1,nb=o.B||B,m=o.m||1;put(j,1,-c,0,0,k*1.02,col);for(const s of[-1,1])put(j,1,-c-1.3,s*F*1.5,0,k,col);['kwPanjiN','kwPanjiM','kwPanjiC'].forEach((p,i)=>put(p,2,-c-2.7,(i-1)*F*3,0,1.04,PUTIH));c+=4.6;for(let i=0;i<N;i++)for(let q=0;q<nb;q++)put(j,/Darat|Renjer|Besi|Laut|Udara|Komando|PolisS|Ssf/.test(j)?2:m,-c-q*D*(k<.9?.86:1),(i-(N-1)/2)*F,0,k*(k<.9?.96+r()*.07:1),o.c2&&(i<3||i>=N-3)?o.c2:col);c+=(nb-1)*D*(k<.9?.86:1)+(o.J||9)};
  // barisan kenderaan n x k. z=jarak sisi penuh, d=jarak depan belakang
  const kend=(n,k,z,d,L,f)=>{for(let a=0;a<n;a++){unit();for(let i=0;i<k;i++)f(-c-a*0-L/2,(i-(k-1)/2)*z,a*k+i);c+=d}c+=5};
  const V=(j,o={})=>(s,z,i)=>{put(typeof j==='string'?j:j[i%j.length],0,s,z,0,o.s||1,o.c||null);if(o.org)put(o.org,0,s+(o.x||0),z+.45,0,1,o.oc,o.y);if(o.p)put(['kwPanjiM','kwPanjiN','kwPanjiC'][i%3],0,s-(o.px||1.8),z,0,1,PUTIH,o.y)};
  const motor=(j,col)=>(s,z)=>{put(j,0,s,z,0,1.1,col?.m||[.9,.91,.93]);put('penunggang',0,s,z,0,1.1,col?.p||POLIS)};
  // ---- kepala
  kend(3,8,3.6,5,3,motor('motorPolis'));kain('HARI KEBANGSAAN MALAYSIA','merah','kwRasmi',[.05,.06,.16],{W:30,H:2.7,t2:'SALAM CITY, NEGERI SEMBILAN'});
  unit();for(let k=0;k<10;k++)for(let i=0;i<20;i++)put(['kwPanjiM','kwPanjiM','kwPanjiN','kwPanjiC'][k<5?0:k<8?2:3],2,-c-k*2.7,(i-9.5)*1.7,0,1,PUTIH);c+=36;
  // ---- Tentera Darat
  for(const[t,j,n,col]of[['REJIMEN ASKAR MELAYU DIRAJA','kwDarat',4,HIJAU],['REJIMEN RENJER DIRAJA','kwRenjer',3,HIJAU],['REJIMEN GERAK KHAS','kwKomando',2,[.13,.16,.09]]]){kain(t,'hijauTentera',j,col);for(let i=0;i<n;i++)blok(j,col)}
  kain('KOR ARMOR DIRAJA','hijauTentera','kwBesi',HIJAU);blok('kwBesi',HIJAU);kend(4,4,8,11.5,7,V('kebal',{org:'kwBesi',oc:HIJAU,x:-.5,y:1.1}));kend(3,4,8,11,7.4,V('pengangkut',{p:1,y:1.4,px:1.2}));
  kain('REJIMEN ARTILERI DIRAJA','hijauTentera','kwDarat',HIJAU);blok('kwDarat',HIJAU);kend(2,4,8,18,13,V('trakBerat'));
  kain('REJIMEN ASKAR JURUTERA DIRAJA','hijauTentera','kwBesi',HIJAU);blok('kwBesi',HIJAU);kend(2,4,8,11.5,7.6,V('trakTentera'));
  kain('REJIMEN SEMBOYAN DIRAJA','hijauTentera','kwRenjer',HIJAU);blok('kwRenjer',HIJAU);kain('KOR KESIHATAN DIRAJA','hijauTentera','kwDarat',HIJAU);blok('kwDarat',HIJAU);kend(1,4,8,11,7,V('ambulan'));kain('KOR POLIS TENTERA DIRAJA','hijauTentera','kwBesi',HIJAU);blok('kwBesi',HIJAU);kend(1,8,3.8,6,3,motor('motorKuasa',{m:[.2,.25,.13],p:HIJAU}));
  // ---- Tentera Laut dan Tentera Udara
  kain('TENTERA LAUT DIRAJA MALAYSIA','navy','kwLaut',PUTIH);for(let i=0;i<3;i++)blok('kwLaut',PUTIH);kain('PASUKAN KHAS LAUT: PASKAL','navy','kwKomando',[.05,.07,.1]);blok('kwKomando',[.05,.07,.1]);kend(2,4,8,21,16.5,V('trakBot'));
  kain('TENTERA UDARA DIRAJA MALAYSIA','biruPolis','kwUdara',UDARA);for(let i=0;i<3;i++)blok('kwUdara',UDARA);kain('PASUKAN KHAS UDARA: PASKAU','biruPolis','kwKomando',[.1,.13,.18]);blok('kwKomando',[.1,.13,.18]);kend(1,4,8,11,7.6,V('trakTentera'));
  // ---- Polis Diraja Malaysia mengikut jabatan dan pasukan
  kain('POLIS DIRAJA MALAYSIA','navy','kwPolis',POLIS,{t2:'KONTINJEN NEGERI SEMBILAN'});for(let i=0;i<2;i++)blok('kwPolis',POLIS);kain('PASUKAN GERAKAN AM','navy','kwPolisS',[.1,.13,.08]);blok('kwPolisS',[.1,.13,.08]);kain('PASUKAN SIMPANAN PERSEKUTUAN','navy','kwFru',[.24,.05,.05]);blok('kwFru',[.24,.05,.05]);kain('BAHAGIAN SIASATAN JENAYAH','navy','kwRasmi',[.1,.1,.13]);blok('kwRasmi',[.1,.1,.13]);kain('POLIS MARIN','navy','kwPolis',[.12,.2,.36]);blok('kwPolis',[.12,.2,.36]);
  kain('UNIT BERKUDA','navy','kwPolis',POLIS);kend(4,9,3.6,4.8,3,V('kudaPolis',{c:POLIS}));kain('TRAFIK DAN KAWALAN JALAN RAYA','navy','kwPolis',PUTIH);blok('kwPolis',PUTIH);kend(4,8,3.8,4.6,3,motor('motorPolis'));kend(3,5,6.2,7,5,V(['polis','polisSuv','polis']));
  // ---- agensi
  kain('BOMBA DAN PENYELAMAT MALAYSIA','merah','kwBomba',BOMBA);for(let i=0;i<2;i++)blok('kwBomba',BOMBA);kend(1,4,8,12,9,V('bomba'));kend(1,4,8,13,10,V('bombaTangga'));
  kain('ANGKATAN PERTAHANAN AWAM','orenAPM','kwApm',JPAM);blok('kwApm',JPAM);kend(1,4,8,10,7,V('trakAPM'));kain('JABATAN PENGANGKUTAN JALAN','navy','kwPolis',[.05,.09,.2]);blok('kwPolis',[.05,.09,.2]);kend(1,5,6.2,7,5,V('penguatkuasa'));
  kain('MAJLIS BANDARAYA SALAM CITY','cityHijau','kwRasmi',MB);for(let i=0;i<2;i++)blok('kwRasmi',MB);kend(1,4,8,11,8,V(['trakSampah','trakAir','trakSapu','trakAir']));kend(1,8,3.8,6,3,motor('motorKuasa',{p:MB}));kend(1,4,8,15,13,V('basAntara'));
  // ---- sekolah: menengah dahulu, kemudian rendah (lebih kecil)
  const H1=[.95,.95,.94];
  for(const[t,m,j,col]of[['KADET REMAJA SEKOLAH','navy','kwKrs',[.12,.17,.34]],['PENGAKAP MALAYSIA','hijauTentera','kwPengakap',[.62,.5,.3]],['PERSATUAN PUTERI ISLAM','teal','kwTudung',[.1,.45,.42]],['PERSATUAN BULAN SABIT MERAH','merah','kwKrs',H1],['KADET POLIS SMK SALAM CITY','navy','kwPolis',[.07,.1,.24]]]){kain(t,m,j,col,{k:.92,t2:t.includes('SMK')?null:'SMK SALAM CITY'});blok(j,col,{k:.92})}
  for(const[t,m,j,col]of[['TUNAS KADET REMAJA SEKOLAH','biruPolis','kwKrs',[.3,.5,.78]],['TUNAS PENGAKAP','hijau','kwPengakap',[.25,.42,.7]],['TUNAS PUTERI ISLAM','teal','kwTudung',[.35,.66,.72]],['MURID SK SALAM CITY','merah','kwBiasa',H1]]){kain(t,m,j,col,{k:.76,t2:t.includes('SK SALAM')?null:'SK SALAM CITY'});blok(j,col,{k:.76})}
  kain('UNIVERSITI SALAM','airNavy','kwRasmi',[.05,.08,.2]);blok('kwRasmi',[.05,.08,.2]);blok('kwTudung',[.05,.08,.2]);
  // ---- kumpulan Salam
  kain('HOSPITAL SALAM','teal','kwTudung',H1);blok('kwTudung',H1);kend(1,4,8,10,7,V('ambulan'));kain('SALAM HQ','cityHijau','kwRasmi',HITAM,{t2:'IBU PEJABAT KUMPULAN SALAM'});blok('kwRasmi',HITAM);blok('kwTudung',[.02,.24,.2]);
  kain('SALAM INTERNATIONAL AIRPORT','airNavy','kwBiasa',[.9,.45,.08]);blok('kwBiasa',[.9,.45,.08]);kend(1,4,8,10,7,V(['gse_tolak','gse_bagasi','gse_van','gse_tolak']));kain('SALAM AIRLINES','airNavy','kwLaut',[.05,.07,.16]);blok('kwLaut',[.05,.07,.16]);blok('kwTudung',[.05,.07,.16]);kain('SALAM AUTOMOBILE','autoHitam','kwBiasa',[.5,.05,.06]);blok('kwBiasa',[.5,.05,.06]);kend(3,5,6.2,7.4,5,(s,z,i)=>put(i%2?'suv':'sedan',0,s,z,0,1,[[.93,.93,.92],[.5,.04,.05],[.06,.06,.07],[.1,.18,.4],[.7,.72,.74]][i%5]));
  // ---- penutup: Salam Special Force, serba hitam
  c+=10;kend(3,7,4.4,5.4,3,(s,z,i)=>{const a=Math.abs(i%7-3)*1.1;put('ssfMotor',0,s-a,z)});kain('SALAM SPECIAL FORCE','hitam','kwSsf',HITAM,{W:30,H:2.3});for(let i=0;i<4;i++)blok('kwSsf',HITAM);kend(2,4,8,11,7.5,V('ssfTrak'));kend(2,5,6.2,7.6,5.2,V('ssfSuvL'));kend(1,4,8,13,10,V('ssfArahan'));kend(2,5,6.2,7.6,5.2,V(['ssfSuv','ssfSedan','ssfPikap','ssfSedan','ssfSuv']));kend(1,5,6.2,8,5.4,V('ssfVan'));
  // jarak antara unit diregangkan supaya barisan memenuhi seluruh gelung tanpa putus
  const n=U.length,le=(A.L-c-12)/n;if(le<0)console.warn('perarakan terlalu panjang',c,A.L);let tb=0;U.forEach((q,i)=>{tb+=Math.max(0,le);q.g=-tb});let org=0;for(const q of U){for(const[k,a]of q.it){for(let i=12;i<a.length;i+=19)a[i]+=q.g;if(!k.endsWith('|0'))org+=a.length/19}q.a+=q.g;q.b+=q.g}
  return Object.assign(A,{U,panjang:c+tb,orang:org})}
// ---------- pancaragam, meriam dan barisan kehormatan di lapang simen (asal = tengah lapang, menghadap Balai di -z). w.orangTetap(acara,templat,mod,...)
export function pancaragam(w){const P=(n,m,x,z,k=1,c=null,ry=Math.PI/2)=>w.orangTetap('p',n,m,x,z,ry,k,c,.32),G=1.7;P('muKetua',4,0,-35.5,1.08);for(const s of[-1,1])P('muKetua',4,s*24,-34,1.04);
  const B=[['muSuling',2,30,5],['muTrompet',2,30,5],['muDram',3,26,3],['muBes',2,16,3],['muSimbal',1,18,3],['muTuba',2,24,5]];let z=-31;for(const[n,b,k,m]of B){for(let q=0;q<b;q++){for(let i=0;i<k;i++)P(n,m,(i-(k-1)/2)*G*(n==='muBes'?1.7:1)*(n==='muSimbal'?1.5:1),z);z+=1.9}z+=.7}
  // dua barisan dram besar di kiri dan kanan
  for(const s of[-1,1])for(let i=0;i<3;i++)for(let k=0;k<8;k++)P(i===1?'muBes':'muDram',3,s*(36+i*2.4),-30+k*2.7);
  // 14 pucuk meriam upacara di belakang, laras ke langit selatan
  w.meriam=[];for(let i=0;i<14;i++){const x=(i-6.5)*11.2;w.orangTetap('p','meriam',0,x,16,-Math.PI/2,1.15,null,.32);w.meriam.push([...w.w2(x,19.6),2.5]);for(const[a,b,m]of[[-1.9,14.6,4],[1.9,14.6,4],[-2.2,17.4,4],[2.2,17.4,4],[0,11.4,4]])P('kwBesi',m,x+a,b,1,HIJAU,-Math.PI/2)}
  for(let i=0;i<44;i++)P('kwLaut',4,(i-21.5)*1.7,8.6,1,PUTIH);for(const s of[-1,1])for(let i=0;i<9;i++)P(['kwPanjiM','kwPanjiN','kwPanjiC'][i%3],4,s*(47+i*2.6),-34,1.05,PUTIH)}
// penonton di kaki lima sepanjang jalan yang dilalui selain persiaran, dan penghadang
export function penontonLaluan(w,A){const r=rng(831),CB=[[.85,.1,.12],[.95,.95,.95],[.12,.3,.65],[.95,.8,.15],[.2,.5,.35],[.1,.1,.12],[.9,.55,.65],[.4,.65,.85]];for(let s=0;s<A.L;s+=1.5){const[x,z,y,k,dx,dz]=diR(A,s);if(k>.52||y>.3)continue;for(const e of[-1,1]){if(r()<.42)continue;const o=e*(10.9+r()*1.5),X=x-dz*o,Z=z+dx*o;if(w.padaJalan(X,Z))continue;w.orangTetap('p',r()<.3?'hpTudung':'hpBiasa',4,X,Z,Math.atan2(e*dx,e*dz),.9+r()*.14,CB[r()*8|0],.24)}}}
