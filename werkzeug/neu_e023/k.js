import {T,cl,io,mix,cv,co,D,A,E,at,s,he,su,kb,zy,flach,schild,boden,nulli,ku,ei,gs,grp,arbeiter,wand,film} from '../film.js';
s.background=new T.Color(0x1a2140);he.intensity=1.25;su.intensity=1.2;
wand(s,26,14,'#4a5a8a','#445380',0,6,-3.2);boden(s,0x5a4a4a,30,20,3);kb(26,.3,.1,0x7a86ac,s,0,.15,-3.1,.02,.016);
{const f=grp(1.7,4.3,-3.15);kb(2.3,2.7,.12,0xdfe6f5,f,0,0,0,.03,.024);kb(2.0,2.4,.1,0x0f1838,f,0,0,.04,.02,0);kb(.08,2.4,.1,0xdfe6f5,f,0,0,.08,.01,0);const mo=new T.Mesh(new T.CircleGeometry(.36,30),new T.MeshBasicMaterial({color:0xfff3c0}));mo.position.set(.5,.6,.11);f.add(mo)}
/* Nagel ohne Bild, kahle Glühbirne */
zy(.03,.03,2.4,0x14161f,s,-.4,7.2,-1,.008);const GB=ku(.17,0xfff3a0,s,-.4,5.85,-1,.014);const HE=flach(.75,.95,0x55659a,s,-2.0,4.3,-3.12);
/* Matratze */
const BE=grp(-1.4,0,-.2);kb(2.4,.42,3.6,0xe9eef8,BE,0,.24,0,.12,.028);kb(1.5,.3,.7,0xffffff,BE,0,.58,-1.25,.12,.02);const DE=kb(2.5,.35,2.3,0x6f8fd0,BE,0,.62,.55,.14,.026);
/* Kühlschrank mit Senf */
const KU=grp(1.8,0,-2.0);kb(1.7,3.6,1.3,0xe9eef8,KU,0,1.8,0,.1,.03);kb(1.4,3.2,.06,0xfff8d8,KU,0,1.8,.64,.05,.016);[.9,1.8,2.7].forEach(y=>kb(1.36,.05,.3,0xb9c2cf,KU,0,y,.78,.01,.01));const SE=grp(0,1.83,.82,KU);zy(.15,.17,.42,0xf2b81e,SE,0,.21,0,.016);co(new T.ConeGeometry(.1,.2,14),0xe2483d,SE,0,.52,0,.012);const TU=grp(.85,1.8,.68,KU);const TK=grp(-.85,0,0,TU);kb(1.7,3.6,.14,0xdfe6f5,TK,0,0,0,.08,.028);kb(.1,.9,.12,0x5b6684,TK,-.65,.2,.12,.03,.014);
const m=nulli({pulli:0x8fb0e8,hose:0x8fb0e8});s.add(m.G);{const z=co(new T.ConeGeometry(.46,.95,20),0x6f8fd0,m.K,.08,1.42,0,.022);z.rotation.z=-.3;ku(.15,0xffffff,m.K,.24,1.9,0,.016);co(new T.TorusGeometry(.43,.1,10,28),0xffffff,m.K,0,1.02,0,.016).rotation.x=1.57}
const j=arbeiter({haut:0xe8b088,pulli:0x23283a,hose:0x23283a,schuh:0x14161f});{co(new T.SphereGeometry(.575,28,16,0,7,0,1.25),0x23283a,j.K,0,.56,0,.022).scale.set(1,1.18,.95);for(let i=0;i<4;i++)zy(.478,.482,.1,0xf4f4f4,j.G,0,.76+i*.19,0,0);const mk=flach(.98,.36,0x23283a,j.K,0,.63,.485);mk.visible=false}
const SA=grp();ei(.6,.7,.5,0xb98a5a,SA,0,.6,0,.024);co(new T.ConeGeometry(.25,.4,12),0xb98a5a,SA,0,1.35,0,.018).rotation.x=Math.PI;const TL=grp();zy(.1,.14,.5,0x23283a,TL,0,0,0,.014).rotation.x=Math.PI/2;const LI=new T.Mesh(new T.ConeGeometry(1.1,4,26,1,true),new T.MeshBasicMaterial({color:0xfff7c0,transparent:true,opacity:.2,side:2,depthWrite:false}));s.add(LI);
const SC=grp();kb(.95,.5,.03,0x8fb0ff,SC,0,0,0,.01,.014);schild(.9,.44,'#8fb0ff',[['20',150,.82]],SC,0,0,.02);
const S=[[0,'beweg'],[at(1,0)-.05,'such'],[at(2,0)-.05,'schmuck'],[at(3,0)-.05,'nein'],[at(4,0)-.05,'tv'],[at(5,0)-.05,'verk'],[at(6,0)-.05,'kuehl'],[at(7,0)-.05,'guck'],[E[7]+.05,'auf'],[at(8,0)-.05,'senf'],[at(9,0)-.05,'abgel'],[E[9]+.05,'still'],[at(10,0)-.05,'alter'],[at(11,0)-.05,'miete'],[E[11]+.05,'still2'],[at(12,0)-.05,'zwanzig'],[at(13,0)-.05,'danke'],[at(14,0)-.05,'weit'],[at(15,0)-.05,'folge'],[at(16,0)-.05,'schluss'],[E[16]+.12,'ende']];
const schein=(x,y,z)=>{SC.visible=true;SC.position.set(x,y,z)};
film(S,{m:{n:m,p:[-1.2,0,1.2]},j:{n:j,p:[1.1,0,1.2]}},{
 beweg:{c:[.1,3.0,10.2,.1,2.2,0],l:{j:'wut',m:'schreck'},g:{m:'hoch',j:'trage'},w:.14,t:['KEINE BEWEGUNG!','r',74],tv:0},such:{c:'m',z:4.8,g:{m:'hoch'}},schmuck:{c:'j',l:{j:'wut'},z:4.8},nein:{c:'m',z:4.6},tv:{c:'j',l:{j:'wut'},z:4.5},verk:{c:'m',z:4.4},kuehl:{c:'j',l:{j:'skeptisch'},g:{j:'zeigr'},z:4.8},guck:{c:'m',g:{m:'achsel'},z:4.6},
 auf:{c:[1.75,2.6,5.4,1.75,1.95,-1.5],weg:'mj',x:(u)=>{TU.rotation.y=2.1*io(cl(u/.35))}},senf:{c:[1.75,2.4,2.6,1.75,2.05,-1.5],weg:'mj',x:()=>{TU.rotation.y=2.1},t:['1 × Senf','y',88]},abgel:{c:'m',z:4.2},still:{c:'j',l:{j:'schreck'},z:4.2,punkt:1},
 alter:{c:'j',l:{j:'skeptisch'},g:{j:'achsel'},z:4.6},miete:{c:'m',z:3.6,zu:.5},still2:{c:'j',l:{j:'platt'},blick:{j:[-.7,-.6]},z:4.0,punkt:1},
 zwanzig:{c:[0,2.9,9.4,0,2.1,1],l:{j:'platt',m:'schreck'},x:()=>{j.hand(0,-.95,1.6,.7);schein(.02,1.62,2.0)},t:['Trinkgeld','g',82]},danke:{c:'m',l:{m:'froh'},x:()=>{m.hand(1,.62,1.7,.6);schein(-.45,1.85,1.9)},z:4.8},weit:{c:'j',l:{j:'wut'},g:{j:'zeigl'},z:4.6},
 folge:{c:[0,2.9,10,0,2.1,1],l:{m:'froh',j:'platt'},g:{m:'wink'}},schluss:{c:'j',l:{j:'froh'},g:{j:'winkr'},z:4.8},ende:{c:'j',l:{j:'froh'},g:{j:'winkr'},z:4.8}
},{jedes:(N,u,t)=>{TU.rotation.y=0;SC.visible=false;SA.visible=j.G.visible;SA.position.set(2.0,0,1.0);TL.visible=LI.visible=N=='beweg';j.hand(0,-.75,1.7,.6);TL.position.set(.35,1.75,1.95);LI.position.set(-.55,1.9,1.9);LI.rotation.z=-Math.PI/2+.0;LI.scale.set(.8,.55,.8);if(N!='beweg'&&N!='zwanzig'&&!['kuehl'].includes(N))j.hand(0,-.62,.95,.15)}});
