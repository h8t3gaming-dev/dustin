import {T,cl,io,mix,cv,TM,co,D,A,E,at,s,cam,he,su,kb,zy,flach,schild,boden,cp,start,ROT,GRUEN,GELB,PINK} from '../buehne.js';import {gans,karpfen,opa} from '../figuren.js';
const BG=new T.Color(0x9fd8dc);s.background=BG;const grp=x=>{const g=new T.Group();g.position.x=x;s.add(g);return g},ku=(r,c,p,x,y,z,th=.016)=>co(new T.SphereGeometry(r,22,16),c,p,x,y,z,th);
/* Badezimmer */
const B=grp(0);{const t=cv(1024,1024,g=>{g.fillStyle='#8fd0d6';g.fillRect(0,0,1024,1024);g.strokeStyle='#b9e6e8';g.lineWidth=9;for(let i=0;i<=10;i++){g.beginPath();g.moveTo(i*102.4,0);g.lineTo(i*102.4,1024);g.moveTo(0,i*102.4);g.lineTo(1024,i*102.4);g.stroke()}g.fillStyle='#3f9aa6';g.fillRect(0,512,1024,40)});co(new T.PlaneGeometry(14,14),new T.MeshToonMaterial({map:t}),B,0,5.5,-2,0)}boden(B,0xe9dcc4,18,12,2);
kb(3.5,1.35,1.8,0xffffff,B,1.15,.82,-.3,.35,.03);kb(3.8,.2,2.05,0xf4f8fa,B,1.15,1.5,-.3,.09,.024);[-.2,2.5].forEach(x=>ku(.19,0xffd23f,B,x,.16,.45));
for(let i=0;i<40;i++){const w=i*2.4,fx=-.35+((i*37)%40)/40*3.0,fz=-.3+.72*Math.sin(w);if(fz>-.35&&Math.abs(fx-1.15)<.62)continue;ku(.15+.07*(i%3),0xffffff,B,-.35+((i*37)%40)/40*3.0,1.6+.05*(i%3),-.3+.72*Math.sin(w),.012)}
zy(.05,.05,1.1,0xd5dbe8,B,2.75,2.1,-1.0);kb(.5,.12,.14,0xd5dbe8,B,2.55,2.6,-.95);
const SF=new T.Group();SF.position.set(2.45,1.75,-.2);B.add(SF);[-1,1].forEach(q=>{const m=ku(1,0xa85f22,SF,q*.2,.35,0,.03);m.scale.set(.17,.42,.08);m.rotation.z=-q*.5});ku(.2,0xd98b35,SF,0,.0,0);
const EN=new T.Group();EN.position.set(.05,1.72,.35);B.add(EN);{const b=ku(.2,0xffd23f,EN,0,.12,0);b.scale.set(1.2,.8,1);ku(.14,0xffd23f,EN,.12,.34,0);const q=co(new T.ConeGeometry(.055,.13,12),0xf07a2a,EN,.29,.32,0,.01);q.rotation.z=-1.57;ku(.025,0x0d1017,EN,.17,.38,.12,0)}
{const w=new T.Group();w.position.set(-1.7,3.6,-1.95);B.add(w);kb(1.5,1.7,.1,0xb0713f,w,0,0,0,.05,.024);flach(1.25,1.45,0xdff4ff,w,0,0,.06)}
kb(1.5,.14,.12,0xb0713f,B,1.6,4.0,-1.9);const HT=kb(1.1,1.3,.1,0xe2483d,B,1.6,3.4,-1.82,.05,.022);kb(1.1,.18,.11,0xffffff,B,1.6,3.0,-1.81,.03,0);
/* Koffer */
const KO=new T.Group();B.add(KO);kb(.75,.6,.3,0x8b5fb8,KO,0,.32,0,.08,.024);kb(.78,.08,.32,0xffd23f,KO,0,.42,0,.02,.012);co(new T.TorusGeometry(.13,.035,8,18,Math.PI),0x3a2a22,KO,0,.62,0,.012);
/* Karten, Ofen, Foto */
const V=grp(60);co(new T.PlaneGeometry(14,14),0xc8463c,V,0,0,-1,0);{for(let i=0;i<40;i++){const m=new T.Mesh(new T.CircleGeometry(.12,5+i%2),new T.MeshBasicMaterial({color:i%3?0xd9665a:0xffd98a}));m.position.set(-3.5+(i*1.7)%7,-4+(i*2.3)%8.4,-.95);m.rotation.z=i;V.add(m)}}
const karte=(z,dy=0)=>cv(900,1100,g=>{g.fillStyle='#fffaf0';g.fillRect(0,0,900,1100);g.strokeStyle='#2f8f5a';g.lineWidth=22;g.strokeRect(34,34,832,1032);g.textAlign='center';g.fillStyle='#2f8f5a';g.font='900 76px Inter';g.fillText('Heiligabend',450,190);g.fillStyle='#8a7a60';g.font='700 52px Inter';g.fillText('Es gibt:',450,310);g.fillStyle='#c8322f';z.forEach(([t,q],i)=>{g.font=`900 ${q}px Inter`;g.fillText(t,450,520+i*185)});});
const KA=new T.Group(),KB=new T.Group();[[KA,karte([['GANS',230],['4 Kilo',150]])],[KB,karte([['KARPFEN',165],['BLAU',230]])]].forEach(([g,t])=>{V.add(g);kb(2.86,3.46,.08,0xfffaf0,g,0,0,-.05,.05,.03);flach(2.8,3.4,t,g,0,0,.0)});
const OF=grp(80);co(new T.PlaneGeometry(14,14),0xf0d9a8,OF,0,0,-1,0);kb(3.6,4.2,1,0xe8ecf2,OF,0,.2,-.4,.12,.03);kb(2.9,2.3,.1,0x23283a,OF,0,-.35,.12,.12,.024);const GL=flach(2.6,2.0,0xff8a2a,OF,0,-.35,.19);[-.45,.05].forEach(y=>kb(2.6,.05,.05,0x5a2a10,OF,0,y-.35,.22,.01,0));kb(2.4,.13,.14,0xb9c2d0,OF,0,1.05,.3,.05);[-1.3,1.3].forEach(x=>zy(.22,.22,.15,0x23283a,OF,x,1.75,.15).rotation.x=1.571);flach(1.5,.55,cv(600,220,g=>{g.fillStyle='#14161f';g.fillRect(0,0,600,220);g.fillStyle='#ff5a3c';g.font='900 170px Inter';g.textAlign='center';g.fillText('180°',310,170)}),OF,0,1.75,.12);
const FO=grp(100);co(new T.PlaneGeometry(14,14),0x7a5a9a,FO,0,0,-1.2,0);const PO=new T.Group();FO.add(PO);kb(3.0,3.7,.06,0xffffff,PO,0,0,-.75,.03,.028);flach(2.6,2.6,0x8fc7f0,PO,0,.3,-.71);flach(2.6,.6,0xffffff,PO,0,-.7,-.7);
const br=gans({schal:0x3f86d8});br.G.scale.setScalar(.85);br.G.position.set(100,-.95,-.4);s.add(br.G);[-1,1].forEach(q=>{const m=kb(.32,.24,.06,0x14161f,br.K,q*.2,.63,.47,.05,.01);m.rotation.y=q*.25});kb(.1,.05,.05,0x14161f,br.K,0,.66,.5,.01,0);
/* Tür mit Opa */
const TU=grp(120);co(new T.PlaneGeometry(16,14),0xffd98f,TU,0,5,-2,0);boden(TU,0xb0713f,18,12,2);kb(2.9,4.9,.3,0xffffff,TU,0,2.4,-1.9,.05,.028);flach(2.4,4.5,0x5a3a4a,TU,0,2.25,-1.73);[...Array(7)].forEach((_,i)=>ku(.11,[0xe2483d,0xffd23f,0x3fa66b][i%3],TU,-1.35+i*.45,5.05+.12*Math.sin(i*2),-1.6));
const op=opa({koch:true});s.add(op.G);const PF=new T.Group();s.add(PF);zy(.95,.8,.28,0x3a4256,PF,0,0,0,.024);zy(.86,.86,.02,0x23283a,PF,0,.15,0,0);[-1,1].forEach(q=>co(new T.TorusGeometry(.16,.045,8,18),0x3a4256,PF,q*1.05,.03,0,.014).rotation.x=1.571);[[-.4,.2],[.35,-.1],[0,.35],[.1,-.45],[-.35,-.3]].forEach(([x,z],i)=>{const m=ku(.17,i%2?0xf28a2c:0xc9d95a,PF,x,.24,z,.012);m.scale.y=.7});
/* Festtafel */
const F=grp(140);co(new T.PlaneGeometry(18,14),0x9a3a44,F,0,5,-4,0);{const x=co(new T.ConeGeometry(1.4,2.2,9),0x2f8f5a,F,2.6,3.0,-3.2,.028);co(new T.ConeGeometry(1.1,1.8,9),0x37a066,F,2.6,4.2,-3.2,.028);for(let i=0;i<12;i++)ku(.11,[0xe2483d,0xffd23f,0x5bb8f0][i%3],F,2.6+1.0*Math.sin(i*2.2)*(1-.05*i),2.3+.2*i,-2.2-.05*i,.012)}
kb(7,.3,3.6,0xffffff,F,0,1.2,0,.08,.028);kb(7,2.4,.2,0xf2f2f2,F,0,.0,1.75,.03,.02);const PL=zy(2.0,1.6,.14,0xdfe6ef,F,0,1.42,.2,.026);PL.scale.x=1.0;zy(1.7,1.7,.02,0xf6f9fc,F,0,1.5,.2,0);
[...Array(16)].forEach((_,i)=>{const w=i/16*6.283,m=ku(.2,i%4==1?0xffd23f:i%4==3?0xe2483d:0x4fae5a,F,1.72*Math.cos(w),1.6,.2+1.5*Math.sin(w),.014);m.scale.set(1.2,.55,.9)});
[-2.5,2.5].forEach(x=>{zy(.09,.11,1.0,0xfff3dc,F,x,1.85,-.6);const f=ku(.11,0xffb52e,F,x,2.5,-.6,0);f.scale.y=1.7;(F.fl=F.fl||[]).push(f)});
const HUT=[0x3fa66b,0xffd23f].map(c=>{const g=new T.Group();s.add(g);co(new T.ConeGeometry(.24,.55,20),c,g,0,.27,0,.018);ku(.08,0xffffff,g,0,.57,0,.012);return g});
const g1=gans(),k1=karpfen();s.add(g1.G,k1.G);
const S=[[0,'da'],[at(0,.62),'koffer'],[at(1,0)-.05,'auch'],[at(1,.42),'bad'],[at(2,0)-.05,'karte'],[at(3,0)-.05,'nett'],[at(4,0)-.05,'ofen'],[at(4,.55),'grad'],[at(5,0)-.05,'sauna'],[at(6,0)-.05,'fisch'],[at(6,.45),'karte2'],[at(7,0)-.05,'drink'],[at(8,0)-.05,'foto'],[at(9,0)-.05,'wie'],[at(10,0)-.05,'nie'],[at(10,.62),'schoen'],[at(11,0)-.2,'teil'],[at(11,.66),'teil2'],[at(12,0)-.35,'opa'],[at(13,0)-.05,'endlich'],[at(14,0)-.05,'mitte'],[at(15,0)-.1,'ehre'],[E[15]+.05,'platte'],[at(16,0)-.05,'folge'],[at(16,.5),'folge2'],[E[16]+.1,'ende']];
start(S,(N,u,t,{o,w})=>{const d=D.findIndex(x=>t>=x.a-.03&&t<=x.b+.06),sp=d>=0?D[d].sp:'';const a={laune:'froh',t,o:sp=='f'?o:0,w,lx:.6},b={laune:'platt',t:t+.9,o:sp=='k'?o:0,w,lx:-.6},p={laune:'froh',t:t+.4,o:sp=='m'&&d<16?o:0,w};
 g1.G.position.set(-1.15,0,.9);g1.G.rotation.set(0,.15,0);g1.K.rotation.set(0,0,.04*Math.sin(t*3));g1.steh();k1.G.position.set(1.15,1.52+.03*Math.sin(t*2.4),-.2);k1.G.rotation.set(0,-.15,0);k1.K.rotation.set(0,0,.03*Math.sin(t*2));k1.steh();EN.rotation.z=.12*Math.sin(t*2.2);SF.rotation.z=.25*Math.sin(t*3.5);KO.position.set(-1.95,0,1.0);HUT.forEach(h=>h.visible=false);PF.visible=false;op.G.visible=N=='opa'||N=='mitte';F.fl.forEach((f,i)=>f.scale.set(1,1.7+.25*Math.sin(t*13+i*2),1));
 const gn=(z=0)=>cp(-1.1,2.1,6.4-.25*u-z,-1.1,1.55,.9),fi=(z=0)=>cp(1.15,2.45,5.7-.25*u-z,1.15,1.85,-.2),bei=()=>cp(.1,2.6,9.9-.35*u,.1,1.5,.2,42),oz=(z=0)=>{op.G.position.set(120,0,-.6);cp(120,2.6,7.2-.25*u-z,120,2.0,-.6)};
 if(N=='da'){const k=cl(u/.25);g1.G.position.y=.5*Math.abs(Math.sin(u*9))*(u<1?1:.3);g1.hand(0,-.85,1.45,.15,.7+.3*Math.sin(t*18));g1.hand(1,.85,1.45,.15,-.7-.3*Math.sin(t*18));a.lx=0;gn(.5)}
 else if(N=='koffer'){a.lx=.8;bei()}
 else if(N=='auch'){b.laune='platt';fi(.3)}
 else if(N=='bad'){b.laune='froh';k1.hand(1,.95,.55,.3,-.9+.2*Math.sin(t*9));cp(1.3,2.7,8.0-.4*u,1.1,1.8,-.3)}
 else if(N=='karte'||N=='karte2'){KA.visible=N=='karte';KB.visible=!KA.visible;const q=N=='karte'?KA:KB;q.rotation.z=.05-.03*u;q.scale.setScalar(.9+.1*io(u/.2));cp(60,.0,6.6-.35*u,60,-.35,0)}
 else if(N=='nett'){b.laune='froh';k1.hand(0,-.45,.05,.55,.3);k1.hand(1,.45,.05,.55,-.3);fi(.1)}
 else if(N=='ofen'){GL.material.color.setHSL(.07,1,.52+.05*Math.sin(t*14));cp(80,.2,7.4-.5*u,80,-.1,0)}
 else if(N=='grad'){a.laune='froh';a.lx=0;g1.hand(1,.75,1.35,.35,-.5);gn(.9)}
 else if(N=='sauna'){b.laune='froh';b.t=u<1.1?1.85:.5;k1.K.rotation.z=.1;fi(.5)}
 else if(N=='fisch'){b.lx=0;k1.hand(1,.8,.6,.35,-.4);fi(.3)}
 else if(N=='drink'){a.laune=u<.35?'schreck':'froh';g1.hand(0,-.55,1.2,.6,.4);g1.hand(1,.55,1.2,.6,-.4);gn(.9)}
 else if(N=='foto'){br.gesicht({laune:'froh',t:.5,o:.15,w:.6});br.hand(0,-.8,1.4,.15,.6);PO.rotation.z=.04;cp(100,.2,7.0-.45*u,100,-.2,-.7)}
 else if(N=='wie'){b.laune='skeptisch';fi(.4)}
 else if(N=='nie'){a.laune='froh';a.lx=.4;a.ly=.5;g1.hand(0,-.4,1.0,.65,.4);g1.hand(1,.4,1.0,.65,-.4);gn(.4)}
 else if(N=='schoen'){a.laune='froh';a.t=u>.25?1.85:.5;g1.K.rotation.z=.12;g1.hand(0,-.4,1.0,.65,.4);g1.hand(1,.4,1.0,.65,-.4);gn(1.4)}
 else if(N=='teil'){b.lx=0;b.ly=.3;fi(.4)}
 else if(N=='teil2'){b.lx=u>.55?-.8:0;b.t=.5;fi(1.5)}
 else if(N=='opa'||N=='mitte'){PF.visible=true;PF.position.set(120,1.3,.45);op.hand(0,-.98,1.35,1.0,.3);op.hand(1,.98,1.35,1.0,-.3);if(N=='opa'){oz(-.6);op.G.position.z=-1.2+.6*io(u/.35)}else{p.laune='froh';p.lx=.0;oz(.9);op.K.rotation.z=.06*Math.sin(t*3)}}
 else if(N=='endlich'){g1.hand(0,-.85,1.5,.15,.6+.3*Math.sin(t*18));g1.hand(1,.85,1.5,.15,-.6-.3*Math.sin(t*18));b.laune='froh';a.lx=b.lx=0;bei()}
 else if(N=='ehre'){b.laune=a.laune='froh';b.lx=0;a.lx=.9;k1.hand(0,-.85,.75,.3,.5+.3*Math.sin(t*20));k1.hand(1,.85,.75,.3,-.5-.3*Math.sin(t*20));bei()}
 else{const vis=N!='platte';a.lx=b.lx=0;b.laune='froh';if(N=='ende'||(N=='folge2'&&u>1)){a.lx=.5;b.lx=-.5}
  g1.G.position.set(139.3,1.42,.35);g1.G.rotation.set(0,.12,0);k1.G.position.set(140.85,1.95,.35);k1.G.rotation.set(0,-.12,0);HUT.forEach((h,i)=>{h.visible=vis;const q=i?k1:g1;q.G.updateMatrixWorld(true);const v=new T.Vector3(i?.05:0,i?1.2:.95,.05);q.K.localToWorld(v);h.position.copy(v);h.rotation.z=i?-.15:.15});
  g1.hand(0,-.8,1.35,.15,.5+.25*Math.sin(t*10));k1.hand(1,.85,.65,.3,-.5-.25*Math.sin(t*10));
  if(!vis){cp(140,6.2-.4*u,6.4,140,1.3,.1,40)}else if(N=='folge2')cp(140,3.6,8.4-.4*u,140,2.1,.2);else cp(140,4.0,9.6-.4*u,140,1.9,0,42)}
 g1.G.visible=k1.G.visible=N!='platte';g1.gesicht(a);k1.gesicht(b);op.gesicht(p);
},(N,u,K)=>{if(N=='bad')K(330,150,'mit Whirlpool',u-.2,-3,GRUEN);if(N=='grad')K(330,130,'3 Stunden!',u,-3,GELB);if(N=='sauna')K(330,130,'Wellness',u-.3,-3,GRUEN);if(N=='foto')K(250,130,'Weihnachten 2025',u-.1,-3,GELB);if(N=='drink')K(360,130,'Prost!',u-.5,-3,GELB);if(N=='teil2')K(430,90,'…',u-.4,0,'font-size:120px;padding:0 60px 30px');if(N=='opa')K(300,110,'Der Gastgeber',u-.2,-3,ROT);if(N=='platte')K(290,170,'Der Ehrenplatz',u-.15,-3,GELB);if(['folge','folge2','ende'].includes(N))K(180,130,'❤ Like + Folgen',N=='folge'?u-.1:1,-3,PINK)});
