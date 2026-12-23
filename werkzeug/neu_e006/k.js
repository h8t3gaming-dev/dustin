import {T,cl,io,mix,cv,TM,co,D,A,E,at,s,cam,he,su,kb,zy,flach,schild,leinwand,boden,cp,start,ROT,GRUEN,GELB,PINK} from '../buehne.js';import {nulli,gesichtsteile} from '../comic.js';
s.background=new T.Color(0xf2b27a);const ku=(r,c,p,x,y,z,th=.02)=>co(new T.SphereGeometry(r,22,16),c,p,x,y,z,th),B=c=>new T.MeshBasicMaterial({color:c}),grad=g=>g.children.filter(c=>c.isGroup).forEach(c=>c.rotation.set(0,0,0));
/* Wohnzimmer am Weihnachtsmorgen */
{const t=cv(1024,1024,g=>{g.fillStyle='#d9614f';g.fillRect(0,0,1024,1024);g.fillStyle='#cc5444';for(let i=0;i<8;i++)g.fillRect(i*128,0,64,1024)});co(new T.PlaneGeometry(26,14),new T.MeshToonMaterial({map:t}),s,0,6,-3.4,0)}
boden(s,0xb9804a,40,18,3);kb(6.4,.34,3.0,0x8a5230,s,0,1.0,.4,.08,.03);[[-2.8,-.7],[2.8,-.7],[-2.8,1.5],[2.8,1.5]].forEach(([x,z])=>kb(.3,1,.3,0x6b3c22,s,x,.45,z,.03,.02));const TI=1.17;
/* Baum */
const BA=new T.Group();BA.position.set(-3.1,0,-2.2);s.add(BA);zy(.2,.24,.9,0x7a4a2a,BA,0,.4,0);[[1.7,2.2,1.8],[1.35,1.9,3.0],[.95,1.6,4.1]].forEach(([r,h,y])=>co(new T.ConeGeometry(r,h,20),0x2f8f55,BA,0,y,0,.03));const LI=[...Array(15)].map((_,i)=>{const y=1.3+(i*.77)%3.0,r=1.62-.36*(y-1.3),w=-1.1+(i*1.31)%2.2;return ku(.12,[0xffd23f,0x5bb8ff,0xff8ab0][i%3],BA,r*Math.sin(w)*.86,y,r*Math.cos(w)*.86,.012)});{const st=new T.Mesh(new T.CircleGeometry(.36,5),B(0xffd23f));st.position.set(0,5.05,.2);st.rotation.z=.31;BA.add(st)}
[[-2.3,.5,1.2,.9,0x5b8fd8],[2.9,.5,-1.6,1,0xffd23f],[3.4,.35,-.6,.7,0x7be08f]].forEach(([x,y,z,q,c])=>{const g=new T.Group();g.position.set(x,0,z);s.add(g);kb(q,q,q,c,g,0,q/2,0,.03,.02);kb(q*.18,q*1.02,q*1.02,0xffffff,g,0,q/2,0,.01,.008)});
/* Wanduhr */
const UH=new T.Group();UH.position.set(1.35,4.75,-3.1);s.add(UH);{const m=zy(1.12,1.12,.24,0x3f6fb8,UH,0,0,0,.032);m.rotation.x=Math.PI/2;const f=new T.Mesh(new T.CircleGeometry(.98,48),B(0xfff6e0));f.position.z=.13;UH.add(f);for(let i=0;i<12;i++){const w=i/12*6.283,q=new T.Mesh(new T.PlaneGeometry(.06,i%3?.1:.18),B(0x0d1017));q.position.set(.84*Math.sin(w),.84*Math.cos(w),.14);q.rotation.z=-w;UH.add(q)}
 const ze=(l,b,w)=>{const g=new T.Group();g.position.z=.17;g.rotation.z=-w;UH.add(g);const m=new T.Mesh(new T.PlaneGeometry(b,l),B(0xe2483d));m.position.y=l/2-.05;g.add(m)};ze(.48,.08,(3+20/60)/12*6.283);ze(.74,.055,20/60*6.283)}
const UK=new T.Group();UK.position.set(0,-.93,.2);UK.scale.setScalar(.98);UH.add(UK);const ug=gesichtsteile(UK,(x,y,o=0)=>o,0xfff6e0);grad(UK);
/* Fernbedienung */
const FB=new T.Group(),FK=new T.Group();s.add(FB);FB.add(FK);const HA=0x3a4468;kb(1.15,3.0,.42,HA,FK,0,1.5,0,.18,.03);ku(.1,0xe2483d,FK,.34,2.78,.21,.012);[[-.3,0xffffff],[0,0xffffff],[.3,0xffffff]].forEach(([x,c])=>[1.12,.84,.56].forEach((y,j)=>kb(.2,.18,.08,j==0?[0x7be08f,0xffd23f,0x5bb8ff][Math.round((x+.3)/.3)]:c,FK,x,y,.22,.03,.012)));kb(.8,.17,.08,0xffffff,FK,0,.28,.22,.03,.012);
const FG=new T.Group();FG.position.set(0,1.32,.215);FG.scale.setScalar(1.22);FK.add(FG);const fg=gesichtsteile(FG,(x,y,o=0)=>o,HA);grad(FG);
const hd=[-1,1].map(()=>ku(.16,0xffffff,s,0,0,0,.018));
/* Rueckseite mit Fach */
const RU=new T.Group();FK.add(RU);flach(.74,1.3,0x14161f,RU,0,1.0,-.215).rotation.y=Math.PI;const bat=(p,x,y,z,q=1)=>{const g=new T.Group();g.position.set(x,y,z);g.scale.setScalar(q);p.add(g);zy(.15,.15,.98,0x23283a,g,0,0,0,.014);zy(.153,.153,.3,0xf2a53a,g,0,.36,0,.0);zy(.055,.055,.1,0xd5dbe8,g,0,.54,0,.01);return g};const BR=[-.18,.18].map(x=>bat(RU,x,1.0,-.26));const DE=kb(.86,1.42,.1,0x4c5880,FK,0,1.0,-.26,.05,.02);
const BM=[0,1].map(()=>bat(s,0,0,0));
const PF=new T.Group();FK.add(PF);PF.position.set(.3,2.62,.24);PF.rotation.z=-.6;kb(.52,.17,.03,0xf6cfa0,PF,0,0,0,.02,.012);kb(.17,.52,.03,0xf6cfa0,PF,0,0,.01,.02,.012);
/* Roboter */
const RB=new T.Group(),RK=new T.Group();s.add(RB);const rm=TM(0xb9c4d8),gm=TM(0x3fc6bd);kb(1.35,1.15,.95,rm,RB,0,1.0,0,.12,.03);const LD=kb(.62,.42,.06,0x2b3352,RB,0,1.02,.49,.04,.014),LP=[0,1,2].map(i=>{const m=new T.Mesh(new T.CircleGeometry(.07,16),B(0x55607e));m.position.set(-.18+.18*i,1.02,.53);RB.add(m);return m});RB.add(RK);RK.position.y=1.62;kb(1.5,1.12,1.0,gm,RK,0,.56,0,.14,.03);zy(.03,.03,.35,0x23283a,RK,0,1.28,0,.012);const AN=ku(.11,0xe2483d,RK,0,1.5,0,.016);[-1,1].forEach(q=>zy(.17,.17,.14,0xffd23f,RK,q*.8,.56,0,.016).rotation.z=Math.PI/2);const RF=new T.Group();RF.position.set(0,.02,.515);RF.scale.setScalar(1.12);RK.add(RF);const rg=gesichtsteile(RF,(x,y,o=0)=>o,0x3fc6bd);grad(RF);
const RA=[-1,1].map(q=>{const g=new T.Group();g.position.set(q*.78,1.4,0);RB.add(g);kb(.24,.85,.24,0xffd23f,g,q*.05,-.35,0,.06,.02);ku(.17,0xe2483d,g,q*.05,-.85,0,.018);return g}),RL=[-1,1].map(q=>kb(.36,.48,.5,0x55607e,RB,q*.34,.24,.05,.06,.022));
const NO=[...Array(6)].map((_,i)=>{const m=flach(.5,.6,cv(200,240,g=>{g.fillStyle=['#ffd23f','#fff','#7fd8ff'][i%3];g.strokeStyle='#0d1017';g.lineWidth=12;g.font='900 210px Inter';g.textAlign='center';g.strokeText('♪',100,195);g.fillText('♪',100,195)}),s,0,0,0);m.material.transparent=true;return m});
const n=nulli(),m2=nulli({haut:0xf2a65a,pulli:0x5b8fd8});s.add(n.G);s.add(m2.G);[n,m2].forEach((f,i)=>{const h=co(new T.ConeGeometry(.48,.8,22),0xe2483d,f.K,0,1.45,0,.02);h.rotation.z=i?.2:-.2;co(new T.TorusGeometry(.43,.1,10,28),0xffffff,f.K,0,1.08,0,.016).rotation.x=Math.PI/2;ku(.13,0xffffff,f.K,i?-.18:.18,1.88,0,.014)});
const ZZ=[...Array(3)].map(()=>0);
const S=[[0,'total'],[at(0,.55),'tot'],[at(1,0)-.05,'oh'],[at(2,0)-.05,'keine'],[E[2]+.05,'stille'],[at(3,0)-.05,'gucken'],[at(3,.45),'alle'],[at(4,0)-.05,'doppel'],[at(4,.42),'spend'],[at(5,0)-.05,'ausweis'],[at(6,0)-.05,'uhr'],[at(6,.45),'ostern'],[at(7,0)-.05,'umsch'],[at(8,0)-.05,'fester'],[E[8]+.02,'druck'],[at(9,0)-.05,'klack'],[E[9]+.02,'raus'],[at(10,0)-.05,'robo'],[at(11,0)-.05,'spaeter'],[at(12,0)-.05,'gesungen'],[at(13,0)-.05,'zurueck'],[at(14,0)-.05,'leer'],[E[14]+.05,'blick'],[at(15,0)-.05,'folge'],[at(15,.62),'kauft'],[E[15]+.12,'ende']];
start(S,(N,u,t,{o,w})=>{const f={laune:'platt',t,o:0,w},k={laune:'platt',t:t+.8,o:0,w},r={laune:'zu',t:.5,o:0,w:.3},a={laune:'froh',t:t+.4,o:0,w};he.intensity=1.6;su.intensity=1.9;
 [n.G,m2.G,...BM,...NO,PF].forEach(x=>x.visible=false);BR.forEach(x=>x.visible=true);DE.visible=true;FB.visible=true;RB.visible=true;hd.forEach(x=>x.visible=true);DE.position.set(0,1.0,-.26);DE.rotation.set(0,0,0);LI.forEach((m,i)=>m.scale.setScalar(Math.sin(t*4+i*2)>0?1.15:.85));
 FB.position.set(-1.15,TI,.5);FB.rotation.set(0,.1,0);FK.rotation.set(0,0,.03*Math.sin(t*2.6));FK.position.y=.03*Math.abs(Math.sin(t*2.6));RB.position.set(1.4,TI,.35);RB.rotation.set(0,-.12,0);RB.scale.setScalar(.92);RK.rotation.set(.18,0,.1);RA.forEach((g,i)=>g.rotation.set(0,0,(i?1:-1)*.05));rm.color.setHex(0x9aa3b5);gm.color.setHex(0x86aeb0);AN.material.color.setHex(0x7a5552);LP.forEach(m=>m.material.color.setHex(0x55607e));
 const ha=(i,x,y,z)=>hd[i].position.set(FB.position.x+x,FB.position.y+y,FB.position.z+z);ha(0,-.82,1.0,.2);ha(1,.82,1.0,.2);
 const an=()=>{rm.color.setHex(0xdfe7f5);gm.color.setHex(0x3fc6bd);AN.material.color.setHex(Math.sin(t*14)>0?0xff5d4a:0xffd23f);LP.forEach((m,i)=>m.material.color.setHex(Math.floor(t*7)%3==i?0xffd23f:0x7be08f));RK.rotation.set(0,.18*Math.sin(t*7),.12*Math.sin(t*7));r.laune='froh';r.t=t;RB.position.y=TI+.14*Math.abs(Math.sin(t*7));RA.forEach((g,i)=>g.rotation.z=(i?1:-1)*(1.6+.7*Math.sin(t*14+i)))};
 const no=(x,y,z)=>NO.forEach((m,i)=>{const q=(t*.5+i/6)%1;m.visible=true;m.position.set(x+(i%2?1:-1)*(.9+.5*q),y+q*2.2,z);m.rotation.z=.3*Math.sin(t*4+i);m.material.opacity=1-q*q})
 ,ganz=(z=12.2)=>cp(.1,3.7,z-.3*u,.1,3.05,0,42),fern=(z=6.6)=>cp(-1.15,3.25,z-.25*u,-1.15,2.75,.5,42),uhr=(z=5.0)=>cp(1.35,4.75,z-3.1-.2*u,1.35,4.45,-3.1,48),leerF=()=>{f.laune='zu';f.t=.5;PF.visible=true;FK.rotation.z=.1;FK.position.y=0};
 if(N=='total'){f.laune='froh';ganz(13)}
 else if(N=='tot'){cp(1.4,3.2,6.6-.3*u,1.4,2.55,.3,42);FB.visible=false;hd.forEach(x=>x.visible=false);n.G.visible=true;n.G.position.set(2.7,.55,-1.1);n.G.scale.setScalar(.9);a.laune='skeptisch';a.lx=-.8;a.ly=-.5}
 else if(N=='oh'){f.laune='froh';f.lx=.8;f.o=o;ha(1,.6,1.35,.45);fern()}
 else if(N=='keine'){k.o=o;uhr()}
 else if(N=='stille'){k.ly=-.8;k.lx=-.5;uhr(4.7)}
 else if(N=='gucken'){f.laune='schreck';f.o=o;f.lx=Math.sin(t*6);fern(6.2)}
 else if(N=='alle'){FB.visible=RB.visible=false;hd.forEach(x=>x.visible=false);n.G.visible=m2.G.visible=true;n.G.position.set(-.72,.9,1.0);m2.G.position.set(.72,.9,.9);[n,m2].forEach(q=>{q.G.scale.setScalar(1);q.hand(0,-.45,1.05,.7);q.hand(1,.45,1.05,.7)});a.laune='froh';a.ly=-.3;cp(0,3.1,8.2-.7*u,0,2.7,1,42)}
 else if(N=='doppel'){k.laune='froh';k.o=o;k.ly=-.5;uhr()}
 else if(N=='spend'){FB.rotation.y=Math.PI+.35;hd.forEach(x=>x.visible=false);DE.position.set(.0,1.0-1.0*io(u/.4),-.28);cp(-1.15,2.75,4.9-.25*u,-1.15,2.05,.5,42)}
 else if(N=='ausweis'){f.laune='wut';f.o=o;ha(0,-.85,1.75+.1*Math.sin(t*18),.4);ha(1,.85,1.75+.1*Math.cos(t*18),.4);fern()}
 else if(N=='uhr'){k.o=o;uhr()}
 else if(N=='ostern'){k.o=o;k.laune='skeptisch';uhr(4.3)}
 else if(N=='umsch'){f.laune='schreck';f.o=o;ha(0,-.5,1.3,.5);ha(1,.5,1.3,.5);fern(6.0)}
 else if(N=='fester'){k.o=o;k.laune='froh';uhr()}
 else if(N=='druck'){f.laune='schreck';ha(0,-.75,1.9,.3);ha(1,.75,1.9,.3);fern(5.4)}
 else if(N=='klack'||N=='raus'){FB.rotation.y=Math.PI;hd.forEach(x=>x.visible=false);const q=N=='raus'?1:io(u/.3);DE.position.set(.0,1.0-.2*q,-.26-.9*q);DE.visible=q<.98;if(N=='raus'){BR.forEach(x=>x.visible=false);BM.forEach((m,i)=>{m.visible=true;const e=io((u-.08*i)/.55);m.position.set(-1.15+(i?-.18:.18)+e*(i?.1:.45),TI+1.0+e*2.6,.8+.6*e);m.rotation.z=e*(i?2.4:-2.8)})}cp(-1.15,2.9,5.6-.2*u,-1.15,2.4,.5,42)}
 else if(N=='robo'){an();r.o=o;no(1.4,TI+1.9,.4);FB.visible=false;hd.forEach(x=>x.visible=false);cp(1.4,3.3,7.0-.3*u,1.4,2.65,.3,42)}
 else if(N=='spaeter'){an();r.o=.5+.5*Math.sin(t*16);no(1.4,TI+1.9,.4);leerF();n.G.visible=m2.G.visible=true;n.G.position.set(-.9,.4,-1.9);m2.G.position.set(.6,.4,-2.1);[n,m2].forEach(q=>{q.G.scale.setScalar(1);q.hand(0,-.58,2.2,.12);q.hand(1,.58,2.2,.12)});a.laune='zu';ha(0,-.72,.3,.2);ha(1,.72,.3,.2);ganz(12.6)}
 else if(N=='gesungen'){k.o=o;uhr(4.6)}
 else if(N=='zurueck'){leerF();f.laune='platt';f.t=t;f.lx=.6;f.o=o;ha(0,-.72,.3,.2);ha(1,.65,1.15,.45);fern(6.2)}
 else if(N=='leer'){k.laune=u>.8?'platt':'froh';k.o=o;uhr()}
 else if(N=='blick'){leerF();f.laune='platt';f.t=.6;fern(5.0)}
 else{leerF();r.laune='zu';f.laune=N=='folge'?'froh':'skeptisch';f.t=t;f.lx=N=='folge'?0:.6;ha(0,-.72,.3,.2);ha(1,.8,N=='folge'?2.0+.1*Math.sin(t*12):.9,.35);if(N!='folge'){n.G.visible=true;n.G.position.set(.15,.4,-1.9);n.G.scale.setScalar(1);n.hand(0,-.7,2.2,.4);n.hand(1,.62,.95,.15);BM.forEach((m,i)=>{m.visible=true;m.position.set(.15-.72+.2*i,2.95,-1.4);m.rotation.z=-.15})}ganz(12.2)}
 fg(f);ug(k);rg(r);n.gesicht(a);m2.gesicht({...a,t:t+1.2});
},(N,u,K)=>{const f=u-.12;if(N=='total')K(240,90,'25.12. 08:00',f,-3,GELB);if(N=='tot')K(330,90,'Kein Mucks',f,-3,ROT);if(N=='stille')K(440,90,'…',f,0,'font-size:120px;padding:0 50px 30px');if(N=='alle')K(400,90,'Hallo.',f,-3,GELB);if(N=='spend')K(280,90,'Organspende',f,-3,ROT);if(N=='ostern')K(330,90,'Seit Ostern',f,-3,GELB);if(N=='klack')K(360,90,'KLACK!',f,-4,GELB+'font-size:96px');if(N=='robo')K(340,90,'Es lebt!',f,-3,GRUEN+'font-size:90px');if(N=='spaeter')K(260,90,'4 Stunden',f,-3,ROT+'font-size:90px');if(['folge','kauft','ende'].includes(N))K(180,90,'❤ Like + Folgen',N=='folge'?f:1,-3,PINK)});
