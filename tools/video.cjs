// FPS=60 node tools/video.cjs tools/video-ep1.json <folder keluar> [id,...] : rakam bingkai JPEG 1080x1920 dengan jam maya, untuk video menegak
const http=require('http'),fs=require('fs'),path=require('path'),{chromium}=require('playwright'),akar=path.join(__dirname,'..');
const[,,fail,keluar,pilih,had]=process.argv,W=+(process.env.W||1080),H=+(process.env.H||1920),FPS=+(process.env.FPS||30);
let V=JSON.parse(fs.readFileSync(fail));if(pilih)V=pilih.split(',').map(i=>V.find(v=>v.id===i));
const jenis={'.js':'text/javascript','.html':'text/html','.json':'application/json','.svg':'image/svg+xml','.css':'text/css'};
const s=http.createServer((q,r)=>{const f=path.join(akar,decodeURIComponent(q.url.split('?')[0]));if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.statusCode=404;return r.end()}r.setHeader('content-type',jenis[path.extname(f)]||'application/octet-stream');r.end(fs.readFileSync(f))});
s.listen(0,async()=>{const t0=Date.now(),L=(...a)=>console.log(((Date.now()-t0)/1000).toFixed(0),...a),b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--disable-gpu-sandbox','--no-sandbox']}),p=await b.newPage({viewport:{width:W,height:H}});
 p.on('pageerror',e=>L('RALAT',e.message));await p.goto(`http://localhost:${s.address().port}/index.html?uji&sel=26&masa=siang`,{timeout:90000});await p.waitForFunction('window.A',null,{timeout:420000});
 await p.addStyleTag({content:'body>*:not(#kanvas){display:none!important}#kanvas{visibility:visible!important}'});L('sedia');
 await p.evaluate(()=>{window.VT=performance.now();performance.now=()=>window.VT});let kini='';
 for(const v of V){const dir=path.join(keluar,v.id);fs.mkdirSync(dir,{recursive:true});const N=Math.min(had?+had:1e9,Math.round(v.d*FPS)),m=v.m||'siang',k=m+(v.hujan||0);
  if(k!==kini){kini=k;await p.evaluate(([m,h])=>{A.cuaca(!!h);A.set(m)},[m,v.hujan]);await p.waitForTimeout(2500)}
  await p.evaluate(v=>{const ac=v.acara||'b';if(A.kiniAc!==ac){A.kiniAc=ac;A.acara(ac)}if(ac==='p'){A.acara('p');A.RM.tukar('p',-(v.t0||0))}
   const a=v.k;window.KM=u=>{/* Catmull-Rom atas kunci kamera, laju rata dengan hujung lembut */const n=a.length-1,e=v.rata?u:u+(-Math.sin(2*Math.PI*u)/(2*Math.PI))*.55,x=Math.min(n-1e-6,Math.max(0,e*n)),i=Math.floor(x),f=x-i,q=j=>a[Math.max(0,Math.min(n,j))],z=(A0,B,C,D)=>.5*(2*B+(C-A0)*f+(2*A0-5*B+4*C-D)*f*f+(3*B-A0-3*C+D)*f*f*f);return[0,1].map(g=>[0,1,2].map(c=>z(q(i-1)[g][c],q(i)[g][c],q(i+1)[g][c],q(i+2)[g][c])))};
   const[P,T]=KM(0);A.res(225);for(let i=0;i<3;i++)A.ambil(P,T,v.fov||48);A.res(Math.min(innerWidth,innerHeight));A.ambil(P,T,v.fov||48)},v);
  for(let i=0;i<N;i++){if(process.env.TITIK&&!(+process.env.TITIK>1?Array.from({length:+process.env.TITIK},(_,j)=>Math.round(j*(N-1)/(process.env.TITIK-1))):[0,N>>1,N-1]).includes(i))continue;const f=path.join(dir,String(i).padStart(4,'0')+'.jpg');
   const d=await p.evaluate(([u,dt,simpan])=>{window.VT+=dt;const[P,T]=KM(u);A.C.position.set(...P);A.K.target.set(...T);A.lukis(window.VT);return simpan?document.getElementById('kanvas').toDataURL('image/jpeg',.92):''},[v.d*FPS>1?i/(Math.round(v.d*FPS)-1):0,1000/FPS,!fs.existsSync(f)]);
   if(d)fs.writeFileSync(f,Buffer.from(d.split(',')[1],'base64'));if(process.env.TITIK||i%30===0)L(v.id,i,'/',N)}
  L('siap',v.id)}
 await b.close();s.close()});
