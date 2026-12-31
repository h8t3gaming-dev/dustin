import {cam,T,cl,io,mix,cv,TM,co,D,A,E,at,s,he,su,kb,zy,flach,schild,boden,nulli,oma,ku,ei,gs,grp,film,kappe} from '../film.js';
const nah=(x,z,d,h=2.05,y=0)=>[x,y+h+.4,z+d,x,y+h,z];const nb=(c,o={})=>new T.MeshBasicMaterial({color:c,...o});const PI=Math.PI;
const m=nulli();s.add(m.G);const o=oma();s.add(o.G);
{const x=-.02;zy(.0,.0,.01,0xffffff,o.K,0,0,0,0).visible=false;const h=co(new T.SphereGeometry(.56,28,16,0,7,0,1.35),0x3f9a5a,o.K,0,.98,-.1,.022);h.scale.set(1,.8,.9);const r=co(new T.TorusGeometry(.55,.1,10,32),0x2f7a46,o.K,0,1.06,-.1,.018);r.rotation.x=PI/2}
/* Eiszapfen, Schnee und Bart bei Schnulli */
const FR=grp(0,0,0,m.K);[].forEach((x,i)=>{const q=co(new T.ConeGeometry(.055,.26+.08*(i%2),8),0xd8f2ff,FR,x,.1-.04*(i%2),.5-.4*x*x,.01);q.rotation.x=PI});ei(.34,.12,.3,0xffffff,FR,0,1.17,0,.016);
const BA=grp(0,-.18,.42,m.K);BA.scale.set(1,.72,1);{const k=co(new T.ConeGeometry(.42,1.7,18),0xf2f2f2,BA,0,-.72,.06,.02);k.rotation.x=PI;k.scale.z=.45;[-.17,.17].forEach(x=>{const e=ei(.22,.08,.1,0xf2f2f2,BA,x,.1,.12,.012);e.rotation.z=x>0?-.25:.25})}
const PERS=h=>{const n=nulli({haut:h,pulli:0x24407a,hose:0x24407a,schuh:0x14161f});[1,2,3].forEach(i=>n.K.children[i].visible=false);kappe(n,0x24407a,0x14161f);ku(.08,0xffd23f,n.K,0,1.18,.55,.01);kb(.13,.42,.04,0xe2483d,n.G,0,1.2,.43,.02,.01);s.add(n.G);return n};
const P=[0xf2c79a,0xf6c6a0,0xe8b48a].map(PERS);const d=P[0];
/* Zug: Seitenansicht, Türen in der Mitte */
const zug=(c,st,w=16)=>{const g=grp();kb(w,3.5,1.6,c,g,0,2.25,0,.22,.034);kb(w+.02,.42,1.64,st,g,0,1.15,0,.04,0);kb(w-.3,.4,1.4,0x3b4358,g,0,.4,0,.05,.024);kb(w-.6,.3,1.3,0x8a93a8,g,0,4.1,0,.08,.024);for(let x=-w/2+1.3;x<w/2-.6;x+=2.05){if(Math.abs(x)<1.5)continue;kb(1.35,1.15,.06,0xbfeaff,g,x,2.75,.81,.08,.02)}
 kb(2.3,2.95,.05,0x23283a,g,0,2.1,.79,.02,.02);g.t=[-1,1].map(q=>{const a=grp(q*.56,2.1,.86,g);kb(1.1,2.85,.08,st,a,0,0,0,.03,.02);kb(.7,1.2,.04,0xbfeaff,a,0,.5,.05,.05,.014);return a});g.auf=k=>g.t.forEach((a,i)=>a.position.x=(i?1:-1)*(.56+.95*k));
 [-1,1].forEach(q=>{const f=grp(q*(w/2),0,0,g);kb(.5,2.9,1.5,c,f,0,1.95,0,.24,.03);kb(.1,1.1,1.1,0x23283a,f,q*.24,2.7,0,.04,.014);ku(.13,0xfff3a0,f,q*.26,1.3,.5,.012)});return g};
const Z1=zug(0xf4f7ff,0x3f86d8),Z2=zug(0xe9edf5,0xe2703d);
/* JAPAN x=0 */
const JA=grp();{const w=new T.Mesh(new T.PlaneGeometry(90,50),nb(0xbfe6f7));w.position.set(0,14,-26);JA.add(w);boden(JA,0xe4e8ee,50,17,5.6);boden(JA,0x9aa3b8,60,20,-13,-.6);const l=flach(50,.35,0xffd23f,JA,0,.02,-1.5);l.rotation.x=-PI/2;
 const f=co(new T.ConeGeometry(9,9,6),0x7f9fd0,JA,1,4.5,-24,.03);const e=co(new T.ConeGeometry(3.4,3.4,6),0xffffff,JA,1,7.4,-23.8,.02);
 [[-3.1,-9,1],[3.3,-10,1.15],[-6,-12,1.3],[6.2,-13,1.3]].forEach(([x,z,k])=>{const g=grp(x,-.5,z,JA);zy(.18,.28,3,0x7a4a3a,g,0,1.5,0,.02);[[0,3.8,1.3],[-1,3.1,.95],[1,3.2,1]].forEach(([a,b,r])=>ku(r,0xffa8c8,g,a,b,0,.026));g.scale.setScalar(k*1.25)})}
const UH=grp(.55,5.0,.4,JA);zy(.05,.05,2,0x5b6684,UH,0,1.4,0,.012);kb(2.0,.8,.25,0x14161f,UH,0,0,0,.06,.024);const UT=['09:44:40','09:44:20'].map(x=>schild(1.8,.62,'#14161f',[[x,150,.72,'#ffe04a']],UH,0,0,.14));
/* BEI UNS x=60 */
const BU=grp(60,0,0);{const w=new T.Mesh(new T.PlaneGeometry(90,50),nb(0x8fa3bd));w.position.set(0,14,-26);BU.add(w);boden(BU,0xf2f6fb,50,9,1.6);boden(BU,0xc2cedd,60,20,-13,-.6);const l=flach(50,.18,0xffffff,BU,0,.02,-1.5);l.rotation.x=-PI/2;
 [[-7,-20,7],[-2.6,-21,9],[2.4,-20,6.5],[6.6,-21,8.5]].forEach(([x,z,h],i)=>{kb(3.8,h,1,i%2?0x74869f:0x7d90aa,BU,x,h/2-.6,z,.02,.03);for(let k=0;k<8;k++)kb(.5,.6,.1,(k+i)%3?0x5a6a84:0xffe08a,BU,x+(k%2?.9:-.9),1.2+Math.floor(k/2)*1.35,z+.5,.02,0)});
 [-2.35,2.35].forEach(x=>zy(.09,.11,6.5,0x5b6684,BU,x,3.25,-1.0,.018));kb(9,.28,2.6,0x5b6684,BU,0,6.6,-.9,.04,.03);kb(9,.22,2.7,0xffffff,BU,0,6.85,-.9,.1,.02);
 }
const AZ=grp(60,5.35,-.3);kb(3.3,1.5,.2,0x1a3a8a,AZ,0,0,0,.05,.026);[-1.2,1.2].forEach(x=>zy(.04,.04,.7,0x5b6684,AZ,x,1.0,0,.01));const AT=[['8:00  IRGENDWOHIN','ca. 90 Min. später'],['8:00  IRGENDWOHIN','Zug fährt durch'],['8:00  IRGENDWOHIN','20 Sek. FRÜHER']].map(([a,b])=>schild(3.15,1.35,'#1a3a8a',[[a,108,.4,'#ffffff'],[b,112,.82,'#ffe04a']],AZ,0,0,.12));
const LA=grp(60,4.3,0);{const k=co(new T.ConeGeometry(.75,1.1,28,1),0xd9dee6,LA,0,0,0,.026);k.rotation.x=-PI/2;const q=zy(.78,.78,.12,0x8a93a8,LA,0,0,.56,.022);q.rotation.x=PI/2;const i=zy(.6,.6,.13,0x3b4358,LA,0,0,.58,0);i.rotation.x=PI/2;zy(.07,.07,3,0x5b6684,LA,0,1.6,-.5,.014)}const laf=gs(LA,0,.02,.66,.85,0x3b4358);
const BK=grp(60,0,0);kb(3.7,.16,.8,0x8a5a36,BK,0,.62,-.05,.03,.022);kb(3.7,.6,.1,0x8a5a36,BK,0,1.15,-.42,.03,.022);[-1.5,1.5].forEach(x=>kb(.14,.6,.6,0x3b4358,BK,x,.3,-.05,.02,.016));
const KF=grp();kb(.9,.75,.35,0x9a5a34,KF,0,.4,0,.05,.022);kb(.32,.1,.1,0x5a3420,KF,0,.83,0,.03,.012);[-.28,.28].forEach(x=>kb(.09,.77,.37,0xd9a05a,KF,x,.4,0,0,0));
const FL=[...Array(46)].map((_,i)=>{const q=new T.Mesh(new T.CircleGeometry(.05+.02*(i%3),10),nb(0xffffff));s.add(q);return q});const schnee=t=>FL.forEach((q,i)=>{const v=(t*.13+i*.618)%1;q.visible=true;q.position.set(60-5+((i*1.37)%10)+.2*Math.sin(t+i),8*(1-v),-2.4-(i%5)*.9)});
const BLU=[...Array(16)].map((_,i)=>{const q=new T.Mesh(new T.CircleGeometry(.08,5),nb(0xffa8c8,{side:2}));s.add(q);return q});const blueten=t=>BLU.forEach((q,i)=>{const v=(t*.16+i*.618)%1;q.visible=true;q.position.set(-4+((i*1.7)%8)+.4*Math.sin(t*1.5+i),7.5*(1-v),-1.7-(i%4)*.6);q.rotation.z=t*2+i});
const STB=[...Array(10)].map(()=>{const q=new T.Mesh(new T.SphereGeometry(.35,12,10),nb(0xffffff,{transparent:true,opacity:.9}));s.add(q);return q});
const S=[[0,'los'],[at(0,.55),'uhr'],[at(1,0)-.05,'japan'],[at(1,.36),'keiner'],[at(1,.68),'zufr'],[at(2,0)-.05,'trotz'],[at(2,.66),'oeff'],[at(3,0)-.05,'verz'],[E[3]+.02,'tief'],[at(4,0)-.08,'uns'],[at(5,0)-.05,'durch'],[at(5,.52),'grund'],[at(6,0)-.05,'oma'],[at(7,0)-.05,'welch'],[at(8,0)-.05,'acht'],[E[8]+.03,'still'],[at(9,0)-.05,'da'],[E[9]+.02,'rausch'],[at(10,0)-.05,'wink'],[E[10]+.04,'schnee'],[at(11,0)-.05,'haelt'],[at(12,0)-.05,'frueh'],[at(12,.6),'tuer'],[E[12]+.03,'ab'],[at(13,0)-.05,'ents'],[at(14,0)-.05,'meiner'],[E[14]+.04,'still2'],[at(15,0)-.05,'folge'],[E[15]+.05,'ende']];
const JP=['los','uhr','japan','keiner','zufr','trotz','oeff','verz','tief'];
const reihe=(b,t,mund=0)=>P.forEach((n,i)=>{const G=n.G;G.visible=true;G.position.set([0,-1.15,1.15][i],0,[1.1,.5,.5][i]);G.rotation.x=b;n.haltung('steh');n.hand(0,-.45,.75,.3);n.hand(1,.45,.75,.3);if(i)n.gesicht({laune:b>.3?'zu':'platt',t:t+i,o:mund,w:.3,lx:0,ly:0})});
const zz=(Z,x,z=-2.7)=>{Z.visible=true;Z.position.set(x,-.3,z)};
const warten=()=>{BK.visible=true;m.haltung('sitz');m.G.position.set(59.1,.0,.1);o.haltung('sitz');o.G.position.set(60.9,.0,.1);KF.visible=true;KF.position.set(61.95,0,.7)};
film(S,{m:{n:m,p:[59.05,0,.9],l:'platt'},o:{n:o,p:[60.95,0,.9],l:'froh'},d:{n:d,p:[0,0,1.1],l:'platt'}},{
 los:{c:[0,3.1,10,0,2.6,0],weg:'mod',t:['WAHRE GESCHICHTE','g',72],tv:-.4,x:(u,t)=>{zz(Z1,-.0+Math.pow(Math.max(0,u-.55),2)*3.6);Z1.auf(cl(1-u/.45));UH.visible=true;UT[1].visible=true;blueten(t)}},
 uhr:{c:[.55,4.9,6.4,.55,4.3,.4],weg:'mod',t:['20 SEKUNDEN ZU FRÜH','r',74],tv:.05,x:(u,t)=>{UH.visible=true;UT[1].visible=true;zz(Z1,2.5+u*7);blueten(t)}},
 japan:{c:[0,3.4,10.6,0,3.1,0],weg:'mod',t:['JAPAN 2017','y',100],tv:0,x:(u,t)=>{blueten(t);zz(Z1,mix(14,20,u))}},
 keiner:{c:[0,3.0,8.6,0,2.3,0],weg:'o',l:{m:'froh',d:'froh'},x:(u,t)=>{zz(Z1,0);Z1.auf(1);m.G.position.set(0,.05,-1.55);m.hand(0,-.8,2.2+.1*Math.sin(t*11),.3);d.G.position.set(1.45,0,.4);blueten(t);FR.visible=BA.visible=false}},
 zufr:{c:nah(0,-1.5,4.2),weg:'od',l:{m:'froh'},x:(u,t)=>{zz(Z1,0);Z1.auf(1);m.G.position.set(0,.05,-1.55);m.hand(1,.7,2.0,.5)}},
 trotz:{c:[0,3.0,8.4,0,2.0,0],weg:'mo',l:{d:'schreck'},x:(u,t)=>{reihe(0,t);blueten(t)}},
 oeff:{c:nah(0,1.1,4.0),weg:'mo',l:{d:'schreck'},t:['ÖFFENTLICH','r',100],tv:.0,x:(u,t)=>{reihe(0,t)}},
 verz:{c:[0,3.0,9.6,0,1.4,0],weg:'mo',l:{d:'zu'},x:(u,t)=>{reihe(.75*io(cl((u-.1)/.5)),t);blueten(t)}},
 tief:{c:[0,3.4,11.6,0,.5,1],weg:'mo',l:{d:'zu'},x:(u,t)=>{reihe(.75+.55*io(cl(u/.4)),t);blueten(t)}},
 uns:{c:[60,3.2,10,60,2.8,0],weg:'d',l:{m:'platt',o:'platt'},x:(u,t)=>{warten();AZ.visible=true;AT[0].visible=true}},
 durch:{c:[60,4.3,5.2,60,3.6,0],weg:'mod',t:['90 MINUTEN','r',110],tv:.7,x:(u,t)=>{LA.visible=true;LA.position.set(60,4.0,.3);laf({laune:'platt',t,o:mund(t),w:.3,lx:0,ly:0})}},
 grund:{c:nah(59.1,.1,3.7),weg:'od',l:{m:'platt'},t:['GRUND: VERSPÄTUNG','r',78],tv:.1,x:()=>{warten()}},
 oma:{c:nah(60.9,.1,4.0),weg:'md',l:{o:'froh'},t:['SEIT 1987','y',104],tv:.9,x:()=>{warten()}},
 welch:{c:nah(59.1,.1,3.6),weg:'od',l:{m:'skeptisch'},blick:{m:[.9,0]},x:()=>{warten()}},
 acht:{c:nah(60.9,.1,3.7),weg:'md',l:{o:'platt'},blick:{o:[-.8,0]},x:()=>{warten()}},
 still:{c:[60,2.9,8.6,60,2.1,0],weg:'d',l:{m:'platt',o:'froh'},blick:{m:[.2,-.2]},punkt:1,x:()=>{warten()}},
 da:{c:[60,3.0,8.8,60,2.3,0],weg:'d',l:{m:'froh',o:'froh'},blick:{m:[-.9,.1],o:[-.9,.1]},g:{m:'hoch',o:'hoch'},w:.08,x:(u,t)=>{m.G.position.y=.25*Math.abs(Math.sin(t*9))}},
 rausch:{c:[60,3.0,10.8,60,2.4,0],weg:'d',l:{m:'schreck',o:'schreck'},g:{m:'winkr',o:'wink'},w:.3,wd:2,x:(u,t)=>{zz(Z2,60-22+u*30);const k=cl(u/.25);m.G.rotation.z=-.2*k;o.G.rotation.z=-.2*k;STB.forEach((q,i)=>{const v=(t*1.9+i*.37)%1;q.visible=true;q.position.set(56.5+7.5*v,.4+(i%4)*.55*v,-1.2+(i%3)*.5);q.scale.setScalar(.4+1.0*v);q.material.opacity=.9*(1-v)})}},
 wink:{c:nah(60,.3,5.0,3.55),weg:'mod',x:(u,t)=>{LA.visible=true;LA.position.set(60,3.55,.3);laf({laune:'froh',t,o:mund(t),w:.3,lx:0,ly:0})}},
 schnee:{c:[60,2.9,8.6,60,2.0,0],weg:'d',l:{m:'platt',o:'platt'},x:()=>{voll(1)}},
 haelt:{c:[60,3.1,9.8,60,2.5,0],weg:'d',l:{m:'schreck',o:'froh'},t:['3 STUNDEN SPÄTER','y',82],tv:.0,x:(u,t)=>{BA.visible=true;zz(Z2,60-13*Math.pow(1-cl(u/1.1),2));Z2.auf(cl((u-1.3)/.4));}},
 frueh:{c:[60,3.4,8.8,60,3.2,0],weg:'mod',x:(u,t)=>{zz(Z2,60);Z2.auf(1);LA.visible=true;LA.position.set(60.0,3.7,.6);laf({laune:'froh',t,o:mund(t),w:.3,lx:0,ly:0})}},
 tuer:{c:[60,3.0,8.2,60,2.4,0],weg:'od',l:{m:'schreck'},t:['20 SEKUNDEN FRÜHER','r',76],tv:.0,x:(u,t)=>{BA.visible=true;zz(Z2,60);Z2.auf(1-cl(u/.7));m.haltung('geh',t*1.6);m.G.position.set(mix(58.4,59.9,cl(u/1.1)),0,-.4);m.hand(1,.9,1.8,.4);m.hand(0,-.7,1.7,.3)}},
 ab:{c:[60,3.0,8.4,60,2.4,0],weg:'od',l:{m:'schreck'},w:.12,x:(u,t)=>{BA.visible=true;zz(Z2,60+Math.pow(u,2.2)*10);Z2.auf(0);m.G.position.set(59.9,0,-.4);m.hand(1,.9,1.8,.4)}},
 ents:{c:nah(59.05,.9,3.9),weg:'od',l:{m:'wut'},x:()=>{BA.visible=true}},
 meiner:{c:nah(60.95,.9,3.8),weg:'md',l:{o:'platt'},x:()=>{KF.visible=true;KF.position.set(61.9,0,.8)}},
 still2:{c:[60,3.0,8.8,60,2.2,0],weg:'d',l:{m:'schreck',o:'platt'},blick:{m:[.9,0]},punkt:1,x:()=>{BA.visible=true;KF.visible=true;KF.position.set(61.95,0,1)}},
 folge:{c:[60,3.1,9.6,60,2.4,0],weg:'d',l:{m:'froh',o:'froh'},g:{m:'wink'},x:schl},ende:{c:[60,3.1,9.5,60,2.4,0],weg:'d',l:{m:'froh',o:'froh'},g:{m:'wink'},x:schl}
},{jedes:(N,u,t)=>{const a=JP.includes(N);JA.visible=a;BU.visible=!a;s.background=new T.Color(a?0xbfe6f7:0x8fa3bd);[Z1,Z2,UH,AZ,LA,BK,KF,FR,BA,...UT,...AT,...FL,...BLU,...STB].forEach(q=>q.visible=false);AZ.position.y=5.35;P.forEach(n=>{n.G.visible=false;n.G.rotation.set(0,0,0)});if(!a){schnee(t);FR.visible=true}}});
function mund(t){const x=D.find(x=>t>=x.a&&t<=x.b);return x?Math.abs(Math.sin(t*15))*.8:0}
function voll(){warten();BA.visible=true}
function schl(u,t){BA.visible=true;KF.visible=true;KF.position.set(61.95,0,1);o.hand(1,.8,2.0+.12*Math.sin(t*11),.35)}
