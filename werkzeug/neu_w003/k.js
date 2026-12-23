import {T,cl,io,mix,cv,TM,co,D,A,E,at,s,cam,he,su,kb,zy,flach,schild,leinwand,boden,cp,start,ROT,GRUEN,GELB,PINK} from '../buehne.js';import {nulli,gesichtsteile} from '../comic.js';
const TAG=new T.Color(0x8fd4f5),NA=new T.Color(0x18224a);s.background=TAG;
const grp=x=>{const g=new T.Group();g.position.x=x;s.add(g);return g},ku=(r,c,p,x,y,z,th=.02)=>co(new T.SphereGeometry(r,24,18),c,p,x,y,z,th);
const wolke=(p,x,y,z,q=1)=>{[[0,0,.55],[.6,-.08,.42],[-.6,-.1,.4],[.2,.3,.4]].forEach(([a,b,r])=>{const m=new T.Mesh(new T.SphereGeometry(r*q,18,14),new T.MeshBasicMaterial({color:0xffffff}));m.position.set(x+a*q,y+b*q,z);p.add(m)})};
/* Huegelfigur: Halbellipsoid mit Gesicht. a=Breite b=Hoehe */
const RX=2.9,RY=3.1,RZ=1.6;
const huegel=(p,farbe,rx=RX,ry=RY,rz=RZ)=>{const G=new T.Group();p.add(G);const m=co(new T.SphereGeometry(1,56,36),farbe,G,0,0,0,0);m.scale.set(rx,ry,rz);const k=new T.Mesh(new T.SphereGeometry(1,56,36),new T.MeshBasicMaterial({color:0x0d1017,side:T.BackSide}));k.scale.set(1+.04/rx,1+.04/ry,1+.04/rz);m.add(k);const K=new T.Group();K.scale.setScalar(1.55);K.position.set(0,1.0,0);G.add(K);const f=gesichtsteile(K,(x,y,o=0)=>{const X=x*1.55/rx,Yy=(1.0+y*1.55)/ry;return rz*Math.sqrt(Math.max(.02,1-X*X-Yy*Yy))/1.55+o+.1},farbe);return{G,K,f}};
const wiese=(p,c=0x6cbf4f)=>boden(p,c,44,20,4);
const baum=(p,x,y,z,q=1)=>{zy(.08*q,.1*q,.5*q,0x7a4a2a,p,x,y+.2*q,z);ku(.42*q,0x3f8f3f,p,x,y+.75*q,z)};
/* Kulisse 1: heiler Huegel */
const W=grp(0);wiese(W);wolke(W,-1.9,6.1,-6,.9);wolke(W,2.0,5.4,-6,.7);const H=huegel(W,0x7fcf5a);[[-3.4,0,-.8,1.3],[3.5,0,-1,1.1]].forEach(q=>baum(W,...q));
/* Weg auf der Kante */
const kante=w=>[RX*1.02*Math.cos(w),RY*1.02*Math.sin(w)];{const pt=[];for(let i=0;i<=40;i++){const[x,y]=kante(.02+1.55*i/40);pt.push(new T.Vector3(x,y,.1))}const m=co(new T.TubeGeometry(new T.CatmullRomCurve3(pt),60,.11,8),0x5b6072,W,0,0,0,.02);m.scale.z=2.6}
/* Blumen */
[[-1.6,1.1],[-1.9,.5],[1.7,.6],[1.1,.25],[-.9,.25],[2.1,.9]].forEach(([x,y],i)=>{const z=RZ*Math.sqrt(Math.max(.02,1-(x/RX)**2-(y/RY)**2))+.03;ku(.07,[0xffffff,0xffd23f,0xff8ab0][i%3],W,x,y,z,.01)});
/* Kulisse 2: aufgeschnitten */
const C=grp(60);wiese(C);wolke(C,-1.6,6.1,-6,.8);const H2=huegel(C,0x7fcf5a);
/* Betonrampe rechts: Keil */
{const sh=new T.Shape();sh.moveTo(-.2,-.1);sh.lineTo(6,-.1);sh.lineTo(6,.25);sh.lineTo(-.2,1.75);const e=co(new T.ExtrudeGeometry(sh,{depth:1.0,bevelEnabled:false}),0xb9bfca,C,1.35,0,.75,.03);const tr=co(new T.BoxGeometry(6.4,.12,1.1),0x5b6072,C,4.45,1.04,1.25,.02);tr.rotation.z=-Math.atan2(1.5,6.2)}
/* Schnittwand aus Spritzbeton mit Pfahlkoepfen */
{const w=flach(2.7,2.2,cv(1080,880,g=>{g.fillStyle='#c9ced8';g.fillRect(0,0,1080,880);g.fillStyle='#b4bac6';for(let i=0;i<260;i++)g.fillRect((i*197)%1080,(i*131)%880,9,9);for(let y=0;y<4;y++)for(let x=0;x<6;x++){g.fillStyle='#0d1017';g.beginPath();g.arc(100+x*176,110+y*220,37,0,7);g.fill();g.fillStyle='#7a8398';g.beginPath();g.arc(100+x*176,110+y*220,29,0,7);g.fill()}}),C,2.75,2.0,.7);kb(2.8,2.3,.3,0xb9bfca,C,2.75,2.0,.52,.03,.03)}
/* Fahrrad */
const rad=(c=0xe2483d,akku=0)=>{const G=new T.Group();s.add(G);[-.55,.55].forEach(x=>{co(new T.TorusGeometry(.36,.05,10,30),0x23283a,G,x,.4,0,.014);zy(.06,.06,.12,0xd5dbe8,G,x,.4,0,.01).rotation.x=Math.PI/2});const st=(x,y,l,r)=>{const m=co(new T.CylinderGeometry(.045,.045,l,10),c,G,x,y,0,.012);m.rotation.z=r;return m};st(-.05,.85,1.0,Math.PI/2);st(-.3,.62,.72,.95);st(.12,.6,.75,-.75);st(.5,.75,.8,.18);st(-.42,.78,.7,-.2);kb(.34,.08,.2,0x23283a,G,-.38,1.16,0,.03,.012);kb(.1,.08,.5,0x23283a,G,.42,1.2,0,.03,.012);if(akku){kb(.3,.36,.18,0x23283a,G,.05,.62,.02,.04,.012);flach(.12,.2,0x7be08f,G,.05,.62,.12)}return G};
const r1=rad(),r2=rad(0x2f6fd0,1),n=nulli();s.add(n.G);
const BI=[...Array(9)].map((_,i)=>rad([0x2f6fd0,0xe2483d,0xffd23f,0x2fa65a][i%4],1));
/* Bagger */
const BG=new T.Group();s.add(BG);kb(1.9,.45,1.1,0x23283a,BG,0,.25,0,.2,.024);[-.6,0,.6].forEach(x=>zy(.14,.14,1.14,0x7a8398,BG,x,.25,0,.012).rotation.x=Math.PI/2);kb(1.7,.7,1.0,0xffc22e,BG,.1,.85,0,.08,.026);kb(.85,.95,.9,0xffc22e,BG,-.25,1.6,0,.08,.026);flach(.6,.6,0x9fdcf5,BG,-.25,1.65,.46);const AR=new T.Group();AR.position.set(-.7,1.1,0);BG.add(AR);kb(.24,1.9,.24,0xffc22e,AR,-.45,.75,0,.05,.022).rotation.z=.6;const A2=new T.Group();A2.position.set(-1.0,1.5,0);AR.add(A2);kb(.2,1.5,.2,0xffc22e,A2,-.3,-.6,0,.05,.022).rotation.z=-.45;kb(.62,.5,.7,0x7a8398,A2,-.65,-1.35,0,.06,.022);[-.2,0,.2].forEach(z=>kb(.1,.22,.1,0xffffff,A2,-.92,-1.55,z,.02,.01));
/* Berg nebenan */
const B=grp(-60);wiese(B,0x35557a);const BE=new T.Group();B.add(BE);const bg=co(new T.ConeGeometry(2.6,5.2,7),0x7a84a8,BE,0,2.5,-.4,.04);co(new T.ConeGeometry(.86,1.7,7),0xffffff,BE,0,4.3,-.4,.034);const BK=new T.Group();BK.position.set(0,1.35,.75);BK.scale.setScalar(1.35);BE.add(BK);const bo=ku(.72,0x8a94b8,BK,0,.5,0,.022);const bf=gesichtsteile(BK,(x,y,o=0)=>Math.sqrt(Math.max(.02,.52-x*x-(y-.5)**2))+o,0x8a94b8);const mo=new T.Mesh(new T.CircleGeometry(.5,36),new T.MeshBasicMaterial({color:0xfff0b8}));mo.position.set(1.9,6.3,-6);B.add(mo);for(let i=0;i<40;i++)flach(.04,.04,0xffffff,B,-5+(i*1.37)%10,2.5+(i*.83)%6,-6.5);
/* Bauschild: Tafel */
const TA=grp(120);const tw=co(new T.PlaneGeometry(30,20),new T.MeshBasicMaterial({color:0x2f6fd0}),TA,0,4,-3,0);const tl=leinwand(1080,1400),g=tl.g;const tf=flach(3.9,5.06,tl.t,TA,0,2.9,0);
const tx=(t,x,y,q,c='#fff')=>{g.fillStyle=c;g.textAlign='center';g.font=`900 ${q}px Inter`;g.fillText(t,x,y)};
const leer=c=>{tw.material.color.set(c);g.fillStyle=c;g.fillRect(0,0,1080,1400)};
const dreieck=(y,h,c,t,q)=>{g.fillStyle=c;g.strokeStyle='#0d1017';g.lineWidth=16;g.lineJoin='round';g.beginPath();g.moveTo(170,y);g.lineTo(170+740*q,y);g.lineTo(170+740*q,y-h*q);g.closePath();g.fill();g.stroke();if(q>.8)tx(t,t[0]=='7'?540:750,t[0]=='7'?y+140:y-45,120,'#0d1017')};
const prozent=u=>{leer('#2f6fd0');dreieck(560,380,'#e2483d','17 %',io(u/.4));dreieck(820,156,'#7be08f','7 %',io((u-.7)/.4));tl.t.needsUpdate=true};
const geld=u=>{leer('#2fa65a');tx('370 m',540,430,210);const v=Math.round(1e6*io((u-1.15)/.6));if(u>1.1){tx(v.toLocaleString('de-DE'),540,690,142,'#ffd23f');tx('Euro',540,830,110,'#ffd23f')}tl.t.needsUpdate=true};
const meter=u=>{leer('#e8588a');tx('2.700 €',540,560,180);tx('pro Meter',540,710,120,'#ffe28a');tl.t.needsUpdate=true};
const kuchen=u=>{leer('#f2b84a');const q=io(u/.7);g.lineWidth=16;g.strokeStyle='#0d1017';g.beginPath();g.arc(540,560,300,0,7);g.fillStyle='#e2483d';g.fill();g.stroke();g.beginPath();g.moveTo(540,560);g.arc(540,560,300,-Math.PI/2,-Math.PI/2+Math.PI*2*.91*q);g.closePath();g.fillStyle='#2f6fd0';g.fill();g.stroke();if(q>.9){tx('Bund + Land',540,620,88);tx('über 90 %',540,730,74,'#ffe28a')}tl.t.needsUpdate=true};
/* Ortsschild */
const OS=new T.Group();W.add(OS);zy(.05,.05,2.2,0x8b93ad,OS,-.8,1.1,0,.014);zy(.05,.05,2.2,0x8b93ad,OS,.8,1.1,0,.014);kb(2.5,1.25,.08,0x0d1017,OS,0,2.3,.04,.05,0);schild(2.4,1.15,'#ffd23f',[['Aidlingen',165,.5],['Kreis Böblingen',84,.82]],OS,0,2.3,.1);
const SW=[0,1,2].map(()=>ku(.055,0x7fd8ff,s,0,0,0,.01));
const S=[[0,'da'],[at(0,.45),'lieb'],[at(1,0)-.05,'ort'],[at(1,.6),'steil'],[at(2,0)-.05,'char'],[at(3,0)-.05,'proz'],[at(3,.33),'train'],[at(3,.68),'bagger'],[at(4,0)-.05,'pfahl'],[at(5,0)-.05,'geld'],[at(6,0)-.05,'stolz'],[at(7,0)-.05,'meter'],[at(7,.5),'bikes'],[at(8,0)-.05,'kreis'],[at(9,0)-.05,'ebike'],[at(10,0)-.05,'kuchen'],[at(11,0)-.15,'du'],[at(12,0)-.05,'berg'],[at(12,.55),'wach'],[at(13,0)-.05,'folge'],[at(13,.68),'drohe'],[E[13]+.1,'ende']];
const auf=(R,w,zz=.35)=>{const[x,y]=kante(w);R.position.set(x,y+.1,zz);R.rotation.set(0,Math.PI,0);const f=Math.atan2(RY*Math.cos(w),-RX*Math.sin(w));R.rotation.set(0,0,0);R.scale.set(-.62,.62,.62);R.rotation.z=f-Math.PI};
start(S,(N,u,t,{o,w})=>{const h={laune:'platt',t,o:0,w},a={laune:'froh',t:t+.9,o:0,w},b={laune:'platt',t:t+.5,o:0,w};s.background=TAG;he.intensity=1.6;su.intensity=1.9;[r1,r2,n.G,BG,OS,...BI,...SW].forEach(x=>x.visible=false);n.G.scale.setScalar(1);n.G.rotation.set(0,0,0);n.K.rotation.set(0,0,0);r1.scale.setScalar(1);r2.scale.setScalar(1);r1.rotation.set(0,0,0);r2.rotation.set(0,0,0);H.G.scale.set(1,1+.012*Math.sin(t*2.2),1);H2.G.scale.set(1,1+.012*Math.sin(t*2.2),1);H.G.rotation.z=0;BG.rotation.set(0,0,0);BG.scale.setScalar(1);AR.rotation.z=0;A2.rotation.z=0;
 const H1=(z=11.2,y=2.7)=>cp(0,y+.3,z-.35*u,0,y-.95,0,40),tafel=()=>cp(120,3.0,7.9-.25*u,120,2.75,0,40);
 const fahr=(R,x,y,z,ry,q=1)=>{R.visible=true;R.position.set(x,y,z);R.rotation.y=ry;R.scale.setScalar(q);n.G.visible=true;n.G.scale.setScalar(.8*q);n.haltung('sitz');n.G.position.set(x-.35*q,y+.62*q,z);n.G.rotation.y=ry+1.1;n.hand(0,-.5,1.15,.8);n.hand(1,.5,1.15,.8)};
 if(N=='da'){h.laune='froh';h.o=o;H1(11.6)}
 else if(N=='lieb'){h.laune='platt';h.o=o;h.lx=.3*Math.sin(t);H1(8.6,2.4)}
 else if(N=='ort'){OS.visible=true;OS.scale.setScalar(.85);OS.position.set(0,.35,3.2);h.laune='skeptisch';h.ly=-.6;cp(0,2.6,9.6-.3*u,0,2.3,0,42)}
 else if(N=='steil'){const w1=.72+.1*u;r1.visible=true;const[x,y]=kante(w1);r1.position.set(x+.05,y,.3);r1.rotation.z=-Math.atan2(RY*Math.cos(w1),RX*Math.sin(w1));r1.scale.set(-.8,.8,.8);n.G.visible=true;n.G.scale.setScalar(.62);n.haltung('steh');n.G.position.set(x+.5,y+.15,.35);n.G.rotation.set(0,-.5,-.35);n.hand(0,-.7,1.2,.6);n.hand(1,.6,1.2,.6);a.laune='zu';a.o=.3+.2*Math.sin(t*14);h.laune='skeptisch';h.lx=.9;h.ly=.4;SW.forEach((m,i)=>{m.visible=true;const q=(u*1.6+i*.33)%1;m.position.set(x+.6+q*.5+i*.1,y+1.6+.3*Math.sin(q*3.1),.7)});cp(1.75,3.2,8.0-.3*u,1.6,2.35,0,42)}
 else if(N=='char'){h.laune=u>.9?'froh':'platt';h.o=o;H1(8.4,2.4)}
 else if(N=='proz'){prozent(u);tafel()}
 else if(N=='train'){n.G.visible=true;n.G.position.set(0,0,4.6);n.haltung('steh');const q=.5+.5*Math.sin(t*6);n.hand(0,-.75,1.0+1.3*q,.5);n.hand(1,.75,1.0+1.3*q,.5);a.laune=u>1.2?'platt':'zu';h.laune='froh';cp(0,2.6,10.2-.2*u,0,2.1,4,40)}
 else if(N=='bagger'){BG.visible=true;BG.position.set(3.0-.5*io(u/.5),0,1.9);BG.scale.setScalar(1.05);AR.rotation.z=.25+.25*Math.sin(t*5);A2.rotation.z=.3*Math.sin(t*5+1);h.laune='schreck';h.lx=.8;H.G.rotation.z=.015*Math.sin(t*50);cp(.9,3.0,11.2-.4*u,.9,2.1,0,42)}
 else if(N=='pfahl'){h.laune=u>1.1?'zu':'schreck';h.o=o;h.lx=.9;cp(61.0,3.0,10.6-.4*u,61.0,2.1,0,42)}
 else if(N=='geld'){geld(u);tafel()}
 else if(N=='stolz'){h.laune='froh';h.o=o;h.ly=.2;cp(60.2,3.0,9.0-.3*u,60.2,1.9,0,40)}
 else if(N=='meter'){meter(u);tafel()}
 else if(N=='bikes'){h.laune='froh';h.lx=.6;h.ly=-.4;BI.forEach((r,i)=>{r.visible=u>i*.12;const x=61.4+i*.62;r.position.set(x,1.86-(x-61.4)*.242,1.35);r.rotation.set(0,-.9,0);r.scale.setScalar(.62*io((u-i*.12)/.15))});cp(62.6,3.0,10.4-.3*u,62.4,2.0,0,42)}
 else if(N=='kreis'||N=='ebike'){const R=N=='kreis'?r1:r2,x=N=='kreis'?65.2-1.15*u:64.4-1.3*u,y=1.95-(x-61.4)*.242;R.visible=true;R.position.set(x,y,1.35);R.scale.set(-.85,.85,.85);R.rotation.z=-.236;n.G.visible=true;n.haltung('sitz');n.G.scale.setScalar(.68);n.G.position.set(x+.3,y+.5,1.4);n.G.rotation.y=-.6;n.hand(0,-.5,1.05,.8);n.hand(1,.5,1.05,.8);a.laune=N=='kreis'?'froh':'platt';h.laune=N=='kreis'?'platt':'skeptisch';h.lx=.9;cp(63.0,3.0,10.6-.25*u,63.0,1.75,0,42)}
 else if(N=='kuchen'){kuchen(u);tafel()}
 else if(N=='du'){h.laune='platt';h.o=o;cp(60,2.3,7.4-.3*u,60,1.55,0,40)}
 else if(N=='berg'||N=='wach'){s.background=NA;he.intensity=1.1;su.intensity=1.0;b.laune=N=='wach'?'schreck':'schreck';b.lx=N=='wach'?Math.sin(t*3):-.8;BE.rotation.z=.008*Math.sin(t*46);N=='wach'?cp(-60,2.5,6.0-.3*u,-60,1.95,0,40):cp(-60,3.4,11.6-.4*u,-60,2.7,0,40)}
 else{h.laune=N=='folge'?'froh':'skeptisch';h.lx=N=='folge'?0:.9;h.ly=0;if(N!='folge'){BG.visible=true;BG.position.set(5.4-2.7*io(u/.8),0,2.0);AR.rotation.z=.2+.2*Math.sin(t*4);if(N=='ende'){BG.position.x=2.7;h.laune='schreck'}}cp(.4,3.2,11.4-.25*Math.min(u,2),.4,2.3,0,42)}
 H.f(h);H2.f(h);n.gesicht(a);bf(b);
},(N,u,K)=>{const f=u-.12;if(N=='lieb')K(330,110,'Ein Hügel',f,-3,GRUEN);if(N=='ort')K(210,90,'Wahre Geschichte',f,-3,GELB+'font-size:70px');if(N=='steil')K(360,90,'Zu steil',f,-3,ROT);if(N=='char')K(290,90,'Charakter',f,-3,GRUEN);if(N=='train')K(270,90,'Zu einfach',f,-3,GELB);if(N=='bagger')K(250,90,'Hügel weg!',f,-3,ROT);if(N=='pfahl')K(270,90,'300 Pfähle',f,-3,ROT);if(N=='bikes')K(170,90,'1 E-Bike pro Meter',f,-3,GELB+'font-size:68px');if(N=='kreis')K(230,90,'Der Landkreis',f,-3,GRUEN);if(N=='ebike')K(110,90,'Bund der Steuerzahler',f,-3,GELB+'font-size:64px');if(N=='kuchen')K(130,1120,'Quelle: Schwarzbuch 2026/27',u-.5,0,'font-size:48px');if(N=='du')K(430,90,'Du',f,-3,ROT+'font-size:110px');if(N=='berg'||N=='wach')K(310,90,'Seit Nächten wach',N=='berg'?f:1,-3,GELB+'font-size:62px;left:200px');if(['folge','drohe','ende'].includes(N))K(180,90,'❤ Like + Folgen',N=='folge'?f:1,-3,PINK)});
