// Baukasten für 3D-Figuren (Obst/Gemüse). Benutzung siehe brunnen/k.js und giesskannen/k.js
import * as T from 'three';
import {RoundedBoxGeometry as RB} from 'three/addons/geometries/RoundedBoxGeometry.js';
export {T,RB};
export const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),io=x=>{x=cl(x);return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k;
let sd=5;export const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;
export const M=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.75,...o});
export const cv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t};
export const me=(g,m,p,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
export const kasten=(w,h,d,r=.05)=>new RB(w,h,d,3,Math.min(r,w/2.01,h/2.01,d/2.01));
export function renderer(exp=1.1){const r=new T.WebGLRenderer({canvas:document.getElementById('gl'),antialias:true,preserveDrawingBuffer:true});r.setSize(1080,1920,false);r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=exp;return r}
export const licht=(s,c,i,x,y,z,gr=6)=>{const l=new T.DirectionalLight(c,i);l.position.set(x,y,z);l.castShadow=true;l.shadow.mapSize.set(2048,2048);l.shadow.radius=4;l.shadow.bias=-.0008;l.shadow.normalBias=.03;Object.assign(l.shadow.camera,{left:-gr,right:gr,top:gr,bottom:-gr,far:60});s.add(l);s.add(l.target);return l};
export const schild=(w,h,f,p,x,y,z,d=.05)=>{const t=cv(Math.round(w*400),Math.round(h*400),f);const s=me(new T.BoxGeometry(w,h,d),[0,0,0,0,1,0].map(q=>q?new T.MeshStandardMaterial({map:t,roughness:.6}):M(0xe8dcc0)),p,x,y,z);return s};
/* o: W,H,D halbe Maße; prof(v) Breitenprofil -1..1; mat; eyeX,eyeY,eyeR; mundY,mundB; farbe{lid,braue,lippe,arm}; schulter[x,y]; beine */
export function figur(o){
 const G=new T.Group(),{W,H,D,prof}=o,F=o.farbe;
 const surf=(x,y,off=0)=>{const q=prof(cl(y/H,-.999,.999));return D*q*Math.sqrt(Math.max(.02,1-(x/(W*q))**2))+off};
 {const g=new T.SphereGeometry(1,80,80),a=g.attributes.position;for(let i=0;i<a.count;i++){const x=a.getX(i),v=a.getY(i),z=a.getZ(i),l=Math.hypot(x,z)||1,q=prof(v);a.setXYZ(i,l<1e-4?0:x/l*q*W,v*H,l<1e-4?0:z/l*q*D)}g.computeVertexNormals();me(g,o.mat,G)}
 const er=o.eyeR||.27,k=er/.27;
 const eye=[-1,1].map(s=>{const g=new T.Group();g.position.set(s*o.eyeX,o.eyeY,surf(o.eyeX,o.eyeY)-.12*k);g.scale.setScalar(k);G.add(g);me(new T.SphereGeometry(.27,32,24),M(0xfbf8f0,{roughness:.18}),g);const p=new T.Group();g.add(p);const ir=me(new T.SphereGeometry(.275,32,24,0,7,0,.5),M(o.iris||0x5a7a35,{roughness:.2}),p);ir.rotation.x=Math.PI/2;const pu=me(new T.SphereGeometry(.28,24,16,0,7,0,.25),M(0x0a0806,{roughness:.1}),p);pu.rotation.x=Math.PI/2;me(new T.SphereGeometry(.035,10,8),new T.MeshBasicMaterial({color:0xffffff}),g,-.07,.1,.265).castShadow=false;
  const mk=()=>me(new T.SphereGeometry(.295,32,16,0,Math.PI*2,0,Math.PI/2),M(F.lid,{side:2}),g);const up=mk(),lo=mk();const b=me(new T.CapsuleGeometry(.06*k,.36*k,8,16),M(F.braue,{roughness:.95}),G);
  if(o.wimpern)for(let i=0;i<4;i++){const w=me(new T.CylinderGeometry(.008,.02,.17,6),M(0x111111),up);const a=(i-1.5)*.38+s*.25;w.position.set(Math.sin(a)*.3,.02,Math.cos(a)*.3);w.rotation.set(Math.PI/2-.35,0,-a,'YXZ');w.rotation.y=a}
  return{g,p,up,lo,b,s}});
 if(o.nase)me(new T.SphereGeometry(.13*k,24,18),M(o.nase),G,0,o.eyeY-.27*k,surf(0,o.eyeY-.27*k)+.05).scale.set(1.15,.85,.8);
 const N=40,mg=new T.BufferGeometry(),MR=4,mp=new Float32Array((N*MR+1)*3);mg.setAttribute('position',new T.BufferAttribute(mp,3));mg.setIndex([...Array(N)].flatMap((_,i)=>{const j=(i+1)%N,a=[0,1+j,1+i];for(let q=0;q<MR-1;q++)a.push(1+q*N+i,1+q*N+j,1+(q+1)*N+i,1+q*N+j,1+(q+1)*N+j,1+(q+1)*N+i);return a}));const mu=new T.Mesh(mg,new T.MeshBasicMaterial({color:0x3a0f0c,side:2}));mu.frustumCulled=false;G.add(mu);
 const strip=(n,c)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(n*6),3));g.setIndex([...Array(n-1)].flatMap((_,i)=>[2*i,2*i+1,2*i+2,2*i+1,2*i+3,2*i+2]));const m=new T.Mesh(g,new T.MeshBasicMaterial({color:c,side:2}));m.frustumCulled=false;G.add(m);return m};const teeth=strip(17,0xf6f0de),tong=strip(17,0xc9525a);let lip=null;const lm=M(F.lippe,{roughness:.5}),mb=o.mundB||1,cy=o.mundY;
 const mund=(op,w,ang)=>{const hw=(.34+.12*w-.05*op)*mb,up=(.05+.13*op)*mb,dn=(.03+.36*op)*mb,pt=[],sh=x=>-.13*ang*(x/hw)**2;for(let i=0;i<N;i++){const a=i/N*2*Math.PI,x=hw*Math.cos(a),s=Math.sin(a);pt.push([x,cy+sh(x)+(s>0?up:dn)*Math.sign(s)*Math.pow(Math.abs(s),.8)])}
  const set=(A,i,x,y,z)=>{A[3*i]=x;A[3*i+1]=y;A[3*i+2]=surf(x,y,z)};set(mp,0,0,cy,.012);for(let q=0;q<MR;q++)pt.forEach((p,i)=>set(mp,q*N+i+1,p[0]*(q+1)/MR,cy+(p[1]-cy)*(q+1)/MR,.016));mg.attributes.position.needsUpdate=true;
  const ta=teeth.geometry.attributes.position.array,ga=tong.geometry.attributes.position.array;for(let i=0;i<17;i++){const k=(i/8-1)*.86,x=hw*k,e=Math.pow(1-k*k,.4),t=cy+sh(x)+up*e,b=cy+sh(x)-dn*e,h=Math.min((t-b)*.48,.12*mb);set(ta,2*i,x,t,.02);set(ta,2*i+1,x,t-h,.02);const kk=(i/8-1)*.62,xx=hw*kk,b2=cy+sh(xx)-dn*Math.pow(1-kk*kk,.4),q=(op>.22?1:0)*dn*.42*Math.sqrt(Math.max(0,1-(i/8-1)**2));set(ga,2*i,xx,b2+q,.018);set(ga,2*i+1,xx,b2,.018)}teeth.geometry.attributes.position.needsUpdate=tong.geometry.attributes.position.needsUpdate=true;
  if(lip){G.remove(lip);lip.geometry.dispose()}lip=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pt.filter((_,i)=>i%2==0).map(p=>new T.Vector3(p[0],p[1],surf(p[0],p[1]))),true),48,.042*mb,8,true),lm);G.add(lip)};
 // laune: wut | platt | froh | schreck ; o/w Lippen, t Zeit, lx/ly Blick
 const gesicht=({o:op=0,w=.3,t=0,laune='wut',lx=0,ly=0,blinzel=true})=>{const L={wut:[1.1,.28,.36,.75,0],platt:[.55,0,-.05,.9,.02],froh:[1.2,-.1,-.18,-.9,.1],schreck:[1.6,-.1,-.3,.4,.16]}[laune];mund(op*(laune=='platt'?.6:1),w,L[3]);const bl=blinzel&&((t+1.9)%2.9)<.13?1:0;
  eye.forEach(e=>{e.p.rotation.set(-.02-ly,lx+.05*Math.sin(t*1.7),0);const a=L[0]+(laune=='platt'?0:.25*op);e.up.rotation.set(-(a-.55)+bl*1.05,0,e.s*L[1]);e.lo.rotation.set(Math.PI+.62-(laune=='schreck'?.3:0)-bl*.5,0,0);const by=o.eyeY+.40*k+L[4]*k+.05*op,bx=o.eyeX*1.02;e.b.position.set(e.s*bx,by,surf(bx,by)+.07);e.b.rotation.set(-.25,0,Math.PI/2+e.s*(L[2]+.08*op))})};
 const am=M(F.arm);const arme=[-1,1].map(s=>{const h=new T.Group();G.add(h);me(new T.SphereGeometry(.17,20,16),am,h);const fg=[-.11,-.037,.037,.11].map(x=>me(new T.CapsuleGeometry(.042,.17,6,10),am,h,x,.2,0));const th=me(new T.CapsuleGeometry(.045,.13,6,10),am,h,-s*.17,.05,.04);th.rotation.z=s*.9;return{h,fg,s,tube:null}});
 // seite 0 links/1 rechts im Bild, Ziel in Figurkoordinaten, rz/rx Drehung, fi vier Finger 0/1
 const pose=(i,x,y,z,rz=0,rx=0,fi=[1,1,1,1])=>{const a=arme[i],S=new T.Vector3(a.s*o.schulter[0],o.schulter[1],.05),E=new T.Vector3(x,y,z),m=S.clone().lerp(E,.5).add(new T.Vector3(a.s*.25,-.2,.05));if(a.tube){G.remove(a.tube);a.tube.geometry.dispose()}a.tube=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3([S,m,E]),16,.08,10),am);a.tube.castShadow=true;G.add(a.tube);a.h.position.copy(E);a.h.rotation.set(rx,0,rz);a.fg.forEach((f,j)=>{const u=fi[j];f.position.y=u?.22:.1;f.position.z=u?0:.1;f.scale.y=u?1:.55})};
 if(o.beine)[-1,1].forEach(s=>{me(new T.CylinderGeometry(.075,.075,.7,10),am,G,s*.32*W,-H-.2,0);const f=me(new T.SphereGeometry(.2,20,14),M(o.schuh||0x3a2a22,{roughness:.4}),G,s*.34*W,-H-.52,.1);f.scale.set(.9,.6,1.4)});
 return{G,surf,gesicht,pose,arme}}
export const lippen=(L,t)=>{const f=Math.round(t*30);return{o:cl(L.o[f]||0),w:cl(((L.w[f]||0)-.25)*1.6)}};
