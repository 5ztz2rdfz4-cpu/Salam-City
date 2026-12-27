// Kubah langit: kecerunan, matahari, awan fbm. Dipakai juga sebagai cahaya persekitaran.
import * as THREE from 'three';
export const MASA={
 siang:{sun:[.55,.72,.42],sc:[1,.955,.88],si:4.2,top:[.055,.175,.50],hor:[.40,.60,.86],bw:[.36,.40,.40],glow:[1,.93,.8],awan:[1.22,1.2,1.17],gelap:[.55,.62,.72],cov:.50,env:.85,fog:[.47,.63,.83],fd:.00005,ex:.92,m:0,star:0},
 senja:{sun:[-.86,.155,.30],sc:[1,.62,.34],si:3.3,top:[.045,.10,.27],hor:[1.05,.50,.22],lawan:[.44,.33,.40],bw:[.34,.27,.26],glow:[1,.55,.22],awan:[1,.66,.46],gelap:[.36,.30,.40],cov:.54,env:.9,fog:[.60,.43,.38],fd:.00008,ex:1.0,m:.8,star:0},
 malam:{sun:[-.35,.6,-.5],sc:[.62,.74,1],si:.34,top:[.006,.013,.038],hor:[.088,.080,.095],lawan:[.050,.058,.096],bw:[.05,.05,.056],glow:[.05,.06,.1],awan:[.085,.082,.105],gelap:[.030,.036,.062],cov:.44,env:.86,fog:[.045,.049,.072],fd:.00010,ex:1.12,m:1.25,star:1}};
export function langit(){const u={sun:{value:new THREE.Vector3()},top:{value:new THREE.Color()},hor:{value:new THREE.Color()},lawan:{value:new THREE.Color()},bw:{value:new THREE.Color()},glow:{value:new THREE.Color()},awan:{value:new THREE.Color()},gelap:{value:new THREE.Color()},cov:{value:.5},star:{value:0},uT:{value:0},disk:{value:1}};
 const m=new THREE.ShaderMaterial({uniforms:u,side:THREE.BackSide,depthWrite:false,fog:false,vertexShader:'varying vec3 d;void main(){d=normalize(position);vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}',
 fragmentShader:`varying vec3 d;uniform vec3 sun,top,hor,lawan,bw,glow,awan,gelap;uniform float cov,star,uT,disk;
 float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
 float f(vec2 p){float a=.5,s=0.;for(int i=0;i<6;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}
 void main(){vec3 r=normalize(d);float y=r.y;vec3 hr=mix(lawan,hor,smoothstep(-.75,.85,dot(normalize(r.xz+1e-4),normalize(sun.xz))));vec3 c=mix(hr,top,pow(clamp(y,0.,1.),.52));if(y<0.)c=mix(hr*.93,bw,clamp(-y*7.,0.,1.));float s=max(0.,dot(r,sun));c+=glow*(pow(s,7.)*.20+pow(s,90.)*.45)*(y>-.03?1.:0.);
 if(y>.012){vec2 p=r.xz/(y+.13)*1.35+uT*.004;float q=f(p+f(p*1.7)*.35);float a=smoothstep(1.-cov,1.-cov+.26,q);float t=f(p+sun.xz*.16+f(p*1.7)*.35);float l=clamp((q-t)*3.2+.62,0.,1.);vec3 w=mix(gelap,awan,l)+glow*pow(s,12.)*.35;a*=smoothstep(.012,.16,y);c=mix(c,w,a*.9);if(star>0.){vec2 g=r.xz/(y+.4)*160.;float k=h(floor(g));c+=vec3(.8,.86,1.)*step(.9984,k)*smoothstep(.26,.04,length(fract(g)-.5))*(1.-a)*smoothstep(.18,.6,y)*(.12+.5*fract(k*7919.));}}
 c+=glow*smoothstep(.99955,.99985,s)*22.*disk*(star>0.?.25:1.);gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`});const o=new THREE.Mesh(new THREE.SphereGeometry(1,48,32),m);o.frustumCulled=false;o.renderOrder=-5;o.scale.setScalar(50);o.set=t=>{u.sun.value.set(...t.sun).normalize();for(const k of['top','hor','bw','glow','awan','gelap'])u[k].value.setRGB(...t[k]);u.lawan.value.setRGB(...(t.lawan||t.hor));u.cov.value=t.cov;u.star.value=t.star};o.u=u;return o}
