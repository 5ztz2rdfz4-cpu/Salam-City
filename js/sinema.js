// Grafik sinematik: HDR bersampel banyak, bayang sentuhan (AO), sinaran cahaya melalui kabus, pantulan jalan basah dan tasik,
// kilauan lampu, lengkung filem AgX dan gred warna ikut masa. Semua dikira daripada satu render sahaja.
import * as THREE from 'three';
// kab: ketumpatan, tinggi lapisan, jarak; bl: kilauan, am: ambang; gred: angkat bayang, kuatkan terang, tepu, kontras
export const GAYA={
 siangH:{kab:[.0011,70,1500],sin:.25,bl:.10,am:1.8,ao:1,basah:1,bayang:[.95,1.0,1.06],terang:[1.0,1.0,1.0],tepu:1.12,kon:1.12,ex:1.05},
 senjaH:{kab:[.0012,60,1200],sin:.3,bl:.15,am:1.4,ao:1,basah:1,bayang:[.92,.98,1.12],terang:[1.04,1.0,.95],tepu:1.16,kon:1.15,ex:1.1},
 malamH:{kab:[.0011,50,900],sin:.6,bl:.16,am:1.15,ao:.95,basah:1,bayang:[.96,1.0,1.07],terang:[1.03,1.0,.96],tepu:1.14,kon:1.15,ex:1.18},
 siang:{kab:[.00012,110,1700],sin:.5,bl:.07,am:3.2,ao:1,basah:0,bayang:[1.02,1.0,.985],terang:[1.03,1.005,.965],tepu:1.30,kon:1.17,ex:1.06},
 senja:{kab:[.00055,55,1500],sin:.42,bl:.13,am:1.7,ao:1,basah:.45,bayang:[.90,.98,1.14],terang:[1.06,1.0,.93],tepu:1.30,kon:1.17,ex:1.02},
 malam:{kab:[.0005,40,900],sin:.7,bl:.13,am:1.25,ao:.95,basah:.32,bayang:[.96,1.0,1.07],terang:[1.03,1.0,.96],tepu:1.16,kon:1.16,ex:1.15}};
const VS='varying vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}';
const AM=`varying vec2 vUv;uniform sampler2D tC,tD;uniform vec4 uC;uniform mat4 iV,uV;uniform vec2 px;
float lz(float d){return uC.z*uC.w/(uC.w-d*(uC.w-uC.z));}
vec3 vp(vec2 u){float z=lz(texture2D(tD,u).x);return vec3((u*2.-1.)*uC.xy*z,-z);}
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
`;
export function sinema(R,S,C,sun,L,U,o){
  const HF=THREE.HalfFloatType,rt=(f=THREE.RGBAFormat)=>new THREE.WebGLRenderTarget(4,4,{type:HF,format:f,depthBuffer:false,generateMipmaps:false,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter});
  const A=new THREE.WebGLRenderTarget(4,4,{type:HF,samples:o.sampel,generateMipmaps:false,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter});A.depthTexture=new THREE.DepthTexture(4,4,THREE.UnsignedIntType);A.depthTexture.minFilter=A.depthTexture.magFilter=THREE.NearestFilter;
  const G=[rt(),rt()],P=rt(),P2=rt(),B=[],BU=[];for(let i=0;i<6;i++){B.push(rt());if(i<5)BU.push(rt())}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));const cam=new THREE.Camera();
  const u={tC:{value:A.texture},tD:{value:A.depthTexture},uC:{value:new THREE.Vector4()},iV:{value:new THREE.Matrix4()},uV:{value:new THREE.Matrix4()},px:{value:new THREE.Vector2()}};
  const PS=[];const pas=(fs,un={},def={})=>{const m=new THREE.ShaderMaterial({uniforms:{...u,...un},defines:def,vertexShader:VS,fragmentShader:AM+fs,depthTest:false,depthWrite:false,toneMapped:false});const q=new THREE.Mesh(g,m);q.frustumCulled=false;const s=new THREE.Scene();s.add(q);s.matrixWorldAutoUpdate=false;PS.push([s,m,fs]);return{u:m.uniforms,m,go(t){R.setRenderTarget(t);R.render(s,cam)}}};
  // 1. bayang sentuhan dan cahaya melalui kabus, separuh resolution
  const pG=pas(`#include <packing>
uniform sampler2D tS;uniform mat4 uSM;uniform vec3 uK;uniform float uA;
void main(){float d=texture2D(tD,vUv).x;vec3 p=vp(vUv);float z=-p.z,ao=1.,n=ign(gl_FragCoord.xy);
if(d<1.&&z<3500.){vec2 e=px;vec3 r=vp(vUv+vec2(e.x,0.)),l=vp(vUv-vec2(e.x,0.)),t=vp(vUv+vec2(0.,e.y)),b=vp(vUv-vec2(0.,e.y));
vec3 dx=abs(r.z-p.z)<abs(p.z-l.z)?r-p:p-l,dy=abs(t.z-p.z)<abs(p.z-b.z)?t-p:p-b;vec3 N=normalize(cross(dx,dy));
float rad=clamp(z*.05,.55,16.),rs=min(.14,rad/(z*uC.y*2.)),s=0.;for(int i=0;i<NS;i++){float a=(float(i)+n)*2.39996,q=(float(i)+.5)/float(NS);vec3 v=vp(vUv+vec2(cos(a)*uC.y/uC.x,sin(a))*q*rs)-p;float vv=dot(v,v);s+=max(0.,dot(v,N)/sqrt(vv+1e-4)-.12-z*.00002)*max(0.,1.-vv/(rad*rad*1.7));}ao=clamp(1.-1.75*s/float(NS),0.,1.);ao=mix(ao,1.,smoothstep(1600.,3500.,z));}
vec3 o=iV[3].xyz,w=(iV*vec4(p,1.)).xyz-o;float len=length(w),D=min(len,uK.z),T=1.,v=0.;w/=len;
for(int i=0;i<NV;i++){float f=(float(i)+n)/float(NV);vec3 q=o+w*D*f*f;float ds=D*(2.*float(i)+1.)/float(NV*NV),rho=uK.x*exp(-max(q.y,0.)/uK.y);vec4 s=uSM*vec4(q,1.);vec3 c=s.xyz/s.w;float lit=1.;if(c.x>0.&&c.x<1.&&c.y>0.&&c.y<1.&&c.z<1.)lit=step(c.z-.0008,unpackRGBAToDepth(texture2D(tS,c.xy)));T*=exp(-rho*ds);v+=lit*rho*ds*T;}
gl_FragColor=vec4(ao,v,z,1.);}`,{tS:{value:null},uSM:{value:null},uK:{value:new THREE.Vector3()}},{NS:o.ao,NV:o.kabus});
  const pB=pas(`uniform sampler2D tI;uniform vec2 uD;void main(){vec4 c=texture2D(tI,vUv);vec2 s=c.rg;float w=1.;for(int i=1;i<=4;i++)for(int k=-1;k<=1;k+=2){vec4 q=texture2D(tI,vUv+uD*float(i*k));float a=exp(-abs(q.b-c.b)/(c.b*.018+.05))*(1.-float(i)*.16);s+=q.rg*a;w+=a;}gl_FragColor=vec4(s/w,c.b,1.);}`,{tI:{value:null},uD:{value:new THREE.Vector2()}});
  // 2. pantulan: tasik dan kolam sentiasa, jalan bila basah, batu licin sedikit
  const pR=pas(`uniform float uB,uT;uniform vec3 uTop,uHor,uLaw,uSun;
void main(){float a=texture2D(tC,vUv).a-1.;gl_FragColor=vec4(0.);if(a<.12)return;vec3 p=vp(vUv);float z=-p.z;if(z>4000.)return;vec3 o=iV[3].xyz,w=(iV*vec4(p,1.)).xyz,V=normalize(w-o),N=vec3(0.,1.,0.);bool air=a>.76;float k,n=ign(gl_FragCoord.xy);
if(air){vec2 q=w.xz*.35;float t=uT*.5,s=.018/(1.+z*.004);N.x=(vn(q+t)+vn(q*2.7-t*1.3)-1.)*s;N.z=(vn(q+7.-t)+vn(q*2.7+3.+t)-1.)*s;k=.92;}
else{float f=vn(w.xz*.055)*.6+vn(w.xz*.17+4.)*.3+vn(w.xz*.61)*.1,pd=smoothstep(.50,.62,f);bool batu=a<.42;k=batu?.16+uB*.55:uB*mix(.42,1.,pd);if(k<.01)return;float s=mix(.055,.004,pd)*(batu?.35:1.);N.x=(h21(w.xz*3.1+n)-.5)*s;N.z=(h21(w.zx*2.7+n)-.5)*s;}
N=normalize(N);float c=max(dot(-V,N),0.),F=air?.02+.98*pow(1.-c,5.):.045+.955*pow(1.-c,4.6);vec3 Rw=reflect(V,N);Rw.y=abs(Rw.y);vec3 r=(uV*vec4(Rw,0.)).xyz;
float t=0.,dt=.12+z*.010,hit=0.;vec2 h=vec2(0.);for(int i=0;i<NR;i++){float t0=t;t+=dt*(i==0?.4+n:1.);vec3 q=p+r*t;if(q.z>-uC.z)break;vec2 e=q.xy/(-q.z)/uC.xy*.5+.5;if(e.x<0.||e.x>1.||e.y<0.||e.y>1.)break;float b=-q.z-lz(texture2D(tD,e).x);if(b>0.&&b<dt*1.5+.4){float l=t0,m=t;for(int j=0;j<5;j++){float c2=(l+m)*.5;q=p+r*c2;e=q.xy/(-q.z)/uC.xy*.5+.5;if(-q.z>lz(texture2D(tD,e).x))m=c2;else l=c2;}h=e;hit=1.;break;}dt*=GR;}
vec3 sk=mix(mix(uLaw,uHor,smoothstep(-.75,.85,dot(normalize(Rw.xz+1e-4),normalize(uSun.xz)))),uTop,pow(clamp(Rw.y,0.,1.),.52));vec2 ed=smoothstep(0.,.09,h)*smoothstep(0.,.09,1.-h);float fd=hit*ed.x*ed.y;vec3 col=min(texture2D(tC,h).rgb,vec3(9.));
if(air)gl_FragColor=vec4(col,k*F*fd);else gl_FragColor=vec4(mix(sk,col,fd),k*F);}`,{uB:U.basah,uT:U.masa,uTop:L.u.top,uHor:L.u.hor,uLaw:L.u.lawan,uSun:L.u.sun},{NR:o.pantul,GR:o.pantul>26?'1.16':'1.3'});
  // kabur pantulan: jalan basah meleret menegak, air kekal tajam
  const pS=pas(`uniform sampler2D tI,tG;uniform vec2 uD;void main(){vec4 c=texture2D(tI,vUv);float a=texture2D(tC,vUv).a-1.;if(a<.12){gl_FragColor=vec4(0.);return;}bool air=a>.76;float z=texture2D(tG,vUv).b,k=air?.35:clamp(26./z,.45,2.6);vec3 s=c.rgb*c.a;float w=c.a,n=ign(gl_FragCoord.xy)-.5;for(int i=-NB;i<=NB;i++)for(int j=-1;j<=1;j+=2){if(i==0&&j==1)continue;vec2 o=vec2(float(j)*(1.1+n),(float(i)+n)*2.1)*k;vec4 q=texture2D(tI,vUv+uD*o);float g=exp(-float(i*i)*.10)*step(abs(texture2D(tG,vUv+uD*o).b-z),z*.12+.4);s+=min(q.rgb,vec3(6.))*q.a*g;w+=q.a*g;}gl_FragColor=vec4(s/max(w,1e-4),c.a);}`,{tI:{value:null},tG:{value:null},uD:{value:new THREE.Vector2()}},{NB:o.pantul>26?4:2});
  // 3. kilauan lampu
  const pT=pas(`uniform float uAm,uE;void main(){vec3 s=vec3(0.);float w=0.;for(int i=0;i<4;i++){vec3 c=min(texture2D(tC,vUv+px*vec2(i<2?-.5:.5,i==0||i==2?-.5:.5)*2.).rgb*uE,vec3(24.));float m=max(c.r,max(c.g,c.b)),q=1./(1.+m);s+=c*(max(m-uAm,0.)/max(m,1e-4)+.012)*q;w+=q;}gl_FragColor=vec4(s/w,1.);}`,{uAm:{value:1},uE:{value:1}});
  const pD=pas(`uniform sampler2D tI;uniform vec2 uD;void main(){vec3 c=texture2D(tI,vUv).rgb*4.;c+=texture2D(tI,vUv+uD).rgb+texture2D(tI,vUv-uD).rgb+texture2D(tI,vUv+vec2(uD.x,-uD.y)).rgb+texture2D(tI,vUv+vec2(-uD.x,uD.y)).rgb;gl_FragColor=vec4(c/8.,1.);}`,{tI:{value:null},uD:{value:new THREE.Vector2()}});
  const pU=pas(`uniform sampler2D tI,tJ;uniform vec2 uD;uniform float uW;void main(){vec3 c=texture2D(tI,vUv+vec2(-uD.x*2.,0.)).rgb+texture2D(tI,vUv+vec2(uD.x*2.,0.)).rgb+texture2D(tI,vUv+vec2(0.,uD.y*2.)).rgb+texture2D(tI,vUv-vec2(0.,uD.y*2.)).rgb+2.*(texture2D(tI,vUv+uD).rgb+texture2D(tI,vUv-uD).rgb+texture2D(tI,vUv+vec2(uD.x,-uD.y)).rgb+texture2D(tI,vUv+vec2(-uD.x,uD.y)).rgb);gl_FragColor=vec4(texture2D(tJ,vUv).rgb+c/12.*uW,1.);}`,{tI:{value:null},tJ:{value:null},uD:{value:new THREE.Vector2()},uW:{value:1}});
  // 4. gabung, kabur gerakan, lengkung filem, gred
  const pC=pas(`uniform sampler2D tG,tR,tB;uniform vec3 uSun,uSc,uBy,uTr;uniform float uFx,uSi,uBl,uE,uAO,uSat,uKon,uT,uGB;uniform mat4 uPV;uniform vec2 hp;
vec3 agx(vec3 c){c=mat3(.6274,.0691,.0164,.3293,.9195,.0880,.0433,.0113,.8956)*c;c=mat3(.856627153315983,.137318972929847,.11189821299995,.0951212405381588,.761241990602591,.0767994186031903,.0482516061458583,.101439036467562,.811302368396859)*c;c=clamp((log2(max(c,1e-10))+12.47393)/(4.026069+12.47393),0.,1.);vec3 a=c*c,b=a*a;return 15.5*b*a-40.14*b*c+31.96*b-6.868*a*c+.4298*a+.1191*c-.00232;}
vec3 agi(vec3 c){c=mat3(1.1271005818144368,-.1413297634984383,-.14132976349843826,-.11060664309660323,1.157823702216272,-.11060664309660294,-.016493938717834573,-.016493938717834257,1.2519364065950405)*c;c=pow(max(vec3(0.),c),vec3(2.2));return mat3(1.6605,-.1246,-.0182,-.5876,1.1329,-.1006,-.0728,-.0083,1.1187)*c;}
void main(){vec2 uv=vUv;vec4 s=texture2D(tC,uv);float z=lz(texture2D(tD,uv).x);
if(uFx>0.){/* tepi dilicinkan tanpa pensampelan berganda */
#define LM(o) dot(sqrt(min(texture2D(tC,uv+(o)*px).rgb,vec3(4.))),vec3(.299,.587,.114))
float a=LM(vec2(-1.,-1.)),b=LM(vec2(1.,-1.)),d=LM(vec2(-1.,1.)),e=LM(vec2(1.,1.)),m=dot(sqrt(min(s.rgb,vec3(4.))),vec3(.299,.587,.114)),lo=min(m,min(min(a,b),min(d,e))),hi=max(m,max(max(a,b),max(d,e)));
if(hi-lo>max(.03,hi*.09)){vec2 r=vec2(-((a+b)-(d+e)),(a+d)-(b+e));float k=1./(min(abs(r.x),abs(r.y))+max((a+b+d+e)*.03125,.0078));r=clamp(r*k,-6.,6.)*px;vec3 A=.5*(texture2D(tC,uv-r*.1667).rgb+texture2D(tC,uv+r*.1667).rgb),B=A*.5+.25*(texture2D(tC,uv-r*.5).rgb+texture2D(tC,uv+r*.5).rgb);float q=dot(sqrt(min(B,vec3(4.))),vec3(.299,.587,.114));s.rgb=q<lo||q>hi?A:B;}}
#ifdef KABUR
if(uGB>0.&&z>7.){vec4 w=iV*vec4((uv*2.-1.)*uC.xy*z,-z,1.);vec4 q=uPV*w;vec2 v=(uv-(q.xy/q.w*.5+.5))*uGB*smoothstep(7.,22.,z);float l=length(v);v*=min(1.,.022/max(l,1e-5));if(l>.0008){float n=ign(gl_FragCoord.xy)-.5;for(int i=1;i<6;i++)s.rgb+=min(texture2D(tC,uv+v*((float(i)+n)/5.-.5)).rgb,vec3(20.));s.rgb/=6.;}}
#endif
vec2 f=fract(uv/hp-.5),b=(floor(uv/hp-.5)+.5)*hp;vec2 gg=vec2(0.);float ww=0.;for(int i=0;i<4;i++){vec2 k=vec2(i==1||i==3?1.:0.,i>1?1.:0.);vec4 q=texture2D(tG,b+k*hp);vec2 m=mix(1.-f,f,k);float w=m.x*m.y/(.02+abs(q.b-z)/z);gg+=q.rg*w;ww+=w;}gg/=ww;
vec3 c=s.rgb;vec4 r=texture2D(tR,uv);float ao=mix(1.,gg.r,uAO*(1.-.45*smoothstep(1.,5.,max(c.r,max(c.g,c.b)))));c*=mix(vec3(ao),vec3(1.),.12*(1.-ao)*vec3(1.,.8,.7));c=mix(c,r.rgb,r.a);
vec3 V=normalize((iV*vec4((uv*2.-1.)*uC.xy,-1.,0.)).xyz);float m=dot(V,uSun),ph=.03+.42/(12.57*pow(max(1.5776-1.52*m,.02),1.5));c+=uSc*(gg.g*ph*uSi);
c=c*uE+texture2D(tB,uv).rgb*uBl;c=agx(c);float l=dot(c,vec3(.2126,.7152,.0722));c*=mix(uBy,uTr,smoothstep(.12,.78,l));c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,uSat*mix(.66,1.,smoothstep(.10,.52,l)));c=mix(c,c*c*(3.-2.*c),(uKon-1.)*2.6);c=agi(clamp(c,0.,1.));c=clamp(c,0.,1.);c=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));
vec2 q=uv-.5;c*=1.-dot(q,q)*.42;c+=(ign(gl_FragCoord.xy+fract(uT)*61.)-.5)*.011;gl_FragColor=vec4(c,1.);}`,{tG:{value:null},tR:{value:P.texture},tB:{value:BU[0].texture},uSun:L.u.sun,uSc:{value:new THREE.Color()},uBy:{value:new THREE.Vector3()},uTr:{value:new THREE.Vector3()},uSi:{value:1},uBl:{value:.1},uE:{value:1},uAO:{value:1},uSat:{value:1},uKon:{value:1},uT:U.masa,uFx:{value:0},uGB:{value:0},uPV:{value:new THREE.Matrix4()},hp:{value:new THREE.Vector2()}},o.kabur?{KABUR:1}:{});
  let gy=GAYA.siang,W=0,H=0;const v2=new THREE.Vector2(),pv=new THREE.Matrix4(),kosong=t=>{R.setRenderTarget(t);R.setClearColor(0,0);R.clear(true,false,false)};let hidup={ao:o.ao>0,pantul:o.pantul>0,kabut:true,bunga:true};const satu=t=>{R.setRenderTarget(t);R.setClearColor(0xff0000,1);R.clear(true,false,false);R.setClearColor(0,0)};
  const saiz=()=>{R.getDrawingBufferSize(v2);if(v2.x===W&&v2.y===H)return;W=v2.x;H=v2.y;A.setSize(W,H);const h=k=>[Math.max(1,Math.ceil(W/k)),Math.max(1,Math.ceil(H/k))];for(const t of[...G,P,P2])t.setSize(...h(2));B.forEach((t,i)=>t.setSize(...h(2**(i+1))));BU.forEach((t,i)=>t.setSize(...h(2**(i+1))))};
  // sediakan program setiap pas tanpa membekukan halaman
  const sedia=async()=>{for(const[s,m]of PS){R.setRenderTarget(m===pC.m?null:P);await R.compileAsync(s,cam)}R.setRenderTarget(null)};
  const licin=n=>{if(A.samples===n)return;A.samples=n;A.dispose();pC.u.uFx.value=n?0:1};
  return{A,hidup,sedia,licin,gaya(n,h){gy=GAYA[n+(h?'H':'')];U.basah.value=gy.basah},
    lukis(gerak=0,ex=1){saiz();R.info.reset();R.setRenderTarget(A);R.clear();R.render(S,C);
      const t=Math.tan(C.fov*Math.PI/360);u.uC.value.set(t*C.aspect,t,C.near,C.far);u.iV.value.copy(C.matrixWorld);u.uV.value.copy(C.matrixWorldInverse);u.px.value.set(1/W,1/H);
      const a=G[0],hw=a.width,hh=a.height;pG.u.tS.value=sun.shadow.map?.texture;pG.u.uSM.value=sun.shadow.matrix;pG.u.uK.value.set(...gy.kab);if(hidup.kabut){pG.go(a);pB.u.tI.value=a.texture;pB.u.uD.value.set(1/hw,0);pB.go(G[1]);pB.u.tI.value=G[1].texture;pB.u.uD.value.set(0,1/hh);pB.go(a)}else satu(a);
      if(hidup.pantul&&hidup.kabut){pR.go(P2);pS.u.tI.value=P2.texture;pS.u.tG.value=a.texture;pS.u.uD.value.set(1/hw,1/hh);pS.go(P)}else kosong(P);
      const E=ex*gy.ex;pT.u.uAm.value=gy.am;pT.u.uE.value=E;if(hidup.bunga){pT.go(B[0]);for(let i=1;i<6;i++){pD.u.tI.value=B[i-1].texture;pD.u.uD.value.set(1/B[i].width*.5,1/B[i].height*.5);pD.go(B[i])}for(let i=4;i>=0;i--){const s=i===4?B[5]:BU[i+1];pU.u.tI.value=s.texture;pU.u.tJ.value=B[i].texture;pU.u.uD.value.set(.5/s.width,.5/s.height);pU.u.uW.value=.92;pU.go(BU[i])}}else kosong(BU[0]);
      const c=pC.u;c.tG.value=a.texture;c.hp.value.set(1/hw,1/hh);c.uSc.value.copy(sun.color).multiplyScalar(sun.intensity);c.uSi.value=gy.sin;c.uBl.value=gy.bl;c.uE.value=E;c.uAO.value=hidup.ao?gy.ao:0;c.uBy.value.set(...gy.bayang);c.uTr.value.set(...gy.terang);c.uSat.value=gy.tepu;c.uKon.value=gy.kon;c.uGB.value=gerak;c.uPV.value.copy(pv);pC.go(null);pv.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse)}}}
