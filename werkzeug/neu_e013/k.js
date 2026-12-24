import {T,cl,io,mix,cv,co,D,A,E,at,s,kb,zy,flach,schild,boden,start,ROT,GRUEN,GELB,PINK,nulli,mama,ku,ei,gs,grp,wer,ka,reset,B,arbeiter,wand} from '../steuer.js';
s.background=new T.Color(0x2b3350);
/* Wohnzimmer */
wand(s,26,14,'#8a7fd0','#8075c6');boden(s,0xb57b4a,26,12,2);kb(26,.35,.1,0xffffff,s,0,.17,-2.5,.02,.02);{const g=grp(0,0,-1);kb(4.0,1.0,1.5,0xe2574c,g,0,.5,0,.16,.03);kb(4.0,1.6,.5,0xe2574c,g,0,1.3,-.6,.18,.03);[-1,1].forEach(q=>kb(.55,1.35,1.6,0xc9473d,g,q*2.05,.68,0,.16,.026))}
const UH=grp(1.15,4.75,-2.5);{const m=zy(.62,.62,.12,0xffffff,UH,0,0,0,.024);m.rotation.x=Math.PI/2}const Z1=kb(.07,.42,.03,0x0d1017,UH,0,0,.09,.01,0),Z2=kb(.05,.5,.03,0xe2483d,UH,0,0,.11,.01,0);
const n=nulli();s.add(n.G);const HA=grp();kb(.32,.72,.1,0x23283a,HA,0,0,0,.06,.016);const BRT=grp(0,0,0,n.K);[[-.28,.02],[-.12,-.08],[.06,-.1],[.22,-.02],[-.02,-.22]].forEach(([x,y])=>ku(.19,0xd9d3c4,BRT,x,y+.02,.3,.014));
/* Handy groß: Warteschleife mit Gesicht */
const PH=grp(0,2.6,2.4);kb(3.0,4.9,.22,0x23283a,PH,0,0,-.12,.26,.036);kb(2.7,4.5,.06,0x5bc7b8,PH,0,0,.0,.18,.0);const pg=gs(PH,0,.55,.06,1.95,0x5bc7b8);[[-.75,-1.3],[0,-1.3],[.75,-1.3],[-.75,-1.85],[0,-1.85],[.75,-1.85]].forEach(([x,y],i)=>{const m=zy(.21,.21,.05,i==5?0xe2483d:0xffffff,PH,x,y,.05,.014);m.rotation.x=Math.PI/2});
/* Callcenter */
const C=grp(60);wand(C,26,14,'#f2d58a','#eccc78',0,6,-3.4);boden(C,0x7f8aa8,26,14,2);const TI=x=>{const g=grp(x,0,.9,C);kb(3.0,.18,1.3,0xffffff,g,0,1.35,0,.04,.026);kb(2.8,1.25,.1,0xc9d3e6,g,0,.65,.5,.03,.022);return g};const T1=TI(-1.75),T2=TI(1.75);[T1,T2].forEach((g,i)=>{kb(1.0,.7,.1,0x23283a,g,i?.95:-.95,1.85,-.05,.05,.02);zy(.16,.13,.34,[0xff8ab0,0x5b8fd8][i],g,i?-.75:.75,1.6,.25,.016)});schild(3.4,.8,'#e2483d',[['WIR SIND FÜR SIE DA',116,.68,'#fff']],C,0,5.0,-3.2);
const hs=f=>{const m=co(new T.TorusGeometry(.6,.05,10,30,Math.PI),0x23283a,f.K,0,.62,0,.012);m.scale.y=1.15;[-1,1].forEach(q=>kb(.14,.3,.26,0x23283a,f.K,q*.6,.58,.02,.05,.014));const a=zy(.025,.025,.34,0x23283a,f.K,.44,.28,.38,.008);a.rotation.z=1.1;ku(.06,0xe2483d,f.K,.28,.2,.52,.01)};
const sa=mama({pulli:0x3f86d8});s.add(sa.G);hs(sa);const kl=arbeiter({haut:0xe8a078,pulli:0x3fa66a,hose:0x34476b});hs(kl);const FE=grp();{zy(.05,.05,.5,0xff3d8a,FE,0,0,0,.012)}
const NO=[...Array(5)].map((_,i)=>{const g=new T.Group();s.add(g);ei(.15,.11,.05,0xffffff,g,0,0,0,0);kb(.05,.6,.05,0xffffff,g,.13,.3,0,.01,0);kb(.24,.1,.05,0xffffff,g,.24,.56,0,.01,0);return g});
const S=[[0,'wichtig'],[at(1,0)-.05,'vierzig'],[at(2,0)-.05,'platz'],[at(3,0)-.05,'endlich'],[at(4,0)-.05,'hinten'],[E[4]+.04,'still'],[at(5,0)-.05,'wort'],[at(6,0)-.05,'kuend'],[at(7,0)-.05,'verl'],[at(8,0)-.05,'nein'],[at(9,0)-.05,'zwei'],[at(10,0)-.05,'mensch'],[at(11,0)-.1,'sabine'],[at(12,0)-.05,'suess'],[at(13,0)-.05,'nicht'],[at(14,0)-.05,'wer'],[at(15,0)-.05,'kollege'],[at(16,0)-.05,'wo'],[at(17,0)-.05,'leitung'],[at(18,0)-.05,'dann'],[at(19,0)-.05,'wieder'],[E[19]+.03,'blick'],[at(20,0)-.05,'folge'],[at(21,0)-.05,'bis'],[E[21]+.12,'ende']];
start(S,(N,u,t,{o,w})=>{const sp=wer(t),a={laune:'platt',t,o:sp=='m'?o:0,w},k={laune:'platt',t:t+.9,o:sp=='k'?o:0,w},f={laune:'froh',t:t+1.7,o:sp=='f'?o:0,w};
 reset(n,t);reset(sa,t+1);reset(kl,t+2);n.haltung('sitz');n.G.position.set(0,.35,-.4);n.hand(1,.66,1.95,.35);n.G.visible=HA.visible=true;PH.visible=false;BRT.visible=['folge','bis','ende','blick'].includes(N);NO.forEach(x=>x.visible=false);Z1.rotation.z=-t*.5;Z2.rotation.z=-t*6;Z1.position.set(-.18*Math.sin(Z1.rotation.z),.18*Math.cos(Z1.rotation.z),.09);Z2.position.set(-.2*Math.sin(Z2.rotation.z),.2*Math.cos(Z2.rotation.z),.11);
 sa.haltung('sitz');sa.G.position.set(58.25,.4,-.3);kl.haltung('sitz');kl.G.position.set(61.75,.4,-.3);sa.hand(0,-.3,1.35,.75);sa.hand(1,.35,1.45,.75);FE.visible=true;FE.position.set(58.45+.05*Math.sin(t*14),1.95,.55);FE.rotation.z=.8;kl.hand(0,-.5,1.35,.7);kl.hand(1,.5,1.35,.7);
 const nah=(z=6.6)=>ka([.1,2.9,z,.1,2.3,-.4],u),ph=(z=10.8)=>{PH.visible=true;PH.rotation.z=.02*Math.sin(t*2);n.G.visible=HA.visible=false;ka([0,2.7,z,0,2.35,2.4],u)},sab=(z=6.2)=>ka([58.3,3.0,z,58.3,2.45,-.3],u),kol=(z=6.2)=>ka([61.7,3.0,z,61.7,2.45,-.3],u);
 const noten=()=>NO.forEach((g,i)=>{g.visible=true;const q=(t*.35+i/5)%1;g.position.set(-1.7+i*.85+.15*Math.sin(t*3+i),1.4+4.2*q,PH.visible?2.9:.6);g.rotation.z=.2*Math.sin(t*4+i);g.scale.setScalar(Math.min(1,(1-q)*3))});
 if(N=='wichtig'){f.laune='froh';noten();ph()}
 else if(N=='vierzig'){a.laune='platt';noten();ka([.3,3.2,10,.3,2.6,-.5],u)}
 else if(N=='platz'){f.laune='froh';ph(10)}
 else if(N=='endlich'){a.laune='froh';n.hand(0,-.8,2.3+.1*Math.sin(t*16),.3);nah()}
 else if(N=='hinten'){f.laune='skeptisch';ph(9.4)}
 else if(N=='still'){a.laune='platt';nah(5.6)}
 else if(N=='wort'){f.laune='froh';ph(10)}
 else if(N=='kuend'){a.laune='platt';nah(6)}
 else if(N=='verl'){f.laune='froh';ph(9.4)}
 else if(N=='nein'){a.laune='wut';n.hand(0,-.85,2.1+.1*Math.sin(t*18),.3);nah(5.8)}
 else if(N=='zwei'){f.laune='skeptisch';ph(9)}
 else if(N=='mensch'){a.laune='wut';n.hand(0,-.85,2.1+.1*Math.sin(t*18),.3);nah(5.2)}
 else if(N=='sabine'){k.laune='skeptisch';k.lx=-.9;f.laune='platt';f.ly=-.7;ka([60,3.3,13,60,2.6,0],u,.4)}
 else if(N=='suess'){f.laune='zu';sab()}
 else if(N=='nicht'){k.laune='platt';kol()}
 else if(N=='wer'){a.laune='skeptisch';nah(6)}
 else if(N=='kollege'){k.laune='platt';k.lx=-.8;kol(5.8)}
 else if(N=='wo'){a.laune='skeptisch';nah(5.6)}
 else if(N=='leitung'){k.laune='froh';kl.hand(1,.72,1.6,.5);kol(5.6)}
 else if(N=='dann'){a.laune='schreck';nah(5.4)}
 else if(N=='wieder'){f.laune='froh';sab(5.6)}
 else if(N=='blick'){a.laune='zu';nah(5.4)}
 else if(N=='folge'){a.laune='froh';n.hand(0,-.85,2.1+.1*Math.sin(t*12),.35);nah(7.6)}
 else{f.laune='skeptisch';sab(5.8)}
 HA.position.set(n.G.position.x+.66,2.45,.05);HA.rotation.z=-.12;
 n.gesicht(a);kl.gesicht(k);sa.gesicht(f);pg(f);
},(N,u,K)=>{const f=u-.12;if(N=='vierzig')K(320,90,'40 Minuten',f,-3,GELB+'font-size:86px');if(N=='platz')K(400,60,'Platz 1',f,-3,GRUEN+'font-size:90px');if(N=='hinten')K(330,60,'von hinten',f,-3,ROT+'font-size:84px');if(N=='still')K(440,90,'…',f,0,'font-size:120px;padding:0 50px 30px');if(N=='verl')K(250,60,'+ 24 Monate',f,-3,ROT+'font-size:86px');if(N=='zwei')K(250,60,'+ 48 Monate',f,-3,ROT+'font-size:86px');if(N=='sabine')K(330,60,'Callcenter',f,-3,GELB);if(N=='blick')K(290,90,'3 Tage später',f,-3,GELB);if(['folge','bis','ende'].includes(N))K(180,90,'❤ Like + Folgen',N=='folge'?f:1,-3,PINK)});
