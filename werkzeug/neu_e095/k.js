import {cam,he,su,T,cl,io,mix,cv,co,D,A,E,at,s,kb,zy,flach,schild,boden,nulli,mama,oma,ku,ei,gs,grp,wand,film,kappe} from '../film.js';
import {opa} from "../figuren.js";import {waschbaer} from "../waschbaer.js";
const KEV=()=>{const n=nulli({haut:0xb48be6,pulli:0x5fb84a,hose:0x34476b,schuh:0xffd23f});[1,2,3].forEach(i=>n.K.children[i].visible=false);const b=co(new T.SphereGeometry(.58,32,20,0,Math.PI*2,0,Math.PI*.42),0xe2483d,n.K,0,.62,-.02,.022);b.scale.set(1.03,1.12,.95);co(new T.TorusGeometry(.53,.07,10,32),0xffffff,n.K,0,.84,-.02,.014).rotation.x=Math.PI/2+.12;ku(.13,0xffffff,n.K,0,1.31,0,.016);const p=grp(.3,.28,.42,n.K);p.rotation.set(-.55,.3,.5);kb(.36,.13,.05,0xf2c79a,p,0,0,0,.05,.012);kb(.12,.12,.06,0xffe6c8,p,0,0,.01,.02,0);return n};
const KS=[1.28,.8,1.2],KH=1.72;
const raum=(a,b,f,z=-3.4)=>{s.background=new T.Color(a);wand(s,26,14,a,b,0,6,z);boden(s,f,30,20,3);kb(26,.35,.1,0xffffff,s,0,.17,z+.1,.02,.02)};
const quad=(w,h,W,H,f)=>new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:cv(W,H,f),transparent:true}));
const wolke=(x,y,z=-12)=>[0,1,2].forEach(i=>ei(.9-.15*i,.5,.4,0xffffff,s,x+i*.9-.9,y+(i==1?.3:0),z,0));
const staub=(n=6)=>[...Array(n)].map(()=>{const q=new T.Mesh(new T.SphereGeometry(.3,10,8),new T.MeshBasicMaterial({color:0xe9edf5,transparent:true,opacity:.8}));s.add(q);return q});

const nb=(c,o)=>new T.MeshBasicMaterial({color:c,...(o||{})}),nah=(x,z,d,h=2.05,y=0)=>[x,y+h+.5,z+d,x,y+h,z],PI=Math.PI,sin=Math.sin,cos=Math.cos,abs=Math.abs;
const SETS=[];const set=(x,c,b,z=-3.6,c2=0,lei=1)=>{const g=grp(x,0,0);const w=new T.Mesh(new T.PlaneGeometry(40,30),nb(c));w.position.set(0,9,z);g.add(w);if(c2)for(let i=-7;i<8;i++)flach(.7,30,c2,g,i*1.6,9,z+.02);boden(g,b,40,22,3);if(lei)kb(40,.35,.1,0xffffff,g,0,.17,z+.08,.02,.02);g.userData.c=c;SETS.push(g);return g};
const an=(X,N)=>SETS.forEach(q=>{const v=q.position.x==X[N];q.visible=v;if(v)s.background=new T.Color(q.userData.c)});
const HF=[0xf07fb0,0x8fcf6a,0xf5d158,0xff9a6a,0x6ac0ff,0xd9a0e8],PF=[0x3f8f86,0x8b5fb8,0x34476b,0x2f6fd0,0xe2703d,0x5fb84a];const leute=n=>[...Array(n)].map((_,i)=>{const q=nulli({haut:HF[i%6],pulli:PF[(i*5+1)%6]});s.add(q.G);return q});
const LL=[];const zeig=(n,x,z,l='platt',r=0)=>{n.G.visible=true;n.G.position.set(x,0,z);n.G.rotation.y=r;n._l=l};const ges=(L,t)=>L.forEach((n,i)=>{if(n.G.visible)n.gesicht({laune:n._l||'platt',t:t+i,o:n._o||0,w:0,lx:0,ly:0})});const weg=L=>L.forEach(n=>{n.G.visible=false;n.G.rotation.set(0,0,0);n.haltung('steh');n._o=0;n.K.rotation.set(0,0,0)});
const cap=(n,c)=>{const g=grp(0,.98,.0,n.K);co(new T.SphereGeometry(.5,24,12,0,PI*2,0,PI*.5),c,g,0,-.12,0,.02);kb(.7,.07,.42,c,g,0,-.1,.46,.03,.014);return g};
const vor=[...Array(40)].map((_,i)=>{const q=new T.Mesh(new T.PlaneGeometry(.15,.09),nb([0xff3d9e,0x3fe0ff,0xffe04a,0x5fff8a,0xc08aff][i%5],{side:2}));s.add(q);q.visible=false;return q});const konf=(x,t,y=8)=>vor.forEach((q,i)=>{const v=(t*.4+i*.618)%1;q.visible=true;q.position.set(x-2.2+((i*.77)%4.4),y*(1-v),.4+((i*.53)%1)*1.6);q.rotation.set(t*4+i,t*3+i,i)});
const bart=(n,c=0xf2f2f2)=>{const g=grp(0,-.18,.42,n.K);const k=co(new T.ConeGeometry(.42,1.7,18),c,g,0,-.72,.06,.02);k.rotation.x=PI;k.scale.z=.45;[-.17,.17].forEach(x=>{const e=ei(.22,.08,.1,c,g,x,.1,.12,.012);e.rotation.z=x>0?-.25:.25});return g};

import {auto,lenker,frucht} from '../film.js';
const SR=set(0,0xf7b48a,0x6a7080,-18,0,0,0),KU=set(40,0xffdc8f,0xc77a4a,-3.6,0xf9d07c),FL=set(80,0x3a4270,0x4a3a58,-3.6,0x424a7c),BU=set(120,0x232a4e,0x3a4050,-12,0,0,0);
const burger=(p,k=1)=>{const g=grp(0,0,0,p);ei(1,.42,1,0xe09a45,g,0,.95,0,.03);for(let i=0;i<7;i++)ei(.07,.04,.04,0xfff0c8,g,-.55+i*.19,1.18+.1*sin(i*2),.62-.1*(i%2),0);zy(1.06,1.06,.12,0x5fb84a,g,0,.72,0,.022);zy(.98,.98,.22,0x7a4028,g,0,.55,0,.024);const q=kb(1.5,.07,1.5,0xffd23f,g,0,.68,0,.01,.018);q.rotation.y=PI/4;zy(.98,.9,.3,0xe09a45,g,0,.26,0,.026);g.scale.setScalar(k);return g};
/* Straße */
[[-4,0xf0c25a],[4.2,0xe88a6a],[0,0x8fb8d8]].forEach(([x,c],i)=>{const g=grp(x,0,-15,SR);kb(3.4,4+i,1,c,g,0,2+i/2,0,.03,.03);for(let j=0;j<4;j++)kb(.7,.9,.06,0xbfeaff,g,j%2?.8:-.8,1.4+Math.floor(j/2)*1.6,.52,.02,.014)});const LN=[...Array(5)].map(()=>{const q=flach(.3,1.6,0xffffff,SR,0,.03,0);q.rotation.x=-PI/2;return q});
const TF=grp(0,0,0,s);zy(.1,.12,4,0x8a93a8,TF,0,2,0,.02);const TB=burger(TF,.95);TB.position.y=4.2;schild(1.7,.5,'#e2483d',[['BURGER',150,.76,'#ffffff']],TF,0,3.8,.2);
const AU=auto(SR,0x3f86d8,4.0);schild(1.0,.3,'#ffffff',[['MAMA 1',88,.78]],AU,0,.68,1.66);const LE=lenker(AU,-.85);
/* Küche mit Kühlschrank */
kb(3.2,1.7,1.1,0xe2584a,KU,-2.4,.85,-2.9,.04,.03);kb(3.3,.14,1.3,0xfff6e6,KU,-2.4,1.76,-2.9,.03,.022);
const KSK=grp(41.0,0,-2.3);kb(2.3,5.2,.1,0xdfe8f2,KSK,0,2.6,-.6,.02,.03);[-1.12,1.12].forEach(x=>kb(.14,5.2,1.3,0xf4f8ff,KSK,x,2.6,0,.02,.026));[.07,5.2].forEach(y=>kb(2.38,.14,1.3,0xf4f8ff,KSK,0,y,0,.02,.026));[1.5,2.75,3.95].forEach(y=>kb(2.1,.06,1.1,0xbfe0f2,KSK,0,y,0,.01,.014));const KT=grp(1.15,2.6,.65,KSK);kb(2.3,5.3,.16,0xf4f8ff,KT,1.15,0,0,.05,.028);KT.rotation.y=-1.9;const GU=grp(-.45,2.95,.15,KSK);{const g=ei(.5,.16,.16,0x5fa84a,GU,0,0,0,.02);for(let i=0;i<5;i++)ku(.03,0x3f7a34,GU,-.3+i*.15,.06*(i%2),.16,0)}
const SE=grp(0,0,0,s);zy(.42,.46,1.15,0xf2c02e,SE,0,.58,0,.026);zy(.34,.42,.2,0xf2c02e,SE,0,1.24,0,.02);zy(.38,.38,.24,0xb07a28,SE,0,1.44,0,.022);const sg=gs(SE,0,.72,.47,.82,0xf2c02e);for(let i=0;i<4;i++)ei(.12,.06,.1,0x5f8a4a,SE,-.22+i*.15,1.32,.3-.03*abs(i-1.5),.01);schild(.5,.2,'#ffffff',[['2011',72,.74]],SE,0,.16,.48);const NE=grp(0,0,0,SE);[0,1,2,3].forEach(i=>{const q=kb(1.0,.012,.012,0xffffff,NE,.55,1.35-.12*i,.1,0,0);q.rotation.z=.5-.22*i});
/* Eisdose */
const ED=grp(0,0,0,s);kb(1.5,.75,1.0,0xfff3d0,ED,0,.38,0,.1,.026);schild(1.25,.5,'#e85a9b',[['VANILLE-EIS',76,.66,'#ffffff']],ED,0,.38,.515);const DK=kb(1.64,.14,1.14,0xe85a9b,ED,0,.8,0,.05,.022);const IN=kb(1.36,.2,.88,0x8fb84a,ED,0,.72,0,.06,.018);const ER=[...Array(12)].map((_,i)=>ku(.075,0x6a9a34,ED,-.5+(i%6)*.2,.83,-.2+Math.floor(i/6)*.4+.1*(i%2),.01));
const BK=grp(0,0,0,s);kb(1.3,.95,.75,0x9cc452,BK,0,0,0,.1,.03);for(let i=0;i<14;i++)ku(.08,0x6a9a34,BK,-.5+((i*.37)%1),-.35+((i*.61)%.75),.37,.01);const ZU=grp(0,0,0,s);{const z=ei(.11,.2,.09,0xe8737c,ZU,0,0,0,.016)}
const TI=grp(0,0,0,s);kb(3.0,.14,1.3,0xc98d4e,TI,0,1.3,0,.04,.026);[-1.25,1.25].forEach(x=>zy(.08,.08,1.3,0x8a5a36,TI,x,.65,0,.016));
/* Flur */
kb(2.1,4.5,.14,0xe9dcc4,FL,1.3,2.25,-3.5,.03,.03);ku(.1,0xffd23f,FL,.5,2.2,-3.4,.014);schild(1.2,.5,'#e85a9b',[['MAMA',150,.74,'#ffffff']],FL,1.3,3.7,-3.4);{const g=grp(-1.3,4.7,-3.5,FL);kb(1.5,1.9,.1,0xffffff,g,0,0,0,.03,.024);flach(1.28,1.68,0x141a36,g,0,0,.06);ku(.3,0xfff3c0,g,.25,.35,.1,0);ku(.27,0x141a36,g,.36,.42,.16,0)}
const ZZ=[0,1,2].map(i=>schild(.5,.5,'#424a7c',[['Z',170,.8,'#ffffff']],FL,1.7+i*.25,4.9+i*.55,-3.35));ZZ.forEach(q=>q.visible=false);
/* Burgerbude */
const BD=grp(0,0,-1.6,BU);kb(4.6,1.6,1.4,0xe2483d,BD,0,.8,0,.05,.034);kb(4.8,.14,1.7,0xfff6e6,BD,0,1.66,.05,.03,.024);kb(4.6,3.0,.1,0xffe6b0,BD,0,3.1,-.9,.02,.02);[-2.2,2.2].forEach(x=>kb(.18,3.1,.2,0xb8342c,BD,x,3.1,.3,.02,.02));for(let i=0;i<7;i++)kb(.68,.12,1.9,i%2?0xffffff:0xe2483d,BD,-2.04+i*.68,4.75,.2,.02,.018).rotation.x=.25;schild(3.0,.75,'#ffd23f',[['BURGER',240,.78,'#e2483d']],BD,0,5.55,.3);[[-3.2,8.5],[2.6,9.6],[.5,10.5],[-1.5,9.7],[3.3,7.8]].forEach(([x,y])=>ku(.05,0xffffff,BU,x,y,-11,0));
const BT=grp(120,0,.3);kb(3.4,.14,1.5,0x9a6a3a,BT,0,1.3,0,.04,.026);[-1.4,1.4].forEach(x=>zy(.09,.09,1.3,0x5a3a22,BT,x,.65,0,.016));const PP=[...Array(11)].map((_,i)=>{const q=co(new T.DodecahedronGeometry(.2,0),[0xfff3d0,0xe2483d,0xffd23f][i%3],BT,-1.45+(i*.29),1.48+.2*(i%3==1),(i%2?.45:-.25)+.1*(i%3),.014);q.rotation.set(i,i*2,i*3);return q});
const BG=[0,1,2].map(()=>burger(s,.42));
const m=nulli();s.add(m.G);const f=mama();s.add(f.G);const SG=grp(0,.63,.55,f.K);[-1,1].forEach(q=>kb(.42,.34,.06,0x14161f,SG,q*.23,0,0,.12,.014));kb(.16,.06,.05,0x14161f,SG,0,.05,0,0,0);const KT2=grp(0,0,0,f.K);{const k=co(new T.SphereGeometry(.64,28,16,0,PI*2,0,PI*.52),0x8b5fd0,KT2,0,.62,-.1,.022);k.scale.set(1.02,1.0,.98);ku(.13,0x8b5fd0,KT2,0,-.13,.42,.014)}const BA=[-1,1].map(q=>ei(.17,.15,.12,0xf6c6a0,f.K,q*.34,.27,.34,.016));
const v=nulli({haut:0xf0a078,pulli:0xffffff,hose:0x34476b});s.add(v.G);{const g=grp(0,1.02,0,v.K);zy(.5,.52,.3,0xffffff,g,0,.1,0,.02);ei(.62,.3,.55,0xffffff,g,0,.4,0,.022)}
const S=[[0,'halt'],[at(0,.52),'burg'],[at(1,0)-.05,'zuhause'],[at(2,0)-.05,'was'],[at(3,0)-.05,'essen'],[at(4,0)-.05,'kuehl'],[at(4,.4),'gurke'],[at(4,.76),'senf'],[at(5,0)-.05,'trau'],[at(6,0)-.05,'eis'],[at(7,0)-.05,'juhu'],[E[7]+.02,'auf'],[at(8,0)-.05,'erbs'],[at(8,.5),'erbs2'],[at(9,0)-.05,'gut'],[at(10,0)-.05,'gefr'],[at(11,0)-.05,'lutsch'],[E[11]+.03,'leck'],[at(12,0)-.05,'nacht'],[at(12,.62),'merkt'],[at(13,0)-.05,'bestell'],[at(14,0)-.05,'aus'],[at(14,.45),'zeigt'],[at(15,0)-.05,'mama'],[E[15]+.02,'kaut'],[at(16,0)-.05,'kenne'],[at(17,0)-.05,'gesagt'],[at(18,0)-.05,'fuerd'],[at(19,0)-.05,'hier'],[E[19]+.05,'still'],[at(20,0)-.05,'folge'],[E[20]+.05,'ende']];
const X={};S.forEach(([,n],i)=>X[n]=i<5?0:i<18?40:i<20?80:120);
const fahr=(t,still)=>{AU.visible=true;AU.position.y=still?0:.03*abs(sin(t*14));f.G.position.set(-.85,.62+AU.position.y,-.35);m.G.position.set(.9,.62+AU.position.y,-.35);f.hand(0,-.35,1.3,.55);f.hand(1,.3,1.3,.55);LN.forEach((q,i)=>{const e=(t*.9+i/5)%1;q.position.set(0,.03,-14+22*e)})};
const gl=(n,x,t,k=1)=>{n.hand(0,x-.3,1.5,.6);};
const maske=(a=1)=>{SG.visible=!!a;KT2.visible=true};const sitzb=()=>{BT.visible=true;f.G.position.set(120,.1,-.75)};const kau=(t)=>{BA.forEach((q,i)=>{q.visible=true;q.scale.setScalar(1+.18*sin(t*13+i*1.5))})};
const block=(x,y,z,t)=>{BK.visible=true;BK.position.set(x,y,z);BK.rotation.set(0,.12*sin(t*2),.04*sin(t*3))};
film(S,{m:{n:m,p:[0,0,.5],l:'froh'},f:{n:f,p:[0,0,.5],l:'platt'},j:{n:v,p:[120,0,-1.9],l:'froh'},d:{g:SE,ges:sg,p:[41,2.78,-2.2],l:'skeptisch',h:.8}},{
 halt:{c:[0,3.5,10.4,0,2.9,0],nur:'mf',l:{m:'froh',f:'platt'},blick:{m:[.9,.3]},x:(u,t)=>{fahr(t);TF.visible=true;TF.position.set(mix(1.1,2.7,cl(u/1.1)),0,mix(-9,-3.5,cl(u/1.1)));m.hand(1,.75,2.2+.1*sin(t*20),.4,-.5,1);m.G.position.y+=.08*abs(sin(t*14))}},
 burg:{c:nah(.9,-.35,3.7,2.05,.62),nur:'m',l:{m:'froh'},blick:{m:[.9,.2]},x:(u,t)=>{fahr(t);m.hand(1,.7,1.9+.1*sin(t*20),.5,-.5,1)}},
 zuhause:{c:nah(-.85,-.35,3.9,2.05,.62),nur:'f',l:{f:'platt'},x:(u,t)=>{fahr(t);LE.visible=true}},
 was:{c:nah(.9,-.35,3.7,2.05,.62),nur:'m',l:{m:'skeptisch'},blick:{m:[-.9,0]},x:(u,t)=>fahr(t)},
 essen:{c:nah(-.85,-.35,3.0,2.15,.62),nur:'f',l:{f:'platt'},x:(u,t)=>fahr(t)},
 kuehl:{c:[40.3,3.5,8.6,40.3,2.6,-1],nur:'md',l:{m:'platt'},blick:{m:[.9,.3]},x:()=>{SE.scale.setScalar(.62);SE.position.set(41.45,2.78,-2.2);m.G.position.set(39.3,0,-.7);m.K.rotation.y=.4}},
 gurke:{c:[40.55,3.3,1.6,40.55,2.98,-2.2],nur:'x',x:()=>{}},
 senf:{c:[41.0,3.5,1.1,41.0,3.3,-2.2],nur:'d',l:{d:'platt'},w:.05},
 trau:{c:[41.0,3.5,.3,41.0,3.35,-2.2],nur:'d',l:{d:'skeptisch'},x:(u,t)=>{NE.visible=true}},
 eis:{c:nah(39.0,.5,4.0),nur:'f',l:{f:'froh'},x:(u,t)=>{f.G.position.set(39,0,.5);f.hand(1,.85,2.1,.4,-.4,1)}},
 juhu:{c:[39.6,3.1,7.0,39.6,2.4,.4],nur:'m',l:{m:'froh'},x:(u,t)=>{m.G.position.set(39.6,.1*abs(sin(t*12)),.3);ED.visible=DK.visible=true;ED.position.set(39.6,1.05+m.G.position.y,1.15);ED.scale.setScalar(.82);m.hand(0,-.72,1.35,.85);m.hand(1,.72,1.35,.85)}},
 auf:{c:[39.6,4.6,3.9,39.6,1.9,.9],nur:'x',w:.05,x:(u,t)=>{TI.visible=true;TI.position.set(39.6,0,.9);ED.visible=DK.visible=true;ED.position.set(39.6,1.37,.9);const e=io(cl((u-.1)/.3));DK.position.set(1.4*e,.8+1.1*e,0);DK.rotation.z=-1.2*e}},
 erbs:{c:[39.6,4.6,3.6,39.6,1.9,.9],nur:'x',t:['ERBSENSUPPE','g',96],tv:.1,x:()=>{TI.visible=true;TI.position.set(39.6,0,.9);ED.visible=true;ED.position.set(39.6,1.37,.9)}},
 erbs2:{c:nah(39.6,.3,3.8),nur:'m',l:{m:'schreck'},blick:{m:[0,-.8]},w:.08,x:()=>m.G.position.set(39.6,0,.3)},
 gut:{c:nah(39,.5,3.8),nur:'f',l:{f:'froh'},x:()=>f.G.position.set(39,0,.5)},
 gefr:{c:[39.6,3.3,6.6,39.6,2.35,0],nur:'m',l:{m:'wut'},x:(u,t)=>{tisch(t);const y=.28*abs(sin(t*9));BK.scale.setScalar(.72);BK.position.y=1.72+y;m.hand(0,-.55,1.72+y,1.0);m.hand(1,.55,1.72+y,1.0)}},
 lutsch:{c:nah(39,.5,3.4),nur:'f',l:{f:'platt'},x:()=>f.G.position.set(39,0,.5)},
 leck:{c:[39.6,3.2,5.6,39.6,2.5,0],nur:'m',l:{m:'zu'},punkt:0,t:['2 STUNDEN SPÄTER','y',78],tv:.05,x:(u,t)=>{tisch(t);BK.scale.setScalar(.75);BK.position.set(39.6,1.72,.95);m.G.position.set(39.6,.32,0);m.hand(0,-.58,1.7,.95);m.hand(1,.58,1.7,.95);ZU.visible=true;m.K.position.y=1.62+.07*sin(t*7);m.K.rotation.x=.1;ZU.position.set(39.6,2.1+.07*sin(t*7),.47)}},
 nacht:{c:[80,3.6,9.4,80,2.7,0],nur:'m',l:{m:'skeptisch'},blick:{m:[.8,.1]},t:['23 UHR','y',120],tv:0,x:(u,t)=>{m.G.position.set(mix(81.3,79.4,cl(u/1.7)),.05*abs(sin(t*6)),.6);m.G.rotation.y=-.5;m.haltung('geh',t*.55);m.hand(0,-.45,1.7,.6);m.hand(1,.45,1.7,.6);ZZ.forEach((q,i)=>{q.visible=(t*2+i)%3>1})}},
 merkt:{c:nah(79.6,.6,3.7),nur:'m',l:{m:'froh'},x:()=>{m.G.position.set(79.6,0,.6);m.hand(1,.12,1.55,.75,0,1)}},
 bestell:{c:[120,3.6,10.0,120,3.0,0],nur:'mj',l:{m:'froh',j:'platt'},x:(u,t)=>{m.G.position.set(119.1,0,1.0);m.hand(1,.8,2.1+.1*sin(t*12),.35,-.2,1);v.G.position.set(120.7,.55,-2.0)}},
 aus:{c:[120,3.6,3.7,120,3.15,-2],nur:'j',l:{j:'platt'},t:['AUSVERKAUFT','r',104],tv:.1,x:()=>{v.G.position.set(120,.75,-2.0);v.hand(0,-.9,1.7,.4);v.hand(1,.9,1.7,.4)}},
 zeigt:{c:[120,3.6,3.7,120,3.15,-2],nur:'j',l:{j:'froh'},blick:{j:[.9,0]},x:()=>{v.G.position.set(120,.75,-2.0);v.hand(1,.92,2.0,.5,-1.0,1)}},
 mama:{c:[120,3.7,8.6,120,2.5,0],nur:'mf',l:{m:'schreck',f:'platt'},blick:{m:[.5,-.3],f:[0,0]},w:.15,x:(u,t)=>{sitzb();maske();kau(t);m.G.position.set(118.9,0,-1.15);m.hand(0,-.7,2.2,.3);m.hand(1,.6,2.2,.3);BG.forEach((g,i)=>{g.visible=i<2;g.position.set(120.55+i*.75,1.37,.55)});f.hand(0,-.45,1.55,.75);f.hand(1,.45,1.55,.75)}},
 kaut:{c:nah(120,-.75,3.9,2.0,.1),nur:'f',l:{f:'platt'},x:(u,t)=>{sitzb();maske();kau(t);burgh(t)}},
 kenne:{c:nah(120,-.75,3.6,2.0,.1),nur:'f',l:{f:'platt'},x:(u,t)=>{sitzb();maske();BA.forEach(q=>q.visible=true);burgh(0)}},
 gesagt:{c:nah(118.9,-.6,3.9),nur:'m',l:{m:'wut'},w:.06,x:(u,t)=>{BD.visible=false;BT.visible=false;m.G.position.set(118.9,0,-.6);m.hand(0,-.85,2.0+.1*sin(t*18),.3);m.hand(1,.85,2.0+.1*cos(t*18),.3)}},
 fuerd:{c:nah(120,-.75,3.3,2.1,.1),nur:'f',l:{f:'platt'},x:(u)=>{sitzb();maske();SG.position.y=mix(.63,.33,io(cl(u/.3)));BT.visible=true}},
 hier:{c:[120,3.3,7.8,120,2.35,0],nur:'mf',l:{f:'froh',m:'platt'},blick:{f:[-.8,0],m:[.8,-.4]},x:(u,t)=>{sitzb();maske(0);f.G.position.x=120.55;m.G.position.set(118.85,0,-.75);ED.visible=true;ED.scale.setScalar(.72);const e=io(cl(u/.5));ED.position.set(mix(120.5,119.2,e),1.4+.5*sin(e*PI),.5);f.hand(0,mix(-.3,-.75,e),1.55,1.0)}},
 still:{c:[119.05,3.0,5.4,119.05,2.35,-.3],nur:'m',l:{m:'platt'},blick:{m:[.1,-.9]},punkt:1,x:()=>{BT.visible=true;m.G.position.set(119.05,.1,-.75);ED.visible=true;ED.scale.setScalar(.72);ED.position.set(119.15,1.4,.5)}},
 folge:{c:[120,3.3,9.0,120,2.3,0],nur:'mfj',l:{m:'zu',f:'froh',j:'froh'},x:fin},ende:{c:[120,3.3,8.9,120,2.3,0],nur:'mfj',l:{m:'zu',f:'froh',j:'froh'},x:fin}
},{alle:[0,3,9,0,2,0],jedes:(N,u,t)=>{an(X,N);const n=X[N];he.intensity=n==120?1.45:n==80?1.2:1.6;su.intensity=n==80?1.0:1.8;[TF,ED,DK,BK,ZU,TI,BT,KSK,SG,KT2,NE,...BG,...BA,...ZZ].forEach(q=>q.visible=false);KSK.visible=n==40;BD.visible=true;AU.visible=LE.visible=n==0;LE.visible=['halt'].includes(N);DK.position.set(0,.8,0);DK.rotation.z=0;SG.position.y=.63;m.K.position.y=1.62;m.K.rotation.x=0;ED.scale.setScalar(1);SE.scale.setScalar(.72);BK.scale.setScalar(1);IN.visible=N!='juhu'&&!(N=='auf'&&u<.14);ER.forEach(q=>q.visible=IN.visible);PP.forEach((q,i)=>q.visible=!['hier','still'].includes(N)||i>6)}});
function tisch(t){TI.visible=true;TI.position.set(39.6,0,.9);m.G.position.set(39.6,0,-.2);block(39.6,1.95,.95,t)}
function burgh(t){BG[0].visible=true;BG[0].position.set(120,1.62+.05*sin(t*6),.35);f.hand(0,-.42,1.65,1.0);f.hand(1,.42,1.65,1.0)}
function fin(u,t){sitzb();maske(0);f.G.position.x=120.75;burgh(t);BG[0].position.x=120.75;m.G.position.set(119.15,.1,-.75);block(119.15,1.75,.4,t);BK.scale.setScalar(.7);m.hand(0,-.6,1.7,1.0);m.hand(1,.6,1.7,1.0);ZU.visible=true;m.K.position.y=1.62+.07*sin(t*7);ZU.position.set(119.15,1.9+.07*sin(t*7),-.13);v.G.position.set(120,.75,-2.2)}
