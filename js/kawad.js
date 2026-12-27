// Perarakan Hari Kebangsaan di Persiaran Merdeka: satu barisan penuh dari bahu ke bahu jalan, bergerak ke +x melalui hadapan Balai Merdeka.
// Peserta ialah figura lengkap; tanda senjata cuma satu batang pejal ringkas di dada. Kenderaan ialah bentuk pejal ringkas, muatan lori bertutup kanvas.
import {rng,rect,rrect,ell} from './kit.js';
import {logoRasmi,teksMuat} from './tanda.js';
import {roda} from './templat.js';
import {kebalHalus,pengangkutHalus,trakTenteraHalus,trakBeratHalus,trakBotHalus,jetHalus,heliHalus} from './halus.js';
const geser=(p,x,z)=>p.map(q=>[q[0]+x,q[1]+z]);
export function templatKawad(w){const T=(n,f)=>w.template(n,f),b=(m,x,y,z,W,H,D,o)=>w.box(m,x,y,z,W,H,D,o),J='hijauTentera',beam=(m,a,c,t,h)=>w.beam(m,a,c,t,h);
  // ---- satu acuan untuk semua anggota sepasukan, jadi langkah dan tangan serentak
  const anggota=(topi,batang)=>()=>{beam('baju',[.02,.86,.09],[.3,.12,.09],.15);beam('baju',[-.02,.86,-.09],[-.16,.05,-.09],.15);b('hitam',.36,.03,.09,.25,.1,.1);b('hitam',-.13,0,-.09,.24,.09,.1);w.loft('baju',t=>rect(.27-.03*t,.4+.03*t),.8,1.44,1,{cap:'baju'});b('hitam',0,.88,0,.29,.06,.42,{cap:null});
    if(batang){for(const s of[-1,1]){beam('baju',[0,1.38,s*.25],[.05,1.08,s*.28],.1);beam('baju',[.05,1.08,s*.28],[.25,s>0?1.32:1.12,s*.1],.085)}beam('hitam',[.25,1.0,-.2],[.25,1.42,.2],.05)}
    else{beam('baju',[0,1.4,.25],[-.24,.9,.27],.09);beam('baju',[0,1.4,-.25],[.3,.98,-.27],.09)}
    w.cyl('kulit',0,1.46,0,.09,.11,.24,6);w.cyl(topi,0,1.64,0,.145,topi==='baret'?.13:.1,topi==='baret'?.09:.14,7)};
  const jauh=topi=>()=>{b('baju',.05,0,0,.26,.8,.3,{cap:null});b('baju',0,.8,0,.27,.64,.46);b(topi,0,1.46,0,.2,.3,.2)};
  for(const[n,t,s]of[['askar','baret',1],['askarTopi',J,1],['askarSeragam','baju',1],['anggota','baju',0],['anggotaBomba','kuning',0],['anggotaJPAM','oren',0]]){T(n,anggota(t,s));T(n+'_jauh',jauh(t))}
  for(const[n,m]of[['panjiM','bendera'],['panjiN','benderaN9'],['panjiC','benderaCity']])T(n,()=>{if(!w.hd){b('hitam',0,0,0,.2,.84,.32,{cap:null});b('putih',0,.8,0,.27,.64,.46);beam('putih',[0,1.38,.2],[.26,1.2,.02],.09);w.cyl('kulit',0,1.44,0,.09,.11,.25,6);w.cyl('hitam',0,1.66,0,.12,.1,.08,6)}w.cyl('putih',.28,.7,0,.025,.02,3.5,4);w.surf(m,(u,v)=>[.28-u*2.3,2.95+v*1.2-u*u*.12,Math.sin(u*6.2)*.13*u],5,1,{back:null,uv:(u,v)=>[u,v]})});
  T('pemain',()=>{b('hitam',.02,0,.09,.16,.84,.14,{cap:null});b('hitam',-.02,0,-.09,.16,.84,.14,{cap:null});b('merah',0,.8,0,.27,.64,.46);for(const y of[1,1.15,1.3])b('emas',.14,y,0,.02,.03,.3,{cap:null});for(const s of[-1,1])beam('merah',[0,1.36,s*.26],[.3,1.1,s*.16],.09);w.cyl('kulit',0,1.46,0,.09,.11,.22,6);w.cyl('hitam',0,1.64,0,.12,.13,.24,8);b('emas',.12,1.72,0,.03,.1,.08,{cap:null})});
  // ---- tokoh tabik hormat di beranda
  T('tabik',()=>{for(const s of[-1,1])b('hitam',0,0,s*.1,.16,.84,.14,{cap:null});w.loft('baju',t=>rrect(.26,.44-.03*t,.1,1),.8,1.44,1);beam('baju',[0,1.38,-.25],[0,.86,-.27],.09);beam('baju',[0,1.38,.24],[.1,1.36,.56],.1);beam('baju',[.1,1.36,.56],[.12,1.6,.22],.085);b('kulit',.13,1.6,.15,.05,.1,.16);w.cyl('kulit',0,1.46,0,.09,.11,.24,8);b('hitam',0,1.68,0,.25,.11,.18)});
  T('tabikBomba',()=>{for(const s of[-1,1])b('hitam',0,0,s*.1,.16,.84,.14,{cap:null});w.loft('baju',t=>rrect(.26,.44-.03*t,.1,1),.8,1.44,1);beam('baju',[0,1.38,-.25],[0,.86,-.27],.09);beam('baju',[0,1.38,.24],[.1,1.36,.56],.1);beam('baju',[.1,1.36,.56],[.12,1.6,.22],.085);b('kulit',.13,1.6,.15,.05,.1,.16);w.cyl('kulit',0,1.46,0,.09,.11,.24,8);b('kuning',0,1.64,0,.27,.15,.23)});
  const lampu=(d,k,z=1,y=1.05)=>{for(const s of[-1,1]){b('lampuDepan',d,y,s*z*.9,.06,.17,.24);b('lampuBelakang',k,y,s*z,.05,.14,.2)}};
  // ---- kereta kebal, kereta perisai dan lori: badan pejal ringkas
  T('kebal',()=>{if(w.hd)return kebalHalus(w);for(const s of[-1,1]){w.loft('hitam',t=>rect(5.2+1.4*Math.sin(t*Math.PI),.58).map(p=>[p[0],p[1]+s*1.32]),.04,.98,4);b(J,0,.92,s*1.36,6.7,.4,.72)}roda(w,[-2.3,-1.15,0,1.15,2.3],1.6,.36);w.loft(J,t=>rect(5.6+t*.9,2.5),.5,1.3,1,{cap:J});w.loft(J,t=>rrect(3.3-t*.8,2.3-t*.5,.5,3).map(p=>[p[0]-.4,p[1]]),1.3,2.05,1,{cap:J});beam(J,[1,1.68,0],[3.5,1.76,0],.16);w.cyl('kanvasTentera',-.5,2.05,.35,.38,.38,.1,10);b('kanvasTentera',-2.9,1.32,0,.7,.3,2.1);lampu(3.24,-3.36,1.3)});
  T('pengangkut',()=>{if(w.hd)return pengangkutHalus(w);const A=[6.6,7.2,6.9,5.7],Q=[2.3,2.7,2.7,2.1],G=[0,0,0,.5];w.loft(J,t=>{const i=Math.round(t*3);return rect(A[i],Q[i]).map(p=>[p[0]-(p[0]>0?G[i]:0),p[1]])},.55,2.3,3,{cap:J});roda(w,[2.5,1.05,-.75,-2.2],1.3,.55);for(const s of[-1,1])b('kacaGelap',2.35,1.82,s*.62,.5,.3,.7,{cap:null});b('kanvasTentera',-1,2.3,0,2.8,.16,1.5);lampu(3.5,-3.52,1)});
  const kabin=(m,x)=>{b(m,x,.7,0,2.1,1.15,2.45);b(m,x-.3,1.85,0,1.5,.95,2.35);b('kacaGelap',x-.2,1.95,0,1.4,.62,2.39,{cap:null});b('hitam',x+1.08,.75,0,.08,.4,2.3,{cap:null})};
  T('trakTentera',()=>{if(w.hd)return trakTenteraHalus(w);kabin(J,2.9);b(J,-1.1,.85,0,5.2,.8,2.4);w.surf('kanvasTentera',(u,v)=>{const a=v*Math.PI;return[-3.65+u*5.1,1.6+1.65*Math.min(1,Math.sin(a)**.45),-Math.cos(a)*1.18]},1,10,{});b('hitam',-3.62,1.65,0,.04,1.3,2,{cap:null});b('hitam',0,.6,0,6.6,.3,1);roda(w,[2.7,-1.3,-2.6],1.18,.52);lampu(3.98,-3.72,1)});
  // lori berat empat gandar: muatan panjang bertutup kanvas dan diikat tali
  T('trakBerat',()=>{if(w.hd)return trakBeratHalus(w);kabin(J,5.4);b('hitam',0,.62,0,12.4,.34,1.1);b(J,-1.2,.98,0,10.8,.22,2.6);w.loft('kanvasTentera',t=>rrect(10-t*.5,2.3-t*t*.7,.35,2).map(p=>[p[0]-1.2,p[1]]),1.2,2.95,4,{cap:'kanvasTentera'});for(let i=0;i<5;i++)w.loft('hitam',t=>rect(.09,2.34-t*t*.7).map(p=>[p[0]-5+i*1.9,p[1]]),1.2,2.98,4,{cap:'hitam'});roda(w,[5.3,3.9,-3.4,-4.8],1.24,.56);lampu(6.5,-6.62,1.05)});
  // treler TLDM: bot peronda di atas kekuda
  T('trakBot',()=>{if(w.hd)return trakBotHalus(w);kabin('navy',7.6);b('hitam',5.2,.62,0,3,.3,1);b('kelabu',-1,.95,0,14,.22,2.6);for(const x of[-5,-1.5,2.2])b('merah',x,1.17,0,.3,.5,2.3);const L=t=>[[6.2+t*1.3,0],[4,.75+t*.55],[1,1.05+t*.4],[-6.2,1+t*.35],[-6.2,-1-t*.35],[1,-1.05-t*.4],[4,-.75-t*.55]].map(p=>[p[0]-.8,p[1]]);w.loft('merah',t=>L(t*.25),1.55,1.95,1);w.loft('kelabu',t=>L(.25+t*.75),1.95,3.1,2,{cap:'keluli'});w.loft('putih',t=>rect(4.4-t*1,1.9-t*.3).map(p=>[p[0]-1.4,p[1]]),3.1,4.5,1,{cap:'putih'});w.loft('kacaGelap',t=>rect(3.92-t*.42,1.84-t*.12).map(p=>[p[0]-1.4,p[1]]),3.75,4.25,1,{});w.cyl('putih',-2.2,4.5,0,.06,.04,1.7,6);b('putih',-2.2,5.6,0,.16,.12,1.5);for(const s of[-1,1])beam('keluli',[-6.6,3.7,s*1.2],[3.6,3.75,s*1.15],.05);roda(w,[7.6,4.6,-4.6,-5.8,-7],1.24,.52);lampu(8.7,-8.02,1.05)});
  // ---- penunggang motosikal: duduk, tangan pada pemegang
  T('penunggang',()=>{for(const s of[-1,1]){beam('hitam',[-.3,.9,s*.1],[.08,.78,s*.24],.15);beam('hitam',[.08,.78,s*.24],[-.05,.36,s*.24],.12);beam('baju',[-.26,1.36,s*.22],[.26,1.08,s*.3],.1)}w.loft('baju',t=>rect(.26,.38+t*.06).map(p=>[p[0]-.32+t*.06,p[1]]),.88,1.46,1,{cap:'baju'});w.cyl('kulit',-.24,1.46,0,.09,.1,.2,7);w.cyl('putih',-.24,1.56,0,.15,.12,.2,8)});
  // ---- polis berkuda
  T('kudaPolis',()=>{const K='kuda';w.loft(K,t=>{const q=Math.sin(Math.PI*(.12+t*.76));return ell(.86*q,.3*q,8)},.92,1.62,4,{cap:K});for(const[x,z,k]of[[.55,.14,.22],[.5,-.14,-.12],[-.55,.14,-.16],[-.5,-.14,.14]]){beam(K,[x,1.15,z],[x+k*.5,.55,z],.17);beam(K,[x+k*.5,.55,z],[x+k*.35,.06,z],.1);b('hitam',x+k*.35+.02,0,z,.15,.09,.12)}beam(K,[.55,1.36,0],[1.02,2.02,0],.24,.36);beam(K,[.94,2.06,0],[1.44,1.8,0],.18,.24);beam('hitam',[.46,1.62,0],[.92,2.22,0],.07,.14);beam('hitam',[-.8,1.5,0],[-1.02,.75,0],.12);b('biruPolis',-.05,1.5,0,.72,.16,.66);for(const s of[-1,1]){beam('baju',[0,1.72,s*.16],[.22,1.2,s*.34],.16);beam('hitam',[.22,1.2,s*.34],[.12,.82,s*.34],.13);beam('baju',[-.02,2.2,s*.24],[.34,1.92,s*.12],.1)}w.loft('baju',t=>rect(.28,.38+t*.06),1.64,2.28,1,{cap:'baju'});w.cyl('kulit',0,2.3,0,.09,.11,.22,6);w.cyl('putih',0,2.48,0,.15,.1,.13,8)});
  // ---- helikopter penyelamat: menghadap +x, asal pada lantai badan
  // jet akrobatik tanpa senjata: badan pejal ringkas, sayap delta, satu sirip, ekor tertutup
  T('jetAkro',()=>{if(w.hd)return jetHalus(w);const r=u=>u<.3?.82*Math.pow(u/.3,.62):.82-.16*((u-.3)/.7)**2;w.surf('putih',(u,v)=>{const a=v*Math.PI*2;return[7.6-u*14.4,Math.cos(a)*r(u)*.92,Math.sin(a)*r(u)]},14,12,{back:null});w.surf('hitam',(u,v)=>{const a=v*Math.PI*2;return[-6.8,Math.cos(a)*.6*(1-u),Math.sin(a)*.66*(1-u)]},1,12,{});
    w.surf('kacaGelap',(u,v)=>{const a=(v-.5)*Math.PI,q=Math.sin(u*Math.PI)**.6;return[4.7-u*3.4,.5+.62*q*Math.cos(a),.46*q*Math.sin(a)]},8,6,{});
    for(const s of[-1,1]){const P=q=>s>0?q:q.reverse();w.prism('putih',P([[2.4,s*.5],[-3.7,s*4.7],[-4.9,s*4.7],[-5.2,s*.5]]),-.2,-.06,{under:'putih'});w.prism('merah',P([[-3.2,s*4.36],[-3.75,s*4.74],[-4.95,s*4.74],[-4.95,s*4.36]]),-.21,-.05,{under:'merah'});w.prism('putih',P([[-4.9,s*.4],[-6.6,s*2.2],[-7.3,s*2.2],[-7,s*.4]]),.02,.12,{under:'putih'})}
    for(const s of[-1,1])w.quad('biruPolis',...(s>0?[[-3.6,.6,.05],[-6.5,.6,.05],[-7.2,3.1,.05],[-6.1,3.1,.05]].reverse():[[-3.6,.6,-.05],[-6.5,.6,-.05],[-7.2,3.1,-.05],[-6.1,3.1,-.05]]))});
  T('heli',()=>{if(w.hd)return heliHalus(w);const P=[[2.6,.35,.5],[2.2,.8,.95],[1,1.05,1.05],[-1.2,1.05,1.05],[-2.6,.5,.75],[-6.4,.16,.24]];for(let i=0;i<5;i++){const[a,z0,h0]=P[i],[c,z1,h1]=P[i+1],R=(x,z,h)=>ell(z,h,10).map(p=>[x,1.25+p[1]+(x<-1?(-1-x)*.12:0),p[0]]),A=R(a,z0,h0),C=R(c,z1,h1);for(let k=0;k<10;k++){const m=(k+1)%10,ky=A[k][1]+A[m][1]>2.6;w.quad(i<2&&ky?'kacaGelap':i===2&&!ky?'merah':'putih',A[k],A[m],C[m],C[k]);w.quad(i<2&&ky?'kacaGelap':i===2&&!ky?'merah':'putih',C[k],C[m],A[m],A[k])}}b('putih',-.4,2.2,0,2.2,.45,1);w.cyl('keluli',-.3,2.6,0,.1,.1,.4,6);for(let i=0;i<4;i++){const a=.4+i*Math.PI/2;beam('hitam',[-.3,3,0],[-.3+Math.cos(a)*5.6,3.02,Math.sin(a)*5.6],.26,.04)}beam('merah',[-6.2,1.8,0],[-7,3.3,0],.1,.7);w.cyl('hitam',-6.9,3.1,.2,.05,.05,.05,5);beam('hitam',[-6.9,2.3,.22],[-6.9,3.9,.22],.05,.16);for(const s of[-1,1]){beam('keluli',[-1.6,-.25,s*1.1],[2,-.25,s*1.1],.09);for(const x of[-.9,1])beam('keluli',[x,.4,s*.7],[x,-.25,s*1.1],.07)}b('lampuBelakang',-.4,.12,0,.2,.1,.2)});
}
// asal = tengah persiaran di hadapan pintu Balai; x -520..430, z -19.9..19.9 (utara = Balai)
export function perarakan(w){const Y=.31,r=rng(3108),tanda=w.markOn;w.markOn=false;w.lapis='p';const HIJAU=[.17,.21,.11],PUTIH=[.93,.93,.92],UDARA=[.24,.33,.46],POLIS=[.035,.05,.12],BOMBA=[.05,.06,.1],JPAM=[.07,.13,.3];
  const kibar=(m,x,z,L=2.2,h=3.9,y=Y)=>{w.cyl('putih',x,y,z,.035,.03,h,5);w.surf(m,(u,v)=>[x-u*L,h+y-L*.5*(1-v)-.1-u*u*.16,z+Math.sin(u*6.4+x+z)*.13*u],5,1,{back:null,uv:(u,v)=>[u,v]})};
  const panji=(m,x,z,s=1)=>{w.put(m,x,z,0,s,null,Y);if(w.hd)w.put('pembawa',x,z,0,s,PUTIH,Y)},pemain=(x,z,s=1)=>w.put('pemain',x,z,0,s,[.62,.045,.07],Y);
  // kain rentang nama pasukan, dibawa sebaris anggota
  const kain=(x,n,m,j,c,W=22)=>{w.box(m,x,1.02,0,.07,1.75,W,{mark:0});for(const y of[.98,2.77])w.box('emas',x,y,0,.09,.06,W+.1,{mark:0});w.at(x+.06,0,0,()=>teksMuat(w,'neonPutih',n,0,1.42,0,1.06,W-2.4,.03,Math.PI/2));for(let z=-W/2+.6;z<=W/2;z+=1.3)w.put(j,x-.42,z,0,1,c,Y)};
  // satu blok: 26 fail x 14 baris tepat, diketuai pegawai dan pembawa panji
  const N=28,B=14,F=1.22,D=1.3,JR=5.2;
  const blok=(x,j,c,m)=>{const q=j.startsWith('askar')?'askarSeragam':'anggota';w.put('anggota',x+4.6,0,0,1.02,c,Y);for(const s of[-1,1])w.put('anggota',x+3.4,s*F*1.5,0,1,c,Y);panji(m,x+3,0,1.05);for(const s of[-1,1])panji('panjiM',x+3,s*F*3.5);for(let i=0;i<N;i++)for(let k=0;k<B;k++)w.put(j,x-k*D,(i-(N-1)/2)*F,0,1,c,Y)};
  const barisan=(n,k,x,z,d,o={})=>{for(let a=0;a<n;a++)for(let i=0;i<k;i++)o.f(x-a*d,(i-(k-1)/2)*z,a*k+i)};
  const kecil=(m,x,y,z,i)=>{w.cyl('putih',x,y,z,.025,.02,1.9,5);w.surf(m,(u,v)=>[x-u*1.3,y+1.15+v*.68-u*u*.07,z+Math.sin(u*6+i)*.09*u],4,1,{back:null,uv:(u,v)=>[u,v]})};
  const motor=(x,z)=>{w.put('motorPolis',x,z,0,1.1,[.9,.91,.93],Y);w.put('penunggang',x,z,0,1.1,POLIS,Y)};
  // beranda Balai (z -62 dari tengah jalan, lantai 11.5 m): tengah dikosongkan untuk tabik hormat, tetamu di kiri kanan
  w.at(0,-62,0,()=>{const H=11.5;w.box('karpet',0,H+.56,15,3.6,.5,2.2,{mark:0});w.box('emas',0,H+.98,15,3.66,.07,2.26,{mark:0,cap:'karpet'});w.put('tabik',0,15.2,-Math.PI/2,1.06,[.035,.04,.06],H+1.06);w.box('kayu',7.5,H+.5,15.3,1.1,1.2,.6,{mark:0});for(let i=0;i<14;i++)w.put('orang',(i<7?-1:1)*(4.6+(i%7)*1.7),12.6+(i%2)*.8,-Math.PI/2,1.05,i%3?[.08,.09,.14]:[.12,.24,.42],H+.55);for(const s of[-1,1])for(let i=0;i<18;i++)w.put('orang',s*(18+i*1.6),13.5,-Math.PI/2,1.02,[[.1,.12,.2],[.85,.75,.5],[.55,.12,.16],[.9,.9,.88]][i%4],H+.5)});
  // kepala perarakan: motor pengiring, kain rentang utama, tiga panji besar, lautan bendera, pancaragam
  barisan(2,9,424,3.4,5,{f:motor});
  w.box('merah',411,1,0,.07,2.5,32,{mark:0});for(const y of[.95,3.5])w.box('emas',411,y,0,.09,.08,32.1,{mark:0});w.at(411.06,0,0,()=>teksMuat(w,'neonPutih','HARI KEBANGSAAN',0,1.6,0,1.7,28,.03,Math.PI/2));for(let i=0;i<25;i++)pemain(410.4,-15.6+i*1.3);
  ['benderaN9','bendera','benderaCity'].forEach((m,i)=>{kibar(m,404,(i-1)*7,4.6,i===1?7.4:6.4);for(const s of[-1,0,1])w.put('askarSeragam',403.6,(i-1)*7+s*1.2,0,1,PUTIH,Y)});
  for(let k=0;k<9;k++)for(let i=0;i<20;i++)panji(k<5?'panjiM':k<7?'panjiN':'panjiC',396-k*2.7,(i-9.5)*1.7);
  pemain(368.5,0,1.06);w.beam('emas',[368.8,1.4,.3],[369,2.9,.5],.05);for(let k=0;k<7;k++)for(let i=0;i<24;i++){const x=366-k*1.7,z=(i-11.5)*1.4;pemain(x,z);if(k<2){const q=k?.22:.34;w.cyl('putih',x+.52,Y+.92,z,q,q,k?.3:.4,10,{mark:0});w.cyl('merah',x+.52,Y+.9,z,q+.02,q+.02,.05,10,{mark:0})}else if(k<5)w.beam('emas',[x+.22,Y+1.42,z],[x+.78,Y+1.28,z],.08)}
  // Tentera Darat: sebelas blok, kemudian kereta kebal, kereta perisai, lori dan lori berat
  let x=349;kain(x,'TENTERA DARAT',J0,'askar',HIJAU);x-=7.6;for(let i=0;i<11;i++){blok(x,i<6?'askar':'askarTopi',HIJAU,['panjiM','panjiN','panjiC'][i%3]);x-=B*D+JR}
  const T=(j,y,q,yb=y)=>(a,z,i)=>{w.put(j,a,z,0,1,null,Y);if(y){kecil(i%5===1?'benderaN9':i%5===3?'benderaCity':'bendera',a-q,Y+yb,z+.75,i);if(j!=='trakTentera'&&j!=='trakBerat')w.put('anggota',a-.5,z+.35,0,1,HIJAU,Y+y-.9)}};
  x+=1;barisan(5,5,x,6.7,10.4,{f:T('kebal',2,2.4,1.4)});x-=54;barisan(3,5,x,6.7,10.2,{f:T('pengangkut',2.3,2.9)});x-=31.5;barisan(2,5,x,6.7,10.6,{f:T('trakTentera',3.2,3.3)});x-=25;barisan(2,4,x,8,17,{f:T('trakBerat',2.9,5.2)});x-=30;
  // Tentera Laut dengan bot di atas treler, Tentera Udara
  kain(x,'TENTERA LAUT',"navy",'askarSeragam',PUTIH);x-=7.6;for(let i=0;i<2;i++){blok(x,'askarSeragam',PUTIH,'panjiM');x-=B*D+JR}x-=6;barisan(2,4,x,8,20,{f:T('trakBot',0)});x-=33;
  kain(x,'TENTERA UDARA','biruPolis','askarSeragam',UDARA);x-=7.6;for(let i=0;i<2;i++){blok(x,'askarSeragam',UDARA,'panjiM');x-=B*D+JR}
  // Polis: tiga blok, polis berkuda, motosikal dan kereta peronda
  kain(x,'POLIS','navy','askarSeragam',POLIS);x-=7.6;for(let i=0;i<3;i++){blok(x,'askarSeragam',POLIS,['panjiM','panjiN','panjiC'][i]);x-=B*D+JR}
  barisan(3,9,x,3.2,4.4,{f:(a,z)=>w.put('kudaPolis',a,z,0,1,POLIS,Y)});x-=13.5;barisan(3,10,x,3.1,3.8,{f:motor});x-=13;barisan(2,7,x,4.7,6.6,{f:(a,z,i)=>w.put(i%7%3===1?'polisSuv':'polis',a,z,0,1,null,Y)});x-=12.6;
  // Bomba dan pertahanan awam
  kain(x,'BOMBA DAN PENYELAMAT','merah','anggotaBomba',BOMBA,26);x-=7.6;blok(x,'anggotaBomba',BOMBA,'panjiN');x-=B*D+7;barisan(1,5,x,6.6,10,{f:(a,z)=>{w.put('bomba',a,z,0,1,null,Y);if(w.hd)for(const q of[-.4,-1.9,-3.3])w.put('tabikBomba',a+q,z,Math.PI/2,1,BOMBA,Y+3.03)}});x-=12.4;barisan(1,5,x,6.6,10,{f:(a,z)=>w.put('bombaTangga',a,z,0,1,null,Y)});x-=11;
  kain(x,'ANGKATAN PERTAHANAN AWAM','orenAPM','anggotaJPAM',JPAM,26);x-=7.6;blok(x,'anggotaJPAM',JPAM,'panjiC');x-=B*D+6;barisan(1,5,x,6.6,9,{f:(a,z)=>w.put('trakAPM',a,z,0,1,null,Y)});x-=9.6;barisan(1,6,x,5.6,8,{f:(a,z)=>w.put('ambulan',a,z,0,1,null,Y)});x-=11;
  // Majlis Bandaraya: warga kerja, jentera, unit penguatkuasa dan bas dua tingkat antara bandar
  const MB=[.016,.062,.046];kain(x,'MAJLIS BANDARAYA SALAM CITY','cityHijauCerah','anggota',MB,30);x-=7.6;blok(x,'anggota',MB,'panjiC');x-=B*D+6;
  const JM=['trakSampah','trakAir','trakSapu','trakAir','trakSampah'];barisan(1,5,x,6.7,10,{f:(a,z,i)=>w.put(JM[i],a,z,0,1,null,Y)});x-=8.4;
  barisan(1,9,x,3.4,4,{f:(a,z)=>{w.put('motorKuasa',a,z,0,1.1,[.93,.94,.93],Y);w.put('penunggang',a,z,0,1.1,MB,Y)}});x-=5;barisan(1,7,x,4.7,7,{f:(a,z)=>w.put('penguatkuasa',a,z,0,1,null,Y)});x-=10.4;
  barisan(1,6,x,5.9,14,{f:(a,z)=>w.put('basAntara',a,z,0,1,null,Y)});x-=14.6;w.ekorKawad=x;
  // tiga kereta berhias sebaris menutup perarakan
  const hias=(z,m,teks,isi)=>w.at(x,z,0,()=>{w.box('hitam',0,.36,0,11,.4,2.9,{mark:0});w.box(m,-.2,.62,0,11.4,1.05,3.5,{mark:0,cap:'rumput'});w.box('emas',-.2,1.62,0,11.6,.1,3.7,{mark:0,cap:'rumput'});w.box('putih',6.4,.5,0,1.9,1.9,2.7,{mark:0});w.box('kacaGelap',6.6,1.35,0,1.56,.72,2.74,{mark:0});for(const s of[-1,1]){teksMuat(w,'neonPutih',teks,-.2,.92,s*1.78,.5,9.6,.04,s>0?0:Math.PI);for(let i=0;i<7;i++)w.put(i%2?'bunga':'renek',-5+i*1.55,s*1.35,i,.5,null,1.66)}isi()});
  hias(-11,'merah','SAYANGI MALAYSIAKU',()=>{for(let i=0;i<5;i++){w.cyl('putih',-4.4+i*2,1.66,0,.05,.04,3.9+(i===2?1.4:0),6);w.surf('bendera',(u,v)=>[-4.4+i*2-u*1.7,4.5+(i===2?1.4:0)+v*.95-u*u*.1,Math.sin(u*6+i)*.12*u],5,1,{back:null,uv:(u,v)=>[u,v]})}});
  hias(0,'cityHijau','SALAM CITY',()=>{w.box('cityHijau',-.6,1.66,0,6.8,4.4,.5,{mark:0});for(const s of[-1,1])w.at(-.6,s*.27,s>0?0:Math.PI,()=>logoRasmi(w,'city',0,3.9,0,4.6,0,{d:.05}))});
  hias(11,'emas','NEGERI SEMBILAN',()=>{w.box('kayu',-.4,1.66,0,5,1.5,2.2,{mark:0});for(let k=0;k<2;k++)w.loft('atapDaun',t=>rect((6.4-k*2)*(1-t*.35),(3.2-k)*(1-t*.96)),3.16+k*1.0,4.4+k*.9,4,{});for(const s of[-1,1])w.surf('atapDaun',(u,v)=>[-.4+s*(2+u*1.7),4.4+u*u*1.3-v*.5,(v-.5)*.9],5,2,{})});
  // lintasan udara: lima jet akrobatik dengan asap warna bendera, kemudian Salam Airlines: livery biasa, tiga Warisan Melayu, dua Fly With Faith
  const AS={m:[.80,.03,.05],p:[.93,.94,.95],k:[.98,.74,.03],b:[.03,.10,.50]};
  w.lintas={o:w.w2(0,0),L:[...[['k',0,0],['p',-24,-21],['p',-24,21],['m',-48,-42],['b',-48,42]].map(([c,x,z])=>({n:'jetAkro',x:165+x,y:196,z,s:1.5,asap:AS[c]})),
    ...[['pesawat',0,0],['pesawat_merah',-118,0],['pesawat_hitam',-176,-84],['pesawat_biru',-176,84],['pesawat_hijau',-318,-46],['pesawat_ungu',-318,46]].map(([n,x,z])=>({n,x:20+x,y:138,z,s:1}))]};
  // tiga helikopter penyelamat membawa bendera besar
  [['bendera',96,30],['benderaN9',66,44],['benderaCity',66,16]].forEach(([m,a,z],i)=>{const y=i?47:53;w.put('heli',a,z,0,1.25,null,y);w.cyl('hitam',a-.4,y-13,z,.04,.04,13,4);w.box('hitam',a-.4,y-13.4,z,.5,.6,.5,{mark:0});w.surf(m,(u,v)=>[a-.4-u*11,y-12.4+v*5.6-u*u*.9,z+Math.sin(u*5.6+i)*.55*u],10,2,{back:null,uv:(u,v)=>[u,v]})});
  // orang ramai di belakang penghadang di kedua-dua kaki lima, sebahagian melambai bendera kecil
  const CB=[[.85,.1,.12],[.95,.95,.95],[.12,.3,.65],[.95,.8,.15],[.2,.5,.35],[.1,.1,.12],[.9,.55,.65],[.4,.65,.85]];
  for(const[z,a,b,s]of[[21.8,-518,428,1],[-22,-518,-92,-1],[-22,92,428,-1]]){for(let q=a;q<b;q+=1.15)for(let k=0;k<(Math.abs(q)<150&&s>0?5:2);k++){if(r()<(Math.abs(q)<230?.25:.5))continue;const X=q+(r()-.5)*.5,Z=z+s*(k*1.05+(r()-.5)*.3);w.put('orang',X,Z,s>0?Math.PI/2:-Math.PI/2,.9+r()*.14,CB[r()*8|0],Y);if(k===0&&r()<.34)w.quad('bendera',[X,Y+1.9,Z-s*.35],[X+.62,Y+1.86,Z-s*.35],[X+.62,Y+2.2,Z-s*.35],[X,Y+2.24,Z-s*.35],[[0,0],[1,0],[1,1],[0,1]])}
    const zb=z-s*1;for(const h of[.2,1.1])w.beam('kelabu',[a,Y+h,zb],[b,Y+h,zb],.06);for(let q=a;q<=b;q+=2.4){w.box('kelabu',q,Y,zb,.05,1.12,.05,{mark:0});w.box('kelabu',q,Y,zb,.05,.04,.62,{mark:0});if(w.hd)for(let k=1;k<12;k++)w.box('kelabu',q+k*.2,Y+.2,zb,.022,.9,.022,{mark:0})}}
  // jalan ditutup di kedua-dua hujung, merentas kedua-dua hala, dan di mulut dua jalan lintang
  const sekat=(X,Z,ry,n)=>w.at(X,Z,ry,()=>{for(let i=0;i<n;i++)w.box(i%2?'putih':'merah',0,Y+.35,(i-(n-1)/2)*3.6,.35,.75,3.5,{mark:0});for(let i=0;i<n;i++)w.put('kon',2.6,(i-(n-1)/2)*3.8,0,1.3,null,Y);for(const z of n>8?[-10.4,10.4]:[0])w.at(.2,z,0,()=>{w.box('merah',0,1.5,0,.1,.8,4.6,{mark:0});for(const s of[-1,1])w.cyl('kelabu',0,Y,s*1.9,.05,.05,1.3,6);teksMuat(w,'neonPutih','JALAN DITUTUP',.07,1.74,0,.42,4.2,.02,Math.PI/2)})});
  sekat(433,0,0,11);sekat(-524,0,Math.PI,11);for(const a of[-220,220]){sekat(a,-38,Math.PI/2,5);sekat(a,38,-Math.PI/2,5)}w.markOn=tanda;w.lapis=''}
const J0='cityHijau';
// Hari biasa: jalan dibuka dua hala, orang berjalan kaki, menunggu dan bergambar di hadapan Balai. asal sama dengan perarakan
export function hariBiasa(w){const Y=.31,r=rng(909),tanda=w.markOn;w.markOn=false;w.lapis='b';const CB=[[.85,.2,.2],[.95,.95,.95],[.16,.3,.55],[.9,.75,.3],[.2,.45,.35],[.1,.1,.12],[.85,.6,.65],[.45,.62,.78],[.6,.55,.45]],o=(x,z,a,y=Y)=>w.put('orang',x,z,a,.9+r()*.14,CB[r()*9|0],y);
  // kumpulan kecil di kaki lima, tangga dan tugu
  for(let i=0;i<120;i++){const x=-500+r()*910,z=(r()<.5?-1:1)*(23.6+r()*4.6),n=1+(r()*3|0);for(let k=0;k<n;k++)o(x+k*.7,z+(r()-.5)*.9,r()*6.28)}
  for(let i=0;i<70;i++)o(-44+r()*88,-35+r()*8,r()*6.28);for(let i=0;i<60;i++)o(-26+r()*52,46+r()*20,r()*6.28);
  // pejalan kaki dua arah: dalam halaman web mereka bergerak, dalam render mereka diletak di sepanjang kaki lima
  const M=w.w2(0,0);w.kaki=[-22.5,22.5].map(z=>({p:[[M[0]-505,M[1]+z],[M[0]+418,M[1]+z]],t:'kaki',W:3,n:120,lorong:[.1,.25,.4,.55],acara:'b'}));
  if(w.hd)for(const z of[-22.5,22.5])for(let i=0;i<260;i++)o(-505+r()*923,z+(r()-.5)*1.1,r()<.5?0:Math.PI,.23);w.markOn=tanda;w.lapis=''}
