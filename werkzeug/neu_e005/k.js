import {T,cl,io,mix,cv,TM,co,D,A,E,at,s,cam,he,su,kb,zy,flach,schild,boden,cp,start,ROT,GRUEN,GELB,PINK} from '../buehne.js';import {nulli} from '../comic.js';import {rauchmelder} from '../figuren.js';
const BG=new T.Color(0x1c2546);s.background=BG;const grp=x=>{const g=new T.Group();g.position.x=x;s.add(g);return g},ku=(r,c,p,x,y,z,th=.016)=>co(new T.SphereGeometry(r,22,16),c,p,x,y,z,th);
/* Schlafzimmer */
const B=grp(0);{const t=cv(1024,1024,g=>{g.fillStyle='#4a5a94';g.fillRect(0,0,1024,1024);g.fillStyle='#5465a3';for(let i=0;i<14;i+=2)g.fillRect(i*73,0,73,1024)});co(new T.PlaneGeometry(16,12),new T.MeshToonMaterial({map:t}),B,0,4,-2.4,0)}boden(B,0x6b5a7a,18,12,2);
kb(16,.3,6,0x7684bd,B,0,6.95,.4,.03,.02).castShadow=false;
{const w=new T.Group();w.position.set(-1.75,4.4,-2.3);B.add(w);kb(1.7,2.0,.12,0xe6e2f2,w,0,0,0,.05,.024);flach(1.42,1.7,0x141c3c,w,0,0,.07);const m=new T.Mesh(new T.CircleGeometry(.3,32),new T.MeshBasicMaterial({color:0xfff0b8}));m.position.set(.2,.35,.08);w.add(m);[[-.4,.5],[-.3,-.1],[.45,-.35],[-.5,-.6]].forEach(([x,y])=>flach(.05,.05,0xffffff,w,x,y,.08));kb(.07,1.7,.05,0xe6e2f2,w,0,0,.1,.01,0);kb(1.42,.07,.05,0xe6e2f2,w,0,0,.1,.01,0)}
kb(3.5,2.3,.3,0xa86b3c,B,0,1.35,-1.9,.15,.03);kb(3.3,.8,4.2,0xf4f1ea,B,0,.75,.2,.15,.026);kb(2.0,.75,.5,0xffffff,B,0,1.6,-1.5,.2,.024);
const DE=kb(3.45,.6,2.9,0xf2703a,B,0,1.25,.95,.25,.03);kb(3.5,.3,.45,0xffd23f,B,0,1.45,-.38,.12,.024);kb(3.5,1.1,.2,0xf2703a,B,0,.75,2.4,.1,.024);[[-1,1.6],[.2,1.2],[1.1,1.8],[-.4,.5],[.9,.4]].forEach(([x,z])=>{const m=zy(.16,.16,.02,0xffd23f,B,x,1.56,z,0)});
const N1=grp(60);co(new T.PlaneGeometry(14,14),0x33406e,N1,0,0,-1.5,0);kb(6,.4,3,0xa86b3c,N1,0,-1.55,0,.05,.028);kb(3.3,1.9,.8,0xe2483d,N1,0,-.35,0,.25,.032);const UH=flach(2.8,1.35,cv(1120,540,g=>{g.fillStyle='#14161f';g.fillRect(0,0,1120,540);g.fillStyle='#ff5a3c';g.font='900 330px Inter';g.textAlign='center';g.fillText('03:00',560,390)}),N1,0,-.35,.42);[-1.1,1.1].forEach(x=>zy(.14,.14,.25,0x23283a,N1,x,-1.3,.1));kb(.9,.2,.4,0xffd23f,N1,0,.68,0,.08);
/* Küche gestern */
const Q=grp(100);{const t=cv(1024,1024,g=>{g.fillStyle='#ffe3a1';g.fillRect(0,0,1024,1024);g.strokeStyle='#f2c86c';g.lineWidth=10;for(let i=0;i<=8;i++){g.beginPath();g.moveTo(i*128,0);g.lineTo(i*128,1024);g.moveTo(0,i*128);g.lineTo(1024,i*128);g.stroke()}});co(new T.PlaneGeometry(16,14),new T.MeshToonMaterial({map:t}),Q,0,5,-2.2,0)}boden(Q,0xc98a55,18,12,2);kb(16,.3,6,0xfff6e0,Q,0,6.95,.4,.03,.02).castShadow=false;
kb(2.2,2.3,1.2,0xe8ecf2,Q,1.75,1.15,-1.5,.08,.028);kb(1.8,1.4,.1,0x23283a,Q,1.75,1.0,-.86,.08,.02);flach(1.5,1.1,0xff7a2a,Q,1.75,1.0,-.79);kb(2.6,2.2,1.1,0x3f8f86,Q,-1.9,1.1,-1.5,.06,.028);
const PZ=new T.Group();s.add(PZ);zy(.8,.7,.08,0xb9c2d0,PZ,0,0,0,.02);zy(.68,.68,.1,0x2a2320,PZ,0,.08,0,.018);[[-.3,.2],[.3,.1],[0,-.3],[.05,.35]].forEach(([x,z])=>zy(.13,.13,.03,0x4a2a22,PZ,x,.15,z,0));
const WO=[...Array(22)].map((_,i)=>{const m=co(new T.SphereGeometry(.3+.12*(i%3),16,12),[0x6f7280,0x8b8f9e,0x5a5d6a][i%3],s,0,0,0,.018);return m});
/* Straße mit Häusern */
const ST=grp(140);co(new T.PlaneGeometry(24,20),0x141c3c,ST,0,4,-3,0);boden(ST,0x39436a,24,14,2);const FE=[];[[-2.1,0x8a5a7a,3.6],[.1,0x5a7a9a,4.6],[2.2,0x9a7a5a,3.9]].forEach(([x,c,h],i)=>{kb(1.9,h,1.6,c,ST,x,h/2,-1.6,.04,.028);const d=co(new T.ConeGeometry(1.6,1.2,4),0x7a2f3a,ST,x,h+.6,-1.6,.026);d.rotation.y=Math.PI/4;for(let a=0;a<2;a++)for(let b=0;b<Math.floor(h)-1;b++){kb(.56,.66,.06,0xf4f1ea,ST,x-.42+a*.84,1.1+b*1.1,-.78,.02,.014);FE.push(flach(.42,.52,0x1c2546,ST,x-.42+a*.84,1.1+b*1.1,-.73))}});
/* Flur mit fünf Meldern */
const FL=grp(180);co(new T.PlaneGeometry(16,16),0x2c3768,FL,0,4,-1,0);
const n=nulli(),rm=rauchmelder(),r2=rauchmelder(),fu=[0,1,2,3].map(i=>rauchmelder({farbe:[0xf4f2ea,0xe9eef4,0xf6ecd8,0xf4f2ea][i]}));s.add(n.G,rm.G,r2.G);fu.forEach(f=>s.add(f.G));
/* Schlafmütze */
{const h=new T.Group();h.position.set(0,1.0,0);n.K.add(h);const a=co(new T.SphereGeometry(.5,26,16,0,7,0,1.4),0x3f6fd8,h,0,-.13,0,.02);a.scale.set(1.02,.95,.95);co(new T.TorusGeometry(.485,.085,12,30),0xffffff,h,0,-.06,0,.016).rotation.x=1.571;const z=co(new T.ConeGeometry(.3,.8,16),0x3f6fd8,h,.3,.45,0,.02);z.rotation.z=-1.0;ku(.13,0xffffff,h,.72,.62,0)}n.K.children.forEach(m=>{if(m.geometry&&m.geometry.type=='CapsuleGeometry'&&m.position.y>1.1)m.visible=false});
const LE=new T.Group();s.add(LE);[-.55,.55].forEach(x=>kb(.13,5.2,.13,0xffd23f,LE,x,2.6,0,.03,.018));for(let i=0;i<9;i++)kb(1.1,.1,.12,0xffd23f,LE,0,.5+i*.55,0,.02,.014);
const BA=new T.Group();s.add(BA);kb(.26,.42,.2,0x23283a,BA,0,0,0,.03,.014);kb(.27,.12,.21,0xffa52e,BA,0,.15,0,.02,0);[-.06,.06].forEach(x=>zy(.035,.035,.07,0xd5dbe8,BA,x,.25,0,.006));
const S=[[0,'hoch'],[at(0,.45),'blickt'],[at(1,0)-.05,'nein'],[at(2,0)-.05,'gepiepe'],[at(3,0)-.05,'batt'],[at(4,0)-.05,'uhr'],[at(5,0)-.05,'tag'],[at(6,0)-.05,'pizza'],[at(6,.5),'nix'],[at(7,0)-.05,'koch'],[E[7]+.04,'platt'],[at(8,0)-.05,'leiter'],[at(9,0)-.05,'teste'],[E[9]+.1,'alarm'],[E[9]+.8,'haus'],[at(10,0)-.08,'geht'],[at(11,0)-.15,'ruhe'],[E[11]+.3,'piep'],[at(12,0)-.05,'noch'],[at(13,0)-.05,'ichn'],[at(14,0)-.05,'wer'],[at(15,0)-.05,'fuenf'],[at(16,0)-.05,'welcher'],[at(17,0)-.05,'raten'],[E[17]+.25,'piep2'],[E[17]+.85,'kissen'],[at(18,0)-.05,'folge'],[at(18,.55),'folge2'],[E[18]+.15,'ende']];
start(S,(N,u,t,{o,w})=>{const d=D.findIndex(x=>t>=x.a-.03&&t<=x.b+.06),sp=d>=0?D[d].sp:'';const a={laune:'wut',t,o:sp=='m'&&d<18?o:0,w},b={laune:'platt',t:t+.9,o:sp=='k'?o:0,w,ly:-.4};
 const hell=['pizza','nix'].includes(N);he.intensity=hell?1.7:1.5;su.intensity=hell?1.9:1.45;he.color.setHex(hell?0xffffff:0xc4d0ff);BG.setHex(0x1c2546);
 n.G.position.set(0,.55,-1.0);n.G.rotation.set(0,0,0);n.K.rotation.set(0,0,0);n.haltung('sitz');n.hand(0,-.62,.95,.55);n.hand(1,.62,.95,.55);LE.visible=BA.visible=PZ.visible=false;WO.forEach(m=>m.visible=false);n.G.visible=true;
 rm.G.position.set(0,5.55,-1.0);rm.G.rotation.set(.28,0,0);rm.G.scale.setScalar(1);rm.K.position.set(0,0,0);rm.led(Math.max(0,Math.sin(t*2.6))**6);r2.G.position.set(100,5.5,-1.0);r2.G.rotation.set(.28,0,0);r2.G.visible=N=='nix'||N=='pizza';r2.led(0);fu.forEach(f=>{f.G.visible=false;f.led(0)});
 const bett=(z=0)=>cp(0,3.0,5.6-.3*u-z,0,2.45,-1),mel=(z=0)=>cp(0,4.9,4.6-.3*u-z,0,5.85,-1),rauch=(x,y,z,k=1)=>WO.forEach((m,i)=>{m.visible=true;const q=(t*.45+i/22)%1;m.position.set(x+.75*Math.sin(i*2.4+q*3)*(.5+q),y+4.2*q*k,z+.5*Math.cos(i*1.7));m.scale.setScalar(.45+.8*q)});
 const flur=()=>{rm.G.position.set(180,2.34,0);fu.forEach((f,i)=>{f.G.visible=true;f.G.position.set(180+[-1.1,1.1,-1.1,1.1][i],[3.94,3.94,.74,.74][i],0);f.G.scale.setScalar(.8);f.G.rotation.set(0,0,.05*Math.sin(t*2+i))});rm.G.rotation.set(0,0,0);rm.G.scale.setScalar(.82)};
 if(N=='hoch'){a.laune='schreck';a.t=.5;n.G.position.y=.55+.35*Math.max(0,Math.sin(cl(u/.35)*3.14));n.hand(0,-.95,1.9,.4,.3);n.hand(1,.95,1.9,.4,-.3);bett(.3)}
 else if(N=='blickt'){a.laune='schreck';a.ly=.9;cp(0,3.3,9.8-.4*u,0,3.5,-1,44)}
 else if(N=='nein'){mel()}
 else if(N=='gepiepe'){a.ly=.6;n.hand(1,.85,1.75,.5,-.2+.15*Math.sin(t*14));bett(.5)}
 else if(N=='batt'){b.laune='skeptisch';mel(.4)}
 else if(N=='uhr'){cp(60,.1,9.0-.7*u,60,-.6,0)}
 else if(N=='tag'){b.laune='platt';b.lx=u>.8?.7:0;mel(.2)}
 else if(N=='pizza'){n.haltung('steh');n.G.position.set(100,0,.2);a.laune='schreck';n.hand(0,-.6,1.35,.85,.3);n.hand(1,.6,1.35,.85,-.3);PZ.visible=true;PZ.position.set(100,1.4,1.15);rauch(100,1.7,.5);WO.forEach((m,i)=>{if(Math.abs(m.position.x-100)<.65&&m.position.y<3.4)m.position.z=-.75});b.laune='platt';cp(100,3.0,9.0-.4*u,100,3.1,0,42)}
 else if(N=='nix'){b.ly=-.9;rauch(100,3.6,-.6,.8);WO.forEach((m,i)=>{if(Math.abs(m.position.x-100)<1.2)m.position.z=-1.6});cp(100,4.9,5.2-.3*u,100,5.8,-1)}
 else if(N=='koch'){b.laune='skeptisch';mel(.6)}
 else if(N=='platt'){a.laune='platt';a.t=.5;bett(1.2)}
 else if(['leiter','teste','geht','alarm'].includes(N)){LE.visible=true;LE.position.set(-.95,0,-.1);LE.rotation.x=-.03;n.haltung('steh');n.G.position.set(-.95,3.35,.25);n.G.rotation.y=.35;n.K.rotation.y=.2;rm.G.position.set(1.05,5.1,-.4);rm.G.rotation.set(0,-.3,0);b.ly=0;b.lx=-.7;a.lx=.8;a.laune='froh';n.hand(1,.75,1.7,.6,-.4);
  if(N=='leiter'){BA.visible=u<.75;BA.position.set(mix(-.2,.75,io(u/.7)),mix(5.2,5.35,io(u/.7)),mix(.9,.15,io(u/.7)));cp(.1,5.0,9.2-.35*u,.1,4.6,0)}
  else if(N=='teste'){b.laune='froh';b.lx=0;cp(.9,5.3,4.9-.3*u,.95,5.45,-.4)}
  else if(N=='alarm'){b.laune='wut';b.o=1;b.lx=0;rm.led(1);const q=Math.sin(t*90)*.06;rm.K.position.set(q,-q*.6,0);a.laune='schreck';a.t=.5;n.K.rotation.z=.25;n.G.position.x-=.12;he.color.setHex(Math.sin(t*26)>0?0xff8a8a:0xffffff);cp(.1+q,5.0,9.4,.1+q,4.6,0)}
  else{b.laune='froh';b.lx=0;a.laune='platt';a.t=.5;a.lx=0;n.K.rotation.z=.12;cp(.1,5.0,8.9-.3*u,.1,4.65,0)}}
 else if(N=='haus'){cp(140,3.2,9.4-.4*u,140,3.0,-1,42)}
 else if(N=='ruhe'){a.laune='froh';a.t=1.85-.0;n.G.position.set(0,.45,-1.15);n.K.rotation.z=.1;bett(.4)}
 else if(N=='piep'){a.laune='platt';a.t=u<.35?1.85:.5;n.G.position.set(0,.45,-1.15);n.K.rotation.z=.1;bett(1.2)}
 else if(N=='noch'){a.ly=.7;n.hand(0,-.95,1.8,.4,.3);n.hand(1,.95,1.8,.4,-.3);bett(.5)}
 else if(N=='ichn'){b.laune='platt';rm.led(0);b.lx=u>.5?.7:0;mel(.4)}
 else if(N=='wer'){a.laune='skeptisch';a.ly=.6;bett(1)}
 else if(N=='fuenf'||N=='raten'||N=='piep2'){flur();b.ly=0;b.laune=N=='fuenf'?'platt':'froh';rm.led(0);const q=N=='piep2'&&u<.3?1:0;fu[1].led(q);cp(180,2.2,(N=='fuenf'?mix(6,10.8,io(u/.5)):10.8)-.3*u,180,2.15,0,42)}
 else if(N=='welcher'){a.laune='schreck';a.ly=.5;a.lx=.8*Math.sin(u*9);bett(.8)}
 else if(N=='kissen'){a.laune='platt';a.t=.5;n.G.position.y=.55-.85*io((u-.15)/.4);bett(1.0)}
 else{flur();b.ly=0;b.laune='froh';rm.led(0);const i=Math.floor(t*2.2)%4;fu.forEach((f,j)=>f.led(N!='ende'&&j==i?1:0));if(N=='ende')fu[2].led(u>.3&&u<.7?1:0);cp(180,2.2,(N=='folge2'?10.6:10.9)-.2*u,180,2.35,0,42)}
 FE.forEach((f,i)=>f.material.color.setHex(N=='haus'&&u>.06*((i*7)%FE.length)?0xffe28a:0x1c2546));
 const fg=N=='fuenf'?'platt':'froh';fu.forEach((f,i)=>f.gesicht({laune:fg,t:t+i*.7,lx:N=='raten'||N=='piep2'?(i%2?-.7:.7):0}));n.gesicht(a);rm.gesicht(b);r2.gesicht({laune:'platt',t:N=='nix'?.5:t,ly:-.9});
},(N,u,K)=>{if(N=='hoch')K(400,110,'PIEP!',u-.0,-4,ROT);if(N=='batt')K(330,130,'Batterie: 1 %',u-.3,-3,ROT);if(N=='pizza')K(360,110,'Gestern',u-.1,-3,GELB);if(N=='nix')K(330,170,'… nichts.',u-.3,-3,'');if(N=='alarm'){const q=20*Math.sin(u*70);K(170+q,190,'BIIIEEEP!',1,-4,ROT+'font-size:130px;')}if(N=='haus')K(220,150,'Gute Nacht, Nachbarn',u-.2,-3,GELB+'font-size:58px;');if(N=='piep')K(430,150,'Piep.',u-.12,-3,'');if(N=='piep2')K(400,150,'Piep.',u,-3,ROT);if(['folge','folge2','ende'].includes(N))K(180,70,'❤ Like + Folgen',N=='folge'?u-.1:1,-3,PINK)});
