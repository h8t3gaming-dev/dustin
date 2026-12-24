import {T,cl,io,mix,cv,co,D,A,E,at,s,kb,zy,flach,schild,boden,start,ROT,GRUEN,GELB,PINK,nulli,ku,ei,gs,grp,wolke,baum,tanne,haus,wer,ka,reset,B} from '../steuer.js';
s.background=new T.Color(0x9fdcf5);boden(s,0x86c86a,60,40,6);
/* Festplatz */
[-7,-5.2,-3.3,3.6,5.4,7.2].forEach((x,i)=>(i%2?tanne:baum)(s,x,-7-(i%3),1.5));const W=[wolke(s,-2.4,9.4,-10,1.1),wolke(s,3.6,8.4,-10,.9)];
const H=grp(0,0,-3.6);kb(6.2,3.7,2.4,0xfff3dc,H,0,1.85,0,.05,.034);kb(6.8,.34,3,0xe2483d,H,0,3.85,0,.05,.03);[-1.75,1.75].forEach((x,i)=>{kb(1.35,2.6,.12,[0xff8ab0,0x5b8fd8][i],H,x,1.32,1.22,.04,.024);ku(.08,0xffd23f,H,x+.45,1.3,1.33,.012);schild(.6,.42,'#ffffff',[[i?'H':'D',150,.86]],H,x,2.15,1.3)});schild(3.1,.8,'#0d1017',[['WC',300,.85,'#ffd23f']],H,0,3.25,1.23);
/* Klo mit Krone */
const K=grp(1.05,0,0),KD=grp(0,2.05,.12,K),WE=0xffffff;kb(1.5,1.35,.55,0xe9eef8,K,0,1.95,-.42,.1,.028);ku(.1,0xffd23f,K,.55,2.72,-.42,.014);zy(.42,.56,.85,WE,K,0,.42,.15,.028);ei(.86,.42,.8,WE,K,0,1.0,.38);{const r=co(new T.TorusGeometry(.66,.13,14,40),WE,K,0,1.32,.42,.026);r.rotation.x=Math.PI/2;const w=new T.Mesh(new T.CircleGeometry(.6,40),B(0x7fd8ff));w.rotation.x=-Math.PI/2;w.position.set(0,1.31,.42);K.add(w)}
{const g=new T.CylinderGeometry(.82,.82,.16,48);g.rotateX(Math.PI/2);g.scale(1,1.12,1);co(g,WE,KD,0,.62,0,.03)}const kg=gs(KD,0,.62,.09,1.25,WE);
const KR=grp(0,1.5,0,KD);zy(.5,.46,.26,0xffd23f,KR,0,.1,0,.022);for(let i=0;i<5;i++){const a=(i-2)*.21;co(new T.ConeGeometry(.12,.36,4),0xffd23f,KR,a,.38,.1,.016);ku(.05,0xe2483d,KR,a,.58,.1,.01)}
const n=nulli();s.add(n.G);
/* Kalender: 365 Kästchen, 6 rot */
const KA=grp(0,2.6,2.2);kb(4.3,5.0,.12,0xffffff,KA,0,0,-.08,.05,.034);flach(4.1,4.8,cv(1230,1440,g=>{g.fillStyle='#fff';g.fillRect(0,0,1230,1440);g.fillStyle='#e2483d';g.fillRect(0,0,1230,190);g.fillStyle='#fff';g.font='900 140px Inter';g.textAlign='center';g.fillText('MEIN JAHR',615,145);for(let i=0;i<365;i++){const x=i%19,y=Math.floor(i/19),k=(i>=250&&i<254)||(i>=338&&i<340);g.fillStyle=k?'#e2483d':'#d9e2f0';g.fillRect(24+x*62.5,222+y*60,52,50);if(k){g.strokeStyle='#0d1017';g.lineWidth=7;g.strokeRect(24+x*62.5,222+y*60,52,50)}}}),KA,0,0,0);
/* Kirmes */
const RA=grp(-2.3,4.2,-6.5);{co(new T.TorusGeometry(2.6,.1,8,50),0xe2483d,RA,0,0,0,.02);for(let i=0;i<8;i++){const a=i*Math.PI/4;const m=kb(2.6,.07,.07,0xffffff,RA,1.3*Math.cos(a),1.3*Math.sin(a),0,.01,.012);m.rotation.z=a;ku(.42,[0xffd23f,0x5b8fd8,0xff8ab0,0x7be08f][i%4],RA,2.6*Math.cos(a),2.6*Math.sin(a),.1,.02)}}const RS=grp(0,0,-6.6);[-1,1].forEach(q=>{const m=kb(.16,4.6,.16,0x5b6684,RS,-2.3+q*.9,2.1,-.2,.02,.02);m.rotation.z=q*.4});
const LE=[...Array(4)].map((_,i)=>{const f=nulli({pulli:[0x5b8fd8,0xffd23f,0xff8ab0,0x7a4fb0][i],haut:[0xf2b48c,0xe89a7a,0xc98a5f,0xf2b48c][i],hose:0x34476b});s.add(f.G);return f});
/* Geld */
const GE=[...Array(18)].map((_,i)=>{const g=new T.Group();s.add(g);kb(.62,.32,.03,0x7be08f,g,0,0,0,.01,.014);const c=new T.Mesh(new T.CircleGeometry(.1,18),B(0xffffff));c.position.z=.03;g.add(c);return g});
const BU=grp(-1.7,0,1.2);[[0,.75,.95],[-.8,.55,.7],[.8,.6,.75],[.3,1.3,.6],[-.4,1.25,.55]].forEach(([x,y,r])=>ku(r,0x3f9a4f,BU,x,y,0,.026));const AU=[-.2,.2].map(x=>{const g=grp(-1.7+x,1.1,2.22);[[.15,0x0d1017],[.125,0xffffff],[.06,0x0d1017]].forEach(([r,c],i)=>{const m=new T.Mesh(new T.CircleGeometry(r,24),B(c));m.position.z=.01*i;g.add(m)});return g});
const TR=[0,1].map(()=>ku(.07,0x7fd8ff,s,0,0,0,.01));
const S=[[0,'platz'],[at(0,.5),'klo'],[at(1,0)-.05,'resp'],[at(2,0)-.05,'frag'],[at(3,0)-.05,'sechs'],[at(4,0)-.05,'monat'],[at(5,0)-.05,'jahr'],[E[5]+.04,'still'],[at(6,0)-.05,'kirmes'],[at(6,.6),'fertig'],[at(7,0)-.05,'tag'],[at(8,0)-.05,'frei'],[at(9,0)-.05,'plan'],[at(10,0)-.05,'dick'],[at(11,0)-.05,'warum'],[at(12,0)-.05,'foerder'],[at(13,0)-.05,'weg'],[at(14,0)-.05,'fach'],[E[14]+.03,'spuel'],[at(15,0)-.05,'dring'],[at(16,0)-.05,'sept'],[at(17,0)-.05,'folge'],[at(17,.62),'busch'],[at(18,0)-.08,'besetzt'],[E[18]+.12,'ende']];
start(S,(N,u,t,{o,w})=>{const sp=wer(t),a={laune:'platt',t,o:sp=='m'?o:0,w,lx:.7},k={laune:'platt',t:t+.9,o:sp=='k'?o:0,w,lx:-.5};
 reset(n,t);n.G.position.set(-1.05,0,.2);n.G.rotation.y=.12;[KA,RA,RS,BU,...AU,...TR,...GE].forEach(x=>x.visible=false);LE.forEach((f,i)=>{reset(f,t+i);f.G.visible=false;f.gesicht({laune:'zu',t:t+i,o:0,w:.3})});K.visible=H.visible=true;K.position.set(1.05,0,0);K.scale.set(1,1,1);K.rotation.set(0,0,0);KD.rotation.set(0,0,.03*Math.sin(t*2.2));KR.rotation.z=.04*Math.sin(t*3);W.forEach((q,i)=>q.position.x=[-2.4,3.6][i]+t*.03);
 const zwei=(z=8.8)=>ka([.12,2.8,z+1.5,.12,1.95,0],u),nah=(z=5.6)=>ka([-1.05,2.5,z,-1.05,2.0,.2],u),kl=(z=6)=>ka([1.05,3.0,z+.9,1.05,2.3,0],u);
 const geld=(q=1)=>GE.forEach((g,i)=>{const p=(u*.9+i/18)%1,r=mix(1.7,.12,p),an=i*2.4+t*5;g.visible=true;g.position.set(1.05+r*Math.cos(an),mix(4.6,1.35,p),.42+r*.6*Math.sin(an));g.rotation.set(t*4+i,t*3+i,i);g.scale.setScalar(mix(1,.45,p)*q)});
 if(N=='platz'){a.lx=.6;k.laune='froh';ka([0,3.3,14.5,0,2.7,-1],u,.5)}
 else if(N=='klo'){k.laune='froh';n.G.visible=false;kl(6.6)}
 else if(N=='resp'){k.laune='skeptisch';kl(5.4)}
 else if(N=='frag'){a.laune='skeptisch';zwei()}
 else if(N=='sechs'){k.laune='froh';kl()}
 else if(N=='monat'){a.laune='skeptisch';nah(5.4)}
 else if(N=='jahr'){k.laune='platt';k.lx=0;kl(4.9)}
 else if(N=='still'){a.laune='platt';a.lx=0;nah(4.7)}
 else if(N=='kirmes'){RA.visible=RS.visible=true;RA.rotation.z=t*.5;H.visible=false;n.G.visible=false;K.position.set(-.9,0,0);k.lx=.8;k.laune='schreck';LE.forEach((f,i)=>{f.G.visible=true;f.G.position.set(.75+i*1.0,0,-.3-i*1.3);f.G.rotation.y=-.35;f.G.position.y=.05*Math.abs(Math.sin(t*9+i));f.hand(0,-.12,.82,.5);f.hand(1,.12,.82,.52)});ka([0,3.0,10.4,0,2.35,0],u,.4)}
 else if(N=='fertig'){k.laune='zu';K.rotation.z=.1;kl(6)}
 else if(N=='tag'){a.laune='wut';n.hand(0,-.85,2.0+.1*Math.sin(t*16),.3);n.hand(1,.85,2.0+.1*Math.cos(t*16),.3);nah(5.8)}
 else if(N=='frei'){KA.visible=true;n.G.visible=K.visible=false;ka([0,2.6,14.2,0,2.2,2.2],u,.5)}
 else if(N=='plan'){a.laune='skeptisch';n.hand(1,.8,1.95,.35,-.5,1);zwei()}
 else if(N=='dick'){const q=1+.32*io(u/.7);K.scale.set(q,1+.06*io(u/.7),q);k.laune='zu';if(u>1.1)k.laune='froh';kl(6.6)}
 else if(N=='warum'){a.laune='skeptisch';nah(5.4)}
 else if(N=='foerder'){k.lx=.5;kl(5.6)}
 else if(N=='weg'){a.laune='schreck';zwei(8.2)}
 else if(N=='fach'){k.laune='froh';k.lx=0;kl(5.0)}
 else if(N=='spuel'){k.laune='zu';geld();K.rotation.z=.03*Math.sin(t*40);n.G.visible=false;kl(7.4)}
 else if(N=='dring'){a.laune='zu';n.G.position.y=.05*Math.abs(Math.sin(t*14));n.G.rotation.z=.06*Math.sin(t*14);n.hand(0,-.12,.82,.5);n.hand(1,.12,.82,.52);TR.forEach((m,i)=>{m.visible=true;const q=(t*1.2+i/2)%1;m.position.set(-1.05+(i?.65:-.65),3.1-.7*q,.6)});k.laune='skeptisch';zwei(8.4)}
 else if(N=='sept'){k.laune='froh';kl(5.2)}
 else if(N=='folge'){a.laune='froh';a.lx=0;n.G.rotation.y=0;n.hand(0,-.85,2.0+.1*Math.sin(t*12),.35);k.laune='froh';zwei()}
 else{BU.visible=true;AU.forEach(g=>g.visible=N!='busch');BU.rotation.z=N=='busch'?0:.05*Math.sin(t*26)*Math.max(0,1-u*1.2);const q=N=='busch'?io(u/1.0):1;n.G.position.set(mix(2.6,.55,q),0,.9);n.G.rotation.y=-.4;if(N=='busch'&&q<1)n.haltung('geh',t*1.8);n.hand(0,-.12,.82,.5);n.hand(1,.12,.82,.52);a.lx=-.8;a.laune=N=='busch'?'zu':'schreck';K.visible=false;if(N!='busch')n.G.position.x=.75;ka([-.75,2.5,10.6,-.75,1.75,.8],u)}
 n.gesicht(a);kg(k);
},(N,u,K)=>{const f=u-.12;if(N=='platz')K(300,90,'Hadamar',f,-3,ROT+'font-size:100px');if(N=='klo')K(290,90,'355.700 €',f,-3,GELB+'font-size:100px');if(N=='jahr')K(330,90,'6 Tage im Jahr',f,-3,ROT);if(N=='still')K(440,90,'…',f,0,'font-size:120px;padding:0 50px 30px');if(N=='kirmes')K(390,90,'Kirmes',f,-3,ROT);if(N=='tag')K(230,90,'≈ 59.000 € pro Tag',f,-3,GELB);if(N=='frei')K(370,60,'359 × frei',f,-3,GRUEN);if(N=='plan'||N=='dick')K(170,90,'250.000 → 355.700 €',N=='plan'?f:1,-3,GELB+'font-size:66px');if(N=='spuel')K(300,90,'Fördermittel',f,-3,GRUEN);if(N=='sept')K(310,90,'September!',f,-3,ROT);if(['folge','busch','besetzt','ende'].includes(N))K(180,90,'❤ Like + Folgen',N=='folge'?f:1,-3,PINK);if(['platz','klo'].includes(N))K(60,1790,'Quelle: Schwarzbuch 2026/27',1,0,'font-size:34px;padding:10px 20px;border-width:5px;opacity:.9')});
