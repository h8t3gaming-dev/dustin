import {T,cl,io,mix,cv,TM,co,D,A,E,at,s,cam,he,su,kb,zy,flach,schild,boden,cp,start,ROT,GRUEN,GELB,PINK} from '../buehne.js';import {nulli} from '../comic.js';import {kabel} from '../figuren.js';
s.background=new T.Color(0x2a2030);const grp=x=>{const g=new T.Group();g.position.x=x;s.add(g);return g},ku=(r,c,p,x,y,z,th=.018)=>co(new T.SphereGeometry(r,20,16),c,p,x,y,z,th);
const rohr=(p,pts,c,r=.07)=>co(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(q=>new T.Vector3(...q))),60,r,9),c,p,0,0,0,.016);
/* Flur mit Kommode */
const R=grp(0);co(new T.PlaneGeometry(20,14),new T.MeshToonMaterial({map:cv(1024,1024,g=>{g.fillStyle='#8f7fd0';g.fillRect(0,0,1024,1024);g.fillStyle='#9d8edb';for(let i=0;i<12;i++)for(let j=0;j<12;j++){g.save();g.translate(i*86+(j%2)*43,j*86);g.rotate(.785);g.fillRect(-16,-16,32,32);g.restore()}})}),R,0,6,-2.8,0);boden(R,0xc98a55,20,12,2);kb(20,.35,.1,0xffffff,R,0,.18,-2.72,.02,.02);
const KO=new T.Group();s.add(KO);kb(3.3,.16,1.5,0x7a4a2a,KO,0,1.72,-.1,.04,.024);kb(3.1,1.6,.1,0xa8683c,KO,0,.86,-.75,.03,.02);[-1.55,1.55].forEach(x=>kb(.14,1.65,1.35,0xa8683c,KO,x,.86,-.1,.03,.022));
kb(3.0,.62,.12,0xc9824e,KO,0,.38,.6,.04,.022);ku(.08,0xffd23f,KO,0,.38,.7,.014);
const LA=new T.Group();KO.add(LA);kb(2.9,.72,.12,0xc9824e,LA,0,1.2,1.75,.04,.024);ku(.09,0xffd23f,LA,0,1.2,1.86,.014);[-1.4,1.4].forEach(x=>kb(.1,.6,1.3,0xb8743f,LA,x,1.18,1.1,.03,.02));kb(2.8,.08,1.3,0xb8743f,LA,0,.92,1.1,.02,0);
const FA=[0x23283a,0xffffff,0xe2483d,0x3f86d8,0xffd23f,0x4bb06a,0x8b5fb8,0x8f97ab];let sd=3;const z=()=>(sd=(sd*16807)%2147483647)/2147483647;
const haufen=(p,n,w,y,zz,d,r=.05)=>{for(let i=0;i<n;i++){const x=(z()-.5)*w,q=[];for(let j=0;j<7;j++)q.push([x+(z()-.5)*1.5,y+z()*.4,zz+(z()-.5)*d]);rohr(p,q,FA[i%8],r)}};haufen(LA,12,1.4,1.28,1.1,.7,.045);
{const B=new T.Group();B.position.set(-1.05,4.4,-2.7);R.add(B);kb(1.5,1.2,.1,0xffd23f,B,0,0,0,.04,.022);flach(1.25,.95,0x7fd8ff,B,0,0,.06);co(new T.CircleGeometry(.3,24),0xe2483d,B,.2,-.05,.07,0)}
zy(.28,.2,.5,0xff8ab0,KO,-1.2,2.05,-.2,.02);[[-.25,.5],[0,.7],[.25,.45]].forEach(([r,h])=>{const m=co(new T.CapsuleGeometry(.09,h,4,10),0x3a9157,KO,-1.2+r,2.3+h/2,-.2,.016);m.rotation.z=-r*1.6});
/* In der Schublade */
const C=grp(40);co(new T.PlaneGeometry(12,10),new T.MeshToonMaterial({map:cv(1024,1024,g=>{g.fillStyle='#8a5a38';g.fillRect(0,0,1024,1024);g.strokeStyle='#7a4d2e';g.lineWidth=9;for(let i=0;i<14;i++){g.beginPath();g.moveTo(0,i*80);g.bezierCurveTo(300,i*80+36,700,i*80-36,1024,i*80);g.stroke()}})}),C,0,3.8,-2.2,0);boden(C,0xb07a4c,12,16,5);[-4.2,4.2].forEach(x=>kb(.3,9,4.5,0x6e4529,C,x,4,-.2,.03,.024));haufen(C,16,6.5,.12,-1.35,.9,.085);haufen(C,5,8,1.0,-1.75,.3,.085);
const BL=(x,y,c,r=0)=>{const g=new T.Group();g.position.set(x,y,-1.5);g.rotation.z=r;C.add(g);kb(.9,1.1,.6,c,g,0,0,0,.08,.02);[-.2,.2].forEach(q=>zy(.05,.05,.35,0xc9d3e6,g,q,.7,0,.012));return g};BL(-2.9,.9,0x23283a,.25);BL(2.9,.85,0x5a6378,-.3);
/* Mülleimer */
const Q=grp(80);co(new T.PlaneGeometry(16,12),0x6fb7a0,Q,0,5,-2,0);boden(Q,0xd8dfea,16,12,2);[-4,-2,0,2,4].forEach(x=>kb(.06,12,.02,0x5fa68f,Q,x,5,-1.97,.01,0));
{co(new T.CylinderGeometry(1.0,.8,1.5,36,1,true),TM(0x5a6378,{side:2}),Q,0,.76,0,.026);co(new T.TorusGeometry(1.0,.07,10,40),0x8f97ab,Q,0,1.5,0,.018).rotation.x=1.571;const m=zy(.78,.78,.03,0x23283a,Q,0,.2,0,0);schild(.9,.42,'#7be08f',[['MÜLL',120,.72]],Q,0,.75,.97)}
/* Gerät: alte Kamera mit seltsamer Buchse */
const GE=new T.Group();s.add(GE);kb(1.5,1.0,.6,0x23283a,GE,0,0,0,.1,.024);kb(.5,.2,.4,0x23283a,GE,-.3,.58,0,.05,.018);{const l=zy(.36,.36,.3,0x8f97ab,GE,-.22,0,.38,.02);l.rotation.x=1.571;const l2=zy(.25,.25,.04,0x7fd8ff,GE,-.22,0,.55,.012);l2.rotation.x=1.571;const b=zy(.17,.17,.03,0xffd23f,GE,.48,-.1,.31,.014);b.rotation.x=1.571;[[-.07,.05],[.07,.03],[0,-.07]].forEach(([x,y])=>{const q=new T.Mesh(new T.CircleGeometry(.03,10),new T.MeshBasicMaterial({color:0x0d1017}));q.position.set(.48+x,-.1+y,.335);GE.add(q)});ku(.06,0xe2483d,GE,.52,.52,0,.012)}
/* Zehnerpack */
const PK=new T.Group();s.add(PK);kb(2.1,1.5,.5,0xffd23f,PK,0,0,0,.05,.026);schild(1.95,1.35,'#ffd23f',[['10er-PACK',150,.42,'#e2483d'],['1 brauchst du',72,.66],['9 hebst du auf',72,.84]],PK,0,0,.26);
/* Figuren */
const neu=kabel({farbe:0xffd23f,schnur:0xd98a1f}),alt=kabel({farbe:0xd8cba8,schnur:0x9a8c68,typ:'druck',staub:true}),gi=kabel({farbe:0xff8ab0,schnur:0xc94f7c,typ:'gisela'}),ur=kabel({farbe:0x5a3a2a,schnur:0x3a2a22,typ:'alt',staub:true}),n=nulli(),ki=[0,1,2,3,4,5,6,7,8].map(i=>kabel({farbe:0x8fd65a,schnur:0x4b9a3a,typ:'neu'})),fig=[neu,alt,gi,ur,...ki],alle=[...fig,n];s.add(...alle.map(x=>x.G));
const S=[[0,'noch'],[at(0,.55),'rein'],[E[0]+.05,'fall'],[at(1,0)-.05,'will'],[at(1,.72),'jahr'],[at(2,0)-.05,'und'],[at(3,0)-.05,'drucker'],[at(3,.55),'tot'],[at(4,0)-.05,'wozu'],[at(5,0)-.05,'gisela'],[at(5,.42),'niemand'],[at(6,0)-.05,'unten'],[at(7,0)-.05,'ur'],[at(7,.5),'kommode'],[at(8,0)-.05,'warum'],[at(9,0)-.05,'weil'],[at(9,.55),'spaeter'],[at(10,0)-.05,'mist'],[at(11,0)-.05,'nimm'],[at(12,0)-.05,'dich'],[at(12,.62),'weg'],[E[12]+.3,'morgen'],[at(13,.4),'stecker'],[at(14,0)-.05,'war'],[E[14]+.1,'stille'],[at(15,0)-.05,'kaufe'],[at(15,.5),'pack'],[at(16,0)-.05,'neun'],[at(17,0)-.05,'kinder'],[at(17,.5),'rutscht'],[at(18,0)-.05,'folge'],[at(18,.6),'braucht'],[at(19,0)-.08,'ende']];
start(S,(N,u,t,{o,w})=>{const d=D.findIndex(x=>t>=x.a-.03&&t<=x.b+.06),v=(...i)=>i.includes(d)?o:0,L=(l,x={})=>({laune:l,t,o:0,w,...x});
 let a=L('froh',{o:v(0,10,12,13,15,16,18)}),b=L('froh',{o:v(5,11),t:t+.7}),p=L('skeptisch',{o:v(2,4,6,8),t:t+1.1}),q=L('platt',{o:v(1,3,7,9,14,17,19),t:t+.3}),r=L('zu',{}),c=L('froh',{t:t+2});
 alle.forEach(x=>{x.G.visible=false;x.G.rotation.set(0,0,0);x.G.scale.setScalar(1);x.K.rotation.set(0,0,.03*Math.sin(t*2.3));x.haltung('steh')});n.hand(0,-.62,.95,.15);n.hand(1,.62,.95,.15);fig.forEach(x=>{x.hand(0,-.95,.85,.25);x.hand(1,.95,.85,.25)});GE.visible=PK.visible=false;LA.position.z=0;KO.visible=true;
 su.intensity=1.9;he.intensity=1.6;su.color.setHex(0xfff6e6);
 const zeig=(x,X,Y,Z,r=0)=>{x.G.visible=true;x.G.position.set(X,Y,Z);x.G.rotation.y=r},dunkel=()=>{su.intensity=1.45;he.intensity=1.25;su.color.setHex(0xffe2c0)},
 steh=()=>{zeig(n,0,.75,-1.2)},ein=(x,X,z=6.2)=>{dunkel();zeig(x,X,0,.2);cp(X,1.75,z-.25*u,X,1.25,0)},zwei=(z=9.6,X=40)=>{dunkel();cp(X,2.2,z-.3*u,X,1.45,0)};
 if(N=='noch'){steh();zeig(neu,.72,2.0,.1);neu.G.scale.setScalar(.55);n.hand(1,.72,1.35,1.2);n.hand(0,-.7,1.35,.6);a.lx=.5;p.laune='froh';cp(.1,3.4,7.6-.4*u,.1,2.2,0)}
 else if(N=='rein'){steh();const k=io(u/.5);zeig(neu,mix(.72,.1,k),mix(2.0,1.15,k),mix(.1,1.15,k));neu.G.scale.setScalar(.55);n.hand(1,.6,1.35,1.3);p.laune='schreck';cp(.1,3.7,7.4-.3*u,.1,1.85,.3)}
 else if(N=='fall'){dunkel();const k=cl(u/.25);zeig(neu,40.95,mix(5,0,k*k),.3);neu.G.rotation.z=.4*(1-k);p.laune='schreck';zeig(alt,39.0,0,.1);cp(40,2.2,9.6,40,1.45,0)}
 else if(N=='will'){dunkel();zeig(alt,39.0,0,.1,.15);zeig(neu,40.95,0,.3,-.1);q.lx=.7;p.lx=-.7;p.laune='schreck';alt.hand(1,.95,1.6+.1*Math.sin(t*8),.4);zwei()}
 else if(N=='jahr'){ein(alt,39,5.4);q.laune='platt'}
 else if(N=='und'){ein(neu,40.95);p.lx=-.5}
 else if(N=='drucker'){ein(alt,39,6.4);alt.hand(0,-.95,1.5,.35)}
 else if(N=='tot'){ein(alt,39,4.9);q.ly=-.5}
 else if(N=='wozu'){dunkel();zeig(neu,39.1,0,.2,.15);zeig(gi,41.0,0,.1,-.1);p.lx=.8;neu.hand(1,.95,1.45,.4,-.6,1);b.lx=-.5;zwei(9.6,40.05)}
 else if(N=='gisela'){ein(gi,41,6.2);gi.hand(0,-.95,1.7+.12*Math.sin(t*14),.35)}
 else if(N=='niemand'){ein(gi,41,5.4);b.laune='platt';gi.hand(0,-1.0,1.35,.35);gi.hand(1,1.0,1.35,.35)}
 else if(N=='unten'){ein(neu,39.1);p.laune='schreck';p.lx=.8;p.ly=-.7;neu.hand(1,1.0,1.0,.45,-1.3,1)}
 else if(N=='ur'){ein(ur,40,6.0-.4*u);su.intensity=.95;he.intensity=.95}
 else if(N=='kommode'){dunkel();zeig(alt,38.7,0,0,.2);zeig(ur,40.1,-.1,.7);zeig(neu,41.5,0,0,-.2);q.lx=.6;p.lx=-.8;p.laune='schreck';ur.G.scale.setScalar(.85);r.laune=u>.7?'platt':'zu';cp(40.1,2.4,11-.3*u,40.1,1.5,0)}
 else if(N=='warum'){ein(neu,40.95,5.8);neu.hand(0,-.95,1.4,.35);neu.hand(1,.95,1.4,.35)}
 else if(N=='weil'){dunkel();zeig(alt,39.0,0,.1,.15);zeig(neu,40.95,0,.3,-.1);q.lx=.7;p.lx=-.7;alt.hand(1,.95,1.6,.4,0,1);zwei()}
 else if(N=='spaeter'){ein(alt,39,5.0)}
 else if(N=='mist'){steh();a.laune='wut';n.hand(0,-.85,1.9,.4);n.hand(1,.85,1.9,.4);cp(0,3.4,7.6-.3*u,0,2.25,0)}
 else if(N=='nimm'){dunkel();zeig(gi,40,.25*Math.abs(Math.sin(t*9)),.3);gi.hand(0,-.9,2.1+.15*Math.sin(t*15),.3);gi.hand(1,.9,2.1-.15*Math.sin(t*15),.3);cp(40,2.1,7.0-.3*u,40,1.6,0)}
 else if(N=='dich'){steh();zeig(gi,.85,1.95,.1);gi.G.scale.setScalar(.6);n.hand(1,.8,1.35,1.2);a.laune='skeptisch';a.lx=.7;b.laune='froh';b.lx=-.5;cp(.15,3.4,7.4-.3*u,.15,2.2,0)}
 else if(N=='weg'){const k=cl(u/.45);zeig(gi,mix(82.2,80,k),mix(3.6,.55,k*k)+1.4*Math.sin(k*3.14),mix(.6,0,k));gi.G.scale.setScalar(.72);gi.G.rotation.z=(1-k)*3;gi.hand(0,-.9,2.0,.2);gi.hand(1,.9,2.0,.2);b.laune=k<1?'schreck':'froh';cp(80,2.6,7.6-.2*u,80,1.1,0)}
 else if(N=='morgen'||N=='stecker'){steh();GE.visible=true;GE.position.set(.0,2.15,.95);GE.rotation.y=.0;n.hand(0,-.85,1.4,2.0);n.hand(1,.85,1.4,2.0);a.laune='skeptisch';a.ly=-.6;if(N=='morgen')cp(0,3.5,7.8-.3*u,0,2.25,0);else cp(.15,2.9,5.6-.3*u,.15,1.95,.9)}
 else if(N=='war'){ein(alt,39,5.0);q.laune='platt'}
 else if(N=='stille'){steh();a.laune='schreck';a.lx=.9*Math.sign(Math.sin(t*9));cp(0,3.3,4.9,0,2.35,-1)}
 else if(N=='kaufe'){steh();a.laune='platt';n.hand(1,.8,1.9,.4,0,1);cp(0,3.4,7.0-.3*u,0,2.25,0)}
 else if(N=='pack'){steh();PK.visible=true;PK.position.set(0,2.32,.9);n.hand(0,-1.08,1.55,2.2);n.hand(1,1.08,1.55,2.2);a.laune='schreck';a.ly=-.6;cp(0,3.4,7.8-.4*u,0,2.2,0)}
 else if(N=='neun'){steh();a.laune='froh';ki.forEach((x,i)=>{const k=cl(u/.35-i*.33);if(k<1)zeig(x,mix(.8,0,k),mix(3.6,1.0,k*k),1.15);x.G.scale.setScalar(.42);x.G.rotation.z=2*(1-k)});c.laune='schreck';n.hand(1,.75,2.0,1.6);cp(.1,3.7,7.8-.3*u,.1,1.95,.3)}
 else if(N=='kinder'||N=='rutscht'||N=='ende'){dunkel();ki.forEach((x,i)=>{const re=i<4;zeig(x,40+(re?(i-1.5)*1.25:(i-6)*1.15),re?1.05+.05*Math.abs(Math.sin(t*6+i)):.05*Math.abs(Math.sin(t*6+i)),re?-1.0:.1+(i%2)*.1);x.G.scale.setScalar(re?.78:.72)});c.laune='froh';if(N!='ende'){zeig(alt,38.95,0,1.3,.2);zeig(neu,41.05,0,1.3,-.2);q.lx=.6;p.lx=N=='kinder'?-.6:.2;p.laune='schreck';alt.hand(1,.95,1.6+.1*Math.sin(t*8),.4);cp(40,3.1,N=='kinder'?11.2-.3*u:9.9-.2*u,40,1.7,0)}else{zeig(alt,40,0,1.6);cp(40,2.4,8.0-.3*u,40,1.6,.5)}}
 else if(N=='folge'||N=='braucht'){steh();n.hand(0,-.9,2.0+.1*Math.sin(t*12),.5);if(N=='braucht'){zeig(alt,.72,1.95,.1);alt.G.scale.setScalar(.55);n.hand(1,.72,1.35,1.2);q.o=0;a.lx=.4}cp(.1,3.4,7.6-.2*u,.1,2.2,0)}
 n.gesicht(a);gi.gesicht(b);neu.gesicht(p);alt.gesicht(q);ur.gesicht(r);ki.forEach((x,i)=>x.gesicht({...c,t:t+i*.4}));
},(N,u,K)=>{const f=u-.08;if(N=='jahr')K(400,150,'2009',f,-3,GELB+'font-size:96px');if(N=='tot')K(240,150,'Drucker: † 2011',f,-3,ROT);if(N=='gisela')K(400,150,'Gisela',f,-3,GELB);if(N=='niemand')K(400,150,'???',f,3,ROT+'font-size:110px');if(N=='kommode')K(260,150,'War schon hier',f,-3,GELB);if(N=='morgen')K(210,150,'Am nächsten Tag',f,-3,GELB);if(N=='stille')K(270,150,'Ruhe in Frieden',f,-3,'');if(N=='pack')K(330,150,'Super-Deal!',f,-3,GRUEN);if(['folge','braucht','ende'].includes(N))K(180,150,'❤ Like + Folgen',N=='folge'?f:1,-3,PINK)});
