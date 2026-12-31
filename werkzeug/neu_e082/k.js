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

const WZ=set(0,0xf5d9b8,0xa8683a,-3.6,0xeccda8),BT=set(40,0x262b4a,0x1c2036,-3.4,0x2b3154),ST=set(80,0xa9c6e6,0xf4f8ff,-22,0,0,0);
/* Oma: Sessel, Tischchen, Bilder, Fenster */
const SE=grp(0,0,-.9,WZ);kb(2.6,.9,1.5,0xc05a5a,SE,0,.5,0,.2,.03);kb(2.6,2.3,.5,0xc05a5a,SE,0,1.6,-.65,.3,.03);[-1.3,1.3].forEach(x=>kb(.45,1.4,1.6,0xc05a5a,SE,x,.7,.05,.18,.028));
{const f=grp(-1.55,5.0,-3.4,WZ);kb(1.7,2.1,.12,0xffffff,f,0,0,0,.03,.026);flach(1.45,1.85,0x9fc4ea,f,0,0,.07);kb(.07,1.85,.05,0xffffff,f,0,0,.09,0,0);kb(1.45,.07,.05,0xffffff,f,0,0,.09,0,0);kb(1.9,.14,.3,0xffffff,f,0,-1.1,.1,.02,.02)}
{const g=grp(1.5,5.1,-3.4,WZ);kb(1.3,1.5,.1,0xd9a05a,g,0,0,0,.03,.024);flach(1.05,1.25,0xe4f4ee,g,0,0,.06);ei(.3,.36,.04,0x3fc6bd,g,0,-.02,.07,.012);[-.1,.1].forEach(x=>{ei(.09,.1,.02,0xffffff,g,x,.06,.12,.006);ei(.035,.04,.02,0x14161f,g,x,.06,.15,0)});kb(.7,.35,.04,0xf2703a,g,0,-.46,.08,.04,.012)}
const TI=grp(1.95,0,.1,WZ);zy(.62,.62,.1,0x8a5a36,TI,0,1.2,0,.022);zy(.08,.08,1.2,0x8a5a36,TI,0,.6,0,.014);kb(.75,.25,.6,0x3f8a6a,TI,0,1.38,0,.08,.022);const WS=zy(.2,.2,.06,0xf6f0dc,TI,0,1.53,.08,.012);
const hoerer=c=>{const g=grp();kb(.16,.75,.18,c,g,0,0,0,.07,.018);[-.32,.32].forEach(y=>kb(.3,.22,.26,c,g,-.08,y,.02,.07,.018));return g};
const o=oma();s.add(o.G);const HO=hoerer(0x3f8a6a);o.G.add(HO);const oh=()=>{HO.visible=true;HO.position.set(.78,2.1,.18);HO.rotation.z=-.08;o.hand(1,.86,1.95,.28,.3)};
const BR=grp(0,1.12,.42,o.K);[-.2,.2].forEach(x=>co(new T.TorusGeometry(.17,.03,8,26),0x2f6fd0,BR,x,0,0,.01));kb(.1,.03,.03,0x2f6fd0,BR,0,0,0,0,0);BR.rotation.x=-.5;
const RO=grp();kb(1.5,1.9,.05,0x10182c,RO,0,0,0,.03,.022);flach(1.4,1.8,0x18264a,RO,0,0,.03);[[-.38,.5,.42,.3],[.38,.5,.42,.3],[0,.28,.2,.26]].forEach(([x,y,a,b])=>ei(a,b,.03,0xcfe6ff,RO,x,y,.04,0));[-.42,.42].forEach(x=>{ei(.15,.15,.03,0xffffff,RO,x,.15,.06,0);const q=kb(.17,.95,.03,0xcfe6ff,RO,x*1.05,-.38,.05,.05,0);q.rotation.z=x*.15});
/* Betrüger: Keller */
const d=nulli({haut:0xb9b2d6,pulli:0x23283a,hose:0x3b4358,schuh:0x14161f});s.add(d.G);const MU=grp(0,.98,0,d.K);{const k=co(new T.SphereGeometry(.57,28,14,0,PI*2,0,PI*.5),0x14161f,MU,0,-.22,-.02,.022);k.scale.set(1,1.05,.95);const r=co(new T.TorusGeometry(.53,.085,10,30),0x2c3350,MU,0,-.16,-.02,.016);r.rotation.x=PI/2}
[1,2,3].forEach(i=>d.K.children[i].visible=false);const HA=grp(0,0,0,d.G);{const b=kb(.36,.72,.07,0x14161f,HA,.76,2.12,.2,.05,.018);b.rotation.z=-.08}const dh=()=>{HA.visible=true;d.hand(1,.86,1.95,.28,.3)};
const TB=grp(40,0,0);kb(4.4,.18,1.3,0x6a4a3a,TB,0,1.35,.55,.03,.026);[-2,2].forEach(x=>kb(.16,1.3,1.1,0x4a3428,TB,x,.65,.55,.02,.02));
const MO=grp(-1.12,1.45,.55,TB);MO.scale.setScalar(.82);kb(1.35,1.0,.12,0x10131f,MO,0,.75,0,.05,.024);kb(.5,.12,.4,0x10131f,MO,0,.05,0,.03,.016);kb(.12,.3,.1,0x10131f,MO,0,.2,0,.02,.01);schild(1.2,.86,'#7fe0a0',[['PLAN:',90,.3],['1. OMA ANRUFEN',52,.52],['2. REICH WERDEN',50,.72]],MO,0,.75,.07);
const LP=grp(0,6.6,-.6,BT);zy(.02,.02,2,0x10131f,LP,0,1,0,0);co(new T.ConeGeometry(.6,.5,24,1,true),0xffd23f,LP,0,-.1,0,.02);ku(.18,0xfff3b0,LP,0,-.32,0,0);[[-1.6,4.7],[1.5,4.9],[1.35,3.6]].forEach(([x,y],i)=>{const q=schild(.9,.6,'#fff2a8',[[['FALSCHER','FALSCHE','FALSCHES'][i],58,.42],[['ENKEL','POLIZEI','KIND'][i],66,.78]],BT,x,y,-3.3);q.rotation.z=.08*(i-1)});
const DO=[...Array(9)].map((_,i)=>{const g=grp();zy(.17,.17,.45,[0x3f86d8,0xe2483d,0x5fb84a][i%3],g,0,.22,0,.014);g.position.set(40.45+(i%5)*.4,1.45+Math.floor(i/5)*.47,.45+(i%2)*.15);return g});
const TRN=[-1,1].map(q=>{const e=ei(.055,.09,.03,0x7fd8ff,d.K,q*.25,.38,.47,.008);return e});const SB=grp(0,.2,.4,d.K);for(let i=0;i<16;i++){const a=PI*(.1+.8*i/15);kb(.03,.05,.02,0x3b3350,SB,-.38*cos(a),-.3*sin(a)+.06,.12-.25*Math.pow(cos(a),2),0,0)}
const GE=[...Array(16)].map((_,i)=>{const q=quad(.9,.45,256,128,(g,W,H)=>{g.fillStyle=i%2?'#8fd0a0':'#f2b27a';g.fillRect(0,0,W,H);g.strokeStyle='#0d1017';g.lineWidth=10;g.strokeRect(4,4,W-8,H-8);g.font='900 76px Inter';g.fillStyle='#0d1017';g.textAlign='center';g.fillText('50',W/2,92)});q.material.side=2;s.add(q);return q});
const UHR=grp(0,4.9,-1.0);{const q=zy(1.15,1.15,.14,0xffffff,UHR,0,0,0,.03);q.rotation.x=PI/2;for(let i=0;i<12;i++){const a=i*PI/6;const e=kb(.07,.2,.03,0x23283a,UHR,.92*sin(a),.92*cos(a),.09,0,0);e.rotation.z=-a}}const Z1=grp(0,0,.12,UHR),Z2=grp(0,0,.15,UHR);kb(.1,.6,.03,0x23283a,Z1,0,.28,0,.01,0);kb(.07,.88,.03,0xe2483d,Z2,0,.4,0,.01,0);
/* Straße im Schnee */
{[[-3.0,-5,0xf0c25a],[3.0,-5,0xe88a6a],[-3.4,-10,0x8fb8d8],[3.4,-10,0xb0d890],[-3.8,-15,0xd9a0c8],[3.8,-15,0xf0d08a]].forEach(([x,z,c])=>{const g=grp(x,0,z,ST);kb(3.0,3.0,3.2,c,g,0,1.5,0,.03,.03);const q=co(new T.CylinderGeometry(.01,2.5,1.7,4,1),0xffffff,g,0,3.8,0,.03);q.rotation.y=PI/4;[-.7,.7].forEach(a=>kb(.7,.8,.08,0xffe9a0,g,a,1.9,1.62,.02,.018))});const w=flach(2.0,2.6,0x8a93a8,ST,0,.02,1.2);w.rotation.x=-PI/2;for(let i=0;i<14;i++)ei(.75,.4+.1*(i%3),.7,0xffffff,ST,(i%2?1:-1)*(.25+.45*((i*.37)%1)),.05,-1.4-i*1.35,.02);[-1.5,1.5].forEach(x=>[0,1.5].forEach(z=>ei(.6,.5,.6,0xffffff,ST,x,.1,z,.02)))}
const SC=grp();{const st=zy(.05,.05,1.9,0xb0763f,SC,0,0,0,.014);kb(1.0,.8,.1,0xe2483d,SC,0,-1.15,.05,.05,.022);kb(.4,.09,.09,0xb0763f,SC,0,.97,0,.03,.014)}
const FL=[...Array(36)].map((_,i)=>{const q=new T.Mesh(new T.CircleGeometry(.05+.02*(i%3),10),nb(0xffffff));s.add(q);return q});const WU=[...Array(7)].map((_,i)=>ku(.16+.04*(i%3),0xffffff,s,0,0,0,.012));
const TA=grp();zy(.2,.17,.38,0xe2483d,TA,0,0,0,.016);co(new T.TorusGeometry(.12,.035,8,20),0xe2483d,TA,.24,0,0,.01);
const m=nulli();s.add(m.G);
const S=[[0,'hallo'],[at(0,.55),'rate'],[at(1,0)-.05,'schnulli'],[at(2,0)-.05,'aeh'],[at(2,.5),'zehn'],[at(3,0)-.05,'brille'],[at(3,.5),'kopf'],[E[3]+.12,'zeit'],[at(4,0)-.05,'arzt'],[at(4,.55),'huefte'],[at(5,0)-.05,'auf'],[at(6,0)-.05,'gem'],[at(7,0)-.05,'nein'],[E[7]+.12,'zeit2'],[at(8,0)-.05,'behalt'],[at(8,.52),'ueber'],[at(9,0)-.05,'wer'],[at(10,0)-.05,'du'],[at(11,0)-.05,'ich'],[at(12,0)-.05,'morgen'],[E[12]+.1,'schipp'],[at(13,0)-.05,'fertig'],[at(14,0)-.05,'fein'],[at(14,.45),'weit'],[at(15,0)-.05,'folge'],[E[15]+.05,'ende']];
const X={};'schnulli brille kopf arzt huefte gem wer du ich morgen'.split(' ').forEach(n=>X[n]=0);'hallo rate aeh zehn zeit auf nein zeit2 behalt ueber'.split(' ').forEach(n=>X[n]=40);'schipp fertig fein weit folge ende'.split(' ').forEach(n=>X[n]=80);
const sitz=()=>{o.haltung('sitz');o.G.position.set(0,.35,-.5)};const uhr=t=>{UHR.visible=true;UHR.position.x=40;Z2.rotation.z=-t*16;Z1.rotation.z=-t*2.6};
const schuett=(x,z,t)=>{SC.visible=true;const a=t*7;SC.position.set(x+.55,1.25+.18*sin(a),z+.75);SC.rotation.set(-.35+.35*sin(a),0,.45);d.hand(0,.05,1.0+.18*sin(a),.7);d.hand(1,.62,1.7+.18*sin(a),.6);WU.forEach((q,i)=>{const v=(t*1.11+i/7)%1;q.visible=true;q.position.set(x-.2-1.4*v-.1*i%2,.5+3.4*v-3.4*v*v,z+.5-(i%3)*.2)})};
film(S,{d:{n:d,p:[40,0,-.3],l:'froh'},o:{n:o,p:[0,.35,-.5],l:'froh'},m:{n:m,p:[-1.1,0,.8],l:'platt'}},{
 hallo:{c:[40,3.4,8.2,40,2.5,0],nur:'d',l:{d:'froh'},t:['UNBEKANNTE NUMMER','r',72],tv:-.4,blick:{d:[-.4,0]},x:()=>{dh();d.hand(0,-.75,1.75,.6)}},
 rate:{c:nah(40,-.3,4.2),nur:'d',l:{d:'froh'},x:(u,t)=>{dh();d.hand(0,-.8,1.7+.06*sin(t*12),.5)}},
 schnulli:{c:nah(0,-.5,4.6,2.05,.35),nur:'o',l:{o:'froh'},w:.08,x:()=>{sitz();oh();o.hand(0,-.85,2.0,.4)}},
 aeh:{c:nah(40,-.3,4.0),nur:'d',l:{d:'skeptisch'},blick:{d:[-.8,.2]},x:dh},
 zehn:{c:nah(40,-.3,3.6),nur:'d',l:{d:'schreck'},t:['10.000 €','r',124],tv:.12,w:.1,x:(u,t)=>{dh();d.hand(0,-.8,2.2,.4)}},
 brille:{c:[0,3.4,8.2,0,2.6,0],nur:'o',l:{o:'skeptisch'},blick:{o:[-.9,-.4]},x:(u,t)=>{sitz();oh();BR.visible=true;o.hand(0,-1.1,.95+.1*sin(t*9),.7)}},
 kopf:{c:nah(0,-.5,4.0,2.4,.35),nur:'o',l:{o:'platt'},blick:{o:[.8,-.5]},x:()=>{sitz();oh();BR.visible=true}},
 zeit:{c:[40,4.0,9.4,40,3.4,0],nur:'d',l:{d:'platt'},t:['2 STUNDEN SPÄTER','y',80],tv:0,x:(u,t)=>{uhr(t);dh();SB.visible=true;DO.slice(0,4).forEach(q=>q.visible=true);d.G.rotation.z=.14;d.hand(0,-.45,1.75,.55)}},
 arzt:{c:nah(0,-.5,4.9,2.05,.35),nur:'o',l:{o:'froh'},x:(u,t)=>{sitz();oh();o.hand(0,-.8,2.2+.1*sin(t*10),.3)}},
 huefte:{c:[0,3.2,6.6,0,2.4,0],nur:'o',l:{o:'schreck'},w:.12,x:(u,t)=>{sitz();oh();RO.visible=true;RO.scale.setScalar(.78);RO.position.set(-.8,1.75,.85);RO.rotation.z=.08+.04*sin(t*8);o.hand(0,-.75,1.0,.9)}},
 auf:{c:nah(40,-.3,3.9),nur:'d',l:{d:'zu'},x:()=>{dh();SB.visible=true;d.hand(0,-.4,1.9,.62)}},
 gem:{c:nah(0,-.5,4.2,2.05,.35),nur:'o',l:{o:'skeptisch'},x:()=>{sitz();oh()}},
 nein:{c:nah(40,-.3,3.3),nur:'d',l:{d:'platt'},blick:{d:[0,-.6]},x:(u)=>{dh();SB.visible=true;TRN.forEach(q=>{q.visible=true;q.position.y=.42-.12*u})}},
 zeit2:{c:[40,4.0,9.4,40,3.4,0],nur:'d',l:{d:'zu'},t:['7 STUNDEN SPÄTER','r',80],tv:0,x:(u,t)=>{uhr(t);dh();SB.visible=true;DO.forEach(q=>q.visible=true);d.G.position.set(39.75,-.1,0);d.G.rotation.z=.42;d.hand(0,-.6,1.5,.7)}},
 behalt:{c:nah(40,-.3,4.2),nur:'d',l:{d:'wut'},w:.2,wd:3,x:(u,t)=>{dh();SB.visible=true;d.G.position.x=40+.02*sin(t*50);d.hand(0,-.85,2.3+.1*sin(t*18),.3)}},
 ueber:{c:[40,3.6,8.4,40,2.8,0],nur:'d',l:{d:'schreck'},w:.1,x:(u,t)=>{dh();SB.visible=true;d.hand(0,-.85,2.4+.1*sin(t*18),.3);GE.forEach((q,i)=>{const v=(u*.7+i*.618)%1;q.visible=true;q.position.set(38.2+((i*.77)%3.6),7*(1-v),-.8+.3*(i%3));q.rotation.set(.6*sin(t*4+i),.8*sin(t*3+i),i)})}},
 wer:{c:[0,3.4,9.0,0,2.5,0],nur:'mo',l:{m:'platt',o:'froh'},blick:{m:[.8,.1],o:[-.7,.1]},x:()=>{o.haltung('sitz');o.G.position.set(.35,.35,-.5);oh();m.G.position.set(-1.25,0,.7);m.K.rotation.y=.35;WS.visible=true}},
 du:{c:nah(0,-.5,4.0,2.05,.35),nur:'o',l:{o:'platt'},x:()=>{sitz();oh();HO.visible=false;o.hand(1,.5,1.05,.6)}},
 ich:{c:nah(-1.1,.8,3.9),nur:'m',l:{m:'schreck'},x:()=>{m.hand(1,.2,1.35,.62)}},
 morgen:{c:[0,3.3,8.6,0,2.4,0],nur:'mo',l:{m:'skeptisch',o:'froh'},blick:{m:[.8,.1],o:[-.6,.2]},x:()=>{o.haltung('sitz');o.G.position.set(.4,.35,-.5);o.hand(1,.95,1.6,.5);m.G.position.set(-1.15,0,.7);TA.visible=true;TA.position.set(1.35,2.15,.05)}},
 schipp:{c:[80,3.2,8.4,80,2.1,0],nur:'d',l:{d:'zu'},t:['AM NÄCHSTEN TAG','y',84],tv:0,x:(u,t)=>{d.G.position.set(80,0,.6);schuett(80,.6,t);SB.visible=true}},
 fertig:{c:nah(80,.6,4.4),nur:'d',l:{d:'froh'},x:()=>{d.G.position.set(80,0,.6);SC.visible=true;SC.position.set(80.85,1.7,1.1);d.hand(1,.8,1.6,.55);SB.visible=true}},
 fein:{c:nah(80,.8,4.1),nur:'o',l:{o:'froh'},x:()=>{o.G.position.set(80,0,.8);TA.visible=true;TA.position.set(80.4,1.6,1.5);o.hand(1,.62,1.45,.5)}},
 weit:{c:[80,4.6,10.4,80,1.3,0],nur:'od',l:{d:'schreck',o:'froh'},x:(u,t)=>{o.G.position.set(78.95,0,1.4);d.G.position.set(80.85,0,1.0);SC.visible=true;SC.position.set(81.55,1.6,1.4);d.hand(1,.65,1.5,.4);o.hand(1,.8,2.0,.4,-.6,1)}},
 folge:{c:[80,3.3,9.8,80,2.6,0],l:{m:'froh',o:'froh',d:'zu'},x:fin},ende:{c:[80,3.3,9.7,80,2.6,0],l:{m:'froh',o:'froh',d:'zu'},x:fin}
},{jedes:(N,u,t)=>{an(X,N);[HO,HA,BR,RO,SB,UHR,SC,TA,...TRN,...DO,...GE,...FL,...WU].forEach(q=>q.visible=false);WS.visible=true;vor.forEach(q=>q.visible=false);const b=X[N]==40,a=X[N]==80;TB.visible=b;he.intensity=b?1.25:1.6;su.intensity=b?1.4:1.8;d.K.rotation.y=0;if(a)FL.forEach((q,i)=>{const v=(t*.14+i*.618)%1;q.visible=true;q.position.set(80-4+((i*1.37)%8)+.2*sin(t+i),8*(1-v),-1.8-(i%5)*.9)})}});
function fin(u,t){m.G.position.set(78.65,0,.9);o.G.position.set(80,0,1.1);d.G.position.set(81.3,0,.6);SB.visible=true;schuett(81.3,.6,t);SC.position.x=81.95;WU.forEach(q=>q.visible=false);TA.visible=true;TA.position.set(80.5,1.55,1.8);o.hand(1,.5,1.4,.65);m.hand(0,-.75,2.0+.12*sin(t*12),.35);o.hand(0,-.45,1.3,.6)}
