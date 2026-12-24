import {T,cl,io,mix,cv,co,D,A,E,at,s,kb,zy,flach,schild,boden,start,ROT,GRUEN,GELB,PINK,nulli,oma,ku,ei,gs,grp,wolke,baum,haus,wer,ka,reset,B,kappe,arbeiter,wand} from '../steuer.js';
s.background=new T.Color(0x9fdcf5);
/* Straße mit Haltestelle, Bus von der Seite (Tür vorn rechts) */
boden(s,0xb9c2cf,70,6,3.2,.02);boden(s,0x4a5164,70,8,-3,0);boden(s,0x86c86a,70,20,-17,.01);kb(70,.16,.2,0xe9eef8,s,0,.06,.3,.02,.016);[[-9,5,0xf2b84a],[-6,6,0xe8876a],[-3,5.4,0x5b8fd8],[0,6.4,0x7fb8a8],[3,5.2,0xd9a066],[6,6,0xe2574c],[9,5.4,0x8fa8d8]].forEach(([x,h,c])=>haus(s,x,-11,2.6,h,c));
const HS=grp(-2.6,0,1.0);zy(.06,.06,3.6,0x5b6684,HS,0,1.8,0,.016);{const m=zy(.55,.55,.1,0xffd23f,HS,0,3.7,0,.024);m.rotation.x=Math.PI/2;const g=zy(.4,.4,.11,0x2fa65a,HS,0,3.7,0,.0);g.rotation.x=Math.PI/2;flach(.4,.4,cv(128,128,g=>{g.fillStyle='#2fa65a';g.fillRect(0,0,128,128);g.fillStyle='#ffd23f';g.font='900 120px Inter';g.textAlign='center';g.fillText('H',64,108)}),HS,0,3.7,.07)}
const BU=grp(0,0,-1.6);const BC=0xe2483d;kb(12,3.7,2.4,BC,BU,-4,2.45,0,.2,.036);kb(12.04,.5,2.42,0xffffff,BU,-4,1.25,0,.04,.0);[-8.6,-6.6,-4.6].forEach(x=>kb(1.7,1.25,.1,0xbfeaff,BU,x,2.95,1.2,.08,.02));[-7.8,-.55-2.2].forEach(x=>{const m=zy(.62,.62,.35,0x23283a,BU,x,.6,1.1,.024);m.rotation.x=Math.PI/2;const f=zy(.28,.28,.37,0xc9d3e6,BU,x,.6,1.11,.014);f.rotation.x=Math.PI/2});
/* Tür */
kb(1.95,3.2,.06,0x23283a,BU,.35,2.2,1.2,.05,.022);const TL=kb(.92,3.0,.1,0xbfeaff,BU,-.13,2.2,1.27,.05,.022),TR=kb(.92,3.0,.1,0xbfeaff,BU,.83,2.2,1.27,.05,.022);kb(2.0,.62,.1,0x14161f,BU,.35,3.98,1.24,.05,.02);schild(1.9,.52,'#14161f',[['13  WEG',150,.76,'#ffb03a']],BU,.35,3.98,1.31);kb(.5,1.25,.1,0xbfeaff,BU,1.65,2.95,1.2,.08,.02);
const n=nulli();s.add(n.G);const RA=[...Array(7)].map((_,i)=>ku(.36,i%2?0x7b8194:0x9aa1b5,s,0,0,0,.016)),SW=[0,1].map(()=>ku(.07,0x5bb8ff,s,0,0,0,.01));
/* Ampel */
const AM=grp(2.35,0,.9);zy(.07,.07,3.0,0x3b4358,AM,0,1.5,0,.016);kb(.7,1.7,.5,0x23283a,AM,0,3.6,0,.1,.026);[0xff3b3b,0x5a4a1a,0x1f4a2a].forEach((c,i)=>{const m=new T.Mesh(new T.CircleGeometry(.2,24),B(c));m.position.set(0,4.1-.5*i,.26);AM.add(m)});
/* Fahrerplatz innen */
const C=grp(60);const CB=co(new T.PlaneGeometry(30,16),0x9fdcf5,C,0,5,-9,0);const CH=grp(0,0,0,C);[-9,-6,-3,0,3,6,9].forEach((x,i)=>haus(CH,x,-7.5,2.5,4.4+i%3,[0xf2b84a,0x7fb8a8,0xe8876a,0x5b8fd8][i%4]));boden(C,0x4a5164,30,8,-4);boden(C,0x5b6684,30,9,2.5,.01);kb(8,.7,.6,BC,C,0,5.6,-1.9,.1,.03);[-2.9,2.9].forEach(x=>kb(.4,7,.5,BC,C,x,2.4,-1.9,.08,.03));kb(8,1.6,.5,0x3b4358,C,0,.6,-1.9,.1,.03);kb(1.9,2.9,.5,0x3b4358,C,-.75,1.6,-.95,.2,.028);
const LR=grp(-.75,1.35,1.0,C);{const m=co(new T.TorusGeometry(.72,.08,12,36),0x14161f,LR,0,0,0,.018);m.rotation.x=-.5;kb(1.3,.12,.08,0x14161f,LR,0,0,0,.03,.012)}
const fa=arbeiter({haut:0xe8a078,pulli:0x3f5f9a,hose:0x23283a});kappe(fa,0x23305a,0x14161f);{[-1,1].forEach(q=>{const m=co(new T.CapsuleGeometry(.075,.2,6,12),0x5a3a20,fa.K,q*.14,.42,.52,.014);m.rotation.z=Math.PI/2+q*.35})}
const om=oma();s.add(om.G);zy(.05,.05,6,0xffd23f,C,1.75,3,-.2,.014);
const FE=grp(61.2,3.35,-3.0);const n2=nulli();s.add(n2.G);
const S=[[0,'guck'],[at(1,0)-.05,'warte'],[at(2,0)-.05,'arme'],[at(3,0)-.05,'jaja'],[at(4,0)-.05,'hand'],[at(5,0)-.1,'geschafft'],[at(6,0)-.05,'tschuess'],[E[6]+.02,'zu'],[at(7,0)-.05,'direkt'],[at(8,0)-.05,'acht'],[at(9,0)-.05,'halb'],[at(10,0)-.05,'spaet'],[E[10]+.03,'faehrt'],[at(11,0)-.05,'ampel'],[at(12,0)-.05,'mist'],[E[12]+.05,'da'],[at(13,0)-.05,'auf'],[at(14,0)-.05,'nicht'],[at(15,0)-.05,'gemein'],[at(16,0)-.05,'sonst'],[E[16]+.05,'still'],[at(17,0)-.05,'folge'],[at(18,0)-.05,'auch'],[E[18]+.12,'ende']];
start(S,(N,u,t,{o,w})=>{const sp=wer(t),a={laune:'platt',t,o:sp=='m'?o:0,w},k={laune:'platt',t:t+.9,o:sp=='k'?o:0,w,lx:.2},f={laune:'platt',t:t+1.7,o:sp=='f'?o:0,w,lx:-.6};
 reset(n,t);reset(n2,t);reset(fa,t+1);reset(om,t+2);fa.haltung('sitz');fa.G.position.set(59.25,.45,-.35);fa.hand(0,-.55,1.05,1.3);fa.hand(1,.6,1.05,1.3);om.G.position.set(61.15,.35,-.75);om.hand(1,.62,2.1,.4);n2.G.visible=false;AM.visible=false;HS.visible=true;[...RA,...SW].forEach(x=>x.visible=false);BU.position.x=0;BU.visible=true;BU.rotation.z=0;const auf=q=>{TL.position.x=-.13-.62*q;TR.position.x=.83+.62*q;TL.scale.x=TR.scale.x=1-.75*q};auf(0);
 const fahrt=['spaet'].includes(N)?0:0;CH.position.x=0;
 const fah=(z=6.6)=>{ka([59.3,3.0,z,59.3,2.4,-.3],u)},oma2=(z=6.2)=>ka([61.1,3.0,z,61.1,2.35,-.7],u),beide=(z=9.4)=>ka([60.15,3.1,z,60.15,2.5,-.4],u),rauch=(x,q)=>RA.forEach((m,i)=>{m.visible=true;const p=(t*.6+i/7)%1;m.position.set(x+(i%3-1)*.7,.5+2.6*p,.4);m.scale.setScalar((.4+.7*p)*q)}),schweiss=()=>SW.forEach((m,i)=>{m.visible=true;const q=(t*1.3+i/2)%1;m.position.set(n.G.position.x+(i?.7:-.7),2.9-.7*q,n.G.position.z+.3)});
 if(N=='guck'){k.laune='froh';k.lx=.9;n2.G.visible=true;n2.G.scale.setScalar(.55);n2.G.position.set(61.6-.35*u,.85+.12*Math.abs(Math.sin(t*12)),-3.2);om.G.visible=false;ka([59.75,3.0,8.2,59.75,2.45,-.3],u)}
 else if(N=='warte'){auf(1);n.G.position.set(-3.1+1.6*u,.08*Math.abs(Math.sin(t*12)),1.9);n.G.rotation.y=.9;n.haltung('geh',t*1.7);n.hand(0,-.6,2.1,.4);n.hand(1,.8,2.2,.4);a.laune='schreck';schweiss();ka([-.9,2.9,11.2,-.9,2.3,0],u)}
 else if(N=='arme'){f.laune='wut';om.hand(0,-.8,2.0+.1*Math.sin(t*14),.4);beide()}
 else if(N=='jaja'){k.laune='froh';fah(6.4)}
 else if(N=='hand'){k.laune='skeptisch';fah(5.4)}
 else if(N=='geschafft'){auf(1);n.G.position.set(.3,0,1.3);n.hand(0,-.75,2.2+.1*Math.sin(t*15),.3);n.hand(1,.75,2.2+.1*Math.cos(t*15),.3);a.laune='froh';schweiss();ka([.35,2.8,9.2,.35,2.3,0],u)}
 else if(N=='tschuess'){k.laune='froh';k.lx=0;fa.hand(1,.8,2.1+.12*Math.sin(t*16),.6);fah(5.8)}
 else if(N=='zu'){auf(1-io(u/.14));n.G.position.set(.3,0,1.5);n.K.rotation.x=0;a.laune='schreck';ka([.35+.06*Math.exp(-u*8)*Math.sin(u*70),2.8,8.6,.35,2.3,0],0)}
 else if(N=='direkt'){n.G.position.set(.3,0,1.5);a.laune='wut';n.hand(0,-.8,2.0+.12*Math.sin(t*18),-.2);n.hand(1,.8,2.0+.12*Math.cos(t*18),-.2);ka([.35,2.8,8,.35,2.25,.4],u)}
 else if(N=='acht'){k.laune='platt';k.lx=.6;fah(6)}
 else if(N=='halb'){n.G.position.set(.3,0,1.5);a.laune='wut';n.hand(1,.75,1.8,.5,.3,1);ka([.35,2.8,7.4,.35,2.25,.6],u)}
 else if(N=='spaet'){k.laune='froh';k.lx=0;fah(5.6)}
 else if(N=='faehrt'){BU.position.x=14*io(u/1.1)*cl(u/1.1);BU.position.x=11*Math.pow(cl(u/.9),2);n.G.position.set(.1,0,1.6);a.laune='platt';rauch(.4+BU.position.x*.2,cl(u*2.4));ka([.35,2.9,10.5,.35,2.2,0],0)}
 else if(N=='ampel'){f.laune='froh';oma2()}
 else if(N=='mist'){k.laune='schreck';k.lx=.5;fah(5.4)}
 else if(N=='da'||N=='auf'){HS.visible=false;AM.visible=true;const q=N=='da'?cl(u/.33):1;n.G.position.set(mix(-2.6,.3,q),.08*Math.abs(Math.sin(t*12))*(q<1?1:0),1.5);if(q<1){n.G.rotation.y=.8;n.haltung('geh',t*1.8)}else{n.hand(0,-.75,2.1+.16*Math.sin(t*20),-.2);n.hand(1,.75,2.1+.16*Math.cos(t*20),-.2)}a.laune='wut';if(N=='da')a.laune='froh';ka([.55,2.9,10,.55,2.45,.2],u)}
 else if(N=='nicht'){k.laune='platt';k.lx=.7;fah(5.6)}
 else if(N=='gemein'){f.laune='wut';beide(9)}
 else if(N=='sonst'){k.laune='platt';k.lx=0;k.ly=-.4;fah(5.2)}
 else if(N=='still'){k.laune='platt';k.lx=0;f.laune='platt';f.lx=-.9;beide(8.6)}
 else if(N=='folge'){BU.visible=false;n.G.position.set(-1.1,0,1.9);a.laune='froh';n.hand(1,.85,2.0+.1*Math.sin(t*12),.35);ka([-1.4,2.9,10.4,-1.4,2.3,.5],u)}
 else{k.laune='froh';k.lx=0;fah(5.6)}
 n.gesicht(a);n2.gesicht({...a,laune:'schreck',o:.5});fa.gesicht(k);om.gesicht(f);
},(N,u,K)=>{const f=u-.12;if(N=='zu')K(330,90,'Pffft!',f,-3,ROT+'font-size:100px');if(N=='halb')K(400,90,'8:30',f,-3,GELB+'font-size:104px');if(N=='faehrt')K(330,90,'Tschüss',f,-3,ROT+'font-size:90px');if(N=='da')K(230,90,'20 Meter weiter',f,-3,GELB);if(N=='still')K(440,90,'…',f,0,'font-size:120px;padding:0 50px 30px');if(['folge','auch','ende'].includes(N))K(180,90,'❤ Like + Folgen',N=='folge'?f:1,-3,PINK)});
