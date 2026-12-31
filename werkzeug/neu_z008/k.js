import {cam,T,cl,io,mix,cv,TM,co,D,A,E,at,s,he,su,kb,zy,flach,schild,boden,nulli,ku,ei,gs,grp,film,kappe,tanne} from '../film.js';import {ente} from '../figuren.js';
const nah=(x,z,d,h=2.05,y=0)=>[x,y+h+.4,z+d,x,y+h,z];const nb=(c,o={})=>new T.MeshBasicMaterial({color:c,...o});
const d=ente();s.add(d.G);const an=ente({kopf:0xf2ead8,brust:0xe8dcc4,bauch:0xfff8ea,fluegel:0xe0d4bc,ring:0x23283a});s.add(an.G);
{zy(.05,.05,.02,0x14161f,an.R,0,0,0,0).visible=false;const k=co(new T.ConeGeometry(.17,.75,4),0xe2483d,an.R,0,.86,.6,.016);k.rotation.x=Math.PI-.25;k.scale.z=.4;[-1,1].forEach(q=>{const m=co(new T.TorusGeometry(.2,.028,8,30),0x14161f,an.K,q*.2,.62,.47,0);m.rotation.y=q*.3})}
const KOF=grp();kb(1.0,.7,.3,0x7a4a2a,KOF,0,0,0,.05,.022);kb(.3,.1,.1,0x5a3420,KOF,0,.4,0,.03,.014);kb(.18,.14,.05,0xffd23f,KOF,0,.12,.17,.02,.01);
const j=nulli({haut:0xf2b98f,pulli:0x2f5fa8,hose:0x23283a,schuh:0x14161f});[1,2,3].forEach(i=>j.K.children[i].visible=false);kappe(j,0x24407a,0x14161f);ku(.09,0xffd23f,j.K,0,1.18,.55,.01);[-1,1].forEach(q=>{const b=co(new T.CapsuleGeometry(.07,.2,6,10),0x7a5a40,j.K,q*.13,.395,.5,.012);b.rotation.z=q*1.25});ei(.09,.12,.03,0xffd23f,j.G,.24,1.2,.42,.01);s.add(j.G);
const m=nulli();s.add(m.G);
/* DORFSTRASSE x=0 */
const ST=grp();{const w=new T.Mesh(new T.PlaneGeometry(90,50),nb(0x9adcf2));w.position.set(0,14,-34);ST.add(w);boden(ST,0x8cc46a,70,60,-10);
const r=flach(3.0,60,0x6c7484,ST,0,.02,-10);r.rotation.x=-Math.PI/2;[-1.6,1.6].forEach(x=>{const q=flach(.3,60,0xd9dee6,ST,x,.03,-10);q.rotation.x=-Math.PI/2});for(let i=0;i<9;i++){const q=flach(.16,1.5,0xffffff,ST,0,.04,3-i*3.2);q.rotation.x=-Math.PI/2}
[[-9,-32,9],[0,-33,12],[10,-32,10],[-18,-33,13],[19,-33,12]].forEach(([x,z,h],i)=>{const q=co(new T.ConeGeometry(h*.9,h,5),i%2?0x9fb2cc:0xb4c4da,ST,x,h*.42,z,.03);const e=co(new T.ConeGeometry(h*.27,h*.3,5),0xffffff,ST,x,h*.78,z+.1,.02);e.rotation.y=q.rotation.y=.4*i});
const haus=(x,z,w,h,c,dc)=>{const g=grp(x,0,z,ST);kb(w,h,2.4,c,g,0,h/2,0,.03,.03);const q=co(new T.CylinderGeometry(.01,w*.78,1.7,4,1),dc,g,0,h+.8,0,.03);q.rotation.y=Math.PI/4;q.scale.z=.75;[-1,1].forEach(a=>[.36,.72].forEach(b=>{kb(.62,.75,.08,0xbfeaff,g,a*w*.24,h*b,1.22,.02,.016);kb(.74,.14,.16,0xe2483d,g,a*w*.24,h*b-.46,1.28,.03,.012)}))};
haus(-5.2,-6,3.6,4.2,0xfff0d0,0xb0563a);haus(5.3,-7,3.6,3.8,0xf6d8c0,0x8a4a34);haus(-5.4,-13,3.6,3.8,0xd8e8f0,0x9a5238);haus(5.4,-14,3.6,4.6,0xffe6a8,0xb0563a);haus(-5.4,-20,3.4,4,0xf6d8c0,0x8a4a34);haus(5.4,-21,3.4,3.8,0xd8f0d8,0x9a5238);
tanne(ST,-3.6,-9.6,.9);tanne(ST,3.7,-10.6,1);
/* Tempo-30-Schild */
const g=grp(1.75,0,-2.8,ST);zy(.07,.07,3.6,0xb8bfcc,g,0,1.8,0,.014);const a=zy(.78,.78,.08,0xe2483d,g,0,4.0,.05,.026);a.rotation.x=Math.PI/2;const q=new T.Mesh(new T.CircleGeometry(.58,40),nb(0xffffff));q.position.set(0,4.0,.11);g.add(q);const t=schild(.95,.7,'rgba(0,0,0,0)',[['30',230,.79]],g,0,4.0,.13);t.material.transparent=true}
/* Blitzer */
const BZ=grp(-2.0,0,-2.6,ST);zy(.13,.16,1.7,0x8a93a8,BZ,0,.85,0,.02);kb(1.0,1.5,.8,0xaab3c4,BZ,0,2.4,0,.08,.028);[[0,2.75,.27],[0,2.1,.2]].forEach(([x,y,r],i)=>{const q=zy(r,r,.12,0x14161f,BZ,x,y,.42,.016);q.rotation.x=Math.PI/2;const l=zy(r*.68,r*.68,.13,i?0x5fb8e8:0xfff3a0,BZ,x,y,.43,0);l.rotation.x=Math.PI/2});kb(1.0,.16,.82,0xffd23f,BZ,0,1.72,0,.03,.016);
/* AMT x=40 */
const AM=grp(40,0,0);{const w=new T.Mesh(new T.PlaneGeometry(30,18),nb(0xf2dcae));w.position.set(0,7,-3);AM.add(w);boden(AM,0xa87a50,30,16,2);kb(26,.35,.1,0xffffff,AM,0,.17,-2.9,.02,.02);kb(5.4,4.2,.12,0xc9935a,AM,0,4.2,-2.95,.04,.028);kb(5.1,3.9,.1,0xe0b47a,AM,0,4.2,-2.9,.02,0)}
/* Blitzerfoto */
const foto=(txt)=>{const g=grp();kb(2.3,2.75,.06,0xffffff,g,0,0,0,.02,.026);flach(2.1,2.05,0x3a3a3a,g,0,-.2,.04);const st=new T.Mesh(new T.PlaneGeometry(1.5,1.1),nb(0x4c4c4c));st.position.set(0,-.62,.045);g.add(st);[-.2,.2].forEach(x=>{});schild(2.1,.42,'#14161f',[[txt,70,.66,'#ffffff']],g,0,1.07,.05);const e=ente({grau:true});e.flieg(.02);e.gesicht({laune:'schreck',t:1,o:.5,w:.3,lx:0,ly:0});e.G.scale.set(.62,.62,.1);e.G.position.set(0,-1.0,.13);e.K.rotation.x=-1.0;g.add(e.G);g.e=e;return g};
const F1=foto('52 km/h  13.04.2025'),F2=foto('52 km/h  13.04.2018');
const ZE=grp();kb(.85,1.15,.03,0xffffff,ZE,0,0,0,.01,.016);schild(.75,.3,'#e2483d',[['BUSSE',86,.75,'#ffffff']],ZE,0,.36,.03);[0,1,2].forEach(i=>flach(.55,.05,0x9aa3b8,ZE,0,.05-i*.17,.03));
const BLO=grp();kb(.5,.65,.05,0xffe9a8,BLO,0,0,0,.02,.016);const STI=zy(.03,.03,.45,0xe2483d,BLO,.2,.15,.1,.01);STI.rotation.z=-.7;
s.add(cam);const FL=new T.Mesh(new T.PlaneGeometry(6,8),nb(0xffffff,{transparent:true,opacity:0,depthTest:false}));FL.position.z=-1;FL.renderOrder=99;cam.add(FL);const blitz=u=>{FL.material.opacity=Math.max(0,1-u*3.2)};
const LI=[...Array(12)].map((_,i)=>{const q=flach(.06,2.4,0xffffff,s,0,0,0);q.rotation.x=-Math.PI/2;return q});const wind=(t)=>LI.forEach((q,i)=>{const v=(t*2.6+i*.383)%1;q.visible=true;q.position.set((i%2?1:-1)*(1.5+.5*(i%3)),.8+.55*(i%5),-9+14*v)});
const S=[[0,'flug'],[at(0,.72),'blitz'],[at(1,0)-.05,'koeniz'],[at(1,.47),'tacho'],[at(2,0)-.05,'papiere'],[at(3,0)-.05,'quak'],[at(4,0)-.05,'trink'],[at(5,0)-.05,'teich'],[E[5]+.05,'still'],[at(6,0)-.05,'scherz'],[at(6,.6),'echt'],[at(7,0)-.05,'beste'],[at(7,.3),'damals'],[at(7,.52),'paar'],[at(7,.8),'wieder'],[at(8,0)-.05,'schon'],[at(9,0)-.05,'steh'],[E[9]+.03,'still2'],[at(10,0)-.05,'gleich'],[at(11,0)-.05,'anwalt'],[at(12,0)-.05,'anw2'],[at(13,0)-.05,'zahl'],[at(14,0)-.05,'sieben'],[E[14]+.03,'weg'],[at(15,0)-.05,'folge'],[E[15]+.05,'ende']];
const AMT=['tacho','scherz','echt','beste','paar','gleich'];
const fliegt=(x,y,z,t,k=1)=>{d.G.position.set(x,y+.12*Math.sin(t*9),z);d.G.scale.setScalar(k);d.flieg(t)};
film(S,{d:{n:d,p:[.95,0,1],l:'platt'},j:{n:j,p:[-.95,0,.9],l:'skeptisch'},m:{n:m,p:[40,0,1],l:'froh'}},{
 flug:{c:[.3,2.0,7.4,0,2.35,-4],weg:'mj',l:{d:'froh'},t:['WAHRE GESCHICHTE','g',72],tv:-.4,x:(u,t)=>{fliegt(.35,1.0,mix(-9,.6,cl(u/1.9)),t,1.05);wind(t)}},
 blitz:{c:[.2,2.5,5.6,.2,2.2,0],weg:'mj',l:{d:'schreck'},t:['GEBLITZT!','r',120],tv:.05,x:(u,t)=>{fliegt(.35,1.0,.8,t,1.05);blitz(u)}},
 koeniz:{c:[0,3.0,9.6,0,2.9,-2],weg:'mj',l:{d:'platt'},t:['KÖNIZ, SCHWEIZ','y',84],tv:.0,x:(u,t)=>{fliegt(.1,1.3,mix(-7,-.2,cl(u/2)),t,1);wind(t)}},
 tacho:{c:[40,3.9,6.9,40,3.4,0],weg:'mjd',t:['52 STATT 30','r',100],tv:.15,x:(u)=>{F1.visible=true;F1.position.set(40,3.7,.2);F1.rotation.z=-.05;}},
 papiere:{c:nah(-.95,.9,4.3),weg:'md',l:{j:'skeptisch'},x:(u,t)=>{BLO.visible=true;BLO.position.set(-.3,1.5,1.75);j.hand(1,.5,1.35,.75);j.hand(0,-.35,1.3,.7)}},
 quak:{c:nah(.95,1,3.5,1.75),weg:'mj',l:{d:'platt'}},
 trink:{c:nah(-.95,.9,3.8),weg:'md',l:{j:'skeptisch'},g:{j:'kinn'}},
 teich:{c:nah(.95,1,3.4,1.75),weg:'mj',l:{d:'platt'},blick:{d:[-.8,-.3]}},
 still:{c:[0,3.0,8.4,0,2.1,0],weg:'m',l:{d:'platt',j:'platt'},blick:{j:[.9,-.2],d:[-.8,.4]},punkt:1},
 scherz:{c:[40,3.4,8.2,40,2.9,0],weg:'jd',l:{m:'froh'},x:(u,t)=>{F1.visible=true;F1.position.set(40.82,3.6,.6);F1.scale.setScalar(.68);m.G.position.set(39.25,0,.9);m.hand(0,-.2,1.1,.55);m.hand(1,.72,1.7+.05*Math.sin(t*20),.5);m.G.rotation.z=.05*Math.sin(t*16)}},
 echt:{c:[40,4.0,6.5,40,3.4,0],weg:'mjd',t:['ECHT!','g',130],tv:.15,w:.1,x:()=>{F1.visible=true;F1.position.set(40,3.7,.2)}},
 beste:{c:nah(40,1,3.9),weg:'jd',l:{m:'froh'},x:(u,t)=>m.hand(1,.75,2.5,.3)},
 damals:{c:[.2,2.4,8.4,0,2.5,-3],weg:'mj',l:{d:'froh'},t:['2018','y',150],tv:0,x:(u,t)=>{fliegt(.3,1.1,mix(-7,-.5,cl(u/1.3)),t,1);wind(t)}},
 paar:{c:[40,3.8,8.6,40,3.0,0],weg:'mjd',t:['GLEICHES TEMPO','y',84],tv:.1,x:(u)=>{paar(u)}},
 wieder:{c:[.2,2.5,5.4,.2,2.2,0],weg:'mj',l:{d:'zu'},t:['SCHON WIEDER','r',94],tv:.1,x:(u,t)=>{fliegt(.35,1.0,.8,t,1.05);blitz(u)}},
 schon:{c:nah(-.95,.9,3.8),weg:'md',l:{j:'wut'},w:.12,x:()=>j.hand(1,.75,1.9,.75,-.3,1)},
 steh:{c:nah(.95,1,3.4,1.75),weg:'mj',l:{d:'skeptisch'},blick:{d:[-.7,.2]}},
 still2:{c:[0,3.0,8.0,0,2.1,0],weg:'m',l:{d:'platt',j:'schreck'},x:()=>j.K.rotation.y=.2},
 gleich:{c:[40,3.8,8.7,40,3.0,0],weg:'mjd',t:['DIESELBE ENTE?','p',84],tv:.2,x:(u)=>paar(9)},
 anwalt:{c:nah(.95,1,3.6,1.75),weg:'mj',l:{d:'zu'},x:()=>{d.hand(0,.3,.95,.7);d.hand(1,-.3,.85,.7);d.K.rotation.y=.25}},
 anw2:{c:nah(0,1,4.7,1.55),weg:'mjd',t:['DER ANWALT','y',96],tv:.05,x:(u,t)=>{an.G.visible=true;an.G.position.set(0,0,1);an.hand(0,-.85,.4,.15);an.hand(1,.95,.55,.3);KOF.visible=true;KOF.position.set(1.05,.42,1.4);an.gesicht({laune:'wut',t,o:t<E[12]?Math.abs(Math.sin(t*13))*.8:0,w:.3,lx:0,ly:0})}},
 zahl:{c:[0,3.1,8.6,0,2.4,0],weg:'m',l:{d:'platt',j:'schreck'},blick:{j:[.3,.9],d:[-.2,.9]},x:(u,t)=>{ZE.visible=true;ZE.position.set(-.1+.5*Math.sin(t*3),2.5+u*.75,1.7);ZE.rotation.set(.3*Math.sin(t*5),.4*Math.sin(t*4),.3*Math.sin(t*3.3));j.hand(1,.6,2.2,.6)}},
 sieben:{c:nah(.95,1,4.2,1.7),weg:'mj',l:{d:'froh'},x:(u,t)=>d.hand(1,1.0,1.9+.35*Math.sin(t*11),.2)},
 weg:{c:[0,3.2,9.0,0,2.7,0],weg:'m',l:{d:'froh',j:'platt'},blick:{j:[.6,.9]},x:(u,t)=>{d.G.position.set(.55-u*.2,.4+u*2.6,1.0-u*.8);d.flieg(t);j.hand(1,.85,2.0+.12*Math.sin(t*9),.3)}},
 folge:{c:[0,3.1,12.9,0,2.2,0],l:{m:'froh',d:'platt',j:'platt'},x:schl},ende:{c:[0,3.1,12.8,0,2.2,0],l:{m:'froh',d:'platt',j:'platt'},x:schl}
},{jedes:(N,u,t)=>{const a=AMT.includes(N);ST.visible=!a;AM.visible=a;s.background=new T.Color(a?0xf2dcae:0x9adcf2);[F1,F2,ZE,BLO,KOF,an.G].forEach(q=>{q.visible=false;q.rotation.set(0,0,0);q.scale.setScalar(1)});LI.forEach(q=>q.visible=false);FL.material.opacity=0;d.haltung('steh');d.hand(0,-.85,.4,.15);d.hand(1,.85,.4,.15)}});
function paar(u){F1.visible=F2.visible=true;F2.position.set(39.12,3.75,.1);F1.position.set(40.88,3.6,.1);F1.scale.setScalar(.7*pop(u/.25));F2.scale.setScalar(.7);F2.rotation.z=.05;F1.rotation.z=-.04}
function schl(u,t){m.G.position.set(0,0,1.0);d.G.position.set(1.55,0,1.1);j.G.position.set(-1.5,0,.6);m.hand(0,-.7,2.1+.12*Math.sin(t*12),.35);d.hand(1,.9,1.7+.3*Math.sin(t*10),.2)}
