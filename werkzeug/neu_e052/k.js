import {T,cl,io,mix,cv,co,D,A,E,at,s,kb,zy,flach,schild,boden,nulli,mama,oma,ku,ei,gs,grp,wand,film,kappe} from '../film.js';
import {opa} from "../figuren.js";
const KEV=()=>{const n=nulli({haut:0xb48be6,pulli:0x5fb84a,hose:0x34476b,schuh:0xffd23f});[1,2,3].forEach(i=>n.K.children[i].visible=false);const b=co(new T.SphereGeometry(.58,32,20,0,Math.PI*2,0,Math.PI*.42),0xe2483d,n.K,0,.62,-.02,.022);b.scale.set(1.03,1.12,.95);co(new T.TorusGeometry(.53,.07,10,32),0xffffff,n.K,0,.84,-.02,.014).rotation.x=Math.PI/2+.12;ku(.13,0xffffff,n.K,0,1.31,0,.016);const p=grp(.3,.28,.42,n.K);p.rotation.set(-.55,.3,.5);kb(.36,.13,.05,0xf2c79a,p,0,0,0,.05,.012);kb(.12,.12,.06,0xffe6c8,p,0,0,.01,.02,0);return n};
const KS=[1.28,.8,1.2],KH=1.72;
const raum=(a,b,f,z=-3.4)=>{s.background=new T.Color(a);wand(s,26,14,a,b,0,6,z);boden(s,f,30,20,3);kb(26,.35,.1,0xffffff,s,0,.17,z+.1,.02,.02)};
const quad=(w,h,W,H,f)=>new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:cv(W,H,f),transparent:true}));
const wolke=(x,y,z=-12)=>[0,1,2].forEach(i=>ei(.9-.15*i,.5,.4,0xffffff,s,x+i*.9-.9,y+(i==1?.3:0),z,0));
const staub=(n=6)=>[...Array(n)].map(()=>{const q=new T.Mesh(new T.SphereGeometry(.3,10,8),new T.MeshBasicMaterial({color:0xe9edf5,transparent:true,opacity:.8}));s.add(q);return q});

/* Sensenmann */
const TOD=()=>{const n=nulli({haut:0xf1eee2,pulli:0x2a2d3a,hose:0x2a2d3a,schuh:0x2a2d3a});[1,2,3].forEach(i=>n.K.children[i].visible=false);const h=co(new T.SphereGeometry(.66,32,22,Math.PI*.16-Math.PI/2+Math.PI*1.0,Math.PI*1.68,0,Math.PI*.78),0x2a2d3a,n.K,0,.55,-.1,.024);h.scale.set(1.05,1.25,1.05);h.rotation.y=0;co(new T.ConeGeometry(.3,.6,18),0x2a2d3a,n.K,0,1.38,-.22,.02).rotation.x=-.5;const r=co(new T.CylinderGeometry(.42,.95,1.35,28),0x2a2d3a,n.G,0,.72,0,.026);r.scale.z=.8;const s1=grp(1.0,0,.3,n.G);zy(.05,.05,3.3,0x8a5a36,s1,0,1.65,0,.016);const b=co(new T.TorusGeometry(.75,.075,8,24,Math.PI*.62),0xd5dbe8,s1,-.55,2.72,0,.02);b.rotation.z=.25;b.scale.z=.4;return n};
const HUI=grp();

raum('#cbd5c0','#c0cbb4',0x9a7a5a);
/* Standesamt x=0, Gericht x=40, Tür x=80 */
const j=opa();s.add(j.G);const m=nulli();s.add(m.G);const f=mama();s.add(f.G);const d=TOD();s.add(d.G);
const UR=grp();kb(1.5,1.05,.05,0xfffdf2,UR,0,0,0,.02,.022);schild(1.4,.95,'#fffdf2',[['STERBEURKUNDE',50,.26,'#0d1017'],['STATUS:',52,.55,'#5a6478'],['TOT',120,.9,'#e2483d']],UR,0,0,.035);
const GE=grp(40,0,0);{const w=new T.Mesh(new T.PlaneGeometry(26,16),new T.MeshBasicMaterial({color:0x8a5a3a}));w.position.set(0,6,-4);GE.add(w);const b=new T.Mesh(new T.PlaneGeometry(26,14),new T.MeshToonMaterial({color:0x6b4426}));b.rotation.x=-Math.PI/2;b.position.y=.02;GE.add(b);[-3,-1.5,0,1.5,3].forEach(x=>kb(.08,12,.06,0x6b4426,GE,x,6,-3.9,0,0));const g=grp(0,5.6,-3.6,GE);kb(3.4,1.0,.12,0xd9a62e,g,0,0,0,.05,.026);schild(3.2,.82,'#d9a62e',[['GERICHT',160,.7,'#0d1017']],g,0,0,.08);kb(3.4,2.1,1.2,0x7a4a2a,GE,.9,1.05,-1.4,.05,.03);kb(3.7,.16,1.4,0xb87f48,GE,.9,2.15,-1.4,.04,.024)}
const RI=oma({pulli:0x23283a});s.add(RI.G);const HA=grp();zy(.06,.06,.7,0x8a5a36,HA,0,-.1,0,.014);{const q=zy(.18,.18,.46,0x6b4426,HA,0,.28,0,.018);q.rotation.z=Math.PI/2}
/* Bushalt/Landstraße Rumänien x=80 */
const LA=grp(80,0,0);{const w=new T.Mesh(new T.PlaneGeometry(40,20),new T.MeshBasicMaterial({color:0x9ad4ee}));w.position.set(0,8,-9);LA.add(w);const b=new T.Mesh(new T.PlaneGeometry(40,24),new T.MeshToonMaterial({color:0x7dbb63}));b.rotation.x=-Math.PI/2;b.position.y=.02;LA.add(b);const g=grp(1.0,4.4,-2.4,LA);kb(3.0,1.0,.12,0x2f5fb0,g,0,0,0,.05,.026);schild(2.8,.82,'#2f5fb0',[['RUMÄNIEN',140,.68,'#ffffff']],g,0,0,.08);[-1,1].forEach(x=>zy(.07,.07,4,0x8a93a8,LA,1+x,2,-2.5,.012));const kf=grp(-.95,0,1.0,LA);kb(.8,.95,.45,0x8a5a3a,kf,0,.6,0,.08,.024);kb(.3,.12,.12,0x23283a,kf,0,1.15,0,.03,.012)}
const ZE=[-.5,0,.5].map(x=>0);
const S=[[0,'tot'],[at(0,.5),'gericht0'],[at(1,0)-.05,'hallo'],[at(2,0)-.05,'nicht'],[at(3,0)-.05,'tuer'],[at(4,0)-.05,'frau'],[at(5,0)-.05,'aussah'],[at(6,0)-.05,'vor'],[at(6,.55),'lebe'],[at(7,0)-.05,'pech'],[at(8,0)-.05,'bleibt'],[at(8,.55),'still'],[at(9,0)-.05,'steuer'],[at(10,0)-.05,'doch'],[E[10]+.05,'still2'],[at(11,0)-.05,'folge'],[E[11]+.05,'ende']];
film(S,{j:{n:j,p:[0,0,.8],l:'froh'},m:{n:m,p:[-1.2,0,1.0],l:'platt'},f:{n:f,p:[1.1,0,.4],l:'platt'},d:{n:d,p:[1.1,0,-.2],l:'platt'},r:{n:RI,p:[40.9,.75,-2.0],l:'platt',h:2.7}},{
 tot:{c:'j',weg:'mfdr',z:4.9,l:{j:'froh'},g:{j:'winkr'},t:['OFFIZIELL TOT','r',92],tv:-.4},gericht0:{c:[0,2.5,5.8,0,1.85,1.4],weg:'mfdr',l:{j:'platt'},x:()=>urk()},hallo:{c:'j',weg:'mfdr',z:4.0,l:{j:'schreck'}},nicht:{c:[.15,3.1,9.4,.15,2.5,0],weg:'mfr',l:{d:'skeptisch',j:'schreck'},g:{d:'zeigl'},x:()=>{j.G.position.x=-1.0}},
 tuer:{c:[80,3.2,9.4,80,2.5,0],weg:'mfdr',l:{j:'froh'},g:{j:'winkr'},t:['2018','y',110],tv:1.4,x:(u)=>{j.G.position.set(mix(76.5,80.2,io(cl(u/1.6))),.08*Math.abs(Math.sin(u*9))*(u<1.6?1:0),.8)}},
 frau:{c:[0,3.1,9.8,0,2.5,0],weg:'mdr',l:{f:'froh',j:'schreck'},x:()=>{j.G.position.x=-1.15;const p=f.G.position;f.hand(0,-.4,1.4,.75);f.hand(1,.4,1.4,.75);UR.visible=true;UR.position.set(p.x,p.y+1.35,p.z+1.0);UR.scale.setScalar(.8)}},aussah:{c:'f',weg:'mjdr',z:4.2,l:{f:'platt'}},
 vor:{c:[40,3.6,9.8,40,2.9,0],weg:'mfd',l:{j:'froh',r:'skeptisch'},x:()=>{j.G.position.set(38.95,0,.9);ham(0)}},lebe:{c:[38.8,2.9,5.6,38.8,2.2,.9],weg:'mfd',l:{j:'froh'},g:{j:'hoch'},x:()=>j.G.position.set(38.8,0,.9)},pech:{c:[40.9,3.9,3.2,40.9,3.4,-2],weg:'mfdj',l:{r:'platt'},x:(u)=>ham(u)},bleibt:{c:[40,3.4,9.0,40,2.7,0],weg:'mfd',l:{j:'schreck',r:'zu'},t:['ENDGÜLTIG TOT','r',88],tv:.4,w:.12,x:(u)=>{j.G.position.set(38.95,0,.9);ham(u)}},still:{c:[38.7,2.8,4.9,38.7,2.1,.9],weg:'mfd',l:{j:'platt'},x:()=>j.G.position.set(38.7,0,.9)},
 steuer:{c:'j',weg:'mfdr',z:4.4,l:{j:'froh'}},doch:{c:'d',weg:'mfjr',z:4.6,l:{d:'platt'}},still2:{c:'j',weg:'mfdr',z:3.9,l:{j:'platt'},punkt:1},
 folge:{c:[.1,3.3,10.8,.1,2.7,0],weg:'fr',l:{m:'froh',j:'platt',d:'froh'},g:{m:'wink'},x:()=>{j.G.position.set(.15,0,-.5);j.G.rotation.y=0}},ende:{c:[.1,3.3,10.7,.1,2.7,0],weg:'fr',l:{m:'froh',j:'platt',d:'froh'},g:{m:'wink',d:'zeigl'},x:()=>j.G.position.set(.15,0,-.5)}
},{jedes:()=>{UR.visible=HA.visible=false;HUI.visible=false}});
function urk(){UR.visible=true;UR.scale.setScalar(1);const p=j.G.position;j.hand(0,-.55,1.5,.9);j.hand(1,.55,1.5,.9);UR.position.set(p.x,p.y+1.3,p.z+1.15)}
function ham(u){HA.visible=true;const p=RI.G.position;const a=Math.abs(Math.sin(u*9))*(u<.7?1:0);RI.hand(1,.62,1.5+.35*a,.75);HA.position.set(p.x+.62,p.y+1.6+.35*a,p.z+.95);HA.rotation.z=-.9+.9*a}
