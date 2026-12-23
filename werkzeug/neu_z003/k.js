import {T,cl,io,mix,cv,TM,co,D,A,E,at,s,cam,he,su,kb,zy,flach,schild,boden,cp,start,ROT,GRUEN,GELB,PINK} from '../buehne.js';import {nulli} from '../comic.js';import {hamster} from '../figuren.js';
s.background=new T.Color(0x1f2a55);
const grp=x=>{const g=new T.Group();g.position.x=x;s.add(g);return g};
/* Schlafzimmer nachts */
const R=grp(0);{const t=cv(1024,1024,g=>{g.fillStyle='#39508f';g.fillRect(0,0,1024,1024);g.fillStyle='#4a64a8';for(let i=0;i<8;i++)for(let j=0;j<8;j++){g.beginPath();g.arc(64+i*128+(j%2)*64,64+j*128,15,0,7);g.fill()}});co(new T.PlaneGeometry(20,20),new T.MeshToonMaterial({map:t}),R,0,6,-2.4,0)}boden(R,0x6b4a63,24,16,3);kb(24,.3,.12,0xc9d3f0,R,0,.15,-2.33,.03,.016);
kb(2.5,2.3,.14,0xeef1fb,R,-1.35,5.0,-2.3,.04,.026);flach(2.2,2.0,cv(440,400,g=>{g.fillStyle='#101a3c';g.fillRect(0,0,440,400);g.fillStyle='#fff2b8';g.beginPath();g.arc(300,120,62,0,7);g.fill();g.fillStyle='#101a3c';g.beginPath();g.arc(272,104,52,0,7);g.fill();g.fillStyle='#fff';for(let i=0;i<34;i++){g.beginPath();g.arc((i*97)%440,(i*151)%400,2+i%4,0,7);g.fill()}}),R,-1.35,5.0,-2.22);kb(.08,2.0,.08,0xeef1fb,R,-1.35,5.0,-2.2,.02,.01);kb(2.2,.08,.08,0xeef1fb,R,-1.35,5.0,-2.2,.02,.01);
kb(1.7,.85,.3,0x14182a,R,1.35,5.0,-2.2,.08,.026);schild(1.45,.62,'#14182a',[['3:00',210,.8,'#ff5a4a']],R,1.35,5.0,-2.03);
/* Bett */
const BE=new T.Group();BE.position.set(-1.35,0,0);R.add(BE);kb(2.5,2.5,.25,0x9a6238,BE,0,1.25,-1.6,.12,.03);const ki=kb(1.9,1.1,.5,0xffffff,BE,0,1.7,-1.25,.25,.026);kb(2.4,.55,3.6,0x9a6238,BE,0,.35,.2,.08,.026);const de=kb(2.5,.75,3.1,0xe2583d,BE,0,.85,.75,.3,.03);for(let i=0;i<3;i++)kb(2.53,.78,.22,0xffd23f,BE,0,.85,.4+i*.75,.1,0);kb(2.55,.3,.5,0xffffff,BE,0,1.14,-.62,.14,.022);
/* Tisch und Rad */
const TI=new T.Group();TI.position.set(1.35,0,-.5);R.add(TI);kb(2.3,.16,1.6,0xb0713f,TI,0,.98,0,.04,.026);kb(2.0,.75,1.3,0x8a5430,TI,0,.52,0,.04,.024);kb(1.7,.5,.08,0xb0713f,TI,0,.52,.68,.03,.016);co(new T.SphereGeometry(.08,14,10),0xffd23f,TI,0,.52,.76,.012);
const W=new T.Group();W.position.set(0,1.06,0);W.scale.setScalar(.78);TI.add(W);kb(1.9,.14,1.2,0x3fa66b,W,0,.07,0,.05,.024);[-1,1].forEach(q=>{const m=kb(.13,1.75,.13,0x3fa66b,W,q*.36,.85,-.62,.05,.02);m.rotation.z=q*.42});
const SC=new T.Group();SC.position.set(0,.3,.63);W.add(SC);kb(1.55,.5,.06,0xfff6e0,SC,0,0,0,.04,.02);flach(1.46,.42,cv(730,210,g=>{g.fillStyle='#fff6e0';g.fillRect(0,0,730,210);g.fillStyle='#0d1017';g.textAlign='center';g.font='900 92px Inter';g.fillText('RÜDIGER',365,92);g.strokeStyle='#e2483d';g.lineWidth=16;g.beginPath();g.moveTo(110,66);g.lineTo(620,54);g.stroke();g.fillStyle='#2f6fd0';g.font='900 96px Inter';g.fillText('BERND',365,190)}),SC,0,0,.034);
const C=new T.Group();C.position.y=1.62;W.add(C);const RA=new T.Group();C.add(RA);[-.5,.5].forEach(z=>co(new T.TorusGeometry(1.36,.06,12,56),0xff7fa8,RA,0,0,z,.02));for(let i=0;i<20;i++){const w=i/20*6.283;const m=kb(.07,.09,1.0,i%5?0xffb3cb:0xffffff,RA,1.36*Math.cos(w),1.36*Math.sin(w),0,.03,.012);m.rotation.z=w}for(let i=0;i<5;i++){const m=kb(2.7,.08,.06,0xff7fa8,RA,0,0,-.54,.02,.014);m.rotation.z=i*Math.PI/5}zy(.16,.16,.12,0xffd23f,RA,0,0,-.5).rotation.x=1.571;
const P=new T.Group();C.add(P);const h=hamster({});h.G.position.y=-1.3;h.G.scale.setScalar(1.08);P.add(h.G);
/* Nulli mit Schlafmütze */
const n=nulli({pulli:0x9fd3f2});n.G.position.set(-1.35,.02,-.75);s.add(n.G);{const m=new T.Group();m.position.set(0,.98,0);n.K.add(m);co(new T.CylinderGeometry(.46,.5,.2,32),0xffffff,m,0,0,0,.02);const k=co(new T.ConeGeometry(.44,.95,28),0xe2483d,m,.1,.52,0,.024);k.rotation.z=-.22;co(new T.SphereGeometry(.15,16,12),0xffffff,m,.24,1.02,0,.02)}
const tr=[0,1].map(()=>{const m=co(new T.SphereGeometry(.07,12,10),0x8fd8ff,n.K,0,0,0,.012);m.scale.y=1.5;return m});
/* Bauernhof */
const HO=grp(40);co(new T.PlaneGeometry(30,20),0x9adcf7,HO,0,6,-6,0);const so=new T.Mesh(new T.CircleGeometry(.8,40),new T.MeshBasicMaterial({color:0xffe25a}));so.position.set(-1.7,6.1,-5.8);HO.add(so);boden(HO,0x86cc5a,30,16,2);[[-4,1.6],[1,2.1],[5,1.5]].forEach(([x,r])=>{const m=co(new T.SphereGeometry(r,24,16),0x6db846,HO,x,-.1,-5,.02);m.scale.x=1.7});
kb(2.6,2.2,1.6,0xd8453a,HO,1.3,1.1,-2.6,.03,.03);{const g=new T.Shape();g.moveTo(-1.5,0);g.lineTo(1.5,0);g.lineTo(0,1.3);co(new T.ExtrudeGeometry(g,{depth:1.8,bevelEnabled:false}),0x7a3b2e,HO,1.3,2.2,-3.5,.03)}kb(1.0,1.4,.1,0xffffff,HO,1.3,.75,-1.78,.02,.02);[.75,-.75].forEach(q=>{const m=kb(.1,1.6,.06,0xd8453a,HO,1.3,.75,-1.71,.01,0);m.rotation.z=q});for(let i=0;i<9;i++)kb(.14,.8,.08,0xffffff,HO,-3.2+i*.42,.4,-1.4,.03,.014);kb(3.6,.12,.06,0xffffff,HO,-1.5,.5,-1.33,.02,.012);
const ru=hamster({fell:0xcfc7bb,hut:true});ru.G.position.set(-.55,0,.3);HO.add(ru.G);const ga=new T.Group();HO.add(ga);zy(.035,.035,1.9,0x9a6238,ga,0,.9,0,.014);[-.14,0,.14].forEach(x=>kb(.05,.45,.05,0x9aa3b5,ga,x,2.05,0,.02,.012));kb(.36,.06,.06,0x9aa3b5,ga,0,1.84,0,.02,.012);
const hs=co(new T.TorusGeometry(.4,.05,10,32),0xffd23f,ru.K,0,1.75,0,.016);hs.rotation.x=1.3;
/* Schuhkarton */
const KA=grp(70);co(new T.PlaneGeometry(20,20),0xf2a93b,KA,0,4,-3,0);boden(KA,0xd98d2b,20,12,2);const kr=new T.Group();KA.add(kr);kb(3.1,1.5,1.8,0xc98b52,kr,0,.75,0,.03,.034);const dk=kb(3.3,.42,2.0,0xe2483d,kr,0,1.62,0,.03,.034);schild(1.9,.62,'#ffffff',[['Gr. 42',170,.76]],kr,0,.78,.92);const kf=new T.Group();kf.position.set(-.2,1.84,.2);kr.add(kf);kb(1.0,.68,.36,0x3f7fc4,kf,0,.34,0,.08,.024);kb(.12,.69,.37,0xffd23f,kf,-.26,.34,0,.02,0);kb(.12,.69,.37,0xffd23f,kf,.26,.34,0,.02,0);co(new T.TorusGeometry(.15,.035,8,20,3.14),0x23283a,kf,0,.68,0,.012);
/* Apfelbaum bei Nacht */
const AP=grp(100);co(new T.PlaneGeometry(30,20),0x2a3a72,AP,0,6,-5,0);const mo=new T.Mesh(new T.CircleGeometry(.6,40),new T.MeshBasicMaterial({color:0xfff2b8}));mo.position.set(-1.7,6.4,-4.9);AP.add(mo);boden(AP,0x3f7a4c,30,16,2);zy(.3,.42,3.2,0x7a4a2a,AP,.7,1.6,-1.6,.03);[[.7,4.3,1.5],[-.4,3.9,1.0],[1.8,3.9,1.05],[.7,5.2,1.0]].forEach(([x,y,r])=>co(new T.SphereGeometry(r,26,20),0x3f9a52,AP,x,y,-1.7,.03));[[.1,3.6],[1.3,3.5],[.6,4.6],[-.6,4.2],[1.9,4.3],[1.0,5.4]].forEach(([x,y])=>co(new T.SphereGeometry(.15,14,12),0xe2483d,AP,x,y,-.25,.014));
{const m=co(new T.SphereGeometry(1,28,18),0x7a5236,AP,-.45,.02,.5,.0);m.scale.set(.95,.42,.6);const k=new T.Mesh(m.geometry,new T.MeshBasicMaterial({color:0x0d1017,side:T.BackSide}));k.scale.set(1.03,1.06,1.04);m.add(k)}kb(.12,1.5,.1,0x9a6238,AP,-.45,.85,-.05,.03,.016);const bs=kb(1.9,.66,.1,0xc98b52,AP,-.45,1.55,.02,.04,.026);schild(1.78,.56,'#d9a066',[['Bauernhof',128,.72]],AP,-.45,1.55,.078);[[-1.25,.55,0xffffff],[.35,.6,0xffd23f],[.55,1.0,0xff7fa8]].forEach(([x,z,c])=>{zy(.02,.02,.4,0x3f9a52,AP,x,.2,z,.008);for(let i=0;i<5;i++)co(new T.SphereGeometry(.07,10,8),c,AP,x+.1*Math.cos(i*1.257),.45+.1*Math.sin(i*1.257),z,.01);co(new T.SphereGeometry(.05,10,8),0xf08a2c,AP,x,.45,z+.05,.008)});
const S=[[0,'lauf'],[at(0,.4),'wach'],[at(1,0)-.05,'gleich'],[at(2,0)-.05,'wo'],[at(3,0)-.05,'weg'],[E[3]+.04,'autsch'],[at(4,0)-.05,'total'],[at(5,0)-.05,'wann'],[at(6,0)-.05,'jahre'],[E[6]+.04,'loop'],[at(7,0)-.03,'alles'],[at(8,0)-.05,'schlaf'],[at(9,0)-.05,'raus'],[at(10,0)-.05,'wer'],[at(11,0)-.05,'tafel'],[at(11,.42),'hof'],[at(12,0)-.05,'genau'],[at(13,0)-.05,'karton'],[E[13]+.05,'box'],[at(14,0)-.05,'reist'],[at(14,.5),'koffer'],[at(15,0)-.05,'warum'],[at(15,.42),'apfel'],[E[15]+.05,'stille'],[at(16,0)-.05,'weiter'],[at(16,.55),'lauf2'],[at(17,0)-.05,'folge'],[at(17,.55),'gewollt'],[E[17]+.1,'ende']];
start(S,(N,u,t,{o,w})=>{const d=D.findIndex(x=>t>=x.a-.03&&t<=x.b+.06),sp=d>=0?D[d].sp:'';const a={laune:'platt',t,o:sp=='m'?o:0,w,lx:.6},b={laune:'froh',t:t+.7,o:sp=='f'?o:0,w,lx:-.35};
 const nacht=1;he.intensity=1.35;su.intensity=1.3;let v=1;P.rotation.z=0;h.G.rotation.set(0,-.3,0);n.hand(0,-.75,1.2,.45);n.hand(1,.75,1.2,.45);n.K.rotation.set(0,0,.02*Math.sin(t*2));tr.forEach(m=>m.visible=false);n.G.rotation.y=.12;ru.steh();hs.visible=false;SC.visible=['tafel','folge'].includes(N);
 const hn=(z=0,y=0)=>cp(1.35,2.35+y,4.3-.25*u-z,1.35,2.12+y,-.5),nn=(z=0)=>cp(-1.2,2.5,4.3-.25*u-z,-1.3,2.12,-.7),alle=()=>cp(0,3.3,11.1-.35*u,0,2.65,-.5,42);
 if(N=='lauf'){b.laune='froh';b.o=.5;hn(.5)}
 else if(N=='wach'){a.laune='wut';n.hand(0,-.8,2.1+.05*Math.sin(t*20),.4,.2);n.hand(1,.8,2.1+.05*Math.cos(t*20),.4,-.2);nn(.2)}
 else if(N=='gleich')hn();
 else if(N=='wo'){a.laune='skeptisch';nn()}
 else if(N=='weg'){b.lx=0;hn(.5)}
 else if(N=='autsch'){a.lx=0;nn(.6)}
 else if(N=='total'){n.hand(1,.95,1.75,.4,-1.2,1);alle()}
 else if(N=='wann'){v=.35;b.laune='skeptisch';hn(.3)}
 else if(N=='jahre'){nn(.2)}
 else if(N=='loop'){v=0;b.laune='schreck';b.t=.5;P.rotation.z=u<.25?0:6.283*io((u-.25)/.6);b.o=u>.25&&u<.85?.9:0;cp(1.35,2.5,5.6,1.35,2.3,-.5)}
 else if(N=='alles'){v=0;b.laune='platt';b.lx=.8*Math.sin(u*4);hn(.3)}
 else if(N=='schlaf'){a.laune='zu';a.t=.5;n.hand(1,.35,2.0,.6,.6);nn(.1)}
 else if(N=='raus'){v=.4;b.laune='froh';b.lx=0;hn(.1)}
 else if(N=='wer'){a.laune='schreck';a.lx=0;nn(.4)}
 else if(N=='tafel'){v=.4;cp(1.35,1.75,2.9-.2*u,1.35,1.5,0)}
 else if(N=='hof'){he.intensity=1.7;su.intensity=1.9;ru.hand(0,-.75,.95,.35);ru.hand(1,.75,1.25+.12*Math.sin(t*10),.35);ga.position.set(-1.32,0,.62);ru.gesicht({laune:'froh',t,o:.35});cp(39.7,2.2,9.0-.4*u,39.8,1.35,-.5)}
 else if(N=='genau'){a.laune='schreck';a.lx=-.9;a.ly=.4;tr.forEach((m,i)=>{m.visible=true;const q=(u*.8+i*.5)%1;m.position.set(i?.5:-.5,.9-.5*q,.33)});nn(.3)}
 else if(N=='karton'){v=0;b.laune='skeptisch';b.lx=-.3;hn(.7)}
 else if(N=='box'){kf.visible=false;dk.position.y=1.62;cp(70,3.0,10.8-1.2*u,70,.55,0)}
 else if(N=='reist'){a.laune='skeptisch';a.lx=-.8;tr[0].visible=true;tr[0].position.set(-.5,.85-.25*u,.33);nn(.3)}
 else if(N=='koffer'){kf.visible=true;kf.position.y=1.84+2.5*(1-io(u/.18));cp(70,3.0,10.6-.3*u,70,.75,0)}
 else if(N=='warum'){v=0;b.laune='platt';b.lx=0;hn(.4)}
 else if(N=='apfel'){he.intensity=1.2;su.intensity=1.0;cp(100,2.6,mix(10.5,7.2,io(u/1.2)),mix(100,99.7,io(u/1.2)),mix(2.4,.95,io(u/1.2)),0)}
 else if(N=='stille'){a.laune='platt';a.lx=u>.45?.8:0;a.t=.4+u*.2;nn(.4+.6*u)}
 else if(N=='weiter'){a.laune='froh';a.lx=.7;n.hand(1,.75,1.9,.5,-.3);nn(.2)}
 else if(N=='lauf2'){v=1.5;b.laune='schreck';b.lx=-.8;hn(.4)}
 else if(N=='folge'){v=1.4;b.laune='schreck';a.laune='froh';n.hand(1,.85,2.0+.08*Math.sin(t*12),.4,-.2);alle()}
 else if(N=='gewollt'){he.intensity=1.7;su.intensity=1.9;hs.visible=true;ga.position.set(-1.32,0,.62);ru.hand(0,-.75,.95,.35);ru.hand(1,.75,1.2+.12*Math.sin(t*10),.35);ru.gesicht({laune:'froh',t,o:.2});cp(39.7,2.2,8.0-.3*u,39.6,1.35,-.3)}
 else{v=u<.5?1.4:0;b.laune=u<.5?'schreck':'platt';b.t=.5;b.lx=0;hn(.4+.5*u)}
 h.steh();if(v>0&&N!='loop'){h.lauf(t,24*Math.max(.5,v));h.G.position.y=-1.3+.04*Math.abs(Math.sin(t*24*v));h.G.rotation.z=.04*Math.sin(t*24*v)}else h.G.position.y=-1.3;RA.rotation.z=v>0?t*5.5*v:N=='loop'?6.283*io((u-.25)/.6):0;
 n.gesicht(a);h.gesicht(b);
},(N,u,K)=>{if(N=='lauf')K(120,170,'quietsch quietsch',u+.2,-3,GELB+'font-size:66px');if(N=='autsch')K(430,60,'…',u-.02,0,'font-size:120px;padding:0 60px 30px');if(N=='total')K(270,120,'Strecke: 0 m',u-.1,-3,ROT);if(N=='loop')K(300,150,'Erkenntnis',u-.3,-3,GELB);if(N=='hof')K(200,130,'laut Nulli',u-.1,-3,GRUEN);if(N=='box')K(430,130,'…',u-.05,0,'font-size:120px;padding:0 60px 30px');if(N=='koffer')K(290,170,'Gute Reise',u-.2,-3,GRUEN);if(N=='stille')K(430,60,'…',u-.1,0,'font-size:120px;padding:0 60px 30px');if(N=='lauf2')K(330,150,'Schneller.',u-.05,-3,ROT);if(['folge','gewollt','ende'].includes(N))K(180,130,'❤ Like + Folgen',N=='folge'?u-.1:1,-3,PINK)});
