// Bunyi bandar: suasana ikut tempat yang dizoom, kenderaan dan kapal terbang yang betul-betul lalu, dan siren yang bergerak bersama kenderaannya.
// Fail dimuat hanya bila hampir diperlukan dan dilepaskan semula bila jauh, supaya memori telefon kekal rendah.
const fon=matchMedia('(pointer:coarse)').matches,HAD=fon?9:16;
let X=null,induk=null,gema=null,kuat=.8,bisu=false,hidup=false,GEL=null;const buf=new Map();
const lama=()=>{try{const v=JSON.parse(localStorage.getItem('salam-bunyi'));if(v){kuat=v.k;bisu=v.b}}catch{}};lama();
const simpan=()=>{try{localStorage.setItem('salam-bunyi',JSON.stringify({k:kuat,b:bisu}))}catch{}};
const paras=()=>{if(!X)return;const v=hidup&&!bisu&&!document.hidden?kuat*kuat*3:0;induk.gain.cancelScheduledValues(X.currentTime);induk.gain.setTargetAtTime(v,X.currentTime,v?.25:.08);
  if(v){if(X.state!=='running')X.resume().catch(()=>{})}else setTimeout(()=>{if(X&&X.state==='running'&&(!hidup||bisu||document.hidden))X.suspend().catch(()=>{})},500)};
// mesti dipanggil dalam sentuhan pengguna: pelayar tak benarkan bunyi bermula sendiri
export const buka=()=>{if(!X){const K=window.AudioContext||window.webkitAudioContext;if(!K)return;try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch{}
    X=new K({latencyHint:'playback'});const p=X.createDynamicsCompressor();p.threshold.value=-16;p.knee.value=14;p.ratio.value=5;p.attack.value=.006;p.release.value=.25;induk=X.createGain();induk.gain.value=0;induk.connect(p).connect(X.destination);
    fetch('bunyi/gelung.json').then(r=>r.json()).then(g=>GEL=g).catch(()=>{})}
  if(hidup&&!bisu)paras()};
export const aktif=v=>{hidup=v;paras()};
export const senyap=v=>{if(v!==undefined){bisu=v;simpan();if(!v)buka();paras()}return bisu};
export const aras=v=>{if(v!==undefined){kuat=v;simpan();paras()}return kuat};
document.addEventListener('visibilitychange',paras);
const muat=n=>{let b=buf.get(n);if(!b){b={n,b:null,t:0,gagal:0};buf.set(n,b);fetch(`bunyi/${n}.mp3`).then(r=>{if(!r.ok)throw Error(r.status);return r.arrayBuffer()}).then(a=>new Promise((y,t)=>X.decodeAudioData(a,y,t))).then(d=>b.b=d).catch(()=>{b.gagal=1;setTimeout(()=>buf.delete(n),15000)})}b.t=X.currentTime;return b.b};
const buang=()=>{const L=[...buf.values()].filter(b=>b.b&&!b.guna);if(buf.size>HAD)L.sort((a,b)=>a.t-b.t).slice(0,buf.size-HAD).forEach(b=>buf.delete(b.n))};
const lurus=(p,v,s)=>p.setTargetAtTime(v,X.currentTime,s);
const pan=v=>{if(X.createStereoPanner){const p=X.createStereoPanner();p.pan.value=v;return p}return X.createGain()};
// satu gelung: dua salinan bunyi yang sama, separuh pusingan berbeza, kiri dan kanan, supaya terasa luas
// suara manusia dan lagu: satu salinan sahaja, sentiasa bermula dari awal
const TUNGGAL=new Set(['azan','mengaji','selawat','palestin','mac','atc']);
class Gelung{constructor(n,luas){this.n=n;this.awal=TUNGGAL.has(n);this.luas=this.awal?0:luas;this.v=0;this.s=null;this.sunyi=0}
  mula(b){const L=GEL[this.n];this.g=X.createGain();this.g.gain.value=0;this.f=X.createBiquadFilter();this.f.type='lowpass';this.f.frequency.value=16000;this.p=pan(0);this.f.connect(this.g).connect(this.p).connect(induk);this.s=[];const o=this.awal?0:Math.random()*L;this.t0=X.currentTime;
    for(const q of this.luas?[-1,1]:[0]){const s=X.createBufferSource();s.buffer=b;s.loop=true;s.loopStart=.12;s.loopEnd=Math.min(b.duration-.01,.12+L);const c=pan(q*this.luas),g=X.createGain();g.gain.value=q?.72:1;s.connect(g).connect(c).connect(this.f);s.start(0,.12+(o+(q>0?L*.47:0))%L);this.s.push(s)}buf.get(this.n).guna=(buf.get(this.n).guna||0)+1}
  henti(){for(const s of this.s)try{s.stop()}catch{}this.p.disconnect();this.s=null;const b=buf.get(this.n);if(b)b.guna=Math.max(0,b.guna-1)}
  set(v,o={}){if(v<.004){if(this.s){lurus(this.g.gain,0,.3);if((this.sunyi+=.1)>4)this.henti()}this.v=0;return}this.sunyi=0;if(!GEL)return;const b=muat(this.n);if(!b)return;if(!this.s)this.mula(b);this.v=v;lurus(this.g.gain,v,o.c||.35);if(o.f)lurus(this.f.frequency,Math.max(200,Math.min(16000,o.f)),.2);if(o.p!==undefined&&this.p.pan)lurus(this.p.pan,Math.max(-.9,Math.min(.9,o.p)),.12);if(o.r)for(const s of this.s)lurus(s.playbackRate,o.r,.12)}}
const sekali=(n,v,o={})=>{if(v<.01||!X||X.state!=='running')return false;const b=muat(n);if(!b)return false;const s=X.createBufferSource();s.buffer=b;s.playbackRate.value=o.r||1;const g=X.createGain();g.gain.value=v;const p=pan(Math.max(-.9,Math.min(.9,o.p||0)));if(o.p1!==undefined&&p.pan){p.pan.setValueAtTime(Math.max(-.9,Math.min(.9,o.p||0)),X.currentTime);p.pan.linearRampToValueAtTime(o.p1,X.currentTime+b.duration*.8)}const f=X.createBiquadFilter();f.type='lowpass';f.frequency.value=o.f||16000;s.connect(f).connect(g).connect(p).connect(induk);const e=buf.get(n);e.guna=(e.guna||0)+1;s.onended=()=>{e.guna=Math.max(0,e.guna-1);p.disconnect()};s.start();return true};
// [bunyi, kuat, jejari m, bila] bila: s siang sahaja, m malam sahaja, tiada = sentiasa
const Z={airport:[['terminal',1,340]],satelit:[['terminal',.75,430]],hangar:[['jetjauh',.4,320]],kargo:[['jetjauh',.35,420]],spotter:[['riuh',.55,150],['budak',.4,150,'s']],'spotter-timur':[['riuh',.5,150],['budak',.35,150,'s']],
  central:[['terminal',1,250]],konvensyen:[['riuh',.9,200]],mall:[['riuh',1,240]],hq:[['pejabat',1,200],['air',.3,170]],teknologi:[['pejabat',1,300]],majlis:[['pejabat',.9,210],['air',.3,160]],niaga:[['pejabat',.7,240],['riuh',.5,240]],
  masjid:[['air',.3,270],['burung',.45,300,'s']],atc:[['jetjauh',.12,200]],ilmu:[['riuh',.45,220],['burung',.5,240,'s']],foodfest:[['pasar',1,260],['riuh',.5,240]],vip:[['jetjauh',.3,300]],ktm:[['terminal',.7,240]],depoh:[['pejabat',.2,240]],ssf:[['angin',.25,260]],loji:[['air',.7,300]],agro:[['burung',.9,420,'s'],['air',.35,300]],kediaman:[['burung',1,220,'s'],['air',.35,200]],sunnah:[['air',.4,240],['budak',.5,240,'s'],['burung',.5,260,'s']],hotel:[['riuh',.4,180],['air',.3,180]],memandu:[['jalan',.3,300]],apm:[['angin',.2,220]],dakwah:[['burung',.9,230,'s'],['riuh',.3,200,'s']],kubur:[['burung',1,260,'s'],['angin',.5,260]],showroom:[['riuh',.4,150]],auto:[['riuh',.35,220]],
  restoran:[['riuh',.8,130],['budak',.3,130,'s']],minyak:[['riuh',.25,140]],bengkel:[['riuh',.3,130]],
  selera:[['riuh',1,220],['pasar',.45,220]],pasaraya:[['riuh',.9,210]],pasar:[['pasar',1,270]],santai:[['pasar',.75,270],['budak',.6,270,'s'],['burung',.5,270,'s']],
  hospital:[['hospital',1,190]],universiti:[['riuh',.55,300],['burung',.7,300,'s']],sekolah:[['sekolah',1,290,'s']],dewan:[['budak',.7,190,'s'],['riuh',.5,190]],timur:[['sekolah',.5,420,'s'],['riuh',.4,420]],
  landed:[['burung',.8,300,'s'],['budak',.4,260,'s']],banglo:[['burung',.9,280,'s'],['air',.25,280]],kondo:[['budak',.5,230,'s'],['air',.3,230]],apartment:[['budak',.6,250,'s'],['riuh',.25,250]],
  keluarga:[['aviari',1,350,'s'],['budak',.9,350,'s'],['air',.45,320]],astaka:[['riuh',.8,220],['air',.6,300],['burung',.4,250,'s']],'sekolah-barat':[['budak',.8,320],['burung',.4,300,'s']],ternakan:[['burung',.6,420,'s'],['angin',.4,420]],falak:[['air',.35,260],['burung',.4,260,'s'],['angin',.4,300]],takungan:[['air',.6,260],['burung',.8,300,'s']],'balai-timur':[['pejabat',.4,160]],taman:[['budak',1,330,'s'],['burung',.8,330,'s'],['air',.4,300]],stadium:[['stadium',1,300]],sukan:[['budak',.9,300,'s'],['stadium',.3,300]],litar:[['stadium',.8,560]],circle:[['air',.9,170]],gerbang:[['air',.25,200]],jambatan:[['angin',.5,300],['air',.3,300]]};
// bunyi sekali-sekala: [bunyi, kuat, selang min s, selang max s, bila]
const E={airport:[['ding',.5,16,34]],satelit:[['ding',.4,18,36]],central:[['ding',.5,16,32]],sekolah:[['loceng',.6,28,55,'s']],stadium:[['sorak',.9,12,26]],mall:[['ding',.25,40,70]],hospital:[['ding',.25,30,60]],ktm:[['ding',.5,18,36]],sunnah:[['kuda',.6,9,22,'s']]};
// D: C kamera, K kawalan, T() masa, acara(), TEMPAT, jalan [[x,z,jenis]], bas, kereta, jet, udara, tren, siren, parade, lumba
export const sambung=D=>{const g=new Map(),S=(n,l=.6,k=n)=>{let s=g.get(k);if(!s)g.set(k,s=new Gelung(n,l));return s};
  const tmp=D.TEMPAT.filter(t=>Z[t.id]).map(t=>({id:t.id,x:t.t[0],z:t.t[2]}));
  const grid=new Map();for(const j of D.jalan){const k=`${Math.floor(j[0]/160)},${Math.floor(j[1]/160)}`;grid.has(k)?grid.get(k).push(j):grid.set(k,[j])}
  const hampir=(x,z)=>{const r={hw:1e9,b:1e9,l:1e9},a=Math.floor(x/160),b=Math.floor(z/160);for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)for(const q of grid.get(`${a+i},${b+j}`)||[]){const d=(q[0]-x)**2+(q[1]-z)**2,k=q[2];if(d<r[k])r[k]=d}for(const k in r)r[k]=Math.sqrt(r[k]);return r};
  // azan berkumandang sekali apabila sampai di masjid atau surau, kemudian bacaan Al-Quran
  const ibadah=[{x:0,z:0,r:330,v:1},...(D.surau||[]).map(([x,z])=>({x,z,r:150,v:.8}))];let azanT=null,azanM=null,tb=-1,sel=null;
  const nanti={},lepas=new Map(),jl=new Map();let tl=0,ke=[0,0];
  const kemas=t=>{if(!X||X.state!=='running'||!hidup||bisu)return;const dt=t-tl;if(dt<.09&&dt>=0)return;tl=t;
    const c=D.C.position,k=D.K.target,m=D.T(),mlm=m>.5,d=Math.hypot(c.x-k.x,c.y-k.y,c.z-k.z)||1,s=Math.min(d,5*c.y+220),u=s/d,px=c.x+(k.x-c.x)*u,pz=c.z+(k.z-c.z)*u,dekat=1/(1+(s/620)**2);
    let rx=-(k.z-c.z),rz=k.x-c.x;const rl=Math.hypot(rx,rz)||1;rx/=rl;rz/=rl; // arah kanan pendengar
    const e={x:c.x+(px-c.x)*.35,y:c.y*.65+1,z:c.z+(pz-c.z)*.35};
    const dari=(x,y,z)=>{const a=x-e.x,b=y-e.y,q=z-e.z,l=Math.hypot(a,b,q);return{l,p:(a*rx+q*rz)/(l+25)*.85}},sela=(o,r)=>1/(1+(o.l/r)**1.6);
    const mahu=new Map(),tambah=(n,v,p=0)=>{const q=mahu.get(n)||{v:0,p:0};q.p=(q.p*q.v+p*v)/(q.v+v||1);q.v=Math.min(1.1,q.v+v);mahu.set(n,q)};
    const bila=w=>!w||(w==='s')===!mlm;let isi=0;
    for(const z of tmp){const l=Math.hypot(z.x-px,z.z-pz);for(const[n,v,r,w]of Z[z.id]){if(!bila(w))continue;const h=Math.max(0,1-l/r);if(!h)continue;const q=Math.min(1,h*1.7)**1.3*v*dekat*(mlm&&(n==='pejabat'||n==='riuh'&&z.id!=='selera')?.45:1);tambah(n,q*.9,((z.x-px)*rx+(z.z-pz)*rz)/r*.5);isi=Math.max(isi,q)}
      for(const[i,[n,v,a,b,w]]of(E[z.id]||[]).entries()){const h=Math.max(0,1-l/260)*dekat;if(h<.25||!bila(w))continue;const key=z.id+i;nanti[key]??=t+3+Math.random()*5;if(t>nanti[key]&&sekali(n,v*Math.min(1,h*1.6),{p:Math.random()*.8-.4}))nanti[key]=t+a+Math.random()*(b-a);else if(t>nanti[key]+20)nanti[key]=t+2}}
    // jalan raya, alam dan angin
    const j=hampir(px,pz),rj=dekat*(mlm?.6:1);const vj=.85*rj/(1+(j.b/75)**1.7),vh=.95*rj/(1+(j.hw/130)**1.7),vl=.2*rj/(1+(j.l/40)**2);
    tambah('jalan',Math.max(.13*(1-dekat),vj*(1-isi*.35),vl*(1-isi*.5)));tambah('lebuhraya',vh);
    if(!mlm)tambah('burung',.22*dekat*(1-Math.min(1,vj+vh)*.8));else tambah('cengkerik',.5*dekat*(1-Math.min(1,vj+vh)*.7)*(1-isi*.6));
    tambah('angin',.32*(1-dekat)+.05+.25*Math.max(0,Math.min(1,(c.y-60)/500))*dekat);
    // hujan: kuat bila dekat dengan tanah, burung dan cengkerik senyap
    if(D.hujan?.()){tambah('hujan',.30+.42*dekat);mahu.delete('burung');mahu.delete('cengkerik')}
    // perarakan: dram dan derap but di sepanjang barisan
    const ac=D.acara();let suara=0;const lantang=(n,v,x,z,r)=>{if(v>.01){tambah(n,v,((x-px)*rx+(z-pz)*rz)/r*.5);suara=Math.max(suara,v)}};
    // masjid dan surau: azan penuh dahulu, kemudian bacaan Al-Quran
    {let b=null;for(const q of ibadah){const h=1-Math.hypot(q.x-px,q.z-pz)/q.r,v=h>0?Math.min(1,h*1.9)*dekat**.7*q.v:0;if(v>.03&&(!b||v>b.v))b={v,q}}
      if(b){const A=g.get('azan'),L=GEL?.azan||150;if(azanM!==b.q){azanM=b.q;azanT='azan'}if(azanT==='azan'&&A?.s&&X.currentTime-A.t0>L-1.5)azanT='mengaji';lantang(azanT,b.v,b.q.x,b.q.z,b.q.r)}else if(azanM&&!(g.get('azan')?.v||g.get('mengaji')?.v))azanM=null}
    if(D.parade){const P=D.parade,a=Math.max(P.x0,Math.min(P.x1,px)),l=Math.hypot(a-px,P.z-pz),jarak=(x,z)=>Math.hypot(x-px,z-pz);
      // perarakan: derap but dan dram di sepanjang laluan, pancaragam dan meriam di medan hadapan Balai Merdeka
      if(ac==='p'){let q=null,m=1e9;for(const p of D.laluan){const d=jarak(p[0],p[1]);if(d<m){m=d;q=p}}const v=dekat*Math.max(0,1-m/420)**1.4,vm=dekat**.8*Math.max(0,1-jarak(-780,-485)/620)**1.2;if(v>.01)tambah('kawad',v*(1-.6*vm),((q[0]-px)*rx+(q[1]-pz)*rz)/420);lantang('mac',vm,-780,-485,620);
        if(v>.01){nanti.p??=t+4;if(t>nanti.p&&sekali('sorak',.5*v,{p:Math.random()-.5}))nanti.p=t+13+Math.random()*12}
        const k=D.tembak();if(k!==tb){if(tb>=0&&k>tb&&vm>.02)sekali('meriam',.8*vm,{p:((-780-px)*rx+(-469-pz)*rz)/500});tb=k}}
      if(ac==='g'){const v=dekat**.7*Math.max(0,1-l/480)**1.2;lantang('palestin',v,a,P.z,480);if(v>.02)tambah('stadium',.35*v)}
      // maulid: selawat, diikuti Al-Fatihah sebagai doa, berselang-seli
      if(ac==='s'){const v=dekat**.7*Math.max(0,1-jarak(-435,-820)/420)**1.1;if(v>.01){sel??='selawat';const q=g.get(sel);if(q?.s&&X.currentTime-q.t0>GEL[sel]-1.2)sel=sel==='selawat'?'mengaji':'selawat';lantang(sel,v,-435,-820,420);tambah('riuh',.18*v)}else sel=null}}
    // menara kawalan: radio antara menara dan juruterbang
    {const q=D.TEMPAT.find(q=>q.id==='atc').t,v=dekat**.6*Math.max(0,1-Math.hypot(q[0]-px,q[2]-pz)/260)**.9;lantang('atc',.8*v,q[0],q[2],260)}
    if(suara>.05)for(const[n,q]of mahu)if(!TUNGGAL.has(n)&&n!=='kawad')q.v*=1-.6*Math.min(1,suara);
    for(const n of new Set([...g.keys(),...mahu.keys()])){if(n.includes(':'))continue;const q=mahu.get(n);S(n).set(q?q.v:0,{p:q?.p||0,f:n==='jalan'||n==='lebuhraya'?700+9000*dekat:1800+15000*dekat})}
    // kapal terbang yang sedang berlepas dan mendarat
    const gerak=(key,o,a)=>{const v0=jl.get(key),vr=v0!==undefined&&dt<.6?(o.l-v0)/dt:0;jl.set(key,o.l);return Math.max(.72,Math.min(1.4,1/(1+vr/343)))};
    for(const q of D.jet()){const o=dari(q.x,q.y,q.z),v=q.kuasa*1.15/(1+(o.l/430)**1.55);S('jet',.25,'jet:'+q.k).set(q.ada?v:0,{p:o.p,f:350+15000*Math.exp(-o.l/900),r:gerak('j'+q.k,o)*(.82+.2*q.kuasa),c:.15})}
    {const L=D.udara();for(const n of['heli','jet']){let b=null;for(const q of L)if(q.h===(n==='heli')){const o=dari(q.x,q.y,q.z);if(!b||o.l<b.l)b=o}S(n==='heli'?'heli':'jetjauh',.3,'udara:'+n).set(b?(n==='heli'?.9:1)*sela(b,260)*(1-.55*Math.min(1,suara)):0,b?{p:b.p,f:500+15000*Math.exp(-b.l/800),r:gerak('u'+n,b),c:.15}:{})}}
    // siren mengikut kenderaan kecemasan
    const kc=D.siren();for(const n of new Set(kc.map(q=>q.s))){let b=null;for(const q of kc)if(q.s===n&&q.ada){const o=dari(q.x,q.y,q.z);if(!b||o.l<b.l)b=o}S(n,.12,'siren:'+n).set(b?.62*sela(b,mlm?120:140)*Math.max(.25,dekat):0,b?{p:b.p,f:600+15000*Math.exp(-b.l/420),r:gerak('s'+n,b),c:.12}:{})}
    // kenderaan dan tren yang melintas dekat dengan pendengar
    const lalu=(L,n,r,v,had,rehat)=>{if((lepas.get(had)||0)>t)return;for(const q of L){if(!q.px&&!q.pz)continue;const o=dari(q.px,q.py||1,q.pz);if(o.l>r||(lepas.get(q)||0)>t)continue;const nm=typeof n==='string'?n:n[Math.random()*n.length|0];if(sekali(nm,v*(1-o.l/r*.55)*Math.max(.35,dekat),{p:o.p,p1:-o.p,r:.94+Math.random()*.12})){lepas.set(q,t+22);lepas.set(had,t+rehat)}return}};
    lalu(D.bas,'bas',85,.75,'b',7);lalu(D.lori,'lori',95,.7,'l',8);if(c.y<70)lalu(D.kereta,['kereta1','kereta2'],42,.55,'k',3.2);lalu(D.tren.filter(q=>q.py>-1),'tren',130,.75,'t',20);lalu(D.lumba,['lumba1','lumba2','lumba3'],Math.max(190,Math.min(620,s*.85)),1,'f',2.6);
    buang()};
  return{kemas,g,buf,info:()=>[...g].filter(([,s])=>s.v>.004).map(([k,s])=>[k,+s.v.toFixed(3)]).sort((a,b)=>b[1]-a[1])}};
export const konteks=()=>({X,induk});
