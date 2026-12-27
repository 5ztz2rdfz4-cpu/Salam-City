// Restoran Chicken N Chicken: bangunan berdiri sendiri dengan ruang makan kaca, teres luar, lorong pandu lalu, taman permainan dan parking. Plot 84 x 116, hadapan +z
import {logoMuat,teksMuat} from './tanda.js';
import {rng,rect,rrect,ell,smooth} from './kit.js';
import * as B from './bangunan.js';
import {geser} from './sivik.js';
const TAU=Math.PI*2,CK=[[.93,.93,.92],[.62,.07,.08],[.07,.08,.09],[.12,.24,.5],[.5,.52,.55],[.86,.85,.82],[.2,.36,.3]],LG={m:'cncMerah',e:'cncJingga',d:.12};
const kaca=(w,x,y,z,W,H,D,jk=2.8)=>{for(const[a,b,c,d]of[[-W/2,D/2,W/2,D/2],[W/2,-D/2,-W/2,-D/2],[W/2,D/2,W/2,-D/2],[-W/2,-D/2,-W/2,D/2]]){const L=Math.hypot(c-a,d-b),n=Math.max(1,Math.round(L/jk));w.quad('kacaJernih',[x+a,y,z+b],[x+c,y,z+d],[x+c,y+H,z+d],[x+a,y+H,z+b]);for(let i=0;i<=n;i++)w.box('hitam',x+a+(c-a)*i/n,y,z+b+(d-b)*i/n,.12,H,.12,{mark:0})}};
// papan logo bercahaya: kotak putih berbingkai merah hati, logo penuh di dalam
const papan=(w,x,y,z,W,ry=0,o={})=>w.at(x,z,ry,()=>{const H=W*.235;w.box('cncMerah',0,y-.18,0,W+.36,H+.36,.34,{mark:0});w.box('tanda',0,y,.1,W,H,.2,{mark:0});logoMuat(w,'cnc',0,y+H/2,.21,W*.9,H*.78,0,{...LG,...o})});
export function chickenNChicken(w){const r=rng(88);
  w.mark(rect(84,116),2);w.flat('rumput',rect(84,116),.16);w.flat('tar',geser(rect(72,37),0,33.5),.24,2);w.flat('tar',geser(rect(60,6.4),0,12.4),.24,2);w.flat('turapGelap',geser(rect(47,33),4.3,-19.5),.24,2);for(const x of[-30,30])w.flat('tar',geser(rect(9,8),x,55),.24,2);
  for(let i=0;i<24;i++)for(const s of[-1,1])w.put(i%4?'renek':'bunga',s*39.6,-54+i*4.7,i,1.15,null,.2);for(let i=0;i<16;i++)w.put(i%5?'renek':'bunga',-37+i*4.9,-55,i,1.2,null,.2);for(const[x,z,k]of[[-36,-48,.9],[-24,-50,.75],[-6,-49,.8],[14,-51,.9],[34,-49,.8],[37,-34,.7],[37,-8,.75]])w.put('pokok',x,z,x,k);
  // ---------- bangunan
  w.at(4,-18,0,()=>{w.box('granit',0,.24,0,38.6,.3,24.6);w.flat('lantaiMarmar',rect(37,23),.55);kaca(w,0,.55,1.5,37,4.3,20);
    // dapur dan tandas di belakang, jalur kayu di sisi pandu lalu
    w.box('dinding',0,.54,-9,38,5,6.6,{mark:0});w.box('bataPolos',15.5,.54,0,7.4,5,24.2,{mark:0});for(let i=0;i<22;i++)w.box('kayu',-19.15,.6,-11.4+i*.56,.14,4.7,.22,{mark:0});
    // kaunter, papan menu bercahaya, meja makan
    w.box('kayu',-2,.55,-3.7,18,1.05,.9,{mark:0});w.box('granit',-2,1.6,-3.7,18.3,.08,1.1,{mark:0});for(let i=0;i<5;i++){w.box('hitam',-8.4+i*3.2,3.2,-5.5,3,1.3,.12,{mark:0});w.box(i%2?'cncJingga':'tanda',-9+i*3.2,3.4,-5.42,1,.9,.05,{mark:0});for(let k=0;k<4;k++)w.box('tanda',-7.7+i*3.2,3.5+k*.24,-5.42,1.1,.07,.05,{mark:0})}
    for(let i=0;i<5;i++)for(let j=0;j<3;j++){const x=-15.4+i*5.6,z=.4+j*3.7;w.box('kayu',x,1.25,z,1.7,.07,.95,{mark:0});w.box('hitam',x,.55,z,.12,.7,.12,{mark:0});for(const s of[-1,1]){w.box((i+j)%2?'cncMerah':'cncJingga',x+s*1.35,.98,z,.5,.08,.85,{mark:0});w.box((i+j)%2?'cncMerah':'cncJingga',x+s*1.58,1,z,.07,.75,.85,{mark:0});w.box('hitam',x+s*1.35,.55,z,.08,.44,.08,{mark:0})}}
    for(let i=0;i<3;i++)w.box('led',0,4.72,-1+i*4,34,.05,.22,{mark:0,under:true});
    // bumbung rata dua lapis, jalur merah hati, solar dan penghawa dingin
    w.box('putih',0,5.1,1,43,.5,29.4,{under:'kayu',cap:'kelabu',mark:0});w.box('cncMerah',0,5.6,1,39.4,1.5,26.4,{cap:'kelabu',mark:0});w.box('cncJingga',0,5.52,14.3,39.6,.12,.12,{mark:0});w.box('solar',-6,7.15,-3,22,.12,15,{mark:0});for(const z of[-6,-1,4])w.box('logamPutih',13,7.1,z,3.4,1.6,2.8,{mark:0});w.cyl('keluli',8,7.1,-9.5,.5,.5,2.6,12);
    // menara tanda di pintu masuk
    w.box('cncMerah',10.5,.5,14.2,15.5,9.6,1.1,{mark:0});w.box('kacaLobi',10.5,.5,14.3,6,3.6,1.2,{mark:0});w.box('hitam',10.5,.5,14.95,.1,3.6,.08,{mark:0});papan(w,10.5,5.7,14.86,14);for(const s of[-1,1])w.box('ledEmas',10.5+s*7.72,.6,14.5,.09,9.3,.09,{mark:0});
    papan(w,19.72,5.72,2,5.4,Math.PI/2);papan(w,-19.72,5.72,2,5.4,-Math.PI/2);
    // tingkap bayar dan ambil pesanan: pemandu di kanan kereta, jadi bangunan sentiasa di sebelah kanan lorong
    for(const[z,t]of[[-6,'BAYAR'],[5,'AMBIL']]){w.box('hitam',19.3,1.35,z,.16,1.7,2.4,{mark:0});w.box('kacaTeal',19.4,1.45,z,.06,1.5,2.2,{mark:0});w.box('cncJingga',20,3.4,z,1.6,.14,3,{mark:0});w.box('kelabu',19.55,1.2,z,.5,.1,2.2,{mark:0});w.at(19.42,z,Math.PI/2,()=>w.text('tanda',t,0,3.72,0,.42,.05))}
    w.put('orang',18,5,Math.PI/2,1,[.55,.12,.15],.6)});
  // ---------- teres luar berdek kayu, pergola lampu, meja berpayung
  w.at(-5,2.4,0,()=>{w.box('kayu',0,.24,0,20,.32,13,{mark:0});for(const x of[-9.6,-3.2,3.2,9.6])for(const z of[-5.6,6])w.box('hitam',x,.56,z,.18,3.4,.18,{mark:0});for(const z of[-5.6,6])w.box('hitam',0,3.96,z,19.6,.18,.18,{mark:0});for(let i=0;i<14;i++)w.box('kayu',-9.4+i*1.446,4.14,.2,.12,.2,12.4,{mark:0});
    for(let k=0;k<4;k++){const z=-4+k*2.7;for(let i=0;i<=16;i++)w.box('ledEmas',-9.4+i*1.175,3.7-Math.sin(i/16*Math.PI)*.35,z,.1,.14,.1,{mark:0})}
    for(let i=0;i<4;i++)for(const z of[-3,2.6]){const x=-7.4+i*4.9;w.box('kayu',x,1.26,z,1.5,.07,.95,{mark:0});w.box('hitam',x,.56,z,.12,.7,.12,{mark:0});for(const q of[-1,1]){w.box('cncMerah',x+q*1.2,1,z,.5,.07,.7,{mark:0});w.box('hitam',x+q*1.2,.56,z,.08,.44,.08,{mark:0})}if((i+(z>0))%2)w.put('orang',x+1.2,z,Math.PI/2*(i%2?1:-1),.86,[.3+i*.12,.35,.5],.62)}
    for(let i=0;i<8;i++){w.box('cncMerah',-9.2+i*2.62,.24,7.3,2.1,.7,.7,{mark:0});w.put(i%2?'renek':'bunga',-9.2+i*2.62,7.3,i,.62,null,.92)}});
  // laluan kaki lima ke pintu masuk
  w.prism('turap',geser(rect(43,3.4),4,11),.2,.4,{mark:0});for(let i=0;i<7;i++)w.box('garis',14.5,.27,17+i*1.1,4,.03,.6,{mark:0});
  // ---------- lorong pandu lalu: masuk kiri, pusing belakang, keluar kanan
  {const J=smooth([[-21.5,14],[-21.5,0],[-21.5,-20],[-21,-31],[-15,-37.5],[4,-38.5],[23,-37.5],[29.5,-31],[30,-20],[30,0],[30,14]],1.5);w.ribbon('tar2',J,4,.27,{mu:1,mark:2});for(const s of[-1,1]){let a=null;J.forEach((p,i)=>{const q=J[Math.min(i+1,J.length-1)],b=J[Math.max(0,i-1)],l=Math.hypot(q[0]-b[0],q[1]-b[1]),X=p[0]+(q[1]-b[1])/l*2.1*s,Z=p[1]-(q[0]-b[0])/l*2.1*s;if(a)w.beam(s>0?'garisKuning':'granit',[a[0],.34,a[1]],[X,.34,Z],.16,s>0?.04:.22);a=[X,Z]})}
    const L=(x,z,ry)=>w.at(x,z,ry,()=>{w.flat('garis',[[-.14,1.3],[.14,1.3],[.14,-.3],[-.14,-.3]],.315);w.flat('garis',[[-.6,-.3],[.6,-.3],[0,-1.5]],.315)});L(-21.5,9,0);L(-21.5,-8,0);L(-4,-38.4,-Math.PI/2);L(30,-22,Math.PI);L(30,7,Math.PI);
    for(const[x,z,k,ry,c]of[[-21.5,3.6,'sedan',Math.PI/2,1],[-21.5,-17,'suv',Math.PI/2,0],[-9,-38.3,'sedan',0,4],[8,-38.4,'suv',0,2],[30,-24,'sedan',-Math.PI/2,5],[30,-13,'suv',-Math.PI/2,3]])w.put(k,x,z,ry,1,CK[c],.3);
    // papan menu pandu lalu dan palang had tinggi
    w.at(-18.6,-17,-Math.PI/2,()=>{for(const x of[-2.2,0,2.2]){w.box('hitam',x,.9,0,2,2.3,.3,{mark:0});w.box('tanda',x,1.05,.17,1.8,2,.04,{mark:0});w.box('cncMerah',x,2.65,.2,1.8,.4,.04,{mark:0});for(let k=0;k<5;k++)w.box(k%2?'cncJingga':'kelabu',x-.35+(k%2)*.7,1.2+k*.27,.2,.6,.15,.03,{mark:0});w.box('hitam',x,.26,0,.2,.7,.2,{mark:0})}});
    w.at(-21.5,13,0,()=>{for(const s of[-1,1])w.box('cncMerah',s*2.6,.26,0,.26,3.3,.26,{mark:0});w.box('cncMerah',0,3.5,0,5.6,.75,.3,{mark:0});teksMuat(w,'tanda','PANDU LALU',0,3.68,.16,.46,4.8,.05);w.box('garisKuning',0,2.95,0,4.4,.12,.12,{mark:0})})}
  // taman permainan kecil berpagar
  w.at(-31,-20,0,()=>{w.put('tamanMain2',0,2,0,.55,null,.34);for(const[a,b,c,d]of[[-6.2,-17,6.2,-17],[6.2,-17,6.2,17],[-6.2,17,-1.5,17],[1.5,17,6.2,17]]){w.beam('hitam',[a,1.3,b],[c,1.3,d],.06);w.beam('hitam',[a,.55,b],[c,.55,d],.06);const L=Math.hypot(c-a,d-b),n=Math.round(L/1.2);for(let i=0;i<=n;i++)w.box('hitam',a+(c-a)*i/n,.3,b+(d-b)*i/n,.05,1.05,.05,{mark:0})}for(const z of[-13,13])w.put('pokok',-3,z,z,.5);w.put('orang',3,8,2,.7,[.9,.5,.2],.34);w.put('orang',-3.4,6,1,.72,[.3,.6,.8],.34);w.put('orang',4.6,13,4,1,[.5,.3,.5],.34)});
  // petak penghantar dan parking pelanggan
  w.at(-31,3.5,0,()=>{w.flat('turapGelap',rect(12.4,8),.24,2);for(let i=0;i<7;i++)w.put('motor',-4.8+i*1.6,0,Math.PI/2,1,CK[i],.32);w.box('cncMerah',0,.3,-3.6,.14,2.2,.14,{mark:0});w.box('cncMerah',0,2.2,-3.6,3,.8,.12,{mark:0});teksMuat(w,'tanda','PENGHANTARAN',0,2.46,-3.53,.32,2.6,.03)});
  w.at(0,33.5,0,()=>B.parkir(w,72,36,{seed:77,y:.26,pokok:0}));for(const x of[-34.5,34.5])for(const z of[21,33,45])w.put('pokok',x+(x<0?-3:3),z,z,.7);
  // tiang tanda tinggi dua muka di laman hadapan
  w.at(0,55.6,0,()=>{w.prism('granit',rrect(9,2.6,1,4),.3,.8,{mark:0});for(const x of[-3.4,3.4])w.box('cncMerah',x,.8,0,.5,8.2,.5,{mark:0});w.box('cncMerah',0,5.9,0,10.6,3.1,.5,{mark:0});w.box('cncJingga',0,4.6,0,7.4,1.05,.44,{mark:0});for(const f of[0,1])w.at(0,0,f*Math.PI,()=>{w.box('tanda',0,6.15,.24,10,2.55,.12,{mark:0});logoMuat(w,'cnc',0,7.42,.31,9.1,2.1,0,LG);teksMuat(w,'tanda','PANDU LALU',0,4.86,.24,.6,6.4,.05)});for(let i=0;i<12;i++)for(const z of[-1.9,1.9])w.put(i%2?'bunga':'renek',-14+i*2.5,z,i,.9,null,.3)});
  for(let i=0;i<4;i++)w.put('lampuTaman',-16+i*13,12.2,0,1,null,.4);B.orang(w,9,26,3,881,.32)}
