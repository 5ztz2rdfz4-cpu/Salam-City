// Dua lagi acara: Himpunan Palestin di Persiaran Merdeka, dan majlis maulid & selawat di Dataran Merdeka.
import {manusia,kepala as kepalaM,badan as badanM,lengan as lenganM,kaki as kakiM,cincin,TURUN,ANGKAT,tiub} from './manusia.js';
import {rng,rect,rrect,ell} from './kit.js';
import {BAHAN} from './bahan.js';
import {teksMuat} from './tanda.js';
const TAU=Math.PI*2;
const kv=(W,H,f)=>{const c=document.createElement('canvas');c.width=W;c.height=H;f(c.getContext('2d'));return c};
const benderaP=()=>kv(512,256,g=>{['#111111','#ffffff','#00843d'].forEach((c,i)=>{g.fillStyle=c;g.fillRect(0,i*256/3,512,256/3+1)});g.fillStyle='#e4002b';g.beginPath();g.moveTo(0,0);g.lineTo(190,128);g.lineTo(0,256);g.fill()});
// lapan plakad dalam satu tekstur 4 x 2
const PL=[['BEBASKAN','PALESTIN','#e4002b','#fff'],['FREE','PALESTINE','#111','#fff'],['SAVE','GAZA','#00843d','#fff'],['HENTIKAN','PERANG','#fff','#111'],['STAND WITH','PALESTINE','#fff','#00843d'],['SOLIDARITI','PALESTIN','#fff','#e4002b'],['DOAKAN','GAZA','#111','#7be0a4'],['CEASEFIRE','NOW','#ffd23f','#111']];
const plakad=()=>kv(1024,512,g=>PL.forEach(([a,b,l,t],i)=>{g.save();g.translate(i%4*256,(i>>2)*256);g.beginPath();g.rect(0,0,256,256);g.clip();g.fillStyle=l;g.fillRect(0,0,256,256);g.strokeStyle=t;g.lineWidth=8;g.strokeRect(12,12,232,232);g.fillStyle=t;g.textAlign='center';for(const[q,y]of[[a,112],[b,190]]){let z=66;do{g.font=`800 ${z}px Montserrat,Arial,sans-serif`;z-=2}while(g.measureText(q).width>212);g.fillText(q,128,y)}g.restore()}));
BAHAN.benderaPalestin={t:benderaP,r:.8,tile:[1,1],clamp:1,ds:1};BAHAN.plakad={t:plakad,r:.85,tile:[1,1],clamp:1,ds:1};
const beam=(w,m,a,c,t,h)=>w.beam(m,a,c,t,h),bx=(w,m,x,y,z,W,H,D,o)=>w.box(m,x,y,z,W,H,D,o);
// papan nama gerai maulid: 16 jenis dalam satu tekstur 2 x 8
const GR=[['PAKAIAN SUNNAH','#0f4335'],['JUBAH & THAWB','#13294d'],['KOPIAH & SERBAN','#5a1f1f'],['TUDUNG & TELEKUNG','#6b2f55'],['ATTAR & BUKHUR','#4a3413'],['KITAB & TASBIH','#0f4335'],['KURMA & MADU','#7a4312'],['SEJADAH','#13294d'],['NASI ARAB','#7a1f14'],['SATAY & KETUPAT','#8a4a10'],['ROTI JOHN','#5a1f1f'],['MURTABAK','#7a4312'],['TEH TARIK','#6a3a1a'],['AIR BALANG','#0c5a6b'],['APAM BALIK','#8a5a10'],['CENDOL & ABC','#1c6b3c']];
const papanGerai=()=>kv(1024,1024,g=>GR.forEach(([t,c],i)=>{g.save();g.translate(i%2*512,(i>>1)*128);g.fillStyle=c;g.fillRect(0,0,512,128);g.strokeStyle='#d9b45a';g.lineWidth=6;g.strokeRect(8,8,496,112);g.fillStyle='#fff';g.textAlign='center';let z=62;do{g.font=`800 ${z}px Montserrat,Arial,sans-serif`;z-=2}while(g.measureText(t).width>450);g.fillText(t,256,64+z*.36);g.restore()}));
BAHAN.kadbod={c:[176,146,108],r:.95};BAHAN.kufiyah={c:[226,224,216],r:.95};BAHAN.hivis={c:[206,236,30],r:.7,e:[190,230,30],ei:.12};BAHAN.hivisOren={c:[255,112,20],r:.7,e:[255,110,20],ei:.12};
BAHAN.papanGerai={t:papanGerai,r:.8,tile:[1,1],clamp:1,ds:1};
// kemah kecil 3.4 x 3.4 m, kaunter menghadap +z. k = jenis papan 0..15
function gerai(w,k){const b=(...a)=>bx(w,...a),C=['putih','cityHijau','merah','biruPolis','putih','teal','oren','navy'][(k*5+(k>>3))%8];for(const a of[-1,1])for(const c of[-1,1])b('kelabuPerak',a*1.6,.3,c*1.6,.07,2.3,.07,{cap:null});const E=[[-1.75,-1.75],[1.75,-1.75],[1.75,1.75],[-1.75,1.75]];for(let i=0;i<4;i++){const p=E[i],q=E[(i+1)%4];w.tri(C,[p[0],2.6,p[1]],[0,3.75,0],[q[0],2.6,q[1]]);w.tri(C,[p[0],2.6,p[1]],[q[0],2.6,q[1]],[0,3.75,0])}
  for(const[x,z,W,D]of[[0,-1.72,3.5,.04],[-1.72,0,.04,3.5],[1.72,0,.04,3.5]])b(C,x,2.3,z,W,.32,D);w.surf('papanGerai',(u,v)=>[(u-.5)*3.3,2.18+v*.82,1.79],1,1,{back:null,uv:(u,v)=>[(k%2+u)/2,1-((k>>1)+1-v)/8]});b('ledEmas',0,2.36,.5,2.4,.05,.09,{cap:null});
  b('putih',0,.3,1.05,3.1,.82,.75);const w1=['merah','emas','teal','hijau','kayu','putih','navy','oren'];
  if(k<8){// pakaian dan barang sunnah: baju bergantung di belakang, barang tersusun di meja
    w.beam('kelabuPerak',[-1.5,2.2,-1.1],[1.5,2.2,-1.1],.05);if(k<4)for(let i=0;i<9;i++)b(['putih','putih','kelabuPerak','teal','putih','navy','emas','hijau','putih'][(i+k*2)%9],-1.4+i*.35,.95,-1.1,.24,1.22,.4);else for(let i=0;i<4;i++)b(k===7?['merah','cityHijau','navy','emas'][i]:'kayu',-1.2+i*.8,.3,-1.2,.7,k===7?1.3:1.5,.4);
    for(let i=0;i<8;i++)for(let j=0;j<2;j++)k===2?w.cyl(['putih','hitam','putih','emas'][(i+j)%4],-1.35+i*.385,1.12,.88+j*.32,.11,.1,.12,8):b(w1[(i+j*3+k)%8],-1.35+i*.385,1.12,.88+j*.32,.24,k===4?.2:.1+(i%3)*.05,.2)}
  else{b('keluli',-.9,1.12,1,.9,.32,.6);b('hitam',.1,1.12,1,.8,.14,.6);for(let i=0;i<4;i++)w.cyl(k===13||k===12?['oren','merah','hijau','ungu'in BAHAN?'ungu':'teal'][i]:w1[(i*3+k)%8],.75+(i%2)*.4,1.12,.85+(i>>1)*.36,.15,.14,k===13?.42:.2,9);b('kayu',0,.3,-1.2,2.6,.9,.6)}}
export function templatHimpunan(w){for(let k=0;k<16;k++)w.template('grMaulid'+k,()=>gerai(w,k));const T=(n,f)=>w.template(n,f),b=(...a)=>bx(w,...a);
  // L = [kanan,kiri]; kf = selendang kufiyah di bahu
  const O=(L,o={},ex)=>[1,0].map(d=>()=>{manusia(w,{d,lengan:L,...o});ex&&ex(d)}),kf=d=>{cincin(w,'kufiyah',[[1.3,.142,.215],[1.37,.138,.21],[1.44,.1,.14,.006],[1.475,.085,.095,.01]],d?11:6,{cap:null});b('kufiyah',.125,1.02,.08,.03,.32,.1,{cap:null})},ANG=[TURUN(-1),ANGKAT(1)],DUA=[ANGKAT(-1),ANGKAT(1)],BND=[TURUN(-1),ANGKAT(1,1.72)],PLK=[ANGKAT(-1,1.7),ANGKAT(1,1.7)],K={j:'kurung',topi:'tudung'},P2=(n,L,o,ex)=>{const q=O(L,o,ex);T(n,q[0]);T(n+'_jauh',q[1])};
  const J=(h='hitam',ex)=>()=>{b('hitam',0,0,0,.2,.82,.36,{cap:null});b('baju',0,.82,0,.27,.63,.52,{cap:null});b(h,0,1.45,0,.25,.28,.27);ex&&ex()};
  P2('hpBiasa',[],{pendek:1});P2('hpKemeja',[],{topi:'kopiah'});P2('hpTudung',[],K);P2('hpTudungH',[],{...K,warna:'hitam'});P2('hpAngkat',ANG,{},kf);P2('hpDua',DUA,{pendek:1},kf);P2('hpTudungAngkat',ANG,{...K,warna:'kufiyah'});
  for(const[n,h]of[['hpBiasa','rambut'],['hpKemeja','putih'],['hpAngkat','rambut'],['hpDua','rambut'],['hpTudung','putih'],['hpTudungH','hitam'],['hpTudungAngkat','putih']])T(n+'_jj',J(h));
  const kain=(x,y,z,W,H,n,q)=>w.surf('benderaPalestin',(u,v)=>[x-u*W,y+v*H-u*u*.13*W/1.7,z+Math.sin(u*6.4)*.07*W*u],n,q,{back:null,uv:(u,v)=>[u,v]});
  P2('hpBendera',BND,{},d=>{w.cyl('putih',.16,1.5,.24,.02,.016,2.5,d?5:3);kain(.16,3.05,.24,1.7,.9,d?6:3,1)});T('hpBendera_jj',()=>{J('rambut')();kain(.16,3.05,.24,1.7,.9,1,1)});
  P2('hpBenderaBesar',[ANGKAT(-1,1.5),ANGKAT(1,1.72)],{},d=>{w.cyl('putih',.16,.9,.2,.035,.03,5.4,d?6:3);kain(.16,4.3,.2,3.8,1.95,d?8:3,d?2:1)});T('hpBenderaBesar_jj',()=>{J('rambut')();b('putih',.16,1,.2,.05,5.2,.05,{cap:null});kain(.16,4.3,.2,3.8,1.95,1,1)});
  for(let i=0;i<8;i++){const uv=(u,v)=>[(i%4+u)/4,(i>>2?0:.5)+v/2],P=()=>w.surf('plakad',(u,v)=>[.2,2.02+v*.62,(.5-u)*.74],1,1,{back:null,uv});P2('hpPlakad'+i,PLK,i%3?{pendek:i%2}:{...K,warna:['putih','hitam','kufiyah'][i/3]},d=>{b('kayu',.165,1.55,0,.03,1.1,.03);b('kadbod',.186,2.02,0,.006,.62,.74,{cap:null});P()});T('hpPlakad'+i+'_jj',()=>{J(i%3?'rambut':'putih')();P()})}
  // ---- pegawai penjaga jalan: polis trafik dan penguat kuasa majlis, dengan rompi pantul cahaya
  for(const[n,ro,sl,tp]of[['pgPolis','hivis','navy','putih'],['pgMajlis','hivisOren','hitam','navy'],['pgSukarela','cityHijau','hitam','putih']])for(const q of[0,1])P2(n+q,[q?[[0,1.39,-.232],[.12,1.5,-.4],[.2,1.8,-.36]]:TURUN(-1),TURUN(1)],{sl,topi:n==='pgPolis'?'topi':n==='pgSukarela'?'songkok':'baret',warna:tp},d=>{cincin(w,ro,[[.86,.142,.196],[1.1,.13,.18],[1.3,.142,.202],[1.4,.112,.17]],d?11:6,{cap:null,e:2.5});cincin(w,'putih',[[1.02,.14,.19],[1.07,.139,.188]],d?11:6,{cap:null,e:2.5});if(q)w.cyl('merah',.215,1.82,-.36,.024,.024,.42,6)});
  // tali bendera kecil merentang jalan, 44 m
  T('grTali',()=>{const f=t=>10.4-Math.sin(t*Math.PI)*1.5;for(let i=0;i<14;i++){const a=i/14,c=(i+1)/14;beam(w,'hitam',[0,f(a),(a-.5)*44],[0,f(c),(c-.5)*44],.035);const m=(a+c)/2;w.surf('benderaPalestin',(u,v)=>[.05*Math.sin(u*6+i),f(m)-1.15+v*1.05,(m-.5)*44+(u-.5)*1.9],3,1,{back:null,uv:(u,v)=>[u,v]})}for(const s of[-1,1])w.cyl('keluli',0,.2,s*22,.09,.07,10.3,6)});
  // ---- jemaah maulid: bersila di atas sejadah
  // bersila: lutut terbuka, tangan di riba
  const sila=(kp,t,d=1)=>()=>{const m='baju';for(const s of[-1,1]){tiub(w,m,[[-.06,.13,s*.1],[.2,.16,s*.34],[.3,.08,s*.1]],[.12,.1,.07],d?7:4)}cincin(w,m,[[.02,.2,.24],[.14,.19,.23],[.24,.13,.18]],d?9:6);w.at(0,0,0,()=>{badanM(w,m,'baju',d);for(const s of[-1,1])lenganM(w,m,[[0,1.388,s*.236],[.06,1.13,s*.29],[.24,.98,s*.13]],{d});kepalaM(w,{d,topi:kp,warna:t})},-.62)},silaJ=k=>()=>{b('baju',0,.02,0,.56,.2,.62);b('baju',0,.2,0,.27,.64,.48);b(k,0,.85,0,.22,.28,.22)};
  for(const[n,k,t]of[['slKopiah','putih','kopiah'],['slSongkok','hitam','songkok'],['slTudung','putih','tudung']]){T(n,sila(t));T(n+'_jauh',sila(t,0,0));T(n+'_jj',silaJ(k))}
  // penceramah berserban dan jubah, duduk di kerusi; pemukul kompang
  T('slHabib',()=>{w.loft('baju',t=>rrect(.62-.2*t,.6-.08*t,.1,1),0,.62,1,{cap:'baju'});w.loft('baju',t=>rrect(.3,.46,.1,1),.6,1.28,1,{cap:'baju'});for(const s of[-1,1]){beam(w,'baju',[0,1.22,s*.26],[.1,.86,s*.32],.12);beam(w,'baju',[.1,.86,s*.32],[.34,.74,s*.12],.1);w.loft('cityHijau',t=>rect(.06,.13).map(p=>[p[0]+.16,p[1]+s*.15]),.66,1.24,1,{cap:'cityHijau'})}w.at(0,0,0,()=>{kepalaM(w,{topi:'serban'});cincin(w,'rambut',[[1.44,.04,.03,.07],[1.5,.05,.05,.05],[1.56,.045,.066,.048]],8)},-.16)});
  T('slKompang',()=>{sila('songkok')();w.surf('kayu',(u,v)=>{const a=v*TAU;return[.3+(u-.5)*.09,.62+Math.cos(a)*.21,.12+Math.sin(a)*.21]},1,14,{back:'kayu'});const D=ell(.21,.21,14).map(p=>[.35,.62+p[0],.12+p[1]]);for(let i=1;i<13;i++)w.tri('putih',D[0],D[i],D[i+1]),w.tri('putih',D[0],D[i+1],D[i])});T('slKompang_jauh',sila('songkok',0,0))}
// ---------- Himpunan Palestin (asal = tengah persiaran di hadapan pintu Balai, -z = Balai). Semua menghadap Balai Merdeka
export function himpunan(w){const tanda=w.markOn;w.markOn=false;const r=rng(1948),Y=.32;
  const CB=[[.05,.05,.06],[.05,.05,.06],[.06,.06,.07],[.93,.93,.92],[.93,.93,.92],[.62,.03,.06],[.02,.3,.14],[.3,.31,.33],[.1,.14,.26],[.55,.5,.42]];
  const jenis=()=>{const q=r();return q<.22?'hpBiasa':q<.30?'hpKemeja':q<.40?'hpTudung':q<.48?'hpTudungH':q<.63?'hpAngkat':q<.71?'hpDua':q<.79?'hpTudungAngkat':q<.90?'hpBendera':q<.908?'hpBenderaBesar':'hpPlakad'+(r()*8|0)};
  const BG=[[0,2,78,30],[-300,2,54,24],[330,2,54,24],[0,72,60,26]];
  const letak=(x,z,y=Y)=>{const a=Math.atan2(-(-52-z),0-x),h=x*x>1e4||1?a+(r()-.5)*.5:a;let n=jenis();if(BG.some(q=>Math.abs(x-q[0])<q[2]/2+2&&Math.abs(z-q[1])<q[3]/2+1))n=r()<.6?'hpDua':'hpTudungAngkat';w.orangTetap('g',n,5,x,z,h,.86+r()*.18,CB[r()*10|0],y)};
  // jalan, kaki lima dan jambatan: penuh dari bahu ke bahu. Lebih rapat di hadapan Balai
  const isi=(x0,x1,z0,z1,g,lompat)=>{for(let x=x0;x<x1;x+=g)for(let z=z0;z<z1;z+=g){const X=x+(r()-.5)*g*.7,Z=z+(r()-.5)*g*.7;if(lompat&&lompat(X,Z))continue;letak(X,Z)}};
  const pokok=(x,z)=>Math.abs(Math.abs(z)-30.5)<1.1&&!(Math.abs(x)<95&&z<0)||Math.abs(Math.abs(z)-21.6)<.5||Math.abs(Math.abs(z)-23.4)<.4,layar=(x,z)=>Math.abs(x)<30&&z<-23||Math.abs(x)<46&&z<-29;
  isi(-190,190,-32,33,.84,(x,z)=>pokok(x,z)||layar(x,z));isi(-430,-190,-30,30,1.0,pokok);isi(190,430,-30,30,1.0,pokok);isi(-552,-430,-30,30,1.16,pokok);
  // jambatan sampai ke tebing timur
  for(let x=430;x<1212;x+=1.2)for(let z=-7.6;z<7.8;z+=1.12){const X=x+(r()-.5)*.8,k=Math.max(0,Math.min(1,(X-474)/150)),q=Math.max(0,Math.min(1,(1214-X)/150)),h=t=>t*t*(3-2*t);letak(X,z+(r()-.5)*.7,Y+8.6*Math.min(h(k),h(q)))}
  // lapang simen: bersepah penuh, antara tempat duduk rakyat juga
  isi(-86,86,33,117,.98,(x,z)=>r()<.06||Math.abs(z-112)<7&&Math.abs(x)<26);isi(-196,-86,33,117,1.25,(x,z)=>z>76&&z<106);isi(86,196,33,117,1.25,(x,z)=>z>76&&z<106);
  // limpahan ke selatan: jalan penghubung, laman di kiri kanan, dan seluruh jalan di hadapan Salam Central
  /* bangunan pejabat dan tempat letak kereta */const kosong=(x,z)=>![[-545,-436,56,92],[-367,-266,56,92],[252,440,44,108]].some(q=>x>q[0]&&x<q[1]&&z>q[2]&&z<q[3]);
  isi(-526,420,119.5,141,1.12,(x,z)=>r()<.05);for(const s of[-1,1])isi(s*220-5.5,s*220+5.5,33,119,1.05);isi(-210,-200,141,160,1.1);isi(113.5,130.5,141,160,1.1);
  for(const[a,b]of[[-545,-228],[228,420]])isi(a,b,35,118,1.5,(x,z)=>!kosong(x,z)||r()<.12);
  // bendera gergasi dibawa bersama di atas kepala orang ramai
  for(const[x,z,W,H]of BG){w.surf('benderaPalestin',(u,v)=>[x+(u-.5)*W,3.0+.34*Math.sin(u*13+v*4)+.26*Math.sin(v*11+u*5),z+(.5-v)*H],44,18,{back:null,uv:(u,v)=>[u,v]});}
  // pentas ucapan di tangga Balai, skrin dan pembesar suara
  w.at(0,-27,0,()=>{bx(w,'autoHitam',0,.3,0,40,1.5,9);bx(w,'autoHitam',0,1.8,-3.8,36,7.4,.5);w.surf('benderaPalestin',(u,v)=>[(u-.5)*14,2.5+v*6,-3.5],1,1,{back:null,uv:(u,v)=>[u,v]});for(const s of[-1,1]){teksMuat(w,'neonPutih',s<0?'SALAM CITY':'BEBASKAN',s*12.6,5.9,-3.5,1.3,9.4,.06);teksMuat(w,'neonPutih',s<0?'BERSAMA GAZA':'PALESTIN',s*12.6,4,-3.5,1.3,9.4,.06);for(let k=0;k<6;k++)bx(w,'hitam',s*22.5,.4+k*1.35,.5,2.2,1.24,1.7);bx(w,'keluli',s*24,.3,-1,.3,9,.3)}bx(w,'kayu',0,1.8,2.2,1.1,1.15,.7)});
  for(let i=0;i<9;i++)w.orangTetap('g',i===4?'hpAngkat':i%3?'hpBiasa':'hpBendera',4,(i-4)*2.6,i===4?-24.1:-28.4,-Math.PI/2,1.02,i%2?[.05,.05,.06]:[.93,.93,.92],1.82);
  // bendera digantung mendatar pada dinding batu Balai, di kiri dan kanan: batang di kepala dinding, tali, kain jatuh rapat ke dinding
  for(const s of[-1,1]){const X=s*56,W=20,T=12.35,H=9.4,Z=-62+17.5;w.beam('kayu',[X-W/2-.7,T+.1,Z],[X+W/2+.7,T+.1,Z],.2);for(let i=0;i<=5;i++){const x=X+(i/5-.5)*W;bx(w,'keluli',x,T,Z-.12,.09,.95,.09);w.beam('keluli',[x,T+.95,Z-.1],[x,T+.95,Z-.75],.08)}w.surf('benderaPalestin',(u,v)=>[X+(u-.5)*W,T-(1-v)*H-Math.sin(u*Math.PI)*.12*(1-v),Z+.06+(.07+.1*(1-v))*(1+Math.sin(u*31))*.5],40,5,{back:null,uv:(u,v)=>[u,v]});w.beam('kayu',[X-W/2,T-H-.05,Z+.1],[X+W/2,T-H-.05,Z+.1],.13)}
  for(const[x,t]of[[-150,'HIMPUNAN SOLIDARITI PALESTIN'],[150,'HIMPUNAN SOLIDARITI PALESTIN'],[-400,'FREE PALESTINE'],[395,'BEBASKAN AL-AQSA']]){for(const s of[-1,1])w.cyl('keluli',x,.2,s*22.6,.22,.18,11,8);bx(w,'keluli',x,11,0,.3,.3,45.6);bx(w,'putih',x,8.2,0,.12,2.7,40,{under:true});bx(w,'hitam',x,10.55,0,.14,.35,40);bx(w,'hijau',x,8.2,0,.14,.35,40);for(const s of[-1,1])w.at(x+s*.09,0,0,()=>teksMuat(w,'merah',t,0,8.95,0,1.3,36,.03,s*Math.PI/2))}
  // tali bendera merentang jalan, dan asap warna di celah orang ramai
  w.lapis='g';for(let x=-535;x<430;x+=31){if(Math.abs(x)<62||[-400,-150,150,395].some(q=>Math.abs(q-x)<9))continue;w.put('grTali',x,0,0,1,null,.1)}
  w.suar=[[-26,-14,1],[26,-14,0],[-118,26,2],[118,26,1],[-206,-8,0],[206,-8,2],[-60,62,1],[60,62,0],[-330,14,1],[340,14,0],[-460,-6,2],[0,98,1]].map(([x,z,c])=>[...w.w2(x,z),c]);
  // kumpulan dram di empat penjuru himpunan
  for(const[x,z]of[[-52,38],[52,38],[-244,-24],[244,-24]])for(let i=0;i<10;i++){w.orangTetap('g','hpBiasa',5,x+(i%5-2)*1.5,z+(i>>2)*1.4,Math.PI/2,1,i%2?[.05,.05,.06]:[.62,.03,.06],Y);w.cyl(i%3?'putih':'merah',x+(i%5-2)*1.5,Y+.7,z+(i>>2)*1.4-.45,.3,.3,.5,12,{mark:0})}
  // jalan ditutup: polis trafik dan pegawai majlis mengawal setiap simpang, dengan penghadang, kon dan papan lencongan. +z tempatan = arah luar
  const tutup=(X,Z,ry,W)=>w.at(X,Z,ry,()=>{const n=Math.ceil((W+5)/1.9),pg=(t,x,z,a,k=1)=>w.orangTetap('g',t,4,x,z,a,k,[.06,.09,.2],Y-.04);for(let i=0;i<n;i++){const x=(i-(n-1)/2)*1.9;bx(w,i%2?'putih':'merah',x,.3,0,1.8,.5,.5);bx(w,i%2?'putih':'merah',x,.8,0,1.7,.4,.28)}
    w.at(0,0,0,()=>{for(const s of[-1,1])bx(w,'keluli',s*3.2,.3,1.6,.12,2.9,.12);bx(w,'merah',0,1.75,1.6,7,1.5,.12,{under:true});teksMuat(w,'neonPutih','JALAN DITUTUP',0,2.5,1.68,.62,6.4,.03);teksMuat(w,'neonPutih','SILA IKUT LENCONGAN',0,1.98,1.68,.3,6.2,.03);bx(w,'hivisOren',0,3.3,1.6,7,.12,.16)});
    for(let i=0;i<14;i++)w.put('kon',(i%2?1:-1)*(W/2-.6-i*W*.02),4+i*1.5,0,1.15,null,.3);
    w.put('polisSuv',-W*.22,-5,.5,1,null,.3);if(W>12){w.put('polis',W*.26,-5.4,Math.PI-.45,1,null,.3);w.put('penguatkuasa',W*.1,-11,.1,1,null,.3)}for(const s of[-1,1])w.put('motorPolis',s*(W/2+.6),-2.6,Math.PI/2*-1+s*.3,1.1,null,.3);
    for(let i=0;i<4;i++)pg('pgPolis'+(i%2),(i-1.5)*W*.26,2.9+(i%2)*1.6,-Math.PI/2+(i-1.5)*.2,1.02);for(let i=0;i<4;i++)pg('pgMajlis'+((i+1)%2),(i-1.5)*W*.3,-1.7-(i%2),-Math.PI/2+(i-1.5)*.35,1)});
  for(const s of[-1,1]){const a=s>0?0:Math.PI;tutup(-570,s*47,a,18);if(s<0){tutup(-220,-41,a,10);tutup(220,-41,a,10)}tutup(s>0?469:475,s*47,a,18);tutup(s>0?1237:1211,s*42,a,18)}
  tutup(-545,130,-Math.PI/2,18);tutup(438,130,Math.PI/2,18);tutup(-205,172,0,10);tutup(122,172,0,18);
  // barisan kawalan di kedua-dua bahu jalan: polis, pegawai majlis dan sukarelawan berselang-seli
  {let i=0;for(let x=-540;x<430;x+=11)for(const s of[-1,1]){if(s<0&&Math.abs(x)<60)continue;w.orangTetap('g',['pgPolis','pgSukarela','pgMajlis','pgPolis'][i%4]+(i%5===0?1:0),4,x+(i%3)*.7,s*(Math.abs(x)<190?33.8:31),s*Math.PI/2,1,[.06,.09,.2],Y);i++}}
  for(const[x,z]of[[-96,122],[96,122],[-250,40],[262,40]]){w.put('ambulans',x,z,0,1,null,.3);for(let k=0;k<3;k++)w.orangTetap('g','pgSukarela0',4,x-3+k*2,z-2.2,Math.PI/2,1,[.93,.93,.92],Y)}w.lapis='';
  // sukarelawan dan khemah bantuan di tepi lapang
  w.at(0,112,0,()=>{for(let i=-1;i<=1;i++){w.gable('putih','putih',i*15,3,0,14,9,1.8);for(const a of[-1,1])for(const c of[-1,1])w.cyl('kelabu',i*15+a*6.6,.3,c*4.1,.08,.08,2.8,6);bx(w,'merah',i*15,2.5,-4.6,14,.6,.1);teksMuat(w,'neonPutih',['TABUNG GAZA','BANTUAN PERUBATAN','AIR PERCUMA'][i+1],i*15,2.62,-4.68,.36,12,.02,Math.PI);bx(w,'kayu',i*15,.3,-2.6,10,.9,1)}});w.markOn=tanda}
// ---------- Majlis maulid & selawat (asal = tengah dataran, pentas di z -62 menghadap +z)
export function maulid(w){const tanda=w.markOn;w.markOn=false;const r=rng(1207),P=(n,m,x,z,ry,k,c,y)=>w.orangTetap('s',n,m,x,z,ry,k,c,y),JB=[[.95,.95,.94],[.95,.95,.94],[.95,.95,.94],[.9,.88,.8],[.55,.72,.62],[.62,.7,.82],[.8,.72,.58],[.2,.36,.3],[.35,.35,.4]],TD=[[.95,.95,.94],[.95,.95,.94],[.75,.55,.62],[.4,.55,.62],[.55,.46,.62],[.25,.4,.36],[.72,.62,.5]];
  // hamparan sejadah: jalur hijau dan merah dengan lorong
  for(let i=0;i<9;i++){const x=-104+i*26;w.flat(i>5?'karpet':'cityHijau',rect(24,92).map(p=>[p[0]+x,p[1]+22]),.36);for(const s of[-1,1])w.flat('emas',rect(.3,92).map(p=>[p[0]+x+s*11.6,p[1]+22]),.37)}w.flat('cityHijau',rect(150,20).map(p=>[p[0],p[1]-36]),.31);w.flat('emas',rect(150,.4).map(p=>[p[0],p[1]-26.2]),.32);
  const isi=(x0,x1,z0,z1,y)=>{for(let z=z0;z<z1;z+=1.16)for(let x=x0;x<x1;x+=.92){if(r()<.035)continue;const wn=x>39;P(wn?'slTudung':r()<.72?'slKopiah':'slSongkok',6,x+(r()-.5)*.14,z+(r()-.5)*.14,Math.PI/2+(r()-.5)*.16,.94+r()*.12,(wn?TD:JB)[r()*(wn?7:9)|0],y)}};
  for(let i=0;i<9;i++){const x=-104+i*26;isi(x-11,x+11.2,-22,67,.38)}isi(-72,72,-44.6,-27,.33);
  // penghadang lorong keluarga
  for(let i=0;i<30;i++){bx(w,'putih',39,.34,-20+i*3,.08,1,.08);if(i<29)bx(w,'cityHijau',39,.5,-18.5+i*3,.04,.7,2.8)}
  // di atas pentas: para habib dan ustaz, kumpulan kompang, latar dan bunga
  const S=1.92;w.at(0,-62,0,()=>{w.flat('karpet',rect(56,17),S+.03);bx(w,'cityHijau',0,S,-7.4,44,12.6,.4);for(const x of[-21.8,21.8])bx(w,'emas',x,S,-7.1,.4,12.6,.3);bx(w,'emas',0,S+12.3,-7.1,44,.35,.3);teksMuat(w,'tandaEmas','MAJLIS MAULID & SELAWAT',0,S+8.9,-7.1,2,38,.12);teksMuat(w,'neonPutih','SALAM CITY BERSELAWAT',0,S+6.6,-7.1,1.2,28,.1);teksMuat(w,'tandaEmas','DATARAN MERDEKA',0,S+5.2,-7.1,.7,18,.08);
    for(const s of[-1,1])for(let k=0;k<2;k++)w.surf('emas',(u,v)=>{const a=u*Math.PI;return[s*(12+k*1.1)*0+s*(17.4)+Math.cos(a)*(2.6-k*.5),S+2+Math.sin(a)*(3.4-k*.5)+(v-.5)*.24,-7.0]},14,1,{back:null});
    for(let i=0;i<9;i++){const x=(i-4)*2.5;bx(w,'kayu',x,S,-3.4,1.5,.42,1);bx(w,'cityHijau',x,S+.42,-3.4,1.4,.12,.95);bx(w,'cityHijau',x,S+.4,-3.95,1.5,1,.18);bx(w,'emas',x,S+1.4,-3.95,1.5,.08,.2);if(i%2===0){bx(w,'kayu',x+1.25,S,-1.9,.7,.5,.5);w.put('bunga',x+1.25,-1.9,i,.5,null,S+.5)}}
    for(let k=0;k<2;k++)for(const s of[-1,1])for(let i=0;i<7;i++)bx(w,'karpet',s*(15+i*1.15),S+.03,-2+k*2.2,1,.06,1);for(let i=0;i<24;i++)w.put(i%2?'bunga':'renek',-27+i*2.35,7.8,i,.8,null,S)});
  for(let i=0;i<9;i++)P('slHabib',6,(i-4)*2.5,-65.3,-Math.PI/2,1.04,i%3===1?[.88,.86,.78]:[.96,.96,.95],S+.2);for(let k=0;k<2;k++)for(const s of[-1,1])for(let i=0;i<7;i++)P('slKompang',7,s*(15+i*1.15),-64+k*2.2,-Math.PI/2,1,[.55,.72,.62],S+.06);
  // tali lampu dan tanglung bintang di atas jemaah, tiang bendera hijau
  for(const x of[-113,-65,-13,13,65,113])for(let i=0;i<5;i++){const z=-24+i*23;w.cyl('logamPutih',x,.3,z,.12,.09,8.4,7);bx(w,'cityHijau',x+.75,6.2,z,1.2,2.1,.05,{});bx(w,'emas',x+.75,6.1,z,1.24,.1,.07);if(i<4)for(let k=0;k<8;k++){const f=t=>8.5-Math.sin(t*Math.PI)*1.5;beam(w,'hitam',[x,f(k/8),z+23*k/8],[x,f((k+1)/8),z+23*(k+1)/8],.04);bx(w,k%2?'ledEmas':'led',x,f((k+.5)/8)-.3,z+23*(k+.5)/8,.24,.3,.24)}}
  // gerbang masuk di selatan padang dan meja jamuan
  w.at(0,79,0,()=>{for(const s of[-1,1]){bx(w,'cityHijau',s*11,.3,0,1.6,8.6,1.6);w.cyl('emas',s*11,8.9,0,.9,.05,2.2,10)}bx(w,'cityHijau',0,7,0,23.6,2.3,1);for(const s of[-1,1])teksMuat(w,'tandaEmas','SALAM CITY BERSELAWAT',0,7.7,s*.55,1,20,.06,s>0?0:Math.PI);for(const s of[-1,1])for(let i=0;i<5;i++){w.gable('putih','putih',s*(24+i*11),3,1,10,7,1.7);for(const a of[-1,1])for(const c of[-1,1])w.cyl('kelabu',s*(24+i*11)+a*4.6,.3,1+c*3.1,.07,.07,2.8,6);bx(w,'kayu',s*(24+i*11),.3,-1.2,7.6,.85,.9);for(let k=0;k<4;k++)w.cyl('keluli',s*(24+i*11)-2.6+k*1.7,1.15,-1.2,.34,.34,.34,9)}});
  // kiri dan kanan padang: empat deret kemah kecil setiap sisi, berdepan dua lorong, dengan penjual, pelanggan dan tempat makan
  w.lapis='s';let n=0;for(const s of[-1,1]){for(const[x,h]of[[133,1],[145,-1],[163,1],[175,-1]])for(let z=-82;z<=82;z+=4.1){if(Math.abs(z)<4.5||r()<.03)continue;const ry=s*h*Math.PI/2,X=s*x;w.put('grMaulid'+((n*7+(h>0?0:3))%16),X,z,ry,1,null,0);n++;P(r()<.3?'hpTudung':'hpBiasa',4,X-s*h*.35,z+(r()-.5)*1.4,ry-Math.PI/2,.95+r()*.1,JB[r()*9|0],.29);const q=1+(r()*3|0);for(let i=0;i<q;i++)P(r()<.42?'hpTudung':'hpBiasa',4,X+s*h*(2.5+r()*1.2),z+(r()-.5)*2.6,ry+Math.PI/2+(r()-.5)*.9,.86+r()*.18,r()<.42?TD[r()*7|0]:JB[r()*9|0],.29)}
    // orang berjalan di lorong, dan dua deret meja makan di hujung luar
    for(let i=0;i<150;i++)P(r()<.42?'hpTudung':'hpBiasa',4,s*([139,154,169][i%3]+(r()-.5)*3),(r()-.5)*166,(r()<.5?1:-1)*Math.PI/2+(r()-.5)*.8,.7+r()*.34,r()<.42?TD[r()*7|0]:JB[r()*9|0],.29);
    for(let i=0;i<15;i++){const z=-77+i*11;for(const x of[187,197]){bx(w,'kayu',s*x,.95,z,1,.08,5,{under:true});for(const e of[-2,2])bx(w,'keluli',s*x,.28,z+e,.7,.68,.1);for(const e of[-1,1]){bx(w,'kayu',s*x+e*.95,.66,z,.36,.07,5,{under:true});for(let k=0;k<5;k++)if(r()<.62)P(r()<.4?'slTudung':'slKopiah',4,s*x+e*.95,z-2+k*1,e>0?Math.PI:0,.95,r()<.4?TD[r()*7|0]:JB[r()*9|0],.46)}}w.gable('putih','putih',s*192,3.1,z,16,7,1.7);for(const a of[-1,1])for(const c of[-1,1])w.cyl('kelabu',s*192+a*7.6,.28,z+c*3.2,.07,.07,2.9,6)}
    for(const x of[139,169]){for(const z of[-86,86]){for(const e of[-1,1])bx(w,'cityHijau',s*x+e*4.2,.28,z,.7,5,.7);bx(w,'cityHijau',s*x,4.4,z,9.4,1.5,.5,{under:true});for(const q of[-1,1])teksMuat(w,'tandaEmas','BAZAR SUNNAH',s*x,4.8,z+q*.27,.72,8,.04,q>0?0:Math.PI)}for(let i=0;i<20;i++)bx(w,'ledEmas',s*x,4.1,-78+i*8.2,.22,.26,.22);w.beam('hitam',[s*x,4.4,-84],[s*x,4.4,84],.04)}}
  w.lapis='';w.markOn=tanda}
