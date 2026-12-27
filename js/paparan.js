// Paparan 3D: kamera, bayang, masa, trafik, label dan panel.
import * as THREE from 'three';
import {OrbitControls} from '../vendor/OrbitControls.js';
import {FontLoader} from '../vendor/FontLoader.js';
import {bina,TEMPAT} from './pelan.js';
import {laluanTrafik} from './kit.js';
import {pasang,jasad,hadTekstur,malam,U,lupa,guna} from './dunia.js';
import {langit,MASA} from './langit.js';
import {dekat} from './dekat.js';
import {petaCahaya} from './cahaya.js';
import {sinema} from './sinema.js';
const $=s=>document.querySelector(s),V=(a)=>new THREE.Vector3(...a);
const fon=matchMedia('(pointer:coarse)').matches,tenang=matchMedia('(prefers-reduced-motion:reduce)').matches;
const q=new URLSearchParams(location.search),uji=q.has('uji');
const Q={jarak:fon?.75:1.35,bayang:fon?2048:4096,pr:Math.min(devicePixelRatio,fon?1.75:2),aniso:fon?4:12,tek:fon?1024:4096};
const rehat=()=>new Promise(r=>uji?r():requestAnimationFrame(()=>setTimeout(r,0)));
export async function mula(kemas,o={}){if(o.ringan)Object.assign(Q,{jarak:.5,bayang:1024,pr:Math.min(devicePixelRatio,1.15),aniso:2,tek:512});hadTekstur(Q.tek);
  const kanvas=$('#kanvas');const R=new THREE.WebGLRenderer({canvas:kanvas,antialias:!!o.ringan,powerPreference:'high-performance',preserveDrawingBuffer:uji});
  R.setPixelRatio(uji?1:Q.pr);R.toneMapping=THREE.NeutralToneMapping;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;R.info.autoReset=!!o.ringan;guna(R);
  const S=new THREE.Scene(),C=new THREE.PerspectiveCamera(42,1,2,26000);S.fog=new THREE.FogExp2(0xffffff,.0001);
  kemas(.04,'Memuat fail');
  const font=new FontLoader().parse(await fetch('vendor/montserrat_bold.typeface.json').then(r=>r.json()));const g=bina(font,{siap:jasad(S,Q),dekat:!o.ringan});let r,i=0;while(!(r=g.next()).done){kemas(.08+.05*i++,r.value);await rehat()}const w=r.value;
  const p=pasang(w,S,Q);i=0;while(!(r=p.next()).done){i++;if(i%3===0){kemas(Math.min(.92,.58+i*.007),'Menyiapkan bahan dan cahaya');await rehat()}}const D=r.value;lupa();
  const DK=o.ringan?null:dekat(w,D,S,{fon});
  // langit, matahari
  const L=langit();S.add(L);const sun=new THREE.DirectionalLight(0xffffff,3);sun.castShadow=true;sun.shadow.mapSize.set(Q.bayang,Q.bayang);sun.shadow.bias=-.0004;sun.shadow.normalBias=.6;S.add(sun,sun.target);
  const pm=new THREE.PMREMGenerator(R);let envRT=null,T=MASA.siang,nama='';
  const F=o.ringan?null:sinema(R,S,C,sun,L,U,fon?{sampel:2,ao:7,kabus:8,pantul:16}:{sampel:4,ao:12,kabus:18,pantul:34,kabur:1});
  // cahaya malam pada jalan, tanah dan bangunan dibakar ke satu peta; kepala lampu kekal kelihatan dari jauh
  petaCahaya(w,o.ringan||fon?1536:3072);
  const kol=(()=>{const n=w.lamps.length,p=new Float32Array(n*3),c=new Float32Array(n*3);w.lamps.forEach(([x,z,a,k],i)=>{const t=k==='lampu';p.set(t?[x+Math.cos(a)*2.5,9.4,z-Math.sin(a)*2.5]:[x,3.95,z],i*3);c.set(t?[1,.78,.50]:[1,.70,.40],i*3)});const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('color',new THREE.BufferAttribute(c,3));
    const m=new THREE.ShaderMaterial({uniforms:{uH:{value:900},uK:{value:1}},vertexColors:true,transparent:true,depthWrite:false,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneFactor,blendSrcAlpha:THREE.ZeroFactor,blendDstAlpha:THREE.OneFactor,vertexShader:'uniform float uH;varying vec4 vC;void main(){vec4 q=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;gl_Position.z-=.0004*gl_Position.w;float s=1.5*uH/max(-q.z,1.);gl_PointSize=clamp(s,3.,30.);vC=vec4(color,clamp(s/2.,.75,1.)*smoothstep(12.,60.,-q.z));}',fragmentShader:'uniform float uK;varying vec4 vC;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vC.rgb*vC.a*uK*(smoothstep(1.,0.,r)*.35+smoothstep(.45,.1,r)*2.2),0.);}'});const o=new THREE.Points(g,m);o.frustumCulled=false;o.renderOrder=4;S.add(o);return o})();
  // lampu limpah waktu malam: masjid, gerbang dan HQ
  const limpah=[[-60,14,150,5.2e4,320],[150,14,110,4.2e4,320],[20,40,30,9e3,140],[-2350,24,0,4.2e4,260],[-2228,24,0,3.4e4,260],[-430,12,60,3.4e4,320]].map(([x,y,z,i,d])=>{const o=new THREE.PointLight(0xffd9a4,0,d,2);o.position.set(x,y,z);o.userData.i=i;S.add(o);return o});
  // trafik
  const jln=[];for(const P of laluanTrafik(w)){const p=P.p;let l=0;const s=[0];for(let i=1;i<p.length;i++)s.push(l+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));if(l>50)jln.push({...P,l,s,hujung:Math.hypot(p[0][0]-p.at(-1)[0],p[0][1]-p.at(-1)[1])>3})}
  const di=(P,d,o)=>{const s=P.s;let a=0,b=s.length-1;while(b-a>1){const m=a+b>>1;s[m]<=d?a=m:b=m}const A=P.p[a],B=P.p[b],t=(d-s[a])/(s[b]-s[a]||1);const dx=B[0]-A[0],dz=B[1]-A[1],l=Math.hypot(dx,dz)||1;return[A[0]+dx*t+dz/l*-o,A[1]+dz*t+dx/l*o,(A[2]||0)+((B[2]||0)-(A[2]||0))*t,Math.atan2(-dz,dx)]};
  const krt=[];{let s=9;const r=()=>(s=(s*16807)%2147483647)/2147483647;const LR={blv:[-2.6,1.1,5.1],d4:[2.6,6.4],d2:[2.4],lokal:[1.8],hw:[-3.6,.4,4.4]};const WR=[[.92,.92,.9],[.07,.07,.08],[.55,.57,.6],[.75,.77,.79],[.5,.06,.06],[.1,.17,.36],[.28,.29,.31]];for(const P of jln){const n=P.n||Math.round(P.l/(P.t==='hw'?46:P.t==='blv'?48:P.t==='d4'?42:95));const sh=P.sehala&&P.t==='d4';for(let i=0;i<n;i++){const L=P.lorong||(sh?[-6.6,-2.4,2.4,6.4]:LR[P.t]);let o=L[r()*L.length|0],b=1;if(!P.sehala&&r()<.5){b=-1}krt.push({P,d:r()*P.l,o,b,v:(P.laju?27:P.t==='lokal'?6:13)*(.85+r()*.3),k:r()<.05&&P.t!=='lokal'?'bas':r()<.45?'suv':'sedan',c:WR[r()*7|0],y:P.t==='lokal'?.32:.36})}}}
  const gm={};for(const k of['sedan','suv','bas']){const L=krt.filter(x=>x.k===k);gm[k]={L,m:D.gt(k==='bas'||!fon?k:k+'_jauh',0,false).map(([ge,mt])=>{const o=new THREE.InstancedMesh(ge,mt,L.length);L.forEach((x,i)=>o.setColorAt(i,new THREE.Color(...x.c)));o.frustumCulled=false;o.castShadow=false;o.receiveShadow=true;S.add(o);return o})}}
  // cahaya lampu depan kenderaan di atas jalan: dua jalur yang melebar dan memudar ke hadapan
  const lg=new THREE.CanvasTexture((()=>{const c=document.createElement('canvas');c.width=128;c.height=64;const x=c.getContext('2d'),I=x.createImageData(128,64);for(let j=0;j<64;j++)for(let i=0;i<128;i++){const u=i/127,v=(j-31.5)/31.5;let s=0;for(const o of[-.16,.16]){const W=.10+.62*u;s+=Math.exp(-(((v-o*(1+u*.6))/W)**2)*2.4)}const f=Math.min(1,u/.05)*Math.pow(1-u,1.5)*Math.min(1,(1-Math.abs(v))/.25);const k=(j*128+i)*4;I.data[k]=I.data[k+1]=I.data[k+2]=255;I.data[k+3]=Math.min(255,s*f*150)}x.putImageData(I,0,0);return c})());
  const sul=new THREE.InstancedMesh(new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:lg,color:0xfff2dc,transparent:true,blending:THREE.CustomBlending,blendSrc:THREE.SrcAlphaFactor,blendDst:THREE.OneFactor,blendSrcAlpha:THREE.ZeroFactor,blendDstAlpha:THREE.OneFactor,depthWrite:false,opacity:.26,polygonOffset:true,polygonOffsetFactor:-4}),krt.length);sul.frustumCulled=false;sul.renderOrder=3;sul.visible=false;S.add(sul);const msl=new THREE.Matrix4(),v3=new THREE.Vector3(),sk=new THREE.Vector3(22,1,8);krt.forEach((x,i)=>x.i=i);
  const trn=[];{const P={p:w.rel.p,s:[0],l:0};for(let i=1;i<P.p.length;i++)P.s.push(P.l+=Math.hypot(P.p[i][0]-P.p[i-1][0],P.p[i][1]-P.p[i-1][1]));for(let i=0;i<6;i++)for(let k=0;k<4;k++)trn.push({P,d:P.l*i/6+k*20,b:i%2?1:-1,o:-2.2})}
  const mt=D.gt('tren',0,false).map(([ge,m])=>{const o=new THREE.InstancedMesh(ge,m,trn.length);trn.forEach((x,i)=>o.setColorAt(i,new THREE.Color(1,1,1)));o.frustumCulled=false;o.castShadow=true;S.add(o);return o});
  const kt=[];for(let i=0;i<2;i++){const o=new THREE.Group();for(const[ge,m]of D.gt('pesawat',0,true))o.add(new THREE.Mesh(ge,m));S.add(o);kt.push(o)}const ra=-.976,rc=Math.cos(ra),rs=Math.sin(ra),lap=(a,b)=>[3100+a*rc+b*rs,150-a*rs+b*rc];
  const mx=new THREE.Matrix4(),qq=new THREE.Quaternion(),up=V([0,1,0]),one=V([1,1,1]),skl=V([1,1,1]);let lap0=0;
  const gerak=t=>{const dt=t-lap0;if(dt<.03&&lap0)return;lap0=t;for(const k in gm){const G=gm[k];G.L.forEach((x,i)=>{const d=((x.d+x.v*t)%x.P.l+x.P.l)%x.P.l,e=x.P.sehala?d:x.b>0?d:x.P.l-d;const s=di(x.P,e,x.P.sehala?x.o:-x.b*x.o);qq.setFromAxisAngle(up,s[3]+(x.b<0&&!x.P.sehala?Math.PI:0));mx.compose(V([s[0],x.y+s[2],s[1]]),qq,x.P.hujung?skl.setScalar(Math.min(1,.001+Math.min(e,x.P.l-e)/7)):one);for(const m of G.m)m.setMatrixAt(i,mx);if(sul.visible){const h=s[3]+(x.b<0&&!x.P.sehala?Math.PI:0);msl.compose(v3.set(s[0]+Math.cos(h)*13,x.y+s[2]+.1,s[1]-Math.sin(h)*13),qq,sk);sul.setMatrixAt(x.i,msl)}});for(const m of G.m)m.instanceMatrix.needsUpdate=true}if(sul.visible)sul.instanceMatrix.needsUpdate=true;
    trn.forEach((x,i)=>{const d=((x.d+x.b*17*t)%x.P.l+x.P.l)%x.P.l,s=di(x.P,d,x.b*2.2);qq.setFromAxisAngle(up,s[3]);mx.compose(V([s[0],s[2]-w.rel.turun+.02,s[1]]),qq,one);for(const m of mt)m.setMatrixAt(i,mx)});for(const m of mt)m.instanceMatrix.needsUpdate=true;
    // seekor mendarat, sebuah berlepas
    {const u=(t%64)/64,o=kt[0];const a=2600-u*3600,h=a>900?(a-900)*.052:0;const[x,z]=lap(a,-620);o.position.set(x,.3+h,z);o.rotation.set(0,ra+Math.PI,0,'YXZ');o.rotateZ(h>4?.045:0);o.visible=a>-900}
    {const u=((t+28)%70)/70,o=kt[1];const a=1100-3900*u*u,h=a<-300?((-300-a)**1.12)*.075:0;const[x,z]=lap(a,620);o.position.set(x,.3+h,z);o.rotation.set(0,ra+Math.PI,0,'YXZ');o.rotateZ(h>1?.16:0)}};
  // kamera
  const K=new OrbitControls(C,kanvas);K.enableDamping=true;K.dampingFactor=.07;K.maxPolarAngle=1.535;K.minDistance=24;K.maxDistance=5200;K.zoomToCursor=true;K.screenSpacePanning=false;K.rotateSpeed=.6;K.zoomSpeed=.8;
  let terbang=null,auto=0;const kf=new THREE.Vector3(),kt0=new THREE.Vector3();
  const pergi=(t,cepat)=>{const p=V(t.p),g=V(t.t);if(innerWidth<760){const d=p.clone().sub(g);p.copy(g).addScaledVector(d,1.32)}if(cepat){C.position.copy(p);K.target.copy(g);K.update();return}const a=C.position.clone(),b=K.target.clone(),L=a.distanceTo(p);terbang={a,b,p,g,t:0,T:tenang?.01:Math.min(4.2,1.5+L/1400),h:Math.min(620,L*.16)}};
  K.addEventListener('start',()=>{terbang=null;auto=0;document.body.classList.remove('lawat')});
  // masa
  const set=n=>{if(n===nama)return;nama=n;T=MASA[n];L.set(T);F?.gaya(n);malam(T.m);const s=L.u.sun.value;sun.color.setRGB(...T.sc);sun.intensity=T.si;S.fog.color.setRGB(...T.fog);S.fog.density=T.fd;R.toneMappingExposure=T.ex;for(const o of limpah)o.intensity=o.userData.i*T.m*(F?.2:1);kol.visible=T.m>.5;sul.visible=T.m>.5;lap0=0;kol.material.uniforms.uK.value=T.m>1?(F?1:.45):.35;sul.material.opacity=T.m>1?.26:.1;L.u.disk.value=0;
    // persekitaran diambil dari tengah tasik supaya kaca memantulkan bandar sebenar
    const f=S.fog.density;S.environment=null;const hs=[];for(const c of D.sel){for(const o of c.b){o.visible=!!(c.J[1]>1e8);}for(const o of c.a)o.visible=false;c.s=-1}const s1=new THREE.Scene();s1.add(L);if(envRT)envRT.dispose();const e0=pm.fromScene(s1,0,.1,200);S.add(L);S.environment=e0.texture;S.environmentIntensity=T.env;R.shadowMap.needsUpdate=true;bay(true);const e1=pm.fromScene(S,0,1,20000,{size:256,position:new THREE.Vector3(-120,95,-120)});envRT=e1;S.environment=e1.texture;e0.dispose();L.u.disk.value=1;by.r=0;S.environmentIntensity=T.env};
  // bayang ikut pandangan
  const by={x:0,z:0,r:0};const bay=(paksa)=>{const d=C.position.distanceTo(K.target);let r=paksa?1500:Math.max(90,Math.min(2100,d*1.05));C.getWorldDirection(kf);const h=Math.min(r*.55,d*.55);const x=paksa?-300:C.position.x+(K.target.x-C.position.x)*.8+kf.x*h*.2,z=paksa?0:C.position.z+(K.target.z-C.position.z)*.8+kf.z*h*.2;if(!paksa&&Math.abs(Math.log(r/(by.r||1)))<.16&&Math.hypot(x-by.x,z-by.z)<by.r*.12)return;by.x=x;by.z=z;by.r=r;const s=L.u.sun.value,c=sun.shadow.camera;const tx=2*r/Q.bayang;c.left=c.bottom=-r;c.right=c.top=r;c.near=10;c.far=r*3+2600;sun.target.position.set(Math.round(x/tx)*tx,0,Math.round(z/tx)*tx);sun.position.copy(sun.target.position).addScaledVector(s,r*1.4+1100);sun.shadow.normalBias=Math.min(2.2,tx*1.6);c.updateProjectionMatrix();sun.target.updateMatrixWorld();R.shadowMap.needsUpdate=true};
  // label
  const lab=$('#label');const LB=TEMPAT.filter(t=>t.id!=='bandar').map(t=>{const b=document.createElement('button');b.className='pin';b.textContent=t.nama;b.tabIndex=-1;b.onclick=()=>pilih(t.id);lab.append(b);return{t,b,p:V([t.t[0],Math.max(t.t[1]*1.6,26)+({hq:215,hospital:30,gerbang:28,kondo:75,mall:14}[t.id]||0),t.t[2]]),w:0}});
  const v=new THREE.Vector3();const label=()=>{const on=document.body.classList.contains('nama');lab.hidden=!on;if(!on)return;const W=kanvas.clientWidth,H=kanvas.clientHeight,ps=[];const a=LB.map(l=>{v.copy(l.p).project(C);return{l,x:(v.x*.5+.5)*W,y:(-v.y*.5+.5)*H,z:v.z,d:C.position.distanceTo(l.p)}}).sort((a,b)=>a.d-b.d);for(const e of a){const{l}=e;if(!l.w)l.w=l.b.offsetWidth||90;const hw=l.w/2+4;const ok=e.z<1&&e.x>hw&&e.x<W-hw&&e.y>74&&e.y<H-120&&e.d<5200&&e.d>140&&!ps.some(p=>Math.abs(p.x-e.x)<p.hw+hw&&Math.abs(p.y-e.y)<38);l.b.style.visibility=ok?'visible':'hidden';if(ok){ps.push({x:e.x,y:e.y,hw});l.b.style.transform=`translate(${e.x|0}px,${e.y|0}px) translate(-50%,-100%)`}}};
  // panel
  let kini='bandar';const pilih=(id,cepat)=>{const t=TEMPAT.find(x=>x.id===id)||TEMPAT[0];kini=t.id;pergi(t,cepat);document.dispatchEvent(new CustomEvent('tempat',{detail:t}))};
  const saiz=()=>{const W=innerWidth,H=innerHeight;R.setSize(W,H,false);C.aspect=W/H;C.fov=W<H?52:40;C.updateProjectionMatrix();kol.material.uniforms.uH.value=R.getDrawingBufferSize(new THREE.Vector2()).y*C.projectionMatrix.elements[5]*.5;LB.forEach(l=>l.w=0)};addEventListener('resize',saiz);saiz();
  kemas(.95,'Menyalakan matahari');await rehat();pergi(TEMPAT[0],true);gerak(.01);set(q.get('masa')||'siang');
  let tl=performance.now(),jam=0,ms=16,pr=Q.pr,bil=0,bq=0;
  // resolution: 0 ikut kemampuan peranti, selain itu bilangan piksel pada sisi pendek skrin
  let tetap=0;const hadP=Math.min(R.capabilities.maxTextureSize,R.getContext().getParameter(R.getContext().MAX_RENDERBUFFER_SIZE));
  const kira=()=>{if(!tetap)return;const W=innerWidth,H=innerHeight;pr=Math.min(tetap/Math.min(W,H),hadP/Math.max(W,H));R.setPixelRatio(pr);saiz()};
  const res=n=>{tetap=n;if(n)kira();else{pr=Q.pr;ms=20;bil=0;R.setPixelRatio(pr);saiz()}return[kanvas.width,kanvas.height]};addEventListener('resize',kira);
  const lukis=(now)=>{const dt=Math.min(.1,(now-tl)/1000);tl=now;jam+=dt;if(terbang){const f=terbang;f.t+=dt/f.T;const u=Math.min(1,f.t),e=u<.5?4*u*u*u:1-(-2*u+2)**3/2;C.position.lerpVectors(f.a,f.p,e);C.position.y+=Math.sin(e*Math.PI)*f.h;K.target.lerpVectors(f.b,f.g,e);if(u>=1){terbang=null}}else if(auto){auto+=dt;C.position.sub(K.target).applyAxisAngle(up,dt*.035).add(K.target);if(auto>9){auto=.001;const n=(TEMPAT.findIndex(t=>t.id===kini)+1)%TEMPAT.length;pilih(TEMPAT[n].id)}}
    K.update();if(C.position.y<2.4)C.position.y=2.4;const d=C.position.distanceTo(K.target);const n=Math.max(.8,Math.min(30,Math.min(d,C.position.y*2+20)*.03));if(Math.abs(n-C.near)>n*.15){C.near=n;C.updateProjectionMatrix()}
    L.position.copy(C.position);L.u.uT.value=U.masa.value=jam;if(!tenang)gerak(jam);D.upd(C.position);if(DK){C.getWorldDirection(kf);if(DK(C.position,kf))R.shadowMap.needsUpdate=true}if(!(bq++%3))bay();F?F.lukis(0,T.ex):R.render(S,C);label();
    ms+=(dt*1000-ms)*.05;if(!uji&&!tetap&&++bil>70){bil=0;if(ms>34&&pr>.9){pr=Math.max(.9,pr*.85);R.setPixelRatio(pr);saiz()}else if(ms<18&&pr<Q.pr){pr=Math.min(Q.pr,pr*1.1);R.setPixelRatio(pr);saiz()}}};
  const A={R,S,C,F,K,D,w,set,res,pilih,lukis,TEMPAT,ambil(p,t,f){terbang=null;if(f){C.fov=f;C.updateProjectionMatrix()}C.position.set(...p);K.target.set(...t);K.update();by.r=0;bq=0;lukis(performance.now());return R.info.render},lawat(){auto=.001;document.body.classList.add('lawat');const n=(TEMPAT.findIndex(t=>t.id===kini)+1)%TEMPAT.length;pilih(TEMPAT[n].id)},henti(){auto=0;document.body.classList.remove('lawat')}};
  if(!uji)R.setAnimationLoop(lukis);else lukis(performance.now());return A}
