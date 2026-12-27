// Taman Teknologi Salam: susun atur berjalan dalam. Pintu utama di jalan depan (z -840) dan pintu timur di jalan x 1480.
// Kilang dan pusat data menghadap jalan servis, pejabat R&D mengelilingi taman inovasi, kolam takungan di barat.
import {rect,rrect,ell,smooth,rng} from './kit.js';
import * as B from './bangunan.js';
import {kiosk} from './lanskap.js';
import {teksMuat,tandaSalam} from './tanda.js';
const V=['navy','teal','hijau','kelabu','airNavy','oren'];
// kilang bersih: +z sisi muat turun lori, -z muka kaca jika o.depan
function kilang(w,x,z,ry,W,D,h,m,nama,o={}){w.at(x,z,ry,()=>{const r=rng(W+D+(x|0)),c=V[(Math.abs(x+z)|0)%V.length];
  w.box(m,0,.2,0,W,h,D,{cap:'logamKelabu',snap:3});w.box(c,0,h-2.6,0,W+.5,1.5,D+.5,{mark:0,cap:null});w.box('putih',0,h+.2,0,W+.8,.9,D+.8,{mark:0,cap:'logamKelabu'});
  // bumbung: solar berbaris, tingkap bumbung dan unit penyejuk
  const nb=Math.floor(W/11);for(let i=0;i<nb;i++)for(const s of[-1,1]){const X=-W/2+7+i*11;w.quad('solar',[X-4.6,h+1.5,s*D*.24+D*.17],[X+4.6,h+1.5,s*D*.24+D*.17],[X+4.6,h+2.5,s*D*.24-D*.17],[X-4.6,h+2.5,s*D*.24-D*.17]);w.box('kelabu',X,h+1.1,s*D*.24-D*.15,9,1.3,.2,{mark:0})}
  for(let i=0;i<Math.floor(W/24);i++)w.at(-W/2+14+i*24,0,0,()=>{w.box('putih',0,h+1.1,0,7,2.1,3.4,{mark:0});for(const e of[-1.8,1.8])w.cyl('hitam',e,h+3.2,0,1.2,1.2,.25,12)});
  // pintu muat turun, bumper, kanopi dan lori
  const n=Math.floor((W-16)/9);for(let i=0;i<n;i++){const X=-W/2+16+i*9;w.box('kelabu',X,1.3,D/2+.1,4.4,4.3,.25,{mark:0});for(let k=1;k<5;k++)w.box('putih',X,1.3+k*.86,D/2+.25,4.2,.06,.04,{mark:0});w.box('hitam',X,1.0,D/2+.35,4.8,.35,.5,{mark:0});for(const e of[-3,3])w.box('kuning',X+e,.2,D/2+1.2,.25,1.1,.25,{mark:0});if((i*3+(x|0))%5===1&&!o.sempit)w.put('treler',X,D/2+9.6,-Math.PI/2,1,[.92,.93,.94],.3)}
  w.box(c,8,6.6,D/2+2.2,W-18,.35,4.2,{under:'putih',mark:0});
  // lobi pejabat di sudut
  w.prism('kacaLobi',rrect(15,8,2,3).map(p=>[p[0]-W/2+7.6,p[1]+D/2+2]),.2,8.4,{cap:'putih',mark:0});w.box('putih',-W/2+7.6,8.4,D/2+2,17,.5,10,{mark:0,under:'putih'});
  if(o.depan){w.prism('kacaLobi',rrect(W*.62,9,3,4).map(p=>[p[0],p[1]-D/2-2]),.2,h-3,{snap:3,cap:'putih',mark:2});w.box('putih',0,h-3,-D/2-3,W*.66,.7,13,{mark:0,under:'kayu'});for(let i=0;i<5;i++)w.cyl('putih',(i-2)*W*.14,.2,-D/2-8.6,.3,.3,h-3.2,10);w.flat('laman',rect(W*.7,18).map(p=>[p[0],p[1]-D/2-10]),.27,1);teksMuat(w,'tanda',nama,0,h-1.9,-D/2-9.65,1.6,W*.5,.14,Math.PI)}
  else{teksMuat(w,'tanda',nama,6,h-2.5,D/2+.3,1.25,W*.6,.1);teksMuat(w,'tanda',nama,0,h-2.5,-D/2-.3,1.25,W*.6,.1,Math.PI)}
})}
export function tamanTeknologi(w,mn,K){
  const P=[[620,-1330],[1458,-1330],[1458,-852],[556,-852],[420,-1330]];w.flat('rumput',P,.12,1);const R=rng(818);
  // jalan dalam: dua jalan servis, satu laluan tengah, dua lingkaran timur dan barat
  const bucu=(P,r=15)=>P.flatMap((q,i)=>{const a=P[i-1],b=P[i+1];if(!a||!b)return[q];const u=[a[0]-q[0],a[1]-q[1]],v=[b[0]-q[0],b[1]-q[1]],l=Math.hypot(...u),m=Math.hypot(...v);if(Math.abs(u[0]*v[0]+u[1]*v[1])>l*m*.5)return[q];const o=[];for(let k=0;k<=8;k++){const t=k/8*Math.PI/2,s=r*(1-Math.sin(t)),c=r*(1-Math.cos(t));o.push([q[0]+u[0]/l*s+v[0]/m*c,q[1]+u[1]/l*s+v[1]/m*c])}return o});
  const J=[[[572,-845],[572,-920],[572,-1104],[572,-1212],[800,-1212],[1120,-1212],[1120,-1104],[1120,-992],[1120,-845]],[[572,-1104],[800,-1104],[1120,-1104],[1300,-1104],[1471,-1104]],[[572,-992],[800,-992],[1120,-992],[1300,-992],[1440,-992],[1440,-1104],[1440,-1212],[1440,-1306]]].map(p=>bucu(p));
  for(const p of J)w.ribbon('turapGelap',p,14,.2,{mu:1,mark:1});J.forEach((p,i)=>{w.ribbon('lokal',p,8.4,.31+i*.003,{mark:2});w.paths.push({p,t:'lokal',W:8,n:2});for(let k=0;k<p.length-1;k++){const a=p[k],b=p[k+1],l=Math.hypot(b[0]-a[0],b[1]-a[1]),d=[(b[0]-a[0])/l,(b[1]-a[1])/l];for(let t=16;t<l-12;t+=17)for(const s of[-1,1]){const x=a[0]+d[0]*t-d[1]*s*9.2,z=a[1]+d[1]*t+d[0]*s*9.2;if(w.o(x,z)<2&&!(x>590&&x<1080&&(z>-1230&&z<-1095||z>-985&&z<-950)))w.tree(x,z,(t/17|0)%4===3?'palma':'pokok',.85)}for(let t=26;t<l;t+=52)w.lamp(a[0]+d[0]*t-d[1]*6,a[1]+d[1]*t+d[0]*6,Math.atan2(d[0],d[1])+Math.PI/2+Math.PI/2,'lampuTaman')}});
  // pelataran lori di hadapan pintu muat turun
  for(const[x0,x1,z0,z1]of[[588,1068,-1226,-1216],[588,1068,-1124,-1108.4],[585,1056,-987.6,-948]])w.flat('konkrit',[[x0,z0],[x1,z0],[x1,z1],[x0,z1]],.25,2);
  const N1=['PUSAT DATA 1','PUSAT DATA 2','SEMIKONDUKTOR','MAKMAL AI'],N2=['BATERI EV','KILANG PINTAR','ROBOTIK','TENAGA BERSIH'];
  for(let i=0;i<4;i++){kilang(w,640+i*125,-1262,0,104,72,12+(i%2)*2.4,i%2?'logamKelabu':'logamPutih',N1[i],{sempit:1});kilang(w,640+i*125,-1160,0,104,72,13.6-(i%2)*1.6,i%2?'logamPutih':'logamKelabu',N2[i])}
  ['MAKMAL AUTOMOTIF','PUSAT INOVASI DRON','PUSAT REKA BENTUK'].forEach((n,i)=>kilang(w,655+i*165,-920,Math.PI,140,56,14+(i%2)*2,'logamPutih',n,{depan:1}));
  // menara R&D mengelilingi taman inovasi
  for(const[x,z,W,D]of[[1220,-1262,70,40],[1386,-1176,56,40],[1200,-1150,64,48],[1376,-1272,52,40],[1222,-942,84,44],[1362,-942,72,46]])w.flat('laman',rrect(W+22,D+24,6,3).map(p=>[p[0]+x,p[1]+z]),.24,1);
  mn(1220,-1262,'kotak',70,40,44,K[0],0,{pod:0});mn(1386,-1176,'susun',56,40,56,K[1],0,{pod:0});mn(1200,-1150,'lengkung',64,48,40,K[4],0,{pod:0});mn(1376,-1272,'sirip',52,40,48,K[2],0,{pod:0});mn(1222,-942,'kotak',84,44,28,K[3],0,{pod:0});mn(1362,-942,'lengkung',72,46,36,K[0],0,{pod:0});
  w.at(1296,-1204,0,()=>{w.flat('laman',ell(34,40,48),.255,1);w.prism('granit',ell(17,20,40),.2,.62,{mark:2});w.flat('kolam',ell(16.4,19.4,40),.66);for(let i=0;i<12;i++){const a=i/12*Math.PI*2;w.put('jet',Math.cos(a)*11,Math.sin(a)*13.4,i,2.4+(i%3),null,.66)}w.put('jetBesar',0,0,0,6,null,.66);
    // arca lingkaran data di tengah kolam
    for(let k=0;k<3;k++){let p=null;for(let i=0;i<=40;i++){const a=i/40*Math.PI*2,q=[Math.cos(a)*6.4,7+Math.sin(a)*5.2*Math.cos(k*1.047),Math.sin(a)*5.2*Math.sin(k*1.047)];if(p)w.beam(k===1?'emas':'keluli',p,q,.34);p=q}}w.cyl('putih',0,.6,0,.5,.3,3,12);
    for(let i=0;i<16;i++){const a=i/16*Math.PI*2+.1;if(i%2)w.tree(Math.cos(a)*27,Math.sin(a)*32,'palma',1);else w.put('bangku',Math.cos(a)*22,Math.sin(a)*25.5,-a+Math.PI/2,1.05,null,.27)}kiosk(w,-25,20,Math.PI/2+.5,'KAFE INOVASI');kiosk(w,24,24,-Math.PI/2-.6);for(let i=0;i<9;i++)w.put('payung',-27+(i%3)*4.6,3+(i/3|0)*4.6,i,.95,i%2?[.95,.94,.9]:[.12,.4,.32],.27);B.orang(w,46,60,70,819,.28)});
  // parking berbumbung solar bersambung ke jalan servis
  w.at(850,-1048,0,()=>B.parkir(w,470,71,{seed:71,solar:1}));w.at(1284,-1048,0,()=>B.parkir(w,270,71,{seed:73,solar:1}));for(const x of[700,1000,1284])for(const[z0,z1]of[[-1100,-1082],[-996,-1014]])w.ribbon('tar',[[x,z0],[x,(z0+z1)/2],[x,z1]],8,.332,{mu:1,mark:2});
  // hentian bas ulang-alik dan stesen basikal
  for(const[x,z]of[[1106,-1052],[1106,-900]])w.at(x,z,Math.PI/2,()=>{w.flat('laman',rect(18,6),.26,2);w.box('kacaGelap',0,.4,-2,12,2.4,.1,{mark:0,cap:null});w.box('putih',0,3,-.6,14,.25,4.4,{mark:0,under:'kayu'});for(const e of[-6,6])w.beam('keluli',[e,.3,-1.8],[e,3,-1.8],.14);w.put('bangku',-2,-1,0,1,null,.28);w.put('bangku',2.6,-1,0,1,null,.28);teksMuat(w,'tanda','BAS SALAM',0,3.3,1.7,.5,8,.05)});
  // kolam takungan air hujan di barat dengan laluan jogging
  {const k=smooth([[486,-1286],[530,-1240],[534,-1130],[546,-1010],[536,-930],[508,-946],[500,-1040],[476,-1150],[452,-1260]],9,true).slice(0,-1);w.ribbon('granit',[...k,k[0]],2,.27,{closed:1,mu:1,mark:2});w.flat('air',k,.235,3);w.ribbon('laluan',smooth([[560,-1300],[552,-1200],[558,-1100],[560,-1000],[556,-900],[530,-874],[490,-920],[482,-1040]],8),2.6,.29,{mu:1,mark:1});for(let i=0;i<46;i++){const p=k[Math.floor(i/46*k.length)];w.put(i%3?'renek':'bunga',p[0]+(p[0]<510?-2.6:2.4),p[1],i,1.1,null,.14)}for(let i=0;i<5;i++)w.put('jetBesar',516-i%2*6,-1220+i*58,i,5,null,.25)}
  // papan nama di pintu utama dan hadapan berlanskap
  w.at(1166,-868,0,()=>{w.prism('granit',rrect(34,4.6,1.4,3),.2,.9,{cap:'laman'});w.box('airNavy',0,.9,0,30,4.8,.9,{cap:'emas',mark:2});tandaSalam(w,0,1.6,.5,23,'TECHNOLOGY PARK',0,{d:.12});for(let i=0;i<22;i++)w.put(i%2?'bunga':'renek',-15.6+i*1.5,1.6,i,.75,null,.86);for(const e of[-21,21])w.tree(e,0,'palma',1.2)});
  for(let i=0;i<3;i++)for(const s of[-1,1])w.at(655+i*165+s*52,-874,0,()=>{w.flat('laman',rrect(26,14,3,3),.255,1);w.prism('granit',rrect(20,6,1.6,3),.2,.62,{mark:0});w.flat('kolam',rrect(19,5.2,1.4,3),.66);for(let k=0;k<5;k++)w.put('jet',-7+k*3.5,0,k,1.6+(k%2),null,.66)});
}
