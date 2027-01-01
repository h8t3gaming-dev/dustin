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

const KU=set(0,0xffdc8f,0xc77a4a,-3.6,0xf9d07c),SL=set(40,0x8a5a36,0xb87a42,-3.2,0,0),WO=set(80,0xbfe0d2,0x9a6a4a,-3.6,0xb2d6c6);
/* Schere mit Gesicht: Klingen oben, Griffe unten */
const SC=grp(),SK=grp(0,1.05,0,SC);const KL=[-1,1].map(q=>{const g=grp(q*.1,.42,-.02,SK);const sh=new T.Shape();sh.moveTo(-.17,0);sh.lineTo(.17,0);sh.lineTo(q*-.1,1.5);sh.closePath();const b=co(new T.ExtrudeGeometry(sh,{depth:.08,bevelEnabled:false}),0xd5deea,g,0,0,0,.022);g.rotation.z=-q*.2;return g});
kb(1.06,1.0,.5,0xe2483d,SK,0,0,0,.2,.03);[-1,1].forEach(q=>{const r=co(new T.TorusGeometry(.3,.11,14,30),0xe2483d,SK,q*.36,-.72,0,.024);r.scale.set(1,1.05,1)});ku(.07,0xffd23f,SK,0,.44,.24,.012);const sg=gs(SK,0,-.02,.265,.98,0xe2483d);
const schnipp=(t,k=1)=>KL.forEach((g,i)=>g.rotation.z=(i?-1:1)*(.14+.1*k*abs(sin(t*9))));
/* Küche: Kommode mit offener Schublade, Regal */
kb(1.9,1.7,.14,0xffffff,KU,-1.6,5.2,-3.5,.03,.026);flach(1.65,1.45,0x9ad8f5,KU,-1.6,5.2,-3.42);kb(.07,1.45,.05,0xffffff,KU,-1.6,5.2,-3.38,0,0);
kb(2.4,.12,.6,0xb87a42,KU,1.5,4.5,-3.2,.02,.02);[[.7,0xe2483d],[1.2,0x3f86d8],[1.75,0x5fb84a],[2.25,0xffd23f]].forEach(([x,c])=>{zy(.19,.19,.5,c,KU,x,4.82,-3.2,.018);zy(.2,.2,.08,0xffffff,KU,x,5.1,-3.2,.012)});
const KO=grp(1.05,0,-.5,KU);kb(1.9,.25,1.1,0x3f8f86,KO,0,.13,0,.03,.026);kb(1.9,.14,1.2,0xfff6e6,KO,0,1.75,0,.03,.024);[-.9,.9].forEach(x=>kb(.12,1.6,1.1,0x3f8f86,KO,x,.9,0,.02,.024));kb(1.8,1.5,.1,0x2f6f68,KO,0,.9,-.5,0,0);[.45,.92].forEach(y=>{kb(1.66,.42,.1,0x52a89e,KO,0,y,.52,.04,.022);ku(.06,0xffd23f,KO,0,y,.6,.01)});
const DR=grp(0,1.4,.72,KO);kb(1.66,.36,.1,0x52a89e,DR,0,0,.5,.04,.022);ku(.06,0xffd23f,DR,0,0,.58,.01);kb(1.6,.06,1.0,0xc98d4e,DR,0,-.16,0,0,.014);[-.78,.78].forEach(x=>kb(.06,.3,1.0,0xc98d4e,DR,x,0,0,0,.014));
/* Schublade innen */
kb(6.6,1.5,.3,0xc98d4e,SL,0,.75,-1.25,.04,.03);[-3.1,3.1].forEach(x=>kb(.3,1.5,5,0xc98d4e,SL,x,.75,1,.04,.03));
const FC=[0xe2483d,0x3f86d8,0xffd23f,0x5fb84a,0xe85a9b,0x8b5fd0,0xff8a2d];const ding=(i,p=s)=>{const g=grp(0,0,0,p),c=FC[i%7],k=i%6;if(k==0){zy(.14,.14,.5,c,g,0,0,0,.018);zy(.06,.06,.08,0xd5deea,g,0,.29,0,.01)}else if(k==1){const q=co(new T.TorusGeometry(.26,.1,12,26),0xffe9a8,g,0,0,0,.018)}else if(k==2){zy(.05,.05,.95,c,g,0,0,0,.016);co(new T.ConeGeometry(.05,.14,12),0xf6d3a0,g,0,.54,0,.01)}else if(k==3){kb(.5,.34,.16,0xffffff,g,0,0,0,.03,.018);kb(.5,.1,.17,c,g,0,.08,0,0,0)}else if(k==4){ku(.2,c,g,0,0,0,.02)}else{kb(.7,.14,.3,c,g,0,0,0,.05,.018)}return g};
[...Array(16)].forEach((_,i)=>{const g=ding(i,SL);g.position.set(-2.3+((i*1.37)%4.6),.25+.1*(i%2),-.85+((i*.9)%1.1));if(abs(g.position.x)<.75)g.position.x+=i%2?1.2:-1.2;g.rotation.set(0,0,1.2+.5*sin(i*3))});
const FL=[...Array(18)].map((_,i)=>ding(i));[0,1,2,3,4].forEach(i=>{const g=ding(i*2+1,DR);g.scale.setScalar(.55);g.position.set(-.6+i*.18,.08,.1*(i%2));g.rotation.z=.8+i});
/* Wohnzimmer */
kb(3.9,.9,1.4,0x8b5fd0,WO,0,.5,-.9,.2,.03);kb(3.9,1.7,.45,0x8b5fd0,WO,0,1.25,-1.5,.2,.03);[-1.9,1.9].forEach(x=>kb(.42,1.25,1.5,0x8b5fd0,WO,x,.65,-.9,.16,.028));kb(1.9,1.4,.1,0xffffff,WO,0,4.9,-3.5,.03,.026);flach(1.65,1.15,0xffd9a0,WO,0,4.9,-3.44);ei(.3,.36,.04,0x3fc6bd,WO,0,4.9,-3.42,.014);
const LA=grp(-2.1,0,-2.2,WO);zy(.05,.05,4.2,0x3b4358,LA,0,2.1,0,.014);co(new T.CylinderGeometry(.35,.6,.7,24),0xffd23f,LA,0,4.3,0,.02);
const ZT=grp();kb(1.5,1.05,.05,0xf4f1e4,ZT,0,0,0,.01,.02);schild(1.35,.28,'#f4f1e4',[['TAGBLATT',96,.8]],ZT,0,.33,.035);for(let i=0;i<4;i++)flach(1.2,.05,0x9aa0ac,ZT,0,.1-i*.14,.035);
const m=nulli();s.add(m.G);const f=mama();s.add(f.G);
const BR=grp(0,0,0,f.K);[-1,1].forEach(q=>{const r=co(new T.TorusGeometry(.17,.035,10,28),0x2b3a8f,BR,q*.21,0,0,.012);flach(.0,.0,0xffffff,BR,0,0,0)});kb(.1,.05,.05,0x2b3a8f,BR,0,.02,0,0,.008);const br=(w)=>{BR.visible=!!w;if(w=='kopf'){BR.position.set(0,1.0,.5);BR.rotation.x=-.5}else{BR.position.set(0,.62,.6);BR.rotation.x=0}};
const UM=grp(0,1.5,-.42,m.G);{const sh=new T.Shape();sh.moveTo(-.4,0);sh.lineTo(.4,0);sh.lineTo(.85,-1.35);sh.lineTo(-.85,-1.35);sh.closePath();co(new T.ExtrudeGeometry(sh,{depth:.05,bevelEnabled:false}),0xe2483d,UM,0,0,0,.022)}
const BE=grp();zy(.05,.05,2.4,0xc98d4e,BE,0,1.4,0,.016);kb(.9,.4,.25,0xffd23f,BE,0,.2,0,.04,.022);
const S=[[0,'wo'],[at(1,0)-.05,'inschub'],[at(2,0)-.05,'nichtda'],[at(3,0)-.05,'hallo'],[at(4,0)-.05,'geguckt'],[at(5,0)-.05,'ueberall'],[at(6,0)-.05,'schob'],[at(7,0)-.05,'wennich'],[at(7,.55),'wennich2'],[at(8,0)-.05,'sie'],[E[8]+.05,'such'],[E[8]+.95,'naht'],[at(9,0)-.05,'undwas'],[E[9]+.08,'starr'],[at(10,0)-.05,'eben'],[at(11,0)-.05,'wohne'],[at(12,0)-.05,'brille'],[at(13,0)-.05,'moment'],[at(14,0)-.05,'wennm'],[E[14]+.05,'marsch'],[at(15,0)-.05,'undwas2'],[E[15]+.1,'still'],[at(16,0)-.05,'zimmer'],[E[16]+.05,'geht'],[at(17,0)-.05,'gegen'],[at(18,0)-.05,'folge'],[E[18]+.05,'ende']];
const X={};S.forEach(([,n])=>X[n]=['inschub','geguckt','wennich','wennich2','brille','undwas2','still','zimmer','geht','folge','ende'].includes(n)?80:['hallo','schob'].includes(n)?40:0);
const flieg=(u,x0,t,n=18)=>FL.slice(0,n).forEach((g,i)=>{const v=((u*1.5+i/n)%1);g.visible=true;g.position.set(x0+(i%2?-1:1)*(.3+2.1*v*(.4+(i%5)/6)),1.6+4.2*v-4.6*v*v+1.2*((i*.37)%1),.9+.9*((i*.61)%1)*v);g.rotation.set(t*7+i,i,t*9+i);g.scale.setScalar(.9)});
const wuehl=(t)=>{m.hand(0,.55+.12*sin(t*23),1.75+.12*abs(cos(t*23)),.75);m.hand(1,1.25+.12*cos(t*23),1.75+.12*abs(sin(t*23)),.5)};
const scD=()=>{SC.visible=true;SC.scale.setScalar(.48);SC.position.set(1.45,1.1,.3);SK.rotation.z=-.12};
film(S,{m:{n:m,p:[-.55,0,.35],l:'skeptisch'},f:{n:f,p:[80,.55,-.35],l:'platt'},d:{g:SC,ges:sg,p:[40,.1,1.0],l:'platt',h:1.3}},{
 wo:{c:[.25,3.7,8.9,.25,2.35,0],weg:'f',l:{m:'skeptisch'},blick:{m:[.8,-.8]},x:(u,t)=>{scD();wuehl(t*.45);if(u>.15)flieg(u,1.0,t,4)}},
 inschub:{c:nah(80,-.35,5.2,1.9,.55),nur:'f',l:{f:'platt'},blick:{f:[0,-.7]},x:()=>sofaf(1)},
 nichtda:{c:nah(-.55,.35,3.7),nur:'m',l:{m:'wut'},w:.05,x:()=>{m.hand(0,-.9,1.7,.4);m.hand(1,.9,1.7,.4)}},
 hallo:{c:[40,2.7,7.2,40,1.45,0],nur:'md',l:{d:'platt',m:'skeptisch'},x:(u,t)=>innen(t)},
 geguckt:{c:nah(80,-.35,4.0,1.9,.55),nur:'f',l:{f:'platt'},x:()=>{sofaf(1);ZT.position.y=1.35}},
 ueberall:{c:[.25,3.7,8.9,.25,2.5,0],weg:'f',l:{m:'wut'},w:.08,x:(u,t)=>{scD();m.hand(0,-.9,2.2+.1*sin(t*15),.3);m.hand(1,.9,2.2+.1*cos(t*15),.3);flieg(u+.5,1.0,t,14)}},
 schob:{c:[40,2.7,7.2,40,1.45,0],nur:'md',l:{d:'platt',m:'skeptisch'},x:(u,t)=>{const e=io(cl((u-.25)/.45));innen(t,e*.72)}},
 wennich:{c:[80,2.1,5.9,80,2.0,0],nur:'f',l:{f:'platt'},x:(u)=>{f.G.position.set(80,mix(.3,0,cl(u/.2)),.4);he.intensity=mix(1.5,.75,cl(u/.5));f.hand(0,-.55,1.05,.32);f.hand(1,.55,1.05,.32)}},
 wennich2:{c:nah(80,.4,3.1,1.9),nur:'f',l:{f:'wut'},w:.08,x:()=>{f.G.position.set(80,0,.4);he.intensity=.6;f.hand(1,.5,2.05,.75,0,1)}},
 sie:{c:nah(-.55,.35,3.2),nur:'m',l:{m:'schreck'},w:.12,x:(u,t)=>{m.K.position.x=.03*sin(t*45);m.hand(0,-.6,2.0,.5);m.hand(1,.6,2.0,.5)}},
 such:{c:[.25,3.8,9.0,.25,2.5,0],weg:'f',l:{m:'schreck',d:'platt'},t:['SCHNELL!','r',120],tv:0,w:.1,x:(u,t)=>{scD();wuehl(t*1.6);flieg(u*1.5,1.0,t)}},
 naht:{c:[-.1,3.8,9.2,-.1,2.6,0],l:{m:'schreck',f:'platt',d:'platt'},w:.18,x:(u,t)=>{scD();wuehl(t*1.6);flieg(u*1.5+.4,1.0,t);f.G.position.set(mix(-3.6,-1.65,io(cl(u/.5))),.05*abs(sin(t*12)),-.9);f.haltung('geh',t);he.intensity=1.15}},
 undwas:{c:[.1,3.4,8.8,.1,2.2,0],l:{f:'platt',m:'schreck',d:'froh'},blick:{f:[-.7,0],m:[.7,.3]},x:(u,t)=>hoch(t)},
 starr:{c:nah(.2,.5,4.0,1.7),nur:'d',l:{d:'froh'},x:(u,t)=>{SC.scale.setScalar(.85);SC.position.set(.2,.95,.5);schnipp(t)}},
 eben:{c:nah(-.55,.35,3.5),nur:'m',l:{m:'wut'},x:()=>{m.hand(0,-.9,1.75,.4);m.hand(1,.9,1.75,.4)}},
 wohne:{c:nah(.2,.5,4.0,1.7),nur:'d',l:{d:'platt'},t:['SEIT 1998','y',110],tv:1.1,x:()=>{SC.scale.setScalar(.85);SC.position.set(.2,.95,.5)}},
 brille:{c:[80,3.4,7.8,80,2.05,0],nur:'f',l:{f:'skeptisch'},blick:{f:[.9*sin(2),-.5]},t:['EINE STUNDE SPÄTER','y',82],tv:0,x:(u,t)=>{br('kopf');f.G.position.set(80,0,.5);f.K.rotation.y=.35*sin(t*4);f.hand(0,-.9,1.5+.15*sin(t*9),.5);f.hand(1,.9,1.5+.15*cos(t*9),.5)}},
 moment:{c:nah(0,.35,3.5),nur:'m',l:{m:'froh'},x:(u)=>{m.G.position.set(0,0,.35);he.intensity=mix(1.6,.9,cl(u));m.hand(0,-.15,1.5,.72);m.hand(1,.15,1.5,.76)}},
 wennm:{c:[0,1.5,6.0,0,2.0,0],nur:'m',l:{m:'wut'},x:(u,t)=>{m.G.position.set(0,0,.35);UM.visible=true;UM.rotation.z=.08*sin(t*9);m.hand(0,-.55,1.05,.32);m.hand(1,.5,2.05,.75,0,1)}},
 marsch:{c:[0,1.7,8.4,0,2.3,0],nur:'m',l:{m:'froh'},w:.05,x:(u,t)=>{m.G.position.set(0,.07*abs(sin(t*9)),mix(-1.6,2.1,cl(u/1.3)));m.haltung('geh',t*1.1);UM.visible=true;UM.rotation.x=.45+.1*sin(t*13);m.hand(0,-.7,1.2+.3*sin(t*9),.4);m.hand(1,.7,1.2-.3*sin(t*9),.4)}},
 undwas2:{c:[80,3.5,8.6,80,2.2,0],nur:'mf',l:{m:'froh',f:'platt'},blick:{m:[.8,.4],f:[-.7,0]},x:()=>zeigt()},
 still:{c:nah(80.8,.3,3.3,2.2),nur:'f',l:{f:'platt'},punkt:1,x:()=>{zeigt();m.G.visible=false}},
 zimmer:{c:nah(80.8,.3,3.2,1.85),nur:'f',l:{f:'wut'},w:.08,x:()=>{zeigt();m.G.visible=false}},
 geht:{c:[79.8,3.6,9.2,79.8,2.2,0],nur:'mf',l:{m:'platt',f:'froh'},x:(u,t)=>{zeigt();br('nase');m.haltung('geh',t*.8);m.G.rotation.y=-1.35;m.G.position.x=mix(79.1,78.6,cl(u/.7));m.K.rotation.x=.35;m.hand(0,-.4,.9,.1);m.hand(1,.4,.9,.1)}},
 gegen:{c:[1.2,2.9,4.3,1.25,1.85,0],nur:'d',l:{d:'zu'},x:(u,t)=>{SC.visible=true;SC.scale.setScalar(.75);SC.position.set(1.25,1.15,.25);SK.rotation.z=.08*sin(t*5)}},
 folge:{c:[80,3.7,9.2,80,2.45,0],l:{m:'platt',f:'froh',d:'froh'},x:(u,t)=>fin(t)},ende:{c:[80,3.7,9.1,80,2.45,0],l:{m:'platt',f:'froh',d:'froh'},x:(u,t)=>fin(t)}
},{jedes:(N,u,t)=>{an(X,N);he.intensity=1.6;[ZT,UM,BE,...FL].forEach(q=>q.visible=false);br(0);UM.rotation.set(0,0,0);SK.rotation.z=0;m.K.position.x=0;schnipp(0,0)}});
function sofaf(z){f.G.position.set(80,.55,-.35);f.haltung('sitz');ZT.visible=true;ZT.position.set(80,1.75,.75);ZT.rotation.x=-.2;f.hand(0,-.72,1.25,1.05);f.hand(1,.72,1.25,1.05)}
function innen(t,e=0){m.G.position.set(40+.35*sin(t*1.5),1.15,-2.3);m.K.rotation.y=.4*sin(t*3);SC.position.set(40+1.05*e,.1,1.1);SC.scale.setScalar(.95);SK.rotation.z=-.16*sin(e*PI);if(e>0){m.K.rotation.y=-.3;m.hand(0,mix(-1.0,.0,e)-.1,.75,2.75)}else{m.hand(0,-.9,.9,1.4);m.hand(1,.9,.9,1.4)}}
function hoch(t){f.G.position.set(.95,0,.3);f.hand(0,-.65,2.35,.5);SC.visible=true;SC.scale.setScalar(.55);SC.position.set(.3,2.35,.85);schnipp(t);m.G.position.set(-1.1,0,.3);m.hand(0,-.7,2.0,.4);m.hand(1,.55,1.9,.5)}
function zeigt(){br('kopf');UM.visible=true;m.G.position.set(79.0,0,.2);f.G.position.set(80.8,0,.3);m.hand(1,1.15,2.35,.35,-.9,1);m.hand(0,-.55,1.05,.32)}
function fin(t){br('nase');UM.visible=true;m.G.position.set(78.85,0,.5);BE.visible=true;BE.position.set(79.4+.15*sin(t*7),0,1.05);BE.rotation.z=.12*sin(t*7);m.hand(0,.3+.15*sin(t*7),1.3,.6);m.hand(1,.55+.15*sin(t*7),1.7,.5);f.G.position.set(80.95,0,.3);f.hand(0,-.55,1.05,.32);f.hand(1,.55,1.05,.32);SC.position.set(80.1,0,1.5);SC.scale.setScalar(.6);schnipp(t)}
