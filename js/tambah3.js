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

// pusat falak: hadapan (+z) ke jalan, pelantar cerapan anak bulan (-z) menghadap ufuk barat di seberang tasik
const teleskop=(w,x,y,z,ry,s=1)=>w.at(x,z,ry,()=>{for(let i=0;i<3;i++){const a=i/3*Math.PI*2;w.beam('hitam',[0,y+1.15*s,0],[Math.cos(a)*.5*s,y,Math.sin(a)*.5*s],.05*s)}w.beam('putih',[0,y+1.05*s,-.35*s],[0,y+1.55*s,.75*s],.2*s);w.beam('hitam',[0,y+1.53*s,.72*s],[0,y+1.62*s,.92*s],.24*s)});
// kubah balai cerap: cengkerang berputar dengan bukaan, teleskop besar di dalam
const kubahCerap=(w,x,z,y,R,arah)=>w.at(x,z,arah,()=>{const sl=.27;w.cyl('batuKelabu',0,y-.5,0,R+.35,R+.35,.7,40);
  w.surf('logamPutih',(u,v)=>{const a=Math.PI/2+sl+u*(Math.PI*2-2*sl),b=v*Math.PI/2;return[Math.cos(a)*R*Math.cos(b),y+R*Math.sin(b),Math.sin(a)*R*Math.cos(b)]},44,14,{back:'kelabu'});
  for(const s of[-1,1]){let p=null;for(let i=0;i<=12;i++){const b=i/12*Math.PI/2,a=Math.PI/2+s*sl,q=[Math.cos(a)*R*1.01*Math.cos(b),y+R*1.01*Math.sin(b),Math.sin(a)*R*1.01*Math.cos(b)];if(p)w.beam('emas',p,q,R*.035);p=q}}
  w.cyl('hitam',0,y-.4,0,R*.16,R*.1,R*.42,14);w.beam('putih',[0,y+R*.12,-R*.32],[0,y+R*.62,R*.66],R*.24);w.beam('airNavy',[0,y+R*.58,R*.58],[0,y+R*.67,R*.76],R*.28)});
export function pusatFalak(w){fl(w,'turap',0,0,78,54,.2,1);
  // dewan utama: galeri, pejabat hisab dan kuliah
  bx(w,'kacaLobi',0,.2,2,46,6.4,18,{mark:2});bx(w,'putih',0,6.6,2,49,.8,21,{cap:'rumput',under:'kayu'});for(let i=0;i<=11;i++)bx(w,'emas',-23+i*4.18,.2,11.2,.22,6.4,.5);
  bx(w,'airNavy',0,3.9,11.9,30,2.5,.4);huruf(w,'tandaEmas','PUSAT FALAK SALAM',0,4.75,12.2,1.25,27);huruf(w,'tanda','ANAK BULAN  |  WAKTU SOLAT  |  ARAH KIBLAT',0,4.12,12.2,.42,26);
  // menara cerap: kubah besar di kiri, kubah kecil di kanan
  w.cyl('dinding',-22,.2,-3,8.6,8.2,12.2,40,{cap:'batuKelabu'});for(let i=0;i<20;i++){const a=i/20*Math.PI*2;bx(w,'cityHijau',-22+Math.cos(a)*8.5,1.2,-3+Math.sin(a)*8.5,.35,10,.35)}w.mark(g(ell(9,9,20),-22,-3),2);kubahCerap(w,-22,-3,12.8,7.8,Math.PI*.93);
  w.cyl('dinding',24,.2,-1,5.2,5,9.2,32,{cap:'batuKelabu'});w.mark(g(ell(5.5,5.5,16),24,-1),2);kubahCerap(w,24,-1,9.8,4.6,-Math.PI*.9);
  // pelantar anak bulan, 4.6 m, dengan tangga di dua hujung dan barisan teleskop
  const Y=4.6,L=[];for(let i=0;i<=18;i++){const a=Math.PI+i/18*Math.PI;L.push([Math.cos(a)*20+1,-13+Math.sin(a)*11])}w.prism('dinding',[...L,[21,-7.2],[-13,-7.2]],.2,Y,{cap:'kayu',mark:2});
  for(let i=0;i<L.length-1;i++){const a=L[i],b=L[i+1];for(const h of[.55,1.1])w.beam('keluli',[a[0],Y+h,a[1]],[b[0],Y+h,b[1]],.06);w.beam('keluli',[a[0],Y,a[1]],[a[0],Y+1.12,a[1]],.07)}
  for(let i=2;i<17;i+=2){const p=L[i];teleskop(w,1+(p[0]-1)*.86,Y,-13+(p[1]+13)*.8,Math.atan2((p[0]-1)*.35,-20),1.15);w.put(i%4?'orang':'orangTudung',1+(p[0]-1)*.78,-13+(p[1]+13)*.62,Math.PI/2,1,[[.92,.92,.9],[.16,.25,.4],[.3,.5,.42]][i%3],Y)}
  for(let i=0;i<14;i++)bx(w,'granit',25.2,.2,-20+i*.8,3.4,.314*(i+1),.8);bx(w,'dinding',22.3,.2,-8.6,2.6,Y-.2,2.8,{cap:'kayu'});
  huruf(w,'tandaEmas','PELANTAR CERAPAN ANAK BULAN',1,2.3,-24.15,.5,10.5,Math.PI);
  // arah sebenar: utara dan kiblat (azimut 292.5 darjah dari Labu) ditukar ke koordinat tempatan
  const e=w.M.elements,arah=az=>{const a=az*Math.PI/180,x=Math.sin(a),z=-Math.cos(a);return[e[0]*x+e[2]*z,e[8]*x+e[10]*z]},U=arah(0),K=arah(292.5);
  // jam matahari dekat khatulistiwa: batang hampir mendatar ke utara, bayang jatuh pada garisan jam yang selari
  w.cyl('granit',-27,.2,18.5,5.4,5.4,.35,40,{cap:'marmar'});{const T=(o,t,y)=>[-27-U[1]*o+U[0]*t,y,18.5+U[0]*o+U[1]*t];for(let k=-4;k<=4;k++){const o=1.7*Math.tan(k*Math.PI/12);w.beam(k?'hitam':'emas',T(o,-3.2,.57),T(o,3.2,.57),k?.09:.16,.04)}w.beam('emas',T(0,-3.4,2.1),T(0,3.4,2.42),.16);for(const t of[-3.4,3.4])w.beam('emas',T(0,t,.5),T(0,t,t<0?2.1:2.42),.14)}
  // penunjuk kiblat dan glob
  w.cyl('granit',27,.2,18.5,4.6,4.6,.35,40,{cap:'airNavy'});{const q=(t,o)=>[27+K[0]*t-K[1]*o,18.5+K[1]*t+K[0]*o];w.flat('emas',[q(-3.4,-.28),q(1.6,-.28),q(1.6,-1.1),q(3.9,0),q(1.6,1.1),q(1.6,.28),q(-3.4,.28)],.58);w.at(27+K[0]*-4.2,18.5+K[1]*-4.2,Math.atan2(-K[0],-K[1]),()=>{bx(w,'airNavy',0,.2,1.2,4.6,1.5,.3);teksMuat(w,'tandaEmas','ARAH KIBLAT',0,.95,1.37,.55,4.1,.05)})}w.cyl('batuKelabu',14.5,.2,19.5,.5,.35,1.4,14);w.dome('kacaLobi',14.5,2.7,19.5,1.4,1.4,20,8);w.dome('kacaLobi',14.5,2.7,19.5,1.4,-1.4,20,8);for(const[a,b]of[[1,0],[0,1]]){let p=null;for(let i=0;i<=20;i++){const t=i/20*Math.PI*2,q=[14.5+Math.cos(t)*1.75*a,2.7+Math.sin(t)*1.75,19.5+Math.cos(t)*1.75*b];if(p)w.beam('emas',p,q,.07);p=q}}
  w.at(-13,24.6,0,()=>papanNama(w,'PUSAT FALAK SALAM','','airNavy',17));for(let i=0;i<4;i++)w.put('bangku',-8+i*5.2,16.2,0,1,null,.2);
  for(const x of[-37,37])baris(w,x,-22,x,22,11,'palma',.9);for(const x of[-33,-12,12,33])w.lamp(x,25,0,'lampuTaman');B.orang(w,22,60,12,4417,.2)}

// ---------- pusat ternakan moden, 880 x 156, jalan tengah di x=0; hadapan (+z) ke jalan lingkaran
const TAU=Math.PI*2,elip=(w,m,x,y,z,a,b,c,n=9,k=5)=>w.surf(m,(u,v)=>{const t=u*TAU,f=(v-.5)*Math.PI;return[x+a*Math.cos(f)*Math.cos(t),y+b*Math.sin(f),z-c*Math.cos(f)*Math.sin(t)]},n,k,{back:null,front:m});
export function templatTernak(w){
  // bahan 'baju' menerima warna salinan, jadi satu acuan memberi semua warna baka. Badan, leher dan kepala ialah satu permukaan licin: setiap stesen [x, y, separuh tinggi, separuh lebar]
  const B='baju',tubuh=(S,n=10,z0=0,m=B)=>{const N=S.length-1,C=S.map((p,i)=>{const a=S[Math.max(0,i-1)],b=S[Math.min(N,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1;return[p,-dy/L,dx/L]}),sg=(v,e)=>Math.sign(v)*Math.abs(v)**e;w.surf(m,(u,v)=>{const[p,nx,ny]=C[Math.round(u*N)],a=v*TAU,q=sg(Math.sin(a),.86)*p[2],r=sg(Math.cos(a),.86)*p[3];return[p[0]+nx*q,p[1]+ny*q,z0+r]},N,n,{back:null,front:m})};
  const kaki=(x,z,h,r,d)=>{tubuh([[x-d*.3,h*1.45,r*2.1,r*1.3],[x,h*.95,r*1.55,r*1.15],[x+d,h*.56,r*.95,r*.85],[x+d*.4,h*.3,r*.72,r*.7],[x,h*.1,r*.9,r*.85]],7,z);w.cyl('hitam',x+r*.15,0,z,r*1.15,r*.95,h*.13,7,{cap:null})};
  const lembu=(n,bawah)=>w.template(n,()=>{for(const s of[-1,1]){kaki(-.74,s*.22,.66,.085,-.06);kaki(.56,s*.21,.66,.08,.02)}
    tubuh([[-1.04,1.2,.03,.03],[-1,1.13,.24,.2],[-.8,1.08,.36,.33],[-.35,1,.41,.39],[.15,1.01,.41,.37],[.52,1.08,.4,.3],[.78,1.13,.31,.21],...(bawah?[[1,1,.23,.15],[1.14,.8,.19,.135],[1.23,.64,.185,.15],[1.34,.47,.15,.125],[1.46,.31,.11,.1],[1.52,.23,.05,.06]]:[[.98,1.27,.24,.155],[1.13,1.43,.195,.14],[1.27,1.48,.185,.15],[1.43,1.42,.15,.125],[1.6,1.33,.11,.1],[1.66,1.3,.05,.06]])],12);
    const K=bawah?[1.19,.75]:[1.18,1.56],h=bawah?[.09,.1]:[-.03,.13];elip(w,'kulit',bawah?1.49:1.62,bawah?.27:1.32,0,.07,.075,.09,8,5);
    for(const s of[-1,1]){elip(w,B,K[0],K[1]+.03,s*.22,.045,.06,.12,6,4);w.tube('hitam',[[K[0]+h[0]*.4,K[1]+.09,s*.08],[K[0]+h[0],K[1]+h[1]+.06,s*.19],[K[0]+h[0]+.08,K[1]+h[1]+.15,s*.2]],.026);elip(w,'hitam',K[0]+.14,K[1]-(bawah?.12:.02),s*.135,.028,.028,.02,5,4)}
    elip(w,'kulit',-.42,.6,0,.18,.1,.15);w.tube(B,[[-1.02,1.24,0],[-1.12,.98,0],[-1.1,.62,0]],.028);elip(w,'hitam',-1.1,.52,0,.045,.11,.045,6,4)});
  lembu('lembu',1);lembu('lembuTegak',0);
  w.template('kambing',()=>{for(const s of[-1,1]){kaki(-.31,s*.1,.36,.042,-.03);kaki(.25,s*.1,.36,.04,.01)}
    tubuh([[-.47,.62,.02,.02],[-.45,.58,.12,.09],[-.34,.55,.175,.15],[-.08,.52,.19,.18],[.16,.54,.185,.165],[.3,.6,.17,.12],[.41,.74,.115,.08],[.49,.88,.09,.065],[.57,.95,.085,.075],[.66,.92,.07,.06],[.76,.86,.045,.042],[.79,.84,.02,.025]],10);w.beam(B,[.68,.86,0],[.66,.74,0],.04);
    for(const s of[-1,1]){elip(w,B,.53,.95,s*.12,.035,.028,.075,6,4);w.tube('hitam',[[.54,1.01,s*.035],[.48,1.13,s*.05],[.38,1.14,s*.075]],.016);elip(w,'hitam',.62,.96,s*.064,.014,.014,.01,5,4)}w.beam(B,[-.45,.64,0],[-.54,.76,0],.05)});
  w.template('ayam',()=>{elip(w,B,0,.23,0,.17,.12,.105,8,5);w.beam(B,[.09,.28,0],[.15,.41,0],.085);elip(w,B,.16,.42,0,.055,.05,.045,6,4);w.beam(B,[-.12,.26,0],[-.27,.4,0],.09,.13);w.box('merah',.16,.45,0,.09,.06,.02,{cap:null,mark:0});w.box('kuning',.23,.4,0,.06,.03,.03,{cap:null,mark:0});for(const z of[-1,1])w.box('kuning',0,0,z*.05,.02,.13,.02,{cap:null,mark:0})})}
const pagarRagut=(w,x,z,W,D,gx=0)=>{const P=rect(W,D).map(p=>[p[0]+x,p[1]+z]);for(let i=0;i<4;i++){const a=P[i],b=P[(i+1)%4],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.round(L/5);for(let k=0;k<n;k++)bx(w,'kayu',a[0]+(b[0]-a[0])*k/n,.1,a[1]+(b[1]-a[1])*k/n,.16,1.4,.16);for(const h of[.55,.95,1.35])w.beam('kayu',[a[0],h,a[1]],[b[0],h,b[1]],.09,.05)}};
const silo=(w,x,z,h=8)=>w.at(x,z,0,()=>{for(let i=0;i<4;i++){const a=i/4*TAU+.78;w.beam('keluli',[Math.cos(a)*1.3,.2,Math.sin(a)*1.3],[Math.cos(a)*1.3,2.6,Math.sin(a)*1.3],.14)}w.cyl('logamPutih',0,1,0,.25,1.6,1.7,16,{cap:null});w.cyl('logamPutih',0,2.7,0,1.6,1.6,h-3.6,18);w.cyl('logamPutih',0,h-.9,0,1.65,.3,.9,18)});
// kandang terbuka: tiang, bumbung dua air bersolar, palung makan di tengah
const kandang=(w,x,z,L,D,h,nama,m,naik=0)=>w.at(x,z,0,()=>{fl(w,'konkrit',0,0,L+4,D+4,.2,2);if(naik)w.box('kayu',0,.25+naik-.2,0,L,.2,D,{under:'kayu',mark:0});const y=.2+naik,n=Math.round(L/8);
  for(let i=0;i<=n;i++)for(const s of[-1,1])bx(w,'putih',-L/2+i*L/n,.2,s*D/2,.28,h+naik,.28);for(const s of[-1,1])for(const q of[.5,.95,1.35])w.beam('keluli',[-L/2,y+q,s*D/2],[L/2,y+q,s*D/2],.08);
  for(const s of[-1,1])w.quad('solar',...(s>0?[[-L/2-1,y+h-.3,D/2+1.4],[L/2+1,y+h-.3,D/2+1.4],[L/2+1,y+h+2.6,0],[-L/2-1,y+h+2.6,0]]:[[L/2+1,y+h-.3,-D/2-1.4],[-L/2-1,y+h-.3,-D/2-1.4],[-L/2-1,y+h+2.6,0],[L/2+1,y+h+2.6,0]]));
  w.quad('putih',[-L/2-1,y+h+2.5,0],[L/2+1,y+h+2.5,0],[L/2+1,y+h-.4,D/2+1.4],[-L/2-1,y+h-.4,D/2+1.4]);w.quad('putih',[L/2+1,y+h+2.5,0],[-L/2-1,y+h+2.5,0],[-L/2-1,y+h-.4,-D/2-1.4],[L/2+1,y+h-.4,-D/2-1.4]);
  bx(w,'kelabu',0,y,0,L-3,.5,2.6);bx(w,'semak',0,y+.45,0,L-3.4,.18,2.1);bx(w,m,0,y+h-1.7,D/2+1.55,nama.length*.95+3,1.6,.25);huruf(w,'tanda',nama,0,y+h-1.3,D/2+1.72,.85,nama.length*.95+1)});
export function ternakan(w){const r=rng(9091),H=[[.36,.2,.12],[.16,.13,.12],[.72,.5,.32],[.93,.91,.86],[.5,.28,.16]],G=[[.95,.93,.88],[.45,.3,.2],[.2,.17,.16],[.8,.66,.48]];
  fl(w,'rumput',0,0,880,156,.07,1);
  w.ribbon('turapGelap',[[0,-118],[0,109]],9.4,.21,{mu:1,mark:1});w.ribbon('lokal',[[0,-118],[0,109]],7,.3,{mark:2});for(const s of[-1,1]){w.ribbon('turapGelap',[[s*4,68],[s*424,68]],8.8,.2,{mu:1,mark:1});w.ribbon('lokal',[[s*3.4,68],[s*424,68]],6.6,.29,{mark:2})}
  // pagar luar dan gerbang semburan biosekuriti
  for(const s of[-1,1]){const x0=s*8,x1=s*438;pagarJaring(w,[[Math.min(x0,x1),-76],[Math.max(x0,x1),-76],[Math.max(x0,x1),76],[Math.min(x0,x1),76]],[[x0,68,10]],1.9)}
  w.at(0,86,0,()=>{for(const s of[-1,1])bx(w,'hijau',s*6.2,.2,0,1,6.4,3);bx(w,'hijau',0,6.4,0,13.4,1.7,3,{under:true});huruf(w,'tanda','SEMBURAN BIOSEKURITI',0,6.9,1.6,.7,12.4);for(let i=0;i<5;i++)bx(w,'biruPolis',-4+i*2,6.2,0,.3,.22,2.6,{under:true})});
  w.at(30,87,0,()=>papanNama(w,'PUSAT TERNAKAN SALAM','LEMBU  |  KAMBING  |  AYAM','hijau',30));
  // lembu di timur
  kandang(w,74,-52,112,24,5.2,'KANDANG LEMBU 1','hijau');kandang(w,74,-14,112,24,5.2,'KANDANG LEMBU 2','hijau');
  for(const z of[-52,-14])for(let i=0;i<34;i++){const s=i%2?1:-1;w.put('lembuTegak',22+Math.floor(i/2)*6.4,z+s*(4.6+r()*.8),s>0?Math.PI/2:-Math.PI/2,.95+r()*.12,H[r()*5|0],.2)}
  w.at(74,38,0,()=>blok(w,{W:92,D:26,h:8.6,nama:'PUSAT TENUSU ROBOTIK',mat:'pejabatKrim',m:'hijau'}));for(let i=0;i<4;i++)w.cyl('logamPutih',128+(i%2)*5,.2,30+(i>>1)*6,2,2,6,20);
  pagarRagut(w,284,-8,284,126);for(let i=0;i<78;i++)w.put(i%3?'lembu':'lembuTegak',150+r()*268,-66+r()*116,r()*TAU,.9+r()*.2,H[r()*5|0],.08);for(let i=0;i<16;i++)w.tree(152+r()*264,-64+r()*112,'pokok',.9+r()*.3);for(const x of[190,284,378]){bx(w,'kelabu',x,.1,-4,7,.6,1.5);bx(w,'air',x,.62,-4,6.6,.1,1.1)}
  // kambing: kandang bertingkat berlantai kayu di barat
  kandang(w,-58,-56,84,15,3.8,'KANDANG KAMBING 1','oren',1.5);kandang(w,-58,-26,84,15,3.8,'KANDANG KAMBING 2','oren',1.5);for(const z of[-56,-26])for(let i=0;i<44;i++){const s=i%2?1:-1;w.put('kambing',-98+Math.floor(i/2)*3.7,z+s*(3+r()*2.4),r()*TAU,1,G[r()*4|0],1.7)}
  pagarRagut(w,-160,-8,96,126);for(let i=0;i<72;i++)w.put('kambing',-203+r()*86,-66+r()*116,r()*TAU,.9+r()*.25,G[r()*4|0],.08);for(let i=0;i<7;i++)w.tree(-202+r()*84,-64+r()*112,'pokok',.85+r()*.2);
  w.at(-58,36,0,()=>blok(w,{W:84,D:26,h:8.6,nama:'VETERINAR & KAWALAN',mat:'pejabat',m:'airNavy'}));
  // ayam: reban tertutup berhawa dingin, silo makanan, dan laman ayam kampung
  for(let k=0;k<4;k++)w.at(-276,-58+k*31,0,()=>{const L=104;fl(w,'konkrit',0,0,L+6,20,.2,2);bx(w,'logamPutih',0,.2,0,L,4,15);w.gable('logamPutih','putih',0,4.2,0,L,15,2.6,.6);for(let i=0;i<13;i++)for(const s of[-1,1])bx(w,'hijau',-48+i*8,2.2,s*7.55,5,1,.12);for(let i=0;i<4;i++)w.at(L/2+.1,-5.4+i*3.6,Math.PI/2,()=>{bx(w,'kelabu',0,1,0,2.6,2.6,.3);w.cyl('hitam',0,2.2,.2,1.05,1.05,.05,14)});huruf(w,'tandaEmas','REBAN AYAM '+(k+1),0,3.2,7.7,.75,14);silo(w,-L/2-4,-4);silo(w,-L/2-4,3)});
  pagarRagut(w,-386,-30,84,84);for(let i=0;i<190;i++)w.put('ayam',-425+r()*78,-69+r()*78,r()*TAU,1.2+r()*.5,[[.62,.3,.14],[.95,.93,.88],[.24,.18,.16],[.8,.5,.22]][r()*4|0],.08);for(let i=0;i<5;i++)w.at(-416+i*15,-58,0,()=>{bx(w,'kayu',0,.9,0,5,1.8,3.4);w.gable('genting','kayu',0,2.7,0,5,3.4,1.1,.4);w.beam('kayu',[0,.1,3.6],[0,.95,1.7],.7,.06)});
  // sisa ternakan jadi elektrik: dua kubah biogas dan jana kuasa kecil
  fl(w,'konkrit',-386,36,84,36,.2,2);for(const x of[-408,-380]){w.cyl('konkrit',x,.2,36,11,11,3,36);w.dome('hijau',x,3.2,36,11,6,32,8)}bx(w,'kelabu',-356,.2,36,13,4.2,9,{cap:'solar'});w.cyl('keluli',-352,4.4,33,.3,.3,3.4,10);bx(w,'hijau',-356,2.9,40.6,12,1.1,.2);huruf(w,'tanda','BIOGAS',-356,3.05,40.8,.75,9);
  for(let i=0;i<6;i++)w.put(i%2?'suv':'sedan',-86+i*5,56,Math.PI/2,1,[[.9,.9,.9],[.3,.34,.4],[.55,.12,.1]][i%3],.28);w.put('traktor',210,68,0,1,null,.3);w.put('traktor',-250,68,Math.PI,1,null,.3);
  barisSisi(w,-438,438);B.orang(w,26,240,30,9092,.12)}
const barisSisi=(w,a,b)=>{for(let x=a;x<=b;x+=15)if(Math.abs(x)>14)w.tree(x,-82,'pokok',.95);for(let x=a;x<=b;x+=15)if(x<-14||x>56)w.tree(x,83,'pokok',.95)};

// pencawang elektrik kejiranan 11 kV, 22 x 18: hadapan +z ke jalan
export function pencawangKecil(w){fl(w,'konkrit',0,0,22,18,.2,2);pagarJaring(w,rect(22,18),[[0,9,5]],2.2);
  w.at(-4.6,-3,0,()=>{bx(w,'dinding',0,.2,0,9.4,3.8,6.4,{cap:'kelabu'});bx(w,'putih',0,4,0,10.2,.3,7.2,{under:'putih'});for(const x of[-2.2,2.2])bx(w,'kelabu',x,.3,3.24,2.6,2.7,.08);bx(w,'cityHijau',0,3.1,3.3,9.2,.8,.12);huruf(w,'tanda','PENCAWANG ELEKTRIK',0,3.3,3.38,.42,8.4)});
  for(const x of[3.6,7.6])w.at(x,-3,0,()=>{bx(w,'kelabu',0,.4,0,2.2,2.3,2.8);for(let i=0;i<6;i++)for(const s of[-1,1])bx(w,'kelabu',s*1.35,.6,-1.1+i*.44,.45,1.8,.1);for(const z of[-.8,0,.8]){w.cyl('oren',0,2.7,z,.16,.12,.8,8);w.beam('hitam',[0,3.5,z],[0,4.6,z],.05)}bx(w,'keluli',0,4.55,0,.12,.12,3);bx(w,'kuning',0,1.2,1.45,.8,.8,.04)});
  for(const s of[-1,1])w.tree(s*13.4,6,'pokok',.7)}
