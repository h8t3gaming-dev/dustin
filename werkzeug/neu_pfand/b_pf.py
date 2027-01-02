from baus import bau
k=open('e072/k.js').read();i=k.index("const ST=set(0,");j=k.index("const m=nulli();")
T=k[i:j].replace("const ST=set(0,0xa9d8f0,0x9aa3b0,-6,0,0)","const ST=set(0,0xf6d9b8,0xb98a5e,-3.6,0xf0cda6)")
a=T.index("[[-3.4,5.5,0xf0c25a]");b=T.index("const M=grp(0,0,-2.0,PM)");T=T[:a]+'''kb(2.3,5.2,.2,0x8a5a36,ST,2.0,2.6,-3.3,.05,.03);ku(.14,0xffd23f,ST,1.2,2.5,-3.1,.014);kb(1.5,1.1,.1,0xffffff,ST,-2.0,5.2,-3.4,.04,.02);flach(1.3,.9,0x8fd0f0,ST,-2.0,5.2,-3.33);\n'''+T[b:]
T=T.replace('gs(M,0,3.75,.52,','gs(M,0,3.75,.84,')
js=T+r'''
const K0=grp(80,0,-1.2);kb(6.4,1.9,1.5,0xe2483d,K0,0,.95,0,.06,.034);kb(6.6,.16,1.7,0x3a4258,K0,0,1.95,0,.03,.022);kb(.9,.7,.5,0x23283a,K0,1.7,2.45,0,.05,.022);const DI=grp(0,0,0,K0);kb(2.2,.9,.15,0x10131c,DI,.5,5.6,-1.4,.05,.026);schild(2.0,.74,'#10131c',[['96,20 €',190,.72,'#7be08f']],DI,.5,5.6,-1.3);
[0xffd23f,0x5fb84a,0x3f86d8,0xe85a9b,0xff8a2d,0x8b5fd0,0xe2483d].forEach((c,i)=>{const q=i%3==2?ku(.28,c,K0,-2.6+i*.55,2.3,.1,.02):kb(.45,.55+.25*(i%2),.45,c,K0,-2.6+i*.55,2.35+.1*(i%2),.1,.05,.02)});
const BG=grp();kb(.95,1.3,.02,0xffffff,BG,0,0,0,0,.016);schild(.86,.42,'#ffffff',[['PFAND',62,.42,'#0d1017'],['14,75 €',70,.94,'#2f9a5a']],BG,0,.22,.02);for(let i=0;i<3;i++)flach(.66,.05,0x9aa3b8,BG,0,-.18-i*.14,.02);
const m=nulli(),f=mama(),o=oma({pulli:0x2f9aa0,hose:0x6a4a3a,haut:0xe0a070,haar:0x9a4a2a,brille:0x23283a,dutt:0}),p=nulli({haut:0xf0b088,pulli:0x3f9a5a,hose:0x34476b}),q=nulli({haut:0xe8b890,pulli:0xe2483d,hose:0x34476b});[m,f,o,p,q].forEach(n=>s.add(n.G));cap(p,0x2a6a3e);{const h=grp(0,1.18,-.02,o.K);h.rotation.set(-.06,0,.08);zy(.78,.78,.07,0xffc23d,h,0,0,0,.02);zy(.42,.5,.42,0xffc23d,h,0,.24,0,.02);zy(.5,.51,.11,0xe2483d,h,0,.1,0,.01);ku(.13,0xff7fb0,h,.34,.16,.36,.012)}cap(q,0xb8342c);
const UR=zy(.8,.8,.14,0xffffff,PM,-2.9,6.2,-3.3,.03);UR.rotation.x=PI/2;const ZE=[.34,.55].map(l=>{const g=grp(-2.9,6.2,-3.15,PM);kb(.08,l,.04,0x10131c,g,0,l/2,0,0,0);return g});
const S=[[0,'auf'],[at(1,0)-.05,'traum'],[at(2,0)-.05,'nicht'],[at(3,0)-.05,'ist'],[at(4,0)-.05,'zwei'],[E[4]+.05,'guck'],[at(5,0)-.05,'voll'],[at(6,0)-.05,'moment'],[E[6]+.03,'warte'],[at(7,0)-.05,'oma'],[at(8,0)-.05,'vor'],[at(9,0)-.05,'fertig'],[at(10,0)-.05,'endl'],[at(10,.5),'weg'],[at(11,0)-.05,'kasse'],[at(12,0)-.05,'such'],[at(13,0)-.05,'danke'],[at(14,0)-.05,'heim'],[at(15,0)-.05,'schuld'],[at(16,0)-.05,'folge'],[E[16]+.05,'ende']];
const X={auf:0,traum:0,nicht:40,ist:40,zwei:40,guck:40,voll:40,moment:40,warte:40,oma:40,vor:40,fertig:40,endl:40,weg:40,kasse:80,such:80,danke:80,heim:0,schuld:0,folge:0,ende:0};
film(S,{m:{n:m,p:[40,0,1.2],l:'platt'},f:{n:f,p:[0,0,.6],l:'froh'},o:{n:o,p:[40,0,1.2],l:'froh'},p:{n:p,p:[40,0,1.2],l:'froh'},q:{n:q,p:[80.6,.55,-2.4],l:'platt'},d:{g:grp(),ges:mg,p:[0,0,0],l:'platt'}},{
 auf:{c:[0,3.9,12.0,0,2.7,0],nur:'mf',l:{f:'wut',m:'schreck'},blick:{f:[.8,0],m:[-.8,0]},g:{f:'huefte'},x:(u,t)=>{f.G.position.set(-1.35,0,.9);m.G.position.set(1.35,0,.9);SA.visible=true;SA.position.set(.05,.1,-1.2);SA.scale.setScalar(.95);SA.rotation.z=.03*sin(t*4)}},
 traum:{c:nah(0,.9,4.4),nur:'m',l:{m:'froh'},x:(u,t)=>{konf(0,t,6);m.G.position.set(0,0,.9);m.hand(0,-.45,1.9,.6);m.hand(1,.45,1.9,.6)}},
 nicht:{c:[40,3.9,8.6,40,3.5,-1],nur:'d',l:{d:'platt'},x:(u,t)=>{F1.visible=true;F1.position.set(40,1.75,mix(-.9,1.2,cl(u/.35)));F1.rotation.x=PI/2;F1.rotation.z=5*u}},
 ist:{c:nah(40,1.2,4.6),nur:'m',l:{m:'wut'},w:.1,x:()=>{F1.visible=true;m.hand(1,.75,2.1,.6);F1.position.set(40.98,2.25,2.0)}},
 zwei:{c:[40,4.0,4.8,40,3.7,-1],nur:'d',l:{d:'skeptisch'},blick:{d:[0,-.6]}},
 guck:{c:nah(40,1.2,3.8),nur:'m',l:{m:'platt'},x:()=>{F1.visible=true;m.hand(1,.75,2.1,.6);F1.position.set(40.98,2.25,2.0)}},
 voll:{c:[39.8,4.2,12.0,39.8,3.5,-1],nur:'md',l:{m:'schreck',d:'froh'},x:(u,t)=>{LAMP.material.color.set(Math.floor(t*5)%2?0xff3a2a:0xffd23f);m.G.position.set(38.75,0,.9);m.hand(0,-.75,2.2,.3);m.hand(1,.75,2.2,.3)}},
 moment:{c:nah(40,1.2,4.6),nur:'p',l:{p:'froh'},g:{p:'winkr'}},
 warte:{c:[39.6,4.3,9.8,39.6,3.3,0],nur:'md',l:{d:'zu',m:'zu'},t:['3 STUNDEN SPÄTER','y',84],tv:.02,x:(u,t)=>{m.G.position.set(39.6,0,1.3);m.haltung('sitz');ZE[0].rotation.z=-3*t;ZE[1].rotation.z=-30*t}},
 oma:{c:[40.05,3.9,10.6,40.05,2.7,0],nur:'mod',l:{o:'froh',m:'platt'},blick:{o:[-.8,.1],m:[.8,0]},x:()=>{o.G.position.set(41.1,0,1.0);m.G.position.set(38.95,0,1.0);o.hand(0,-.75,2.0,.5);F1.visible=true;F1.position.set(40.3,2.35,1.6)}},
 vor:{c:nah(38.9,1.0,4.6),nur:'m',l:{m:'platt'},blick:{m:[.7,0]},g:{m:'winkr'},x:()=>m.G.position.set(38.9,0,1.0)},
 fertig:{c:[39.9,4.2,11.6,39.9,3.5,-1],nur:'md',l:{d:'froh',m:'froh'},x:(u,t)=>{m.G.position.set(38.75,0,.9);m.hand(0,-.75,2.3+.1*sin(t*14),.3);m.hand(1,.75,2.3+.1*cos(t*14),.3);BG.visible=true;BG.position.set(41.15,mix(3.1,2.35,io(cl(u/.9))),-.95)}},
 endl:{c:nah(38.9,1.0,4.4),nur:'m',l:{m:'froh'},x:(u,t)=>{konf(38.9,t,6);m.G.position.set(38.9,.1*abs(sin(t*10)),1.0);m.hand(0,-.75,2.35,.3);m.hand(1,.75,2.35,.3)}},
 weg:{c:[40.6,4.0,11.8,40.6,3.0,0],nur:'mod',l:{m:'froh',o:'skeptisch',d:'skeptisch'},blick:{o:[-.9,.2],d:[-.8,-.2]},x:(u,t)=>{const x=mix(38.9,34.5,cl(u/.8));m.G.position.set(x,0,1.3);m.G.rotation.y=-1.1;m.haltung('geh',t*1.8);o.G.position.set(42.0,0,.9);BG.visible=true;BG.position.set(41.15,2.35,-.95);BG.scale.setScalar(1+.12*abs(sin(t*8)))}},
 kasse:{c:[79.9,4.3,12.4,79.9,3.2,-.5],nur:'mq',l:{q:'platt',m:'froh'},blick:{q:[-.6,.1],m:[.5,.1]},x:()=>{m.G.position.set(78.9,0,1.0);DI.visible=true}},
 such:{c:nah(78.8,1.0,4.8),nur:'m',l:{m:'schreck'},x:(u,t)=>{m.G.position.set(78.8,0,1.0);m.hand(0,-.45+.12*sin(t*16),1.05+.3*sin(t*9),.55);m.hand(1,.45+.12*cos(t*15),1.05+.3*cos(t*10),.55)}},
 danke:{c:[80.1,3.7,10.6,80.1,2.7,0],nur:'mo',l:{o:'froh',m:'schreck'},blick:{m:[.9,.1],o:[-.7,.1]},w:.06,x:(u,t)=>{m.G.position.set(79.0,0,.9);o.G.position.set(81.15,0,1.1);o.hand(0,-.8,2.25+.12*sin(t*11),.45);BG.visible=true;BG.position.set(80.3,3.1+.12*sin(t*11),1.6);BG.rotation.z=.12*sin(t*11)}},
 heim:{c:[0,3.7,10.4,0,2.6,0],nur:'mf',l:{f:'froh',m:'platt'},blick:{f:[.8,0],m:[-.5,-.5]},x:()=>{f.G.position.set(-1.1,0,.7);m.G.position.set(1.1,0,.7)}},
 schuld:{c:nah(0,.9,3.9),nur:'m',l:{m:'platt'},x:()=>m.G.position.set(0,0,.9)},
 folge:{c:[0,3.8,12.2,0,2.6,0],nur:'mfo',l:{f:'froh',m:'platt',o:'froh'},x:fin},ende:{c:[0,3.8,11.8,0,2.6,0],nur:'mfo',l:{f:'froh',m:'platt',o:'froh'},x:fin}
},{jedes:(N,u,t)=>{an(X,N);WG.visible=false;DI.visible=false;[F1,SA,BO,BG].forEach(q=>q.visible=false);BG.scale.setScalar(1);BG.rotation.set(0,0,0);NE.forEach(q=>q.visible=false);vor.forEach(q=>q.visible=false);weg([SK]);LAMP.material.color.set(0xffd23f);F1.rotation.set(0,0,0)},nach:(N,u,t)=>ges([SK],t)});
function fin(u,t){f.G.position.set(-1.5,0,.1);m.G.position.set(0,0,.9);o.G.position.set(1.5,0,.1);m.hand(1,.85,2.0+.12*sin(t*12),.35);o.hand(1,.8,2.25+.1*sin(t*11),.45);BG.visible=true;BG.scale.setScalar(.8);BG.position.set(1.75,3.9+.1*sin(t*11),.6)}
'''
bau('pf',js,{'auf':'klopf','traum':'hell','nicht':'wusch falsch@.35','ist':'bumm','zwei':'tief','voll':'falsch falsch@.5','moment':'leicht','warte':'wusch','oma':'plopp','vor':'leicht','fertig':'ding hell@.3','endl':'hell','weg':'wusch ding@.5','kasse':'ding','such':'falsch@.9','danke':'hell@.1','heim':'klopf','schuld':'bumm','ende':'leicht'},"['schuld','guck']",114,1)
