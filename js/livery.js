// Livery Salam Airlines, ikut buku "Fleet and Livery": badan dilukis dalam meter (x dari hidung, y lengkok dari atas ke perut).
import {LOGO,TEKS} from './logo.js';
export const PJ=66.8,LK=9.36; // panjang badan dan separuh lilitan
export const LIVERY={
  std:{a:'#f5f6f7',t:'#101f45',e:'#c39455',b:'#13275a',ekor:'airNavy',hujung:'airNavy',mark:'airlines',sub:'AIRLINES'},
  kargo:{a:'#f5f6f7',t:'#101f45',e:'#c39455',b:'#13275a',ekor:'airNavy',hujung:'sayap',mark:'airlines',sub:'CARGO',tanpaTingkap:1},
  city:{a:'#f5f6f7',t:'#0F4335',e:'#c79a4b',b:'#0F4335',ekor:'lvCity',hujung:'lvCity',mark:'city',sub:'AIRLINES',extra:['SALAM CITY','LIVE WITH BARAKAH'],xw:'#c79a4b'},
  auto:{a:'#14161b',t:'#f4f4f2',e:'#d9a23f',b:'#14161b',ekor:'lvHitam',hujung:'emas',mark:'automobile',sub:'AIRLINES',extra:['SALAM AUTOMOBILE','YOUR TRUSTED AUTOMOTIVE PARTNER'],xw:'#f4f4f2',gelap:1},
  merah:{a:'#7f1431',t:'#dcaa58',e:'#dcaa58',b:'#7f1431',ekor:'lvMerah',hujung:'emas',mark:'airlines',sub:'AIRLINES',extra:['WARISAN MELAYU'],xw:'#dcaa58',songket:1,gelap:1},
  hitam:{a:'#141416',t:'#dcaa58',e:'#dcaa58',b:'#141416',ekor:'lvHitam',hujung:'emas',mark:'airlines',sub:'AIRLINES',extra:['WARISAN MELAYU'],xw:'#dcaa58',songket:1,gelap:1},
  biru:{a:'#101d4f',t:'#dcaa58',e:'#dcaa58',b:'#101d4f',ekor:'lvBiru',hujung:'emas',mark:'airlines',sub:'AIRLINES',extra:['WARISAN MELAYU'],xw:'#dcaa58',songket:1,gelap:1},
  hijau:{a:'#0d4030',t:'#dcaa58',e:'#dcaa58',b:'#0d4030',ekor:'lvHijau',hujung:'emas',mark:'airlines',sub:'AIRLINES',extra:['FLY WITH FAITH'],xw:'#dcaa58',bintang:1,gelap:1},
  ungu:{a:'#3b1463',t:'#dcaa58',e:'#dcaa58',b:'#3b1463',ekor:'lvUngu',hujung:'emas',mark:'airlines',sub:'AIRLINES',extra:['FLY WITH FAITH'],xw:'#dcaa58',bintang:1,gelap:1}};
let skala=1;export const setSkala=s=>{skala=s};
const P=d=>new Path2D(d);
function bunga(g,x,y,r){g.save();g.translate(x,y);for(let i=0;i<8;i++){g.save();g.rotate(i*Math.PI/4);const l=i%2?r*.72:r;g.beginPath();g.moveTo(0,-l*.16);g.quadraticCurveTo(l*.26,-l*.55,0,-l);g.quadraticCurveTo(-l*.26,-l*.55,0,-l*.16);g.fill();g.restore()}g.restore()}
function kuntum(g,x,y,r){g.save();g.translate(x,y);for(let i=0;i<4;i++){g.rotate(Math.PI/2);g.beginPath();g.ellipse(0,-r*.55,r*.24,r*.42,0,0,7);g.fill()}g.restore()}
function bintang(g,x,y,r){g.save();g.translate(x,y);g.lineWidth=r*.1;for(let k=0;k<2;k++){g.rotate(Math.PI/4*k);g.strokeRect(-r*.6,-r*.6,r*1.2,r*1.2)}for(let i=0;i<8;i++){g.rotate(Math.PI/4);g.beginPath();g.moveTo(-r*.14,-r*.7);g.lineTo(0,-r);g.lineTo(r*.14,-r*.7);g.fill()}g.beginPath();g.arc(0,0,r*.26,0,7);g.fill();g.restore()}
function teks(g,s,x,y,W,squash=1){const[d,w]=TEKS[s],k=W/w;g.save();g.translate(x,y);g.scale(k,k*squash);g.fill(P(d));g.restore()}
// songsang: sisi kanan dilihat dengan hidung di kanan, jadi tulisan dicermin supaya dibaca betul
function sisi(g,L,cermin){
  const tulis=(x,W,f)=>{g.save();if(cermin){g.translate(2*x+W,0);g.scale(-1,1)}f();g.restore()};
  g.fillStyle=L.a;g.fillRect(0,0,PJ,LK);
  const jalur=(dx,c)=>{g.save();g.translate(dx,0);g.fillStyle=c;g.beginPath();g.moveTo(57,0);g.bezierCurveTo(54.4,3.4,50,6.4,39.6,LK);g.lineTo(90,LK);g.lineTo(90,0);g.fill();g.restore()};
  if(L===LIVERY.std||L===LIVERY.kargo){jalur(-4.5,L.b);jalur(-4.05,L.a);jalur(-3.35,L.e);jalur(-.42,L.a);jalur(0,L.b)}
  if(L===LIVERY.city){g.save();g.translate(-13,0);jalur(-3.1,L.e);jalur(0,L.b);g.save();g.beginPath();g.moveTo(57,0);g.bezierCurveTo(54.4,3.4,50,6.4,39.6,LK);g.lineTo(90,LK);g.lineTo(90,0);g.clip();
    g.strokeStyle='rgba(199,154,75,.55)';g.lineWidth=.045;const s=1.55;for(let i=0;i<30;i++)for(let j=0;j<4;j++){const x=42+i*s+(j%2)*s/2,y=.7+j*s*.82;g.save();g.translate(x,y);for(let q=0;q<2;q++){g.rotate(q*Math.PI/4);g.strokeRect(-s*.31,-s*.31,s*.62,s*.62)}g.restore()}
    // siluet bandar
    g.fillStyle=L.e;const y0=6.9;g.fillRect(41,y0,40,.09);let q=7;const r=()=>{q=(q*16807)%2147483647;return q/2147483647};for(let x=43;x<77;){const w=.35+r()*.75,h=.5+r()*1.7;if(r()<.24){g.beginPath();g.arc(x+w,y0-.55,w*.8,Math.PI,0);g.fill();g.fillRect(x+.2*w,y0-.58,w*1.6,.58);g.fillRect(x+w-.03,y0-.55-w*1.15,.06,.5);for(const e of[-.35,w*2.1]){g.fillRect(x+e,y0-1.7,.12,1.7)}x+=w*2.7}else{g.fillRect(x,y0-h,w,h);if(r()<.4){g.beginPath();g.moveTo(x,y0-h);g.lineTo(x+w/2,y0-h-.6);g.lineTo(x+w,y0-h);g.fill()}x+=w+.14}}g.globalAlpha=.3;for(let x=43;x<77;x+=.32)g.fillRect(x,y0+.16,.16,.2+r()*.8);g.restore();g.restore()}
  if(L===LIVERY.auto){const jln=()=>{g.beginPath();g.moveTo(24,LK);g.bezierCurveTo(27,7.2,30,6.6,34,6.4);g.bezierCurveTo(46,6.1,56,5,61.5,2.6);g.lineTo(66,2.6);g.lineTo(65,4.6);g.bezierCurveTo(56,7.4,46,8,34,8.3);g.lineTo(33,LK)};g.fillStyle=L.e;jln();g.fill();g.strokeStyle='#fff';g.lineWidth=.2;g.setLineDash([1.5,1.5]);g.beginPath();g.moveTo(33,7.4);g.bezierCurveTo(46,7.1,56,6.1,63.2,3.6);g.stroke();g.setLineDash([])}
  if(L.songket||L.bintang){g.fillStyle=L.e;g.strokeStyle=L.e;let q=11;const r=()=>{q=(q*16807)%2147483647;return q/2147483647};
    // tepi bawah hadapan: pucuk rebung atau gerbang
    for(let i=0;i<20;i++){const x=3.4+i*1.5,y=8.1;if(L.songket){for(let k=0;k<3;k++){const s=1-k*.3;g.globalAlpha=k?1:.95;g.lineWidth=.07;g.beginPath();g.moveTo(x-.7*s,y);g.lineTo(x,y-2.1*s);g.lineTo(x+.7*s,y);g.closePath();k===2?g.fill():g.stroke()}g.save();g.scale(1,1);bunga(g,x,y-.75,.3);g.restore()}else{g.lineWidth=.1;g.beginPath();g.moveTo(x-.68,y);g.lineTo(x-.68,y-.8);g.quadraticCurveTo(x-.6,y-1.4,x,y-1.9);g.quadraticCurveTo(x+.6,y-1.4,x+.68,y-.8);g.lineTo(x+.68,y);g.stroke();bunga(g,x,y-.65,.42)}}
    g.globalAlpha=1;g.fillRect(2.6,8.2,31,.09);for(let i=0;i<74;i++)kuntum(g,3+i*.42,8.55,.16);
    for(let i=0;i<14;i++)for(let j=0;j<5;j++){const x=36.5+i*2.15+(j%2)*1.07,y=1+j*1.75;if(r()>(x-33)/16)continue;const s=(L.songket?.8:.66)*(.8+Math.min(1,(x-34)/22)*.35);L.songket?bunga(g,x,y,s):bintang(g,x,y,s);kuntum(g,x+1.07,y,.22)}}
  // pintu dan tingkap
  g.strokeStyle=L.gelap?'rgba(235,225,205,.7)':'#9aa3ad';g.lineWidth=.06;for(const x of[6.1,21.8,37.6,57.6])if(!(L.tanpaTingkap&&x>7)){g.beginPath();g.roundRect(x,3.1,1.05,2.4,.2);g.stroke()}if(L.tanpaTingkap){g.beginPath();g.roundRect(40,1.6,4.2,3.9,.1);g.stroke()}
  const W=18.2,x0=8.9,A=LOGO.airlines,k=W/1008;tulis(x0,W,()=>{g.save();g.translate(x0,4.42);g.scale(k,k*1.2);g.translate(-16,-544);g.fillStyle=L.t;g.fill(P(A[2][0]));g.restore();
    g.fillStyle=L.t;const SW=L.sub==='CARGO'?6.6:0;if(cermin){if(SW){teks(g,'CARGO',x0+W-SW-.1,5.85,SW,1.15);g.fillStyle=L.e;g.fillRect(x0+W-SW-4.4,5.36,3.4,.12)}else{g.save();g.translate(x0+W-10.6,5.05);g.scale(k*1.32,k*1.55);g.translate(-300,-583);g.fill(P(A[3][0]));g.restore();g.fillStyle=L.e;g.fillRect(x0+1,5.42,5.6,.12)}return}if(SW){teks(g,'CARGO',x0+.1,5.85,SW,1.15);g.fillStyle=L.e;g.fillRect(x0+SW+.9,5.36,3.4,.12)}else{g.save();g.translate(x0,5.05);g.scale(k*1.32,k*1.55);const q=PJ;g.translate(-300,-583);g.fill(P(A[3][0]));g.restore();g.fillStyle=L.e;g.fillRect(x0+11.5,5.42,6,.12)}});
  if(L.extra){const x=L===LIVERY.city?25.2+3.6:28.9;const w2=L===LIVERY.city?7.6:9;tulis(x,w2,()=>{g.fillStyle=L.xw;teks(g,L.extra[0],x,3.3,w2,1.15);if(L.extra[1]){g.fillStyle=L===LIVERY.auto?L.e:L.t;teks(g,L.extra[1],x,4.0-.05,w2,1.15)}})}
  if(!L.tanpaTingkap){g.fillStyle=L.gelap?'#0a0b0e':'#222a36';for(let x=7.9;x<56.6;x+=.535)if(![21.8,37.6].some(d=>x>d-.4&&x<d+1.3)){g.beginPath();g.roundRect(x,3.62,.24,.42,.1);g.fill();if(L.gelap){g.strokeStyle='rgba(230,210,170,.55)';g.lineWidth=.035;g.stroke()}}}
  // cermin kokpit
  g.fillStyle='#0b0e13';g.beginPath();g.moveTo(1.55,3.7);g.quadraticCurveTo(2.3,2.75,3.4,2.45);g.quadraticCurveTo(4.5,2.35,4.75,3.15);g.quadraticCurveTo(4.7,3.95,4,4.1);g.lineTo(1.9,4.25);g.closePath();g.fill();g.strokeStyle=L.gelap?'rgba(225,215,195,.55)':'#59616c';g.lineWidth=.06;if(L.gelap)g.stroke();g.beginPath();g.moveTo(2.75,2.62);g.lineTo(2.95,4.15);g.moveTo(3.75,2.42);g.lineTo(3.95,4.1);g.stroke();
}
export function badan(k){const w=2048*skala,h=1024*skala,c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d'),L=LIVERY[k];for(const q of[0,1]){g.save();g.beginPath();g.rect(0,q*h/2,w,h/2);g.clip();g.translate(0,q*h/2);g.scale(w/PJ,h/2/LK);sisi(g,L,q===0);g.restore()}return c}
