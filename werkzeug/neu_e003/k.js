import {T,cl,io,mix,cv,TM,co,D,A,E,at,s,cam,he,su,kb,zy,flach,schild,boden,cp,start,ROT,GRUEN,GELB,PINK} from '../buehne.js';import {gesichtsteile} from '../comic.js';import {socke} from '../figuren.js';
s.background=new T.Color(0x7cc4b6);
const grp=x=>{const g=new T.Group();g.position.x=x;s.add(g);return g};
const kach=(a,b,n=8)=>cv(1024,1024,g=>{g.fillStyle=a;g.fillRect(0,0,1024,1024);g.strokeStyle=b;g.lineWidth=10;for(let i=0;i<=n;i++){const q=i*1024/n;g.beginPath();g.moveTo(q,0);g.lineTo(q,1024);g.moveTo(0,q);g.lineTo(1024,q);g.stroke()}});
/* Waschküche */
const R=grp(0);{const t=cv(1024,1024,g=>{for(let i=0;i<16;i++)for(let j=0;j<16;j++){g.fillStyle=(i+j)%2?'#f3ead8':'#e08a4a';g.fillRect(i*64,j*64,64,64)}});const b=co(new T.PlaneGeometry(16,16),new T.MeshToonMaterial({map:t}),R,0,0,3,0);b.rotation.x=-Math.PI/2}
co(new T.PlaneGeometry(16,16),new T.MeshToonMaterial({map:kach('#79c2b4','#a5ddd2',14)}),R,0,6,-2.2,0);
kb(3.0,.13,.7,0x9a6238,R,-1.5,3.75,-1.9,.03);[[-2.4,0xe2483d,.75],[-1.75,0xffd23f,.95],[-1.05,0x8b5fb8,.65]].forEach(([x,c,h],i)=>{kb(.46,h,.36,c,R,x,3.82+h/2,-1.85,.05);kb(.3,.16,.2,0xffffff,R,x,3.86+h,-1.85,.03,.014);schild(.34,.2,'#ffffff',[[['60°','BIO?','WEG'][i],56,.75]],R,x,3.82+h*.45,-1.66)});
/* Leine mit einzelnen Socken */
co(new T.TubeGeometry(new T.CatmullRomCurve3([[-4,5.95,-1.7],[0,5.6,-1.7],[4,5.95,-1.7]].map(p=>new T.Vector3(...p))),20,.025,8),0xffffff,R,0,0,0,.01);
const sockForm=()=>{const h=new T.Shape();h.moveTo(-.16,0);h.lineTo(.16,0);h.lineTo(.16,-.5);h.quadraticCurveTo(.55,-.5,.55,-.68);h.quadraticCurveTo(.55,-.84,.38,-.84);h.lineTo(-.02,-.84);h.quadraticCurveTo(-.18,-.8,-.16,-.55);return h};const flso=(p,x,y,z,c,b,q=1)=>{const G=new T.Group();G.position.set(x,y,z);G.scale.setScalar(q);p.add(G);co(new T.ExtrudeGeometry(sockForm(),{depth:.08,bevelEnabled:false}),c,G,0,0,0,.018);kb(.36,.16,.13,b,G,0,-.06,.04,.03,.014);return G};
[[-1.9,0xe2483d,0xffffff],[-.7,0x3fa66b,0xffd23f],[.55,0x8b5fb8,0xff7fa8],[1.8,0xf0b83c,0x3f86d8]].forEach(([x,c,b])=>flso(R,x,5.66+.03*Math.abs(x),-1.65,c,b,1.05));
/* Korb */
const KO=new T.Group();KO.position.set(-2.6,0,-1);R.add(KO);zy(.75,.6,1.0,0xe8c98a,KO,0,.5,0,.026);[.25,.55].forEach(y=>{const m=co(new T.TorusGeometry(.66+y*.07,.035,8,30),0xb58a4a,KO,0,y,0,.01);m.rotation.x=1.57});[[-.25,0xe2483d],[.2,0x5b8fd8],[0,0xffffff]].forEach(([x,c],i)=>co(new T.SphereGeometry(.38,16,12),c,KO,x,1.05+.08*i,.1*i,.02));
/* Waschmaschine */
const W=new T.Group();W.position.set(.85,0,-.5);R.add(W);const WB=new T.Group();W.add(WB);kb(2.5,3.0,1.9,0xf4f6fb,WB,0,1.6,0,.14,.034);kb(2.5,.5,.1,0xd5dae8,WB,0,2.78,.93,.04,.016);kb(.75,.3,.08,0xffffff,WB,-.72,2.78,.98,.03,.014);const KN=zy(.17,.17,.12,0xe2483d,WB,.85,2.78,1.0,.016);KN.rotation.x=Math.PI/2;const AN=schild(.55,.26,'#0f1a14',[['0:42',72,.76,'#5dff9a']],WB,.25,2.78,.99);[-.95,.95].forEach(x=>zy(.13,.16,.14,0x2c3040,WB,x,.06,.6));
{const r=co(new T.TorusGeometry(.93,.13,16,48),0xb9c1d6,WB,0,1.55,.98,.026);const g=new T.Mesh(new T.CircleGeometry(.88,48),new T.MeshBasicMaterial({color:0x22304e}));g.position.set(0,1.55,.99);WB.add(g);kb(.16,.34,.14,0x8f99b5,WB,.98,1.55,1.05,.04,.014)}
const bl=[...Array(7)].map((_,i)=>{const m=new T.Mesh(new T.CircleGeometry(.09+.03*(i%3),18),new T.MeshBasicMaterial({color:0x9fd8ff,transparent:true,opacity:.75}));WB.add(m);return m});
const WF=new T.Group();WF.position.set(0,.93,1.03);WF.scale.setScalar(1.35);WB.add(WF);const wg=gesichtsteile(WF,(x,y,o=0)=>o,0x22304e);WF.children.filter(c=>c.isGroup).forEach(c=>c.rotation.set(0,0,0));
kb(.62,.36,.08,0xd5dae8,WB,.8,.36,.95,.03,.014);const ZI=kb(.2,.2,.1,0xffd23f,WB,.72,.2,1.02,.03,.012);kb(.2,.08,.11,0x3f86d8,WB,.72,.2,1.025,.02,0);
/* Socken */
const so=socke({}),te=socke({farbe:0xf1efe6,akzent:0xe2483d,arm:0xb9b4a4,loch:true,schuh:0x5a6078});s.add(so.G,te.G);
{const g=new T.CylinderGeometry(.475,.475,.09,36,1,true);g.scale(1,1,.86);co(g,0x3f5fa8,te.K,0,-.04,0,0)}for(let i=0;i<7;i++){const h=new T.Mesh(new T.PlaneGeometry(.015,.1),new T.MeshBasicMaterial({color:0x6b6558}));h.position.set(-.21+i*.07,.1+.012*(i%2),.39);te.K.add(h)}
/* Flusensieb groß */
const FS=grp(40);co(new T.PlaneGeometry(14,14),0xf4f6fb,FS,0,3,-1.2,0);kb(4.0,2.7,.3,0xc3cade,FS,0,2.5,-1.0,.1,.03);kb(3.5,2.2,.3,0x222738,FS,0,2.5,-.88,.1,0);for(let i=0;i<7;i++)kb(.07,2.1,.07,0x6a7694,FS,-1.5+i*.5,2.5,-.68,.02,.008);
const fl=[...Array(15)].map((_,i)=>co(new T.SphereGeometry(.3+.1*(i%3),14,10),i%2?0xb9b7c4:0x9d9aac,FS,-1.2+.6*(i%5)+.1*(i%2),1.75+.35*Math.floor(i/5),-.5+.05*(i%3),.016));
const BU=new T.Group();BU.position.set(.05,2.75,.2);FS.add(BU);for(let i=0;i<3;i++){const g=new T.TorusGeometry(.62,.13,12,40);g.rotateX(Math.PI/2);g.scale(1,1.1,.8);co(g,i%2?0x3f86d8:0xffd23f,BU,0,i*.19,0,.024)}for(let i=0;i<6;i++){const m=co(new T.CapsuleGeometry(.03,.3,4,6),i%2?0x3f86d8:0xffd23f,BU,-.5+i*.2,-.3,.3,.01);m.rotation.z=.5*Math.sin(i*2)}
/* Galerie */
const GA=grp(70);co(new T.PlaneGeometry(14,16),0x6b2f45,GA,0,3,-1.2,0);const gf=[[0xe2483d,0xffffff],[0x3fa66b,0xffd23f],[0xf0b83c,0x8b5fb8],[0xff7fa8,0x3f86d8],[0x8b5fb8,0xffffff],[0x2c3040,0xe2483d],[0xf1efe6,0x3fa66b],[0x5bb8f0,0xf0b83c],[0x3f86d8,0xffd23f]];const letz=[];
gf.forEach(([c,b],i)=>{const x=-1.25+1.25*(i%3),y=4.9-1.55*Math.floor(i/3);kb(1.08,1.36,.1,0xd9a441,GA,x,y,-1.05,.03,.02);flach(.9,1.18,0xfff6e0,GA,x,y,-.98);const f=flso(GA,x-.14,y+.42,-.95,c,b,.88);if(i==8)letz.push(f);schild(.44,.17,'#0d1017',[[i<8?''+(2015+i):'heute',50,.78,'#ffd23f']],GA,x,y-.57,-.8)});const RE=schild(.8,.42,'#ffffff',[['Platz',72,.42],['frei',72,.86]],GA,1.25,1.88,-.9);
/* Nachschub */
const NA=grp(100);co(new T.PlaneGeometry(14,14),0xffd23f,NA,0,3,-1.4,0);const PA=new T.Group();PA.position.set(0,2.5,0);NA.add(PA);kb(2.9,2.6,.7,0xe2483d,PA,0,0,0,.08,.034);schild(2.5,.62,'#ffffff',[['SOCKEN',190,.76]],PA,0,.8,.37);schild(1.5,.44,'#ffd23f',[['10 Paar',130,.76]],PA,0,-.98,.37);[-.85,-.05,.75].forEach((x,i)=>flso(PA,x-.1,.36,.4,[0x3f86d8,0xf1efe6,0x3fa66b][i],[0xffd23f,0xe2483d,0xffffff][i],1.05));
/* Putzlappen */
const PL=grp(130);co(new T.PlaneGeometry(14,14),0x5f7a9a,PL,0,3,-1.6,0);boden(PL,0x8a9ab5,14,8,1);zy(1.25,.95,1.7,0x3f86d8,PL,0,.86,0,.034);const la=new T.Group();la.position.set(0,1.55,1.05);PL.add(la);{const h=new T.Shape();h.moveTo(-.95,.35);h.lineTo(.95,.35);h.lineTo(1.0,-1.1);h.lineTo(.6,-.9);h.lineTo(.3,-1.2);h.lineTo(-.1,-.95);h.lineTo(-.5,-1.2);h.lineTo(-.98,-1.0);h.lineTo(-.95,.35);co(new T.ExtrudeGeometry(h,{depth:.1,bevelEnabled:false}),0xb0a890,la,0,0,.1,.028);[[-.6,-.6,.16],[.62,.0,.12],[.5,-.7,.1]].forEach(([x,y,q])=>{const m=new T.Mesh(new T.CircleGeometry(q,18),new T.MeshBasicMaterial({color:0x7d755f}));m.position.set(x,y,.21);la.add(m)})}const lf=new T.Group();lf.position.set(0,-.72,.23);la.add(lf);const lg=gesichtsteile(lf,(x,y,o=0)=>o,0xb0a890);lf.children.filter(c=>c.isGroup).forEach(c=>c.rotation.set(0,0,0));
/* Foto */
const FO=grp(160);co(new T.PlaneGeometry(14,14),0xff9ab5,FO,0,3,-2,0);kb(3.5,4.0,.12,0xffffff,FO,0,2.7,-1.6,.05,.03);flach(3.1,3.0,0x9fdcff,FO,0,2.95,-1.5);const he1=new T.Shape();he1.moveTo(0,-.4);he1.bezierCurveTo(-.9,.2,-.45,.75,0,.32);he1.bezierCurveTo(.45,.75,.9,.2,0,-.4);co(new T.ExtrudeGeometry(he1,{depth:.08,bevelEnabled:false}),0xff3d5e,FO,0,4.05,-1.35,.022);const s1=socke({}),s2=socke({});FO.add(s1.G,s2.G);s1.G.scale.setScalar(.92);s2.G.scale.set(-.92,.92,.92);s1.G.position.set(.62,1.45,-1.1);s2.G.position.set(-.62,1.45,-1.1);
const S=[[0,'total'],[at(0,.5),'frage'],[at(1,0)-.05,'was'],[at(2,0)-.05,'linke'],[at(2,.42),'foto'],[at(2,.75),'rein'],[at(3,0)-.05,'kenn'],[at(4,0)-.05,'zweit'],[at(5,0)-.05,'alle'],[at(6,0)-.05,'da'],[at(6,.45),'sieb'],[at(7,0)-.05,'deko'],[at(8,0)-.05,'bund'],[at(9,0)-.08,'war'],[E[9]+.06,'schock'],[at(10,0)-.05,'lange'],[at(11,0)-.05,'elf'],[at(11,.42),'gal'],[at(12,0)-.05,'merkt'],[at(13,0)-.05,'doch'],[at(13,.22),'neu'],[at(13,.6),'liefer'],[at(14,0)-.05,'mir'],[at(15,0)-.05,'lappen'],[at(15,.4),'jemand'],[E[15]+.05,'auftritt'],[at(16,0)-.05,'tennis'],[E[16]+.03,'blick'],[at(17,0)-.05,'nehme'],[E[17]+.05,'aua'],[at(18,0)-.05,'folge'],[at(18,.55),'platz'],[E[18]+.05,'ende']];
start(S,(N,u,t,{o,w})=>{const d=D.findIndex(x=>t>=x.a-.03&&t<=x.b+.06),sp=d>=0?D[d].sp:'',of=sp=='f'?o:0,ow=sp=='k'?o:0,om=N=='tennis'?o:0;
 const a={laune:'platt',t,o:of,w},b={laune:'platt',t:t+1,o:ow,w},c={laune:'froh',t:t+.4,o:om,w};
 so.G.visible=true;te.G.visible=false;so.haltung('steh');te.haltung('steh');so.G.position.set(-1.35,0,.75);so.G.rotation.set(0,.15,0);so.K.rotation.set(0,0,.035*Math.sin(t*3));so.hand(0,-.75,.5,.25);so.hand(1,.72,.62,.42);te.hand(0,-.75,.5,.25);te.hand(1,.72,.62,.42);
 const v=N=='ende'?0:.012;WB.position.x=v*Math.sin(t*46);WB.rotation.z=.006*Math.sin(t*39);KN.rotation.y=t*.6;bl.forEach((m,i)=>{const q=t*1.3+i*.9;m.position.set(.68*Math.cos(q),1.55+.68*Math.sin(q),1.0)});
 const sn=(k=0)=>cp(-1.2,1.6,4.8-.25*u-k,-1.2,1.05,.75),wn=(k=0)=>cp(.85,1.75,5.7-.25*u-k,.85,1.45,.5),alle=(z=0)=>cp(-.1,2.9,10.2-.35*u-z,-.1,2.35,0,42);
 if(N=='total'){a.lx=.6;so.hand(1,.8,1.25+.07*Math.sin(t*14),.4,-.2);b.ly=-.5;b.lx=-.7;alle()}
 else if(N=='frage'){a.laune='skeptisch';a.lx=.5;so.hand(0,-.35,.35,.5,-.4);so.hand(1,.3,.35,.5,.4);sn()}
 else if(N=='was'){b.lx=-.6;wn()}
 else if(N=='linke'){a.laune='froh';so.hand(1,.75,1.15,.4,-.2,1);sn()}
 else if(N=='foto'){s1.haltung('steh');s2.haltung('steh');s1.hand(0,-.62,.35,.35);s2.hand(0,-.62,.35,.35);s1.gesicht({laune:'froh',t:.5,lx:-.6});s2.gesicht({laune:'froh',t:.5,lx:-.6});cp(160,2.9,6.6-.3*u,160,2.6,-1.4)}
 else if(N=='rein'){a.laune='platt';so.hand(1,.85,.95,.4,-.9,1);a.lx=.8;sn(.2)}
 else if(N=='kenn'){b.lx=.9;b.ly=.3;wn(.3)}
 else if(N=='zweit'){a.laune='wut';so.hand(0,-.7,1.25+.06*Math.sin(t*22),.4,.2);so.hand(1,.75,1.25+.06*Math.cos(t*22),.4,-.2);sn(.2)}
 else if(N=='alle'){b.laune='zu';b.t=.5;wn(.5)}
 else if(N=='da'){a.laune='skeptisch';a.lx=.8;a.ly=-.4;so.hand(1,.95,.55,.5,-1.5,1);sn()}
 else if(N=='sieb'){cp(1.45,.8,3.9-.35*u,1.5,.1,.4)}
 else if(N=='deko'){b.laune='froh';b.lx=.8*Math.sin(u*7);wn(.2)}
 else if(N=='bund'){cp(40,2.7,6.4-.5*u,40,2.45,-.5)}
 else if(N=='war'){b.laune='platt';wn(1.5)}
 else if(N=='schock'){a.laune='schreck';a.t=.5;so.hand(0,-.42,.75,.5,-.3);so.hand(1,.42,.75,.5,.3);sn(.7)}
 else if(N=='lange'){a.laune='skeptisch';a.lx=.6;sn(.1)}
 else if(N=='elf'){b.laune='platt';b.ly=.4;b.lx=.4;wn(.1)}
 else if(N=='gal'){letz[0].visible=true;RE.visible=false;cp(70,3.2,9.4-.5*u,70,2.75,-1)}
 else if(N=='merkt'){a.laune='schreck';a.lx=.6;so.hand(1,.75,1.1,.4,-.2);sn(.1)}
 else if(N=='doch'){b.laune='froh';wn()}
 else if(N=='neu'){PA.position.y=2.5+4*(1-io(u/.18))+.05*Math.sin(t*4);PA.rotation.z=.05*Math.sin(t*3);cp(100,2.4,8.4-.3*u,100,1.95,0)}
 else if(N=='liefer'){b.laune='froh';b.lx=-.4;wn(.6)}
 else if(N=='mir'){a.laune='platt';a.lx=.5;a.ly=.5;so.K.rotation.x=.08;so.hand(0,-.4,.3,.5);so.hand(1,.4,.3,.5);sn(.2)}
 else if(N=='lappen'){cp(130,1.9,8.4-.3*u,130,.75,0)}
 else if(N=='jemand'){b.laune='froh';b.lx=-.9;wn(.3)}
 else if(['auftritt','tennis','blick','nehme','aua','folge'].includes(N)){te.G.visible=true;te.G.rotation.y=.25;so.G.position.set(-.45,0,1.1);te.G.position.set(-1.95,0,.95);
  if(N=='auftritt'){const k=io(u/.4);te.G.position.x=mix(-4.4,-1.95,k);te.haltung(k<1?'geh':'steh',t);te.K.rotation.z=.12*Math.sin(t*9);a.laune='schreck';a.lx=-.8;cp(-.5,2.5,11.0-.3*u,-.5,1.95,0,42)}
  else if(N=='tennis'){te.G.rotation.y=.1;so.G.visible=false;c.laune='skeptisch';c.lx=.8;te.hand(1,.62,1.2,.45,-.4);te.K.rotation.z=.07;cp(-1.75,1.6,4.7-.2*u,-1.75,1.05,.95)}
  else if(N=='blick'){te.G.visible=false;a.laune='platt';a.lx=u>.3?0:-.8;cp(-.4,1.6,4.6-.5*u,-.4,1.1,1.15)}
  else if(N=='nehme'){te.G.visible=false;a.laune='platt';a.lx=.6;so.hand(1,.72,1.05,.45,-.2);cp(-.4,1.6,4.8-.2*u,-.4,1.1,1.15)}
  else if(N=='aua'){c.laune='schreck';a.lx=.8;b.laune='froh';b.o=.5+.4*Math.sin(t*24);b.lx=-.7;cp(-.45,2.5,10.9-.3*u,-.45,1.95,0,42)}
  else{c.laune='froh';te.hand(0,-.8,1.2+.08*Math.sin(t*12),.4,.2);so.hand(1,.8,1.15+.08*Math.sin(t*12+1),.4,-.2);a.laune='platt';b.laune='froh';cp(-.45,2.6,11.2-.3*u,-.45,2.0,0,42)}}
 else if(N=='platz'){letz[0].visible=false;RE.visible=true;cp(mix(70,71,io(u/.8)),mix(3.5,2.1,io(u/.8)),mix(8,4.6,io(u/.8)),mix(70,71.1,io(u/.8)),mix(3.1,1.75,io(u/.8)),-1)}
 else if(N=='ende'){so.G.visible=false;b.laune=u>.75?'zu':'froh';b.t=.5;b.o=u<.6?.4+.4*Math.sin(u*26):u<.9?.9:0;wn(.7)}
 so.gesicht(a);te.gesicht(c);wg(b);lg({laune:'platt',t:u+.2,o:0,w:.2,ly:-.2});
},(N,u,K)=>{if(N=='total')K(330,170,'Vermisst!',u-.1,-3,ROT);if(N=='foto')K(330,130,'Heute früh',u-.05,-3,GELB);if(N=='alle')K(90,60,'*gähn*',u-.05,-3,'');if(N=='sieb')K(330,170,'Flusensieb',u-.05,-3,GELB);if(N=='bund')K(330,190,'Beweis A',u-.1,-3,ROT);if(N=='schock')K(430,40,'…',u-.05,0,'font-size:120px;padding:0 60px 30px');if(N=='gal')K(240,110,'Die Sammlung',u-.05,-3,GELB);if(N=='neu')K(320,190,'Nachschub',u-.1,-3,GRUEN);if(N=='lappen')K(320,190,'Karriere',u-.05,-3,GELB);if(N=='auftritt')K(330,170,'Single, 42',u-.3,-3,PINK);if(N=='blick')K(430,40,'…',u-.05,0,'font-size:120px;padding:0 60px 30px');if(N=='aua')K(330,190,'Gute Wahl.',u-.1,-3,GRUEN);if(N=='ende')K(420,150+0,'❤',9,0,'display:none');if(['folge','platz','ende'].includes(N))K(180,130,'❤ Like + Folgen',N=='folge'?u-.1:1,-3,PINK)});
