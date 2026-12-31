// Ambil gambar galeri terus daripada paparan 3D, 3200 x 1800, kemudian kecilkan dengan tools/gambar.py.
//   python3 -c "import sys,json;sys.path.insert(0,'tools');from pandangan import PANDANGAN as P;print(json.dumps(P))" > pandangan.json
//   node tools/galeri.cjs pandangan.json <folder keluar> [id ...]
const http=require('http'),fs=require('fs'),path=require('path'),{chromium}=require('playwright'),akar=path.join(__dirname,'..');
const[,,fail,keluar,...pilih]=process.argv,V=JSON.parse(fs.readFileSync(fail)).filter(v=>!pilih.length||pilih.includes(v.id));fs.mkdirSync(keluar,{recursive:true});
const urut={siang:0,senja:1,malam:2};V.sort((a,b)=>urut[a.m||'siang']-urut[b.m||'siang']||(a.hujan||0)-(b.hujan||0)||(a.acara||'b').localeCompare(b.acara||'b'));
const jenis={'.js':'text/javascript','.html':'text/html','.json':'application/json','.svg':'image/svg+xml','.css':'text/css'};
const s=http.createServer((q,r)=>{const f=path.join(akar,decodeURIComponent(q.url.split('?')[0]));if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.statusCode=404;return r.end()}r.setHeader('content-type',jenis[path.extname(f)]||'application/octet-stream');r.end(fs.readFileSync(f))});
s.listen(0,async()=>{const t0=Date.now(),b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']}),p=await b.newPage({viewport:{width:1600,height:900}});
  p.on('pageerror',e=>console.log('RALAT',e.message));await p.goto(`http://localhost:${s.address().port}/index.html?uji&masa=siang`,{timeout:90000});await p.waitForFunction('window.A',null,{timeout:420000});
  await p.addStyleTag({content:'body>*:not(#kanvas){display:none!important}#kanvas{visibility:visible!important}'});/* saat orang ramai dikunci pada hayunan penuh supaya kaki dan tangan tidak rapat */await p.evaluate(()=>{const g=A.RM.gerak;A.RM.gerak=(t,m)=>g(A.saat??.22,m)});console.log('sedia',(Date.now()-t0)/1000);let kini='';
  for(const v of V){const m=v.m||'siang',k=m+(v.hujan||0);if(k!==kini){kini=k;await p.evaluate(([m,h])=>{A.cuaca(!!h);A.set(m)},[m,v.hujan]);await p.waitForTimeout(2500)}
    // tegak: garis menegak kekal tegak seperti lensa arkitek. t0 = saat perarakan sudah berjalan
    const d=await p.evaluate(v=>{const t=A.TEMPAT.find(q=>q.id===(v.dari||v.id))||{},P=v.p||t.p,T=v.t||t.t,f=2*Math.atan(10.125/(v.lens||35))*180/Math.PI,ac=v.acara||'b';if(A.kiniAc!==ac){A.kiniAc=ac;A.acara(ac)}if(ac==='p'){A.acara('p');A.RM.tukar('p',-(v.t0||0))}
      A.res(225);for(let i=0;i<3;i++)A.ambil(P,T,f);A.res(1800);A.ambil(P,T,f);return document.getElementById('kanvas').toDataURL('image/jpeg',.95)},v);
    fs.writeFileSync(path.join(keluar,v.id+'.jpg'),Buffer.from(d.split(',')[1],'base64'));console.log(v.id,((Date.now()-t0)/1000).toFixed(0))}
  await b.close();s.close()});
