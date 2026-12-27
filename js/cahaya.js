// Cahaya malam: lampu jalan, lampu taman, apron dan padang dibakar ke satu peta cahaya dari atas,
// kemudian setiap bahan (jalan, tanah, pokok, kereta, dinding) menerima cahaya daripada peta yang sama.
import * as THREE from 'three';
export const CH={tL:{value:null},uL:{value:0},uLo:{value:new THREE.Vector4()}};
// kecerahan ikut permukaan: [r,g,b,kuat]
const JENIS=[[/^apron$/,.92,.96,1,.30],[/^(padangBola|gelanggang|gelanggangHijau)$/,.94,.97,1,.60],[/^tar$/,1,.9,.74,.30],[/^(granit|granitLantai|laman|turap|turapGelap|konkrit|lantaiMarmar)$/,1,.86,.66,.26],[/^(trek|laluan|getah|kayu)$/,1,.84,.62,.24]];
export const jenisTerang=m=>JENIS.find(j=>j[0].test(m));
const JLN={blv:.46,d4:.44,d2:.38,hw:.40,lokal:.32};
export function petaCahaya(w,W){const LX=w.nx*w.cs,LZ=w.nz*w.cs,s=W/LX,H=Math.round(LZ*s);const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,W,H);
  g.setTransform(s,0,0,s,-w.ox*s,-w.oz*s);g.globalCompositeOperation='lighten';const wr=(r,gg,b,k)=>`rgb(${r*k*255|0},${gg*k*255|0},${b*k*255|0})`;
  for(const[j,p]of w.terang){g.fillStyle=wr(j[1],j[2],j[3],j[4]);g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.fill()}
  g.lineJoin=g.lineCap='round';const garis=(P,W,r,gg,b,k)=>{g.strokeStyle=wr(r,gg,b,k);g.lineWidth=W;g.beginPath();P.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.stroke()};
  for(const[a,k]of[[26,.16],[14,.42],[6,.75],[0,1]])for(const P of w.paths){const t=JLN[P.t]??.36;garis(P.p,(P.W||8)+a,1,.80,.55,t*k)}
  for(const q of w.sorot||[])for(const[a,k]of[[30,.2],[16,.5],[6,.85],[0,1]])garis(q.p,q.W+a,.94,.97,1,q.k*k);
  // kolam lampu: terang di bawah tiang, pudar lembut ke tepi
  const titik=(r,gg,b)=>{const q=document.createElement('canvas');q.width=q.height=64;const x=q.getContext('2d'),a=x.createRadialGradient(32,32,0,32,32,32);for(let i=0;i<=12;i++){const u=i/12,v=Math.pow(1-u*u,2)/(1+3.2*u*u);a.addColorStop(u,`rgba(${r},${gg},${b},${v.toFixed(3)})`)}x.fillStyle=a;x.fillRect(0,0,64,64);return q};const J=titik(255,205,140),T=titik(255,196,128),A=titik(238,244,255);
  g.globalCompositeOperation='lighter';for(const[x,z,a,k]of w.lamps){const j=k==='lampu',R=j?25:11,X=x+(j?Math.cos(a)*2.5:0),Z=z-(j?Math.sin(a)*2.5:0);g.globalAlpha=j?.40:.36;g.drawImage(j?J:T,X-R,Z-R,2*R,2*R)}
  for(const[x,z,R,k]of w.limpah||[]){g.globalAlpha=k;g.drawImage(A,x-R,z-R,2*R,2*R)}
  // pantulan lembut dari bandar sekeliling
  g.setTransform(1,0,0,1,0,0);let k=c;const kecil=[];for(const n of[4,4,4]){const q=document.createElement('canvas');q.width=Math.max(8,k.width/n|0);q.height=Math.max(8,k.height/n|0);const x=q.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(k,0,0,q.width,q.height);kecil.push(q);k=q}
  g.imageSmoothingQuality='high';g.globalAlpha=.26;g.drawImage(kecil[1],0,0,W,H);g.globalAlpha=.55;g.drawImage(kecil[2],0,0,W,H);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.NoColorSpace;t.flipY=false;t.generateMipmaps=false;t.minFilter=t.magFilter=THREE.LinearFilter;CH.tL.value=t;CH.uLo.value.set(w.ox,w.oz,1/LX,1/LZ);w.terang=null;return t}
const KOD=`{vec2 lu=(vWS.xz-uLo.xy)*uLo.zw;if(uL>0.&&lu.x>0.&&lu.x<1.&&lu.y>0.&&lu.y<1.){vec3 Lc=texture2D(tL,lu).rgb;vec3 Nw=inverseTransformDirection(normal,viewMatrix);float ty=vWS.y;float ta=exp(-max(ty-5.,0.)/11.),a=Nw.y>0.?mix(.62,1.,Nw.y):mix(.62,.22,-Nw.y);reflectedLight.directDiffuse+=diffuseColor.rgb*Lc*(uL*ta*a);}}`;
// tampal pada bahan; key wajib unik supaya program tidak bertukar
export function suluh(m,key){const asal=m.onBeforeCompile,k0=m.customProgramCacheKey;m.onBeforeCompile=function(s,r){asal.call(this,s,r);Object.assign(s.uniforms,CH);s.vertexShader='varying vec3 vWS;varying vec2 vId;\n'+s.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
{vec4 wq=vec4(transformed,1.);
#ifdef USE_INSTANCING
wq=instanceMatrix*wq;
#endif
vWS=(modelMatrix*wq).xyz;
vId=vec2(0.);
#ifdef USE_INSTANCING
vId=instanceMatrix[3].xz;
#endif
}`);s.fragmentShader='varying vec3 vWS;varying vec2 vId;uniform sampler2D tL;uniform float uL;uniform vec4 uLo;\nfloat hw(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}\n'+s.fragmentShader.replace('#include <aomap_fragment>',KOD+'\n#include <aomap_fragment>');
    const T=m.userData.tingkap;if(T){s.uniforms.uWin={value:new THREE.Vector4(...T)};s.fragmentShader=`uniform vec4 uWin;\n`+s.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
{vec2 g=vEmissiveMapUv*uWin.xy,c=floor(g);float bg=mod(floor(vWS.x/83.)*7.+floor(vWS.z/83.)*31.,997.);c+=vec2(bg*3.,bg);float p=uWin.z,fw=max(length(dFdx(g)),length(dFdy(g)));vec3 col,avg;float on;
if(uWin.w>.5){on=step(1.-p,hw(c));float t=hw(c+17.3);col=(t<.36?vec3(.86,.95,1.):mix(vec3(1.,.66,.38),vec3(1.,.84,.62),hw(c+5.7)))*mix(.22,1.,pow(hw(c+41.),1.4))*on;avg=vec3(.96,.83,.68)*p*.55;}
else{float rw=hw(vec2(c.y,bg)),zw=3.+floor(rw*5.),z=floor((c.x+floor(rw*13.))/zw),q=hw(vec2(z,c.y+3.1));on=rw<.14?0.:step(1.-p*(rw>.86?1.7:1.),q);on*=step(.07,hw(c+9.1));on=max(on,step(.955,hw(c+2.3))*.7);col=mix(vec3(1.,.76,.48),vec3(1.,.95,.86),hw(vec2(z+7.,c.y)))*mix(.38,1.,hw(vec2(z,c.y+11.)))*mix(.82,1.,hw(c+1.7))*on;avg=vec3(1.,.84,.62)*p*.80;}
totalEmissiveRadiance*=mix(col+vec3(.022,.028,.036),avg,smoothstep(.55,1.5,fw));}`)}};
  m.customProgramCacheKey=()=>(k0?.call(m)??'')+'|S'+key;return m}
