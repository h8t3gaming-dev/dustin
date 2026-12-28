import {cam,T,cl,io,mix,cv,co,D,A,E,at,s,kb,zy,flach,schild,boden,nulli,mama,oma,ku,ei,gs,grp,wand,film,kappe} from '../film.js';
const KEV=()=>{const n=nulli({haut:0xb48be6,pulli:0x5fb84a,hose:0x34476b,schuh:0xffd23f});[1,2,3].forEach(i=>n.K.children[i].visible=false);n.MU=grp(0,0,0,n.K);const b=co(new T.SphereGeometry(.58,32,20,0,Math.PI*2,0,Math.PI*.42),0xe2483d,n.MU,0,.62,-.02,.022);b.scale.set(1.03,1.12,.95);co(new T.TorusGeometry(.53,.07,10,32),0xffffff,n.MU,0,.84,-.02,.014).rotation.x=Math.PI/2+.12;ku(.13,0xffffff,n.MU,0,1.31,0,.016);const p=grp(.3,.28,.42,n.K);p.rotation.set(-.55,.3,.5);kb(.36,.13,.05,0xf2c79a,p,0,0,0,.05,.012);kb(.12,.12,.06,0xffe6c8,p,0,0,.01,.02,0);return n};
const KS=[1.28,.8,1.2],KH=1.72;
const wolke=(x,y,z=-12)=>[0,1,2].forEach(i=>ei(.9-.15*i,.5,.4,0xffffff,s,x+i*.9-.9,y+(i==1?.3:0),z,0));
s.background=new T.Color(0x9ad4ee);const HUI=grp();
const RO=grp();{const b=new T.Mesh(new T.PlaneGeometry(200,120),new T.MeshToonMaterial({color:0x7dbb63}));b.rotation.x=-Math.PI/2;b.position.set(0,-.02,-30);b.receiveShadow=true;RO.add(b);const r=new T.Mesh(new T.PlaneGeometry(7.6,120),new T.MeshToonMaterial({color:0x6a7080}));r.rotation.x=-Math.PI/2;r.position.set(0,0,-30);r.receiveShadow=true;RO.add(r);[-3.6,3.6].forEach(x=>{const q=new T.Mesh(new T.PlaneGeometry(.14,120),new T.MeshBasicMaterial({color:0xffffff}));q.rotation.x=-Math.PI/2;q.position.set(x,.02,-30);RO.add(q)})}
const ST=[];const LZ=60;const zieh=(g,z)=>{g.userData.z=z;ST.push(g)};
for(let i=0;i<12;i++){const q=new T.Mesh(new T.PlaneGeometry(.2,2.2),new T.MeshBasicMaterial({color:0xffffff}));q.rotation.x=-Math.PI/2;q.position.set(-1.9,.02,0);RO.add(q);zieh(q,i*5);const q2=q.clone();q2.position.x=1.9;RO.add(q2);zieh(q2,i*5)}
[[-5.2,0],[5.4,6],[-6.6,13],[6.2,20],[-5.4,27],[5.2,34],[-6.4,41],[6.6,48],[-5.0,54]].forEach(([x,z],i)=>{const g=grp(x,0,0,RO);zy(.2,.24,1.8,0x6b4426,g,0,.9,0,.024);if(i%2)ku(1.2,0x4a9a4a,g,0,2.7,0,.03);else{co(new T.ConeGeometry(1.2,2.6,14),0x3a8a4a,g,0,2.9,0,.03)}zieh(g,z)});
{const g=grp(0,0,-46,RO);[[-9,5,0x8ab4c8],[0,7,0x9ac0d2],[10,5.5,0x84aec4]].forEach(([x,h,c])=>co(new T.ConeGeometry(9,h,5),c,g,x,h/2,-3,0))}wolke(-5,14,-40);wolke(5,16,-40);
const AU=[[2.75,0x3f86d8],[-2.75,0xffc52e],[2.75,0x5fb84a]].map(([x,c],i)=>{const g=grp(x,0,0,RO);kb(1.7,.75,2.6,c,g,0,.7,0,.14,.03);kb(1.4,.6,1.4,c,g,0,1.3,-.1,.14,.03);kb(1.2,.42,.06,0xcdeefa,g,0,1.32,.62,.05,0);[-.75,.75].forEach(a=>[-.85,.85].forEach(b=>{const w=zy(.32,.32,.24,0x23283a,g,a,.32,b,.016);w.rotation.z=Math.PI/2}));const f=gs(g,0,.72,1.32,.75,c);return{g,f,z:i*9}});
const SM=grp();const sk=grp(0,0,0,SM);kb(1.9,.28,2.2,0x8b1f2a,sk,0,.42,-.1,.1,.03);kb(1.3,1.35,.35,0xe2483d,sk,0,1.0,.95,.14,.03);kb(1.35,1.5,.25,0x2a2d3a,sk,0,1.5,-.75,.12,.026);kb(1.3,.25,1.0,0x2a2d3a,sk,0,.8,-.3,.1,.024);[-.75,.75].forEach(x=>{zy(.34,.34,.3,0x23283a,sk,x,.34,.85,.022).rotation.z=Math.PI/2;zy(.4,.4,.34,0x23283a,sk,x,.4,-.95,.022).rotation.z=Math.PI/2});{const l=zy(.2,.2,.1,0xfff3a0,sk,0,1.3,1.15,.018);l.rotation.x=Math.PI/2;schild(.75,.2,'#ffffff',[['OMA 1',62,.86,'#0d1017']],sk,0,.62,1.14)}zy(.045,.045,1.3,0x23283a,sk,0,1.78,.92,.012).rotation.z=Math.PI/2;zy(.05,.05,.55,0x23283a,sk,0,1.62,.92,.012);
[-.62,.62].forEach(x=>{const a=zy(.17,.2,1.0,0xc8ccd6,sk,x,.75,-1.35,.02);a.rotation.x=1.15});const FL=[-.62,.62].map(x=>{const g=grp(x,.98,-1.95,sk);const a=co(new T.ConeGeometry(.24,1.5,12),0xff8a2d,g,0,0,-.5,.02);a.rotation.x=-Math.PI/2;const b=co(new T.ConeGeometry(.13,.9,12),0xffe04a,g,0,.05,-.25,0);b.rotation.x=-Math.PI/2;return g});
const o=oma();s.add(o.G);const SB=grp(0,0,0,o.K);[-1,1].forEach(q=>kb(.44,.3,.06,0x14161f,SB,q*.25,.55,.6,.09,.014));kb(.2,.07,.06,0x14161f,SB,0,.6,.6,.02,.0);[-1,1].forEach(q=>{const w=kb(.16,.05,.02,0xffffff,SB,q*.25-.06,.62,.64,.01,0);w.rotation.z=.6});
/* Polizei */
const PC=grp(0,0,0);kb(2.1,.85,1.6,0xf4f4f8,PC,0,.75,0,.14,.03);kb(1.7,.65,1.2,0x2f5fb0,PC,0,1.42,-.1,.14,.03);kb(1.5,.45,.06,0xcdeefa,PC,0,1.44,.52,.05,0);[-.8,.8].forEach(x=>{zy(.34,.34,.3,0x23283a,PC,x,.34,.6,.02).rotation.z=Math.PI/2;zy(.16,.16,.08,0xfff3a0,PC,x*.85,.85,.82,.014).rotation.x=Math.PI/2});const BL=[-.3,.3].map(x=>ku(.18,0x3fa0ff,PC,x,1.88,-.1,.018));schild(.9,.2,'#ffffff',[['POLIZEI',60,.85,'#2f5fb0']],PC,0,.62,.82);
const f=mama({pulli:0x2f5fb0});s.add(f.G);kappe(f,0x2f5fb0,0x14161f);
const KU=grp(40,0,0);{const w=new T.Mesh(new T.PlaneGeometry(26,16),new T.MeshBasicMaterial({color:0xf2d9a8}));w.position.set(0,6,-3.6);KU.add(w);const b=new T.Mesh(new T.PlaneGeometry(26,16),new T.MeshToonMaterial({color:0xb98250}));b.rotation.x=-Math.PI/2;b.position.y=.04;KU.add(b);kb(8,1.7,1,0x8fb8a0,KU,0,.85,-3.0,.04,.026);kb(8.1,.14,1.1,0xffffff,KU,0,1.75,-3.0,.03,.02);const g=grp(1.5,4.8,-3.5,KU);kb(1.9,1.9,.1,0xffffff,g,0,0,0,.04,.024);flach(1.65,1.65,0x9ad4ee,g,0,0,.06)}
const TE=grp();{const q=co(new T.CapsuleGeometry(.09,.5,6,12),0xe2483d,TE,0,0,0,.018);[-.3,.3].forEach(y=>ei(.14,.14,.17,0xe2483d,TE,0,y,.07,.014))}
const m=nulli();s.add(m.G);const k=KEV();s.add(k.G);
[-.12,0,.12].forEach((x,i)=>{const h=zy(.018,.018,.3,0x5a3aa0,k.K,x,.98+(i==1?.04:0),0,.008);h.rotation.z=-x*3});
const HAT=p=>{const g=grp(0,0,0,p);co(new T.SphereGeometry(.58,32,20,0,Math.PI*2,0,Math.PI*.42),0xe2483d,g,0,-.22,0,.022);co(new T.TorusGeometry(.53,.07,10,32),0xffffff,g,0,0,0,.014).rotation.x=Math.PI/2;ku(.15,0xffffff,g,0,.47,0,.016);return g};
/* Beiwagen */
const BW=grp(1.95,0,0,SM);kb(1.6,.95,1.5,0xffc52e,BW,0,.8,-.45,.2,.03);kb(1.4,.55,1.3,0xffc52e,BW,0,.6,.75,.2,.03);kb(1.25,.1,1.1,0x2a2d3a,BW,0,1.28,-.45,.05,.0);zy(.4,.4,.3,0x23283a,BW,.88,.4,-.3,.022).rotation.z=Math.PI/2;zy(.16,.16,.32,0xffffff,BW,.89,.4,-.3,0).rotation.z=Math.PI/2;kb(.7,.14,.2,0x5b6684,BW,-1.0,.55,.2,.03,.016);schild(.8,.2,'#ffffff',[['KEVIN',62,.86,'#0d1017']],BW,0,.62,1.42);
/* Kartoffeln und Topf */
const BRAUN=0xb8834a,GELBK=0xffe08a;const kart=(p,c,x,y,z,r=.2)=>{const e=ei(r*1.2,r*.9,r*.95,c,p,x,y,z,.016);return e};
const TO=grp();zy(.62,.56,.62,0x3f86d8,TO,0,.31,0,.026);co(new T.TorusGeometry(.62,.05,10,36),0x3f86d8,TO,0,.62,0,.014).rotation.x=Math.PI/2;[-1,1].forEach(q=>kb(.22,.09,.16,0x23283a,TO,q*.72,.45,0,.02,.012));zy(.57,.57,.03,0x23405e,TO,0,.6,0,0);
const ORT=[[-.3,.1],[.28,.18],[0,-.25],[.05,.3],[-.28,-.2],[.33,-.12],[0,.02]];
const PB=ORT.map(([x,z],i)=>kart(TO,BRAUN,x,.66+(i==6?.12:0),z,.2)),PG=ORT.map(([x,z],i)=>kart(TO,GELBK,x,.66+(i==6?.12:0),z,.2));
const SA=grp(0,0,0,TO);zy(.57,.57,.08,0xfff3c4,SA,0,.62,0,0);ORT.forEach(([x,z],i)=>{const q=ei(.2,.07,.17,GELBK,SA,x,.71+.03*(i%2),z,.014);q.rotation.z=.2*Math.sin(i*2)});[[-.12,.12],[.2,-.05],[-.35,.02],[.12,.36],[-.05,-.35]].forEach(([x,z])=>zy(.085,.085,.03,0x6fbf4a,SA,x,.8,z,.01));
const HT=HAT(TO);HT.position.set(.05,.82,0);HT.scale.setScalar(.72);HT.rotation.z=.25;
const FH=HAT(s);
const LO=grp();zy(.035,.035,1.5,0xb87f48,LO,0,.65,0,.012);ei(.17,.24,.08,0xb87f48,LO,0,-.15,0,.014);
const SPI=grp();zy(.03,.03,2.6,0xc8ccd6,SPI,0,0,0,.01).rotation.z=Math.PI/2;const SB1=[-.75,0,.75].map(x=>kart(SPI,BRAUN,x,0,0,.3)),SG1=[-.75,0,.75].map(x=>kart(SPI,GELBK,x,0,0,.29));
const SCH=[...Array(18)].map((_,i)=>{const q=co(new T.TorusGeometry(.17,.045,6,16,4.2),BRAUN,s,0,0,0,.01);q.scale.z=2;return q});
const FK=[...Array(12)].map((_,i)=>kart(s,BRAUN,0,0,0,.24));
const DA=[...Array(10)].map(()=>{const q=new T.Mesh(new T.SphereGeometry(.3,12,10),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.75}));s.add(q);return q});
const SP2=[...Array(20)].map((_,i)=>ku(.18+.06*(i%3),0x8a5a36,s,0,0,0,.016));
const PF=grp(0,0,0,SM);{const a=kb(4.0,.6,.14,0x8a93a8,PF,.95,.4,1.85,.05,.03);a.rotation.x=-.25;[-.7,0,.7,1.4,2.1,2.7].forEach(x=>{const c=co(new T.ConeGeometry(.16,.55,10),0x5b6684,PF,x,.25,2.15,.016);c.rotation.x=Math.PI/2})}
/* Feld x=120 */
{const b=new T.Mesh(new T.PlaneGeometry(50,70),new T.MeshToonMaterial({color:0x8a5a36}));b.rotation.x=-Math.PI/2;b.position.set(120,0,-20);b.receiveShadow=true;s.add(b);for(let i=0;i<9;i++)ei(12,.32,.45,0x9a683f,s,120,0,1.6-i*1.7,.02);for(let i=0;i<26;i++){const x=116.4+(i*1.37)%7.4,z=-.1-1.7*(i%5);[-.5,0,.5].forEach(r=>{const e=ei(.09,.3,.06,0x4fa04f,s,x+r*.3,.55,z,.012);e.rotation.z=-r})}
 kb(1.9,.9,.1,0xd9a05a,s,120.4,2.75,-3.2,.03,.024);kb(.14,2.6,.12,0x8a5a36,s,120.4,1.3,-3.25,.02,.016);schild(1.75,.75,'#d9a05a',[['KARTOFFEL-',88,.42],['ACKER',100,.82]],s,120.4,2.75,-3.13)}
const FP=[[119.25,1.0,.9,.66],[120.65,.92,1.0,.56]].map(([x,y,z,r])=>{const g=grp(x,y,z);ei(r*1.1,r*.95,r*.8,0xd9a868,g,0,0,0,.024);[[-.6,.45],[.62,-.1],[.5,.55]].forEach(([a,b])=>ei(.05,.035,.02,0x9a683f,g,a*r,b*r,r*.68,0));const f=gs(g,0,.08,r*.72,r*.95,0xd9a868);return{g,f}});
const FAH=(()=>{const q=[];[[-22,0x7a4e2e],[0,0]].slice(0,1).forEach(()=>{});for(let i=-9;i<=9;i++){const e=new T.Mesh(new T.PlaneGeometry(.55,90),new T.MeshToonMaterial({color:0xa06c42}));e.rotation.x=-Math.PI/2;e.position.set(i*1.15,.03,-30);s.add(e);q.push(e)}return q})();
/* Schnullis Esszimmer x=80 */
{const w=new T.Mesh(new T.PlaneGeometry(26,16),new T.MeshBasicMaterial({color:0x8fc4c0}));w.position.set(80,6,-3.4);s.add(w);const b=new T.Mesh(new T.PlaneGeometry(26,18),new T.MeshToonMaterial({color:0xa8683a}));b.rotation.x=-Math.PI/2;b.position.set(80,.04,0);b.receiveShadow=true;s.add(b);for(let i=-6;i<7;i++){const q=new T.Mesh(new T.PlaneGeometry(.5,16),new T.MeshBasicMaterial({color:0x83b8b4}));q.position.set(80+i*1.4,6,-3.38);s.add(q)}
 const g=grp(78.7,4.6,-3.3);kb(1.7,1.9,.1,0xffffff,g,0,0,0,.04,.024);flach(1.45,1.65,0x9ad4ee,g,0,0,.06);kb(.06,1.65,.04,0xffffff,g,0,0,.08,0,0)}
const UH=grp(81.4,4.7,-3.3);zy(.75,.75,.12,0xffffff,UH,0,0,0,.03).rotation.x=Math.PI/2;for(let i=0;i<12;i++){const a=i*Math.PI/6;kb(.05,.13,.03,0x23283a,UH,.6*Math.sin(a),.6*Math.cos(a),.08,0,0).rotation.z=-a}kb(.08,.36,.03,0x23283a,UH,0,-.17,.1,0,0);const ZG=grp(0,0,.12,UH);kb(.05,.55,.03,0xe2483d,ZG,0,.26,0,0,0);
const TI=grp(80.1,0,1.7);kb(4.0,.14,1.4,0xffffff,TI,0,1.0,0,.04,.026);kb(4.02,.3,.04,0xe2483d,TI,0,.86,.71,.01,.012);[-1.8,1.8].forEach(x=>kb(.14,1,1.0,0x8a5a36,TI,x,.5,0,.03,.016));[-1.15,1.15].forEach(x=>zy(.42,.36,.06,0xe8f0ff,TI,x,1.1,.1,.016));
const GA=grp();zy(.03,.03,.9,0xc8ccd6,GA,0,-.45,0,.01);kb(.24,.05,.05,0xc8ccd6,GA,0,0,0,.01,.01);[-.1,0,.1].forEach(x=>kb(.035,.28,.04,0xc8ccd6,GA,x,.14,0,.01,.008));
const KL=[...Array(5)].map((_,i)=>ei(.11,.09,.1,i%2?GELBK:0xfff3c4,s,0,0,0,.012));
const HD=grp();kb(.3,.6,.08,0x23283a,HD,0,0,0,.05,.014);

const HK=ei(.64,.72,.5,0xd9d6e2,o.K,0,.35,-.22,.02);
const S=[[0,'anruf'],[at(1,0)-.08,'fast'],[at(2,0)-.1,'acker'],[at(3,0)-.08,'eile'],[at(4,0)-.05,'fest'],[E[4]+.1,'los'],[E[4]+1.35,'race1'],[at(5,0)-.1,'ernte'],[E[5]+.1,'rein'],[at(6,0)-.1,'schael'],[at(7,0)-.1,'koch'],[at(8,0)-.25,'polizei'],[at(9,0)-.05,'langsam'],[at(9,.52),'probier'],[E[9]+.05,'kau'],[at(10,0)-.05,'salz'],[at(11,0)-.1,'ruehr'],[E[11]+.1,'weg'],[at(12,0)-.05,'ups'],[at(13,0)-.05,'wuerz'],[E[13]+.1,'race2'],[E[13]+1.15,'wart'],[E[13]+1.65,'rumms'],[at(14,0)-.05,'puenkt'],[at(15,0)-.05,'lecker'],[at(15,.36),'knoedel'],[at(16,0)-.08,'muetze'],[E[16]+.1,'auf'],[at(17,0)-.05,'folge'],[E[17]+.05,'ende']];
const RACE={los:1,race1:1,ernte:1,rein:1,schael:1,koch:1,ruehr:.7,weg:.7,ups:.7,wuerz:.7,race2:1.3},FELD=['ernte','rein'],SITZ=[...Object.keys(RACE),'fest','eile','polizei','langsam','probier','kau','salz'],HEIM=['wart','rumms','puenkt','lecker','knoedel','muetze','auf','folge','ende'],KAHL=['ups','wuerz','race2',...HEIM.slice(0,7)];
const sm=(x,y,z,a,b,c)=>{cam.position.set(x,y,z);cam.lookAt(a,b,c)};
const topf=(x,y,z,art,n=7)=>{TO.visible=true;TO.position.set(x,y,z);PB.forEach((q,i)=>q.visible=art=='b'&&i<n);PG.forEach((q,i)=>q.visible=art=='g');SA.visible=art=='s'||art=='h';HT.visible=art=='h'};
const VORN=[1.95,.87,.95];const vorn=(a,n)=>topf(...VORN,a,n);
film(S,{o:{n:o,p:[40,0,.4],l:'froh'},m:{n:m,p:[78.95,0,0],l:'platt'},k:{n:k,p:[80.15,0,.1],sc:KS,h:KH,l:'platt'},f:{n:f,p:[-1.75,0,1.3],l:'wut'},d:{g:HUI,ges:()=>{},p:[0,0,0]}},{
 anruf:{c:[78.95,2.9,6.0,78.95,2.15,0],weg:'okf',l:{m:'wut'},x:()=>tel(m,HD)},
 fast:{c:[40.2,3.0,6.4,40.2,2.0,.4],weg:'mkf',l:{o:'froh'},x:()=>{tel(o,TE);topf(39.15,.9,1.5,'');o.hand(0,-.6,1.5,.75)},t:['TOPF: LEER','r',100],tv:.35},
 acker:{c:[119.9,2.6,9.6,119.9,1.0,0],weg:'mokf',zu:.7,x:(u,t)=>FP.forEach((p,i)=>{p.g.position.y=[1.0,.92][i]+.03*Math.sin(t*3+i);p.f({laune:i?'platt':'zu',t:t+i,o:0,w:0,lx:-.6*i,ly:0})})},
 eile:{c:[1.95,3.2,6.4,1.95,2.35,0],weg:'mf',l:{k:'schreck',o:'froh'},g:{},t:['5 MINUTEN','r',100],tv:.2},
 fest:{c:[0,3.2,5.6,0,2.75,0],weg:'mf',l:{o:'froh'},x:(u)=>{SB.position.y=.45*(1-io(cl((u-.25)/.3)))}},
 los:{c:[0,3,9,0,2,0],weg:'mf',l:{o:'froh',k:'schreck'},w:.2,x:(u)=>sm(2.6-1.6*u,1.4+.8*u,9.6+.8*u,.95,2.1,0)},
 race1:{c:[0,3,9,0,2,0],weg:'mf',l:{o:'froh',k:'schreck'},t:['180 KM/H','r',110],tv:0,x:u=>sm(-2.6+1.4*u,3.6,10.4,.95,2.0,0)},
 ernte:{c:[0,3,9,0,2,0],weg:'mf',l:{o:'froh',k:'schreck'},x:(u,t)=>{sm(3.4-1.0*u,3.3-.4*u,10.6,.95,2.0,0);vorn('b',Math.floor(1+u*2.4));flug(t)}},
 rein:{c:[1.95,4.0,6.2,1.95,1.9,.4],weg:'mf',l:{o:'froh',k:'schreck'},t:['PLOPP PLOPP','y',90],tv:0,x:(u,t)=>{vorn('b',Math.floor(5+u*3));flug(t);k.hand(0,-.5,2.3,.4);k.hand(1,.5,2.3,.4)}},
 schael:{c:[1.95,3.5,6.6,1.95,2.75,0],weg:'mf',l:{o:'froh',k:'zu'},x:(u,t)=>{vorn('');SPI.visible=true;SPI.position.set(1.95,3.55+.03*Math.sin(t*40),.25);SPI.rotation.x=t*9;k.hand(0,-.7,2.75,.1);k.hand(1,.7,2.75,.1);const n=Math.floor(u/.55);SB1.forEach((q,i)=>q.visible=i>=n);SG1.forEach((q,i)=>q.visible=i<n);SCH.forEach((q,i)=>{const e=(t*2+i/18)%1;q.visible=u<1.9;q.position.set(1.95+[-.75,0,.75][i%3]+(i%2?.7:-.7)*e,3.6+1.2*e*Math.sin(i*2+1),.2-5*e);q.rotation.set(t*9+i,t*7,i)})}},
 koch:{c:[0,3,-9,0,2,-2],weg:'mf',t:['KOCHT!','r',110],tv:.7,x:(u,t)=>{sm(-3.0+.5*u,3.3,-8.2,.55,1.75,-1.2);topf(0,1.42+.03*Math.sin(t*37),-2.5,'g');PG.forEach((q,i)=>q.position.y=.68+.12*Math.abs(Math.sin(t*9+i*1.3)));FL.forEach((g,i)=>g.scale.set(1.5,1.5,1.0+.4*Math.abs(Math.sin(t*31+i))));DA.forEach((q,i)=>{const e=(t*1.1+i*.1)%1;q.visible=true;q.position.set(.25*Math.sin(i*3)+.5*e,2.3+2.0*e,-2.5-.8*e);q.scale.setScalar(.5+1.1*e);q.material.opacity=.75*(1-e)});SPI.visible=false}},
 polizei:{c:[.15,3.5,14.2,.15,2.2,0],weg:'m',l:{f:'wut',o:'platt',k:'froh'},g:{f:'halt'},x:(u,t)=>{pol(t);vorn('g');k.hand(1,.85,2.0+.12*Math.sin(t*12),.35)}},
 langsam:{c:[0,3.2,5.6,0,2.75,0],weg:'mf',l:{o:'platt'},x:(u,t)=>{pol(t);vorn('g')}},
 probier:{c:[-1.0,3.1,9.0,-1.0,2.3,.4],weg:'m',l:{f:'schreck',o:'froh'},x:(u,t)=>{pol(t);vorn('g');loeffel(io(cl(u/.35)))}},
 kau:{c:[-1.75,3.0,5.8,-1.75,2.35,1.3],weg:'m',l:{f:'skeptisch',o:'froh'},punkt:1,x:(u,t,q)=>{pol(t);vorn('g');q.f.o=.35+.3*Math.sin(t*16)}},
 salz:{c:[-1.75,2.9,5.2,-1.75,2.35,1.3],weg:'m',l:{f:'platt',o:'froh'},x:(u,t)=>{pol(t);vorn('g');f.hand(1,.22,1.78,.62)}},
 ruehr:{c:[1.95,3.7,6.0,1.95,2.15,.2],weg:'mf',l:{k:'froh',o:'froh'},x:(u,t)=>{vorn('s');ruehr(t)}},
 weg:{c:[1.95,3.5,5.8,1.95,2.2,.4],weg:'mf',l:{k:'schreck',o:'froh'},t:['PLATSCH','r',110],tv:.42,x:(u,t)=>{const e=cl(u/.4);k.MU.visible=false;vorn(e<1?'s':'h');k.K.rotation.x=.25;if(e<1){FH.visible=true;FH.position.set(1.95,mix(2.95,1.75,e*e),mix(.3,1.1,e));FH.rotation.set(e*1.2,0,e*.6)}else HT.position.y=.82-.1*Math.sin(cl((u-.4)/.3)*Math.PI)}},
 ups:{c:[1.95,3.3,5.6,1.95,2.2,.3],weg:'mf',l:{k:'schreck',o:'froh'},x:()=>vorn('h')},
 wuerz:{c:[0,3.2,5.4,0,2.75,0],weg:'mf',l:{o:'froh'},x:()=>vorn('h')},
 race2:{c:[0,3,9,0,2,0],weg:'mf',l:{o:'froh',k:'schreck'},t:['240 KM/H','r',110],tv:0,x:u=>{vorn('h');sm(-2.2+2.6*u,1.5+1.4*u,9.8,.95,2.1,0)}},
 wart:{c:[79.9,3.5,10.2,79.9,2.7,0],weg:'okf',l:{m:'platt'},x:(u)=>{ZG.rotation.z=.12*(1-cl(u/.5));m.hand(0,-.45,1.35,.75);m.hand(1,.45,1.35,.75)}},
 rumms:{c:[80.0,3.4,8.6,80.0,2.3,.6],weg:'okf',l:{m:'schreck'},w:.35,wd:4,t:['RUMMS!','r',140],tv:.16,x:(u)=>topf(80.1,mix(6,1.08,cl(u/.16)),1.75,'h')},
 puenkt:{c:[80.1,3.6,11.0,80.1,2.45,0],weg:'f',l:{o:'froh',k:'froh',m:'schreck'},t:['18:00 UHR','g',96],tv:0,x:()=>auftisch()},
 lecker:{c:[79.0,3.0,5.6,79.0,2.3,0],weg:'okf',l:{m:'froh'},x:(u,t,q)=>{auftisch();m.hand(1,.6,1.5,.75);GA.visible=true;GA.position.set(79.5,1.86,.95);GA.rotation.z=.25}},
 knoedel:{c:[79.2,3.1,6.2,79.2,2.4,.4],weg:'okf',l:{m:'skeptisch'},x:(u,t)=>{auftisch('s');m.hand(1,.8,2.0,.6);GA.visible=true;GA.position.set(79.85,2.55,.85);GA.rotation.z=-.1;FH.visible=true;FH.scale.setScalar(.62);FH.position.set(79.85,2.75,.85);FH.rotation.set(.1,0,.12*Math.sin(t*5));KL.forEach((q,i)=>{q.visible=true;const e=(t*1.1+i*.2)%1;q.position.set(79.6+i*.12,2.65-1.4*e*e,.95+.05*i)})}},
 muetze:{c:[80.15,3.2,5.8,80.15,2.45,.1],weg:'omf',l:{k:'froh'},x:()=>{auftisch('s');k.hand(0,-.7,2.2,.4);k.hand(1,.7,2.2,.4)}},
 auf:{c:[79.65,3.2,8.2,79.65,2.2,0],weg:'of',l:{k:'froh',m:'schreck'},t:['SCHMATZ','y',100],tv:.02,x:(u)=>{auftisch('s');k.MU.visible=true;k.MU.position.y=.5*(1-io(cl(u/.2)));schmier()}},
 folge:{c:[80.1,3.6,11.0,80.1,2.45,0],weg:'f',l:{m:'platt',o:'froh',k:'froh'},x:()=>{auftisch('s');k.MU.visible=true;schmier()}},ende:{c:[80.1,3.6,10.9,80.1,2.45,0],weg:'f',l:{m:'platt',o:'froh',k:'froh'},x:()=>{auftisch('s');k.MU.visible=true;schmier()}}
},{jedes:(N,u,t)=>{const r=RACE[N]||0,st=SITZ.includes(N),fe=FELD.includes(N);HUI.visible=false;SM.visible=st;SM.position.set(0,0,0);SM.rotation.set(0,0,0);k.MU.visible=!KAHL.includes(N);k.MU.position.set(0,0,0);k.K.rotation.x=0;PF.visible=fe;
 [TO,FH,LO,SPI,PC,TE,HD,GA,HT].forEach(q=>q.visible=false);[...SCH,...FK,...DA,...KL].forEach(q=>q.visible=false);FH.scale.setScalar(.95);HT.position.y=.82;PG.forEach((q,i)=>q.position.y=.66+(i==6?.12:0));ZG.rotation.z=0;
 if(st){o.haltung('sitz');o.G.position.set(0,.62,-.3);o.hand(0,-.42,1.12,1.1);o.hand(1,.42,1.12,1.1);k.G.position.set(1.95,.62,-.45);k.G.scale.set(...KS);k.hand(0,-.45,1.15,.62);k.hand(1,.45,1.15,.62);if(r){const h=.05*Math.abs(Math.sin(t*23));SM.position.y=h;o.G.position.y+=h;k.G.position.y+=h}vorn('')}
 else if(HEIM.includes(N)){o.G.position.set(81.3,0,0);k.G.position.y=.72}HK.visible=N=='koch';
 SB.visible=st;SB.position.y=['polizei','langsam','probier','kau','salz','eile'].includes(N)?.45:0;const v=t*34*(r?1:0);ST.forEach(g=>{g.position.z=12-((g.userData.z+v)%LZ);g.visible=!(fe&&!g.isGroup)&&!(N=='koch'&&g.position.z<-3&&Math.abs(g.position.x)<7.5&&g.isGroup)});RO.children[1].visible=!fe;RO.children[2].visible=RO.children[3].visible=!fe;RO.children[0].material.color.set(fe?0x8a5a36:0x7dbb63);FAH.forEach(q=>q.visible=fe);
 AU.forEach((a,i)=>{const q=(a.z+t*24)%30;a.g.position.set(i==1?-2.9:4.4,0,9-q);a.g.visible=r>0&&!fe&&['race1','race2'].includes(N);a.f({laune:'schreck',t:t+i,o:.5,w:0,lx:0,ly:0})});FL.forEach((g,i)=>{g.visible=r>0;g.scale.set(1,1,.8+.5*Math.abs(Math.sin(t*31+i)))});
 SP2.forEach((q,i)=>{q.visible=fe;const e=(t*2.4+i*.05)%1,d=i%2?1:-1;q.position.set(.95+d*(2.0+2.2*e),.3+2.4*e-2.6*e*e,1.8-3.5*e);q.scale.setScalar(1.1-.5*e)});m.G.rotation.z=0}});
function flug(t){FK.forEach((q,i)=>{const e=(t*1.5+i/12)%1,a=-1.0+(i*1.7)%4;q.visible=true;q.position.set(mix(a,1.95,e),.3+(1.5-.3)*e+3.2*4*e*(1-e)*.42,mix(2.4,.95,e));q.rotation.set(t*8+i,t*5,i)})}
function loeffel(e){LO.visible=true;o.hand(0,mix(-.42,-.85,e),mix(1.12,1.7,e),mix(1.1,.75,e));LO.position.set(mix(-.5,-1.3,e),mix(1.6,2.02,e),mix(1.0,1.98,e));LO.rotation.set(0,0,-1.25);}
function ruehr(t){LO.visible=true;const a=t*8;LO.position.set(1.95+.25*Math.cos(a),1.75,1.0+.18*Math.sin(a));LO.rotation.set(-.35,0,-.25*Math.cos(a));k.hand(1,.2+.2*Math.cos(a),1.75,.8);k.hand(0,-.5,1.5,.6);k.K.rotation.x=.12}
function auftisch(a='h'){topf(80.1,1.08,1.75,a)}
function schmier(){KL.forEach((q,i)=>{q.visible=true;const p=k.G.position;q.position.set(p.x+[-.5,-.2,.15,.5,.3][i],p.y+[1.93,2.1,2.2,1.98,1.95][i],p.z+[.68,.72,.68,.68,.76][i])})}
function tel(n,h){const p=n.G.position;n.hand(1,.62,1.95,.42);h.visible=true;h.position.set(p.x+.66,p.y+2.0,p.z+.5);h.rotation.z=.12}
function pol(t){PC.visible=true;PC.position.set(-2.3,0,-5.5);PC.scale.setScalar(1.1);BL.forEach((q,i)=>q.scale.setScalar(Math.sin(t*14+i*3.14)>0?1.35:.8))}
