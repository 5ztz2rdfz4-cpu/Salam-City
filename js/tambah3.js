// Kemudahan tambahan kumpulan ketiga: balai polis dan bomba bandar timur, taska, pos, kebun komuniti, kolam takungan banjir, astaka tasik dan bonggol jalan.
// Setiap fungsi dilukis pada asal tempatan sendiri: hadapan ke +z.
import {rect,rrect,ell,smooth,inset,rng} from './kit.js';
import * as B from './bangunan.js';
import {teksMuat} from './tanda.js';
import {pagarJaring,blok,papanNama,geladak} from './tambah.js';
const g=(p,x,z)=>p.map(q=>[q[0]+x,q[1]+z]);
const bx=(w,m,x,y,z,W,H,D,o)=>w.box(m,x,y,z,W,H,D,{mark:0,...o}),fl=(w,m,x,z,W,D,y,mk=0)=>w.flat(m,g(rect(W,D),x,z),y,mk);
const huruf=(w,m,t,x,y,z,H,W,ry=0)=>w.at(x,z,ry,()=>teksMuat(w,m,t,0,y,0,H,W,.1));
const baris=(w,x0,z0,x1,z1,st=10,k='pokok',s=.9)=>{const n=Math.max(1,Math.round(Math.hypot(x1-x0,z1-z0)/st));for(let i=0;i<=n;i++)w.tree(x0+(x1-x0)*i/n,z0+(z1-z0)*i/n,k,s)};
const tiang=(w,x,z,L)=>L.forEach((m,i)=>{const X=x+i*4;w.cyl('putih',X,.25,z,.11,.06,10,6);w.surf(m,(u,v)=>[X+.1+u*3.2,8.2+v*1.6,z+Math.sin(u*6)*u*.2],6,1,{back:null,uv:(u,v)=>[u,v]})});

// balai polis dan bomba bersebelahan, satu halaman, 104 x 64
export function balaiTimur(w){fl(w,'konkrit',0,0,104,64,.2,1);
  // polis di kiri
  w.at(-27,-14,0,()=>blok(w,{W:42,D:20,h:11.6,mat:'pejabat',m:'biruPolis',nama:'BALAI POLIS',sub:'SALAM CITY TIMUR',aksen:'biruPDRM'}));
  bx(w,'lampuBiru',-46.5,.2,-2.4,.5,3.4,.5);
  // bomba di kanan: empat pintu gulung dan menara latihan
  w.at(24,-13,0,()=>{bx(w,'dinding',0,.2,0,46,8.4,20,{cap:'kelabu',mark:2});bx(w,'merah',0,6.4,10.2,46.4,2.6,.5);bx(w,'kelabu',0,8.6,0,47,.6,21,{under:'putih'});bx(w,'solar',-6,9.3,-2,26,.1,12);huruf(w,'tanda','BALAI BOMBA DAN PENYELAMAT',0,7.1,10.5,1.2,40);
    for(let i=0;i<4;i++){const x=-16.5+i*11,buka=i===1||i===2;bx(w,'kelabu',x,.25,9.95,8.8,5.7,.3);bx(w,buka?'hitam':'merah',x,.25,10.05,7.8,5.1,.2);if(!buka)for(let k=1;k<7;k++)bx(w,'putih',x,.25+k*.7,10.18,7.6,.06,.05)}
    bx(w,'dinding',29,.2,-3,6,17,6,{cap:'merah',mark:2});for(let k=0;k<4;k++)bx(w,'hitam',29,2.4+k*3.8,.05,2.2,2,.12);bx(w,'merah',29,14.6,0,6.3,1.1,.2)});
  w.put('bomba',18.5,4,Math.PI/2*-1,1,null,.24);w.put('bombaTangga',29.5,6,-Math.PI/2,1,null,.24);w.put('ambulan',42,9,-Math.PI/2,1,null,.24);
  for(let i=0;i<5;i++)w.put(i%2?'polisSuv':'polis',-46+i*5,8,Math.PI/2,1,null,.24);for(let i=0;i<3;i++)w.put('motorPolis',-18+i*2,8,Math.PI/2,1,null,.24);
  for(let i=0;i<6;i++)fl(w,'garis',-48.5+i*5,8,.12,5.4,.225);for(let i=0;i<4;i++)fl(w,'garisKuning',7.5+i*11+5.5-5.5,5,.16,12,.225);
  for(let i=0;i<5;i++)w.put('anggota',-34+i*3,1.4+(i%2),Math.PI/2+i,1,[.035,.05,.12],.24);for(let i=0;i<4;i++)w.put('anggotaBomba',8+i*3,1,Math.PI/2+i,1,null,.24);
  tiang(w,-8,24,['bendera','benderaN9','benderaCity']);w.at(-30,28,0,()=>papanNama(w,'POLIS  |  BOMBA','KECEMASAN 999','biruPolis',18));
  baris(w,-49,30,-42,30,6,'palma',.8);baris(w,10,30,49,30,9,'palma',.85);w.mark(rect(104,64),2)}

// taska: dua blok ceria berbumbung lengkung, laman permainan berpagar
export function taska(w){const P=rect(60,46);w.flat('rumput',P,.14,1);fl(w,'turap',0,17,60,11,.2,2);pagarJaring(w,P,[[0,23,7]],1.5);
  const K=['kuning','teal','oren','cityHijauCerah'];
  for(let i=0;i<4;i++){const x=-20.5+i*13.7;w.at(x,-8,0,()=>{bx(w,'dinding',0,.2,0,12.4,3.9,15,{mark:2});bx(w,K[i],0,.2,7.55,12.4,1,.16);bx(w,'kacaTeal',-2.6,1.5,7.62,5,1.8,.12);bx(w,K[i],3.6,.2,7.62,1.8,2.8,.12);
    w.surf(K[i],(u,v)=>[(u-.5)*13.6,4.05+2.1*Math.sin(u*Math.PI),(v-.5)*19],14,2,{back:'putih',thick:.22});for(const s of[-1,1])w.surf('kacaLobi',(u,v)=>[(u-.5)*12.4,4+v*1.98*Math.sin(u*Math.PI),s*7.4],12,1,{back:'kacaLobi'});huruf(w,'tanda',['A','B','C','D'][i],3.6,3.3,7.7,.6,2)})}
  w.at(0,9,0,()=>{bx(w,'putih',0,4.6,-.4,30,.35,3.2,{under:'kayu'});for(const s of[-1,0,1])bx(w,'kayu',s*14,.2,.8,.3,4.4,.3);bx(w,'navy',0,4.95,1.05,28.6,1.75,.3);huruf(w,'tanda','TASKA SALAM CERIA',0,5.2,1.3,1.2,26)});
  w.put('tamanMain',-17,15.4,0,.62,null,.22);fl(w,'getah',18,16,18,8.4,.215);fl(w,'getahTrek',18,16,5,3,.22);for(let i=0;i<6;i++)w.put('orang',12+i*2.2,14+(i*7%4),i*1.3,.62,[[.9,.3,.3],[.95,.8,.2],[.2,.6,.8]][i%3],.22);for(let i=0;i<4;i++)w.put(i%2?'orangTudung':'orang',-5+i*3,14.5,i,1,[.5,.6,.75],.22);
  baris(w,-27,-20,27,-20,9,'pokok',.7);for(let i=0;i<18;i++)w.put('bunga',-28+i*3.3,21.4,i,1,null,.2)}

// pejabat pos: kaunter, mesin 24 jam, kenderaan penghantaran
export function pos(w){fl(w,'konkrit',0,0,46,56,.2,1);w.at(0,-13,0,()=>blok(w,{W:36,D:18,h:7.6,mat:'pejabat',m:'merah',nama:'POS SALAM CITY',sub:'PEJABAT POS TIMUR',aksen:'kuning'}));
  w.at(14.5,1.2,0,()=>{bx(w,'kacaLobi',0,.2,-1.4,8,3,3,{cap:'merah'});huruf(w,'tanda','24 JAM',0,2.5,.15,.6,6);for(let i=0;i<3;i++)w.put('mesinTiket',-2.4+i*2.4,-1.2,-Math.PI/2,1,null,.24)});
  for(const x of[-13,-11.4]){w.cyl('merah',x,.2,1.2,.42,.42,1.45,14);w.dome('merah',x,1.65,1.2,.44,.2,14,3);bx(w,'hitam',x,1.35,1.62,.5,.07,.05)}
  for(let i=0;i<4;i++)w.put(i<2?'suv':'sedan',-15+i*7,14,Math.PI/2,1,i<2?[.8,.06,.06]:[.92,.92,.9],.24);for(let i=0;i<5;i++)w.put('motor',12+i*1.6,8.5,Math.PI/2,1,[.8,.06,.06],.24);for(let i=0;i<7;i++)fl(w,'garis',-18.5+i*7,14,.12,5.4,.225);
  B.orang(w,9,24,5,3301,.24);baris(w,-20,25,20,25,10,'palma',.8);w.mark(rect(46,56),2)}

// kebun komuniti: petak tanaman bertinggi, rumah semai, tangki air hujan dan pondok
export function kebun(w){const P=rect(104,112),r=rng(881);w.flat('rumput',P,.12,1);pagarJaring(w,P,[[0,56,8]],1.6);
  const lp=smooth([[0,56],[0,30],[0,0],[0,-34]],6);w.ribbon('turap',lp,4,.2,{mu:1,mark:1});for(const z of[24,-6,-34])w.ribbon('turap',[[-44,z],[0,z],[44,z]],2.6,.205,{mu:1,mark:1});
  const T=[[.35,.7,.2],[.6,.8,.3],[.2,.5,.16],[.75,.55,.2],[.5,.7,.5]];
  for(const z of[33,15,3,-15,-25])for(const s of[-1,1])for(let i=0;i<4;i++){const x=s*(8+i*10);bx(w,'kayu',x,.12,z,7.6,.62,3.4,{cap:'batang',mark:2});const c=T[(i+(z>0?1:3)+(s>0?2:0))%5];for(let a=0;a<8;a++)for(let b=0;b<3;b++)w.put('renek',x-3.2+a*.9,z-1+b,r()*6,.62+r()*.34,c,.72)}
  // rumah semai dan stor
  w.at(-30,-45,0,()=>{w.surf('kacaJernih',(u,v)=>[(u-.5)*26,.2+4.4*Math.sin(v*Math.PI),-Math.cos(v*Math.PI)*4.4],6,14,{back:'kacaJernih'});for(let i=0;i<=6;i++){let p=null;for(let k=0;k<=10;k++){const a=k/10*Math.PI,q=[-13+i*4.33,.2+4.42*Math.sin(a),-Math.cos(a)*4.42];if(p)w.beam('putih',p,q,.1);p=q}}for(const z of[-2,0,2])bx(w,'kayu',0,.2,z,23,.8,1);for(let i=0;i<30;i++)w.put('renek',-11+i%15*1.6,i>14?-2:2,i,.4,T[i%5],1)});
  w.at(26,-46,0,()=>{bx(w,'kayu',0,.2,0,16,3.4,8,{mark:2});w.gable('gentingHijau','kayu',0,3.6,0,16,8,2);huruf(w,'tanda','STOR & KOMPOS',0,2.6,4.1,.6,10)});for(const x of[38,43]){w.cyl('hijau',x,.2,-46,2,2,4.2,18);w.dome('hijau',x,4.4,-46,2,.6,18,3)}
  w.at(0,-44,0,()=>B.wakaf(w));w.at(0,53,0,()=>{for(const s of[-1,1])bx(w,'kayu',s*4.4,.2,0,.5,4.6,.5);bx(w,'cityHijau',0,3.7,0,10.4,1.5,.4,{under:true});for(const s of[0,1])w.at(0,0,s*Math.PI,()=>teksMuat(w,'tanda','KEBUN KOMUNITI',0,4.1,.22,.75,9.4,.05))});
  B.orang(w,14,80,60,3302,.2);baris(w,-49,-52,-49,50,12,'pokok',.8);baris(w,49,-52,49,50,12,'pokok',.8)}

// kolam takungan banjir jadi taman; dilukis pada koordinat dunia, di antara tasik dan jalan tebing timur
export function kolamBanjir(w){const k=smooth([[619,884],[637,890],[646,940],[652,1010],[653,1080],[648,1128],[634,1136],[623,1110],[618,1040],[610,960],[606,905]],9,true).slice(0,-1);
  w.ribbon('batuAlam',[...k,k[0]],3.4,.2,{closed:1,mu:1,mark:2});w.flat('air',k,.16,3);const L1=inset(k,-7);w.ribbon('laluan',[...L1,L1[0]],2.4,.215,{closed:1,mu:1,mark:1});
  // pintu air, rumah pam dan tolok paras
  w.at(613,1008,-Math.PI/2+.12,()=>{bx(w,'konkrit',0,.1,0,13,1.5,3.4,{mark:2});for(const x of[-4,0,4]){bx(w,'keluli',x,1.6,0,.3,3.2,.3);bx(w,'cityHijau',x+2,.3,1.8,3,2.2,.2)}bx(w,'keluli',0,4.7,0,9,.3,.5);for(const s of[-1,1])w.beam('keluli',[-6.4,2.6,s*1.6],[6.4,2.6,s*1.6],.07);huruf(w,'tanda','PINTU AIR',0,1.05,1.95,.5,6)});
  w.at(628,1156,0,()=>{bx(w,'bata',0,.2,0,11,4.2,7,{cap:'solar',mark:2});bx(w,'biruAPM',0,4.4,0,12,.4,8,{under:'putih'});bx(w,'hitam',2,.2,3.55,2.6,3,.1);huruf(w,'tanda','RUMAH PAM BANJIR',-.4,3.6,3.6,.55,9.6)});
  for(const[x,z]of[[636,944],[638,1076]]){w.cyl('putih',x,-.6,z,.22,.22,4,8);for(let i=0;i<4;i++)w.cyl(['hijau','kuning','oren','merah'][i],x,.5+i*.7,z,.24,.24,.35,8)}
  for(let i=0;i<4;i++)w.put('jetBesar',[626,634,632,640][i],[930,990,1050,1106][i],i,3.4,null,.2);
  const r=rng(902);for(let i=0;i<64;i++){const p=k[Math.floor(i/64*k.length)],c=[630,1010],d=Math.hypot(p[0]-c[0],p[1]-c[1]),f=1+(2.6+r())/d;w.put(i%3?'renek':'bunga',c[0]+(p[0]-c[0])*f,c[1]+(p[1]-c[1])*f,i,1.1,null,.12)}
  for(let i=0;i<L1.length;i+=5){const p=L1[i];if(p[0]<645)w.lamp(p[0]-(p[0]<628?2:-2),p[1],i,'lampuTaman')}for(const z of[920,980,1040,1096])w.put('bangku',604+(z-920)*.06,z,Math.PI/2,1,null,.2);
  w.at(622,872,0,()=>{bx(w,'granit',0,.1,0,11,.5,1.4,{mark:2});bx(w,'cityHijau',0,.6,0,10,1.9,.5);for(const s of[0,1])w.at(0,0,s*Math.PI,()=>{teksMuat(w,'tanda','TAMAN TAKUNGAN BANJIR',0,1.5,.27,.6,9.2,.05);teksMuat(w,'tanda','KEDALAMAN 4 M  |  JANGAN BERENANG',0,.95,.27,.3,8,.04)})})}

// astaka tepi tasik: sembilan tingkat tempat duduk menghadap air, bumbung layar, pusat sukan air dan jeti pelancaran
export function astakaTasik(w){const W=76;fl(w,'turap',0,-1,W+22,30,.2,2);
  for(let k=0;k<9;k++)bx(w,'konkrit',0,.2,3-k*1.25,W,.55+k*.52,1.25,{mark:2});for(let k=0;k<9;k++)for(let s=0;s<4;s++)bx(w,['teal','putih','cityHijau','teal'][s],-W/2+9.5+s*19,.75+k*.52,2.9-k*1.25,17.4,.34,.55);
  for(let s=0;s<5;s++)for(let k=0;k<9;k++)bx(w,'garisKuning',-W/2+s*19,.76+k*.52,3.55-k*1.25,1.3,.05,.14);bx(w,'dinding',0,.2,-9.2,W,7.4,1);
  // bumbung layar: lima bentang, tepi depan lebih tinggi
  for(let i=0;i<5;i++){const x0=-W/2-1+i*(W+2)/5,L=(W+2)/5;w.surf('membran',(u,v)=>{const s=Math.sin(u*Math.PI);return[x0+u*L,8.6+v*4.2-s*1.5+v*v*.6,-10.6+v*17.5]},8,8,{back:'membran',thick:.12})}
  for(let i=0;i<=5;i++){const x=-W/2-1+i*(W+2)/5;w.cyl('putih',x,.2,-10,.36,.26,12.6,10);w.beam('putih',[x,12.6,-10],[x,13.3,6.9],.26);w.beam('keluli',[x,12.6,-10],[x,.3,-15],.09)}
  bx(w,'cityHijau',0,5.1,-9.85,38,2.3,.4);huruf(w,'tanda','ASTAKA TASIK SALAM',0,5.7,-10.1,1.25,35,Math.PI);
  // penonton
  const r=rng(931),C=[[.9,.9,.88],[.2,.25,.4],[.6,.2,.25],[.3,.45,.4],[.75,.65,.5],[.85,.6,.3]];for(let i=0;i<330;i++){const k=Math.floor(r()*9),x=(r()-.5)*(W-4);if(Math.abs(((x+W/2)%19)-0)<1)continue;w.put(r()<.4?'orangTudung':'orang',x,2.9-k*1.25,-Math.PI/2+(r()-.5)*.7,.9,C[r()*6|0],.42+k*.52)}
  // menara hakim dan pusat sukan air
  w.at(-46,6,0,()=>{for(const a of[-1,1])for(const b of[-1,1])bx(w,'putih',a*1.6,.2,b*1.6,.24,5.4,.24);bx(w,'putih',0,5.4,0,4.4,.25,4.4,{under:'kayu'});bx(w,'kacaLobi',0,5.6,0,3.8,2.3,3.8,{cap:'cityHijau'});huruf(w,'tanda','HAKIM',0,4.7,2.3,.55,3.6)});
  w.at(46,-3,0,()=>{bx(w,'kacaLobi',0,.2,0,12,3.4,9,{cap:'kayu',mark:2});bx(w,'teal',0,3.6,0,14,.5,11,{under:'kayu'});huruf(w,'tanda','PUSAT SUKAN AIR',0,4.25,5.4,.85,12.6);huruf(w,'tanda','JET SKI  |  KAYAK  |  BOT',0,3.05,4.6,.42,10);for(let i=0;i<4;i++)w.put('payung',-5+i*3.6,8,i,1,null,.24)});
  // jeti pelancaran, dua lengan apung, jet ski dan bot bersandar
  const Y=1.05;geladak(w,20,9,24,48,Y,{pagar:[[20.2,11,20.2,30],[23.8,11,23.8,30]]});geladak(w,4,36,20,38.4,Y-.15);geladak(w,24,36,40,38.4,Y-.15);geladak(w,4,45.6,40,48,Y-.15);
  for(let i=0;i<5;i++){w.put('jetski',6+i*3.1,41.6,Math.PI/2,1,[[.9,.1,.1],[.1,.3,.8],[.95,.75,.1]][i%3],.12)}for(let i=0;i<2;i++)w.put('bot',28+i*7,42,Math.PI/2,.9,null,.1);for(const z of[14,24,34,44])w.lamp(23.4,z,0,'lampuTaman');
  B.orang(w,10,3,30,3303,Y);w.at(0,8,0,()=>B.orang(w,26,80,6,3304,.24));for(let i=0;i<7;i++){const x=-36+i*12;w.cyl('putih',x,.2,11.4,.09,.05,7,6);w.surf(['bendera','benderaN9','benderaCity'][i%3],(u,v)=>[x+.08+u*2.5,5.6+v*1.25,11.4+Math.sin(u*6)*u*.18],6,1,{back:null,uv:(u,v)=>[u,v]})}
  baris(w,-46,-17,46,-17,11,'pokok',.85)}

// bonggol jalan bercat kuning-hitam, merentang jalan. x tempatan = lebar jalan, z = arah jalan
export const BONGGOL=1.9;// separuh panjang
export function bonggol(w,W,y=.3,h=.085){const n=Math.max(4,Math.round(W/.9)),d=W/n;for(let i=0;i<n;i++){const x0=-W/2+i*d;w.surf(i%2?'garisKuning':'hitam',(u,v)=>[x0+u*d,y+.012+h*Math.sin(v*Math.PI)**.8,(v-.5)*2*BONGGOL],1,8,{front:null})}
  for(const s of[-1,1])for(let k=0;k<3;k++)fl(w,'garisKuning',0,s*(BONGGOL+3+k*1.1),W,.32,y+.03)}
export function papanBonggol(w){w.cyl('keluli',0,.1,0,.05,.05,2.7,6);w.at(0,.06,0,()=>{const q=(m,r,z)=>w.quad(m,[0,2.55-r,z],[r,2.55,z],[0,2.55+r,z],[-r,2.55,z]);q('hitam',.52,0);q('garisKuning',.46,.012);bx(w,'hitam',0,2.42,.016,.44,.1,.01);bx(w,'hitam',0,2.5,.016,.24,.08,.01)})}
