import {T,cl,io,mix,cv,TM,co,D,A,E,at,s,cam,he,su,kb,zy,flach,schild,boden,cp,start,ROT,GRUEN,GELB,PINK} from '../buehne.js';import {nulli} from '../comic.js';import {keks,garnrolle} from '../figuren.js';
const BG=new T.Color(0x2a3350);s.background=BG;
const grp=x=>{const g=new T.Group();g.position.x=x;s.add(g);return g};
/* In der Dose */
const I=grp(0);{const t=cv(2048,512,g=>{g.fillStyle='#8f9dbd';g.fillRect(0,0,2048,512);for(let i=0;i<16;i++){g.fillStyle=i%2?'#a3b0cd':'#8391b3';g.fillRect(i*128,0,64,512)}g.fillStyle='#6f7da0';for(let i=0;i<4;i++)g.fillRect(0,70+i*130,2048,10)});co(new T.CylinderGeometry(5.2,5.2,5.6,64,1,true,Math.PI*.5,Math.PI),new T.MeshToonMaterial({map:t,side:2}),I,0,2.8,1.4,0).castShadow=false}
{const f=co(new T.CircleGeometry(5.2,48),0x5d6a8f,I,0,0,1.4,0);f.rotation.x=-1.571}const DE=co(new T.CylinderGeometry(5.3,5.3,.4,48),0x34406a,I,0,5.75,1.4,0);DE.castShadow=false;const SP=new T.Mesh(new T.PlaneGeometry(9,.14),new T.MeshBasicMaterial({color:0xfff2b8}));SP.position.set(0,5.42,-2.6);I.add(SP);
const knopf=(x,y,z,c,r=.3,rx=-1.35,rz=0)=>{const g=new T.Group();g.position.set(x,y,z);g.rotation.set(rx,0,rz);I.add(g);zy(r,r,.09,c,g,0,0,0,.016).rotation.x=1.571;[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>{const m=new T.Mesh(new T.CircleGeometry(r*.13,14),new T.MeshBasicMaterial({color:0x0d1017}));m.position.set(a*r*.25,b*r*.25,.052);g.add(m)})};
[[-2.3,.1,1.4,0xe2483d],[-1.9,.12,2.0,0xffd23f],[2.3,.1,1.9,0x3fa66b],[1.9,.1,2.4,0x5bb8f0],[.1,.08,2.2,0xff7fa8],[2.9,.12,1.0,0xffffff],[-2.9,.1,.7,0x5bb8f0]].forEach(([x,y,z,c],i)=>knopf(x,y,z,c,.24+.05*(i%3),-1.45,i));
/* Nadelkissen, Rollen, Maßband */
const NK=new T.Group();NK.position.set(-2.55,0,-.9);I.add(NK);{const m=co(new T.SphereGeometry(1,30,20),0xe2483d,NK,0,.72,0,.03);m.scale.y=.75}co(new T.ConeGeometry(.35,.3,6),0x3fa66b,NK,0,1.5,0,.018);[[-.5,1.3,.4,0xffd23f],[.45,1.35,.3,0xffffff],[.1,1.3,.65,0x5bb8f0],[-.2,1.55,-.1,0xff7fa8]].forEach(([x,y,z,c])=>{const g=new T.Group();g.position.set(x,y,z);g.rotation.set(z*.6,0,-x*.8);NK.add(g);zy(.018,.018,.55,0xd5dbe8,g,0,.2,0,.008);co(new T.SphereGeometry(.08,12,10),c,g,0,.5,0,.01)});
[[2.6,0x3f86d8,-1.0],[2.6,0x3fa66b,-1.0]].forEach(([x,c,z],i)=>{const g=new T.Group();g.position.set(x+.1*i,i*1.12,z);I.add(g);zy(.62,.62,.14,0xe0ac66,g,0,.07,0);zy(.48,.48,.86,c,g,0,.55,0);zy(.62,.62,.14,0xe0ac66,g,0,1.04,0)});
const kk=keks({}),ga=garnrolle(),bu=keks({farbe:0x9a5a2c,arm:0x5a3018,chips:false,loecher:true});s.add(kk.G,ga.G,bu.G);
const LO=new T.Group();kk.K.add(LO);[[-.45,.18],[.45,.18]].forEach(([x,y])=>{[[.1,0xffffff],[.075,0xe2483d],[.045,0xffffff],[.02,0xe2483d]].forEach(([r,c],i)=>{const m=new T.Mesh(new T.CircleGeometry(r,22),new T.MeshBasicMaterial({color:c}));m.position.set(x,y,.36*Math.sqrt(.82**2-x*x-(y-.45)**2)+.03+i*.004);LO.add(m)})});
const NA=new T.Group();s.add(NA);zy(.03,.012,1.5,0xd5dbe8,NA,0,0,0,.014);const oe=co(new T.TorusGeometry(.06,.02,8,16),0xd5dbe8,NA,0,.8,0,.01);oe.scale.y=1.6;
/* Küche mit Opa */
const Q=grp(40);{const t=cv(1024,1024,g=>{g.fillStyle='#ffe3a1';g.fillRect(0,0,1024,1024);g.strokeStyle='#f2c86c';g.lineWidth=10;for(let i=0;i<=8;i++){g.beginPath();g.moveTo(i*128,0);g.lineTo(i*128,1024);g.moveTo(0,i*128);g.lineTo(1024,i*128);g.stroke()}});co(new T.PlaneGeometry(18,18),new T.MeshToonMaterial({map:t}),Q,0,6,-3,0)}
kb(3.2,1.5,.6,0x3f8f86,Q,-2.2,5.3,-2.7,.05,.03);kb(3.2,1.5,.6,0x3f8f86,Q,2.4,5.3,-2.7,.05,.03);[-1.0,1.2].forEach(x=>co(new T.SphereGeometry(.09,12,10),0xffd23f,Q,x,4.85,-2.36,.012));
kb(9,.25,3.2,0xb0713f,Q,0,1.25,.9,.05,.03);kb(9,3.2,.2,0x8a5430,Q,0,-.45,2.2,.03,.02);
const op=nulli({haut:0xf2b98f,pulli:0x6f8f5a,hose:0x5a4a3a});op.G.position.set(0,.95,-1.1);Q.add(op.G);{const K=op.K;[-1,1].forEach(q=>{[[.5,.75,.2],[.54,.52,.17],[.42,.98,.17]].forEach(([x,y,r])=>co(new T.SphereGeometry(r,16,12),0xf4f4f4,K,q*x,y,-.05,.018));const m=co(new T.TorusGeometry(.215,.025,8,30),0x23283a,K,q*.22,.62,.53,.006);m.rotation.y=q*.3;const b=co(new T.CapsuleGeometry(.075,.2,6,10),0xf4f4f4,K,q*.13,.395,.5,.014);b.rotation.set(0,0,q*1.25)});kb(.08,.03,.03,0x23283a,K,0,.63,.58,.01,0);const na=co(new T.SphereGeometry(.09,16,12),0xe89a72,K,0,.47,.56,.014)}
const DO=new T.Group();DO.position.set(0,1.38,1.1);Q.add(DO);{const t=cv(2048,420,g=>{g.fillStyle='#c8322f';g.fillRect(0,0,2048,420);g.fillStyle='#ffe3a1';g.fillRect(0,20,2048,22);g.fillRect(0,378,2048,22);g.textAlign='center';g.font='900 190px Inter';g.fillStyle='#fff6e0';g.fillText('KEKSE',1024,275);[620,1428].forEach(x=>{g.fillStyle='#e3a857';g.beginPath();g.arc(x,210,75,0,7);g.fill();g.fillStyle='#5a3320';[[-30,-20],[25,-32],[5,18],[-35,30],[38,25]].forEach(([a,b])=>{g.beginPath();g.arc(x+a,210+b,12,0,7);g.fill()})})});const m=co(new T.CylinderGeometry(1.12,1.12,1.0,56),new T.MeshToonMaterial({map:t}),DO,0,.5,0,.028);m.rotation.y=Math.PI}
const DD=new T.Group();DO.add(DD);zy(1.18,1.18,.24,0xc8322f,DD,0,1.08,0,.028);zy(.9,.9,.03,0xffe3a1,DD,0,1.21,0,0);
const TA=new T.Group();Q.add(TA);zy(.27,.22,.5,0xffffff,TA,0,0,0,.02);co(new T.TorusGeometry(.15,.04,8,20),0xffffff,TA,.32,0,0,.014);zy(.23,.23,.02,0x5b3a26,TA,0,.25,0,0);
const HK=new T.Group();Q.add(HK);{const m=co(new T.CylinderGeometry(.27,.27,.1,28),0xe3a857,HK,0,0,0,.018);m.rotation.x=1.571;[[-.1,.08],[.1,.1],[0,-.08],[-.14,-.1],[.13,-.06]].forEach(([x,y])=>co(new T.SphereGeometry(.04,10,8),0x5a3320,HK,x,y,.05,0))}
const kr=[...Array(12)].map((_,i)=>co(new T.SphereGeometry(.035+.015*(i%3),8,6),0xd99a48,Q,0,0,0,.008));
const S=[[0,'fall'],[at(0,.42),'hallo'],[at(1,0)-.05,'welche'],[at(2,0)-.05,'steht'],[at(2,.4),'dose'],[at(3,0)-.05,'seit'],[at(3,.64),'rolle'],[at(4,0)-.05,'passiert'],[at(5,0)-.1,'opa'],[at(6,0)-.05,'alle'],[at(7,0)-.05,'schnell'],[at(7,.5),'kaffee'],[at(8,0)-.05,'deckel'],[at(8,.45),'moment'],[E[8]+.05,'auf'],[at(9,0)-.05,'lecker'],[E[9]+.02,'starr'],[at(10,0)-.02,'nee'],[E[10]+.05,'zu'],[at(11,0)-.05,'blick'],[at(12,0)-.05,'doch'],[at(13,0)-.05,'lebk'],[at(14,0)-.05,'welcher'],[at(15,0)-.05,'hinten'],[E[15]+.03,'zoom'],[at(16,0)-.05,'istk'],[at(17,0)-.05,'ja'],[E[17]+.08,'naeher'],[at(18,0)-.05,'weh'],[E[18]+.05,'schluck'],[at(19,0)-.05,'folge'],[at(19,.62),'knoepfe'],[E[19]+.1,'ende']];
start(S,(N,u,t,{o,w})=>{const d=D.findIndex(x=>t>=x.a-.03&&t<=x.b+.06),sp=d>=0?D[d].sp:'';const a={laune:'platt',t,o:sp=='k'?o:0,w,lx:.6},b={laune:'platt',t:t+.8,o:sp=='f'?o:0,w,lx:-.5},c={laune:'platt',t:t+1.6,o:d==18?o:0,w},p={laune:'froh',t:t+.3,o:d==9||d==10?o:0,w};
 const ku=['dose','opa','kaffee','auf','lecker','starr','nee'].includes(N),off=N=='deckel'||N=='moment';he.intensity=ku?1.7:off?1.7:1.5;su.intensity=ku?1.9:off?1.9:1.3;BG.setHex(0x2a3350);op.G.visible=DO.visible=true;SP.visible=off;DE.visible=!0;DE.rotation.z=off?.05:0;LO.visible=NA.visible=false;
 kk.G.position.set(-1.0,0,1.2);kk.G.rotation.set(0,.18,0);kk.K.rotation.set(0,0,.03*Math.sin(t*3));ga.G.position.set(1.05,0,1.0);ga.G.rotation.set(0,-.2,0);ga.K.rotation.z=.02*Math.sin(t*2.2);bu.G.position.set(.05,0,-1.6);bu.G.rotation.set(0,Math.PI*.82,0);bu.G.scale.setScalar(.9);
 [kk,ga,bu].forEach(f=>{const x=f.sx+.28;f.haltung('steh');f.hand(0,-x,f.sy-.35,.2);f.hand(1,x,f.sy-.35,.2)});
 op.hand(0,-.75,1.45,.95);op.hand(1,.75,1.45,.95);op.K.rotation.set(0,0,0);DD.position.set(0,0,0);DD.rotation.set(0,0,0);TA.visible=HK.visible=false;kr.forEach(m=>m.visible=false);
 const kn=(z=0)=>cp(-1.0,1.5,5.5-.25*u-z,-1.0,1.0,1.2),gn=(z=0)=>cp(1.05,1.75,5.7-.25*u-z,1.05,1.2,1.0),alle=()=>cp(0,2.3,10.7-.35*u,0,1.15,.6,42),on=(z=0)=>{DO.visible=false;cp(40,3.4,4.4-.2*u-z,40,2.75,-1)},kr2=(y,k)=>kr.forEach((m,i)=>{m.visible=true;const q=(t*1.6+i*.083*k)%1;m.position.set(.35*Math.sin(i*4.1)*(1+q),y-1.1*q,-.35+.1*Math.cos(i*3))});
 if(N=='fall'){const k=cl(u/.3);kk.G.position.x=-1.0+.45*(1-k);kk.G.position.y=2.2*(1-k*k)+(k>=1?.25*Math.abs(Math.sin((u-.3)*11))*Math.exp(-(u-.3)*6):0);kk.G.rotation.z=(1-k)*.8;a.laune='schreck';a.t=.5;kk.hand(0,-1.05,1.45,.3);kk.hand(1,1.05,1.45,.3);b.lx=-.9;b.laune='skeptisch';alle()}
 else if(N=='hallo'){a.laune='froh';a.lx=.8*Math.sin(u*6);kk.hand(1,.95,1.35+.1*Math.sin(t*14),.3);kn()}
 else if(N=='welche'){gn()}
 else if(N=='steht'){a.laune='skeptisch';a.ly=.8;kk.hand(1,.9,1.5,.3,-.2,1);kn(.2)}
 else if(N=='dose'){op.G.visible=false;cp(40,2.5,9.0-.7*u,40,1.35,1)}
 else if(N=='seit'){b.laune='platt';gn(.2)}
 else if(N=='rolle'){b.laune='skeptisch';ga.hand(0,-.75,.95,.45,.4);ga.hand(1,.75,.95,.45,-.4);gn(-.3)}
 else if(N=='passiert'){a.laune='skeptisch';kk.hand(0,-.45,.75,.55);kk.hand(1,.45,.75,.55);kn(.2)}
 else if(N=='opa'){p.laune='froh';p.o=.3+.3*Math.sin(t*22);HK.visible=true;op.hand(1,.62,1.85,.45);HK.position.set(.62,3.05,-.45);kr2(3.0,1);on()}
 else if(N=='alle'){a.laune='schreck';kk.hand(0,-.55,.95,.5);kk.hand(1,.55,.95,.5);kn(.7)}
 else if(N=='schnell'){b.laune='platt';b.ly=-.4;gn(.2)}
 else if(N=='kaffee'){p.laune='zu';p.t=.5;TA.visible=true;TA.position.set(.45,2.85+.05*Math.sin(t*3),-.3);op.hand(1,.8,1.85,.6);on(-.2)}
 else if(N=='deckel'){a.ly=b.ly=.9;a.laune='schreck';b.laune='froh';ga.hand(0,-.85,1.75,.3,.2,1);alle()}
 else if(N=='moment'){b.laune='froh';b.lx=0;b.ly=.6;ga.hand(0,-.4,.85,.6);ga.hand(1,.4,.85,.6);gn(.3)}
 else if(N=='auf'){const k=io(u/.3);DD.position.set(.9*k,1.5*k,0);DD.rotation.z=-.7*k;op.hand(1,1.0,1.7+1.0*k,1.4);p.ly=-.7;cp(40,3.4,9.6,40,2.2,0)}
 else if(N=='lecker'){p.ly=-.6;p.laune='froh';op.K.rotation.x=.12;on(.1)}
 else if(N=='starr'){p.ly=-.8;p.laune='froh';p.t=.5;op.K.rotation.x=.14;on(.4)}
 else if(N=='nee'){p.laune='platt';p.ly=-.5;op.K.rotation.x=.14;op.K.rotation.z=.08*io(u/.4);on(.6)}
 else if(N=='zu'){a.laune='platt';b.laune='froh';b.lx=0;alle()}
 else if(N=='blick'){b.laune=u>.9?'froh':'zu';b.t=.5;b.lx=0;ga.hand(0,-.35,.8,.62);ga.hand(1,.35,.8,.62);gn(.3)}
 else if(N=='doch'){a.laune='wut';kk.hand(0,-.98,1.3+.07*Math.sin(t*20),.35);kk.hand(1,.98,1.3+.07*Math.cos(t*20),.35);kn(.1)}
 else if(N=='lebk'){b.laune='skeptisch';gn(.4)}
 else if(N=='welcher'){a.laune='skeptisch';kn(.3)}
 else if(N=='hinten'){b.lx=-.9;ga.hand(0,-.95,1.05,.0,.9,1);cp(.4,2.0,7.4-.3*u,.35,1.3,0)}
 else if(N=='zoom'){kk.G.visible=ga.G.visible=false;cp(.05,1.4,4.6-1.6*io(u/.4),.05,1.0,-1.6)}
 else if(N=='istk'){a.lx=.3;a.laune='skeptisch';kn(.4)}
 else if(N=='ja'){b.lx=0;gn(1.1)}
 else if(N=='naeher'){bu.G.rotation.y=mix(Math.PI*.82,0,io(u/.45));c.laune='platt';c.t=.5;cp(.05,1.4,3.4-.3*u,.05,1.0,-1.6)}
 else if(N=='weh'){bu.G.rotation.y=0;c.laune='platt';cp(.05,1.4,2.9-.25*u,.05,.98,-1.6)}
 else if(N=='schluck'){a.laune='schreck';a.t=.5;a.lx=u>.35?.8:0;kk.hand(0,-.4,.8,.55);kk.hand(1,.4,.8,.55);kn(.9+.4*u)}
 else if(N=='folge'){bu.G.rotation.y=0;bu.G.position.set(.05,0,-1.3);c.laune='froh';bu.hand(1,1.05,1.3+.08*Math.sin(t*12),.2);a.laune='schreck';a.lx=.8;b.laune='froh';NA.visible=true;NA.position.set(.18,1.5,1.45);NA.rotation.z=.5;ga.hand(0,-.75,1.15,.45);alle()}
 else{LO.visible=true;a.laune='schreck';a.t=.5;a.lx=N=='ende'?0:.7;b.laune='froh';NA.visible=true;const k=.12*Math.sin(t*(N=='ende'?5:9));NA.position.set(.12+k,.95,1.75);NA.rotation.z=1.45;ga.hand(0,-.42+k,.95,.7);cp(-.02,1.8,8.9-.4*u,-.02,1.0,1,42)}
 if(!['zoom','naeher','weh'].includes(N))kk.G.visible=ga.G.visible=true;else kk.G.visible=ga.G.visible=false;
 kk.gesicht(a);ga.gesicht(b);bu.gesicht(c);op.gesicht(p);
},(N,u,K)=>{if(N=='fall')K(330,170,'Neuzugang',u-.3,-3,GELB);if(N=='dose')K(370,240,'KEKSE!',u-.05,-3,GELB);if(N=='seit')K(330,120,'seit 1987',u-.3,-3,GELB);if(N=='opa')K(330,130,'Der Täter',u-.1,-3,ROT);if(N=='moment')K(320,120,'Highlight',u-.1,-3,GRUEN);if(N=='starr')K(430,60,'…',u-.02,0,'font-size:120px;padding:0 60px 30px');if(N=='zu')K(400,170,'Klack.',u-.02,-3,'');if(N=='zoom')K(290,170,'Lebkuchen?',u-.2,-3,ROT);if(N=='schluck')K(430,60,'…',u-.05,0,'font-size:120px;padding:0 60px 30px');if(['folge','knoepfe','ende'].includes(N))K(180,130,'❤ Like + Folgen',N=='folge'?u-.1:1,-3,PINK)});
