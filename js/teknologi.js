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
// lobi blok: kanopi, pintu kaca, laman masuk dan papan nama. +z = arah keluar
function lobi(w,x,z,ry,nama){w.at(x,z,ry,()=>{w.flat('granitLantai',rect(15,8.6).map(p=>[p[0],p[1]+4.2]),.285,2);w.box('kacaLobi',0,.28,.9,11,4.4,1.9,{mark:0,cap:'putih'});w.box('kacaGelap',0,.3,1.95,4.6,3.2,.12,{mark:0,cap:null});for(const e of[-2.35,0,2.35])w.box('putih',e,.3,2.02,.14,3.3,.12,{mark:0});w.box('putih',0,4.7,3,14,.5,6.4,{mark:0,under:'kayu'});for(const e of[-6.2,6.2]){w.cyl('putih',e,.28,5.5,.2,.2,4.5,10);w.box('granit',e,.28,3,1.5,.6,4.4,{mark:0,cap:'laman'});for(let i=0;i<4;i++)w.put(i%2?'bunga':'renek',e,1.4+i*1.1,i,.62,null,.86)}teksMuat(w,'tanda',nama,0,5.45,6.2,.85,12,.08)})}
// taman inovasi: satu laman kampus. Medan air pancut di tengah, empat paksi utama ke jalan, satu lingkaran santai yang melintasi semua paksi,
// dua laluan rentas dengan gazebo dan pondok, dan laluan terus ke setiap pintu bangunan. Tiada laluan yang berakhir di atas rumput.
function lamanInovasi(w){const TAU=Math.PI*2,R=rng(4021),CX=1296,CZ=-1204,med=(x,z,k=1)=>((x-CX)/36/k)**2+((z-CZ)/38/k)**2<1,J=[];
  const laluan=(p,W,y,st=5)=>{const q=st?smooth(p,st):p;w.ribbon('granit',q,W+.7,y-.012,{mu:1,mark:1});w.ribbon('turap',q,W,y,{mu:1,mark:1});J.push([q,W/2]);return q};
  w.flat('laman',[[1128,-1326],[1432,-1326],[1432,-1112],[1128,-1112]],.225,1);
  // lingkaran santai
  const G=smooth([[1251,-1212],[1262,-1252],[1267,-1290],[1296,-1309],[1326,-1290],[1338,-1250],[1343,-1214],[1343,-1180],[1335,-1142],[1296,-1124],[1257,-1140],[1246,-1180]],4,true);w.ribbon('granit',G,3.7,.262,{closed:1,mu:1,mark:1});w.ribbon('turapGelap',G,3,.274,{closed:1,mu:1,mark:1});J.push([G,1.5]);
  // paksi: barat ke jalan 1120, timur ke jalan 1440, selatan ke jalan -1104, utara ke pondok
  const PK=[[[1127,-1212],[1180,-1212],[1230,-1210],[1264,-1206]],[[1330,-1210],[1360,-1220],[1395,-1225],[1433,-1225]],[[1296,-1168],[1296,-1140],[1296,-1111]],[[1296,-1240],[1296,-1270],[1296,-1300]]].map((p,i)=>laluan(p,i===3?4.6:7,.29+i*.002));
  for(const p of PK.slice(0,3)){const n=p.length-1,k=p[0][0]===1127?0:n;w.at(p[k][0],p[k][1],0,()=>{})}
  // laluan rentas utara dan selatan melalui gazebo, dan laluan ke pintu bangunan
  laluan([[1265,-1270],[1296,-1270],[1332,-1270]],3,.283,0);laluan([[1252,-1146],[1296,-1146],[1337,-1146]],3,.2835,0);
  laluan([[1220,-1236],[1220,-1211]],4.4,.284,0);laluan([[1200,-1181],[1200,-1212]],4.4,.284,0);laluan([[1376,-1246],[1376,-1223]],4.4,.284,0);laluan([[1386,-1202],[1386,-1225]],4.4,.284,0);
  lobi(w,1220,-1242,0,'SALAM RESEARCH');lobi(w,1200,-1174,Math.PI,'SALAM CLOUD');lobi(w,1376,-1252,0,'SALAM ROBOTICS');lobi(w,1386,-1196,Math.PI,'SALAM MOBILITY');
  // gazebo dan pondok di atas pelantar yang bersambung dengan laluan rentas
  for(const[x,z,k]of[[1281,-1270,0],[1311,-1270,1],[1276,-1146,1],[1316,-1146,0]]){w.flat('granitLantai',ell(7.4,7.4,36).map(p=>[p[0]+x,p[1]+z]),.288,2);w.at(x,z,0,()=>k?B.wakaf(w):B.gazebo(w));J.push([[[x-1,z],[x+1,z]],7.6]);for(let i=0;i<16;i++){const a=i/16*TAU+.2;if(Math.abs(Math.sin(a))>.36)w.put(i%2?'bunga':'renek',x+Math.cos(a)*8.3,z+Math.sin(a)*8.3,i,.82,null,.2)}}
  w.flat('granitLantai',ell(8,8,36).map(p=>[p[0]+1296,p[1]-1303]),.292,2);w.at(1296,-1303,0,()=>B.gazebo(w));J.push([[[1295,-1303],[1297,-1303]],8.2]);
  // medan tengah
  w.at(CX,CZ,0,()=>{w.flat('granitLantai',ell(36,38,72),.302,1);{const e=[...ell(36,38,72)];w.ribbon('granit',[...e,e[0]],.7,.312,{closed:1,mu:1,mark:0})}for(const k of[.74,.6]){const e=ell(36*k,38*k,60);w.ribbon('turapGelap',[...e,e[0]],.9,.312,{closed:1,mu:1,mark:0})}
    w.prism('granit',ell(17,20,48),.2,.74,{mark:2});w.flat('kolam',ell(16.3,19.3,48),.78);for(let i=0;i<12;i++){const a=i/12*TAU;w.put('jet',Math.cos(a)*11,Math.sin(a)*13.4,i,2.4+(i%3),null,.78)}w.put('jetBesar',0,0,0,6,null,.78);
    // arca lingkaran data di tengah kolam
    for(let k=0;k<3;k++){let p=null;for(let i=0;i<=40;i++){const a=i/40*TAU,q=[Math.cos(a)*6.4,7+Math.sin(a)*5.2*Math.cos(k*1.047),Math.sin(a)*5.2*Math.sin(k*1.047)];if(p)w.beam(k===1?'emas':'keluli',p,q,.34);p=q}}w.cyl('putih',0,.6,0,.5,.3,3,12);
    // empat bekas tanaman melengkung antara paksi, dengan bangku menghadap air
    for(let q=0;q<4;q++){const a0=q*TAU/4+.34,a1=(q+1)*TAU/4-.34,L=[],D=[];for(let i=0;i<=16;i++){const a=a0+(a1-a0)*i/16;L.push([Math.cos(a)*33.6,Math.sin(a)*35.6]);D.unshift([Math.cos(a)*29.4,Math.sin(a)*31.4])}w.prism('granit',[...L,...D],.2,.78,{mark:2,cap:'laman'});for(let i=0;i<30;i++){const a=a0+(a1-a0)*(i+.5)/30;w.put('renek',Math.cos(a)*32.9,Math.sin(a)*34.9,i,.8,null,.76);w.put('bunga',Math.cos(a)*30.4,Math.sin(a)*32.4,i*2,.72,null,.76)}for(const t of[.2,.5,.8]){const a=a0+(a1-a0)*t;w.tree(Math.cos(a)*31.6,Math.sin(a)*33.6,'palma',.8);const b=a+(a1-a0)*.13;w.put('bangku',Math.cos(b)*27.6,Math.sin(b)*29.6,-b-Math.PI/2,1.05,null,.31);if(t!==.5)w.lamp(Math.cos(a)*28,Math.sin(a)*30,0,'lampuTaman')}}
    kiosk(w,-23.4,14,Math.PI/2+.5,'KAFE INOVASI');kiosk(w,23.4,14,-Math.PI/2-.5);for(const s of[-1,1])for(let i=0;i<4;i++)w.put('payung',s*(21.6-(i>1?1.2:0)),-9+(i%2)*4.6+(i>1?-9.4:0),i,.95,i%2?[.95,.94,.9]:[.12,.4,.32],.31);B.orang(w,44,56,62,819,.31)});
  // jarak ke laluan, bangunan dan medan
  const BG=[[1220,-1262,35,20],[1386,-1176,28,20],[1200,-1150,32,24],[1376,-1272,26,20]],dJ=(x,z)=>{let m=1e9;for(const[p,h]of J)for(let i=0;i<p.length-1;i++){const a=p[i],b=p[i+1],u=b[0]-a[0],v=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1)));m=Math.min(m,Math.hypot(x-a[0]-u*t,z-a[1]-v*t)-h)}return m},dB=(x,z)=>Math.min(...BG.map(b=>Math.hypot(Math.max(0,Math.abs(x-b[0])-b[2]),Math.max(0,Math.abs(z-b[1])-b[3])))),PT=[];
  const boleh=(x,z,l,b)=>!med(x,z,1.06)&&dJ(x,z)>l&&dB(x,z)>b&&x>1131&&x<1429&&z>-1322&&z<-1115,pokok=(x,z,k,s,j)=>{if(PT.some(q=>Math.hypot(q[0]-x,q[1]-z)<j))return;PT.push([x,z]);w.tree(x,z,k,s)};
  // barisan pokok, pagar renek, bangku dan lampu di sepanjang paksi dan lingkaran
  const susur=(p,W,o)=>{let L=0;for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]),d=[(b[0]-a[0])/l,(b[1]-a[1])/l];for(let t=0;t<l;t+=.5){const s=L+t,x=a[0]+d[0]*t,z=a[1]+d[1]*t;for(const e of[-1,1]){const tx=q=>x-d[1]*e*q,tz=q=>z+d[0]*e*q;
      if(s%o.pokok<.5&&boleh(tx(W/2+2.6),tz(W/2+2.6),1.5,5))pokok(tx(W/2+2.6),tz(W/2+2.6),o.jenis,o.s*(.92+R()*.16),6);
      if(o.renek&&s%1.25<.5&&boleh(tx(W/2+.95),tz(W/2+.95),.5,2)&&(s%o.pokok>1.4))w.put('renek',tx(W/2+.95),tz(W/2+.95),s,.7,null,.2);
      if((s+(e>0?0:9))%18<.5&&s>3&&dJ(tx(W/2+1.5),tz(W/2+1.5))>.9&&!med(x,z,1.05)&&dB(tx(3),tz(3))>4){const X=tx(W/2+1.3),Z=tz(W/2+1.3);w.flat('turap',rrect(3.2,2.2,.3,2).map(q=>[X+q[0]*d[0]-q[1]*d[1],Z+q[0]*d[1]+q[1]*d[0]]),.262);w.put('bangku',X,Z,Math.atan2(d[1]*e,-d[0]*e)+Math.PI/2+Math.PI/2,1,null,.27);w.lamp(X+d[0]*2.5,Z+d[1]*2.5,0,'lampuTaman')}}}L+=l}};
  for(const p of PK)susur(p,p===PK[3]?4.6:7,{pokok:9,jenis:'pokok',s:.85,renek:1});susur(G,3,{pokok:12,jenis:'pokok',s:.8});
  // rumpun pokok teduhan di laman luar, pagar renek di sempadan jalan
  for(let i=0;i<5200;i++){const x=1130+R()*300,z=-1323+R()*210;if(!boleh(x,z,2.6,5.5))continue;const n=Math.sin(x/17+1.3)*Math.cos(z/15)+Math.sin(x/9-z/11)*.35;if(n<.18)continue;pokok(x,z,R()<.14?'payungan':'pokok',.72+R()*.4,7.2)}
  for(let i=0;i<900;i++){const x=1132+R()*296,z=-1320+R()*204;if(!boleh(x,z,1.6,2.2)||PT.some(q=>Math.hypot(q[0]-x,q[1]-z)<1.6)||!PT.some(q=>Math.hypot(q[0]-x,q[1]-z)<3.4)||R()<.72)continue;for(let k=0;k<6;k++){const a=k*1.05;w.put(i%3?'renek':'bunga',x+Math.cos(a)*(k?.9:0),z+Math.sin(a)*(k?.9:0),k,(k?.7:.95)+R()*.15,null,.2)}}
  for(const[a,b]of[[[1130,-1114],[1430,-1114]],[[1130,-1324],[1130,-1114]],[[1430,-1324],[1430,-1114]]]){const l=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let t=0;t<l;t+=1.2){const x=a[0]+(b[0]-a[0])*t/l,z=a[1]+(b[1]-a[1])*t/l;if(dJ(x,z)>1.2)w.put('renek',x,z,t,.85,null,.2)}}
  for(let i=0;i<34;i++){const p=J[1+(i%6)][0],q=p[Math.floor(R()*p.length)];if(!med(q[0],q[1]))w.put('orang',q[0]+(R()-.5)*1.6,q[1]+(R()-.5)*1.6,R()*6,1,[[.9,.9,.88],[.2,.3,.5],[.7,.25,.28],[.25,.5,.42]][i%4],.3)}}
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
  // blok R&D rendah (4-6 tingkat, kerana berada di bawah laluan kapal terbang) mengelilingi taman inovasi
  for(const[x,z,W,D]of[[1222,-942,84,44],[1362,-942,72,46]])w.flat('laman',rrect(W+22,D+24,6,3).map(p=>[p[0]+x,p[1]+z]),.24,1);
  mn(1220,-1262,'kotak',70,40,20,K[0],0,{pod:0});mn(1386,-1176,'susun',56,40,24,K[1],0,{pod:0});mn(1200,-1150,'lengkung',64,48,20,K[4],0,{pod:0});mn(1376,-1272,'sirip',52,40,20,K[2],0,{pod:0});mn(1222,-942,'kotak',84,44,24,K[3],0,{pod:0});mn(1362,-942,'lengkung',72,46,24,K[0],0,{pod:0});
  lamanInovasi(w);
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
