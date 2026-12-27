// Papan tanda bandar: huruf SALAM diambil terus daripada logo rasmi, nama tempat di bawahnya diapit garis emas.
import {bentuk} from './logo.js';
import {rrect as rrectT} from './kit.js';
const TG=.9; // tinggi huruf besar berbanding saiz
export function lebarTeks(w,s,z,sp){const f=w.font.data,k=z/f.resolution;let L=0;for(const c of s)L+=(f.glyphs[c]||f.glyphs[' ']).ha*k+sp*z;return L-sp*z}
// tulisan berjarak, tengah pada x=0, garis dasar pada y=0, menghadap +z
export function teksJarak(w,m,s,z,d,sp=.3,z0=0){const f=w.font.data,k=z/f.resolution;let x=-lebarTeks(w,s,z,sp)/2;for(const c of s){const h=(f.glyphs[c]||f.glyphs[' ']).ha*k;if(c!==' '){const sh=w.font.generateShapes(c,100);w.at(x,z0,0,()=>w.shapes(m,sh,z/100,d,0))}x+=h+sp*z}}
export const tinggiTanda=(W,sub)=>W*(sub?.215:.11);
// o: d tebal, m muka huruf, s sisi huruf, e garis emas
export function tandaSalam(w,x,y,z,W,sub,ry=0,o={}){const S=bentuk('automobile')[2],sc=W/(S.x1-S.x0),cx=(S.x0+S.x1)/2,d=o.d??Math.max(.18,W*.007),m=o.m||'tanda',s=o.s||'keluli',e=o.e||'tandaEmas';
  w.at(x,z,ry,()=>{w.catat('SALAM '+(sub||''),W,W*(sub?.215:.11));const hs=W*.05,yb=sub?hs+W*.042:0;w.at(0,0,0,()=>{w.shapes(s,S.g,sc,d,cx);w.at(0,d,0,()=>w.shapes(m,S.g,sc,.05,cx))},yb-S.y0*sc);
    if(sub){let z2=hs,L=lebarTeks(w,sub,z2,.34);const mx=W*.94;if(L>mx){z2*=mx/L;L=mx}w.at(0,0,0,()=>{teksJarak(w,s,sub,z2,d*.7,.34);teksJarak(w,m,sub,z2,.04,.34,d*.7)},(hs-z2)/2);const g=(W-L)/2-W*.035;if(g>W*.03)for(const q of[-1,1])w.box(e,q*(W/2-g/2),hs/2-W*.0035,d*.35,g,W*.007,d*.7,{mark:0,under:true})}},y)}
// logo penuh seperti fail asal; tengah pada (x,y)
export function logoRasmi(w,k,x,y,z,W,ry=0,o={}){const B=bentuk(k).slice(0,o.n||6);let a=1e9,b=-1e9,c=1e9,e=-1e9;for(const g of B){a=Math.min(a,g.x0);b=Math.max(b,g.x1);c=Math.min(c,g.y0);e=Math.max(e,g.y1)}const sc=W/(b-a),d=o.d??W*.008;
  w.at(x,z,ry,()=>w.catat('LOGO '+k,W,(e-c)*sc,-(e-c)*sc/2),y);w.at(x,z,ry,()=>B.forEach((g,i)=>{const M=g.w==='e'?(o.e||'tandaEmas'):(o.m||'tanda');const t=i===5||i===3?d*.5:d;if(o.s){w.shapes(o.s,g.g,sc,t,(a+b)/2);w.at(0,t,0,()=>w.shapes(M,g.g,sc,.05,(a+b)/2))}else w.shapes(M,g.g,sc,t,(a+b)/2)}),y-(c+e)/2*sc);return(e-c)*sc}
// logo penuh yang mesti muat dalam bingkai Wm x Hm (logo tak boleh terpotong); pulangkan [lebar,tinggi] sebenar
export function logoMuat(w,k,x,y,z,Wm,Hm,ry=0,o={}){const B=bentuk(k).slice(0,o.n||6);let a=1e9,b=-1e9,c=1e9,e=-1e9;for(const g of B){a=Math.min(a,g.x0);b=Math.max(b,g.x1);c=Math.min(c,g.y0);e=Math.max(e,g.y1)}const r=(e-c)/(b-a),W=Math.min(Wm,Hm/r);logoRasmi(w,k,x,y,z,W,ry,o);return[W,W*r]}
// "ahlan wa sahlan" dalam tulisan Arab; tengah pada x, garis dasar pada y, h = tinggi huruf alif
export function ahlan(w,m,x,y,z,h,d=.15,ry=0,kata='ahlan'){const B=bentuk(kata);const a=Math.min(...B.map(g=>g.x0)),b=Math.max(...B.map(g=>g.x1)),sc=h/715;w.at(x,z,ry,()=>B.forEach(g=>w.shapes(m,g.g,sc,d,(a+b)/2)),y);return(b-a)*sc}
// papan kecil sebaris: SALAM + nama, tengah pada x, untuk papan iklan tepi litar
export function barisSalam(w,sub,y,z,h,ry=0,x=0){const S=bentuk('automobile')[2],sc=h/(S.y1-S.y0),W=(S.x1-S.x0)*sc,z2=h*.86,L=sub?lebarTeks(w,sub,z2,.16):0,g=sub?h*1.3:0,T=W+g+L;w.at(x,z,ry,()=>{w.at(-T/2+W/2,0,0,()=>w.shapes('tanda',S.g,sc,.05,(S.x0+S.x1)/2),-S.y0*sc);if(sub)w.at(T/2-L/2,0,0,()=>teksJarak(w,'tandaEmas',sub,z2,.05,.16),(h-z2)/2)},y)}
// tulisan yang mesti muat: saiz dikecilkan sendiri jika lebih lebar daripada bingkai
export function teksMuat(w,m,s,x,y,z,size,Wm,d=.1,ry=0){const L=w.lebarHuruf(s,size),k=L>Wm?size*Wm/L:size;w.text(m,s,x,y,z,k,d,ry);return k}
// tembok nama: tiang logo tinggi dan dinding marmar panjang, siap depan dan belakang. sisi=-1 tiang di kiri
export function tembokNama(w,o){const s=o.sisi||-1,X=s*13.4,Y=-s*5.2;w.prism('granit',rrectT(40,9,3,5),.05,.55,{mark:2});w.prism('laman',rrectT(38.6,7.6,2.6,5),.5,.72,{mark:0});
  w.box('granit',0,.55,0,37.6,.5,2.6,{mark:0});w.box('airNavy',X,1.05,0,10,11.2,1.7,{mark:0});w.box('emas',X,12.25,0,10.3,.2,2,{mark:0});w.box('emas',X-s*5.25,1.05,0,.28,11.4,2,{mark:0});
  w.box('marmar',Y,1.05,0,26,6.1,1.2,{mark:0});w.box('emas',Y,7.15,0,26.2,.16,1.4,{mark:0});
  for(const f of[0,1])w.at(0,0,f*Math.PI,()=>{const q=f?-1:1,T=f?o.belakang:o.depan;logoMuat(w,o.logo,X*q,6.6,.86,8.4,8.8,0,{d:.12});teksMuat(w,'airNavy',T[0],Y*q,4.5,.61,1.75,23.4,.12);w.box('emas',Y*q,3.78,.64,20,.09,.06,{mark:0});teksMuat(w,'airNavy',T[1],Y*q,2,.61,1.25,23.4,.1);
    for(let i=0;i<24;i++){w.put(i%3?'bunga':'renek',-17.4+i*1.5,2.7,i,.82,null,.7);if(i%2)w.put('renek',-17+i*1.5,1.9,i,.7,null,.7)}for(const x of[-15,-9,-2,5,12])w.box('lampuLitar',x,.72,3.4,.7,.26,.4,{mark:0})})}
