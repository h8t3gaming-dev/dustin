import {T,cl,io,mix,cv,co,D,A,E,at,s,kb,zy,flach,schild,boden,start,ROT,GRUEN,GELB,PINK,nulli,ku,ei,gs,grp,wer,ka,reset,B,kappe,arbeiter,wand} from '../steuer.js';
s.background=new T.Color(0xbfe6d2);
/* Supermarkt */
wand(s,30,16,'#cfeadb','#c2e2d0',0,7,-6,8);boden(s,0xe9e4d6,40,24,4);[-4.4,0,4.4].forEach((x,j)=>{const r=grp(x,0,-5);kb(3.9,5,.9,0xffffff,r,0,2.5,0,.05,.03);for(let y=0;y<4;y++){kb(3.7,.1,1.1,0x9aa6c0,r,0,.65+y*1.15,.1,.01,.016);for(let i=0;i<6;i++){const c=[0xe2483d,0xffd23f,0x5b8fd8,0x7be08f,0xff8ab0,0xf0a040][(i+y*2+j)%6];(i+y)%2?kb(.45,.72,.4,c,r,-1.5+i*.6,1.08+y*1.15,.35,.05,.016):zy(.2,.2,.66,c,r,-1.5+i*.6,1.05+y*1.15,.35,.016)}}});
/* Kasse */
const KA=grp(1.25,0,0);kb(1.7,1.5,1.4,0x5b6684,KA,0,.75,0,.06,.03);kb(.36,1.3,.36,0x3b4358,KA,0,2.0,-.35,.05,.024);const KK=grp(0,2.85,0,KA);kb(2.0,1.8,.28,0x23283a,KK,0,0,0,.14,.034);kb(1.78,1.56,.1,0xf4f8ff,KK,0,0,.12,.1,.012);const kg=gs(KK,0,.02,.19,1.28,0xf4f8ff);
const LP=grp(0,1.05,-.05,KK);zy(.06,.06,.4,0x9aa6c0,LP,0,0,0,.014);const LM=new T.MeshBasicMaterial({color:0x7be08f});zy(.17,.17,.34,LM,LP,0,.32,0,.02);
/* Packbereich */
kb(1.6,.18,1.3,0xc9d3e6,KA,1.75,1.0,0,.04,.024);kb(1.3,.95,1.0,0x5b6684,KA,1.75,.48,0,.05,.024);const KG=kb(.95,.1,.8,0xe2483d,KA,0,1.56,.15,.04,.018);
const banane=p=>{const g=grp(0,0,0,p);const c=new T.CatmullRomCurve3([[-.42,.18],[-.25,-.06],[0,-.14],[.25,-.06],[.42,.18]].map(q=>new T.Vector3(q[0],q[1],0)));co(new T.TubeGeometry(c,24,.13,12),0xffd23f,g,0,0,0,.02);ku(.12,0xffd23f,g,-.42,.18,0,.018);ku(.12,0xffd23f,g,.42,.18,0,.018);zy(.05,.07,.18,0x7a5a2a,g,.47,.3,0,.012).rotation.z=-.4;return g};const BA=banane(s);
const n=nulli();s.add(n.G);const kv=arbeiter({haut:0xe8a078,pulli:0xe2483d,hose:0x34476b});kappe(kv,0xe2483d,0xb52f2a);schild(.42,.2,'#ffffff',[['Kevin',58,.76]],kv.G,.0,1.02,.5);const KI=grp(-1.4,0,-2.2);kb(1.7,.95,1.1,0x7fb86a,KI,0,.47,0,.04,.028);const BE=grp();zy(.17,.13,.36,0xffffff,BE,0,0,0,.018);zy(.14,.14,.02,0x5a3320,BE,0,.18,0,0);
const S=[[0,'will'],[at(1,0)-.05,'nur'],[at(2,0)-.05,'unerw'],[at(3,0)-.05,'das'],[at(4,0)-.05,'alle'],[at(5,0)-.05,'jetzt'],[at(6,0)-.05,'person'],[at(7,0)-.05,'kein'],[at(8,0)-.05,'doch'],[at(9,0)-.05,'pause'],[at(10,0)-.05,'wann'],[at(11,0)-.05,'dienstag'],[E[11]+.03,'still'],[at(12,0)-.05,'alter'],[at(13,0)-.05,'fuer'],[at(14,0)-.05,'fertig'],[at(15,0)-.05,'karte'],[at(17,0)-.05,'eine'],[at(18,0)-.05,'nein'],[at(19,0)-.05,'geld'],[at(20,0)-.05,'wofuer'],[at(21,0)-.05,'merkt'],[at(22,0)-.05,'folge'],[at(22,.6),'isst'],[at(23,0)-.05,'dieb'],[at(24,0)-.05,'kevin'],[E[24]+.12,'ende']];
start(S,(N,u,t,{o,w})=>{const sp=wer(t),a={laune:'platt',t,o:sp=='m'?o:0,w,lx:.7,ly:.3},k={laune:'platt',t:t+.9,o:sp=='k'?o:0,w},f={laune:'froh',t:t+1.7,o:sp=='f'?o:0,w,lx:-.6,ly:-.1};
 reset(n,t);n.G.position.set(-1.05,0,.5);reset(kv,t+1);kv.haltung('sitz');kv.G.position.set(-1.4,.3,-1.9);kv.hand(1,.5,1.35,.75);BE.visible=true;BE.position.set(-.9,1.75,-1.05);const rot=['unerw','das','alle','jetzt','person','kein','doch','alter','fuer','fertig','dieb','kevin','ende'].includes(N),bl=Math.sin(t*11)>0;LM.color.setHex(rot?(bl?0xff3b3b:0x7a1f24):0x7be08f);KK.rotation.z=.02*Math.sin(t*2);kv.G.visible=KI.visible=BE.visible=false;
 BA.position.set(3.0,1.35,.1);BA.rotation.z=0;BA.scale.setScalar(1);
 const zwei=(z=10.2)=>ka([.2,2.9,z+.9,.2,2.15,0],u),ks=(z=7)=>ka([1.25,3.0,z,1.25,2.45,0],u),nah=(z=6.8)=>ka([-1.05,2.6,z,-1.05,2.05,.5],u),kev=(z=5.2)=>{kv.G.visible=KI.visible=BE.visible=true;n.G.visible=false;KA.visible=false;ka([-1.35,2.7,z,-1.35,2.1,-1.9],u)};KA.visible=true;BA.visible=true;
 if(N=='will'){f.lx=0;BA.visible=false;ks(7.6)}
 else if(N=='nur'){a.laune='froh';n.hand(1,.85,1.95,.5);BA.position.set(-.2,2.15,1.1);BA.rotation.z=.15*Math.sin(t*5);a.lx=0;zwei(9.6)}
 else if(N=='unerw'){f.laune='wut';f.lx=.9;ka([1.9,2.9,8.2,1.9,2.2,0],u)}
 else if(N=='das'){a.laune='wut';n.hand(1,.95,1.8,.4,-.9,1);zwei(9.8)}
 else if(N=='alle'){f.laune='skeptisch';ks(6.4)}
 else if(N=='jetzt'){a.laune='platt';nah()}
 else if(N=='person'){f.laune='froh';f.lx=0;ks()}
 else if(N=='kein'){a.laune='skeptisch';a.lx=.9*Math.sin(t*5);a.ly=0;nah(6.4)}
 else if(N=='doch'){f.laune='skeptisch';f.lx=-.9;ks(6.2)}
 else if(N=='pause'){k.laune='platt';kev()}
 else if(N=='wann'){a.laune='skeptisch';a.lx=-.8;a.ly=0;nah(6.4)}
 else if(N=='dienstag'){k.laune='zu';kv.hand(1,.4,1.75,.62);BE.position.set(-1.0,2.15,-1.2);kev(4.6)}
 else if(N=='still'){a.laune='platt';a.lx=0;a.ly=0;nah(5.8)}
 else if(N=='alter'){f.laune='wut';f.lx=-.6;ks(6.2)}
 else if(N=='fuer'){a.laune='schreck';nah(6.2)}
 else if(N=='fertig'){f.laune='skeptisch';ks(5.8)}
 else if(N=='karte'){f.laune='froh';zwei(9.6)}
 else if(N=='eine'){f.laune='froh';f.lx=0;ks(6)}
 else if(N=='nein'){a.laune='wut';n.hand(0,-.85,2.0+.1*Math.sin(t*18),.3);n.hand(1,.85,2.0+.1*Math.cos(t*18),.3);nah(6.2)}
 else if(N=='geld'){f.laune='froh';f.lx=0;ks(5.6)}
 else if(N=='wofuer'){a.laune='wut';n.hand(0,-.95,1.7,.4);n.hand(1,.95,1.7,.4);nah(6.6)}
 else if(N=='merkt'){f.laune='skeptisch';ks(6)}
 else if(N=='folge'){a.laune='froh';a.lx=0;a.ly=0;n.hand(0,-.85,2.0+.1*Math.sin(t*12),.35);n.hand(1,.75,1.5,.6);BA.position.set(-.3,1.7,1.2);zwei(9.8)}
 else if(N=='isst'||N=='dieb'){a.laune=N=='isst'?'zu':'schreck';n.hand(1,.35,1.85,.8);BA.position.set(-.85,1.98,1.5);BA.scale.setScalar(.8);BA.rotation.z=.2*Math.sin(t*12);f.laune=N=='isst'?'platt':'wut';zwei(N=='isst'?9.4:9)}
 else{k.laune=N=='kevin'?'zu':'platt';BA.visible=false;kev(5)}
 n.gesicht(a);kv.gesicht(k);kg(f);
},(N,u,K)=>{const f=u-.12;if(N=='nur')K(330,90,'1 Banane',f,-3,GELB+'font-size:92px');if(['unerw','dieb'].includes(N))K(390,90,'ALARM',f,-3,ROT+'font-size:100px');if(N=='person')K(290,90,'Bitte warten',f,-3,ROT);if(N=='dienstag')K(290,90,'Seit Dienstag',f,-3,GELB);if(N=='still')K(440,90,'…',f,0,'font-size:120px;padding:0 50px 30px');if(N=='fuer')K(330,90,'Banane ab 18',f,-3,ROT);if(N=='geld')K(220,90,'5 %   10 %   50 %',f,-3,GRUEN+'font-size:78px');if(['folge','isst','kevin','ende'].includes(N))K(180,90,'❤ Like + Folgen',N=='folge'?f:1,-3,PINK)});
