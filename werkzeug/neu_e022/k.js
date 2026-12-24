import {T,cl,io,mix,cv,co,D,A,E,at,s,kb,zy,flach,schild,boden,nulli,mama,ku,ei,gs,grp,wand,film} from '../film.js';
s.background=new T.Color(0x2a2438);
wand(s,26,14,'#8c6f9e','#836694',0,6,-3.4);boden(s,0x8a5f3e,30,20,3);kb(26,.35,.1,0xf0e6d8,s,0,.17,-3.3,.02,.02);{const b=grp(-2.2,4.7,-3.3);kb(1.7,1.3,.1,0xffd23f,b,0,0,0,.03,.022);schild(1.45,1.05,'#ffffff',[['HOME SWEET',84,.45],['HOME',110,.82]],b,0,0,.07)}
/* Lampe über dem Tisch */
const LP=grp(.9,0,0);zy(.03,.03,3,0x23283a,LP,0,7.3,0,.01);co(new T.ConeGeometry(.8,.6,24,1,true),new T.MeshToonMaterial({color:0xe2483d,side:2}),LP,0,5.6,0,.02);const LK=new T.Mesh(new T.ConeGeometry(2.3,4.2,30,1,true),new T.MeshBasicMaterial({color:0xfff3a0,transparent:true,opacity:.16,side:2,depthWrite:false}));LK.position.set(0,3.5,0);LP.add(LK);
/* Tisch mit den Sachen */
const TI=grp(.9,0,0);zy(1.75,1.75,.16,0xb98a5a,TI,0,1.42,0,.028);zy(.16,.22,1.35,0x8a6238,TI,0,.7,0,.02);zy(.8,.8,.1,0x8a6238,TI,0,.06,0,.02);
const GR=grp(-.35,1.5,.75,TI);zy(.5,.5,.36,0x9aa6c0,GR,0,.2,0,.022);zy(.5,.5,.34,0xb8c2d8,GR,0,.57,0,.022);for(let i=0;i<22;i++){const a=i/22*6.283;kb(.03,.62,.03,0x6b7690,GR,.5*Math.cos(a),.38,.5*Math.sin(a),.0,0)}const gr=gs(GR,0,.45,.53,.62,0xb8c2d8);
const FL=grp(.72,1.5,.35,TI);kb(.72,1.15,.55,0xa8622a,FL,0,.6,0,.08,.024);zy(.14,.2,.4,0xa8622a,FL,0,1.35,0,.02);zy(.16,.16,.2,0x14161f,FL,0,1.62,0,.016);schild(.66,.24,'#14161f',[['WHISKEY',46,.66,'#fff']],FL,0,.24,.285);const fl=gs(FL,0,.82,.285,.6,0xa8622a);
{const b=grp(-1.15,1.5,.35,TI);const m=ei(.33,.3,.1,0x7fbf5a,b,0,.3,0,.016);kb(.7,.6,.05,0xdff2ff,b,0,.32,.08,.03,.0).material.transparent=true;b.children[1].material.opacity=.45;for(let i=0;i<7;i++)ku(.09,[0x5f9f3f,0x7fbf5a][i%2],b,-.2+.07*i,.2+.13*(i%3),.08,.01)}
{const z=grp(1.35,1.5,-.35,TI);kb(.5,.72,.26,0xffffff,z,0,.36,0,.02,.018);kb(.5,.3,.27,0xe2483d,z,0,.58,0,.02,.0);[-.12,0,.12].forEach(x=>zy(.045,.045,.3,0xffffff,z,x,.82,0,.008))}
const m=nulli();s.add(m.G);{const r=grp(0,1.05,-.5,m.G);kb(.85,.95,.4,0x3f86d8,r,0,0,0,.14,.022)}const f=mama({pulli:0xe2483d});s.add(f.G);
const TU=grp(-2.9,0,-3.1);kb(1.9,4.2,.14,0xffffff,TU,0,2.1,0,.03,.024);kb(1.6,3.9,.12,0x6b4a8a,TU,0,2.0,.05,.03,.02);
const S=[[0,'heim'],[E[0]+.04,'stille'],[at(1,0)-.05,'mama'],[E[1]+.05,'tisch'],[at(2,0)-.05,'nichts'],[at(3,0)-.05,'dicht'],[E[3]+.05,'blick'],[at(4,0)-.05,'arsch'],[at(5,0)-.05,'setz'],[at(6,0)-.05,'freund'],[at(7,0)-.05,'welchem'],[at(8,0)-.05,'kevin'],[at(9,0)-.05,'versteck'],[at(10,0)-.05,'ratte'],[at(11,0)-.05,'dreissig'],[at(12,0)-.05,'keller'],[at(13,0)-.05,'whiskey'],[at(14,0)-.05,'oma'],[E[14]+.05,'hicks'],[at(15,0)-.05,'setz2'],[at(16,0)-.05,'folge'],[at(17,0)-.05,'schluss'],[E[17]+.12,'ende']];
const dk=['tisch','nichts','dicht','blick','arsch','setz'];
film(S,{m:{n:m,p:[-1.5,0,1.0]},f:{n:f,p:[.95,.1,-1.6],l:'wut',h:2.3},k:{g:GR,ges:gr,p:[-.35,1.5,.75],h:.45},j:{g:FL,ges:fl,p:[.72,1.5,.35],h:.8}},{
 heim:{c:[-1.2,2.9,10.6,-1.2,2.2,0],weg:'f',l:{m:'froh'},g:{m:'winkr'}},stille:{c:'m',weg:'f',l:{m:'skeptisch'},blick:{m:[.8,0]},z:4.8,punkt:1},mama:{c:'m',weg:'f',l:{m:'skeptisch'},z:4.2},
 tisch:{c:[.75,3.3,6.6,.75,1.9,0],weg:'fm',l:{k:'schreck',j:'schreck'},w:.12,zu:.9},nichts:{c:[.5,2.35,3.9,.5,1.95,.6],weg:'fm',l:{k:'skeptisch'}},dicht:{c:[1.6,2.7,4.0,1.6,2.3,.4],weg:'fm'},
 blick:{c:'m',weg:'f',l:{m:'schreck'},blick:{m:[.7,-.5]},z:4.4},arsch:{c:'m',weg:'f',l:{m:'platt'},z:3.7,zu:.5,t:['Am Arsch.','r',92]},
 setz:{c:'f',z:4.9,g:{f:'huefte'},w:.08},freund:{c:'m',l:{m:'schreck'},g:{m:'achsel'},z:4.8},welchem:{c:'f',l:{f:'skeptisch'},z:4.4},kevin:{c:'m',l:{m:'froh'},blick:{m:[-.9,.3]},z:4.4},versteck:{c:'f',l:{f:'skeptisch'},z:4.2,g:{f:'huefte'}},
 ratte:{c:[1.6,2.7,4.0,1.6,2.3,.4],weg:'m',l:{j:'wut',f:'platt'}},dreissig:{c:'m',l:{m:'wut'},g:{m:'faust'},z:4.8,t:['32!','y',110]},keller:{c:'f',z:4.5,g:{f:'zeigl'}},
 whiskey:{c:'m',l:{m:'skeptisch'},g:{m:'zeigr'},z:4.8},oma:{c:[1.6,2.7,3.9,1.6,2.3,.4],weg:'m',l:{j:'skeptisch',f:'schreck'}},hicks:{c:'f',l:{f:'schreck'},z:4.2,t:['*hicks*','p',86],x:(u)=>{f.G.position.y=.1+.25*Math.max(0,Math.sin(u*9))*(u<.35?1:0)}},setz2:{c:'f',z:3.8,w:.16,g:{f:'faust'},t:['SETZ DICH!','r',92],tv:0},
 folge:{c:[-.4,3.0,10.6,-.4,2.2,0],l:{m:'froh',f:'wut'},g:{m:'wink'}},schluss:{c:[.5,2.35,3.9,.5,1.95,.6],weg:'fm',l:{k:'platt',j:'zu'}},ende:{c:[.75,2.9,5.6,.75,2.0,.4],weg:'m',l:{k:'schreck',j:'schreck',f:'wut'}}
},{jedes:(N)=>{LK.visible=['heim','tisch','folge','ende'].includes(N);if(['setz','welchem','versteck','keller','hicks','setz2'].includes(N))GR.visible=FL.visible=false}});
