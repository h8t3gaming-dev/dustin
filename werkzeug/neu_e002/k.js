import {T,cl,io,mix,cv,TM,co,D,A,E,at,s,cam,he,su,kb,zy,flach,schild,boden,cp,start,ROT,GRUEN,GELB,PINK} from '../buehne.js';import {frucht,gesichtsteile} from '../comic.js';import {kasten} from '../figur.js';
s.background=new T.Color(0xffc96b);
const grp=x=>{const g=new T.Group();g.position.x=x;s.add(g);return g};
/* Küche */
const K=grp(0);{const t=cv(1024,1024,g=>{g.fillStyle='#8fd0c4';g.fillRect(0,0,1024,1024);g.strokeStyle='#b5e4db';g.lineWidth=12;for(let i=0;i<=8;i++){g.beginPath();g.moveTo(i*128,0);g.lineTo(i*128,1024);g.moveTo(0,i*128);g.lineTo(1024,i*128);g.stroke()}});co(new T.PlaneGeometry(22,12),new T.MeshToonMaterial({map:t}),K,0,5,-2.4,0)}
kb(22,.5,6,0xc98a52,K,0,-.27,.4,.06,.03);
kb(2.6,2.3,.15,0xffffff,K,-1.5,4.7,-2.3,.04,.026);flach(2.3,2,cv(460,400,g=>{const q=g.createLinearGradient(0,0,0,400);q.addColorStop(0,'#6db9ff');q.addColorStop(1,'#ffd9a0');g.fillStyle=q;g.fillRect(0,0,460,400);g.fillStyle='#ffe066';g.beginPath();g.arc(330,290,70,0,7);g.fill()}),K,-1.5,4.7,-2.2);kb(.1,2.1,.12,0xffffff,K,-1.5,4.7,-2.18,.02,.012);
kb(2.6,.14,.7,0x9a6238,K,1.7,4.1,-2.05,.03);[[.9,0xe2483d],[1.55,0xffd23f],[2.2,0x5b8fd8]].forEach(([x,c])=>{zy(.23,.23,.55,c,K,x,4.45,-2);zy(.25,.25,.1,0xffffff,K,x,4.77,-2)});
/* Toastfigur */
const scheibe=()=>{const h=new T.Shape();h.moveTo(-.5,-.12);h.lineTo(.5,-.12);h.quadraticCurveTo(.58,-.12,.58,0);h.lineTo(.56,.68);h.bezierCurveTo(.86,.78,.72,1.2,.36,1.2);h.lineTo(-.36,1.2);h.bezierCurveTo(-.72,1.2,-.86,.78,-.56,.68);h.lineTo(-.58,0);h.quadraticCurveTo(-.58,-.12,-.5,-.12);return h};
const toast=(kr,in_,arm)=>{const f=frucht({prof:[[.35,-.1],[.55,.1],[.56,.6],[.4,1.2]],haut:in_,arm,schuh:0xffffff});f.K.clear();const g=new T.ExtrudeGeometry(scheibe(),{depth:.24,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,bevelSegments:3,curveSegments:16});g.translate(0,0,-.12);co(g,kr,f.K,0,0,0,.028);const i=new T.Mesh(new T.ShapeGeometry(scheibe(),16),TM(in_));i.scale.set(.86,.87,1);i.position.set(0,.075,.158);f.K.add(i);for(let j=0;j<9;j++){const p=new T.Mesh(new T.CircleGeometry(.022+.012*(j%3),12),TM(kr));p.position.set(-.42+((j*41)%84)/100,.02+((j*29)%100)/100,.163);f.K.add(p)}f.gesicht=gesichtsteile(f.K,(x,y,o=0)=>.165+o,in_);f.K.children.filter(c=>c.isGroup).forEach(c=>c.rotation.set(0,0,0));s.add(f.G);return f};
const to=toast(0xc47a35,0xffe3ae,0x8a5226),br=toast(0x15110f,0x37302d,0x15110f);
const XX=new T.Group();br.K.add(XX);[-.2,.2].forEach(x=>[-1,1].forEach(q=>{const m=new T.Mesh(new T.PlaneGeometry(.3,.06),new T.MeshBasicMaterial({color:0xf4f0e6}));m.position.set(x,.62,.22);m.rotation.z=q*.785;XX.add(m)}));
/* Toaster */
const TR=grp(1.0);kb(2.3,1.75,1.5,0xe2574c,TR,0,1.02,0,.32,.032);kb(2.34,.2,1.54,0x2c3040,TR,0,.2,0,.08,.02);kb(1.7,.07,.44,0x14161f,TR,0,1.89,0,.03,.012);const HEB=kb(.2,.16,.34,0x2c3040,TR,1.24,1.5,0,.05,.014);[-.8,.8].forEach(x=>zy(.13,.16,.12,0x2c3040,TR,x,.06,.4));
const F=new T.Group();F.position.set(0,.3,.76);F.scale.setScalar(1.45);TR.add(F);const tg=gesichtsteile(F,(x,y,o=0)=>o,0xe2574c);F.children.filter(c=>c.isGroup).forEach(c=>c.rotation.set(0,0,0));
const GL=flach(1.6,.14,0xff8a2a,TR,0,1.96,.24);GL.material.transparent=true;
/* Rauch */
const ra=[...Array(16)].map((_,i)=>{const m=co(new T.SphereGeometry(.2,16,12),i%2?0x6a6a74:0x8a8a94,s,0,0,0,.014);return m});const rauch=(x,y,z,t,q=1)=>ra.forEach((m,i)=>{const k=(t*.45+i/16)%1;m.visible=true;m.position.set(x+.35*Math.sin(i*2.1+k*3)*(.4+k),y+k*2.1*q,z);m.scale.setScalar((.35+1.3*k)*(1-k*.4)*q)});
/* Teller des Bruders */
const TE=grp(-30);boden(TE,0xc98a52,20,8,0);co(new T.PlaneGeometry(20,12),0x4f5d8f,TE,0,5,-2.5,0);const pl=zy(1.2,.85,.13,0xffffff,TE,0,.08,0,.022);
/* Stufen */
const ST=grp(30);const wa=(c,x)=>{const m=co(new T.PlaneGeometry(14,14),c,ST,x,3,-1,0);return m};wa(0xe2574c,0);
const reg=(txt)=>cv(900,900,g=>{g.fillStyle='#fff6e0';g.beginPath();g.arc(450,450,430,0,7);g.fill();g.lineWidth=26;g.strokeStyle='#0d1017';g.stroke();g.fillStyle='#0d1017';g.textAlign='center';g.textBaseline='middle';txt.forEach(([z,a,q,c])=>{g.font=`900 ${q}px Inter`;g.fillStyle=c||'#0d1017';g.fillText(z,450+300*Math.sin(a),450-300*Math.cos(a))})});
const kn=(tx,x)=>{const m=new T.Mesh(new T.CircleGeometry(1.5,48),new T.MeshBasicMaterial({map:tx,transparent:true}));m.position.set(x,2.6,-.9);ST.add(m);return m};
const r6=kn(reg([1,2,3,4,5,6].map((n,i)=>[''+n,-1.9+i*.76,130])),0),r2=kn(reg([['❄',-1.2,230,'#2f8fe0'],['🔥',1.2,190]]),0);r6.position.z=-.86;const ZE=new T.Group();ZE.position.set(0,2.6,-.6);ST.add(ZE);zy(.5,.55,.3,0x2c3040,ZE,0,0,0).rotation.x=Math.PI/2;kb(.13,.8,.12,0xffffff,ZE,0,.32,.2,.04,.012);
/* Schwester im Dunkeln */
const SW=grp(60);flach(20,20,0x0a0a10,SW,0,3,-2);for(let i=0;i<5;i++){const w=kb(4.6,.07,.07,0xff6a22,SW,0,1.1+i*.95,-1.4,.03,.01)}const sf=new T.Group();sf.position.set(0,2.0,0);sf.scale.setScalar(1.7);SW.add(sf);const sg=gesichtsteile(sf,(x,y,o=0)=>o,0x0a0a10);sf.children.filter(c=>c.isGroup).forEach(c=>c.rotation.set(0,0,0));const web=flach(1.6,1.6,cv(400,400,g=>{g.strokeStyle='#cfd3e6';g.lineWidth=5;for(let a=0;a<=4;a++){g.beginPath();g.moveTo(0,0);g.lineTo(390*Math.cos(a*.39),390*Math.sin(a*.39));g.stroke()}for(let q=90;q<390;q+=70){g.beginPath();for(let a=0;a<=4;a++)g.lineTo(q*Math.cos(a*.39),q*Math.sin(a*.39));g.stroke()}}),SW,-.95,4.35,.3);web.material.transparent=true;
/* Mikrowelle */
const MI=grp(90);boden(MI,0x3b2f52,20,8,0);co(new T.PlaneGeometry(20,14),0x5d3f7c,MI,0,5,-2.5,0);kb(3.3,2.3,1.5,0xe9ebf2,MI,0,1.3,0,.12,.034);kb(2.15,1.8,.1,0x23263a,MI,-.42,1.3,.76,.08,.02);kb(.62,.36,.06,0x23263a,MI,1.2,2.0,.77,.04,.012);schild(.54,.28,'#0f1a14',[['06:66',70,.75,'#ff4b3e']],MI,1.2,2.0,.81);[0,1,2,3,4,5].forEach(i=>kb(.17,.14,.06,0xb5bacb,MI,1.03+.34*(i%2),1.55-.28*Math.floor(i/2),.77,.03,.01));
const mf=new T.Group();mf.position.set(-.42,.68,.84);mf.scale.setScalar(1.35);MI.add(mf);const mg=gesichtsteile(mf,(x,y,o=0)=>o,0x23263a);mf.children.filter(c=>c.isGroup).forEach(c=>c.rotation.set(0,0,0));[[-1.2,2.0,.2],[.42,.68,.17],[-1.25,.75,.13],[.4,1.95,.12]].forEach(([x,y,q])=>{const m=new T.Mesh(new T.CircleGeometry(q,14),new T.MeshBasicMaterial({color:0xfff7e0}));m.scale.y=.7;m.position.set(x,y,.83);MI.add(m);const d=new T.Mesh(new T.CircleGeometry(q*.5,14),new T.MeshBasicMaterial({color:0xffb920}));d.scale.y=.7;d.position.set(x,y,.835);MI.add(d)});
const EI=[-1.15,0,1.15].map(x=>{const g=new T.Group();g.position.set(x,0,1.75);MI.add(g);kb(.62,.78,.16,0x9aa0b2,g,0,.39,0,.16,.018);schild(.5,.3,'#9aa0b2',[['EI',110,.85]],g,0,.45,.09);return g});
const S=[[0,'total'],[at(0,.5),'termin'],[at(1,0)-.05,'gold'],[at(1,.42),'gold2'],[at(2,0)-.05,'unfall'],[at(3,0)-.05,'drueben'],[at(3,.55),'bruder'],[at(4,0)-.05,'beschwert'],[at(4,.45),'bruder2'],[at(5,0)-.05,'frage'],[at(6,0)-.05,'zwei'],[at(6,.25),'eis'],[at(6,.68),'kohle'],[at(7,0)-.05,'sechs'],[at(7,.5),'sechs2'],[at(8,0)-.05,'kleber'],[E[8]+.02,'platt'],[at(9,0)-.05,'schw'],[at(10,0)-.05,'drin'],[at(10,.42),'maerz'],[at(11,0)-.05,'chef'],[at(12,0)-.05,'mikro'],[at(12,.5),'eier'],[at(13,0)-.05,'brot'],[at(14,0)-.05,'spaet'],[E[14]+.02,'runter'],[E[14]+.65,'glut'],[at(15,0)-.12,'pling'],[at(15,.4),'pling2'],[at(16,0)-.05,'aus'],[E[16]-.12,'blick'],[at(17,0)-.05,'folge'],[at(17,.52),'ohne'],[E[17]+.15,'ende']];
start(S,(N,u,t,{o,w})=>{const d=D.findIndex(x=>t>=x.a-.03&&t<=x.b+.06),sp=d>=0?D[d].sp:'',ot=sp=='f'?o:0,ok=sp=='k'?o:0;
 const a={laune:'platt',t,o:ot,w},b={laune:'platt',t:t+1,o:ok,w},c={laune:'zu',t:.5,o:0,w:.3};
 s.background.setHex(N=='mikro'||N=='eier'?0x3b2f52:0xffc96b);ra.forEach(m=>m.visible=false);GL.visible=false;HEB.position.y=1.5;br.G.visible=false;XX.visible=false;to.G.visible=true;TR.visible=true;he.intensity=1.6;
 const rein=['spaet','runter'].includes(N);
 to.haltung('steh');to.G.position.set(-1.0,0,.35);to.G.rotation.set(0,.12,0);to.K.rotation.set(0,0,.035*Math.sin(t*3));to.hand(0,-.78,.55,.2);to.hand(1,.78,.55,.2);F.rotation.z=.02*Math.sin(t*2);
 const liegt=(x,y,z)=>{br.G.visible=true;br.haltung('steh');br.G.position.set(x,y,z);br.G.rotation.set(0,0,1.45);br.K.rotation.set(0,0,0);br.hand(0,-.42,.62,.3);br.hand(1,.5,.7,.34);XX.visible=true};
 const nah=(k=0)=>cp(-1,1.75,4.1-.25*u-k,-1,1.3,.3),tnah=(k=0)=>cp(1,1.75,5.2-.25*u-k,1,1.25,0);
 if(N=='total'){a.laune='froh';cp(.22,2.7,11.6-.4*u,.22,2.2,0,42)}
 else if(N=='termin'){a.laune='froh';to.hand(1,.85,1.45+.08*Math.sin(t*12),.3,-.2);nah()}
 else if(N=='gold'){a.laune='froh';a.lx=.5;to.hand(0,-.45,.75,.45,.4);to.hand(1,.45,.75,.45,-.4);nah()}
 else if(N=='gold2'){a.laune='schreck';a.lx=.6;to.hand(1,.85,1.2,.4,-.2,1);TR.visible=false;to.G.position.x=-.45;liegt(-1.0,.62,-1.3);cp(-1.15,2.1,8.3-.3*u,-1.15,1.5,0)}
 else if(N=='unfall'){tnah()}
 else if(N=='drueben'){a.laune='wut';a.lx=-.8;to.hand(0,-.95,1.35,.3,.9,1);nah()}
 else if(N=='bruder'||N=='bruder2'){to.G.visible=false;liegt(-29.1,.78,0);rauch(-30,1.3,-.4,t,.6);cp(-30,1.7,(N=='bruder'?7.2:6.2)-.3*u,-30,1.0,0,40)}
 else if(N=='beschwert'){b.laune='skeptisch';b.lx=-.7;tnah(.4)}
 else if(N=='frage'){a.laune='skeptisch';a.lx=.6;to.hand(1,.7,1.0,.45,-.2,1);nah()}
 else if(N=='zwei'){b.laune='froh';tnah(.4)}
 else if(N=='eis'||N=='kohle'){r6.visible=false;r2.visible=true;ZE.rotation.z=N=='eis'?1.2:mix(1.2,-1.2,io(u/.22));cp(30,2.6,6.6-.2*u,30,2.6,0)}
 else if(N=='sechs'){a.laune='wut';to.hand(1,.85,1.2,.4,-.4,1);a.lx=.6;nah()}
 else if(N=='sechs2'||N=='kleber'){r2.visible=true;r6.visible=true;ZE.rotation.z=1.2;const q=N=='kleber'?cl((u-.75)/.6):0;r6.position.set(.4*q,2.6-6.5*q*q,-.86+(q>0?.9:0));r6.rotation.z=-1.1*q;cp(30,2.6,6.4-.2*u,30,2.6,0)}
 else if(N=='platt'){nah(.4);a.laune='platt'}
 else if(N=='schw'){a.laune='schreck';a.lx=.4;to.hand(0,-.6,.6,.4,.3);to.hand(1,.6,.6,.4,-.3);nah(.2)}
 else if(N=='drin'){b.laune='platt';b.ly=.9;tnah(.2)}
 else if(N=='maerz'){s.background.setHex(0x0a0a10);cp(60,3.2,6.6-.4*u,60,2.95,0)}
 else if(N=='chef'){a.laune='wut';to.hand(0,-.8,1.5+.08*Math.sin(t*20),.3,.3);to.hand(1,.8,1.5+.08*Math.cos(t*20),.3,-.3);nah(.1)}
 else if(N=='mikro'){cp(90,1.8,9.4-.3*u,90,1.2,0)}
 else if(N=='eier'){cp(90,1.7,9.0-.3*u,90,.75,0)}
 else if(N=='brot'){a.laune='wut';to.hand(0,-.5,.7,.42,-.6);to.hand(1,.5,.7,.42,.6);nah()}
 else if(rein){const q=N=='runter'?io((u-.1)/.2):0;to.G.rotation.y=0;to.G.position.set(1,1.35-1.6*q,0);a.laune='schreck';to.hand(0,-.68,1.1,.1,.4);to.hand(1,.68,1.1,.1,-.4);HEB.position.y=1.5-.95*q;b.laune=q?'froh':'platt';b.ly=.6;cp(1,2.6,7.2-.2*u,1,1.95,0)}
 else if(N=='glut'){to.G.visible=false;HEB.position.y=.55;GL.visible=true;GL.material.opacity=.6+.3*Math.sin(t*20);rauch(1,2.0,0,t+u,1);b.laune='platt';b.lx=.8*Math.sin(u*5);cp(1,2.4,6.6-.4*u,1,1.75,0)}
 else{to.G.visible=false;br.G.visible=true;br.haltung('steh');br.G.rotation.set(0,.1,0);br.K.rotation.set(0,0,.03*Math.sin(t*3));c.t=t;c.laune='froh';c.o=ot;c.w=w;br.hand(0,-.78,.55,.2);br.hand(1,.78,.55,.2);
  if(N=='pling'){br.G.rotation.y=0;br.G.position.set(1,mix(.2,1.35,io(u/.15))+.5*Math.sin(Math.PI*cl(u/.4)),0);br.hand(0,-.8,1.45,.2,.3);br.hand(1,.8,1.45,.2,-.3);rauch(1,3.0,-.4,t,.8);b.ly=.8;cp(1,2.9,7.4-.3*u,1,2.35,0)}
  else if(N=='pling2'){br.G.position.set(-1,0,.35);rauch(-1,1.6,-.2,t,.7);c.lx=.5;br.hand(0,-.45,.75,.45,.4);br.hand(1,.45,.75,.45,-.4);nah()}
  else if(N=='aus'){br.G.position.set(-1,0,.35);tnah(.2);b.lx=-.6}
  else if(N=='blick'){br.G.position.set(-1,0,.35);c.laune='schreck';rauch(-1,1.6,-.2,t,.6);nah(.5)}
  else{br.G.position.set(-1,0,.35);rauch(-1,1.7,-.3,t,.7);if(N=='folge'){br.hand(1,.85,1.45+.08*Math.sin(t*12),.3,-.2);b.laune='froh';cp(.22,2.5,11.4-.4*u,.22,2.0,0,42)}else if(N=='ohne'){c.laune='zu';liegt(-29.1,.78,0);c.laune='zu';c.t=.5;rauch(-30,1.3,-.4,t,.6);cp(-30,1.7,6.6-.3*u,-30,1.0,0,40)}else{c.laune='platt';c.lx=.9;b.lx=-.9;cp(.22,2.5,10.9-.2*u,.22,2.0,0,42)}}}
 to.gesicht(a);tg(b);if(['gold2','bruder','bruder2'].includes(N))c.t=.5;br.gesicht(c);sg({laune:'platt',t:.2+u,o:0,w:.3,lx:.6*Math.sin(t*2)});mg({laune:'wut',t,o:0,w:.5,ly:N=='eier'?-.8:0});
},(N,u,K)=>{if(N=='total')K(400,170,'07:00',u-.1,-3,GELB);if(N=='gold')K(330,170,'Wunsch: ☀️',u-.2,-3,GELB);if(N=='unfall')K(330,170,'„Unfall“',u-.4,-3,ROT);if(N=='bruder')K(370,190,'Der Bruder',u-.1,-3,'');if(N=='bruder2')K(420,190,'Nö.',u-.15,3,GRUEN);if(N=='eis')K(240,200,'Noch gefroren',u-.05,-3,'background:#9fdcff;');if(N=='kohle')K(400,200,'Kohle',u-.05,3,'background:#15110f;color:#fff;');if(N=='maerz')K(330,190,'Seit März',u-.1,-3,ROT);if(N=='mikro')K(380,190,'Der Chef',u-.2,-3,ROT);if(N=='glut')K(340,190,'Stufe: Kohle',u-.1,-3,'background:#15110f;color:#fff;');if(N=='pling')K(400,170,'PLING!',u-.02,-4,GELB);if(N=='blick')K(420,140,'…',u-.05,0,'font-size:120px;padding:0 60px 30px');if(['folge','ohne','ende'].includes(N))K(180,150,'❤ Like + Folgen',N=='folge'?u-.1:1,-3,PINK)});
