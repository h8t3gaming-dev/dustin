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

const KU=set(0,0xffdc8f,0xc77a4a,-3.6,0xf9d07c),ZI=set(40,0x9ed0ee,0x9a6a4a,-3.6,0x92c6e6),ES=set(80,0xbfe0d2,0xa8744a,-3.6,0xb2d6c6);
/* Küche: Herd, Haube, Fenster, Regal */
const HE=grp(1.15,0,-.3,KU);kb(1.9,1.55,1.3,0xf4f2ea,HE,0,.78,0,.05,.028);kb(2.0,.1,1.4,0x2c3350,HE,0,1.6,0,.03,.022);kb(1.4,.75,.06,0x2c3350,HE,0,.72,.66,.06,.02);kb(1.2,.07,.1,0xd5deea,HE,0,1.18,.72,.02,.014);[-.6,-.2,.2,.6].forEach((x,i)=>ku(.075,i?0x8a93a8:0xe2483d,HE,x,1.4,.68,.012));
kb(1.9,.5,1.0,0xd5deea,KU,1.15,5.1,-3,.04,.026);kb(.8,1.6,.7,0xd5deea,KU,1.15,6.1,-3.1,.03,.024);
kb(1.9,1.7,.14,0xffffff,KU,-1.5,4.9,-3.5,.03,.026);flach(1.65,1.45,0x9ad8f5,KU,-1.5,4.9,-3.42);kb(.07,1.45,.05,0xffffff,KU,-1.5,4.9,-3.38,0,0);kb(3.0,1.5,.9,0x3f8f86,KU,-1.9,.75,-2.9,.03,.026);kb(3.1,.12,1.0,0xfff6e6,KU,-1.9,1.55,-2.9,.03,.02);[-2.9,-1.9,-.9].forEach(x=>ku(.06,0xffd23f,KU,x,1.1,-2.42,.01));
/* Zimmer: Sofa, Poster */
kb(3.9,.9,1.4,0x8b5fd0,ZI,0,.5,-.9,.2,.03);kb(3.9,1.7,.45,0x8b5fd0,ZI,0,1.25,-1.5,.2,.03);[-1.9,1.9].forEach(x=>kb(.42,1.25,1.5,0x8b5fd0,ZI,x,.65,-.9,.16,.028));kb(1.5,1.9,.08,0xffffff,ZI,-1.1,5.0,-3.5,.02,.024);ku(.42,0xffd23f,ZI,-1.1,5.2,-3.44,.016);kb(1.1,.16,.04,0xe2483d,ZI,-1.1,4.4,-3.42,0,0);kb(1.9,.12,.5,0xb87a42,ZI,1.2,4.6,-3.3,.02,.02);[[.6,0xe2483d],[.85,0x3f86d8],[1.1,0xffd23f],[1.9,0x5fb84a]].forEach(([x,c],i)=>kb(.2,.75+.1*(i%2),.35,c,ZI,x,5.05,-3.3,.02,.016));
/* Esszimmer: Tisch, Lampe, Uhr */
const TI=grp(0,0,.6,ES);kb(3.3,.16,1.5,0xc98d4e,TI,0,1.35,0,.04,.028);[-1.4,1.4].forEach(x=>[-.55,.55].forEach(z=>zy(.08,.07,1.3,0xa9703a,TI,x,.65,z,.016)));
zy(.03,.03,3,0x3b4358,ES,-1.3,7.0,-1.6,0);co(new T.ConeGeometry(.6,.55,26),0xffd23f,ES,-1.3,5.4,-1.6,.022);
const UH=grp(.85,5.0,-3.45,ES);zy(.72,.72,.12,0xe2483d,UH,0,0,0,.026).rotation.x=PI/2;zy(.6,.6,.14,0xffffff,UH,0,0,.01,0).rotation.x=PI/2;const ZG=grp(0,0,.1,UH),ZK=grp(0,0,.1,UH);kb(.06,.5,.02,0x0d1017,ZG,0,.22,0,0,0);kb(.09,.34,.02,0x0d1017,ZK,0,.14,0,0,0);ku(.06,0xe2483d,UH,0,0,.12,0);
const GED=grp(80,1.44,1.0);const teller=(p,x)=>{zy(.46,.34,.07,0xffffff,p,x,.03,0,.018);zy(.3,.3,.075,0xdfe7f0,p,x,.035,0,0)};teller(GED,0);kb(.06,.03,.6,0xd5deea,GED,-.65,.03,0,0,.012);kb(.06,.03,.6,0xd5deea,GED,.65,.03,0,0,.012);zy(.14,.11,.4,0x9ad8f5,GED,1.0,.2,-.25,.014);
const WEB=grp(80,0,1.0);{const g=new T.BufferGeometry(),P=[];const c=[1.55,2.5];for(let i=0;i<6;i++){const a=PI+i/5*PI/2;P.push(c[0],c[1],0,c[0]+1.0*cos(a),c[1]+1.0*sin(a),0);for(let r=.3;r<1;r+=.25)if(i<5){const b=PI+(i+1)/5*PI/2;P.push(c[0]+r*cos(a),c[1]+r*sin(a),0,c[0]+r*cos(b),c[1]+r*sin(b),0)}}g.setAttribute('position',new T.Float32BufferAttribute(P,3));const l=new T.LineSegments(g,new T.LineBasicMaterial({color:0xffffff}));WEB.add(l)}const SPI=grp(.85,1.8,.05,WEB);ku(.11,0x2c3350,SPI,0,0,0,.012);[-.04,.04].forEach(x=>ku(.03,0xffffff,SPI,x,.02,.1,0));flach(.015,.7,0xffffff,SPI,0,.4,-.02);
/* Topf mit Gesicht */
const TP=grp(),TK=grp(0,0,0,TP);zy(.78,.72,1.05,0xe2483d,TK,0,.53,0,.028);zy(.82,.82,.1,0xf26a5d,TK,0,1.06,0,.02);[-1,1].forEach(q=>{const r=co(new T.TorusGeometry(.17,.06,10,20),0x2c3350,TK,q*.88,.75,0,.014)});const tg=gs(TK,0,.55,.8,.98,0xe2483d);
const DK=grp(0,1.12,0,TK);zy(.3,.8,.2,0xf26a5d,DK,0,.1,0,.024);ku(.13,0x2c3350,DK,0,.3,0,.016);
const DA=[...Array(9)].map((_,i)=>{const q=new T.Mesh(new T.SphereGeometry(.24,12,10),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.75}));s.add(q);return q});
const dampf=(x,y,z,t,c=0xffffff,k=1)=>DA.forEach((q,i)=>{const v=(t*.5+i/9)%1;q.visible=true;q.material.color.setHex(c);q.material.opacity=.8*(1-v);q.position.set(x+(i%3-1)*.35+.2*sin(t*2+i),y+v*2.2*k,z+.1*(i%2));q.scale.setScalar((.6+v*1.5)*k)});
const TH=grp();zy(.13,.13,1.25,0xffffff,TH,0,.65,0,.018);ku(.2,0x3f86d8,TH,0,0,0,.018);flach(.09,.25,0x3f86d8,TH,0,.28,.14);for(let i=0;i<5;i++)flach(.1,.025,0x0d1017,TH,.02,.4+i*.16,.14);
const m=nulli();s.add(m.G);const f=mama();s.add(f.G);const BT=grp(0,0,0,m.K);[[-.4,.16,.2,.17],[.4,.16,.2,.17],[-.3,-.04,.3,.2],[.3,-.04,.3,.2],[0,-.12,.38,.24],[-.2,-.34,.38,.22],[.2,-.34,.38,.22],[0,-.56,.4,.22],[0,-.82,.42,.15]].forEach(([x,y,z,q])=>ku(q,0xe9edf5,BT,x,y,z,.02));[-1,1].forEach(q=>{const e=ei(.19,.07,.07,0xe9edf5,BT,q*.16,.43,.5,.014);e.rotation.z=-q*.3});
const koch=(n)=>{const g=grp(0,1.12,0,n.K);zy(.44,.42,.38,0xffffff,g,0,.05,0,.02);[[-.28,.4],[.28,.4],[0,.52]].forEach(([x,y])=>ku(.32,0xffffff,g,x,y,0,.02));return g};const KMU=koch(m);const KF=grp();zy(.44,.42,.38,0xffffff,KF,0,.05,0,.02);[[-.28,.4],[.28,.4],[0,.52]].forEach(([x,y])=>ku(.32,0xffffff,KF,x,y,0,.02));
const GA=grp();kb(.07,1.0,.05,0xd5deea,GA,0,0,0,.02,.014);kb(.3,.08,.05,0xd5deea,GA,0,.5,0,.02,.014);[-.12,0,.12].forEach(x=>kb(.045,.34,.05,0xd5deea,GA,x,.68,0,.01,.012));const ME=grp();kb(.07,.6,.05,0xd5deea,ME,0,-.2,0,.02,.014);kb(.16,.75,.04,0xd5deea,ME,.03,.42,0,.05,.014);
const KL=grp();zy(.03,.03,0,0xffffff,KL,0,0,0,0);zy(.05,.05,1.0,0xc98d4e,KL,0,0,0,.014);ei(.17,.24,.08,0xc98d4e,KL,0,.6,0,.016);
const PL=grp();teller(PL,0);kb(.42,.42,.42,0xa9e0f6,PL,.02,.28,0,.05,.02).rotation.y=.5;kb(.3,.3,.3,0xcdf0fb,PL,-.25,.2,.12,.05,.016);ei(.2,.13,.13,0xe3b05a,PL,.28,.14,.15,.014);
const STP=grp();for(let i=0;i<5;i++)zy(.44,.36,.07,i%2?0xffffff:0xdfe7f0,STP,0,i*.09,0,.016);
const TA=grp();kb(1.7,1.0,.08,0x8a5a36,TA,0,0,0,.04,.024);schild(1.5,.82,'#2f5a48',[['1 = 3',230,.72,'#ffffff']],TA,0,0,.05);
const HZ=[0,1,2].map(()=>{const g=grp();const sh=new T.Shape();sh.moveTo(0,-.3);sh.bezierCurveTo(-.55,.1,-.25,.45,0,.18);sh.bezierCurveTo(.25,.45,.55,.1,0,-.3);co(new T.ExtrudeGeometry(sh,{depth:.06,bevelEnabled:false}),0xff3d5e,g,0,0,0,.02);return g});
const FX=[0,1,2,3,4].map(i=>{const g=grp();const a=co(new T.ConeGeometry(.24,.8,14),0xff7a2a,g,0,.4,0,.018);co(new T.ConeGeometry(.13,.45,12),0xffd23f,g,0,.24,.14,0);return g});
const HY=grp();kb(.42,.8,.07,0x1c2236,HY,0,0,0,.06,.016);flach(.34,.66,0xbfe8ff,HY,0,0,.045);
const S=[[0,'ruf'],[at(1,0)-.05,'gelogen'],[at(2,0)-.05,'rennt'],[E[2]+.02,'saust'],[at(3,0)-.05,'wo'],[at(4,0)-.05,'deck'],[at(5,0)-.05,'gesagt'],[at(6,0)-.05,'kalt'],[at(7,0)-.05,'fuenf'],[E[7]+.2,'warte'],[E[7]+1.05,'warte2'],[at(8,0)-.05,'laengste'],[at(8,.55),'laengste2'],[at(9,0)-.35,'ruf2'],[at(10,0)-.05,'trick'],[at(11,0)-.05,'stimmt'],[at(12,0)-.25,'dreimal'],[at(12,.55),'eis'],[at(13,0)-.05,'einmal'],[at(14,0)-.05,'zaehlt'],[at(15,0)-.4,'ruf3'],[at(16,0)-.25,'gekocht'],[at(17,0)-.15,'noe'],[E[17]+.1,'still'],[at(18,0)-.05,'schoen'],[at(18,.45),'haube'],[at(19,0)-.25,'nicht'],[at(20,0)-.05,'folge'],[E[20]+.05,'ende']];
const X={};S.forEach(([,n])=>X[n]=['rennt','trick','dreimal','eis','einmal'].includes(n)?40:['saust','wo','gesagt','warte','warte2','laengste','laengste2','gekocht','noe','still','schoen','haube'].includes(n)?80:0);
const ruf=(n,t)=>{n.hand(0,-.36,2.02,.72,-.5);n.hand(1,.36,2.02,.72,.5)};const herd=()=>{TP.visible=true;TP.position.set(1.15,1.66,-.15);TP.scale.setScalar(.82)};const topfnah=()=>{herd();TP.scale.setScalar(1)};
const sitzt=(x=80,z=-.35)=>{m.G.position.set(x,.35,z);m.haltung('sitz')};
film(S,{m:{n:m,p:[40,0,.3],l:'platt'},f:{n:f,p:[-.75,0,.35],l:'platt'},d:{g:TP,ges:tg,p:[1.15,1.66,-.15],l:'platt',h:0}},{
 ruf:{c:[.15,3.5,8.8,.15,2.35,0],nur:'fd',l:{f:'froh',d:'platt'},blick:{d:[-.8,.2]},w:.06,x:(u,t)=>{herd();ruf(f,t)}},
 gelogen:{c:[1.15,3.0,4.6,1.15,2.05,-.1],nur:'d',l:{d:'platt'},x:topfnah},
 rennt:{c:[40,3.4,8.8,40,2.2,0],nur:'m',l:{m:'froh'},x:(u,t)=>{const e=cl((u-.12)/.9);m.G.position.set(40+mix(-.4,.3,e),mix(.55,0,e)+1.1*sin(e*PI),mix(-.35,1.6,e));if(u<.12)m.haltung('sitz');else m.haltung('geh',t*1.6);geste2(m,t)}},
 saust:{c:[80,3.5,9.2,80,2.2,0],nur:'m',l:{m:'froh'},w:.05,x:(u,t)=>{const e=io(cl(u/.6));m.G.position.set(mix(76.6,80,e),.08*abs(sin(t*16)),-.5);m.haltung('geh',t*1.8);m.G.rotation.z=-.15*(1-e);geste2(m,t)}},
 wo:{c:[80,3.5,7.6,80,2.25,0],nur:'m',l:{m:'skeptisch'},blick:{m:[0,-.9]},x:()=>besteck()},
 deck:{c:nah(-.75,.35,4.4,1.95),nur:'f',l:{f:'platt'},x:(u,t)=>{pos(STP,-.75,1.2,1.2);f.hand(0,-.45,1.2,.8);f.hand(1,.45,1.2,.8)}},
 gesagt:{c:nah(80,-.5,4.0,2.05),nur:'m',l:{m:'wut'},w:.09,x:()=>besteck()},
 kalt:{c:[1.15,3.1,5.4,1.15,2.15,-.1],nur:'d',l:{d:'skeptisch'},t:['8 GRAD','',110],tv:.25,x:(u,t)=>{topfnah();TK.rotation.z=.02*sin(t*50);pos(TH,1.85,2.85,.0);TH.rotation.z=-.35}},
 fuenf:{c:nah(-.75,.35,3.9),nur:'f',l:{f:'froh'},x:(u,t)=>{f.hand(1,.7,2.15+.04*sin(t*10),.55,.1);pos(KL,-1.35,1.8,.95);f.hand(0,-.6,1.55,.55)}},
 warte:{c:[80,3.6,9.0,80,2.75,0],nur:'m',l:{m:'platt'},t:['45 MINUTEN SPÄTER','y',82],tv:.0,x:(u,t)=>{sitzt();GED.visible=true;ZG.rotation.z=-u*16;ZK.rotation.z=-u*1.6;m.hand(0,-.5,1.3,1.0);m.hand(1,.5,1.3,1.0)}},
 warte2:{c:[80,3.6,9.0,80,2.75,0],nur:'m',l:{m:'platt'},t:['45 MINUTEN SPÄTER','y',82],tv:-1,x:(u,t)=>{sitzt();GED.visible=BT.visible=WEB.visible=true;ZG.rotation.z=-14-u*16;m.K.rotation.x=.12;m.hand(0,-.5,1.3,1.0);m.hand(1,.5,1.3,1.0)}},
 laengste:{c:nah(80,-.3,4.0,2.25),nur:'m',l:{m:'platt'},x:(u,t)=>{sitzt();BT.visible=WEB.visible=GED.visible=true;SPI.position.y=1.8+.15*sin(t*3)}},
 laengste2:{c:[80,3.7,7.0,80,2.5,0],nur:'m',l:{m:'skeptisch'},x:(u,t)=>{sitzt();BT.visible=WEB.visible=GED.visible=true;m.hand(0,-.15,1.75,.95);m.hand(1,.5,1.3,1.0)}},
 ruf2:{c:[.15,3.5,8.8,.15,2.45,0],nur:'fd',l:{f:'froh',d:'froh'},t:['AM NÄCHSTEN TAG','y',88],tv:.0,x:(u,t)=>{herd();ruf(f,t);dampf(1.15,2.7,-.2,t)}},
 trick:{c:[40,3.1,7.0,40,2.05,0],nur:'m',l:{m:'platt'},blick:{m:[.3,-.6]},x:(u,t)=>{m.G.position.set(40,.55,-.35);m.haltung('sitz');pos(HY,40.35,1.95,.75);HY.rotation.y=PI;m.hand(1,.42,1.55,1.0);m.hand(0,-1.0,2.1+.06*sin(t*8),-.1)}},
 stimmt:{c:[1.15,3.1,4.9,1.15,2.15,-.1],nur:'d',l:{d:'platt'},x:(u,t)=>{topfnah();dampf(1.15,2.85,-.3,t,0xffffff,.8);DK.position.y=1.12+.07*abs(sin(t*14));TK.rotation.x=.05}},
 dreimal:{c:[40,3.7,9.0,40,2.35,0],nur:'mf',l:{m:'schreck',f:'wut'},blick:{m:[.9,.2],f:[-.8,0]},w:.12,x:(u,t)=>{m.G.position.set(39.0,.55,-.35);m.haltung('sitz');m.hand(0,-.6,2.0,.5);m.hand(1,.6,2.0,.5);f.G.position.set(mix(42.6,40.9,io(cl(u/.3))),0,.7);f.hand(0,-.6,1.9+.15*sin(t*16),.6,0,1);f.hand(1,.55,1.05,.32)}},
 eis:{c:nah(40.9,.7,4.9,1.8),nur:'f',l:{f:'wut'},x:(u,t)=>{f.G.position.set(40.9,0,.7);pos(PL,40.9,1.12,1.55,1.0);f.hand(0,-.42,1.12,.8);f.hand(1,.42,1.12,.8)}},
 einmal:{c:nah(40,-.35,4.0,2.05,.55),nur:'m',l:{m:'wut'},w:.07,x:(u,t)=>{m.G.position.set(40,.55,-.35);m.haltung('sitz');m.hand(1,.72,2.05+.08*sin(t*14),.55,0,1)}},
 zaehlt:{c:[1.15,3.3,6.0,1.15,2.45,-.1],nur:'d',l:{d:'platt'},x:(u,t)=>{topfnah();TP.position.y=1.66;pos(TA,1.15,3.75,-.3);TA.rotation.z=-.04}},
 ruf3:{c:[.15,3.5,8.8,.15,2.45,0],nur:'md',l:{m:'froh',d:'schreck'},blick:{d:[-.9,.2]},t:['AM SONNTAG','y',96],tv:.0,x:(u,t)=>{herd();m.G.position.set(-.75,0,.35);KMU.visible=true;ruf(m,t)}},
 gekocht:{c:nah(80,.0,4.4,2.15),nur:'f',l:{f:'froh'},x:(u,t)=>{f.G.position.set(80,0,0);f.hand(0,-.16,1.4,.68);f.hand(1,.16,1.4,.72);HZ.forEach((h,i)=>pos(h,80+[-.72,.74,.6][i],2.75+[.1,-.1,.55][i]+.08*sin(t*4+i),.35,[.6,.5,.4][i]))}},
 noe:{c:[80,3.5,8.2,80,2.25,0],nur:'m',l:{m:'platt'},x:(u,t)=>{sitzt();KMU.visible=true;m.hand(0,-.4,1.3,1.0);m.hand(1,1.05,2.05,.5,-.5,1)}},
 still:{c:nah(80,0,3.5,2.05),nur:'f',l:{f:'platt'},punkt:1,x:()=>f.G.position.set(80,0,0)},
 schoen:{c:nah(80,0,4.0,2.05),nur:'f',l:{f:'froh'},x:()=>{f.G.position.set(80,0,0);f.hand(0,-.16,1.4,.68);f.hand(1,.16,1.4,.72)}},
 haube:{c:[80,3.6,9.7,80,2.4,0],nur:'mf',l:{f:'froh',m:'schreck'},blick:{f:[-.8,0]},w:.1,x:(u,t)=>{m.G.position.set(79.1,0,1.75);KMU.visible=true;f.G.position.set(80.9,0,1.75);pos(KL,78.3,1.9,2.2,.9);m.hand(0,-.75,1.75,.4);m.hand(1,.55,1.05,.3);f.hand(0,-1.15,2.1,.25);f.hand(1,.55,1.05,.32)}},
 nicht:{c:[.75,3.5,7.4,.75,2.45,0],nur:'md',l:{d:'schreck',m:'froh'},w:.1,x:(u,t)=>{herd();TP.scale.setScalar(.95);TK.rotation.z=.03*sin(t*45);KMU.visible=true;m.G.position.set(-.35,0,-.3);pos(KL,.15,2.35,.35);m.hand(1,.55,2.0,.55);FX.forEach((q,i)=>pos(q,.45+i*.35,1.64,-.75-.1*(i%2),1+.25*sin(t*17+i*2)));dampf(1.15,2.9,-.5,t,0x59607a)}},
 folge:{c:[0,3.5,9.9,0,2.3,0],l:{m:'froh',f:'froh',d:'zu'},x:(u,t)=>fin(t)},ende:{c:[0,3.5,9.8,0,2.3,0],l:{m:'froh',f:'froh',d:'zu'},x:(u,t)=>fin(t)}
},{jedes:(N,u,t)=>{an(X,N);[BT,KMU,KF,GED,WEB,TH,GA,ME,KL,PL,STP,TA,HY,...HZ,...FX,...DA].forEach(q=>q.visible=false);TK.rotation.set(0,0,0);DK.position.y=1.12;HY.rotation.set(0,0,0);KL.rotation.set(0,0,0);ZG.rotation.z=-2;ZK.rotation.z=-1}});
function pos(g,x,y,z,k=1){g.visible=true;g.position.set(x,y,z);g.scale.setScalar(k)}
function geste2(n,t){n.hand(0,-.85,2.3+.12*sin(t*15),.3);n.hand(1,.85,2.3+.12*cos(t*15),.3)}
function besteck(){m.G.position.set(80,0,-.5);pos(GA,79.25,2.35,.35);pos(ME,80.75,2.35,.35);m.hand(0,-.75,1.95,.75);m.hand(1,.75,1.95,.75)}
function fin(t){herd();TK.rotation.z=.03*sin(t*40);FX.forEach((q,i)=>pos(q,.45+i*.35,1.64,-.75-.1*(i%2),1+.25*sin(t*17+i*2)));dampf(1.15,2.7,-.5,t,0x59607a);KMU.visible=true;m.G.position.set(-.12,0,1.0);m.G.scale.setScalar(.85);f.G.position.set(-1.3,0,.6);f.G.scale.setScalar(.85);f.hand(0,-.16,1.4,.68);f.hand(1,.16,1.4,.72);m.hand(1,.8,2.0+.1*sin(t*12),.35);m.hand(0,-.55,1.05,.32)}
