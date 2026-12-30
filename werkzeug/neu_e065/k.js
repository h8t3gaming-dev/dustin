import {cam,T,cl,io,mix,cv,co,D,A,E,at,s,he,su,kb,zy,flach,schild,boden,nulli,mama,ku,ei,gs,grp,film,kappe} from '../film.js';
const nah=(x,z,d,h=2.05,dx=0)=>[x+dx,h+.55,z+d,x,h,z];
/* Figuren */
const MANN=()=>{const n=nulli({haut:0xf2b48c,pulli:0xffc52e,hose:0x34476b,schuh:0x7a4a2a});[1,2,3].forEach(i=>n.K.children[i].visible=false);[[-.4,.95],[-.22,1.12],[0,1.18],[.22,1.12],[.4,.95],[-.1,1.3],[.12,1.3]].forEach(([x,y],i)=>ku(.2-.02*(i%3),0x7a4526,n.K,x,y,-.04,.02));return n};
const RETT=(h,b)=>{const n=nulli({haut:h,pulli:0xff7a2e,hose:0x23283a,schuh:0x23283a});[1,2,3].forEach(i=>n.K.children[i].visible=false);const q=co(new T.SphereGeometry(.61,32,18,0,Math.PI*2,0,Math.PI*.4),b,n.K,0,.6,-.02,.022);q.scale.set(1.02,1.12,.98);kb(1.0,.09,.3,b,n.K,0,.98,.34,.04,.016);const l=zy(.12,.12,.12,0xfff3a0,n.K,0,1.12,.44,.014);l.rotation.x=Math.PI/2;[.92,1.14].forEach(y=>zy(.475,.482,.07,0xf4f4e0,n.G,0,y,0,0));return n};
const j=MANN();s.add(j.G);const d=RETT(0xe8a07a,0xe2483d);s.add(d.G);const r1=RETT(0xf6c6a0,0xffffff),r2=RETT(0xc98a5a,0x3f86d8);s.add(r1.G);s.add(r2.G);
const fr=nulli({haut:0x9ad14b,pulli:0x8b5fd0,hose:0x5a4a3a});s.add(fr.G);const f=mama({pulli:0x5fd0c0});s.add(f.G);const m=nulli();s.add(m.G);
/* WALD x=0 */
const WA=grp();const nb=c=>new T.MeshBasicMaterial({color:c});
{const w=new T.Mesh(new T.PlaneGeometry(90,50),new T.MeshBasicMaterial({map:cv(64,1024,(g,W,H)=>{const q=g.createLinearGradient(0,0,0,H);q.addColorStop(0,'#16265a');q.addColorStop(.6,'#37569a');q.addColorStop(1,'#6a86c0');g.fillStyle=q;g.fillRect(0,0,W,H)})}));w.position.set(0,14,-20);WA.add(w);
const b=boden(WA,0x3f7a58,60,30,2);
const mo=new T.Mesh(new T.CircleGeometry(1.5,40),nb(0xfff3c8));mo.position.set(4.2,12.2,-19);WA.add(mo);[[-.4,.3,.3],[.5,-.3,.22],[.1,-.8,.16]].forEach(([x,y,r])=>{const q=new T.Mesh(new T.CircleGeometry(r,24),nb(0xe6d7a0));q.position.set(4.2+x,12.2+y,-18.9);WA.add(q)});
for(let i=0;i<34;i++){const q=new T.Mesh(new T.CircleGeometry(.05+.03*(i%3),10),nb(0xffffff));q.position.set((i*3.7)%26-13,8+(i*2.3)%12,-19.5);WA.add(q)}
const ta=(x,z,k,c)=>{const g=grp(x,0,z,WA);zy(.16,.22,1.2,0x5a3a2a,g,0,.5,0,.02);[[1.15,1.6,1.6],[.95,1.4,2.5],[.65,1.2,3.4]].forEach(([r,h,y])=>co(new T.ConeGeometry(r,h,14),c,g,0,y,0,.026));g.scale.setScalar(k)};
[[-3.6,-2.6,1.25],[3.7,-2.8,1.35],[-1.6,-5,1.4],[1.7,-5.4,1.5],[-5.4,-5,1.6],[5.4,-5.5,1.6],[-.1,-8,1.7],[-3.4,-8,1.6],[3.4,-8.4,1.7],[-6.5,-1,1.4],[6.6,-1.2,1.4]].forEach(([x,z,k],i)=>ta(x,z,k,z<-4?0x2f6a5a:0x2f8a5e));
[[-2.6,-.9],[2.7,-1.1],[-1.9,2.6],[2.4,2.2]].forEach(([x,z])=>{[-.2,0,.2].forEach((q,i)=>{const e=co(new T.ConeGeometry(.09,.5,6),0x5fae6a,WA,x+q,.22,z,.012);e.rotation.z=-q*1.6})});
[[-3.0,.6],[3.1,.9]].forEach(([x,z])=>{zy(.07,.1,.3,0xf4ecd8,WA,x,.15,z,.012);const q=co(new T.SphereGeometry(.24,20,12,0,7,0,1.6),0xe2483d,WA,x,.28,z,.016)})}
/* zwei Augen im Busch (Eule) */
const EU=grp(-3.35,3.6,-1.4,WA);{ei(.42,.55,.36,0x8a5a3a,EU,0,0,0,.022);[-1,1].forEach(q=>{const e=co(new T.ConeGeometry(.1,.25,8),0x8a5a3a,EU,q*.25,.55,0,.014);e.rotation.z=-q*.3;zy(.05,.05,.1,0xf59a23,EU,q*.14,-.55,.1,.01)})}const euf=gs(EU,0,.1,.36,.62,0x8a5a3a);
/* Taschenlampen */
const lampe=()=>{const g=grp();const a=zy(.09,.09,.5,0x23283a,g,0,0,0,.014);zy(.17,.1,.16,0x5b6684,g,0,.3,0,.014);const k=new T.Mesh(new T.ConeGeometry(.95,4.2,28,1,true),new T.MeshBasicMaterial({color:0xfff0a0,transparent:true,opacity:.3,side:2,depthWrite:false}));k.position.y=2.45;k.rotation.x=Math.PI;g.add(k);g.k=k;return g};
const LJ=lampe(),LD=lampe(),L1=lampe(),L2=lampe();
const halt=(n,L,sx,rz,k=1)=>{const p=n.G.position,x=.62*sx;n.hand(sx>0?1:0,x,1.5,.55);L.visible=true;L.position.set(p.x+x*1.05,p.y+1.62,p.z+.62);L.rotation.set(0,0,rz);L.k.visible=!!k};
/* Lagerfeuer */
const FE=grp(0,0,1.7);[[-.3,.5],[.3,-.5]].forEach(([x,r])=>{const q=zy(.12,.12,1.2,0x6b4426,FE,0,.12,0,.018);q.rotation.z=Math.PI/2;q.rotation.y=r});const FL=[[0,.5,.32,0xff8a2d],[-.22,.35,.2,0xff8a2d],[.22,.35,.2,0xff8a2d],[0,.38,.18,0xffe04a]].map(([x,y,r,c],i)=>co(new T.ConeGeometry(r,r*3,12),c,FE,x,y,i==3?.2:0,i==3?0:.018));
const becher=()=>{const g=grp();zy(.17,.14,.36,0xe2b04a,g,0,0,0,.016);ei(.18,.09,.18,0xffffff,g,0,.2,0,.012);const h=co(new T.TorusGeometry(.11,.03,8,20),0xe2b04a,g,.2,0,0,.01);return g};const B1=becher(),B2=becher();
/* HÜTTE innen x=40 */
const HU=grp(40,0,0);{const w=new T.Mesh(new T.PlaneGeometry(30,18),new T.MeshBasicMaterial({map:cv(1024,1024,(g,W,H)=>{for(let i=0;i<14;i++){g.fillStyle=i%2?'#7a5238':'#6f4931';g.fillRect(0,i*H/14,W,H/14);g.fillStyle='#4a2f20';g.fillRect(0,i*H/14,W,6)}})}));w.position.set(0,7,-3);HU.add(w);boden(HU,0x5a3a2a,30,16,2);
const g=grp(1.5,4.7,-2.9,HU);kb(1.9,1.9,.1,0x8a5a36,g,0,0,0,.04,.024);flach(1.6,1.6,0x24407a,g,0,0,.06);const mo=new T.Mesh(new T.CircleGeometry(.4,30),nb(0xfff3c8));mo.position.set(.2,.25,.07);g.add(mo);kb(.08,1.6,.05,0x8a5a36,g,0,0,.09,0,0);kb(1.6,.08,.05,0x8a5a36,g,0,0,.09,0,0);
kb(4.4,.5,1.7,0x9a6a40,HU,0,.45,0,.06,.028);kb(4.2,.35,1.6,0xf4f0e4,HU,0,.85,0,.12,.024);kb(.25,1.9,1.8,0x8a5a36,HU,-2.2,.95,0,.05,.026);ei(.75,.22,.6,0xffffff,HU,-1.45,1.12,0,.022)}
const DE=kb(2.7,.62,1.75,0x4a7ab8,HU,.75,1.25,.03,.25,.028);const ZZ=[0,1,2].map(i=>schild(.9,.9,'rgba(0,0,0,0)',[['Z',300-50*i,.8,'#ffffff']],HU,0,0,0));ZZ.forEach(q=>q.material.transparent=true);
/* ZUHAUSE x=80 */
const ZU=grp(80,0,0);{const w=new T.Mesh(new T.PlaneGeometry(30,18),new T.MeshBasicMaterial({map:cv(1024,512,(g,W,H)=>{for(let i=0;i<20;i++){g.fillStyle=i%2?'#f0c9a0':'#ecc094';g.fillRect(i*W/20,0,W/20,H)}})}));w.position.set(0,7,-3.2);ZU.add(w);boden(ZU,0x9a6a4a,30,16,2);kb(26,.35,.1,0xffffff,ZU,0,.17,-3.1,.02,.02);
kb(2.0,4.3,.14,0x8a5a36,ZU,-1.7,2.15,-3.05,.03,.03);kb(1.6,3.9,.1,0xb87f48,ZU,-1.7,1.98,-2.98,.03,.022);ku(.11,0xffd23f,ZU,-1.1,2.0,-2.88,.014);
const u=grp(1.5,5.0,-3.0,ZU);const q=zy(.75,.75,.12,0xffffff,u,0,0,0,.026);q.rotation.x=Math.PI/2;kb(.06,.5,.04,0x14161f,u,-.13,.2,.09,.01,0).rotation.z=.6;kb(.05,.4,.04,0x14161f,u,.17,.03,.09,.01,0).rotation.z=-1.45;
kb(1.5,1.1,.7,0x8fb8a0,ZU,1.9,.55,-2.5,.04,.026);zy(.25,.18,.5,0xe85a9b,ZU,1.9,1.35,-2.5,.018);[[-.2,.5],[.2,.55],[0,.75]].forEach(([x,y],i)=>ku(.2,[0xffd23f,0xff8a5a,0xffffff][i],ZU,1.9+x,1.35+y,-2.5,.016))}
const HD=grp();kb(.3,.6,.08,0x23283a,HD,0,0,0,.05,.014);
/* Plakat VERMISST mit seinem Gesicht */
const PL=grp();kb(1.7,2.2,.06,0xffffff,PL,0,0,0,.03,.026);schild(1.6,.5,'#e2483d',[['VERMISST',120,.72,'#ffffff']],PL,0,.8,.045);const pj=MANN();{const K=pj.K;pj.G.visible=false;PL.add(K);K.position.set(0,-.98,.07);K.scale.set(.95,.95,.12);K.rotation.set(0,0,0);pj.gesicht({laune:'froh',t:1,o:0,w:.3,lx:0,ly:0})}
/* Kratzspuren: Blätter in den Haaren */
const BL=grp(0,0,0,j.K);[[-.3,1.2,.3,.6],[.28,1.28,.2,-.5],[.05,1.42,.15,.1]].forEach(([x,y,z,r],i)=>{const e=ei(.17,.07,.05,i%2?0xc98a2e:0x5fae4a,BL,x,y,z,.012);e.rotation.z=r});
const S=[[0,'suche'],[at(0,.42),'vermisst'],[at(0,.76),'selbst'],[at(1,0)-.05,'feuer'],[at(1,.55),'haus'],[at(2,0)-.05,'frau'],[at(3,0)-.05,'trupp'],[at(3,.56),'hilft'],[at(4,0)-.05,'kerl'],[at(5,0)-.05,'plakat'],[at(6,0)-.05,'huebsch'],[at(7,0)-.05,'rufen'],[E[7]+.02,'still'],[at(8,0)-.05,'ich'],[at(9,0)-.05,'stoeren'],[at(10,0)-.05,'witz'],[at(10,.55),'weiter'],[at(11,0)-.05,'freund'],[at(11,.55),'geloest'],[at(12,0)-.05,'wo'],[at(13,0)-.05,'mich'],[E[13]+.12,'still2'],[at(14,0)-.05,'folge'],[E[14]+.05,'ende']];
const NACHT=['suche','vermisst','selbst','feuer','trupp','hilft','kerl','plakat','huebsch','rufen','still','ich','stoeren','witz','weiter','freund','geloest'];
const team=(t,z=0)=>{r1.G.visible=r2.G.visible=true;r1.G.position.set(-.35,.0,-1.5+z);r2.G.position.set(1.9,0,-1.6+z)};
film(S,{j:{n:j,p:[0,0,1.2],l:'froh'},d:{n:d,p:[1.0,0,.6],l:'platt'},f:{n:f,p:[80.6,0,.3],l:'wut'},m:{n:m,p:[78.7,0,1.0],l:'froh'}},{
 suche:{c:[0,3.0,9.6,0,2.5,0],weg:'dfm',l:{j:'skeptisch'},blick:{j:[.9,0]},t:['WAHRE GESCHICHTE','g',72],tv:-.4,x:(u,t)=>{j.haltung('geh',t);j.G.position.x=mix(-1.1,.5,cl(u/1.7));halt(j,LJ,1,-1.15+.35*Math.sin(t*3))}},
 vermisst:{c:nah(0,1.2,4.9),weg:'dfm',l:{j:'skeptisch'},x:(u,t)=>{halt(j,LJ,1,-.9+.5*Math.sin(t*4));j.K.rotation.y=.35*Math.sin(t*4)}},
 selbst:{c:nah(0,1.2,3.7),weg:'dfm',l:{j:'platt'},t:['SICH SELBST','r',100],tv:0,w:.08},
 feuer:{c:[0,2.9,8.6,0,2.2,0],weg:'dfm',l:{j:'froh'},t:['TÜRKEI 2021','y',88],tv:0,x:(u,t)=>{FE.visible=true;fr.G.visible=true;fr.G.position.set(1.15,0,.4);j.G.position.set(-1.15,0,.4);const a=.12*Math.sin(t*5);j.G.rotation.z=.06*Math.sin(t*3);j.hand(1,.75,1.75+a,.6);fr.hand(0,-.75,1.75+a,.6);B1.visible=B2.visible=true;B1.position.set(-.38,1.95+a,1.1);B2.position.set(.38,1.95+a,1.1)}},
 haus:{c:[39.9,3.0,8.0,39.9,.95,0],weg:'dfm',l:{j:'zu'},x:(u,t)=>{j.G.position.set(41.3,1.35,.05);j.G.rotation.z=Math.PI/2;j.G.scale.setScalar(.95);DE.scale.y=1+.12*Math.sin(t*3);ZZ.forEach((q,i)=>{q.visible=true;const e=(t*.55+i*.33)%1;q.position.set(38.6-40+.5*e+.25*Math.sin(e*7),2.3+1.8*e,1);q.scale.setScalar(.5+.6*e);q.material.opacity=1-e})}},
 frau:{c:nah(80.6,.3,5.0),weg:'jdm',l:{f:'schreck'},x:(u,t)=>tel(f)},
 trupp:{c:[0,3.4,11.6,0,2.4,0],weg:'fm',l:{j:'froh',d:'platt'},x:(u,t)=>{team(t);d.G.position.set(1.05,0,.2);halt(d,LD,-1,.75);halt(r1,L1,1,-.4+.2*Math.sin(t*3));halt(r2,L2,-1,.3+.2*Math.sin(t*2));j.G.position.set(mix(-4,-1.0,io(cl(u/.9))),0,1.0);if(u<.9)j.haltung('geh',t);j.hand(0,-.85,2.1+.1*Math.sin(t*12),.35)}},
 hilft:{c:nah(-.0,1.2,4.8),weg:'dfm',l:{j:'froh'},t:['ICH HELFE!','g',96],tv:.1,x:(u,t)=>{halt(j,LJ,1,-.25);j.hand(0,-.42,2.72,.42,-.9)}},
 kerl:{c:nah(0,1.2,4.3),weg:'dfm',l:{j:'platt'},x:(u,t)=>halt(j,LJ,1,-.9+.3*Math.sin(t*2))},
 plakat:{c:[.12,3.0,8.7,.12,2.35,.6],weg:'jfm',l:{d:'skeptisch'},blick:{d:[-.8,0]},x:(u,t)=>{d.hand(0,-.55,1.6,.6);d.G.position.set(1.3,0,.6);PL.visible=true;PL.position.set(-.45,2.4,1.05);PL.rotation.z=.04*Math.sin(t*3)}},
 huebsch:{c:nah(0,1.2,3.9),weg:'dfm',l:{j:'froh'},g:{j:'kinn'},blick:{j:[.7,.3]}},
 rufen:{c:[0,3.4,11.2,0,2.5,0],weg:'fm',l:{j:'froh',d:'schreck'},t:['HALLOOO!','y',110],tv:.7,x:(u,t)=>{team(t);d.G.position.set(1.1,0,.3);ruf(d,t);ruf(r1,t+1);ruf(r2,t+2);j.G.position.set(-1.0,0,1.0);ruf(j,t+3)}},
 still:{c:nah(0,1.2,4.1),weg:'dfm',l:{j:'platt'},punkt:1},
 ich:{c:nah(0,1.2,3.6),weg:'dfm',l:{j:'schreck'},w:.12,x:()=>j.hand(1,.32,1.35,.62,.9,1)},
 stoeren:{c:nah(1,.6,4.2),weg:'jfm',l:{d:'wut'},g:{d:'halt'}},
 witz:{c:[0,3.3,10.4,0,2.4,0],weg:'fm',l:{j:'wut',d:'zu'},t:['KEIN WITZ','r',100],tv:0,x:(u,t)=>{team(t);d.G.position.set(1.05,0,.5);j.G.position.set(-1.0,0,1.0);j.hand(1,.35,1.35,.62,.9,1);d.hand(0,-.2,1.25,.55);d.hand(1,.2,1.25,.55);d.K.rotation.y=.35*Math.sin(t*9)}},
 weiter:{c:[0,3.2,10.4,0,2.4,0],weg:'fm',l:{j:'schreck',d:'platt'},t:['HIER! ICH!','r',100],tv:.1,x:(u,t)=>{team(t);const q=u*1.5;d.G.position.set(.4+q,0,-.6);r1.G.position.set(-1.6+q,0,-1.0);r2.G.position.set(2.0+q,0,-1.4);[d,r1,r2].forEach((n,i)=>{n.G.rotation.y=.9;n.haltung('geh',t+i)});halt(d,LD,1,-1.2);halt(r1,L1,1,-1.1);halt(r2,L2,1,-1.3);j.G.position.set(-1.0+q*.5,.22*Math.abs(Math.sin(t*11)),1.6);j.hand(0,-.85,2.4+.15*Math.sin(t*17),.3);j.hand(1,.85,2.4+.15*Math.cos(t*17),.3)}},
 freund:{c:[0,3.0,9.0,0,2.2,0],weg:'dfm',l:{j:'froh'},x:(u,t)=>{fr.G.visible=true;fr.G.position.set(-1.1,0,.8);fr.hand(1,.95,1.85,.45,-1.2,1);j.G.position.set(1.0,0,.9);halt(j,LJ,1,-.3)}},
 geloest:{c:[-.1,3.4,11.4,-.1,2.5,0],weg:'fm',l:{j:'froh',d:'platt'},t:['GEFUNDEN!','g',110],tv:0,x:(u,t)=>{team(t);fr.G.visible=true;fr.G.position.set(-1.6,0,.6);fr.hand(1,.95,1.85,.45,-1.2,1);r1.G.position.x=-.9;d.G.position.set(1.15,0,.1);j.G.position.set(0,.12*Math.abs(Math.sin(t*9)),1.4);j.hand(0,-.85,2.4,.3);j.hand(1,.85,2.4,.3);d.hand(0,-.18,2.0,.62)}},
 wo:{c:nah(80.6,.3,4.7),weg:'jdm',l:{f:'wut'},g:{f:'huefte'}},
 mich:{c:nah(79.0,.8,4.0),weg:'dfm',l:{j:'platt'},x:()=>{j.G.position.set(79.0,0,.8);BL.visible=true}},
 still2:{c:[79.8,3.1,8.6,79.8,2.3,.3],weg:'dm',l:{j:'froh',f:'platt'},punkt:1,x:()=>{j.G.position.set(78.95,0,.7);BL.visible=true;f.hand(0,-.55,1.05,.32);f.hand(1,.55,1.05,.32)}},
 folge:{c:[80,3.3,10.8,80,2.5,0],weg:'d',l:{m:'froh',j:'platt',f:'wut'},g:{m:'wink',f:'huefte'},x:schl},ende:{c:[80,3.3,10.7,80,2.5,0],weg:'d',l:{m:'froh',j:'platt',f:'wut'},g:{m:'wink',f:'huefte'},x:schl}
},{jedes:(N,u,t,ff)=>{const n=NACHT.includes(N);s.background=new T.Color(n?0x16265a:0xecc094);he.color.set(n?0xe6ecff:0xffffff);he.intensity=n?1.62:1.6;su.intensity=n?1.75:1.9;
 [LJ,LD,L1,L2,FE,B1,B2,PL,HD].forEach(q=>q.visible=false);ZZ.forEach(q=>q.visible=false);BL.visible=false;fr.G.visible=r1.G.visible=r2.G.visible=false;[r1,r2,fr].forEach((q,i)=>{q.G.rotation.set(0,0,0);q.haltung('steh');q.hand(0,-.62,.95,.15);q.hand(1,.62,.95,.15);q.K.rotation.set(0,0,.025*Math.sin(t*2+i));q.gesicht({laune:N=='rufen'?'schreck':N=='feuer'||N=='geloest'||N=='freund'?'froh':'platt',t:t+i*1.4,o:N=='rufen'?.6+.3*Math.sin(t*9+i):N=='freund'?.35+.3*Math.sin(t*14):0,w:.2,lx:0,ly:0})});
 FL.forEach((q,i)=>q.scale.set(1,1+.2*Math.sin(t*17+i*2),1));euf({laune:N=='weiter'||N=='witz'?'zu':'skeptisch',t,o:0,w:0,lx:.7,ly:-.3});ZU.visible=['frau','wo','mich','still2','folge','ende'].includes(N);HU.visible=N=='haus';WA.visible=n}});
function ruf(n,t){n.hand(0,-.36,1.78,.68,.4);n.hand(1,.36,1.78,.68,-.4)}
function tel(n){const p=n.G.position;n.hand(1,.62,1.95,.42);HD.visible=true;HD.position.set(p.x+.66,p.y+2.0,p.z+.5);HD.rotation.z=.12}
function schl(){m.G.position.set(78.75,0,1.0);j.G.position.set(80.0,0,.2);BL.visible=true;f.G.position.set(81.25,0,.7)}
