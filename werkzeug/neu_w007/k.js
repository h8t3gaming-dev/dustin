import {T,cl,io,mix,cv,co,D,A,E,at,s,kb,zy,flach,schild,boden,start,ROT,GRUEN,GELB,PINK,nulli,ku,ei,gs,grp,wolke,baum,tanne,haus,wer,ka,reset,B} from '../steuer.js';
s.background=new T.Color(0x9fdcf5);
/* Wald + Stadt */
const G1=grp();boden(G1,0x86c86a,70,46,4);const WA=grp();for(let i=0;i<34;i++){const x=-9+(i*2.7)%18,z=-5.2-(i%4)*1.7;(i%3?tanne:baum)(WA,x,z,1.25+.3*(i%3),[0x2f7d52,0x3b8f5e,0x4fa04f][i%3])}wolke(s,-2.6,9.6,-13,1.1);wolke(s,3.2,10.6,-13,.9);
const HS=grp();[[-3.0,2.6,0xf2b84a],[-.6,3.0,0xe8876a],[1.8,2.5,0x5b8fd8]].forEach(([x,h,c])=>haus(HS,x+.6,-3.4,1.9,h,c));
/* Edelbaum k: Krone, Kette, roter Teppich, Absperrung */
const mk=(p,x,z,c,rinde,sc)=>{const g=grp(x,0,z,p),k=grp(0,0,0,g);zy(.5,.66,2.7,rinde,k,0,1.35,0,.03);const L=[[0,3.7,1.25],[-1.0,3.2,.85],[1.0,3.25,.88],[0,4.5,.95]].map(([a,b,r],i)=>ku(r,c[i%2],k,a,b,-.2,.03));g.scale.setScalar(sc);return{g,k,L}};
const EB=mk(s,1.15,0,[0x5bc06a,0x6fd07c],0xc79a62,1),eg=gs(EB.k,0,1.75,.66,1.12,0xc79a62);{zy(.55,.5,.3,0xffd23f,EB.k,0,5.5,0,.022);for(let i=0;i<5;i++){const a=(i-2)*.23;co(new T.ConeGeometry(.13,.4,4),0xffd23f,EB.k,a,5.8,.12,.016)}const r=co(new T.TorusGeometry(.67,.07,10,36),0xffd23f,EB.k,0,.72,0,.016);r.rotation.x=1.35;const e=new T.Mesh(new T.CircleGeometry(.24,30),B(0x0d1017));e.position.set(0,.55,.77);EB.k.add(e);const e2=new T.Mesh(new T.CircleGeometry(.2,30),B(0xffd23f));e2.position.set(0,.55,.78);EB.k.add(e2);flach(.3,.3,cv(128,128,g=>{g.fillStyle='#ffd23f';g.fillRect(0,0,128,128);g.fillStyle='#0d1017';g.font='900 120px Inter';g.textAlign='center';g.fillText('€',64,108)}),EB.k,0,.55,.79)}
const AB=grp(1.15,0,0);{const t=kb(2.6,.04,2.6,0xc92a3a,AB,0,.02,1.1,.02,.02);[-1.15,1.15].forEach(x=>{zy(.05,.05,1.1,0xffd23f,AB,x,.55,1.9,.014);ku(.1,0xffd23f,AB,x,1.14,1.9,.014)});const c=new T.CatmullRomCurve3([[-1.15,1.05],[-.6,.72],[0,.62],[.6,.72],[1.15,1.05]].map(p=>new T.Vector3(p[0],p[1],1.9)));co(new T.TubeGeometry(c,24,.055,8),0xe2483d,AB,0,0,0,.014)}
/* Waldbaum f */
const WB=mk(s,-1.35,-.5,[0x2f7d52,0x3b8f5e],0x8a5f42,1),wg=gs(WB.k,0,1.75,.66,1.12,0x8a5f42);
const EH=grp(-1.35,0,-.5);{const g=grp(.95,3.55,.95,EH);ei(.2,.26,.18,0xc2622e,g,0,0,0,.016);ku(.17,0xc2622e,g,0,.36,.05,.016);[-1,1].forEach(q=>{co(new T.ConeGeometry(.05,.16,8),0xc2622e,g,q*.1,.55,.05,.01);const m=new T.Mesh(new T.CircleGeometry(.035,12),B(0x0d1017));m.position.set(q*.07,.4,.23);g.add(m)});const sw=ei(.14,.36,.12,0xe07a3c,g,-.3,.2,-.05,.016);sw.rotation.z=.4;ku(.08,0x7a4a2a,g,0,.05,.22,.01)}
const n=nulli();s.add(n.G);
/* fünf Preisschild-Bäume */
const FU=grp();const FB=[-1.7,-.85,0,.85,1.7].map((x,i)=>{const b=mk(FU,x,1.5-(i%2)*1.3,[0x5bc06a,0x6fd07c],0xc79a62,.5);schild(.98,.4,'#ffd23f',[['20.000 €',84,.7]],b.g,0,1.7,1.35);return b});
/* Grube im Schnitt */
const GR=grp(60,0,0);kb(9,6,1,0x9a6a42,GR,0,-3,-1,.02,.03);boden(GR,0x86c86a,9,1.2,-.9,.03);{const h=kb(3.6,3.9,.3,0x6a4426,GR,0,-1.95,-.55,.05,.03);kb(3.4,.9,.3,0xb9c2cf,GR,0,-3.35,-.4,.04,.02);[-1.3,-.8,-.2,.4,1.0].forEach((x,i)=>ei(.34,.24,.2,[0x9aa6c0,0xc9d3e6][i%2],GR,x,-3.0+.12*(i%2),-.2,.018));/* Kellerwohnung */kb(1.3,.45,.5,0xe2483d,GR,-.75,-2.35,.1,.08,.02);kb(1.3,.6,.18,0xe2483d,GR,-.75,-2.05,-.12,.08,.02);zy(.04,.04,1.1,0xffd23f,GR,.95,-2.2,.1,.012);co(new T.ConeGeometry(.3,.35,16),0xffe9a0,GR,.95,-1.55,.1,.016);kb(.85,.55,.06,0x14161f,GR,.05,-1.05,-.3,.02,.016);flach(.72,.42,0x7fd8ff,GR,.05,-1.05,-.25)}
const GB=mk(GR,0,-.7,[0x5bc06a,0x6fd07c],0xc79a62,.78),gg=gs(GB.k,0,1.75,.66,1.12,0xc79a62);[[-.35,-.5],[0,-.65],[.35,-.45]].forEach(([x,y],i)=>{const m=zy(.05,.1,.8,0xc79a62,GR,x*.8,-.35,-.25,.014);m.rotation.z=(i-1)*.4});schild(1.5,.42,'#ffd23f',[['61 m³',140,.8]],GR,0,-3.72,.1);
/* Geld, Wasser, Zeitung, Hund */
const GE=[...Array(14)].map(()=>{const g=new T.Group();s.add(g);kb(.62,.32,.03,0x7be08f,g,0,0,0,.01,.014);return g});
const WS=grp();{const m=new T.Mesh(new T.BoxGeometry(16,1,9),new T.MeshBasicMaterial({color:0x4aa8ee,transparent:true,opacity:.8}));m.position.set(0,-.5,-.2);WS.add(m)}const ENT=grp(-.9,0,2.6);{ei(.4,.28,.28,0xffd23f,ENT,0,.2,0,.018);ku(.22,0xffd23f,ENT,.25,.58,0,.018);const c=co(new T.ConeGeometry(.08,.22,8),0xff8a2a,ENT,.52,.55,0,.012);c.rotation.z=-1.57;ku(.035,0x0d1017,ENT,.32,.65,.2,0)}
const ZT=grp(0,1.5,1.2);kb(2.9,3.7,.06,0xf4efe2,ZT,0,0,-.04,.02,.03);flach(2.8,3.6,cv(1120,1440,g=>{g.fillStyle='#f4efe2';g.fillRect(0,0,1120,1440);g.fillStyle='#0d1017';g.textAlign='center';g.font='900 110px Inter';g.fillText('LESERBRIEF',560,150);g.fillRect(60,190,1000,10);g.font='900 150px Inter';g.fillText('„April-',560,390);g.fillText('scherz“',560,550);g.fillStyle='#b9b2a0';for(let i=0;i<13;i++)g.fillRect(80,640+i*56,i%4==3?600:960,24)}),ZT,0,0,0);
const HU=grp(2.6,0,1.2),HK=grp(0,0,0,HU);{const c=0xe0b070;const b=ei(.62,.34,.3,c,HK,0,.72,0,.022);const h=grp(-.62,1.15,.05,HK);ku(.34,c,h,0,0,0,.022);ei(.22,.16,.18,0xf4dcb0,h,-.28,-.08,.05,.016);ku(.07,0x0d1017,h,-.5,-.02,.06,0);[-1,1].forEach(q=>{const m=ei(.1,.26,.08,0x8a5a3a,h,.12+(q>0?.1:0),.02,q*.26,.014);m.rotation.z=.25});ku(.05,0x0d1017,h,-.14,.1,.3,0);HU.h=h;[[-.4,.12],[-.4,-.14],[.42,-.14]].forEach(([x,z])=>zy(.08,.09,.6,c,HK,x,.32,z,.016));const p=grp(.42,.62,.16,HK);zy(.08,.09,.6,c,p,0,-.28,0,.016);HU.p=p;const sw=zy(.04,.06,.5,c,HK,.72,1.0,0,.014);sw.rotation.z=-.6;HU.s=sw}
const TP=[...Array(8)].map(()=>ku(.055,0xffe14a,s,0,0,0,.008));
const S=[[0,'wald'],[at(0,.55),'kauf'],[at(1,0)-.05,'was'],[at(2,0)-.05,'fuenf'],[at(3,0)-.05,'edel'],[at(4,0)-.05,'horn'],[at(5,0)-.05,'grube'],[at(6,0)-.05,'keller'],[at(7,0)-.05,'bund'],[at(8,0)-.05,'alle'],[at(9,0)-.05,'danke'],[at(10,0)-.05,'wasser'],[at(11,0)-.05,'trink'],[at(12,0)-.05,'zeit'],[at(13,0)-.05,'frech'],[E[13]+.05,'hund'],[at(14,0)-.05,'nein'],[E[14]+.03,'pipi'],[at(15,0)-.05,'willk'],[at(16,0)-.05,'folge'],[at(16,.6),'hat'],[E[16]+.12,'ende']];
start(S,(N,u,t,{o,w})=>{const sp=wer(t),a={laune:'platt',t,o:sp=='m'?o:0,w},k={laune:'platt',t:t+.9,o:sp=='k'?o:0,w,lx:-.4},f={laune:'platt',t:t+1.7,o:sp=='f'?o:0,w,lx:.6};
 reset(n,t);[n.G,FU,WS,ENT,ZT,HU,HS,EH,...GE,...TP].forEach(x=>x.visible=false);EB.g.visible=AB.visible=WB.g.visible=true;EB.g.position.set(1.15,0,0);WB.g.position.set(-1.35,0,-.5);[EB,WB,GB].forEach((b,j)=>{b.k.rotation.z=.014*Math.sin(t*1.5+j);b.L.forEach((m,i)=>m.scale.setScalar(1+.014*Math.sin(t*2.2+i+j)))});HK.rotation.set(0,0,0);HU.p.rotation.set(0,0,0);HU.s.rotation.z=-.6+.35*Math.sin(t*16);HU.rotation.y=0;
 const beide=(z=11.6)=>ka([-.1,3.0,z,-.1,2.45,0],u),wb=(z=6.6)=>ka([-1.35,2.4,z,-1.35,2.0,0],u),eb=(z=6.8)=>ka([1.15,2.4,z,1.15,2.0,0],u),am=x=>{n.G.visible=true;n.G.position.set(x,0,2.6);n.G.scale.setScalar(.82)};
 const hund=(bein)=>{HU.visible=true;HU.position.set(2.35,0,.75);HU.p.rotation.set(-1.25*bein,0,0);HU.p.rotation.z=.5*bein;HU.h.rotation.z=-.15};
 if(N=='wald'){EB.g.visible=AB.visible=WB.g.visible=false;HS.visible=true;n.G.visible=true;n.G.position.set(0,0,1.2);a.laune='froh';ka([0,3.4,12.6,0,2.9,-1],u,.7)}
 else if(N=='kauf'){WB.g.visible=false;am(-.75);a.laune='skeptisch';a.lx=.8;n.hand(1,.8,1.9,.3,-.4,1);ka([.35,3.1,11.2,.35,2.35,0],u)}
 else if(N=='was'){f.laune='schreck';wb(6)}
 else if(N=='fuenf'){EB.g.visible=AB.visible=WB.g.visible=false;FU.visible=true;FB.forEach((b,i)=>b.g.scale.setScalar(.5*io(cl((u-.08*i)/.25))+.001));ka([0,3.0,13.4,0,1.7,0],u)}
 else if(N=='edel'){k.laune='skeptisch';eb()}
 else if(N=='horn'){EH.visible=true;f.laune='froh';ka([-1.25,2.9,8,-1.25,2.5,0],u)}
 else if(N=='grube'){k.laune='platt';ka([60,.2,13,60,-.6,0],u,.5)}
 else if(N=='keller'){k.laune='froh';k.lx=0;ka([60,.1,11.2,60,-.7,0],u,.4)}
 else if(N=='bund'){GE.forEach((g,i)=>{g.visible=true;const q=(t*.5+i/14)%1;g.position.set(-.9+(i*1.9)%4.1,6.4-6.2*q,1.3+(i%3)*.4);g.rotation.set(t*3+i,t*2+i,i)});k.laune='froh';am(-.9);a.lx=.7;ka([.3,3.1,11,.3,2.35,0],u)}
 else if(N=='alle'){f.laune='skeptisch';wb(5.9)}
 else if(N=='danke'){k.laune='froh';k.lx=0;eb(6)}
 else if(N=='wasser'){WS.visible=ENT.visible=true;WS.position.y=mix(0,.75,io(u/1.4));ENT.position.set(-.9+.5*u,WS.position.y-.05+.05*Math.sin(t*5),2.6);ENT.rotation.z=.08*Math.sin(t*4);k.laune='schreck';beide(11)}
 else if(N=='trink'){WS.visible=ENT.visible=true;WS.position.y=mix(.75,.4,io(u/1.6));ENT.position.set(.1+.3*u,WS.position.y-.05,2.6);k.laune='zu';eb(7.4)}
 else if(N=='zeit'){ZT.visible=true;ZT.rotation.z=-.05+.015*Math.sin(t*2);ZT.position.y=2.6;EB.g.visible=AB.visible=WB.g.visible=false;ka([0,2.7,9.8,0,2.2,1.2],u)}
 else if(N=='frech'){k.laune='wut';eb(6)}
 else if(N=='hund'){hund(0);HU.position.x=mix(4.6,2.35,io(u/.55));HK.position.y=.06*Math.abs(Math.sin(t*16));k.lx=.8;k.ly=-.6;k.laune='skeptisch';ka([1.85,2.5,10,1.85,1.8,0],u)}
 else if(N=='nein'){hund(io(u/.9));HK.position.y=0;k.lx=.8;k.ly=-.7;k.laune='schreck';ka([1.85,2.5,9.8,1.85,1.8,0],u)}
 else if(N=='pipi'){hund(1);TP.forEach((m,i)=>{m.visible=true;const q=(t*2.2+i/8)%1;m.position.set(mix(2.55,1.8,q),.62+.35*q-1.0*q*q,1.05)});k.laune='zu';ka([1.9,2.3,9.2,1.9,1.6,0],u)}
 else if(N=='willk'){f.laune='froh';wb(5.8)}
 else{HU.visible=true;HU.position.set(2.35,0,1.9);HK.rotation.y=0;HU.rotation.y=.2;am(-.35);n.G.position.z=2.9;n.hand(0,-.85,2.0+.1*Math.sin(t*12),.35);a.laune='froh';k.laune=N=='folge'?'platt':'zu';f.laune='froh';if(N!='folge'){a.laune='skeptisch';a.lx=.8;a.ly=-.6;n.hand(0,-.62,.95,.15)}ka([.55,2.9,12.4,.55,2.2,0],u)}
 n.gesicht(a);eg(k);wg(f);gg(k);
},(N,u,K)=>{const f=u-.12;if(N=='wald')K(270,90,'Neu-Anspach',f,-3,ROT+'font-size:96px');if(N=='kauf')K(400,90,'Bäume',f,-3,GRUEN+'font-size:96px');if(N=='fuenf')K(280,90,'100.000 €',f,-3,GELB+'font-size:104px');if(N=='edel')K(400,90,'VIP',f,-3,ROT+'font-size:100px');if(N=='horn')K(420,90,'0 €',f,-3,GRUEN+'font-size:110px');if(N=='grube')K(330,90,'Die Grube',f,-3,ROT);if(N=='bund')K(220,90,'80.000 € vom Bund',f,-3,GRUEN+'font-size:70px');if(N=='wasser')K(290,90,'Hochwasser?',f,-3,ROT);if(N=='pipi')K(230,90,'20.000-€-Pfütze',f,-3,GELB);if(['folge','hat','ende'].includes(N))K(180,90,'❤ Like + Folgen',N=='folge'?f:1,-3,PINK);if(['wald','kauf','fuenf'].includes(N))K(60,1790,'Quelle: Schwarzbuch 2026/27',1,0,'font-size:34px;padding:10px 20px;border-width:5px;opacity:.9')});
