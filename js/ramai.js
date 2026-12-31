// Orang ramai dan perarakan digerakkan sepenuhnya di GPU. Setiap bahan disalin dan disuntik dengan: (1) laluan gelung perarakan,
// (2) gerak badan ikut mod: 1 kawad penuh, 2 kaki sahaja, 3 pukul dram, 4 berdiri, 5 berhimpun, 6 bersila berselawat, 7 kompang.
import * as THREE from 'three';
import {diR} from './arak.js';
const SEL=64;
// dipanggil semasa pelan dibina: orang tetap dikumpul ikut acara, templat, mod dan petak
export function sediaRamai(w){w.ramai=new Map();const q=new THREE.Matrix4(),sc=new THREE.Vector3(),qt=new THREE.Quaternion(),po=new THREE.Vector3(),up=new THREE.Vector3(0,1,0);
  w.orangTetap=(ac,n,mod,x,z,ry,k=1,c=null,y=0)=>{q.compose(po.set(x,y,z),qt.setFromAxisAngle(up,ry),sc.set(k,k,k)).premultiply(w.M);const e=q.elements,key=ac+'|'+n+'|'+mod+'|'+Math.floor(e[12]/SEL)+','+Math.floor(e[14]/SEL);let a=w.ramai.get(key);if(!a)w.ramai.set(key,a=[]);for(let i=0;i<16;i++)a.push(e[i]);a.push(...(c||[1,1,1]))}}
const GLSL=(laluan,mod,bayang)=>`uniform float uD,uRL,uN,uJam;uniform vec3 uSn;uniform sampler2D uR;float gY,hR;
mat4 arakM(){mat4 M=instanceMatrix;hR=fract(sin(dot(M[3].xz,vec2(12.9898,78.233)))*43758.5453);
${laluan?`float f=mod(M[3].x+uD,uRL)/uRL*uN;int n=int(uN),i=int(f);float t=f-float(i);int j=i+1>=n?0:i+1;vec4 a=mix(texelFetch(uR,ivec2(i,0),0),texelFetch(uR,ivec2(j,0),0),t);vec2 d=normalize(mix(texelFetch(uR,ivec2(i,1),0).xy,texelFetch(uR,ivec2(j,1),0).xy,t));float l=M[3].z*a.w;gY=a.z+.36;
mat3 K=mat3(d.x,0.,d.y, 0.,1.,0., -d.y,0.,d.x)*mat3(M);return mat4(vec4(K[0],0.),vec4(K[1],0.),vec4(K[2],0.),vec4(a.x-d.y*l,M[3].y+gY,a.y+d.x*l,1.));`:`gY=M[3].y;return M;`}}
mat4 ARK;
#define instanceMatrix ARK
`;
const GERAK=mod=>mod===1||mod===2?`{float ph=uJam*6.28318+(position.z>0.?0.:3.14159),q;
if(position.y<.865&&abs(position.z)<.21){q=sin(ph);float an=q>0.?q*.66:q*.36;float c=cos(an),s=sin(an),y=transformed.y-.86;transformed=vec3(transformed.x*c-y*s,.86+transformed.x*s+y*c,transformed.z);}
${mod===1?`else if(abs(position.z)>.205&&position.y<1.43&&position.y>.78&&abs(position.x)<.2){q=-sin(ph);float an=q>0.?q*.95:q*.5;float c=cos(an),s=sin(an),y=transformed.y-1.4;transformed=vec3(transformed.x*c-y*s,1.4+transformed.x*s+y*c,transformed.z);}`:''}
transformed.y+=.018*abs(cos(ph));}`
:mod===3?`if(abs(position.z)<.36&&position.x>.1&&position.y>1.02&&position.y<1.4){float q=sin(uJam*18.85+(position.z>0.?0.:3.14159));transformed.y+=q*.075*smoothstep(.1,.45,position.x);}transformed.y+=.012*sin(uJam*12.566);`
:mod===4?`transformed.x+=position.y*.012*sin(uJam*1.3+hR*40.);`
:mod===5?`{float k=max(0.,sin(uJam*(3.2+hR*1.4)+hR*50.));transformed.y+=k*.07*step(.35,hR);float s=smoothstep(1.45,2.4,position.y);transformed.z+=s*.16*sin(uJam*(2.2+hR)+hR*30.);transformed.x+=s*.08*sin(uJam*2.9+hR*17.);}`
:mod===6?`{float a=sin(uJam*1.15+hR*.9)*.075;transformed.z+=position.y*a;}`
:mod===7?`{float a=sin(uJam*1.15)*.06;transformed.z+=position.y*a;if(position.x>.16&&position.y>.28&&position.y<.5&&position.z<.0){transformed.y+=.13+.06*sin(uJam*14.);}}`:'';
export function ramai(w,D,S,C,L,o){const A=w.arak,uk={uD:{value:0},uRL:{value:A.L},uN:{value:A.N},uJam:{value:0},uSn:{value:L.u.sun.value},uR:{value:null}};
  {const N=A.N,d=new Float32Array(N*8);for(let i=0;i<N;i++){const q=A.R[i],b=A.R[(i+1)%N],a=A.R[(i-1+N)%N],x=b[0]-a[0],z=b[1]-a[1],l=Math.hypot(x,z);d.set([q[0],q[1],q[2],q[3]],i*4);d.set([x/l,z/l,0,0],(N+i)*4)}const t=new THREE.DataTexture(d,N,2,THREE.RGBAFormat,THREE.FloatType);t.minFilter=t.magFilter=THREE.NearestFilter;t.generateMipmaps=false;t.needsUpdate=true;uk.uR.value=t}
  const bk=new Map(),suntik=(m,lal,mod)=>{const k=m.uuid+lal+mod;if(bk.has(k))return bk.get(k);const n=m.clone(),a=m.onBeforeCompile,key=m.customProgramCacheKey;n.userData=m.userData;n.onBeforeCompile=function(s,r){a.call(this,s,r);Object.assign(s.uniforms,uk);s.vertexShader=GLSL(lal,mod)+s.vertexShader.replace(/void\s+main\s*\(\s*\)\s*\{/,'void main(){ARK=arakM();').replace('#include <begin_vertex>','#include <begin_vertex>\n'+GERAK(mod))};n.customProgramCacheKey=()=>key.call(m)+'|arak'+lal+mod;bk.set(k,n);return n};
  // bayang: badan yang sama dileperkan ke tanah ikut arah matahari
  const by=new Map(),bayang=(lal,mod)=>{const k=lal+'|'+mod;if(by.has(k))return by.get(k);const m=new THREE.MeshBasicMaterial({color:0x0c1018,transparent:true,opacity:.42,depthWrite:true,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-30,blending:THREE.CustomBlending,blendSrc:THREE.SrcAlphaFactor,blendDst:THREE.OneMinusSrcAlphaFactor,blendSrcAlpha:THREE.ZeroFactor,blendDstAlpha:THREE.OneFactor,side:THREE.DoubleSide});m.depthFunc=THREE.LessDepth;
    m.onBeforeCompile=s=>{Object.assign(s.uniforms,uk);s.vertexShader=GLSL(lal,mod)+s.vertexShader.replace(/void\s+main\s*\(\s*\)\s*\{/,'void main(){ARK=arakM();').replace('#include <begin_vertex>','#include <begin_vertex>\n'+GERAK(mod)).replace('#include <project_vertex>','#include <project_vertex>\n{vec4 wp=ARK*vec4(transformed,1.);float h=max(0.,wp.y-gY);wp.xz-=uSn.xz/max(uSn.y,.32)*h;wp.y=gY+.035;mvPosition=viewMatrix*wp;gl_Position=projectionMatrix*mvPosition;}')};m.customProgramCacheKey=()=>'bayangarak'+k;by.set(k,m);return m};
  const tm=new Map(),templat=n=>{if(tm.has(n))return tm.get(n);const b=/^(kwPanji|hp|muB)/.test(n),near=D.gt(n,0,b),far=w.tpl.has(n+'_jauh')?D.gt(n+'_jauh',0,b):D.gt(n,.04,b),jj=w.tpl.has(n+'_jj')?D.gt(n+'_jj',0,b):far;const t=[near,far,jj];tm.set(n,t);return t};
  const G=[];const buat=(ac,n,mod,a,lal,info)=>{const N=a.length/19,im=new THREE.InstancedBufferAttribute(new Float32Array(N*16),16),ic=new THREE.InstancedBufferAttribute(new Float32Array(N*3),3);
    // susunan diacak supaya sebahagian sahaja boleh dilukis pada peranti kecil
    const ix=Array.from({length:N},(_,i)=>i);if(!lal&&N>40){let s=N*7+1;for(let i=N-1;i>0;i--){s=(s*16807)%2147483647;const j=s%(i+1);[ix[i],ix[j]]=[ix[j],ix[i]]}}ix.forEach((q,i)=>{for(let k=0;k<16;k++)im.array[i*16+k]=a[q*19+k];for(let k=0;k<3;k++)ic.array[i*3+k]=a[q*19+16+k]});
    const kend=mod===0,t=templat(n),mk=(L0,mt,ro)=>L0.map(([g,m])=>{const q=new THREE.InstancedMesh(g,mt(m),1);q.instanceMatrix=im;q.instanceColor=ic;q.count=ac==='p'||n==='slHabib'?N:Math.ceil(N*o.padat);q.frustumCulled=false;q.castShadow=false;q.receiveShadow=true;q.matrixAutoUpdate=false;q.visible=false;if(ro)q.renderOrder=ro;S.add(q);return q});
    const a0=mk(t[0],m=>suntik(m,lal,mod)),a1=mk(t[1],m=>suntik(m,lal,mod)),a2=t[2]===t[1]?a1:mk(t[2],m=>suntik(m,lal,mod)),sh=mk(t[1].slice(0,1),()=>bayang(lal,mod),2);G.push({ac,a0,a1,a2,sh,s:-1,bn:false,kend,...info})};
  for(const u of A.U)for(const[k,a]of u.it){const[n,m]=k.split('|');buat('p',n,+m,a,1,{lal:1,d:(u.a+u.b)/2,R:Math.max(20,(u.b-u.a)/2+18)})}
  for(const[k,a]of w.ramai){const[ac,n,m]=k.split('|');let x=0,z=0,y=0;const N=a.length/19;for(let i=12;i<a.length;i+=19){x+=a[i];y+=a[i+1];z+=a[i+2]}x/=N;y/=N;z/=N;let R=0;for(let i=12;i<a.length;i+=19)R=Math.max(R,Math.hypot(a[i]-x,a[i+2]-z));buat(ac,n,+m,a,0,{x,y,z,R:R+4})}
  A.U=null;w.ramai.clear();
  // asap dan kilat meriam upacara
  const NP=7,TM=3.4,mr=w.meriam||[],kb=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),h=g.createRadialGradient(32,32,2,32,32,32);h.addColorStop(0,'rgba(255,255,255,.9)');h.addColorStop(.5,'rgba(255,255,255,.42)');h.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=h;g.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)})();
  const asap=[];for(let i=0;i<NP*4;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:kb,transparent:true,depthWrite:false,blending:THREE.CustomBlending,blendSrc:THREE.SrcAlphaFactor,blendDst:THREE.OneMinusSrcAlphaFactor,blendSrcAlpha:THREE.ZeroFactor,blendDstAlpha:THREE.OneFactor}));s.visible=false;s.renderOrder=6;S.add(s);asap.push(s)}
  const V=1.5,fr=new THREE.Frustum(),pm=new THREE.Matrix4(),sp=new THREE.Sphere(new THREE.Vector3(),1);let acara='p',mula=0;
  const J=[[95,520],[120,900],[60,300]].map(q=>q.map(v=>v*o.jarak));
  return{V,L:A.L,panjang:A.panjang,orang:A.orang,tukar(m,t){acara=m;mula=t},
    // jarak kepala perarakan: mula betul-betul melepasi pintu Balai, sekumpulan demi sekumpulan menyusul
    kepala:t=>960+(t-mula)*V,
    gerak(t,malam){const kd=960+(t-mula)*V;uk.uD.value=kd;uk.uJam.value=t%1000;pm.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse);fr.setFromProjectionMatrix(pm);const p=C.position;
      for(const g of G){let s=3,bn=false;if(g.ac===acara){if(g.lal){const q=diR(A,g.d+kd);g.x=q[0];g.z=q[1];g.y=q[2]}sp.center.set(g.x,g.y+2,g.z);sp.radius=g.R+3;if(fr.intersectsSphere(sp)){const d=Math.max(0,Math.hypot(p.x-g.x,p.y-g.y,p.z-g.z)-g.R),j=J[g.kend?1:g.ac==='p'?0:2];s=d<j[0]?0:d<j[1]?1:2;bn=s<2&&d<j[1]*.62&&malam<.5}}
        if(s!==g.s||bn!==g.bn){g.s=s;g.bn=bn;for(const m of g.a0)m.visible=false;for(const m of g.a1)m.visible=false;for(const m of g.a2)m.visible=false;for(const m of(s===0?g.a0:s===1?g.a1:s===2?g.a2:[]))m.visible=true;for(const m of g.sh)m.visible=bn}}
      const ada=acara==='p'&&mr.length&&Math.hypot(p.x-mr[0][0],p.z-mr[0][1])<1600;for(let k=0;k<4;k++){const n=Math.floor(t/TM)-k,um=t-n*TM,m=mr[((n*5)%mr.length+mr.length)%mr.length];for(let i=0;i<NP;i++){const s=asap[k*NP+i];s.visible=!!ada&&um<11;if(!s.visible)continue;const h=(Math.sin(n*12.9+i*78.2)*43758.5)%1,e=1-Math.exp(-um*(1.6-i*.1));s.position.set(m[0]+h*2.2*e+um*.9,2.6+(1.2+i*1.1)*e+um*.35,m[1]+(1.5+i*1.5)*e);s.scale.setScalar((i?1.2:.8)+e*(3+i*.5)+um*.45);const kil=i<2&&um<.14;s.material.color.set(kil?0xffd890:malam>.5?0x59606a:0xe4e4e2);s.material.opacity=kil?1:.55*Math.max(0,1-um/11)*Math.min(1,um*9+.2)}}},
    tembak:t=>Math.floor(t/TM)}}
