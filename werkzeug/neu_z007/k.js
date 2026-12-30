import {cam,T,cl,io,mix,cv,TM,co,D,A,E,at,s,he,su,kb,zy,flach,schild,boden,nulli,ku,ei,gs,grp,film} from '../film.js';import {pinguin} from '../figuren.js';
const nah=(x,z,d,h=2.05,y=0)=>[x,y+h+.45,z+d,x,y+h,z];const nb=c=>new T.MeshBasicMaterial({color:c});
/* Orden, Mütze, Ritterhelm am Pinguin */
const PING=()=>{const n=pinguin(),X={};X.streif=grp(.0,0,0,n.R);[0,1,2].forEach(i=>[-1,1].forEach(q=>{const k=kb(.26,.07,.04,0xffd23f,X.streif,q*.1,.86-.13*i,.72+.01*i,.01,.01);k.rotation.z=q*-.6}));
 X.orden=grp(0,0,0,n.R);[[-.24,0xe2483d],[0,0x3f86d8],[.24,0x5fb84a]].forEach(([x,c])=>{kb(.13,.2,.04,c,X.orden,x,.98,.66,.01,.012);const q=zy(.1,.1,.04,0xffd23f,X.orden,x,.8,.71,.012);q.rotation.x=Math.PI/2});
 X.epau=grp(0,0,0,n.R);[-1,1].forEach(q=>{ei(.24,.09,.22,0xffd23f,X.epau,q*.5,1.3,.04,.016);[-.12,0,.12].forEach(w=>zy(.03,.03,.16,0xffd23f,X.epau,q*.62+w*.5,1.18,.14,.008))});
 X.muetze=grp(0,.98,0,n.K);zy(.62,.5,.24,0x2a3550,X.muetze,0,.14,0,.022);zy(.5,.5,.12,0xffd23f,X.muetze,0,0,0,.014);{const q=zy(.44,.44,.05,0x14161f,X.muetze,0,-.06,.28,.012);q.scale.z=.7}ku(.09,0xffd23f,X.muetze,0,.14,.56,.012);
 X.helm=grp(0,.5,0,n.K);{co(new T.SphereGeometry(.64,30,18,0,7,0,1.25),0xb8c0d0,X.helm,0,.06,-.03,.022);const v=co(new T.TorusGeometry(.62,.07,8,30,Math.PI),0x8a93a8,X.helm,0,.28,.02,.014);v.rotation.x=-Math.PI/2+.1;v.rotation.z=Math.PI;const f=co(new T.ConeGeometry(.13,.6,10),0xe2483d,X.helm,0,.95,-.1,.018);f.rotation.x=-.4}
 n.X=X;n.zeig=l=>Object.keys(X).forEach(k=>X[k].visible=l.includes(k));n.zeig('');return n};
const GARDE=(h,gross=1)=>{const n=nulli({haut:h,pulli:0x26365e,hose:0x26365e,schuh:0x14161f});[1,2,3].forEach(i=>n.K.children[i].visible=false);zy(.66,.66,.06,0x14161f,n.K,0,.95,0,.016);co(new T.SphereGeometry(.47,26,14,0,7,0,1.57),0x14161f,n.K,0,.96,0,.022).scale.y=.95;const f=co(new T.CapsuleGeometry(.13,.42,6,12),0x23283a,n.K,.44,1.2,.05,.018);f.rotation.z=-.5;ku(.08,0xffd23f,n.K,.3,1.05,.33,.01);
 [-1,1].forEach(q=>ei(.17,.07,.16,0x5fb84a,n.G,q*.36,1.52,0,.014));[.85,1.05,1.25].forEach(y=>ku(.045,0xffd23f,n.G,0,y,.46-.03*(y>1.2),.008));zy(.478,.485,.09,0xffffff,n.G,0,.76,0,0);return n};
const d=PING();s.add(d.G);const j=GARDE(0xf6c6a0);s.add(j.G);const m=nulli();s.add(m.G);const P2=PING(),P3=PING();const REI=[0xe8a07a,0xf2c79a,0xc98a5a,0xf6c6a0].map(h=>{const n=GARDE(h);s.add(n.G);return n});
/* ZOO x=0 */
const ZO=grp();{const w=new T.Mesh(new T.PlaneGeometry(70,40),nb(0x9adcf2));w.position.set(0,12,-14);ZO.add(w);boden(ZO,0xc9d3de,50,26,2);
[[-4.2,-4.5,2.2],[-1.6,-6,2.9],[1.8,-5.6,2.4],[4.4,-4.6,2.7],[6.2,-6,3.2],[-6.4,-6,3]].forEach(([x,z,r],i)=>{const q=co(new T.DodecahedronGeometry(r,0),[0xaab6c6,0x98a6ba,0xb9c4d2][i%3],ZO,x,r*.45,z,.03);q.rotation.set(i,i*2,i*.5);ei(r*.55,r*.16,r*.45,0xffffff,ZO,x,r*1.33,z,.02)});
const p=zy(2.9,2.9,.12,0xffffff,ZO,2.6,.05,-1.2,.022);p.scale.z=.55;const q=zy(2.6,2.6,.14,0x4ab4dc,ZO,2.6,.06,-1.2,0);q.scale.z=.52;
const g=grp(-1.25,4.3,-3.2,ZO);kb(2.3,1.0,.12,0x8a5a36,g,0,0,0,.05,.026);schild(2.1,.8,'#8a5a36',[['PINGUINE',150,.5,'#ffffff'],['BITTE NICHT GRÜSSEN',62,.82,'#ffd23f']],g,0,0,.08);[-.8,.8].forEach(x=>zy(.07,.07,4.4,0x6b4426,g,x,-2.2,-.05,.014))}
[[-4,10,-13],[3.5,11.5,-13]].forEach(([x,y,z])=>[0,1,2].forEach(i=>ei(.95-.15*i,.5,.3,0xffffff,ZO,x+i*.9-.9,y+(i==1?.3:0),z,0)));
/* EXERZIERPLATZ x=40 */
const EX=grp(40,0,0);{const w=new T.Mesh(new T.PlaneGeometry(90,40),nb(0xb7e0f0));w.position.set(0,14,-26);EX.add(w);boden(EX,0xb9c79a,70,44,-6);
const bg=c=>{};kb(30,6,1,0xa89a8a,EX,0,3,-20,.02,.03);[-10,-5,0,5,10].forEach((x,i)=>{kb(3.2,i%2?8:9.5,1.6,i%2?0xb8aa98:0xa89a8a,EX,x,i%2?4:4.75,-19.6,.02,.034);[-1.1,0,1.1].forEach(q=>kb(.7,.8,1.6,i%2?0xb8aa98:0xa89a8a,EX,x+q,(i%2?8:9.5)+.35,-19.6,.02,.026));[2.6,5].forEach(y=>kb(.5,1.1,.1,0x4a5570,EX,x,y,-18.75,.02,.014))});
[-3.1,3.1].forEach((x,i)=>{zy(.07,.07,7,0xf4f4f8,EX,x,3.5,-3.4,.014);const f=grp(x+.95,6.2,-3.4,EX);kb(1.8,1.2,.04,0xd8333f,f,0,0,0,.02,.02);kb(1.8,.34,.05,0xffffff,f,0,0,0,0,0);kb(.34,1.2,.05,0xffffff,f,-.35,0,0,0,0);kb(1.8,.16,.06,0x26365e,f,0,0,0,0,0);kb(.16,1.2,.06,0x26365e,f,-.35,0,0,0,0)})}
/* 160 Gardisten, einfache Figuren */
const HEER=grp(0,0,0,EX);{const N=160,dm=new T.Object3D(),teile=[[new T.CylinderGeometry(.3,.42,1.1,12),0x26365e,1.15],[new T.SphereGeometry(.42,16,12),0xf2c79a,2.15],[new T.SphereGeometry(.44,14,10,0,7,0,1.5),0x14161f,2.42],[new T.CylinderGeometry(.58,.58,.06,14),0x14161f,2.42],[new T.CylinderGeometry(.2,.2,.7,8),0x26365e,.35],[new T.SphereGeometry(.12,8,6),0x5fb84a,2.75],[new T.BoxGeometry(.3,.09,.05),0x14161f,2.2]].map(([g,c,y])=>{const q=new T.InstancedMesh(g,TM(c),N);q.userData.y=y;q.frustumCulled=false;HEER.add(q);return q});
HEER.stell=t=>{for(let i=0;i<N;i++){const r=Math.floor(i/16),x=(i%16-7.5)*1.25,z=-4.2-r*1.35;teile.forEach((q,k)=>{dm.position.set(x+(k==5?.36:0),q.userData.y,z+(k==6?.41:0));dm.updateMatrix();q.setMatrixAt(i,dm.matrix)})}teile.forEach(q=>q.instanceMatrix.needsUpdate=true)};HEER.stell(0)}
const PO=grp(40,0,1.0);kb(1.9,.8,1.5,0xe2483d,PO,0,.4,0,.05,.028);kb(2.05,.14,1.65,0xffd23f,PO,0,.8,0,.03,.02);schild(1.4,.4,'#e2483d',[['GENERAL',100,.72,'#ffd23f']],PO,0,.4,.77);
/* GALERIE x=80 */
const GA=grp(80,0,0);{const w=new T.Mesh(new T.PlaneGeometry(30,18),nb(0x8b3a4a));w.position.set(0,7,-3);GA.add(w);boden(GA,0x6b4426,30,16,2);for(let i=-7;i<8;i++)kb(.06,18,.02,0x7c3040,GA,i*1.1,7,-2.97,0,0);kb(26,1.3,.1,0x5a3a2a,GA,0,.65,-2.95,.02,.02);
[-1.75,0,1.75].forEach((x,i)=>{const g=grp(x,3.9,-2.8,GA);g.scale.setScalar(.8);kb(1.95,2.6,.14,0xd9a62e,g,0,0,0,.05,.028);flach(1.6,2.2,[0xbfd8c8,0xc8d4e8,0xf0dcb8][i],g,0,0,.09);const p=PING();p.zeig(['streif','orden,epau','muetze,orden,epau'][i]);p.gesicht({laune:['froh','skeptisch','platt'][i],t:1,o:0,w:0,lx:0,ly:0});p.G.scale.set(.72,.72,.1);p.G.position.set(0,-1.05,.1);g.add(p.G);const q=kb(1.0,.34,.06,0xffd23f,g,0,-1.62,.05,.02,.014);schild(.95,.3,'#ffd23f',[['NR. '+(i+1),88,.78]],g,0,-1.62,.09);if(i<2){const b=kb(1.2,.14,.04,0x14161f,g,-.62,.9,.2,0,0);b.rotation.z=.78}})}
/* Fisch, Liege, Schwert */
const fisch=()=>{const g=grp();ei(.42,.19,.12,0x7ab8d8,g,0,0,0,.016);const f=co(new T.ConeGeometry(.2,.3,4),0x5a98c0,g,-.5,0,0,.014);f.rotation.z=-Math.PI/2;f.scale.z=.4;ku(.045,0x14161f,g,.26,.05,.1,0);return g};const FI=fisch(),F2=fisch();
const LI=grp(0,0,0);{const a=kb(2.3,.14,1.2,0xffffff,LI,-.3,.62,0,.04,.022);[0,1,2].forEach(i=>kb(.36,.02,1.18,0x3f86d8,LI,-1.1+i*.75,.7,0,0,0));const l=kb(1.4,.14,1.2,0xffffff,LI,1.25,1.05,0,.04,.022);l.rotation.z=.75;[-1.2,.7].forEach(x=>zy(.05,.05,.6,0x8a5a36,LI,x,.3,.4,.012))}
const SC=grp(0,0,0);kb(.12,1.9,.05,0xdfe6f2,SC,0,1.15,0,.02,.016);kb(.55,.11,.12,0xffd23f,SC,0,.15,0,.03,.014);zy(.055,.055,.35,0x8a5a36,SC,0,-.08,0,.012);
const SO=grp(0,0,0);{zy(.05,.05,3.4,0xf4f4f8,SO,0,1.7,0,.012);const q=co(new T.ConeGeometry(1.7,.75,10),0xe2483d,SO,0,3.6,0,.024)}
const S=[[0,'general'],[at(0,.55),'gnah'],[at(1,0)-.05,'achtung'],[at(2,0)-.05,'zoo'],[at(2,.5),'adopt'],[at(3,0)-.05,'bef'],[at(4,0)-.05,'serg'],[at(4,.38),'oberst'],[at(4,.7),'ritter'],[at(5,0)-.05,'kann'],[at(6,0)-.05,'fisch'],[at(7,0)-.05,'major'],[at(7,.52),'gard'],[at(8,0)-.05,'wackelt'],[at(9,0)-.05,'sie'],[E[9]+.03,'watschel'],[at(10,0)-.05,'gefr'],[at(11,0)-.05,'tauchen'],[at(12,0)-.05,'nein'],[at(13,0)-.05,'schade'],[at(14,0)-.05,'dritte'],[at(14,.5),'geerbt'],[at(15,0)-.05,'hart'],[at(16,0)-.05,'folge'],[E[16]+.05,'ende']];
const GEN='muetze,orden,epau';const PLATZ=['general','gnah','achtung','major','gard','wackelt','sie','watschel','gefr','tauchen','nein','schade'];
film(S,{d:{n:d,p:[40,.87,1.0],l:'platt'},j:{n:j,p:[38.2,0,1.4],l:'platt'},m:{n:m,p:[-1.45,0,1.0],l:'froh'}},{
 general:{c:[40,3.4,10.0,40,2.6,0],weg:'mj',l:{d:'platt',j:'froh'},t:['WAHRE GESCHICHTE','g',72],tv:-.4,x:(u,t)=>{reihe(t);d.hand(1,.5,2.6,.2)}},
 gnah:{c:nah(40,1,4.0,1.75,.87),weg:'mj',l:{d:'platt'},t:['GENERAL','r',110],tv:.1,x:(u,t)=>reihe(t)},
 achtung:{c:nah(40,1,3.2,1.75,.87),weg:'mj',l:{d:'wut'},w:.16,x:(u,t)=>reihe(t)},
 zoo:{c:[.1,3.2,9.4,.1,2.3,0],weg:'mj',l:{d:'platt'},t:['EDINBURGH 1972','y',84],tv:0,x:(u,t)=>{d.G.position.set(mix(1.6,.2,cl(u/2)),0,1);d.haltung('geh',t);d.zeig('')}},
 adopt:{c:[0,3.0,9.6,0,2.0,0],weg:'m',l:{d:'skeptisch',j:'froh'},blick:{d:[-.8,.6]},x:(u,t)=>{d.G.position.set(.9,0,.9);d.zeig('');j.G.position.set(-.95,0,.8);j.hand(1,.95,1.35,.6);FI.visible=true;FI.position.set(.12,1.45+.05*Math.sin(t*6),1.55);FI.rotation.z=.2}},
 bef:{c:[-.1,3.0,9.4,-.1,2.0,0],weg:'m',l:{d:'platt',j:'froh'},t:['BEFÖRDERT!','g',100],tv:.15,x:(u,t)=>{d.G.position.set(.8,0,.9);j.G.position.set(-1.05,0,.8);d.zeig(u<.5?'streif':u<1.0?'streif,orden':'streif,orden,epau');j.hand(1,1.25,1.0+.2*Math.abs(Math.sin(u*6.3)),.75)}},
 serg:{c:nah(0,1,3.9,1.6),weg:'mj',l:{d:'platt'},t:['SERGEANT','y',100],tv:0,x:()=>{d.G.position.set(0,0,1);d.zeig('streif')}},oberst:{c:nah(0,1,3.7,1.6),weg:'mj',l:{d:'skeptisch'},t:['OBERST','y',110],tv:0,x:()=>{d.G.position.set(0,0,1);d.zeig('orden,epau')}},
 ritter:{c:nah(0,1,4.6,1.75),weg:'mj',l:{d:'zu'},t:['RITTER','r',120],tv:0,x:(u)=>{d.G.position.set(0,0,1);d.zeig('helm,orden');SC.visible=true;const q=Math.abs(Math.cos(cl(u/.9)*Math.PI));SC.position.set(1.75,1.5,1.45);SC.rotation.z=1.15-.45*q+.35}},
 kann:{c:nah(0,.8,4.0),weg:'md',l:{j:'skeptisch'},g:{j:'kinn'},x:()=>j.G.position.set(0,0,.8)},
 fisch:{c:nah(.2,1,4.7,1.65),weg:'mj',l:{d:'platt'},punkt:0,x:(u,t)=>{d.G.position.set(0,0,1);d.zeig('orden,epau');d.hand(1,.8,1.75,.4);FI.visible=true;FI.position.set(.98,1.95,1.45);FI.rotation.z=1.2}},
 major:{c:[40,3.3,8.6,40,2.6,0],weg:'mj',l:{d:'platt'},t:['2023','y',130],tv:0,x:(u,t)=>reihe(t)},
 gard:{c:[40,6.2,13.5,40,3.0,-6],weg:'mj',l:{d:'platt'},t:['160 GARDISTEN','r',88],tv:.0,x:(u,t)=>{cam.position.set(40,mix(4.6,8.2,io(cl(u/2))),mix(10,14,io(cl(u/2))));cam.lookAt(40,2.6,-6)}},
 wackelt:{c:nah(40,1,3.8,1.75,.87),weg:'mj',l:{d:'skeptisch'},blick:{d:[.9,.1]},x:(u,t)=>reihe(t)},
 sie:{c:nah(38.2,1.4,4.0),weg:'md',l:{j:'platt'},x:(u,t)=>reihe(t)},
 watschel:{c:[40,3.2,8.4,40,2.5,0],weg:'mj',l:{d:'platt'},punkt:1,x:(u,t)=>{reihe(t);d.haltung('geh',t*1.2)}},
 gefr:{c:nah(38.2,1.4,3.8),weg:'md',l:{j:'wut'},g:{j:'faust'},x:(u,t)=>reihe(t)},tauchen:{c:nah(40,1,3.7,1.75,.87),weg:'mj',l:{d:'skeptisch'},blick:{d:[-.8,-.2]},x:(u,t)=>reihe(t)},
 nein:{c:nah(38.2,1.4,3.7),weg:'md',l:{j:'schreck'},x:(u,t)=>reihe(t)},schade:{c:[40,3.2,8.0,40,2.4,0],weg:'mj',l:{d:'zu',j:'platt'},x:(u,t)=>{reihe(t);d.K.rotation.y=.3*Math.sin(t*7)}},
 dritte:{c:[80,4.4,9.6,80,3.3,-2.8],weg:'mjd',t:['NR. 1, NR. 2, NR. 3','y',72],tv:.2},geerbt:{c:[81.75,4.2,2.0,81.75,3.65,-2.8],weg:'mjd',t:['GEERBT','r',120],tv:.35},
 hart:{c:[.35,3.1,10.2,.35,2.1,0],weg:'mj',l:{d:'platt'},x:(u,t)=>{LI.visible=SO.visible=true;LI.position.set(0,0,1);SO.position.set(-.95,0,-.3);d.G.position.set(.3,.74,1.05);d.G.rotation.z=-.62;d.hand(0,-.85,1.0,.2);d.hand(1,.75,1.9,.2);F2.visible=true;F2.position.set(.35,2.55+.1*Math.abs(Math.sin(t*4)),1.7);F2.rotation.z=-.9}},
 folge:{c:[-.1,3.2,11.3,0,2.3,0],l:{m:'froh',d:'platt',j:'platt'},g:{m:'wink'},x:schl},ende:{c:[-.1,3.2,11.2,0,2.3,0],l:{m:'froh',d:'platt',j:'platt'},g:{m:'wink'},x:schl}
},{jedes:(N,u,t)=>{const p=PLATZ.includes(N);EX.visible=PO.visible=p;ZO.visible=!p&&N!='dritte'&&N!='geerbt';GA.visible=N=='dritte'||N=='geerbt';[FI,F2,LI,SC,SO].forEach(q=>q.visible=false);REI.forEach(n=>n.G.visible=false);d.haltung('steh');d.hand(0,-.85,.5,.15);d.hand(1,.85,.5,.15);d.zeig(GEN);d.G.rotation.set(0,0,0);s.background=new T.Color(p?0xb7e0f0:N=='dritte'||N=='geerbt'?0x8b3a4a:0x9adcf2);
 HEER.visible=p&&(N=='gard'||N=='major'||N=='general')}});
function salut(n){n.hand(0,-.42,2.62,.45,-.9)}
function reihe(t){REI.forEach((n,i)=>{n.G.visible=true;n.G.position.set(40+[-1.75,1.8,-.85,.95][i],0,[-1.6,-1.7,-3.0,-3.1][i]);n.haltung('steh');n.hand(0,-.42,2.62,.45,-.9);n.hand(1,.5,.8,.1);n.gesicht({laune:'platt',t:t+i*1.7,o:0,w:0,lx:0,ly:0})})}
function schl(u,t){j.G.position.set(1.5,0,.6);d.G.position.set(.1,0,1.2);d.hand(1,.8,2.1+.2*Math.sin(t*10),.2);salut(j)}
