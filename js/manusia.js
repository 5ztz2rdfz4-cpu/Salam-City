// Bentuk manusia: kepala berwajah dan berambut, badan berbahu, lengan bersiku, kaki dan kasut. Semua menghadap +x.
// d=1 untuk jarak dekat, d=0 untuk jarak sederhana (bentuk sama, muka dipermudah).
import {ell} from './kit.js';
import {BAHAN} from './bahan.js';
// 'seluar' dan 'kulit' diberi rona berbeza bagi setiap orang di dalam pelorek (lihat prop() di dunia.js)
BAHAN.tudungLembut={c:[206,190,182],r:.9};BAHAN.seluar={c:[74,76,84],r:.9};BAHAN.bibir={c:[146,84,72],r:.7};BAHAN.mata={c:[22,18,17],r:.35};BAHAN.rambut={c:[24,20,18],r:.62};
// cincin [y, separuh dalam, separuh lebar, anjak x, had depan]
export const cincin=(w,m,R,n,o={})=>{const L=R.length-1;w.loft(m,t=>{const q=R[Math.round(t*L)];return ell(q[1],q[2],n,o.e||2).map(p=>[Math.min(p[0]+(q[3]||0),q[4]??9),p[1]])},R[0][0],R[L][0],L,{yf:t=>R[Math.round(t*L)][0],cap:o.cap===undefined?m:o.cap})};
const kur=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],sil=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],nor=a=>{const l=Math.hypot(...a)||1;return a.map(v=>v/l)};
// tiub melentur dengan jejari berubah: lengan, kaki, tangan
export function tiub(w,m,P,r,n=6){const B=w.buf(m),q=B.p.length/3,d0=nor(kur(P[P.length-1],P[0])),rj=Math.abs(d0[0])<.8?[1,0,0]:[0,1,0];P.forEach((p,i)=>{const d=nor(kur(P[Math.min(P.length-1,i+1)],P[Math.max(0,i-1)])),Z=nor(sil(rj,d)),X=sil(d,Z);for(let k=0;k<=n;k++){const a=k/n*Math.PI*2,c=Math.cos(a),s=Math.sin(a),N=[0,1,2].map(j=>X[j]*c+Z[j]*s);w.v(B,...p.map((v,j)=>v+N[j]*r[i]),...N,k/n,i)}});for(let i=0;i<P.length-1;i++)for(let k=0;k<n;k++){const a=q+i*(n+1)+k,b=a+1,d=a+n+1;B.i.push(a,d+1,b,a,d,d+1)}}
export const lengan=(w,m,[a,b,c],o={})=>{const d=o.d??1,t=o.tangan||'kulit',u=nor(kur(a,b)),v=nor(kur(c,b)),g=(k)=>c.map((x,i)=>x+v[i]*k),h=a.map((x,i)=>x+u[i]*.034);if(!d){tiub(w,m,[a,b,c],[.055,.047,.035],4);tiub(w,t,[c,g(.11)],[.042,.03],4);return}
  if(o.pendek){tiub(w,m,[h,a,b],[.022,.054,.053],7);tiub(w,'kulit',[b,c],[.04,.028],6)}else tiub(w,m,[h,a,b,c],[.022,.054,.045,.034],7);tiub(w,t,[g(-.01),g(.045),g(.09),g(.128)],[.027,.04,.036,.01],6)};
export const kaki=(w,m,o={})=>{const d=o.d??1,L=o.langkah||0;for(const s of[-1,1]){const x=s*L,h=[0,.862,s*.088],k=[x*.55+.012,.47,s*.09],a=[x-.008,.085,s*.092];tiub(w,m,d?[h,[x*.25,.7,s*.09],k,a]:[h,k,a],d?[.084,.078,.058,.046]:[.084,.06,.046],d?7:4);
  if(d)w.at(x,s*.095,0,()=>cincin(w,o.kasut||'hitam',[[0,.135,.047,.05],[.035,.135,.048,.05],[.075,.1,.044,.02],[.1,.05,.042,-.005]],7));else w.box(o.kasut||'hitam',x+.045,0,s*.092,.26,.085,.09)}};
// jenis badan: kawad (berhenti di pinggang supaya kaki bebas dihayun), baju (labuh pinggul), kurung (labuh ke buku lali)
const BD={kawad:[[.868,.118,.17],[1,.108,.154],[1.18,.127,.176],[1.33,.123,.198],[1.4,.1,.182],[1.442,.062,.088]],baju:[[.77,.13,.182],[.94,.12,.17],[1.08,.113,.16],[1.22,.126,.178],[1.34,.122,.2],[1.405,.098,.18],[1.445,.06,.088]],kurung:[[.07,.17,.2],[.34,.165,.2],[.56,.15,.196],[.565,.175,.215],[.9,.135,.182],[1.08,.112,.158],[1.24,.13,.176],[1.34,.118,.19],[1.405,.092,.165],[1.445,.06,.085]]};
export const badan=(w,m,j='baju',d=1)=>{const R=BD[j];cincin(w,m,d?R:R.filter((_,i)=>i===0||i===R.length-1||i===R.length-3||i===R.length-4),d?10:6,{e:2.5})};
const topiJ={
  rambut:(w,d)=>{},
  songkok:(w,d,m='hitam')=>cincin(w,m,[[1.665,.114,.095],[1.762,.106,.087]],d?10:6),
  kopiah:(w,d,m='putih')=>cincin(w,m,d?[[1.662,.114,.095],[1.712,.111,.092],[1.745,.086,.071],[1.758,.04,.034]]:[[1.662,.114,.095],[1.745,.08,.066]],d?10:6),
  serban:(w,d,m='putih')=>cincin(w,m,[[1.655,.118,.1],[1.68,.142,.124],[1.725,.146,.128],[1.765,.11,.095],[1.785,.05,.045]],d?12:6),
  baret:(w,d,m='baret')=>{cincin(w,m,d?[[1.662,.113,.094],[1.69,.12,.104],[1.716,.138,.13,-.008],[1.742,.11,.105,-.014],[1.752,.05,.05,-.014]]:[[1.662,.116,.1],[1.716,.138,.13],[1.75,.08,.08]],d?11:6);if(d)w.box('emas',.12,1.685,-.045,.012,.045,.035)},
  topi:(w,d,m='putih')=>{cincin(w,m,[[1.655,.113,.094],[1.702,.116,.097],[1.738,.148,.134,-.004],[1.76,.115,.105,-.01]],d?12:6);w.box('hitam',.128,1.652,0,.075,.014,.14);if(d)w.box('emas',.118,1.69,0,.014,.04,.035)},
  besi:(w,d,m='hijauTentera')=>cincin(w,m,d?[[1.612,.128,.113,-.012],[1.645,.137,.12,-.008],[1.7,.126,.11,-.006],[1.75,.086,.076,-.006],[1.775,.035,.032,-.006]]:[[1.62,.135,.118],[1.72,.115,.1],[1.775,.04,.04]],d?11:6),
  bomba:(w,d,m='kuning')=>{cincin(w,m,[[1.648,.165,.128,-.012],[1.66,.13,.112,-.004],[1.72,.118,.1,-.004],[1.782,.05,.044,-.004]],d?11:6)}};
// kepala lengkap. o.topi = nama di atas, 'tudung' atau 'ssf'; o.warna = bahan topi
export function kepala(w,o={}){const d=o.d??1,t=o.topi||'rambut',K=t==='ssf'?'hitam':'kulit',b=(...a)=>w.box(...a);
  if(!d){cincin(w,K,[[1.43,.05,.05],[1.53,.07,.058,.018],[1.63,.096,.076,.004],[1.725,.068,.054]],6);
    if(t==='tudung')cincin(w,o.warna||'putih',[[1.24,.145,.2],[1.43,.11,.14],[1.54,.114,.104,0,.055],[1.66,.114,.098,0,.066],[1.755,.05,.045]],7);else{if(t!=='ssf')cincin(w,'rambut',[[1.56,.096,.082,-.006,-.02],[1.68,.108,.087,-.004],[1.752,.06,.05,-.006]],6);(topiJ[t==='ssf'?'besi':t])(w,0,...(t==='ssf'?['hitam']:o.warna?[o.warna]:[]))}return}
  cincin(w,K,[[1.41,.056,.058],[1.49,.05,.05],[1.535,.05,.05]],8,{cap:null});cincin(w,K,[[1.503,.036,.032,.044],[1.525,.066,.052,.026],[1.565,.086,.068,.012],[1.615,.095,.075,.005],[1.67,.094,.075,0],[1.712,.078,.062,-.004],[1.742,.044,.036,-.006]],10);
  w.beam(K,[.093,1.648,0],[.111,1.596,0],.022);for(const s of[-1,1]){if(t==='ssf'){}else{b('mata',.09,1.63,s*.031,.014,.012,.024);b('rambut',.09,1.654,s*.032,.016,.007,.036);if(t!=='tudung')b(K,0,1.598,s*.079,.032,.055,.014)}}
  if(t==='ssf'){b('kacaGelap',.088,1.618,0,.03,.045,.13);topiJ.besi(w,1,'hitam');return}b('bibir',.086,1.553,0,.014,.01,.042);
  if(t==='tudung'){cincin(w,o.warna||'putih',[[1.2,.15,.205],[1.33,.14,.2],[1.42,.112,.15,.004],[1.485,.106,.11,.012],[1.52,.112,.104,.006,.07],[1.6,.116,.1,0,.05],[1.66,.114,.098,0,.066],[1.698,.102,.088],[1.738,.074,.064],[1.76,.034,.03]],11);return}
  cincin(w,'rambut',[[1.54,.082,.07,-.012,-.05],[1.595,.102,.082,-.005,-.012],[1.65,.108,.086,-.004,.022],[1.682,.108,.087,-.004],[1.722,.093,.075,-.005],[1.756,.055,.045,-.007]],10);topiJ[t](w,1,...(o.warna?[o.warna]:[]))}
// orang berdiri lengkap. o: j badan, baju, sl seluar, topi, lengan [kanan,kiri] titik bahu-siku-pergelangan
export const TURUN=s=>[[0,1.388,s*.236],[-.012,1.13,s*.268],[.035,.9,s*.26]],ANGKAT=(s,h=1.86)=>[[0,1.39,s*.232],[.1,1.62,s*.31],[.15,h,s*.25]];
export function manusia(w,o={}){const d=o.d??1,m=o.baju||'baju',j=o.j||'baju';if(j==='kurung'){if(d)for(const s of[-1,1])w.box('hitam',.06,0,s*.08,.22,.07,.085)}else kaki(w,o.sl||'seluar',{d,langkah:o.langkah,kasut:o.kasut});badan(w,m,j,d);for(const[i,s]of[[0,-1],[1,1]]){const l=o.lengan?.[i]===undefined?TURUN(s):o.lengan[i];if(l)lengan(w,m,l,{d,pendek:o.pendek,tangan:o.tangan})}kepala(w,{d,topi:o.topi,warna:o.warna})}
