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

raum('#4a5378','#434b6d',0x6b4a34);
{const g=grp(1.45,4.9,-3.3);kb(2.0,2.4,.12,0xffffff,g,0,0,0,.05,.024);flach(1.75,2.15,0x1a2347,g,0,0,.065);ku(.32,0xffe9a8,g,.3,.45,.05,0);kb(.08,2.15,.05,0xffffff,g,0,0,.08,0,0)}
{const g=grp(-1.5,5.0,-3.3);kb(1.6,1.6,.1,0xd9a62e,g,0,0,0,.05,.022);flach(1.35,1.35,0x9ad4ee,g,0,0,.06);zy(.05,.05,.5,0x8a5a36,g,0,-.4,.08,0);ku(.32,0x4a9a4a,g,0,0,.02,0)}
/* Bett: Opa liegt aufrecht am Kopfteil */
const BE=grp(0,0,-1.0);kb(3.4,3.2,.25,0x8a5a36,BE,0,1.7,-1.0,.12,.03);kb(3.2,.8,3.6,0x8a5a36,BE,0,.5,.9,.06,.03);kb(3.0,.5,3.4,0xffffff,BE,0,1.0,.9,.12,.024);ei(1.15,.6,.35,0xffffff,BE,0,2.0,-.72,.026);const DK=kb(3.1,.62,2.3,0x5f86c8,BE,0,1.32,1.55,.2,.03);kb(3.12,.2,.3,0xffffff,BE,0,1.66,.5,.08,.018);
BE.scale.x=.64;const EK=grp(-2.0,0,.4);
const MO2=grp(1.75,3.75,-1.9);kb(1.15,.95,.2,0x23283a,MO2,0,0,0,.06,.024);zy(.05,.05,3.6,0x8a93a8,MO2,0,-2.0,0,.012);const mc=document.createElement('canvas');mc.width=300;mc.height=240;const mg=mc.getContext('2d'),mt=new T.CanvasTexture(mc);mt.colorSpace=T.SRGBColorSpace;const ms=new T.Mesh(new T.PlaneGeometry(1.0,.8),new T.MeshBasicMaterial({map:mt}));ms.position.z=.11;MO2.add(ms);
const moni=(t,tot)=>{mg.fillStyle='#0b1a14';mg.fillRect(0,0,300,240);mg.strokeStyle=tot?'#ff5a4a':'#4dff9a';mg.lineWidth=9;mg.beginPath();for(let x=0;x<=300;x+=4){const q=((x+t*180)%150);const y=tot?120:120+(q>60&&q<70?-70:q>=70&&q<80?60:0);x?mg.lineTo(x,y):mg.moveTo(x,y)}mg.stroke();mt.needsUpdate=true};
const j=opa();s.add(j.G);const m=nulli();s.add(m.G);const d=TOD();s.add(d.G);const o=oma({pulli:0xffd23f,hose:0xe85a9b});s.add(o.G);
/* Oma Mallorca */
{const h=co(new T.CylinderGeometry(1.0,1.05,.07,32),0xf0d48a,o.K,0,1.02,0,.024);h.rotation.x=-.12;co(new T.SphereGeometry(.52,24,14,0,Math.PI*2,0,Math.PI/2),0xf0d48a,o.K,0,1.04,-.02,.022);zy(.535,.55,.12,0xe2483d,o.K,0,1.12,-.02,.0)}
const DR=grp();{const g=co(new T.CylinderGeometry(.2,.13,.42,20),0xff8a5a,DR,0,0,0,.018);zy(.02,.02,.5,0xe2483d,DR,.06,.35,0,.0).rotation.z=-.25;const u=co(new T.ConeGeometry(.24,.14,14),0x5fd0c0,DR,-.08,.42,0,.012)}
const S=[[0,'sterbe'],[at(0,.42),'sagen'],[at(1,0)-.05,'was'],[at(2,0)-.05,'geld'],[at(2,.6),'unter'],[E[2]+.12,'tot'],[at(3,0)-.05,'unterwas'],[at(4,0)-.12,'feier'],[at(5,0)-.05,'moment'],[at(6,0)-.05,'termine'],[at(7,0)-.05,'haelfte'],[E[7]+.03,'still'],[at(8,0)-.05,'auf'],[at(9,0)-.12,'apfel'],[at(10,0)-.05,'danke'],[E[10]+.02,'weg'],[at(11,0)-.05,'nix'],[at(11,.45),'mallorca'],[E[11]+.03,'still2'],[at(12,0)-.05,'folge'],[at(13,0)-.05,'schluss'],[E[13]+.05,'ende']];
const TOT=['tot','unterwas','feier','moment','termine','haelfte','still','auf','weg','nix','mallorca','still2','folge','schluss','ende'];
film(S,{j:{n:j,p:[0,.62,-1.35],l:'platt',h:2.3},m:{n:m,p:[-1.5,0,1.0],l:'schreck'},d:{n:d,p:[1.5,0,.8],l:'platt'},o:{n:o,p:[1.45,0,1.0],l:'froh'}},{
 sterbe:{c:[0,3.7,10.6,0,2.8,0],weg:'do',l:{j:'platt',m:'schreck'},t:['OPA STIRBT','r',100],tv:-.4},sagen:{c:'j',weg:'mdo',z:4.2,l:{j:'platt'}},was:{c:'m',weg:'do',z:4.4,l:{m:'schreck'}},geld:{c:'j',weg:'mdo',z:4.0,l:{j:'platt'},t:['DAS GELD','y',100],tv:.35},unter:{c:'j',weg:'mdo',z:3.5,l:{j:'zu'}},
 tot:{c:[1.75,3.85,1.9,1.75,3.6,-1.9],weg:'mdo'},unterwas:{c:'m',weg:'do',z:3.7,l:{m:'schreck'},g:{m:'hoch'},w:.15},feier:{c:[.1,3.6,10.8,.1,2.75,0],weg:'o',l:{d:'platt',m:'schreck'},x:(u)=>{d.G.position.y=mix(-3,0,io(cl(u/.25)))}},moment:{c:'m',weg:'do',z:4.2,l:{m:'wut'},g:{m:'halt'}},termine:{c:'d',weg:'mo',z:4.8,l:{d:'platt'}},haelfte:{c:'m',weg:'do',z:3.9,l:{m:'froh'}},still:{c:'d',weg:'mo',z:4.0,l:{d:'skeptisch'},punkt:1},
 auf:{c:'d',weg:'mo',z:4.6,l:{d:'froh'},g:{d:'zeigl'}},apfel:{c:'j',weg:'mdo',z:3.9,l:{j:'schreck'},w:.14},danke:{c:[.1,3.6,10.6,.1,2.75,0],weg:'o',l:{d:'froh',m:'froh',j:'schreck'}},weg:{c:[1.75,3.85,1.9,1.75,3.6,-1.9],weg:'mdo'},nix:{c:'o',weg:'md',z:4.6,l:{o:'froh'},x:()=>drink(),h:0},mallorca:{c:'o',weg:'md',z:5.0,l:{o:'froh'},t:['MALLORCA','y',110],tv:0,x:()=>drink()},still2:{c:'m',weg:'do',z:4.2,l:{m:'platt'},punkt:1,x:()=>{}},folge:{c:[0,3.6,11,0,2.75,0],weg:'d',l:{m:'platt',o:'froh'},x:()=>drink()},schluss:{c:'d',weg:'mo',z:4.8,l:{d:'froh'},g:{d:'wink'}},ende:{c:'d',weg:'mo',z:4.6,l:{d:'froh'},g:{d:'wink'}}
},{jedes:(N,u,t,f)=>{DR.visible=false;HUI.visible=false;const x=TOT.includes(N);moni(t,x);if(x){f.j={...f.j,laune:'zu',o:0};j.K.rotation.z=.22}else j.K.rotation.z=0;j.hand(0,-.75,1.05,.6);j.hand(1,.75,1.05,.6)}});
function drink(){DR.visible=true;const p=o.G.position;o.hand(1,.62,1.5,.7);DR.position.set(p.x+.62,p.y+1.72,p.z+.85)}
