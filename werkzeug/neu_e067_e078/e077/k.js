import {cam,he,su,T,cl,io,mix,cv,co,D,A,E,at,s,kb,zy,flach,schild,boden,nulli,mama,oma,ku,ei,gs,grp,wand,film,kappe} from '../film.js';
import {opa} from "../figuren.js";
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

const OP=set(0,0xb8e0dc,0x8ab0b8,-3.6,0xabd6d2),LI=set(40,0xfff8dc,0xfff3c8,-9,0,0);
{const l=grp(0,6.6,-.6,OP);zy(.06,.06,3,0x8a93a8,l,0,1.6,0,.012);zy(1.1,1.2,.3,0xdfe6f4,l,0,0,0,.03);for(let i=0;i<5;i++){const a=i*PI*.4;ku(.2,0xfffbe0,l,.65*sin(a),-.16,.65*cos(a),.01)}}
const MO=grp(1.45,4.25,-3.0,OP);kb(1.7,1.25,.3,0x34476b,MO,0,0,0,.08,.03);flach(1.45,1.0,0x0a1a18,MO,0,0,.17);const EK=[...Array(28)].map((_,i)=>flach(.05,.05,0x5fff8a,MO,-.67+i*.05,0,.19));
const BE=grp(0,0,.1,OP);kb(2.7,.35,2.6,0xffffff,BE,0,.85,0,.1,.03);kb(2.8,1.5,.16,0x8a93a8,BE,0,1.4,-1.35,.05,.026);[-1.2,1.2].forEach(x=>[-1.1,1.1].forEach(z=>zy(.07,.07,.7,0x5b6684,BE,x,.35,z,.014)));kb(2.0,.45,.6,0xeef4ff,BE,0,1.25,-.95,.2,.024);
const PH=grp();kb(1.35,2.5,.2,0x23283a,PH,0,1.25,0,.18,.034);const SC=flach(1.18,2.25,0x4a8ae0,PH,0,1.25,.112);const pg=gs(PH,0,1.55,.16,1.0,0x4a8ae0);const BT=grp(0,2.29,.13,PH);kb(.5,.2,.01,0xffffff,BT,0,0,0,.03,0);flach(.45,.15,0x23283a,BT,0,0,.012);const BF=flach(.06,.13,0xff3a2a,BT,-.19,0,.02);const DE=kb(2.3,.5,1.7,0x5fa0d8,s,0,0,0,.18,.03);const KA=grp();kb(.24,.34,.12,0xffffff,KA,0,0,0,.03,.016);kb(.12,.14,.07,0xc8ccd6,KA,0,.22,0,0,.01);for(let i=0;i<9;i++)ku(.05,0xffffff,KA,.12*sin(i*.8)*i*.25,-.22-i*.1,.02*i,.008);
const PB=grp();kb(.8,1.2,.28,0xe85a9b,PB,0,.6,0,.12,.026);const bg=gs(PB,0,.75,.17,.62,0xe85a9b);const HZ=[0,1,2].map(()=>{const g=grp();ku(.13,0xff3d6a,g,-.09,0,0,.012);ku(.13,0xff3d6a,g,.09,0,0,.012);const c=co(new T.ConeGeometry(.19,.3,14),0xff3d6a,g,0,-.16,0,.012);c.rotation.x=PI;return g});
const ST=[...Array(12)].map((_,i)=>{const q=new T.Mesh(new T.PlaneGeometry(.35,14),nb(0xffffff,{transparent:true,opacity:.8}));s.add(q);return q});
const m=nulli({pulli:0x3fa08a});s.add(m.G);cap(m,0x3fa08a);const f=mama({pulli:0x3fa08a});s.add(f.G);
const S=[[0,'eins'],[at(1,0)-.05,'kabel'],[at(2,0)-.05,'laed'],[at(3,0)-.05,'links'],[E[3]+.03,'atem'],[at(4,0)-.05,'licht'],[at(5,0)-.05,'nein'],[at(6,0)-.05,'power'],[at(7,0)-.15,'zwei'],[at(8,0)-.05,'katze'],[at(9,0)-.05,'schon'],[E[9]+.05,'tot'],[at(10,0)-.05,'folge'],[E[10]+.05,'ende']];
const X={};S.forEach(([,n])=>X[n]=n=='licht'?40:0);const bett=(t,k=1)=>{PH.visible=DE.visible=true;PH.position.set(0,1.05,-.55);PH.rotation.x=-.12;DE.position.set(0,1.25,.55)};const team=()=>{m.G.position.set(-1.35,0,-.7);f.G.position.set(1.35,0,-.7)};
film(S,{m:{n:m,p:[0,0,1.6],l:'schreck'},f:{n:f,p:[0,0,1.6],l:'wut'},d:{g:PH,ges:pg,p:[0,1.05,-.55],l:'zu'}},{
 eins:{c:[0,3.9,8.8,0,2.4,0],l:{m:'schreck',f:'schreck',d:'zu'},t:['1 %','r',170],tv:.02,x:(u,t)=>{bett(t);team();m.hand(0,-.6,2.4,.3);m.hand(1,.6,2.4,.3)}},kabel:{c:nah(0,1.6,4.2),weg:'md',l:{f:'wut'},g:{f:'zeigr'}},
 laed:{c:nah(0,1.6,4.2),weg:'fd',l:{m:'schreck'},x:(u,t)=>{KA.visible=true;KA.position.set(.75,2.2+.08*sin(t*20),2.3);m.hand(1,.75,1.95,.6)}},
 links:{c:[0,2.9,5.6,0,2.2,0],l:{d:'zu',m:'schreck',f:'wut'},x:(u,t)=>{bett(t);team();KA.visible=true;KA.position.set(-.25,1.15,-.1);KA.rotation.z=-.55;DE.visible=false;m.hand(1,.85,1.4,.7)}},
 atem:{c:[0,3.0,5.4,0,2.2,0],l:{d:'zu',m:'schreck',f:'zu'},x:(u,t)=>{bett(t);team();DE.visible=false;KA.visible=true;KA.position.set(-.25,1.15,-.1);KA.rotation.z=-.55;m.hand(1,.85,1.4,.7)}},
 licht:{c:[40,2.6,5.6,40,2.3,0],weg:'mf',l:{d:'froh'},x:(u,t)=>{PH.position.set(40,.9+.35*u,0);PH.rotation.x=0;ST.forEach((q,i)=>{q.visible=true;q.position.set(40,2.4,-3);q.rotation.z=i*PI/12+t*.4});he.intensity=1.9}},
 nein:{c:nah(0,1.6,3.8),weg:'fd',l:{m:'schreck'},x:()=>{m.hand(0,-.7,2.1,.5);m.hand(1,.7,2.1,.5)}},
 power:{c:[0,2.9,5.6,0,2.2,0],weg:'mf',l:{d:'platt'},x:(u,t)=>{bett(t);PH.position.x=-.45;DE.position.x=-.2;PB.visible=true;PB.position.set(.95,1.05,.2);bg({laune:'schreck',t,o:0,w:0,lx:-.5,ly:0});HZ.forEach((g,i)=>{const v=(t*.6+i*.33)%1;g.visible=true;g.position.set(.45+.2*sin(t*2+i*2),2.6+1.4*v,.2);g.scale.setScalar(.6+.7*v)})}},
 zwei:{c:[0,3.9,8.8,0,2.4,0],l:{m:'froh',f:'froh',d:'froh'},t:['2 %','g',170],tv:.02,x:(u,t)=>{bett(t);team();konf(0,t);[m,f].forEach(n=>{n.hand(0,-.8,2.3,.2);n.hand(1,.8,2.3,.2)})}},
 katze:{c:nah(0,1.6,4.0),weg:'fd',l:{m:'froh'},g:{m:'oben'}},schon:{c:[0,2.9,4.6,0,2.4,-.5],weg:'mf',l:{d:'platt'},x:(u,t)=>bett(t)},
 tot:{c:[0,3.7,8.0,0,2.4,0],l:{m:'platt',f:'platt',d:'zu'},t:['0 %','r',170],tv:.02,x:(u,t)=>{bett(t);team()}},
 folge:{c:[0,3.8,8.6,0,2.4,0],l:{m:'platt',f:'platt',d:'zu'},x:fin},ende:{c:[0,3.8,8.5,0,2.4,0],l:{m:'platt',f:'platt',d:'zu'},x:fin}
},{jedes:(N,u,t)=>{an(X,N);he.intensity=1.5;const T0=['tot','folge','ende'].includes(N),gut=['zwei','katze','schon'].includes(N);SC.material.color.set(T0?0x0a0c14:gut?0x5fb84a:0x4a8ae0);BF.scale.x=T0?.01:gut?2:1;BF.material.color.set(gut?0x3fc85a:0xff3a2a);EK.forEach((q,i)=>{const k=(i/28+t*.8)%.5;q.position.y=T0?0:k<.05?.3:k<.1?-.18:0});KA.rotation.set(0,0,0);[KA,PB,DE,...HZ,...ST].forEach(q=>q.visible=false);vor.forEach(q=>q.visible=false)}});
function fin(u,t){bett(t);team();m.hand(0,-.75,2.1+.1*sin(t*12),.3)}
