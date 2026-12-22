import{T,RB,cl,io,mix,rn,M,cv,me,kasten,renderer,licht,schild,figur,lippen}from'/figur.js';
const D=await(await fetch('t.json')).json(),L=await(await fetch('lip.json')).json(),r=renderer(1.05),A=D.map(x=>x.a),E=D.map(x=>x.b);
const S=new T.Scene();S.background=cv(16,512,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#4aa8e0');q.addColorStop(.6,'#bfe6f5');q.addColorStop(1,'#e8f6f4');g.fillStyle=q;g.fillRect(0,0,w,h)});S.fog=new T.Fog(0xcdeaf2,22,60);const cam=new T.PerspectiveCamera(32,1080/1920,.1,120);
S.add(new T.HemisphereLight(0xe4f4ff,0x7f9a55,1.5));licht(S,0xfff1d6,3,-6,11,8,11);const ru=new T.DirectionalLight(0xbfe0ff,1.2);ru.position.set(5,4,-8);S.add(ru);
const gras=(a,b,rep)=>{const t=cv(512,512,(g,w,h)=>{g.fillStyle=a;g.fillRect(0,0,w,h);for(let i=0;i<5000;i++){g.strokeStyle=rn()>.5?'rgba(50,100,35,.3)':b;const x=rn()*w,y=rn()*h;g.beginPath();g.moveTo(x,y);g.lineTo(x+rn()*4-2,y-6);g.stroke()}});t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rep,rep);return new T.MeshStandardMaterial({map:t,roughness:1})};
const flach=(g,m,y,p=S)=>{const o=me(g,m,p,0,y,0);o.rotation.x=-Math.PI/2;o.castShadow=false;return o};
flach(new T.PlaneGeometry(140,140),gras('#8bbf57','rgba(170,215,110,.35)',30),-.06);
const asph=cv(512,512,(g,w,h)=>{g.fillStyle='#5a5f66';g.fillRect(0,0,w,h);for(let i=0;i<6000;i++){g.fillStyle=`rgba(${rn()>.5?'255,255,255':'0,0,0'},.07)`;g.fillRect(rn()*w,rn()*h,3,3)}});
flach(new T.RingGeometry(5.2,9.6,96),new T.MeshStandardMaterial({map:asph,roughness:.95}),0);
[[0,-22],[Math.PI/2,22],[Math.PI,22],[-Math.PI/2,22]].forEach(([a])=>{const g=new T.Group();g.rotation.y=a+.4;S.add(g);const p=me(new T.PlaneGeometry(4,40),new T.MeshStandardMaterial({map:asph,roughness:.95}),g,0,-.02,-29);p.rotation.x=-Math.PI/2;for(let i=0;i<14;i++){const q=me(new T.PlaneGeometry(.16,1.3),M(0xf3f3ee),g,0,.0,-11-i*2.6);q.rotation.x=-Math.PI/2}});
for(let i=0;i<32;i++){const a=i/32*7-.0,q=me(new T.PlaneGeometry(.14,.75),M(0xf3f3ee),S,7.4*Math.cos(i/32*2*Math.PI),.012,7.4*Math.sin(i/32*2*Math.PI));q.rotation.set(-Math.PI/2,0,-i/32*2*Math.PI);q.castShadow=false}
const kerb=me(new T.TorusGeometry(5.2,.13,10,96),M(0xd9d6cc),S,0,.05,0);kerb.rotation.x=Math.PI/2;const k2=me(new T.TorusGeometry(9.6,.1,10,96),M(0xd9d6cc),S,0,.03,0);k2.rotation.x=Math.PI/2;
flach(new T.CircleGeometry(5.15,64),gras('#6fb04a','rgba(150,215,100,.4)',5),.1);
/* Brunnen */
const F=new T.Group();S.add(F);const st=M(0xf1ece0,{roughness:.45}),au=M(0xe5b02f,{metalness:.25,roughness:.3}),wa=new T.MeshStandardMaterial({color:0x49b6e2,roughness:.08,metalness:.1,transparent:true,opacity:.85});
const lathe=(p,m,y)=>me(new T.LatheGeometry(p.map(a=>new T.Vector2(...a)),56),m,F,0,y,0);
lathe([[0,0],[2.1,0],[2.2,.1],[2.05,.2],[2.05,.65],[2.25,.72],[2.25,.86],[1.95,.86],[1.95,.3],[0,.3]],st,.1);const bw=flach(new T.CircleGeometry(1.96,48),wa,.82,F);
lathe([[.001,0],[.5,0],[.3,.25],[.22,.7],[.34,1.1],[.24,1.5],[.22,2.2]],st,.4);lathe([[.2,0],[.9,.22],[1.25,.5],[1.18,.52],[.85,.34],[.1,.2]],st,1.75);lathe([[.15,0],[.55,.16],[.8,.36],[.74,.38],[.1,.2]],au,2.75);lathe([[.16,0],[.12,.6],[.2,.9],[.01,1]],st,2.4);
const kug=me(new T.SphereGeometry(.24,28,20),au,F,0,3.55,0);[0,1,2,3,4,5,6,7].forEach(i=>{const a=i*Math.PI/4;me(new T.SphereGeometry(.13,16,12),au,F,2.15*Math.cos(a),1.03,2.15*Math.sin(a))});
flach(new T.CircleGeometry(1.2,40),wa,2.22,F);flach(new T.CircleGeometry(.76,40),wa,3.1,F);
const tm=new T.MeshStandardMaterial({color:0xd4f1fb,roughness:.05,emissive:0x5fb8dc,emissiveIntensity:.35,transparent:true,opacity:.9}),TR=new T.InstancedMesh(new T.SphereGeometry(.05,8,6),tm,900);TR.frustumCulled=false;F.add(TR);const mt=new T.Matrix4(),qn=new T.Quaternion(),v3=new T.Vector3(),sc=new T.Vector3();
const wasser=(t,stark=1)=>{let n=0;const strahl=(an,r0,y0,vr,vy,T0,N)=>{for(let a=0;a<an;a++)for(let i=0;i<N;i++){const u=((t/T0+i/N+a*.137)%1)*T0,R=r0+vr*u,y=y0+vy*u-4.9*u*u,w=a/an*2*Math.PI;v3.set(R*Math.cos(w),y,R*Math.sin(w));const s=.8+.5*((i*7+a*3)%5)/5;sc.set(s,s*1.5,s);TR.setMatrixAt(n++,mt.compose(v3,qn,sc))}};strahl(10,.05,3.7,.62*stark,2.2,.72,18);strahl(14,.78,3.1,.75,.4,.52,14);strahl(18,1.22,2.25,.95,.5,.62,16);TR.count=n;TR.instanceMatrix.needsUpdate=true};
const kaskade=me(new T.CylinderGeometry(2.27,2.45,.86,56,1,true),new T.MeshStandardMaterial({color:0x9fdcf3,transparent:true,opacity:.6,roughness:.05,side:2}),F,0,.5,0);kaskade.castShadow=false;
const flut=flach(new T.CircleGeometry(60,64),new T.MeshStandardMaterial({color:0x3fa9d8,roughness:.08,transparent:true,opacity:.82,normalMap:cv(256,256,(g,w,h)=>{const d=g.createImageData(w,h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const X=x/w*6.283,Y=y/h*6.283,i=(y*w+x)*4;d.data[i]=128+45*Math.cos(3*X+2*Y)+30*Math.cos(5*Y-2*X);d.data[i+1]=128+45*Math.sin(4*Y+X)+28*Math.sin(2*X+3*Y);d.data[i+2]=235;d.data[i+3]=255}g.putImageData(d,0,0)})}),0);const nm=flut.material.normalMap;nm.colorSpace=T.NoColorSpace;nm.wrapS=nm.wrapT=T.RepeatWrapping;nm.repeat.set(26,26);flut.material.normalScale.set(.5,.5);
const ps=new T.Group();S.add(ps);me(new T.CylinderGeometry(.05,.05,1.3),M(0x6b5a48),ps,0,.65,0);schild(1.5,.95,(g,w,h)=>{g.fillStyle='#fffbe6';g.fillRect(0,0,w,h);g.fillStyle='#1c6fa8';g.fillRect(0,0,w,110);g.fillStyle='#fff';g.textAlign='center';g.font='800 62px Inter';g.fillText('NEUER BRUNNEN',w/2,78);g.fillStyle='#c4242b';g.font='900 128px Inter';g.fillText('300.000 €',w/2,280)},ps,0,1.5,0);ps.position.set(1.45,.1,3.1);ps.rotation.y=-.15;
/* Häuser, Bäume */
const HF=[0xf0c98a,0xe89f86,0xa9c9d8,0xf3e3b5,0xc7d79e,0xe7b8c1];for(let i=0;i<18;i++){const a=i/18*2*Math.PI+.17;if(Math.sin(a)>.5)continue;const g=new T.Group(),w=3.2+rn()*1.4,h=3+rn()*2.4;g.position.set(16*Math.cos(a),0,16*Math.sin(a));g.rotation.y=-a-Math.PI/2;S.add(g);me(kasten(w,h,2.6,.08),M(HF[i%6]),g,0,h/2,0);const d=me(new T.CylinderGeometry(.01,1,1.5,4),M(0xa6503a),g,0,h+.75,0);d.rotation.y=Math.PI/4;d.scale.set(w*.78,1,2.1);for(let x=-1;x<2;x++)for(let y=0;y<Math.floor(h/1.5);y++){me(new T.BoxGeometry(.62,.8,.06),M(0xffffff),g,x*w*.29,.95+y*1.45,1.31);me(new T.BoxGeometry(.48,.66,.06),M(0x7fb4cf,{roughness:.15}),g,x*w*.29,.95+y*1.45,1.335)}
 if(i%2){const q=new T.Group();q.position.set(12.2*Math.cos(a+.17),0,12.2*Math.sin(a+.17));S.add(q);me(new T.CylinderGeometry(.12,.18,1.6),M(0x7a5230),q,0,.8,0);[[0,2.3,0,.85],[.45,1.9,.2,.6],[-.45,2,-.1,.6]].forEach(b=>me(new T.IcosahedronGeometry(b[3],3),M(0x5f9f45),q,b[0],b[1],b[2]))}}
/* Autos */
const auto=(c)=>{const g=new T.Group();S.add(g);const m=M(c,{roughness:.3,metalness:.15}),gl=M(0x22323c,{roughness:.1});me(kasten(1.35,.62,2.9,.2),m,g,0,.62,0);me(kasten(1.18,.58,1.5,.2),gl,g,0,1.08,-.12);me(kasten(1.12,.1,1.2,.05),m,g,0,1.38,-.12);[-.62,.62].forEach(x=>[-.9,.9].forEach(z=>{const w=me(new T.CylinderGeometry(.3,.3,.22,20),M(0x1b1c1e),g,x,.3,z);w.rotation.z=Math.PI/2;const f=me(new T.CylinderGeometry(.15,.15,.24,12),M(0xc9ccd0,{metalness:.6,roughness:.3}),g,x,.3,z);f.rotation.z=Math.PI/2}));[-.42,.42].forEach(x=>{me(new T.SphereGeometry(.13,12,10),M(0xfff6cf,{emissive:0xfff0b0,emissiveIntensity:.6}),g,x,.66,1.42).scale.z=.4;me(new T.SphereGeometry(.11,12,10),M(0xd02a20),g,x,.68,-1.42).scale.z=.4});return g};
const AU=[0xd63a2f,0x2f6fd0,0xf2f2ee,0x2f8f5b,0xf08a24].map(auto);
/* Zitrone */
const zh=cv(1024,1024,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#c9d23a');q.addColorStop(.12,'#f5d21f');q.addColorStop(.88,'#f7cf1a');q.addColorStop(1,'#d9c22c');g.fillStyle=q;g.fillRect(0,0,w,h);for(let i=0;i<5200;i++){g.fillStyle=rn()>.45?'rgba(196,140,0,.28)':'rgba(255,245,150,.35)';g.beginPath();g.arc(rn()*w,rn()*h,1.5+rn()*2.6,0,7);g.fill()}});
const Z=figur({W:.98,H:1.28,D:.92,prof:v=>Math.pow(Math.pow(Math.sqrt(Math.max(0,1-(v/.9)**2)),4)+Math.pow(.24*Math.sqrt(Math.max(0,1-v*v)),4),.25),mat:new T.MeshStandardMaterial({map:zh,bumpMap:zh,bumpScale:1.6,roughness:.42}),eyeX:.34,eyeY:.32,mundY:-.42,iris:0x3a78b0,nase:0xeebf12,farbe:{lid:0xe3b90f,braue:0x4d3a08,lippe:0xc98d0a,arm:0xecc318},schulter:[.84,-.35],beine:1,schuh:0x23262d});S.add(Z.G);
{const g=new T.Group();g.position.y=1.24;Z.G.add(g);me(new T.CylinderGeometry(.03,.05,.22),M(0x5d7a2c),g,0,.08,0);const l=me(new T.SphereGeometry(.24,20,12),M(0x4f9a3a,{roughness:.5}),g,.24,.2,0);l.scale.set(1.2,.16,.55);l.rotation.z=.45;
 // Krawatte und Schärpe
 const kr=new T.Group();Z.G.add(kr);const rot=M(0x1c6fa8,{roughness:.6});const k1=me(new T.SphereGeometry(.09,12,10),rot,kr,0,-.92,Z.surf(0,-.92)+.05);const s=new T.Shape();s.moveTo(-.06,0);s.lineTo(.06,0);s.lineTo(.13,-.42);s.lineTo(0,-.56);s.lineTo(-.13,-.42);const kk=me(new T.ExtrudeGeometry(s,{depth:.04,bevelEnabled:false}),rot,kr,0,-.95,Z.surf(0,-.98)+.02);kk.rotation.x=.12;}
const ring=me(new T.TorusGeometry(1.05,.24,18,48),new T.MeshStandardMaterial({roughness:.4,map:cv(512,32,(g,w,h)=>{for(let i=0;i<8;i++){g.fillStyle=i%2?'#fff':'#e2453a';g.fillRect(i*64,0,64,h)}})}),Z.G,0,-.72,0);ring.rotation.x=Math.PI/2;
/* Kirsche: Reporterin */
const K=figur({W:.95,H:.92,D:.92,prof:v=>Math.sqrt(1-v*v),mat:M(0xc31531,{roughness:.16}),eyeX:.33,eyeY:.16,mundY:-.36,mundB:.85,iris:0x6b4423,wimpern:1,nase:0xb0102a,farbe:{lid:0xa30f28,braue:0x3d0610,lippe:0xff7f86,arm:0xb81530},schulter:[.85,-.25],beine:1,schuh:0xffffff});S.add(K.G);{const c=new T.CatmullRomCurve3([new T.Vector3(0,.86,0),new T.Vector3(.08,1.3,0),new T.Vector3(.42,1.75,0)]);me(new T.TubeGeometry(c,16,.04,8),M(0x6d8a34),K.G);const l=me(new T.SphereGeometry(.3,20,12),M(0x4c9a3c,{roughness:.5}),K.G,.72,1.72,0);l.scale.set(1.2,.12,.55);l.rotation.z=-.25}
const mik=new T.Group();K.G.add(mik);me(new T.CylinderGeometry(.06,.045,.5,14),M(0x1d1f24),mik,0,0,0);me(new T.SphereGeometry(.14,18,14),M(0x3a3d44,{roughness:.9}),mik,0,.32,0);me(kasten(.26,.2,.26,.04),M(0xf4c430),mik,0,.1,0);
/* Ente, Lager */
const en=new T.Group();S.add(en);{const g=M(0xffd21f,{roughness:.35});me(new T.SphereGeometry(.42,24,18),g,en).scale.set(1.2,.75,.9);me(new T.SphereGeometry(.27,20,16),g,en,.32,.42,0);const s=me(new T.ConeGeometry(.12,.26,12),M(0xf07a1a),en,.64,.4,0);s.rotation.z=-Math.PI/2;[-.12,.12].forEach(z=>me(new T.SphereGeometry(.045,10,8),M(0x111111),en,.5,.52,z))}
const la=new T.Group();S.add(la);{const ge=new T.BufferGeometry();const w=1.25,h=1.7,d=1.4;ge.setAttribute('position',new T.BufferAttribute(new Float32Array([-w,0,d,0,h,d,0,h,-d,-w,0,d,0,h,-d,-w,0,-d,w,0,d,0,h,-d,0,h,d,w,0,d,w,0,-d,0,h,-d,-w,0,-d,0,h,-d,w,0,-d]),3));ge.computeVertexNormals();const z=me(ge,M(0xe8622c,{side:2}),la,-2.75,.1,1.9);z.rotation.y=.45;
 const fe=new T.Group();fe.position.set(1.9,.1,3.4);la.add(fe);for(let i=0;i<4;i++){const l=me(new T.CylinderGeometry(.07,.07,.8,8),M(0x6a4526),fe,0,.1,0);l.rotation.set(Math.PI/2-.1,0,i*.8,'YXZ');l.rotation.y=i*.8}la.fl=[0,1,2].map(i=>me(new T.ConeGeometry(.2-.04*i,.6,10),new T.MeshBasicMaterial({color:[0xf26a1b,0xf9a11f,0xffdf5a][i]}),fe,(i-1)*.1,.42,.04*i));
 const p1=[2.2,2.35,.6],p2=[4.3,2.35,1.2];[p1,p2].forEach(p=>me(new T.CylinderGeometry(.05,.05,2.3),M(0x6b5a48),la,p[0],1.2,p[2]));const ln=me(new T.CylinderGeometry(.015,.015,2.2),M(0xffffff),la,3.25,2.3,.9);ln.rotation.set(0,-.28,Math.PI/2);[[2.65,0x1c6fa8],[3.25,0xffffff],[3.8,0xe2453a]].forEach(([x,c],i)=>{const s=me(kasten(.42,.62,.04,.02),M(c),la,x,1.98,.75+(x-2.2)*.28);s.rotation.y=-.28})}
const ts=new T.Group();S.add(ts);me(new T.CylinderGeometry(.05,.05,1.2),M(0x6b5a48),ts,0,.6,0);schild(1.35,.8,(g,w,h)=>{g.fillStyle='#8a5a30';g.fillRect(0,0,w,h);g.fillStyle='#fff7dc';g.textAlign='center';g.font='900 150px Inter';g.fillText('TAG 8',w/2,215)},ts,0,1.3,0);ts.position.set(-1.65,.1,4.1);ts.rotation.y=.2;
/* Schnitte */
const h4=A[4]+.47*(E[4]-A[4]),pas=E[4]+.3;
const SH=[[0,'k0'],[A[1]-.1,'oben'],[A[2]-.12,'k'],[A[3]-.08,'k3'],[A[4]-.12,'k4'],[h4,'pov'],[A[5]-.15,'k5'],[A[6]-.15,'r'],[A[7]-.12,'k7'],[A[7]+.5*(E[7]-A[7]),'flut'],[A[8]-.1,'schwimm'],[A[9]-.12,'r2'],[E[9]+.1,'k9'],[A[11]-.1,'ende']];
window.INFO={SH,D,A,E,pas};
const V=new T.Vector3();
window.R=t=>{let i=0;SH.forEach((s,k)=>{if(t>=s[0])i=k});const[s0,n]=SH[i],u=t-s0,l=lippen(L,t);let li=-1;D.forEach((x,k)=>{if(t>=x.a-.05)li=k});const sp=D[li]?.sp;
 const zo=sp=='m'?l.o:0,ko=sp=='f'?l.o:0,sw=n=='schwimm',ende=n=='ende',fl=n=='flut';
 wasser(t);kaskade.visible=fl||sw;ring.visible=sw;en.visible=sw;la.visible=ende;ts.visible=ende;ps.visible=n=='pov';flut.visible=fl||sw;
 flut.position.y=sw?.95:fl?mix(.0,.42,io(u/1.3)):-.5;nm.offset.set(t*.12,t*.07);bw.position.y=fl||sw?.95:.82;
 // Autos
 AU.forEach((c,k)=>{const a=k*2*Math.PI/5+t*(n=='oben'?1.0:.95);let R=7.4;c.position.set(R*Math.sin(a),0,R*Math.cos(a));c.rotation.set(0,a+Math.PI/2,0);c.visible=!(c.position.z>4.5&&n!='oben'&&n[0]!='r')&&n!='pov';if(n[0]=='r')c.visible=c.position.z<4;if(sw){const p=[[-2.6,-6.5,.6],[2.9,-7.2,-.5],[0,-11,1.2]][k];c.visible=!!p;if(p){c.position.set(p[0]+.3*Math.sin(t+k),.35+.09*Math.sin(t*2.2+k),p[1]);c.rotation.set(.1*Math.sin(t*1.8+k),p[2]+.1*Math.sin(t*.8),.08*Math.sin(t*2.1+k))}}if(ende)c.visible=true});
 // Zitrone
 const hit=[A[0]+.05,A[0]+1.25,A[2]+.85,A[3]+.25,A[5]].reduce((a,h)=>t>h&&t<h+.4?Math.exp(-(t-h)*10):a,0);
 let g=Z.G,mood='wut',lx=0,ly=0;g.visible=n[0]=='k'||fl||sw||ende;g.position.set(0,1.95+.05*zo-.1*hit,2.75);g.rotation.set(.02+.05*zo,.1*Math.sin(t*1.3),.04*Math.sin(t*2.6));g.scale.set(1+.03*hit,1-.04*hit+.02*zo,1);
 let P0=[-1.2,-.95,.75,.3,-.7,[1,1,1,1]],P1=[1.2,-.95,.75,-.3,-.7,[1,1,1,1]];
 if(n=='k0'){P0=[-1.35,.35+.25*Math.abs(Math.sin(t*5)),.7,.35,0];P1=[1.35,.35+.25*Math.abs(Math.sin(t*5+.6)),.7,-.35,0]}
 if(n=='k'){P1=[1.25,.3+.05*Math.sin(t*12),.85,-.1+.5*Math.sin(t*9),0,[1,0,0,0]]}
 if(n=='k3'){mood='froh';ly=.15;P0=[-1.45,.75,.2,.7,0];P1=[1.45,.75,.2,-.7,0];g.rotation.z=.06*Math.sin(t*3)}
 if(n=='k4'){mood='wut';P1=[1.4,.1,.8,-1.2,0,[1,0,0,0]];lx=.3*Math.sin(t*4)}
 if(n=='k5'){mood='froh';P1=[1.4,.45,.6,-1.3,0,[1,0,0,0]];lx=t<A[5]+.5?.45:0;P0=[-1.15,-.8,.8,.3,-.7]}
 if(n=='k7'||fl){mood='froh';P1=[1.3,.1,.9,-.2,0];P0=[-1.15,-.8,.8,.3,-.7]}
 if(fl)g.position.y+=.0;
 if(sw){mood='froh';g.position.set(mix(-.75,.7,u/2.3),1.72+.09*Math.sin(t*3.2),5.2);g.rotation.set(.04,.35,.09*Math.sin(t*3.2+1));const q=t*7;P0=[-1.3,-.35+.45*Math.sin(q),.75+.3*Math.cos(q),.6,-.2];P1=[1.3,-.35+.45*Math.sin(q+3.1),.75+.3*Math.cos(q+3.1),-.6,-.2];en.position.set(mix(1.75,1.5,u/2),1.12+.06*Math.sin(t*3+1),7.2);en.rotation.set(0,.5,.1*Math.sin(t*3))}
 if(n=='k9'){mood='platt';const q=t-s0;lx=q<1?.5*Math.sin(q*6.2):0;if(li==10)lx=t>E[10]+.1?-.5:0;g.rotation.z*=.3;P0=[-1.15,-1.0,.5,.2,-.9];P1=[1.15,-1.0,.5,-.2,-.9]}
 if(ende){mood='platt';g.position.z=3;g.position.x=-.05;g.rotation.set(0,0,.0);P0=[-1.1,-1.05,.45,.2,-.9];P1=[1.1,-1.05,.45,-.2,-.9];if(u>1.5){P1=[1.45,.6,.4,-.3+.5*Math.sin(t*10),0];mood='froh';lx=0}la.fl.forEach((f,k)=>f.scale.set(1,1+.3*Math.sin(t*13+k*2),1))}
 if(g.visible){Z.gesicht({o:zo,w:l.w,t,laune:mood,lx,ly});Z.pose(0,...P0);Z.pose(1,...P1)}
 // Kirsche
 K.G.visible=n[0]=='r';if(K.G.visible){K.G.position.set(0,1.55+.05*ko,-11.6);K.G.rotation.set(.05*ko,-.1+.08*Math.sin(t*1.7),.05*Math.sin(t*3));K.gesicht({o:ko,w:l.w,t,laune:n=='r2'?'wut':'schreck',ly:.05});K.pose(0,-.5,-.62,1.05,-.2,-.5,[0,0,0,0]);mik.position.set(-.42,-.42,1.12);mik.rotation.set(-.35,0,-.1);K.pose(1,1.3,.25+.12*Math.sin(t*6),.6,-.4,0)}
 // Kamera
 cam.fov=32;let p=[.12*Math.sin(t*.7),2.0,10.4],q=[0,1.95,0];
 if(n=='k0'){p=[mix(-.2,.1,io(u/3)),mix(2.7,2.05,io(u/1.1)),mix(15,10.6,io(u/1.1))-.1*u];q=[.0,mix(2.3,1.95,io(u/1.1)),0]}
 if(n=='oben'){const a=.12*u;p=[1.6*Math.sin(a)+.01,mix(33,38,u/2.6),1.2];q=[0,0,0]}
 if(n=='k'||n=='k9')p[2]=9.4-.12*u;if(n=='k3'){p=[.5,1.7,10.8+.4*u];q=[0,2.35,0]}if(n=='k5'){p[2]=8.9}
 if(n=='k4'){p=[-1.3+.35*u,2,11];q=[0,1.95,0]}
 if(n=='r'||n=='r2'){p=[.25,1.75,-4.9-.1*u];q=[0,1.7,-11.6]}
 if(fl){p=[1.7,2.2,11.5];q=[0,1.75,0]}
 if(sw){p=[.2,2.5,13.4];q=[.0,1.85,4]}
 if(ende){p=[0,mix(2.1,6.2,io((u-.2)/1.5)),mix(9.4,23,io((u-.2)/1.5))];q=[0,mix(1.95,1.5,io(u/1.6)),mix(0,1.5,io(u/1.6))]}
 F.visible=n[0]!='r';
 if(n=='pov'){cam.fov=52;const v=t-pas;const z=v<0?6.5-v*2.2:6.5-v*42;p=[4.6,1.25+.015*Math.sin(t*40),Math.max(z,-5.5)];q=[p[0]-1.6-.8*cl(v/.2),1.35,p[2]-6]}
 cam.position.set(...p);cam.up.set(0,1,0);cam.lookAt(...q);cam.updateProjectionMatrix();r.render(S,cam);hud(n,t,u)};
const hud=(n,t,u)=>{let o='';const kk=(x,y,s,a,rot=0,c='')=>`<div class=k style="left:${x}px;top:${y}px;transform:rotate(${rot}deg) scale(${pop(a/.22)});${c}">${s}</div>`;
 if(n=='k0')o+=kk(240,170,'300.000 €',u-.3,-3,`font-size:${112}px;color:#d1372c;padding:14px 40px`);
 if(n=='oben'){const d=E[1]-A[1];['Zebrastreifen','Weg','Brücke'].forEach((s,i)=>o+=kk([110,330,170][i],[190,320,450][i],`<span style="color:#d1372c">✗</span> ${s}`,t-A[1]-d*[.12,.45,.72][i],[-3,2,-2][i]))}
 if(n=='pov'){const v=t-pas,z=cl(v/.4)*.4;o+=`<svg width=1080 height=1920><path d="M0 0H1080V120Q540 40 0 120Z" fill="#17191d"/><path d="M0 1240Q540 1080 1080 1240V1920H0Z" fill="#23262c"/><path d="M0 1240Q540 1080 1080 1240" stroke="#3a3e46" stroke-width="16" fill="none"/><g transform="translate(330 1690) rotate(${3*Math.sin(t*5)})"><circle r=330 fill="none" stroke="#0d0e11" stroke-width="58"/><path d="M-310 0H310M0 0V310" stroke="#0d0e11" stroke-width="52"/><circle r=82 fill="#15171b"/></g><g transform="translate(330 1262)"><circle r=118 fill="#0b0c0f" stroke="#8d939c" stroke-width="8"/><text y=22 font-family=Inter font-weight=900 font-size=92 fill="#fff" text-anchor=middle>50</text><text y=70 font-family=Inter font-weight=700 font-size=34 fill="#9fb3c4" text-anchor=middle>km/h</text></g></svg>`;o+=`<div class=k style="left:560px;top:190px;font-size:${v>.4?96:80}px;font-variant-numeric:tabular-nums;color:${v>.4?'#d1372c':'#10202c'};transform:rotate(3deg) scale(${v>.4?1+.15*Math.exp(-(v-.4)*9):1})">${z.toFixed(2).replace('.',',')} s</div>`;if(v>.55)o+=kk(150,360,'Das war’s schon.',v-.55,-3)}
 if(n=='k9'&&u>.25&&t<A[10]-.1)o+=kk(420,230,'…',u-.25,0,'font-size:110px;padding:0 50px 34px');
 document.getElementById('o').innerHTML=o;untertitel(D,t,{m:'#ffe03d',f:'#ff9aa8'})};
window.ok=1;
