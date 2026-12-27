// Kemudahan airport bertaraf dunia: bomba & penyelamat, stesen satelit, pusat latihan api, hangar badan lebar,
// ruang ujian enjin, bengkel GSE, katering, rantaian sejuk kargo dan alat bantu pendaratan.
import {ambulanHalus} from './halus.js';
import {rect,rrect,ell,rng} from './kit.js';
import * as B from './bangunan.js';
import {teksMuat,tandaSalam} from './tanda.js';
import {roda} from './templat.js';
export function templatLapangan(w,T){
  // jentera penyelamat airport 6x6, meriam air di bumbung dan bumper
  T('bombaCrash',()=>{const f=(m,a,b,c,d,e,g,o={})=>w.box(m,a,b,c,d,e,g,o);f('hitam',0,.75,0,11.4,.5,2.4);f('merah',-1.7,1.2,0,7.6,2.15,2.95);f('putih',-1.7,1.55,0,7.64,.34,2.99,{cap:null});f('kuning',-1.7,1.95,0,7.64,.12,2.99,{cap:null});
    for(const s of[-1,1])for(let i=0;i<4;i++)f('kelabu',-4.6+i*1.75,2.12,s*1.48,1.5,1.05,.04);f('kelabu',-1.7,3.35,0,7.2,.12,2.6);for(const s of[-1,1])w.beam('keluli',[-5.2,3.7,s*1.2],[1.8,3.7,s*1.2],.07);f('putih',-3.6,3.4,-.6,3.2,.3,.6);
    w.loft('merah',t=>rrect(3.1-t*.7,2.95-t*.24,.3,3).map(p=>[p[0]+3.75-t*.32,p[1]]),1.05,2,4);w.loft('kacaGelap',t=>rrect(2.42-t*.5,2.72-t*.24,.3,3).map(p=>[p[0]+3.43-t*.2,p[1]]),2,3.3,4,{cap:'merah'});f('hitam',5.3,.95,0,.35,.6,2.7);for(const s of[-1,1]){f('led',5.5,1.12,s*1,.05,.28,.42);w.beam('hitam',[4.7,2.8,s*1.35],[4.8,2.7,s*1.75],.07);f('hitam',4.8,2.35,s*1.78,.1,.6,.3)}
    f('ledBiru',3.1,3.32,0,.5,.24,2.1);w.cyl('kelabu',1.7,3.4,0,.34,.3,.5,10);w.beam('merah',[1.5,4.02,0],[3.7,4.3,0],.24);w.beam('hitam',[5.3,1.65,0],[6.1,1.75,0],.18);
    for(const x of[3.5,-1.9,-3.7])for(const s of[-1,1]){const n=14,r=.72,z0=s*.88,z1=s*1.46;for(let i=0;i<n;i++){const a=i/n*Math.PI*2,c=(i+1)/n*Math.PI*2,A=[x+Math.cos(a)*r,r+Math.sin(a)*r],C=[x+Math.cos(c)*r,r+Math.sin(c)*r];s>0?w.quad('tayar',[A[0],A[1],z0],[C[0],C[1],z0],[C[0],C[1],z1],[A[0],A[1],z1]):w.quad('tayar',[C[0],C[1],z0],[A[0],A[1],z0],[A[0],A[1],z1],[C[0],C[1],z1]);for(const[k,m,e]of[[1,'tayar',0],[.55,'kelabu',.02]]){const p=q=>[x+Math.cos(q)*r*k,r+Math.sin(q)*r*k,z1+s*e];s>0?w.tri(m,[x,r,z1+s*e],p(a),p(c)):w.tri(m,[x,r,z1+s*e],p(c),p(a))}}f('hitam',x,1.42,s*1.46,1.75,.1,.3)}});
  T('ambulans',()=>{if(w.hd)return ambulanHalus(w);const f=(m,a,b,c,d,e,g,o={})=>w.box(m,a,b,c,d,e,g,o);f('putih',-.9,.45,0,4,2.05,2.1);w.loft('putih',t=>rrect(2.1-t*.8,2.05-t*.2,.2,2).map(p=>[p[0]+1.95-t*.4,p[1]]),.45,1.5,3);w.loft('kacaGelap',t=>rrect(1.5-t*.7,1.9-t*.2,.2,2).map(p=>[p[0]+1.65-t*.35,p[1]]),1.5,2.3,3,{cap:'putih'});f('merah',-.9,1.05,0,4.03,.34,2.13,{cap:null});f('ledBiru',.9,2.5,0,.35,.18,1.5);f('merah',-1.2,1.7,1.07,.7,.2,.02);f('merah',-1.2,1.45,1.07,.2,.7,.02);f('merah',-1.2,1.7,-1.07,.7,.2,.02);f('merah',-1.2,1.45,-1.07,.2,.7,.02);roda(w,[1.9,-1.8],.98,.38)});
  // bekas ULD di atas palet dan kontena beroda kargo
  T('uld',()=>{const f=(m,a,b,c,d,e,g,o={})=>w.box(m,a,b,c,d,e,g,o);f('keluli',0,0,0,3.3,.14,2.5);w.prism('logamPutih',[[-1.55,-1.15],[1.55,-1.15],[1.55,1.15],[-1.55,1.15]],.14,1.74,{cap:'putih'});for(const s of[-1,1])for(const x of[-.8,.8])f('keluli',x,.14,s*1.16,.06,1.6,.03);f('kereta',0,.6,1.17,1.3,.7,.02);f('kereta',0,.6,-1.17,1.3,.7,.02)});
}
const rak=(w,x,z,nx,nz,sd,h=2)=>{const r=rng(sd),C=[[.1,.22,.42],[.75,.55,.15],[.55,.57,.6],[.12,.42,.38],[.66,.14,.12]];for(let i=0;i<nx;i++)for(let k=0;k<nz;k++)for(let q=0;q<h;q++)if(r()<.86-q*.3)w.put('uld',x+i*3.7,z+k*4.4,r()<.5?0:Math.PI,1,C[r()*5|0],.2+q*1.76)};
// balai utama. +z ke landasan
export function balaiBomba(w){w.flat('apron',rect(176,96).map(p=>[p[0],p[1]+26]),.19,2);
  w.box('dinding',0,.2,-14,108,9.6,30,{cap:'kelabu'});for(let i=0;i<8;i++){const x=-47.3+i*13.5,b=i%3!==1;w.box('merah',x-6.75,.2,1.2,.9,10,1,{mark:0});w.box(b?'merah':'hitam',x,.3,1.05,11,8,.2,{mark:0});if(b){for(let k=1;k<6;k++)w.box('putih',x,.3+k*1.33,1.2,10.6,.07,.05,{mark:0});w.box('cermin',x,4.6,1.2,10,1.2,.06,{mark:0})}else w.put('bombaCrash',x,6.4,-Math.PI/2,1,null,.24);teksMuat(w,'tanda',String(i+1),x,8.55,1.35,.9,3,.05);w.flat('garisKuning',rect(.3,26).map(p=>[p[0]+x-6.75,p[1]+15]),.23)}w.box('merah',54.2,.2,1.2,.9,10,1,{mark:0});
  w.surf('logamPutih',(u,v)=>[(u-.5)*116,11.4+3.4*v-1.2*Math.sin(v*Math.PI),-31+v*37],16,8,{back:'putih',thick:.5});w.box('merah',0,9.8,1.6,110,1.7,.8,{under:'merah',mark:0});for(let i=0;i<8;i++)w.box('solar',-47+i*13.4,13.1,-14,11,.14,16,{mark:0});
  teksMuat(w,'tanda','BOMBA DAN PENYELAMAT AIRPORT',0,10.1,2.05,1.15,96,.1);
  // pejabat, bilik kawalan dan menara pemerhati
  w.at(74,-14,0,()=>{w.prism('pejabat',rrect(34,26,3,3),.2,11.8,{snap:3,cap:'kelabu'});w.prism('putih',rrect(38,30,4,4),11.8,12.6,{under:'putih',mark:0});w.prism('dinding',rrect(9,9,2,3),12.6,22,{mark:0});w.prism('cermin',ell(8,8,24),22,26.2,{mark:0,cap:null});w.prism('putih',ell(9.4,9.4,24),26.2,27,{under:'putih',mark:0});w.prism('merah',ell(8.6,8.6,24),21.2,22,{under:'putih',mark:0});w.cyl('keluli',0,27,0,.18,.06,8,5)});
  // tangki air, menara latihan dan kenderaan di apron
  w.cyl('putih',-72,.2,-16,7,7,9,28);w.cyl('merah',-72,8,-16,7.06,7.06,1,28);for(let k=0;k<5;k++){w.box('konkrit',-94,.2+k*3.6,-16,9,.35,9,{mark:0,under:true});for(const a of[-4,4])for(const b of[-4,4])w.box('merah',-94+a,.2+k*3.6,-16+b,.5,3.6,.5,{mark:0})}
  [[-54,28,.4],[-30,34,.4],[-6,34,.4],[18,28,.4]].forEach(([x,z,a])=>w.put('bombaCrash',x,z,-Math.PI/2+a,1,null,.24));w.put('ambulans',52,24,-Math.PI/2,1.1,null,.24);w.put('ambulans',60,24,-Math.PI/2,1.1,null,.24);w.put('suv',70,26,-Math.PI/2,1,[.75,.06,.05],.24);B.orang(w,16,90,14,711,.24)}
// stesen satelit antara landasan kedua dan ketiga
export function stesenSatelit(w){w.flat('apron',rect(72,62).map(p=>[p[0],p[1]+10]),.19,2);w.box('dinding',0,.2,-10,52,8.6,20,{cap:'kelabu'});w.box('merah',0,8.8,-10,54,1.3,22,{under:'putih',cap:'solar',mark:0});for(let i=0;i<3;i++){const x=-15+i*12;w.box(i===1?'hitam':'merah',x,.3,.1,10,7.4,.2,{mark:0});if(i!==1)for(let k=1;k<5;k++)w.box('putih',x,.3+k*1.4,.24,9.6,.07,.05,{mark:0})}w.put('bombaCrash',-3,14,-Math.PI/2,1,null,.24);w.put('bombaCrash',12,20,-Math.PI/2+.3,1,null,.24);teksMuat(w,'tanda','BOMBA AIRPORT 2',0,9,1.1,.85,40,.08)}
// pusat latihan api: kapal simulator keluli, sengaja hangus, di atas pad bertakung
export function latihanApi(w){w.flat('konkrit',ell(62,52,48),.2,2);w.ribbon('granit',[...ell(60,50,48),ell(60,50,48)[0]],.7,.5,{closed:1,side:.3,mu:1,mark:0});w.flat('kerikil',ell(40,30,40),.23);
  w.at(0,0,.3,()=>{w.surf('karat',(u,v)=>{const x=-22+44*u,r=2.5*Math.min(1,Math.sin(Math.min(1,u*5)*Math.PI/2),Math.sin(Math.min(1,(1-u)*2.4)*Math.PI/2)+.12),a=v*Math.PI*2;return[x,4+r*Math.sin(a),r*Math.cos(a)]},22,14,{back:'karat'});for(const s of[-1,1]){w.quad('karat',[4,3.4,s*2],[-3,3.4,s*2],[-9,4.2,s*17],[-6.4,4.2,s*17]);w.quad('karat',[-3,3.38,s*2],[4,3.38,s*2],[-6.4,4.18,s*17],[-9,4.18,s*17]);w.cyl('hitam',0,2.2,s*7.5,1.1,1.1,.1,10);w.at(0,s*7.5,0,()=>w.surf('karat',(u,v)=>[-2+4*u,2.4+1.05*Math.sin(v*6.283),1.05*Math.cos(v*6.283)],3,12,{back:'karat'}));w.beam('hitam',[0,0,s*3],[0,3,s*2],.3)}w.quad('karat',[-22,5,.1],[-16,5.6,.1],[-21,11,.1],[-23,11,.1]);w.quad('karat',[-16,5.6,-.1],[-22,5,-.1],[-23,11,-.1],[-21,11,-.1]);w.beam('hitam',[14,0,0],[14,2.4,0],.3);for(let i=0;i<9;i++)for(const s of[-1,1])w.box('hitam',-12+i*3,4.5,s*2.44,.7,.8,.1,{mark:0})});
  for(let i=0;i<3;i++)w.box(['oren','biruPolis','kelabu'][i],48,.2,-14+i*9,12,2.6,2.5,{mark:0});w.put('bombaCrash',30,34,Math.PI*.8,1,null,.24);w.put('bombaCrash',-38,34,Math.PI*.2,1,null,.24);B.orang(w,14,60,10,722,.24)}
// hangar badan lebar dua petak dengan pelantar penyelenggaraan. +z ke apron
export function hangarBesar(w,pes=['pesawat','pesawat_auto']){const W=196,D=104,H=26;w.flat('apron',rect(W+30,150).map(p=>[p[0],p[1]+20]),.185,2);const y=(u,v)=>H+13*Math.sin(u*Math.PI)**.8+v*2;
  w.surf('logamPutih',(u,v)=>[(u-.5)*(W+4),y(u,v),(v-.5)*(D+6)-8],36,6,{back:'kelabu',thick:.6});for(const s of[-1,1]){w.box('logamKelabu',s*W/2,.2,-8,.8,H,D,{mark:0});w.box('navy',s*(W/2+.1),H-5,-8,1,2.4,D,{mark:0})}w.box('logamKelabu',0,.2,-D/2-8,W,H,.8,{mark:0});w.box('konkrit',0,.17,-8,W,.12,D,{mark:2});
  for(let i=0;i<20;i++){const u0=i/20,u1=(i+1)/20;w.quad('logamKelabu',[(u0-.5)*W,H-3,D/2-6],[(u1-.5)*W,H-3,D/2-6],[(u1-.5)*W,y(u1,1)-.7,D/2-6],[(u0-.5)*W,y(u0,1)-.7,D/2-6])}
  for(let i=0;i<5;i++){w.box('putih',-W/2+4+i*4.4,.2,D/2-7-i*.5,8,H-3.4,.4,{mark:0});w.box('putih',W/2-4-i*4.4,.2,D/2-7-i*.5,8,H-3.4,.4,{mark:0})}for(let k=0;k<6;k++){let p=null;for(let i=0;i<=18;i++){const u=i/18,q=[(u-.5)*W,y(u,k/5)-1.6,-D/2-8+k*D/5.4];if(p)w.beam('putih',p,q,.3,.8);p=q}}
  for(let i=0;i<10;i++)for(let k=0;k<3;k++)w.box('led',-81+i*18,H+4+6*Math.sin((i+.5)/10*Math.PI),-46+k*32,4,.25,1.2,{under:true,mark:0});
  pes.forEach((p,i)=>{const x=(i?1:-1)*47;w.put(p,x,-10,-Math.PI/2,1,null,.3);
    // pelantar kerja di kedua-dua sisi badan
    for(const s of[-1,1])for(const[y0,L]of[[3.2,30],[6.4,24]]){w.box('kuning',x+s*8.4,y0,-14,3,.25,L,{mark:0,under:true});w.beam('keluli',[x+s*9.8,y0+1.1,-14-L/2],[x+s*9.8,y0+1.1,-14+L/2],.07);for(const q of[-L/2+1,0,L/2-1])w.box('kelabu',x+s*8.4,.3,-14+q,.25,y0,.25,{mark:0})}for(let q=0;q<4;q++)w.box(q%2?'biruPolis':'merah',x-24+q*4,.3,-46,3,2,1.6,{mark:0})});
  // bengkel bersebelahan
  w.box('dinding',-W/2-13,.2,-20,25,13,74,{cap:'solar'});for(let i=0;i<7;i++)w.box('kacaGelap',-W/2-25.6,2+(i%2)*.01,-50+i*10,.12,8,6.4,{mark:0});w.box('navy',0,H+1.4,D/2-5.6,66,9.4,.5,{under:true,mark:0});tandaSalam(w,0,H+2.4,D/2-5.3,48,'TECHNIC',0,{d:.2});B.orang(w,20,130,26,733,.3)}
// ruang ujian enjin: dinding penebat bunyi tiga sisi, buka ke +z
export function ujianEnjin(w,p='pesawat_city'){w.flat('apron',rect(110,110).map(q=>[q[0],q[1]+4]),.185,2);for(const s of[-1,1])w.box('logamKelabu',s*46,.2,-6,3,16,84,{cap:'kelabu',mark:2});w.box('logamKelabu',0,.2,-48,95,16,3,{cap:'kelabu',mark:2});for(let i=0;i<14;i++){w.beam('kelabu',[-45+i*6.92,.2,-54],[-45+i*6.92,15.6,-49.5],.4);for(const s of[-1,1])if(i<12)w.beam('kelabu',[s*53,.2,-46+i*7],[s*47.5,15.6,-46+i*7],.4)}for(let i=0;i<9;i++)w.beam('putih',[-40+i*10,1,-44],[-40+i*10,9,-46],.5,1.6);w.put(p,0,-6,-Math.PI/2,1,null,.2);w.box('kuning',0,16.2,-48,95.4,.5,3.4,{mark:0})}
// pusat rantaian sejuk, katering dan bengkel GSE
export function gudangSejuk(w,nama,W=110,D=52,c='teal'){w.box('logamPutih',0,.2,0,W,12.4,D,{cap:'logamKelabu',snap:3});w.box(c,0,9.8,0,W+.4,1.8,D+.4,{mark:0,cap:null});w.box('putih',0,12.6,0,W+1,.9,D+1,{mark:0,cap:'logamKelabu'});for(let i=0;i<Math.floor(W/13);i++){w.box('solar',-W/2+8+i*13,13.6,6,10.4,.16,D*.55,{mark:0});w.at(-W/2+8+i*13,-D/2+8,0,()=>{w.box('putih',0,13.5,0,7,2,4,{mark:0});for(const e of[-1.7,1.7])w.cyl('hitam',e,15.5,0,1.2,1.2,.2,12)})}for(const s of[-1,1])for(let i=0;i<Math.floor((W-10)/9);i++){w.box('kelabu',-W/2+9+i*9,1,s*(D/2+.12),5,4.6,.25,{mark:0});for(const e of[-3.2,3.2])w.box('kuning',-W/2+9+i*9+e,.2,s*(D/2+1),.25,1.1,.25,{mark:0})}teksMuat(w,'tanda',nama,0,10.1,D/2+.35,1.25,W*.8,.1);teksMuat(w,'tanda',nama,0,10.1,-D/2-.35,1.25,W*.8,.1,Math.PI);w.flat('apron',rect(W+24,34).map(p=>[p[0],p[1]+D/2+17]),.185,2);rak(w,-W/2+6,D/2+13,Math.floor(W/3.9)-2,2,W|0,1)}
// rak ULD bertingkat di hadapan terminal kargo, nombor petak dan garisan kuning
export function lamanKargo(w,L){for(let i=0;i<8;i++){const x=-L/2+30+i*(L-60)/7;rak(w,x-13,40,7,2,900+i,2);teksMuat(w,'tanda','C'+(i+1),x,14.1,32.9,1.7,8,.1)}for(const z of[52,60])w.ribbon('garisKuning',[[-L/2,z],[0,z],[L/2,z]],.35,.21,{mu:1,mark:0});for(let i=0;i<6;i++)w.put(['gse_muat','gse_bagasi','gse_tolak'][i%3],-L/2+60+i*L/6.4,56,i%2?0:Math.PI,1,null,.2);for(let i=0;i<7;i++)B.tiangLimpah(w,-L/2+20+i*(L-40)/6,36.5,26)}
// alat bantu pendaratan: localizer di hujung landasan, glide slope dan sarung angin
export function bantuPendaratan(w,x,z,s){for(let i=0;i<15;i++){w.box('oren',x,.1,z-17.5+i*2.5,.12,2.2,.12,{mark:0});w.beam('oren',[x-.9,2.3,z-17.5+i*2.5],[x+.9,2.3,z-17.5+i*2.5],.09)}w.box('oren',x-s*14,.1,z+22,4,2.6,3,{cap:'putih',mark:0})}
export function sarungAngin(w,x,z){w.cyl('putih',x,.1,z,.1,.08,7,6);w.surf('oren',(u,v)=>{const a=v*Math.PI*2,r=.62-.34*u;return[x+.2+u*3.8,6.7-u*u*.5+r*Math.sin(a),z+r*Math.cos(a)]},6,8,{back:'putih'});const c=ell(5,5,28);w.ribbon('garis',[...c,c[0]].map(p=>[p[0]+x,p[1]+z]),.5,.12,{closed:1,mu:1,mark:0})}
// Apron penuh: petak parkir jauh di kedua-dua tepi dan hujung, laluan taxi bertanda, pulau rumput dan tiang lampu tinggi.
export function apronPenuh(w,khidmat){
  const laluan=p=>{w.ribbon('hitam',p,1.3,.232,{mu:1,mark:0});w.ribbon('garisTaxi',p,.5,.24,{mu:1,mark:0})};
  for(const s of[-1,1])laluan([[-650,s*294],[-240,s*294],[240,s*294],[720,s*294],[1030,s*294]]);
  for(const x of[-372,-100,215,405,716])laluan([[x,-294],[x,-190],[x,0],[x,190],[x,294]]);
  for(const s of[-1,1])for(const x of[-240,240,720])laluan([[x,s*294],[x,s*360],[x,s*436]]);
  // pulau rumput di antara jeti: bongkah granit rendah, garis tepi kuning
  for(const[a,b]of[[-322,-150],[262,358]])for(const s of[-1,1]){const P=rrect(b-a,196,34,6).map(p=>[p[0]+(a+b)/2,p[1]+s*146]),Q=rrect(b-a+5,201,36,6).map(p=>[p[0]+(a+b)/2,p[1]+s*146]);w.flat('garisTaxi',Q,.25);w.flat('granit',rrect(b-a+3.6,199.6,35.4,6).map(p=>[p[0]+(a+b)/2,p[1]+s*146]),.36);w.flat('lamanAtas',P,.48)}
  const petak=(x,z,ry,i,ada)=>w.at(x,z,ry,()=>{
    if(ada){w.put(i%11===4?'pesawat_city':i%13===6?'pesawat_merah':i%5===2?'pesawatKecil':'pesawat',0,0,0,1,null,.2);if(i%2)khidmat(w,0,0,-1,i);else for(const[a,b]of[[24,0],[-23,0],[7,10],[7,-10]])w.put('kon',a,b,0,1,null,.22)}
    if(!ada||i%2===0){w.flat('hitam',rect(96,1.2).map(p=>[p[0]-14,p[1]]),.228);w.flat('garisTaxi',rect(96,.45).map(p=>[p[0]-14,p[1]]),.236);w.flat('garisTaxi',rect(.4,7).map(p=>[p[0]+24,p[1]]),.236);for(const e of[-1,1])w.flat('merah',rect(66,.3).map(p=>[p[0],p[1]+e*37]),.236)}
    if(!ada){w.put('gse_kuasa',28,4.6,Math.PI,1,null,.22);w.put('gse_bagasi',30,-12,Math.PI/2,1,null,.22)}});
  // tiang lampu apron 30 m: enam lampu limpah, kolam cahaya di bawahnya
  const tiang=(x,z,ry)=>w.at(x,z,ry,()=>{w.cyl('kelabu',0,.2,0,.42,.24,30,10);w.cyl('kuning',0,.2,0,.9,.9,1.1,10,{cap:'kuning'});w.box('kelabu',0,29.4,0,.5,.4,7.4,{mark:0});for(let i=0;i<6;i++){w.box('kelabu',-.35,28.7,-3.1+i*1.24,.7,.5,.95,{mark:0});w.box('led',-.74,28.72,-3.1+i*1.24,.06,.42,.85,{mark:0})}const a=w.w2(-30,0);(w.limpah=w.limpah||[]).push([a[0],a[1],78,.62])});
  let n=0;const link=[-240,240,720];
  for(const s of[-1,1])for(let i=0;i<21;i++){const x=-604+i*79;if(link.some(q=>Math.abs(q-x)<50)||x>1010)continue;const g=Math.abs(x+60)<40||Math.abs(x-500)<40;n++;if(!g)petak(x,s*360,-s*Math.PI/2,n,(i*7+(s>0?3:0))%5!==1);if(i%2===0)tiang(x+39.5,s*406,-s*Math.PI/2)}
  // hujung timur: dua lajur bertemu muka
  w.ribbon('tar',[[902,-262],[902,-90],[902,90],[902,262]],9,.2,{mu:1,mark:0});for(const o of[-4.2,4.2])w.ribbon('garis',[[902,-262],[902,0],[902,262]],.18,.24,{off:o,mu:1,mark:0});
  for(const f of[-1,1])for(let i=0;i<6;i++){n++;petak(902+f*52,-197+i*79,f>0?Math.PI:0,n,(i*3+f)%4!==1);if(f>0&&i%2)tiang(902,-157+i*79,0),tiang(902,-157+i*79,Math.PI)}
}
